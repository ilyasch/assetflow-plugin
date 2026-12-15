import { execFileSync } from 'node:child_process';
import { lstatSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../', import.meta.url));
const files = {
  '.codex-plugin/plugin.json': '.codex-plugin/plugin.json',
  '.mcp.json': '.mcp.json',
  'assets/assetflow.svg': 'assets/assetflow.svg',
  'README.md': 'docs/openai-review-readme.md',
};

function buildPackage(output) {
  const stage = mkdtempSync(join(tmpdir(), 'assetflow-review-'));
  const env = Object.fromEntries(
    Object.entries(process.env).filter(([name]) => !name.startsWith('GIT_')),
  );
  env.GIT_CONFIG_GLOBAL = join(stage, 'gitconfig');
  env.GIT_CONFIG_NOSYSTEM = '1';
  const git = (...args) => execFileSync('git', args, { cwd: stage, env });

  try {
    writeFileSync(env.GIT_CONFIG_GLOBAL, '');
    git('init', '--quiet', '--template=');
    for (const [entry, source] of Object.entries(files)) {
      const path = join(root, source);
      if (!lstatSync(path).isFile()) throw new Error(`Expected a regular file: ${source}`);
      const blob = git('hash-object', '-w', '--no-filters', '--', path).toString().trim();
      git('update-index', '--add', '--cacheinfo', '100644', blob, entry);
    }
    const tree = git('write-tree').toString().trim();
    const archive = git('archive', '--format=zip', tree);
    writeFileSync(resolve(output), archive, { flag: 'wx' });
  } finally {
    rmSync(stage, { recursive: true, force: true });
  }
}

if (process.argv.length !== 3) {
  console.error('Usage: node scripts/review-package.mjs <output.zip>');
  process.exitCode = 2;
} else {
  try {
    buildPackage(process.argv[2]);
  } catch (error) {
    console.error(`Could not build the review ZIP: ${error.message}`);
    process.exitCode = 1;
  }
}

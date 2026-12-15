import assert from 'node:assert/strict';
import { execFileSync, spawnSync } from 'node:child_process';
import { cpSync, mkdtempSync, readFileSync, readdirSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { delimiter, dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../', import.meta.url));
const skills = ['assetflow-asset-review', 'assetflow-find-assets', 'assetflow-maintenance-brief'];
const windows = process.platform === 'win32';
const read = (file) => readFileSync(join(root, file), 'utf8');

function validateSkills() {
  assert.deepEqual(readdirSync(join(root, 'skills')).sort(), skills);
  for (const skill of skills) {
    const file = `skills/${skill}/SKILL.md`;
    const frontmatter = read(file).match(/^---\r?\n([\s\S]+?)\r?\n---\r?\n([\s\S]+)$/);
    assert.ok(frontmatter?.[2].trim(), `Expected YAML frontmatter and instructions in ${file}`);
    const field = (name) => frontmatter[1].match(new RegExp(`^${name}: (.+)$`, 'm'))?.[1].trim();
    const name = field('name');
    const description = field('description');
    const compatibility = field('compatibility');
    assert.equal(name, skill, `Skill name must match the directory in ${file}`);
    assert.match(name, /^[a-z0-9]+(?:-[a-z0-9]+)*$/);
    assert.ok(name.length <= 64 && description?.length && description.length <= 1024, file);
    assert.ok(compatibility?.length && compatibility.length <= 500, file);
  }
}

function validateDocumentation() {
  const docs = readdirSync(join(root, 'docs')).filter((name) => name.endsWith('.md'));
  const files = ['README.md', 'hooks/README.md', ...docs.map((name) => `docs/${name}`)];
  for (const file of files) {
    const content = read(file);
    for (const [, link] of content.matchAll(/\[[^\]]+\]\(([^):]+)\)/g)) {
      const [target, anchor] = link.split('#');
      const destination = target ? resolve(root, dirname(file), target) : join(root, file);
      assert.ok(statSync(destination).isFile(), `${file}: ${link}`);
      if (anchor) {
        const headings = [...readFileSync(destination, 'utf8').matchAll(/^#+ (.+)$/gm)];
        assert.ok(headings.some(([, heading]) => heading.toLowerCase().replaceAll(' ', '-') === anchor),
          `${file}: ${link}`);
      }
    }
    for (const [, example] of content.matchAll(/```json\r?\n([\s\S]*?)\r?\n```/g)) JSON.parse(example);
  }
}

function validatePackage(directory) {
  JSON.parse(read('.codex-plugin/plugin.json'));
  const config = read('.mcp.json');
  assert.equal(JSON.parse(config).mcpServers['my-assetsflow'].url, 'https://mcp.myassetsflow.app/mcp');
  assert.doesNotMatch(config, /secret|-dev\./);

  const output = join(directory, 'review.zip');
  const build = [join(root, 'scripts', 'review-package.mjs'), output];
  execFileSync(process.execPath, build);
  const archiveTool = windows ? join(process.env.SystemRoot, 'System32', 'tar.exe') : 'unzip';
  const inspect = (args, windowsArgs) => execFileSync(archiveTool,
    windows ? windowsArgs : args, { encoding: 'utf8' });
  const files = inspect(['-Z1', output], ['-tf', output]).trim().split(/\r?\n/)
    .filter((name) => !name.endsWith('/')).sort();
  assert.deepEqual(files, ['.codex-plugin/plugin.json', '.mcp.json', 'README.md', 'assets/assetflow.svg']);
  assert.equal(inspect(['-p', output, 'README.md'], ['-xOf', output, 'README.md']),
    read('docs/openai-review-readme.md'));
  assert.equal(spawnSync(process.execPath, build).status, 1, 'Existing archives must be preserved');
}

function validateSetupCheck(directory) {
  const env = { ...process.env, CODEX_HOME: directory };
  const pathKey = Object.keys(env).find((key) => key.toLowerCase() === 'path') ?? 'PATH';
  env[pathKey] = `${directory}${delimiter}${env[pathKey] ?? ''}`;
  writeFileSync(join(directory, windows ? 'codex.cmd' : 'codex'), windows ? '@exit /b 99\r\n' : '#!/bin/sh\nexit 99\n',
    { mode: 0o755 });
  const shell = windows ? 'powershell.exe' : 'sh';
  const script = join(root, 'scripts', windows ? 'check-setup.ps1' : 'check-setup.sh');
  const args = windows ? ['-NoProfile', '-NonInteractive', '-File', script, 'codex'] : [script, 'codex'];
  if (!windows) execFileSync(shell, ['-n', script]);

  const missing = spawnSync(shell, args, { env, encoding: 'utf8' });
  assert.equal(missing.status, 1, missing.stderr);
  assert.match(missing.stdout, /Missing user skill/);
  cpSync(join(root, 'skills'), join(directory, 'skills'), { recursive: true });
  assert.match(execFileSync(shell, args, { env, encoding: 'utf8' }), /CLI and user skill files found/);
}

validateSkills();
validateDocumentation();
const directory = mkdtempSync(join(tmpdir(), 'assetflow validation '));
try {
  validatePackage(directory);
  validateSetupCheck(directory);
} finally {
  rmSync(directory, { recursive: true, force: true });
}
console.log('Validated Agent Skills, documentation, the native setup check, and the review ZIP.');

# Releases

Use the [setup guide](install.md) to connect any listed client. To install or update the optional CLI skills, get the source and copy the AssetFlow skill folders into the appropriate directory in that guide. Start a fresh session after updating them.

On [GitHub Releases](https://github.com/ilyasch/assetflow-plugin/releases), `cli-v` tags identify CLI source releases and `-review` prereleases are OpenAI review packages. You can also download the current skill source from the repository’s **Code** menu.

## Maintainer packaging

From the source checkout, use Node.js and Git to build a review ZIP at a new path.

```sh
node scripts/review-package.mjs assetflow-review.zip
```

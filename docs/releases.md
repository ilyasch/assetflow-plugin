# Releases

Use a `cli-vMAJOR.MINOR.PATCH` Git tag for CLI source releases. Record the verified clients, versions, platforms, and remaining blockers in the release notes. Before marking a client verified, run fresh consent, an asset read, a maintenance read, an unshared-asset check, and a post-revocation check using a synthetic account. Publish the release from the reviewed commit.

OpenAI review prereleases use their existing tags. For a future review submission, build the ZIP with `python3 scripts/review_package.py /absolute/path/assetflow-review.zip`. Only the review manifest, remote configuration, icon, and approved review README are included. Keep CLI release tags independent from review uploads.

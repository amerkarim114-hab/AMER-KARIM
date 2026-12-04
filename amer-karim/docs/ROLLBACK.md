# Rollback and restore

- Nothing here changes the live site or any database. The current live version stays as it is until you decide to deploy.
- Before deploying, tag the current main: `git tag rollback-before-v0.2.0 main && git push origin rollback-before-v0.2.0`.
- To go back: redeploy the previous Vercel/GitHub Pages deployment (Vercel keeps old deployments; use Promote/Instant Rollback) or `git revert` the merge commit. No history rewrite is needed.
- The old single-file build is in `amer-karim-source.zip` and the old `index.html` at the repo root. Keep them until the new version is accepted.
- Android: keep every released APK and the keystore backup. Windows: keep every installer.

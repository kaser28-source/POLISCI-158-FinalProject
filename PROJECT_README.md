# Federal AI Disclosure Explorer

Static POLISCI 158 research companion. Open `docs/index.html` locally. The site requires no backend, accounts, API keys, build tools, or live AI. Final results derive from the v2.2 mixed manual-review series: 89 reassessed classifications and 67 carried forward, including 17 selected spot checks that were not performed. See `docs/materials/index.html` and `docs/materials/README.md` for the replication package and limitations.

Run `python3 docs/materials/verify.py` to check source hashes, joins, displayed classifications, provenance, and the final table and figure data. The site is static; there is no build step.

## Deployment

The prior configuration describes GitHub Pages from the `main` branch's `/docs` folder with `.nojekyll`. This checkout has no Git metadata or configured remote, so the current repository, live URL and Pages settings cannot be determined from it. Identify the existing repository and publish the reviewed `docs` contents to its configured Pages source; preserve its existing settings and URL. Confirm the Pages deployment, the site and `materials/replication.zip` from a signed-out browser. Publishing the complete OMB snapshot exposes its public agency contact fields as supplied in the official source. Review the curated public files and repository visibility before pushing.

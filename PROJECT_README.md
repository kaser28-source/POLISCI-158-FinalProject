# Federal AI Disclosure Explorer

A static, interactive companion to a POLISCI 158 research project on the specificity of federal AI disclosures. Explore 39 eligible use cases and 156 field-level assessments, inspect original inventory text and codebook rules, and use an improvement lab and optional classification exercise. The website runs locally by opening `docs/index.html` and needs no backend, live model, API key, build tool, or network connection.

## Research and interpretation

The site evaluates the content of reported disclosures, not whether the underlying claims are true. Original text, recorded classifications, and hypothetical illustrations remain separate. The 117 primary labels and 18 pilot secondary labels are saved research judgments; 21 secondary labels were prepared for the website. All are preliminary automated judgments, not human validations or adjudications. The expanded cases were not run through the pilot's fixed-sample evidence gate. Illustrations contain placeholders and are excluded from the dataset and statistics. Task categories exist for pilot cases only. Differences in administrative task composition across agencies may partly explain observed differences and have not been controlled away. Two secondary data-description judgments have conflicting automated assessments and remain unresolved pending human adjudication.

See [the site materials guide](docs/materials/README.md) for provenance, source limitations, the codebook, and replication. `docs/data/assessments.json` contains public classifications, explanations, and exact inventory fields. `docs/data.js` is the identical payload wrapped for browser use, so the site works when opened as a file. The original project and private validation records are not included.

## AI use and methodological distinctions

The researcher chose the research question, scope, and codebook-based approach and remains responsible for reviewing and explaining the work. AI assisted with disclosure classifications, a separate same-model automated reassessment, explanatory rationales, diagnostic questions, hypothetical templates, analytical code, and development of this website. The website does not call AI live. The two disputed data-description classifications remain separate, unresolved automated judgments. No human validation or adjudication is claimed.

Source verification checks the published text against the frozen OMB inventory. Computational reproducibility checks that saved inputs and judgments yield the reported counts. Automated reassessment is another model reading; the later same-model pass was unblinded. Human validation would require independent human coding and has not been completed. These processes answer different questions.

## Check locally

Open `docs/index.html` in a browser. From this directory, run `python3 docs/materials/verify.py` to check field texts, saved labels, and payload consistency. Run `python3 docs/materials/reproduce_summary.py` to print primary descriptive counts. These scripts replay saved judgments and do not independently recode disclosures.

## Publish with GitHub Pages

Only publish after reviewing and approving every file. Create a new empty GitHub repository; do not add a README, license, or `.gitignore` during creation. Authenticate Git using your preferred GitHub-supported method. From this folder, replace the remote URL with the URL GitHub provides:

```sh
git init -b main
git add .
git status
git commit -m "Add Federal AI Disclosure Explorer"
git remote add origin https://github.com/USERNAME/federal-ai-disclosure.git
git push -u origin main
```

In the repository, select **Settings → Pages → Build and deployment**. Set **Source** to **Deploy from a branch**, select **main** and **/docs**, and save. GitHub displays the deployed URL in Pages settings, typically `https://USERNAME.github.io/federal-ai-disclosure/`. Verify that the deployment and material links work before sharing it. `.nojekyll` serves these files as static assets. Publishing creates public access to everything in the repository when it is public, not just the `docs` folder.

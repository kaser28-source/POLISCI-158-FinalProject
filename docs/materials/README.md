# Replication materials

This package reproduces the final descriptive tabulation. Run `python3 verify.py` with Python 3; no packages or account are required. The script checks source hashes, joins all four exact field texts to the 39-case sample, tabulates results and checks Table 3 and Figure 1. When run in the website tree it also verifies the displayed data and browser payload. It does not independently recode disclosures or generate new classifications.

- `omb_snapshot.csv`: original public 2025 consolidated OMB snapshot, including public agency contact fields; SHA-256 a62721202ca4b110ce3c53ffdb688d05ad27a35971a7afda4f1179b2493e31d0.
- `filtered_39_cases.csv`: selected frozen cases and fields; original one-based OMB record ordinals.
- `codebook.md` and accompanying instructions, schema and calibration examples: codebook v2.2.
- `initial_ai_assisted_classifications.csv`: historical AI-assisted classifications for the 117 primary fields across the full frame; `preliminary_website_assessments.json` preserves the earlier website artifact. Neither is the final result.
- `final_classifications.json`: authoritative v2.2 final judgments, notes, statuses and retention rationales. Some records do not have an individual justification; do not infer one.
- `impact_audit.json` and `validation_results.json`: review selection and final validation results.
- `final_submission/`: final submission tables, figure, source data, notes and validation summary.

The final series consists of 89 manually reassessed and 67 carried-forward v2.1 classifications. The assessor decided not to perform 17 selected randomized spot checks or conduct further reassessment; their earlier classifications were carried forward. The selection remains documented in the impact audit. These 17 are not reviewed spot checks, and the final series is not an independent full-frame human recoding. A retention rationale records the impact screen; it is not independent validation of the initial label.

Percentages are Informative divided by applicable responses; only Not Applicable is excluded, and none occur. Primary fields are problem, benefits and outputs; data is secondary. Case-level responses are not independent systems. The sample is descriptive, and the source text does not prove the truth of agency statements.

The existing site also retains historical URLs `codebook.pdf` (v2.1), `research_primary_judgments.csv`, `pilot_reassessment.csv`, `inventory_extract.csv`, and `reproduce_summary.py` for continuity. These are legacy materials, not the v2.2 final series; use the files listed above and `verify.py` to reproduce the final results.

## Original v2.2 manual verification interface

The ZIP includes `manual_verification_v2_2/`, a self-contained copy of the original interface, its inputs, and the original saved review state. See that folder's README for portable launch and import instructions. The interface runs locally and does not independently validate classifications.

`original-progress.json` records 89 reassessed judgments, 50 retained judgments, and 17 pending spot checks. Those 17 checks were not performed. Their earlier v2.1 judgments were carried forward when the separate final series was finalized. `final_classifications.json` remains the authoritative final series; the progress file is the earlier, unfinalized review state. The original interface cannot import the final series because it rejects a finalized export while spot checks remain pending. It has not been modified to bypass that rule.

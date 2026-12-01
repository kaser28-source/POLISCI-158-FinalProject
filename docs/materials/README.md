# Research materials and replication

## Provenance and interpretation

The [official OMB inventory](https://github.com/ombegov/2025-Federal-Agency-AI-Use-Case-Inventory) provides the source and grounding documents. The 39-record `inventory_extract.csv` contains agency, identifiers, names, four target fields, and one-based record ordinals from the frozen consolidated 2025 OMB inventory. Contact details and unrelated records are excluded. The original snapshot's SHA-256 is `a62721202ca4b110ce3c53ffdb688d05ad27a35971a7afda4f1179b2493e31d0`. Each displayed response was checked against the frozen snapshot. This establishes what the snapshot says, not that all agency-original documents match or that claims are true.

The [v2.1 codebook](codebook.pdf) is also available as [Markdown](codebook.md), together with its referenced public grounding documents in `sources/`. `research_primary_judgments.csv` preserves 117 primary judgments. `pilot_reassessment.csv` preserves 72 pilot judgments, including the 18 secondary ones. The site data file separates original responses, classifications, rationales, origins, earlier pilot labels, and review status. Earlier pilot labels used a different coding scheme and are not directly comparable. Twenty-one non-pilot data-description labels are new website assessments, not revisions of existing research findings. Two data-description fields, OMB2025-0090 and OMB2025-0112, have unresolved Informative versus Partial automated assessments. No human review or adjudication is claimed. AI also assisted with site code, explanatory text, diagnostic questions, and hypothetical templates.

The separate pilot reassessment was a new automated pass, but prior aggregate results were visible; it was not fully independent. The 21-case extension did not pass the pilot's fixed-sample evidence gate. A later same-model pass was also unblinded to earlier work; it is not independent human validation. HHS agency-original correspondence remains unverified, and two DOE blank versus N/A or NA discrepancies remain unresolved. Administrative task composition differs across agencies and may partly explain observed differences; the analysis does not control for it. The small pilot is not a national estimate. Informative means sufficiently specific under this codebook, not proven accurate or effective.

## Reproduce checks and descriptive counts

From the repository root, run:

```sh
python3 docs/materials/verify.py
python3 docs/materials/reproduce_summary.py
```

The first checks all 156 field texts against the public extract, preserved primary and pilot classifications, identifiers, review status, and JavaScript payload. The second calculates primary counts from the saved judgments. These scripts reproduce integrity checks and descriptive calculations; they do not independently recode or validate the assessments. The four files under `sources/` are the grounding documents referenced by the codebook; the complete government inventory is deliberately not bundled.

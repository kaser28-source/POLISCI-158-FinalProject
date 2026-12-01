# POLISCI 158 Disclosure Evaluation Codebook v2.1

Version 2.1.0 | November 15, 2026

**Research question:** "How consistent and informative are U.S. federal agencies' disclosures of AI use under a common reporting framework?"

## 1. Purpose, unit, and mandatory primary settings

The primary analysis measures the specificity and comparability of information published in the frozen 2025 OMB Federal Agency AI Use Case Inventory. It evaluates reported disclosure, not the independent truth of agency statements or actual AI system performance.

The mandatory defaults for every primary assessment are `evidence_view = inventory_only` and `assessment_target = reported_disclosure`. Evaluate only the exact narrative answer in the target field. The official inventory is sufficient evidence of what was disclosed. Do not require independent confirmation that an intended task was performed, an expected benefit occurred, an output was generated, or a described data practice actually took place.

An **Informative** label establishes the specificity of the published disclosure. It does not establish the underlying system's accuracy, effectiveness, safety, completeness, or achievement of intended outcomes. These labels are researcher operationalizations, not OMB-prescribed quality grades, legal compliance determinations, or numerical implementation scores.

The sample remains 18 AI use cases, six each from DHS, HHS, and DOE, selected from the same 39-record eligible frame. Inclusion labels remain Deployed, Not High-impact, Generative AI, Admin Functions. Preserve the original sample, seed, ordinals, public IDs (including blanks), titles, and all narrative text. `pilot_key` is an analyst locator, not an agency identifier. Do not split multi-function cases or replace difficult cases.

One observation is one case, one narrative field, one evidence view, and one assessment target. The three primary fields are `problem_solved`, `benefits`, and `system_outputs` (54 pilot observations). `data_description` is secondary (18 observations). All 72 v2.1 pilot observations remain pending. Pending is a workflow state with a null classification, not a sixth category and not Unknown.

## 2. Exactly five mutually exclusive classifications

**Informative.** The target answer provides sufficiently specific, substantive, criterion-relevant information to satisfy both connected field-specific minimum elements. For reported disclosure, a checked quotation establishes the stated claim; independent proof of its truth is unnecessary.

**Partial.** The answer contains reliable, case-specific, criterion-relevant information but lacks enough specificity to satisfy both connected elements. Reliable means the text can be attributed to this case and faithfully read for the declared target. It does not impose a separate truth test on a published agency statement. A relevant incomplete answer must not be collapsed into Unknown merely because it does not meet the Informative minimum.

**Unknown.** The available answer lacks sufficient relevant information to establish even a partial description of the criterion. Assign one primary `unknown_reason`, retain a short criterion-based rationale, and record other limitations separately. A blank, unexplained placeholder, irrelevant technology label, or generic aspiration can lead here after review. Unknown does not mean that a practice is absent.

**Not Applicable.** Affirmative case-specific evidence establishes that the whole criterion does not apply. In the primary analysis, this basis must appear in the exact target answer. A bare N/A, missing information, commercial-model use, or absence of agency fine-tuning does not establish whole-field inapplicability. Record the basis and explanation. If contradictory applicability evidence remains unresolved, do not assert inapplicability.

**Conflicting Evidence.** At least two credible, verified, distinct, case-linked source documents materially contradict one another about the same criterion, target, scope, and relevant period, and resolution attempts fail. Record both passages and the attempted resolution. This v2 two-document requirement is unchanged. With only one frozen inventory answer admissible in the primary view, cross-document conflict normally cannot be established there. Other fields and external documents cannot be imported to create or resolve a primary conflict. Preserve the five-category taxonomy without forcing this label to appear.

Omission, unequal detail, a blank versus N/A difference, CSV normalization, planned versus later operational status, or differences of version, date, or scope do not alone establish material conflict. Repeated extracts of one document are not distinct sources. Conflicting Evidence is not proof of falsehood or agency misconduct.

## 3. Decision order and completed review

1. Establish whether the **whole criterion** is affirmatively Not Applicable from admissible evidence. Cite its evidence ID and explain it in `resolution_notes`.
2. Check whether a material unresolved conflict meets the unchanged two-document requirement. Resolve timing, scope, and version differences first.
3. Read the target for the two connected minimum elements. If both are supported, assign Informative. If reliable case-specific information establishes a partial description but falls short, assign Partial.
4. Otherwise assign Unknown and exactly one valid primary reason. Preserve a short rationale and record additional limitations in `additional_limitations` and review notes.

Do not use a title, another disclosure field, an agency document, a vendor page, or outside knowledge to complete the target answer. Identifiers and titles locate records; they do not supply missing content. Never invent a fact, quotation, URL, date, missing element, or case connection. Preserve the original text verbatim; all flags and explanations are separate variables.

A completed assessment requires assessor, real assessment date, rationale, and explicit true/false decision flags. An unreviewed observation stays pending. An entered category inconsistent with the evidence gate is rejected. A completed reviewer may leave `classification` null for the gate to derive from completed judgments, but must already supply the appropriate Unknown reason if the resulting decision is Unknown. Every saved assessed output has exactly one final category.

For `reported_disclosure`, do not set `material_claim_unconfirmed` merely because the underlying statement has not been independently proved. The pipeline rejects that flag for this target in the content branch. Use content judgments for the disclosed answer and separate source/access notes. For an optional `underlying_practice` assessment, a necessary unestablished factual claim can yield Unknown; this must never silently alter a reported-disclosure result.

## 4. Field-specific criteria and boundaries

The following minimum-specificity tests are retained verbatim from v2. They operationalize the local OMB questions; no technical mechanism, quantified improvement, or proof of realized performance is added.

### problem_solved (primary)

**Definition:** The concrete task, operational problem, or work activity the AI is intended to address. Local OMB basis: dictionary key `problem_solved`, reporting guidance p. 6.

**Informative minimum:** P1 identifies a concrete task/problem/work activity. P2 identifies its object, workflow, affected process, or user context. The two must be connected and supported by exact evidence. A technical mechanism, numeric estimate, or statement that the previous process was inefficient is unnecessary.

**Informative example:** "Summarize uploaded policy reports for analysts preparing briefings."

**Partial boundary:** "Service desk operations" identifies a relevant work area but no specific task. It remains Partial even though P1/P2 are not both satisfied.

**Unknown boundary:** A broad productivity slogan or generic agency AI strategy without a usable case-specific task/problem description. Assign `generic_or_irrelevant`. Do not recover the missing task from the title.

### benefits (primary)

**Definition:** Expected improvement for a task, process, service, resource, agency mission, or the public. OMB asks about expected benefits. Local basis: dictionary key `benefits`, guidance p. 6.

**Informative minimum:** B1 is an explicit expected improvement/positive change. B2 is the specific task, process, service, or resource receiving it. Both must be connected and evidenced. No quantified, realized, or independently verified benefit is required to describe a verifiable **stated expectation**. Actual outcomes require evidence for that separate target.

**Informative example:** "Reduce analyst time locating travel-policy documents." This is sufficiently specific as a stated expectation even if no realized time saving has been independently demonstrated.

**Partial boundary:** "Allows staff to upload PDFs and ask questions" identifies a relevant capability but leaves its improvement/process link incomplete. Do not invent an expected improvement just because a capability seems useful.

**Unknown boundary:** "Improves efficiency" without a specific process or resource is Unknown, reason `generic_or_irrelevant`. An expected benefit is not Unknown merely because it is unmeasured or unproven.

### system_outputs (primary)

**Definition:** What the AI generates and its subject, bounded material, domain, or intended use. Local basis: dictionary key `system_outputs`, guidance p. 6.

**Informative minimum:** S1 identifies a generated product, artifact, prediction, recommendation, answer, or other output. S2 identifies its subject matter, bounded source material, technical domain, or intended use. Both must be connected and supported. Do not require model architecture or other technical details beyond the reporting question.

**Informative example:** "Draft answers to travel-policy questions with policy references."

**Partial boundary:** "Text answers to user prompts" names an output form but lacks sufficiently specific subject matter or intended use.

**Unknown boundary:** A model/interface name or unrelated technology description without a usable description of what the application produces. Assign `generic_or_irrelevant`. Inputs alone do not describe outputs.

### data_description (secondary)

**Definition:** Data, source material, or corpora used in design, development, training, fine-tuning, testing/evaluation, or operation. The guidance question emphasizes training/fine-tuning/evaluation; the local dictionary also covers operation and agency/vendor data descriptions to the extent possible. Local basis: `data_description`, guidance p. 6.

**Informative minimum:** D1 identifies a data category, source material, or corpus. D2 adds meaningful scope, provenance, preparation, boundaries, or system use. D2 must substantively narrow or explain D1. A broad source class plus the word training is not enough. Bounded operational, evaluation, and retrieval data are acceptable; the complete vendor training corpus and every individual source are not required.

**Informative examples:** "Sanitized traveler-support questions and mock questions used to test response quality." "Travel-policy manuals ingested into the retrieval index supplying cited staff answers."

**Partial boundary:** "Trained on publicly available internet data" identifies a broad data category and its role but lacks meaningful additional detail. The training-stage word does not satisfy D2. Broad internet, proprietary, licensed, or provider-training descriptions do not automatically pass D2.

**Unknown boundary:** A model name alone, without data information, is Unknown, reason `generic_or_irrelevant`. A blank/unexplained placeholder is Unknown, reason `blank_or_placeholder`. A stated provider nondisclosure is retained as an information limitation; it supplies no positive evidence of corpus contents. Do not infer Not Applicable from no agency fine-tuning.

All examples are constructed teaching examples, not classifications of pilot records. Apply the same relevance and specificity thresholds to DHS, HHS, and DOE. Length, prose style, reputation, and field completion alone do not establish informativeness.

## 5. Required distinctions within Unknown

Keep exactly the five top-level categories. `unknown_reason` is a descriptive field, not another classification scale. It is required when the resulting classification is Unknown and null for Informative, Partial, Not Applicable, Conflicting Evidence, and pending observations. Select one primary reason; record additional limitations separately.

- **blank_or_placeholder:** The target answer is empty or contains only an unexplained placeholder such as N/A, TBD, Unknown, or a dash.
- **generic_or_irrelevant:** Only a broad aspiration, technology label, generic model description, or irrelevant content appears, without a usable field-specific answer.
- **unsupported_or_unverifiable:** Evidence necessary for the declared assessment target cannot be verified through admissible sources.
- **source_access_or_case_linkage:** Necessary evidence is inaccessible, cannot be authenticated, or cannot be linked reliably to the use case.
- **other:** A documented information limitation does not fit the preceding values. Explain the limitation in the rationale.

For the primary inventory-only/reported-disclosure analysis, the frozen answer is locally available and its identity/text is checked. A blank/placeholder Unknown therefore requires `blank_or_placeholder`. A nonblank answer cannot receive that reason. Broad relevant but incomplete answers are Partial rather than `generic_or_irrelevant`. Explicit withholding or another described information limitation can be recorded with `other` when it prevents even a partial description.

Under this primary setting, `unsupported_or_unverifiable` and `source_access_or_case_linkage` cannot substitute for reading the available OMB answer: the pipeline rejects them as primary Unknown reasons for this frozen dataset. They remain permitted for separate optional analyses where necessary evidence really is unavailable or unverified. A failure to authenticate the frozen snapshot itself is a pipeline error requiring repair, not an automatic case-level Unknown classification.

## 6. Source verification and optional analyses

`source_verification_status` separately records source-workflow conditions: `not_reviewed`, `frozen_omb_text_verified`, `agency_original_verified`, `agency_original_inaccessible`, `agency_original_unverified`, or `case_linkage_unresolved`. These describe access/fidelity, not disclosure quality or the truth of system claims. Per-source `verification_status` remains in the evidence register as Verified, Unverified, or Inaccessible.

An HTTP 403, missing agency-original file, or unresolved agency-original correspondence does not establish that an available OMB field is blank, generic, or Unknown. The earlier HHS source issue remains an audit issue. It does not block primary assessment of available consolidated text. Source metadata and historical audit notes remain unchanged; no new external source verification is claimed.

Optional `evidence_view = inventory_plus_supplementary` permits additional explicitly registered and checked material. Optional `assessment_target = underlying_practice` asks whether the stated practice is actually established. These are separate assessment keys and separate summaries. An inventory claim alone cannot prove realized outcomes; in the runner, it is not usable content support for underlying practice. Supporting supplementary evidence still requires a substantive assessor judgment, not just a checked archive hash.

Every passage has an evidence ID, exact quote, local archive path/hash, source type, locator, actual URL/date where known, verification method/date/person, credibility attestation, and case-connection evidence. Unknown URLs/dates remain null. For plain-text supplementary archives, the software also checks that quote and connection strings appear. For PDF/XLSX archives, documented inspection is an assessor attestation; the runner checks bytes/hash, not semantic truth. Merely finding a local file or matching its hash never automatically verifies a supplementary source.

Government-wide policy establishes requirements, not case implementation or case-specific inapplicability. Do not use inaccessible, unverified, or unrelated sources as support. Excluded sources can remain in the audit. Supplementary evidence must never silently upgrade, downgrade, or otherwise change an inventory-only classification.

## 7. Measurement and reproducible reporting

The primary outcome is **Informative responses / all expected applicable field-level observations**. Exclude only observations where whole-criterion Not Applicable is affirmatively established. Keep Partial, Unknown, and Conflicting Evidence in the denominator.

Report exact numerator and denominator. Do not treat pending observations as completed assessments. Calculate a rate only after every relevant observation in that comparison group has been assessed. Missing input rows count as pending. If a group is incomplete, the denominator and rate are null; the completed Informative count and expected slots remain visible. A complete all-Not-Applicable group has denominator zero and a null, not-estimable rate.

The runner reports all five category counts, all five Unknown-reason counts, blank/placeholder response counts, generic/irrelevant response counts, reviewed/pending counts, and exact Informative numerators/denominators. Blank/placeholder response counts are a mechanical audit of the frozen text, including pending records; they are not automatic Unknown judgments. Generic/irrelevant counts are counts of assessed Unknown observations with that reason, not automated semantic coding of pending text. Counts therefore have distinct coverage until review is complete.

`summary.json` gives agency-by-field cells (six observations each in this pilot). `aggregate_summary.json` gives agency primary totals (18 primary observations per agency) and field totals across agencies (18 observations per field). An agency primary rate requires all 18 primary observations assessed. A pooled field rate requires all 18 observations in that field assessed. Each view/target is summarized separately. `data_description` stays a secondary field measure; no rate combines it with the three primary fields. Aggregate cells overlap their component cells and must not be added as independent observations.

The descriptive design measures variation in published disclosures under an existing common reporting framework. It does not identify a causal effect of OMB requirements. Six cases per agency are not a national estimate. Equal agency sampling is not a case-weighted estimate of the 39-case frame without an explicit weighting design. Task composition remains a rival explanation; preserve task/audience descriptors for later examination without treating them as established controls. Answers within a case and agency are clustered, not 72 independent systems.

## 8. Validation, feasibility, and limits

The fixed nine-case blinded subset contains 27 primary and nine secondary observations: DHS ordinals 110/111/234, HHS 1899/2089/2152, DOE 512/693/754. No human validation is performed in this revision. Preserve blinded text and identifiers without historical labels/rationales. Reliability requires same-version completed assessments and full coverage reporting; different-codebook agreement mixes protocol change with coder disagreement. Software tests establish software behavior, not factual validity or independent coding reliability.

All 72 observations are ready for manual assessment using v2.1. The rule checker validates declared judgments and provenance; it does not infer P1/P2 or any other minimum from natural language. Ambiguities still require documented reviewer decisions. The five-category scheme remains feasible for the 39-case frame (117 primary and 39 secondary observations), but the current runner deliberately freezes the approved 18-case sample. Expansion requires a separately versioned manifest, expected counts, sample/ordinal checks, and matching tests; it is not silently enabled here.

Review questions remain: calibration of Partial versus Unknown and D2 detail; the rarity of two-document conflicts in a one-answer view; handling explicit but non-substantive withholding; task composition and small-cell comparisons; design of independent same-version validation; and any later weighting/expansion plan. These are documented without conducting coding, validation, causal analysis, or changing the sample/design.

## 9. Local grounding and preservation

Local grounding is the frozen [OMB dictionary](sources/data_dictionary.json), [2025 reporting guidance](<sources/Guidance on 2025 Agency Artificial Intelligence Reporting (FINAL).pdf>) (especially pp. 3 and 6), [sourcing summary](sources/data_sourcing_summary.md), and [standardization report](sources/data_standardization_report.md). These describe reporting requirements and provenance, not independently established AI practices. All were already present locally; no network source was accessed and no new citation was invented.

The frozen inventory SHA-256 remains `a62721202ca4b110ce3c53ffdb688d05ad27a35971a7afda4f1179b2493e31d0`. Original inventory, sample, first-pass classifications, 72 pending v2 assessments, nine-case subset, prior outputs, and v2 bundle remain unchanged. v2.1 adds metadata to separate pending copies without converting labels. See the methodology change log, coding schema, README, preservation baseline, and validation report in this directory.

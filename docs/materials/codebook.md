# POLISCI 158 Disclosure Evaluation Codebook v2.2

Version 2.2.0 | December 12, 2026

This version builds on v2.1 and preserves historical labels. See [classification instructions](classification_instructions.md) and [schema](proposed_schema.md).

**Research question:** "How consistent and informative are U.S. federal agencies' disclosures of AI use under a common reporting framework?"

## 1. Purpose, unit, and mandatory primary settings

The primary analysis measures the specificity and comparability of information published in the frozen 2025 OMB Federal Agency AI Use Case Inventory. It evaluates reported disclosure, not the independent truth of agency statements or actual AI system performance.

The mandatory defaults for every primary assessment are `evidence_view = target_field_only` and `assessment_target = reported_disclosure`. Evaluate only the exact narrative answer in the target field. The official inventory is sufficient evidence of what was disclosed. Do not require independent confirmation that an intended task was performed, an expected benefit occurred, an output was generated, or a described data practice actually took place.

An **Informative** label establishes the specificity of the published disclosure. It does not establish the underlying system's accuracy, effectiveness, safety, completeness, or achievement of intended outcomes. These labels are researcher operationalizations, not OMB-prescribed quality grades, legal compliance determinations, or numerical implementation scores.

The analytical frame is all 39 eligible use cases: 9 DHS, 16 HHS, and 14 DOE. The earlier 18-case sample (six per agency) is the historical pilot, not the final frame. Inclusion labels remain Deployed, Not High-impact, Generative AI, Admin Functions. Preserve frozen identities, ordinals, public IDs (including blanks), titles, and narratives. Do not split multi-function cases or replace difficult cases. This eligible frame is not nationally representative.

One observation is one case, one narrative field, one evidence view, and one assessment target. The separately reported contextual specification defined below uses the same field criteria and `reported_disclosure` target, but permits evidence from all four target narratives in that case. The three primary fields are `problem_solved`, `benefits`, and `system_outputs` (117 full-frame observations). `data_description` is secondary (39 observations). Each specification has 156 expected judgments. DHS, HHS, and DOE contribute 27, 48, and 42 primary judgments and 9, 16, and 14 secondary judgments, respectively. Pending is a workflow state with a null classification, not a sixth category and not Unknown.

## 2. Exactly five mutually exclusive classifications

**Informative.** Admissible evidence provides sufficiently specific, substantive, criterion-relevant information to satisfy both connected field-specific minimum elements. For reported disclosure, a checked quotation establishes the stated claim; independent proof of its truth is unnecessary.

**Partial.** Admissible evidence contains reliable, case-specific, criterion-relevant information but lacks enough specificity to satisfy both connected elements. Reliable means the text can be attributed to this case and faithfully read for the declared target. It does not impose a separate truth test on a published agency statement. A relevant incomplete answer must not be collapsed into Unknown merely because it does not meet the Informative minimum.

**Unknown.** The admissible evidence lacks sufficient relevant information to establish even a partial description of the criterion. Assign one primary `unknown_reason`, retain a short criterion-based rationale, and record other limitations separately. A blank, unexplained placeholder, irrelevant technology label, or generic aspiration can lead here after review. Unknown does not mean that a practice is absent.

**Not Applicable.** Affirmative case-specific evidence establishes that the whole criterion does not apply. In the primary analysis, this basis must appear in the exact target answer. A bare N/A, missing information, commercial-model use, or absence of agency fine-tuning does not establish whole-field inapplicability. Record the basis and explanation. If contradictory applicability evidence remains unresolved, do not assert inapplicability.

**Conflicting Evidence.** At least two credible, verified, distinct, case-linked source documents materially contradict one another about the same criterion, target, scope, and relevant period, and resolution attempts fail. Record both passages and the attempted resolution. This v2 two-document requirement is unchanged. With only one frozen inventory answer admissible in the primary view, cross-document conflict normally cannot be established there. Other fields and external documents cannot be imported to create or resolve a primary conflict. Preserve the five-category taxonomy without forcing this label to appear.

Omission, unequal detail, a blank versus N/A difference, CSV normalization, planned versus later operational status, or differences of version, date, or scope do not alone establish material conflict. Repeated extracts of one document are not distinct sources. Conflicting Evidence is not proof of falsehood or agency misconduct.

## 3. Decision order and completed review

1. Establish whether the **whole criterion** is affirmatively Not Applicable from admissible evidence. Cite its evidence ID and explain it in `resolution_notes`.
2. Check whether a material unresolved conflict meets the unchanged two-document requirement. Resolve timing, scope, and version differences first.
3. Read admissible evidence for the two connected minimum elements. If both are supported, assign Informative. If reliable case-specific information establishes a partial description but falls short, assign Partial.
4. Otherwise assign Unknown and exactly one valid primary reason. Preserve a short rationale and record additional limitations in `additional_limitations` and review notes.

In the primary field-specific view, do not use a title, another disclosure field, an agency document, a vendor page, or outside knowledge to complete the target answer. In the contextual specification, apply the scope and linkage rules in Section 6. Neither view permits assumptions, external knowledge, other cases, or the title to fill a gap. Identifiers and titles locate records; they do not supply missing content. Never invent a fact, quotation, URL, date, missing element, or case connection. Preserve the original text verbatim; all flags and explanations are separate variables.

A completed assessment requires assessor identity or automated system identifier, actual assessment date, rationale, explicit decision flags, and one final category. An unreviewed or unresolved observation stays pending. The v2.2 validator must reject categories inconsistent with the evidence gate. See the proposed schema for the contract.

For `reported_disclosure`, do not set `material_claim_unconfirmed` merely because the underlying statement has not been independently proved. The v2.2 validator must reject that flag for this target in the content branch. Use content judgments for the disclosed answer and separate source/access notes. For an optional `underlying_practice` assessment, a necessary unestablished factual claim can yield Unknown; this must never silently alter a reported-disclosure result.

## 4. Field-specific criteria and boundaries

The following minimum-specificity tests apply in v2.2. They operationalize the local OMB questions; no technical mechanism, quantified improvement, or proof of realized performance is added.

### problem_solved (primary)

**Definition:** The concrete task, operational problem, or work activity the AI is intended to address. Local OMB basis: dictionary key `problem_solved`, reporting guidance p. 6.

**Informative minimum:** P1 identifies a concrete task/problem/work activity. P2 identifies its object, workflow, affected process, or user context. The two must be connected and supported by exact evidence. A technical mechanism, numeric estimate, or statement that the previous process was inefficient is unnecessary.

**Informative example:** "Summarize uploaded policy reports for analysts preparing briefings."

**Partial boundary:** "Service desk operations" identifies a relevant work area but no specific task. It remains Partial even though P1/P2 are not both satisfied.

**Unknown boundary:** A broad productivity slogan or generic agency AI strategy without a usable case-specific task/problem description. Assign `generic_or_insufficient`. Do not recover the missing task from the title.

### benefits (primary)

**Definition:** Expected improvement for a task, process, service, resource, agency mission, or the public. OMB asks about expected benefits. Local basis: dictionary key `benefits`, guidance p. 6.

**Informative minimum:** B1 is an explicit expected improvement/positive change. B2 is the specific task, process, service, or resource receiving it. Both must be connected and evidenced. A single clause may identify both, as in “reduce time to hire.” A mechanism explaining how the benefit is produced is not required. No quantified, realized, or independently verified benefit is required to describe a verifiable **stated expectation**. Actual outcomes require evidence for that separate target.

**Informative example:** "Reduce analyst time locating travel-policy documents." This is sufficiently specific as a stated expectation even if no realized time saving has been independently demonstrated.

**Partial boundary:** "Allows staff to upload PDFs and ask questions" identifies a case-specific receiving activity or capability but leaves the expected improvement incomplete. A substantive, case-specific but incomplete description of a benefit or receiving activity is Partial. Do not invent an expected improvement just because a capability seems useful.

**Unknown boundary:** Generic references to productivity, efficiency, innovation, or improved decision-making, without case-specific, criterion-relevant information, are Unknown, reason `generic_or_insufficient`. “Improves efficiency” without a specific process or resource is one example. An expected benefit is not Unknown merely because it is unmeasured or unproven.

### system_outputs (primary)

**Definition:** What the AI generates and its subject, bounded material, domain, or intended use. Local basis: dictionary key `system_outputs`, guidance p. 6.

**Informative minimum:** S1 identifies a generated product, artifact, prediction, recommendation, answer, or other output. S2 identifies its subject matter, bounded source material, technical domain, or intended use. Both must be connected and supported. Do not require model architecture or other technical details beyond the reporting question.

**Informative example:** "Draft answers to travel-policy questions with policy references."

**Partial boundary:** "Text answers to user prompts" names an output form but lacks sufficiently specific subject matter or intended use.

**Unknown boundary:** A model/interface name or unrelated technology description without a usable description of what the application produces. Assign `irrelevant` if there is no criterion-relevant information. Inputs alone do not describe outputs.

### data_description (secondary)

**Definition:** Data, source material, or corpora used in design, development, training, fine-tuning, testing/evaluation, or operation. The guidance question emphasizes training/fine-tuning/evaluation; the local dictionary also covers operation and agency/vendor data descriptions to the extent possible. Local basis: `data_description`, guidance p. 6.

**Informative minimum:** D1 identifies a data category, source material, or corpus. D2 adds meaningful scope, provenance, preparation, boundaries, or system use. D2 must add meaningful information beyond identifying the category or corpus and substantively narrow or explain D1. The same informational detail cannot independently satisfy both D1 and D2. A named database, institution, or provider alone does not automatically satisfy D2; identifying both the nature of the data and its specific institutional or database source may satisfy D1 and D2 when the source meaningfully locates or bounds that data. System use can satisfy D2 when it meaningfully explains the data, but is not required when meaningful scope, provenance, preparation, or boundaries are otherwise disclosed. A broad source class plus the word training is not enough. Bounded operational, evaluation, and retrieval data are acceptable; the complete vendor training corpus and every individual source are not required.

**Informative examples:** "Sanitized traveler-support questions and mock questions used to test response quality." "Travel-policy manuals ingested into the retrieval index supplying cited staff answers."

**Additional calibration:** “Agency X personnel policies from Agency X’s internal policy repository” is Informative: the type of material and its specific repository are distinct, meaningful details. “Data from Database Z” is Partial: the named corpus is identified, but its contents or meaningful scope are not disclosed. “Training guides, job aids, and FAQs” is Partial unless additional disclosed detail meaningfully bounds, locates, prepares, or explains their system use. “Training materials” can refer to instructional documents; do not assume they trained the AI without an explicit link.

**Partial boundary:** "Trained on publicly available internet data" identifies a broad data category and its role but lacks meaningful additional detail. The training-stage word does not satisfy D2. Broad internet, proprietary, licensed, or provider-training descriptions do not automatically pass D2.

**Unknown boundary:** A model name alone, without data information, is Unknown, reason `irrelevant`. In the field-specific view, a blank/unexplained placeholder is Unknown, reason `blank_or_placeholder`; assess all four narratives first in the contextual view. A stated provider nondisclosure is retained as an information limitation; it supplies no positive evidence of corpus contents. Do not infer Not Applicable from no agency fine-tuning.

All examples are constructed teaching examples, not classifications of pilot records. Apply the same relevance and specificity thresholds to DHS, HHS, and DOE. Length, prose style, reputation, and field completion alone do not establish informativeness.

## 5. Required distinctions within Unknown

Exactly five top-level classifications remain. Only after Not Applicable, Conflicting Evidence, Informative and Partial have been considered, assign one primary Unknown reason using the precedence below; record other applicable limitations separately. A disclosure of unavailability does not override substantive content sufficient for Partial or Informative. Apply the sequence to admissible evidence for the chosen view, not just the target field in the contextual specification.

1. **blank_or_placeholder:** All admissible narrative text is empty or only unexplained placeholders (e.g., N/A, TBD, Unknown, or a dash). In the primary view this means the target field; in the contextual view all four fields. An explained statement of unavailability is not a bare placeholder.
2. **explicitly_unavailable:** The disclosure explicitly states that criterion-relevant information is unavailable, inaccessible, undisclosed or unknown, and there is no substantive case-specific criterion-relevant content sufficient for Partial. Cite the statement. Do not infer unavailability from use of a third-party model, provider identity, or silence. Do not infer the reason for unavailability or withholding.
3. **generic_or_insufficient:** There is at least some criterion-relevant content, but it consists only of generic or insufficient assertions without a usable case-specific description. Generic productivity, efficiency, innovation, or improved decision-making alone belong here; substantive case-specific incomplete information is Partial.
4. **irrelevant:** Nonblank content has no discernible relevance to the criterion, such as a model name alone when no data information is given. If generic relevant and irrelevant content coexist, use generic_or_insufficient.
5. **source_access_or_case_linkage:** Necessary admissible evidence is inaccessible, unauthenticated, or cannot reliably be linked to the case. This describes a source-workflow limitation, not a disclosure of unavailability. In the frozen inventory views, an inaccessible or unauthenticated snapshot is a pipeline error or pending review, not an Unknown. Missing agency originals do not make available OMB text Unknown.
6. **unsupported_or_unverifiable:** Necessary evidence for a separately declared target cannot be verified through admissible sources, when the preceding access/linkage reason does not apply. Do not use lack of independent proof of a disclosed claim to downgrade reported_disclosure.
7. **other:** A documented limitation preventing even Partial does not fit the preceding reasons; explain it.

For access or verification failures that prevent reading a necessary inventory source, leave the affected observation pending until repaired, rather than assigning a semantic reason from unread text. Reason selection cannot substitute for the classification gate. Record exactly one reason for Unknown and null for every other category or pending observation. Definitions and machine-checkable constraints are in [the proposed schema](proposed_schema.md).

## 6. Source verification and optional analyses

### Same-record contextual specification

This separate specification asks what the disclosure communicates across its four target narratives: `problem_solved`, `benefits`, `system_outputs`, and `data_description`. Any of those fields in the same use case may supply evidence for any criterion, and evidence need not be repeated in the target field. Apply the same five labels, field minima, and decision precedence. For each supported element, record the exact passage, source field, and an explicit text-supported relationship to the criterion and the other element. A passage’s presence in the same record alone does not establish the relationship; do not assume that data used in one stage or activity are used in another. Do not draw on titles, other records, external knowledge, or undisclosed facts.

Assess the entire admissible four-field evidence before assigning Unknown: a blank target field alone does not make the contextual result Unknown. Use `blank_or_placeholder` only if all admissible narratives are blank or unexplained placeholders; otherwise apply the reason precedence in Section 5 to the admissible evidence. Affirmative whole-criterion inapplicability may be established by an explicitly relevant passage in any of the four narratives; unresolved contradictory applicability evidence prevents that finding. The existing two-distinct-document conflict threshold still applies: passages from the same frozen inventory document do not by themselves meet it. Record unresolved within-record inconsistency for review rather than forcing a Conflicting Evidence label. If it prevents a reliable content judgment, leave the assessment pending for adjudication; document the unresolved issue for adjudication.

Keep contextual assessments, evidence and summaries distinct from the primary field-specific view and report paired transitions and reasons when comparing them. This is a proposed specification, not an existing v2.1 runner option. A dedicated evidence channel, schema, validation, and tests are needed before software-assisted contextual coding. Do not treat supplementary evidence as an automatic substitute.


`source_verification_status` separately records source-workflow conditions: `not_reviewed`, `frozen_omb_text_verified`, `agency_original_verified`, `agency_original_inaccessible`, `agency_original_unverified`, or `case_linkage_unresolved`. These describe access/fidelity, not disclosure quality or the truth of system claims. Per-source `verification_status` remains in the evidence register as Verified, Unverified, or Inaccessible.

An HTTP 403, missing agency-original file, or unresolved agency-original correspondence does not establish that an available OMB field is blank, generic, or Unknown. The earlier HHS source issue remains an audit issue. It does not block primary assessment of available consolidated text. Source metadata and historical audit notes remain unchanged; no new external source verification is claimed.

The historical v2.1 method also described supplementary-evidence and underlying-practice analyses. Those are outside the present proposed schema and require a separately designed contract; they must not be mixed with either requested inventory specification. An inventory claim alone cannot prove realized outcomes; it is not sufficient on its own to establish underlying practice. Supporting supplementary evidence still requires a substantive assessor judgment, not just a checked archive hash.

Every passage has an evidence ID, exact quote, local archive path/hash, source type, locator, actual URL/date where known, verification method/date/person, credibility attestation, and case-connection evidence. Unknown URLs/dates remain null. For any later supplementary analysis, validation should check plain-text quotation strings and record documented inspection for PDF/XLSX archives; hashes alone do not establish semantic truth. Merely finding a local file or matching its hash never automatically verifies a supplementary source.

Government-wide policy establishes requirements, not case implementation or case-specific inapplicability. Do not use inaccessible, unverified, or unrelated sources as support. Excluded sources can remain in the audit. Supplementary evidence must never silently upgrade, downgrade, or otherwise change an inventory-only classification.

## 7. Measurement and reproducible reporting

Report each specification and assessor separately. Expected coverage per specification is 117 primary field judgments and 39 Secondary Data judgments (156 total). Expected agency-by-field cells are DHS 9, HHS 16, DOE 14; primary agency totals are 27, 48, 42; pooled field totals are 39. The aggregate primary total is 117 and secondary total is 39. These are expected slots, not automatic denominators or completed judgments.

The primary outcome is Informative / all expected applicable field observations. Exclude only affirmatively established whole-criterion Not Applicable. Partial, Unknown, and Conflicting Evidence stay in the denominator. Report the exact numerator, denominator, five category counts, seven Unknown-reason counts, reviewed and pending counts, and separate field-level blank/placeholder text counts. Do not combine secondary data with primary outcomes. Report each field and agency, along with primary aggregate, without adding overlapping cells. If any expected slot in a group is pending, its denominator and rate are null; retain expected slots and completed counts. A fully reviewed all-Not-Applicable group has denominator zero and a null, not-estimable rate. Contextual and target-field-only outputs and denominators remain separate; paired transitions require completed same-version paired assessments.

This is a descriptive eligible-frame analysis, not a national estimate or a causal estimate of OMB requirements. Answers within cases and agencies are clustered; do not treat 156 judgments as independent systems. Preserve task and audience context without treating it as a validated control.

## 8. Validation plan and preservation

The user completed and finalized 156 initial manual classifications under v2.1. Preserve that file unchanged; this proposal neither accesses its results nor changes any judgment. The historic 18-case pilot and nine-case subset are preserved separately and do not define the current frame.

Plan distinct, traceable sets: (1) initial finalized human v2.1 assessment; (2) new full-frame human target-field-only assessment under the revised codebook; (3) new full-frame automated target-field-only assessment under that same revised codebook; and (4) a separate full-frame contextual robustness assessment under the revised codebook. Preserve who or what coded each set, evidence, timestamps and versions; do not populate or run them as part of this proposal. Record the contextual assessor type. A same-codebook human/automated comparison can assess agreement for their stated roles and coverage; independence, adjudication, and the choice of reliability statistics require a prespecified plan. A comparison of v2.1 and revised-codebook results mixes version effects with coder and other differences and is not a pure reliability measure. Contextual comparisons measure sensitivity to evidence scope and must use matched same-version judgments.

No fresh coding, automated run, comparison, or independent validation is conducted here. The v2.1 runner does not implement the revised frame, reasons, or contextual evidence view; the [implementation plan](implementation_plan.md) and schema are design documents, not executable approval to run them.

## 9. Local grounding and preservation

Local grounding is the frozen [OMB dictionary](../polisci158_codebook_v2_1_20261115/sources/data_dictionary.json), [2025 reporting guidance](<../polisci158_codebook_v2_1_20261115/sources/Guidance on 2025 Agency Artificial Intelligence Reporting (FINAL).pdf>) (especially pp. 3 and 6), [sourcing summary](../polisci158_codebook_v2_1_20261115/sources/data_sourcing_summary.md), and [standardization report](../polisci158_codebook_v2_1_20261115/sources/data_standardization_report.md). These describe reporting requirements and provenance, not independently established AI practices. All were already present locally; no network source was accessed and no new citation was invented.

The frozen inventory SHA-256 remains `a62721202ca4b110ce3c53ffdb688d05ad27a35971a7afda4f1179b2493e31d0`. Original inventory, historical pilot, finalized initial classifications, nine-case subset, prior outputs, and v2 bundles remain unchanged. See the methodology change log, coding schema, README, preservation baseline, and validation report in the historical v2.1 directory.

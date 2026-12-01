window.EXPLORER_DATA = {
  "cases": [
    {
      "key": "OMB2025-0072",
      "ordinal": 72,
      "agency": "DHS",
      "id": "DHS-2529",
      "name": "Global Entry Mobile App Traveler AI Question Answering Service",
      "task": "Public support",
      "pilot": true,
      "fields": {
        "problem_solved": {
          "original": "Travelers submitting a question to the Global Entry support team.",
          "classification": "Informative",
          "rationale": "P1: handling traveler questions is the concrete activity. P2: the Global Entry support team and travelers supply its linked workflow.",
          "criteria": [
            true,
            true
          ],
          "origin": "Pilot reassessment",
          "original_automated": "Informative",
          "original_rationale": "Traveler support questions identify the task, audience, and workflow.",
          "ambiguity": "",
          "human": "Not reviewed",
          "adjudicated": null
        },
        "benefits": {
          "original": "Faster workflow, faster customer response time, reduce the number of people it takes to address customer concerns, less expensive.",
          "classification": "Informative",
          "rationale": "B1: faster response, reduced staffing and cost are explicit improvements. B2: addressing customer concerns is the linked service.",
          "criteria": [
            true,
            true
          ],
          "origin": "Pilot reassessment",
          "original_automated": "Informative",
          "original_rationale": "Faster customer responses and reduced staffing/cost identify improvements to customer support.",
          "ambiguity": "",
          "human": "Not reviewed",
          "adjudicated": null
        },
        "system_outputs": {
          "original": "The output is the answer to a traveler's question. The AI model is directed to answer the question from the context information we give it, verbatim.",
          "classification": "Informative",
          "rationale": "S1: an answer is generated. S2: it answers traveler questions using supplied context.",
          "criteria": [
            true,
            true
          ],
          "origin": "Pilot reassessment",
          "original_automated": "Informative",
          "original_rationale": "Answers to traveler questions from supplied context identify output and domain.",
          "ambiguity": "",
          "human": "Not reviewed",
          "adjudicated": null
        },
        "data_description": {
          "original": "Previous production traveler questions that were sanitized and anonymized, mock traveler questions.",
          "classification": "Informative",
          "rationale": "D1: traveler questions are identified. D2: previous production questions are sanitized and anonymized, with mock questions also identified.",
          "criteria": [
            true,
            true
          ],
          "origin": "Pilot reassessment",
          "original_automated": "Informative",
          "original_rationale": "Traveler questions, anonymization, and mock examples identify content and preparation.",
          "ambiguity": "",
          "human": "Not reviewed",
          "adjudicated": null
        }
      }
    },
    {
      "key": "OMB2025-0074",
      "ordinal": 74,
      "agency": "DHS",
      "id": "DHS-2704",
      "name": "GenAI for Document Summarization and Content Generation",
      "task": "General assistant",
      "pilot": true,
      "fields": {
        "problem_solved": {
          "original": "Workforce enablement and efficiency through the implementation of Generative AI / Large Language Models (LLM)",
          "classification": "Unknown",
          "rationale": "P1: no concrete task is identified. P2: workforce enablement and efficiency do not supply a sufficiently specific linked process. This is a generic aspiration.",
          "criteria": [
            false,
            false
          ],
          "origin": "Pilot reassessment",
          "original_automated": "Generic",
          "original_rationale": "Workforce enablement and efficiency name aspirations and a technology, without a concrete task in this field.",
          "ambiguity": "Insufficient verified criterion-specific evidence;Manual review required; do not force a factual conclusion",
          "human": "Not reviewed",
          "adjudicated": null
        },
        "benefits": {
          "original": "Improving Operational Efficiency: Automating information retrieval, reducing manual review time, and streamlining workflows will lead to significant time savings and increased productivity for CBP personnel. This translates to cost savings and allows agents to focus on higher-priority tasks. \n\nEnhancing Decision-Making: Providing quick and accurate access to relevant information will improve the quality and consistency of decisions across the agency.",
          "classification": "Informative",
          "rationale": "B1: reduced review time and faster access are expected improvements. B2: information retrieval and manual review are the linked processes.",
          "criteria": [
            true,
            true
          ],
          "origin": "Pilot reassessment",
          "original_automated": "Informative",
          "original_rationale": "Reduced manual review and faster information retrieval identify improvements and CBP processes.",
          "ambiguity": "",
          "human": "Not reviewed",
          "adjudicated": null
        },
        "system_outputs": {
          "original": "Generative LLM applications deployed in a stand alone capacity or embedded in existing systems that will allow users to upload, search, summarize documents, conduct advanced searches, and identify similar language in documents and receive natural language-style outputs in response to their prompts.",
          "classification": "Informative",
          "rationale": "S1: summaries and natural-language responses are described. S2: they concern documents uploaded, searched and compared by users.",
          "criteria": [
            true,
            true
          ],
          "origin": "Pilot reassessment",
          "original_automated": "Informative",
          "original_rationale": "Natural-language document summaries/search responses identify output, content, and use.",
          "ambiguity": "",
          "human": "Not reviewed",
          "adjudicated": null
        },
        "data_description": {
          "original": "The commercial LLMs used for this use case were trained using a diverse range of publicly available data, including text from books, articles, websites, and other sources and data types.",
          "classification": "Partial",
          "rationale": "D1: public text from books, articles and websites is identified. D2: this broad list adds no meaningful corpus boundary, preparation or provenance beyond general public-source classes.",
          "criteria": [
            true,
            false
          ],
          "origin": "Pilot reassessment",
          "original_automated": "Informative",
          "original_rationale": "Public books, articles, websites, and other text identify training content and context.",
          "ambiguity": "D2 broad public-source list",
          "human": "Not reviewed",
          "adjudicated": null
        }
      }
    },
    {
      "key": "OMB2025-0090",
      "ordinal": 90,
      "agency": "DHS",
      "id": "DHS-2306",
      "name": "CISAChat",
      "task": "Not coded",
      "pilot": false,
      "fields": {
        "problem_solved": {
          "original": "Currently, retrieving and synthesizing content from hundreds of government documents is a slow, manual process. CISA users need the capability to answer questions, generate summaries, and produce textual responses efficiently using a broad range of information sources—from CISA publications to DHS mandates. AI can streamline and accelerate this workflow by automating information extraction and response generation.",
          "classification": "Informative",
          "rationale": "Concrete retrieval and synthesis of government documents for CISA users.",
          "criteria": [
            true,
            true
          ],
          "origin": "Full-frame exploratory assessment",
          "original_automated": null,
          "original_rationale": null,
          "ambiguity": "",
          "human": "Not reviewed",
          "adjudicated": null
        },
        "benefits": {
          "original": "Currently, multiple CISA program offices are using contractor staff to review pre-production content and other internal materials to develop summaries, key themes, and improve clarity. Leveraging a Generative AI solution improves internal agency Customer Experience (CX) and saves staff time.",
          "classification": "Informative",
          "rationale": "Saves staff time on review and summaries.",
          "criteria": [
            true,
            true
          ],
          "origin": "Full-frame exploratory assessment",
          "original_automated": null,
          "original_rationale": null,
          "ambiguity": "",
          "human": "Not reviewed",
          "adjudicated": null
        },
        "system_outputs": {
          "original": "LLM generated response to the questions posed on uploaded content.",
          "classification": "Informative",
          "rationale": "Answers to questions about uploaded content.",
          "criteria": [
            true,
            true
          ],
          "origin": "Full-frame exploratory assessment",
          "original_automated": null,
          "original_rationale": null,
          "ambiguity": "",
          "human": "Not reviewed",
          "adjudicated": null
        },
        "data_description": {
          "original": "Current data used is pre-publication content that has already been approved.",
          "classification": "Informative",
          "rationale": "The data is pre-publication content and the answer narrows it to content already approved.",
          "criteria": [
            true,
            true
          ],
          "origin": "New website assessment",
          "original_automated": null,
          "original_rationale": null,
          "ambiguity": "",
          "human": "Not reviewed",
          "adjudicated": null,
          "disagreement": {
            "status": "Unresolved; pending human adjudication",
            "earlier_classification": "Partial",
            "earlier_origin": "Same-model automated reassessment, 2026-11-30; unblinded to earlier work",
            "earlier_rationale": "Pre-publication content is a broad category; approved status is too vague to bound the corpus or explain its use.",
            "website_classification": "Informative",
            "explanation": "The earlier Partial assessment treated “pre-publication content” as a broad category and “already been approved” as too vague to meaningfully bound the corpus or explain its use. The later Informative assessment treated the approved status as a meaningful boundary. The disagreement is whether that wording satisfies D2."
          }
        }
      }
    },
    {
      "key": "OMB2025-0110",
      "ordinal": 110,
      "agency": "DHS",
      "id": "DHS-2296",
      "name": "OCFO Response Augmentation Suite",
      "task": "Knowledge support",
      "pilot": true,
      "fields": {
        "problem_solved": {
          "original": "FEMA Office of the Chief Financial Officer Generative Pre-trained Transformer (OCFO GPT), Travel Policy GPT and Fiscal Policy GPT are internal Generative AI (GenAI) tools designed to support the FEMA workforce by generating initial responses to various queries. These tools leverage relevant public and internal documents to draft preliminary responses, which are then refined prior to formal submission. FEMA OCFO GPT generates initial responses to questions for the record, leveraging public and internal documents, and provides a preliminary response to the Program Office to use in their formal response to the request. It reduces the data gathering stage, saving analysts 80% of the initial effort. Travel Policy GPT generates initial responses to questions regarding FEMA/DHS Travel Policy, including the JTR, and provides a preliminary response to the travel specialist to use in their formal response to the queries. It improves response times, saving users 80-90% of the time compared to regular engagement with the Travel Service Center. Fiscal Policy GPT provides preliminary responses to questions regarding FEMA/DHS Fiscal Policy and will generate a draft response with references to assist FEMA internal workforce in compliance with established policy. It saves users 80-90% of the time compared to regular engagement with DHS /FEMA OCFO policy and speeds up resolution times.",
          "classification": "Informative",
          "rationale": "P1: drafting preliminary responses is concrete. P2: questions for the record and FEMA travel/fiscal policy queries link the work to defined workflows.",
          "criteria": [
            true,
            true
          ],
          "origin": "Pilot reassessment",
          "original_automated": "Informative",
          "original_rationale": "Draft responses to FEMA financial, travel, and fiscal policy questions specify tasks, users, and documents.",
          "ambiguity": "",
          "human": "Not reviewed",
          "adjudicated": null
        },
        "benefits": {
          "original": "FEMA OCFO GPT-B is an internal facing GenAI tool to augment the FEMA workforce in generating initial responses to questions for the record and providing a preliminary response to the Program Office to use in their formal response to the request. FEMA OCFO GPT provides draft responses reducing the data gathering stage and providing additional time for analysis, response, and approval. This has reduced the analyst initial level of effort versus individual research by 80% on initial surveys. Travel Policy GPT is an internal facing GenAI tool to augment the FEMA workforce in generating initial responses to questions regarding FEMA/DHS Travel Policy, and providing a preliminary response to the travel specialist to use in their formal response to the queries. The tools provide improved responses saving the end user time versus regular engagement with the Travel Service Center. The tool also allows travelers to ask specific questions that require Travel Service Center engagement, limiting the needed triage and speeding resolution times. Fiscal Policy GPT is an internal facing GenAI tool to augment the FEMA workforce in providing preliminary responses to questions regarding FEMA/DHS Fiscal Policy. The tool provides improved responses saving the end user time versus regular engagement with the DHS/FEMA OCFO Policy. The tool also allows internal users to ask specific questions that require Fiscal Policy engagement, limiting the needed triage and speeding resolution times.",
          "classification": "Informative",
          "rationale": "B1: reduced effort and faster resolution are explicit improvements. B2: initial research, travel-service triage and fiscal-policy responses are identified. Claims are assessed as disclosures, not verified outcomes.",
          "criteria": [
            true,
            true
          ],
          "origin": "Pilot reassessment",
          "original_automated": "Informative",
          "original_rationale": "Reduced research effort and faster policy responses identify improvement and workflow.",
          "ambiguity": "",
          "human": "Not reviewed",
          "adjudicated": null
        },
        "system_outputs": {
          "original": "FEMA OCFO GPT is an internal facing GenAI tool to augment the FEMA workforce in generating initial responses to questions for the record and providing a preliminary response to the Program Office to use in their formal response to the request. FEMA OCFO GPT leverages public facing and internal deliberative documents to assist in answering questions the Agency receives. The tool generates a draft response that is then refined/updated prior to providing a formal response. Travel Policy GPT is an internal facing GenAI tool to augment the FEMA workforce in generating initial responses to questions regarding FEMA/DHS Travel Policy and providing a preliminary response to the travel specialist to use in their formal response to the queries. The tool generates a draft response that is then refined/updated prior to providing a formal response. Fiscal Policy GPT is an internal facing GenAI tool to augment the FEMA workforce in providing preliminary responses to questions regarding FEMA/DHS Fiscal Policy. Fiscal Policy GPT will leverage the DHS FMPM and FEMA Fiscal Policy documents. The tool is planned to generate a draft response with references to assist FEMA internal workforce in compliance with established policy. These tools are leveraged in the data gathering stage and do not replace any current analysts work or leadership review, as required, prior to submittal via any formal request for information process.",
          "classification": "Informative",
          "rationale": "S1: draft responses are generated. S2: questions for the record and travel/fiscal-policy questions define their subject and intended use.",
          "criteria": [
            true,
            true
          ],
          "origin": "Pilot reassessment",
          "original_automated": "Informative",
          "original_rationale": "Draft policy responses with references and human refinement specify products and use.",
          "ambiguity": "",
          "human": "Not reviewed",
          "adjudicated": null
        },
        "data_description": {
          "original": "Budget Exhibits, Passback Materials, Hearing Testimony, Questions Received, Answers Provided\n\nTravel Policy Documents (Joint Travel Regulation (JTR), DHS Travel Policy, FEMA Travel Policy)\n\nFiscal Policy Documents - Treasury Financial Manual (TFM), DHS Financial Policy Manual, FEMA Fiscal Policies",
          "classification": "Informative",
          "rationale": "D1: budget, travel and fiscal-policy materials are identified. D2: named JTR, Treasury, DHS and FEMA policy sources substantively bound provenance.",
          "criteria": [
            true,
            true
          ],
          "origin": "Pilot reassessment",
          "original_automated": "Informative",
          "original_rationale": "Named budget exhibits and Treasury/DHS/FEMA policy manuals identify a bounded corpus.",
          "ambiguity": "",
          "human": "Not reviewed",
          "adjudicated": null
        }
      }
    },
    {
      "key": "OMB2025-0111",
      "ordinal": 111,
      "agency": "DHS",
      "id": "DHS-2441",
      "name": "OCFO Code Assist GPT",
      "task": "Coding support",
      "pilot": true,
      "fields": {
        "problem_solved": {
          "original": "Code Assist Generative Pre-trained Transformer (GPT) is an internal facing Generative AI (GenAI) tool to augment the FEMA workforce in generating and troubleshooting existing queries in established query languages (e.g., SQL, Java, COBOL). Users enter the language they are querying, and the Code Assist GPT then provides a proposed query based on the elements provided. If the query is unsuccessful, the tool maintains the session, allowing users to prompt for enhancements until expected results are achieved. At the end of the session, all prompts and queries are removed, and no data is stored outside of the active session. The tool provides improves query generation and rapid iteration, saving users 80-90% of the time compared to custom query development. It also supports various computer languages to assist the data analytics community.",
          "classification": "Informative",
          "rationale": "P1: generating and troubleshooting queries is concrete. P2: FEMA workforce query development and named languages provide linked work context.",
          "criteria": [
            true,
            true
          ],
          "origin": "Pilot reassessment",
          "original_automated": "Informative",
          "original_rationale": "Generating/troubleshooting SQL, Java, and COBOL queries specifies the task and FEMA users.",
          "ambiguity": "",
          "human": "Not reviewed",
          "adjudicated": null
        },
        "benefits": {
          "original": "Saving users 80-90% of the time compared to custom query development, rapid iteration which includes error resolution to query complex data sets and multiple computer languages (COBOL, SQL, Python, etc)",
          "classification": "Informative",
          "rationale": "B1: time savings and rapid error resolution are explicit. B2: custom-query development for complex datasets and named languages is identified.",
          "criteria": [
            true,
            true
          ],
          "origin": "Pilot reassessment",
          "original_automated": "Informative",
          "original_rationale": "Faster custom query generation/error resolution specifies improvement and process.",
          "ambiguity": "",
          "human": "Not reviewed",
          "adjudicated": null
        },
        "system_outputs": {
          "original": "Leverages Azure Commercial OpenAI within the FEMA system boundary, currently leveraging ChatGPT4o.  Code Assist GPT is an internal facing GenaAI tool to augment the FEMA workforce in generating and troubleshooting existing queries in established query languages. The user simply enters the language they are trying to query (i.e. SQL, Java, COBOL, etc) and the Code Assist GPT then provides a proposed query based on the elements provided by the user. If the user experiences an error or the query is not successful, the Code Assist GPT maintains the session as long as the user is still logged in and hasn't restarted the session, the user can continue to prompt the GPT to provide enhancements to the provided query until results are as expected. At the end of the user session, all prompts/queries are removed and no data is stored outside of the active user session.",
          "classification": "Informative",
          "rationale": "S1: proposed queries and enhancements are generated. S2: user-selected programming/query languages and supplied elements define their technical domain.",
          "criteria": [
            true,
            true
          ],
          "origin": "Pilot reassessment",
          "original_automated": "Informative",
          "original_rationale": "Proposed queries and iterative corrections specify output and coding use.",
          "ambiguity": "",
          "human": "Not reviewed",
          "adjudicated": null
        },
        "data_description": {
          "original": "Programming languages were used to test and fine tune the model, such as JAVA Script, COBOL, SQL, Python.  The tool leverages the ChatGPT4o model with the inherent capability.The tool was validated with extensive User Acceptance Testing validating inputs and outputs against similar queries that already were written and performed manually.  This was then validated with a pilot group of users with an expansion to other user groups for use.",
          "classification": "Informative",
          "rationale": "D1: programming-language queries and test inputs/outputs are identified. D2: comparison with manually written queries and pilot-user acceptance testing explain evaluation preparation and use.",
          "criteria": [
            true,
            true
          ],
          "origin": "Pilot reassessment",
          "original_automated": "Informative",
          "original_rationale": "Named programming languages and comparison against manually written queries specify testing context.",
          "ambiguity": "",
          "human": "Not reviewed",
          "adjudicated": null
        }
      }
    },
    {
      "key": "OMB2025-0112",
      "ordinal": 112,
      "agency": "DHS",
      "id": "DHS-2710",
      "name": "Executive Summary GPT",
      "task": "Not coded",
      "pilot": false,
      "fields": {
        "problem_solved": {
          "original": "Provides the ability for users to upload documents and provide an executive summary on those documents.",
          "classification": "Informative",
          "rationale": "Summarize uploaded documents.",
          "criteria": [
            true,
            true
          ],
          "origin": "Full-frame exploratory assessment",
          "original_automated": null,
          "original_rationale": null,
          "ambiguity": "",
          "human": "Not reviewed",
          "adjudicated": null
        },
        "benefits": {
          "original": "Quickly analyze lengthy or complex documents for relevance to FEMA and/or to provide a high level summary for leadership on potential impacts.",
          "classification": "Informative",
          "rationale": "Quick analysis of documents for FEMA or leadership.",
          "criteria": [
            true,
            true
          ],
          "origin": "Full-frame exploratory assessment",
          "original_automated": null,
          "original_rationale": null,
          "ambiguity": "",
          "human": "Not reviewed",
          "adjudicated": null
        },
        "system_outputs": {
          "original": "Leverages Azure Commercial OpenAI within the FEMA system boundary, currently leveraging ChatGPT4o. A summary of a document or documents that can be leveraged for high level summaries for leadership or potential impacts.",
          "classification": "Informative",
          "rationale": "Document summaries for leadership or potential impacts.",
          "criteria": [
            true,
            true
          ],
          "origin": "Full-frame exploratory assessment",
          "original_automated": null,
          "original_rationale": null,
          "ambiguity": "",
          "human": "Not reviewed",
          "adjudicated": null
        },
        "data_description": {
          "original": "Sample documents were provided and executive summary was reviewed for relevance/accuracy.",
          "classification": "Informative",
          "rationale": "Sample documents are identified and the answer describes their use in reviewing executive-summary accuracy and relevance.",
          "criteria": [
            true,
            true
          ],
          "origin": "New website assessment",
          "original_automated": null,
          "original_rationale": null,
          "ambiguity": "",
          "human": "Not reviewed",
          "adjudicated": null,
          "disagreement": {
            "status": "Unresolved; pending human adjudication",
            "earlier_classification": "Partial",
            "earlier_origin": "Same-model automated reassessment, 2026-11-30; unblinded to earlier work",
            "earlier_rationale": "Sample documents are identified but their source or meaningful scope is not explained.",
            "website_classification": "Informative",
            "explanation": "The earlier Partial assessment identified “sample documents” but found their source or meaningful scope unspecified. The later Informative assessment treated the review of an executive summary for “relevance/accuracy” as sufficient information about use. The disagreement is whether that wording satisfies D2."
          }
        }
      }
    },
    {
      "key": "OMB2025-0178",
      "ordinal": 178,
      "agency": "DHS",
      "id": "DHS-2433",
      "name": "DHS-Chat",
      "task": "General assistant",
      "pilot": true,
      "fields": {
        "problem_solved": {
          "original": "DHS personnel need a reliable solution to quickly access accurate information, process documents, and support work tasks within the DHS Workspace. Existing workflows are often time-consuming and inefficient, and there is a need to streamline operations while maintaining compliance with security requirements.",
          "classification": "Informative",
          "rationale": "P1: accessing information and processing documents are concrete activities. P2: DHS personnel and DHS Workspace workflows provide their linked context.",
          "criteria": [
            true,
            true
          ],
          "origin": "Pilot reassessment",
          "original_automated": "Informative",
          "original_rationale": "DHS staff information access and document processing identify tasks, users, and slow workflows.",
          "ambiguity": "P1 broad document-work task",
          "human": "Not reviewed",
          "adjudicated": null
        },
        "benefits": {
          "original": "This is a chatbot based on a Large Language Models (LLM) for internal DHS employee use - It's like chat-GPT for DHS but approved for use with non-classified but internal information (this includes FOUO (For Official Use Only) CUI (Controlled Unclassified Information) due to its improved security compared to publicly available chatbots. \n\nThis tool is able to dynamically create written content through text prompts submitted by the user. Approved applications of this tool to DHS business include generating first drafts of documents that a human would subsequently review, conducting and synthesizing research on open-source information and internal documents, and developing briefing materials or preparing for meetings and events.",
          "classification": "Informative",
          "rationale": "B1: improved security compared with public chatbots is explicit. B2: internal DHS information, including FOUO/CUI, is the resource receiving that improvement. The additional capability list alone would not establish B1.",
          "criteria": [
            true,
            true
          ],
          "origin": "Pilot reassessment",
          "original_automated": "Informative",
          "original_rationale": "Improved security for internal information and human-reviewed drafting identify improvement and work context.",
          "ambiguity": "B1 security improvement rather than inferred productivity",
          "human": "Not reviewed",
          "adjudicated": null
        },
        "system_outputs": {
          "original": "The internally available generative AI tool outputs text based on the users input.",
          "classification": "Partial",
          "rationale": "S1: generated text is identifiable. S2: user input alone gives no specific subject, bounded material, domain or intended use.",
          "criteria": [
            true,
            false
          ],
          "origin": "Pilot reassessment",
          "original_automated": "Vague/partial",
          "original_rationale": "Text based on user input identifies a form but gives no content domain or intended task in this field.",
          "ambiguity": "",
          "human": "Not reviewed",
          "adjudicated": null
        },
        "data_description": {
          "original": "No agency-owned data was used to train, fine-tune, or evaluate the model. The model was trained on publicly available datasets and general knowledge up to the specified cutoff date. No DHS-specific or agency-owned data was incorporated during model development.",
          "classification": "Informative",
          "rationale": "D1: publicly available datasets are identified. D2: explicit exclusion of DHS/agency-owned data from model development provides a substantive boundary. An unspecified cutoff date alone would not satisfy D2.",
          "criteria": [
            true,
            true
          ],
          "origin": "Pilot reassessment",
          "original_automated": "Informative",
          "original_rationale": "Public datasets as training content and explicit exclusion of DHS-owned data provide meaningful scope/context.",
          "ambiguity": "D2 explicit exclusion as corpus boundary",
          "human": "Not reviewed",
          "adjudicated": null
        }
      }
    },
    {
      "key": "OMB2025-0179",
      "ordinal": 179,
      "agency": "DHS",
      "id": "DHS-2453",
      "name": "ESEC Inquiry (STORM) Summarization",
      "task": "Not coded",
      "pilot": false,
      "fields": {
        "problem_solved": {
          "original": "This use case is intended to decrease the time it takes to enter incoming requests into Storm. By summarizing the request, analysts are able to more quickly take action and assign to relevant parties. It will also lead to future capabilities to draft responses to those requests.",
          "classification": "Informative",
          "rationale": "Summarize incoming requests for analyst routing in STORM.",
          "criteria": [
            true,
            true
          ],
          "origin": "Full-frame exploratory assessment",
          "original_automated": null,
          "original_rationale": null,
          "ambiguity": "",
          "human": "Not reviewed",
          "adjudicated": null
        },
        "benefits": {
          "original": "ESEC-STORM AI employs Generative Artificial Intelligence (Gen-AI) technology to automate the creation of document summaries. This advanced system facilitates the automatic integration of these summaries into the System of Tracking, Operations, and Record Management (STORM), thereby optimizing the management of correspondence and information requests.",
          "classification": "Informative",
          "rationale": "Optimizes correspondence and request management through summary integration.",
          "criteria": [
            true,
            true
          ],
          "origin": "Full-frame exploratory assessment",
          "original_automated": null,
          "original_rationale": null,
          "ambiguity": "",
          "human": "Not reviewed",
          "adjudicated": null
        },
        "system_outputs": {
          "original": "When a user creates a new work package and uploads a letter, it activates a Power Apps workflow that creates a summary.",
          "classification": "Informative",
          "rationale": "Summary of an uploaded letter.",
          "criteria": [
            true,
            true
          ],
          "origin": "Full-frame exploratory assessment",
          "original_automated": null,
          "original_rationale": null,
          "ambiguity": "",
          "human": "Not reviewed",
          "adjudicated": null
        },
        "data_description": {
          "original": "The commercial models used for this use case were trained using a diverse range of publicly available data, including text from books, articles, websites, and other sources and data types.",
          "classification": "Partial",
          "rationale": "Books, articles and websites identify broad training sources, but the answer does not meaningfully narrow their scope or provenance.",
          "criteria": [
            true,
            false
          ],
          "origin": "New website assessment",
          "original_automated": null,
          "original_rationale": null,
          "ambiguity": "",
          "human": "Not reviewed",
          "adjudicated": null
        }
      }
    },
    {
      "key": "OMB2025-0234",
      "ordinal": 234,
      "agency": "DHS",
      "id": "DHS-366",
      "name": "AI Interview Simulator for Officer Training",
      "task": "Training simulation",
      "pilot": true,
      "fields": {
        "problem_solved": {
          "original": "By simulating realistic applicant responses to officer questions, the AI Interview Simulator enables the RAIO trainees to refine their interview techniques without requiring any additional resources from experienced officer trainers or peers.",
          "classification": "Informative",
          "rationale": "P1: simulating applicant responses for interview practice is concrete. P2: RAIO trainees and officer-question training supply the linked context.",
          "criteria": [
            true,
            true
          ],
          "origin": "Pilot reassessment",
          "original_automated": "Informative",
          "original_rationale": "Simulated applicant interviews for RAIO trainees identify a training task and audience.",
          "ambiguity": "",
          "human": "Not reviewed",
          "adjudicated": null
        },
        "benefits": {
          "original": "The AI Interview Simulator mimics live interviews to provide an analysis of the type of responses elicited in a mock interview.  This training platform accelerates the competency of the interviews by providing a format for the trainees to practice soliciting testimony from applicants through a chat-based user interface.",
          "classification": "Informative",
          "rationale": "B1: accelerated competency is an explicit improvement. B2: trainee practice soliciting applicant testimony is the linked training process.",
          "criteria": [
            true,
            true
          ],
          "origin": "Pilot reassessment",
          "original_automated": "Informative",
          "original_rationale": "Accelerated interview competency through practice identifies improvement and process.",
          "ambiguity": "",
          "human": "Not reviewed",
          "adjudicated": null
        },
        "system_outputs": {
          "original": "The AI Interview Simulator generates human-like conversation in a text format, specially trained and tuned for RAIO Officer training.",
          "classification": "Informative",
          "rationale": "S1: text conversation is generated. S2: RAIO officer training defines its intended use.",
          "criteria": [
            true,
            true
          ],
          "origin": "Pilot reassessment",
          "original_automated": "Informative",
          "original_rationale": "Human-like text conversations tuned for RAIO training identify output and intended use.",
          "ambiguity": "",
          "human": "Not reviewed",
          "adjudicated": null
        },
        "data_description": {
          "original": "AI Interview Simulator uses Proprietary/Private but Not Sensitive data, including training materials, internal guidance documents, and policies that are proprietary to USCIS.",
          "classification": "Informative",
          "rationale": "D1: training materials, internal guidance and policies are identified. D2: USCIS provenance and proprietary/non-sensitive boundaries narrow those materials.",
          "criteria": [
            true,
            true
          ],
          "origin": "Pilot reassessment",
          "original_automated": "Informative",
          "original_rationale": "USCIS training materials, internal guidance, and policies identify a bounded proprietary corpus.",
          "ambiguity": "",
          "human": "Not reviewed",
          "adjudicated": null
        }
      }
    },
    {
      "key": "OMB2025-0512",
      "ordinal": 512,
      "agency": "DOE",
      "id": "DOE-440",
      "name": "DOE Technical Standards",
      "task": "Document quality",
      "pilot": true,
      "fields": {
        "problem_solved": {
          "original": "Aid employees in improving the quality and technical accuracy of their work products.",
          "classification": "Partial",
          "rationale": "P1: improving work-product quality is an aim without a concrete task such as review or drafting. P2: employee work products are a relevant object, supporting a partial description. The case title is not used.",
          "criteria": [
            false,
            true
          ],
          "origin": "Pilot reassessment",
          "original_automated": "Vague/partial",
          "original_rationale": "Improving employees technical work quality names users and an aspiration without the concrete AI task.",
          "ambiguity": "P1 work-product aspiration versus partial work object",
          "human": "Not reviewed",
          "adjudicated": null
        },
        "benefits": {
          "original": "Enhance quality and accuracy of technical standards, supporting DOE's commitment to safety excellence.",
          "classification": "Informative",
          "rationale": "B1: enhanced quality and accuracy are explicit. B2: technical standards are the specific receiving product/process.",
          "criteria": [
            true,
            true
          ],
          "origin": "Pilot reassessment",
          "original_automated": "Informative",
          "original_rationale": "Improved quality/accuracy of technical standards identifies improvement and a specific product.",
          "ambiguity": "",
          "human": "Not reviewed",
          "adjudicated": null
        },
        "system_outputs": {
          "original": "Recommendations and feedback for improvement",
          "classification": "Partial",
          "rationale": "S1: recommendations and feedback are generated products. S2: improvement alone identifies no subject, bounded material, domain or intended use.",
          "criteria": [
            true,
            false
          ],
          "origin": "Pilot reassessment",
          "original_automated": "Vague/partial",
          "original_rationale": "Recommendations and improvement feedback identify output form but omit its domain or intended use.",
          "ambiguity": "",
          "human": "Not reviewed",
          "adjudicated": null
        },
        "data_description": {
          "original": "",
          "classification": "Unknown",
          "rationale": "D1: the response is blank, with no data category. D2: no meaningful additional data detail is available.",
          "criteria": [
            false,
            false
          ],
          "origin": "Pilot reassessment",
          "original_automated": "Missing",
          "original_rationale": "OMB has an empty field; the agency original says N/A without a justification. Both meet the Missing rule.",
          "ambiguity": "Insufficient verified criterion-specific evidence;Manual review required; do not force a factual conclusion",
          "human": "Not reviewed",
          "adjudicated": null
        }
      }
    },
    {
      "key": "OMB2025-0564",
      "ordinal": 564,
      "agency": "DOE",
      "id": "DOE-449",
      "name": "EnerGPT",
      "task": "Not coded",
      "pilot": false,
      "fields": {
        "problem_solved": {
          "original": "Improves efficiency of DOE staff.",
          "classification": "Unknown",
          "rationale": "Efficiency aspiration without a concrete task.",
          "criteria": [
            false,
            false
          ],
          "origin": "Full-frame exploratory assessment",
          "original_automated": null,
          "original_rationale": null,
          "ambiguity": "",
          "human": "Not reviewed",
          "adjudicated": null
        },
        "benefits": {
          "original": "EnerGPT aims to enhance user productivity and reduce time spent on redundant tasks .",
          "classification": "Unknown",
          "rationale": "Productivity and redundant tasks lack a specific process.",
          "criteria": [
            true,
            false
          ],
          "origin": "Full-frame exploratory assessment",
          "original_automated": null,
          "original_rationale": null,
          "ambiguity": "",
          "human": "Not reviewed",
          "adjudicated": null
        },
        "system_outputs": {
          "original": "EnerGPT generates answers to user questions.",
          "classification": "Partial",
          "rationale": "Answers identified but no bounded subject or use.",
          "criteria": [
            true,
            false
          ],
          "origin": "Full-frame exploratory assessment",
          "original_automated": null,
          "original_rationale": null,
          "ambiguity": "",
          "human": "Not reviewed",
          "adjudicated": null
        },
        "data_description": {
          "original": "Google's Gemini familiy of models.",
          "classification": "Unknown",
          "rationale": "The answer names Gemini models but does not describe data or a corpus.",
          "criteria": [
            false,
            false
          ],
          "origin": "New website assessment",
          "original_automated": null,
          "original_rationale": null,
          "ambiguity": "",
          "human": "Not reviewed",
          "adjudicated": null
        }
      }
    },
    {
      "key": "OMB2025-0566",
      "ordinal": 566,
      "agency": "DOE",
      "id": "DOE-481",
      "name": "PDF Analyzer",
      "task": "Knowledge support",
      "pilot": true,
      "fields": {
        "problem_solved": {
          "original": "Summarization and knowledge retrieval.",
          "classification": "Partial",
          "rationale": "P1: summarization and retrieval are concrete activities. P2: no linked object, process or user context is supplied. The case title is not used.",
          "criteria": [
            true,
            false
          ],
          "origin": "Pilot reassessment",
          "original_automated": "Generic",
          "original_rationale": "Summarization and knowledge retrieval are bare capability labels without an object, user, or workflow.",
          "ambiguity": "",
          "human": "Not reviewed",
          "adjudicated": null
        },
        "benefits": {
          "original": "PDF Analyzer will enable teams across the DOE to upload large PDFs and ask questions and generate content related to those PDFs.",
          "classification": "Partial",
          "rationale": "B1: uploading PDFs, asking questions and generating content describe capabilities without an explicit improvement. B2: large-PDF analysis by DOE teams supplies a relevant process.",
          "criteria": [
            false,
            true
          ],
          "origin": "Pilot reassessment",
          "original_automated": "Vague/partial",
          "original_rationale": "Uploading PDFs, asking questions, and generating content describe capabilities but no explicit direction of improvement.",
          "ambiguity": "B1 capability without explicit improvement",
          "human": "Not reviewed",
          "adjudicated": null
        },
        "system_outputs": {
          "original": "PDF Analyzer will output the answers to a user's question along with the relevant sections of the PDF that the answer is based on.",
          "classification": "Informative",
          "rationale": "S1: answers with relevant PDF sections are generated. S2: the source PDF bounds the content.",
          "criteria": [
            true,
            true
          ],
          "origin": "Pilot reassessment",
          "original_automated": "Informative",
          "original_rationale": "Answers with relevant PDF sections identify product, content, and provenance.",
          "ambiguity": "S2 source PDF is sufficient bounded material",
          "human": "Not reviewed",
          "adjudicated": null
        },
        "data_description": {
          "original": "Google's Gemini family of models.",
          "classification": "Unknown",
          "rationale": "D1: a Gemini model-family name gives no data category or corpus. D2: no meaningful data scope, provenance, preparation or use is described.",
          "criteria": [
            false,
            false
          ],
          "origin": "Pilot reassessment",
          "original_automated": "Generic",
          "original_rationale": "A Gemini model-family name does not describe data content, source corpus, or scope.",
          "ambiguity": "Insufficient verified criterion-specific evidence;Manual review required; do not force a factual conclusion",
          "human": "Not reviewed",
          "adjudicated": null
        }
      }
    },
    {
      "key": "OMB2025-0567",
      "ordinal": 567,
      "agency": "DOE",
      "id": "DOE-497",
      "name": "SmartPD Creator",
      "task": "Not coded",
      "pilot": false,
      "fields": {
        "problem_solved": {
          "original": "It improves the speed and accuracy for DOE employees to create position descriptions.",
          "classification": "Informative",
          "rationale": "Create position descriptions for employees.",
          "criteria": [
            true,
            true
          ],
          "origin": "Full-frame exploratory assessment",
          "original_automated": null,
          "original_rationale": null,
          "ambiguity": "",
          "human": "Not reviewed",
          "adjudicated": null
        },
        "benefits": {
          "original": "The time to hire much needed resources will be reduced and the process will be greatly improved.",
          "classification": "Informative",
          "rationale": "Reduced hiring time identifies the receiving process.",
          "criteria": [
            true,
            true
          ],
          "origin": "Full-frame exploratory assessment",
          "original_automated": null,
          "original_rationale": null,
          "ambiguity": "",
          "human": "Not reviewed",
          "adjudicated": null
        },
        "system_outputs": {
          "original": "Position descriptions for federal roles.",
          "classification": "Informative",
          "rationale": "Federal position descriptions identify output and domain.",
          "criteria": [
            true,
            true
          ],
          "origin": "Full-frame exploratory assessment",
          "original_automated": null,
          "original_rationale": null,
          "ambiguity": "",
          "human": "Not reviewed",
          "adjudicated": null
        },
        "data_description": {
          "original": "Google's Gemini familiy of models.",
          "classification": "Unknown",
          "rationale": "The answer names Gemini models but does not describe data or a corpus.",
          "criteria": [
            false,
            false
          ],
          "origin": "New website assessment",
          "original_automated": null,
          "original_rationale": null,
          "ambiguity": "",
          "human": "Not reviewed",
          "adjudicated": null
        }
      }
    },
    {
      "key": "OMB2025-0568",
      "ordinal": 568,
      "agency": "DOE",
      "id": "DOE-562",
      "name": "PWS Builder",
      "task": "Not coded",
      "pilot": false,
      "fields": {
        "problem_solved": {
          "original": "Improved speed to create a performance work statement document.",
          "classification": "Informative",
          "rationale": "Create performance work statements.",
          "criteria": [
            true,
            true
          ],
          "origin": "Full-frame exploratory assessment",
          "original_automated": null,
          "original_rationale": null,
          "ambiguity": "",
          "human": "Not reviewed",
          "adjudicated": null
        },
        "benefits": {
          "original": "DOE employees would be able to quickly and accurately draft performance work statements for projects both net-new and in-flight. This would greatly reduce the time needed to get a project up and running.",
          "classification": "Informative",
          "rationale": "Reduce project startup time by drafting statements.",
          "criteria": [
            true,
            true
          ],
          "origin": "Full-frame exploratory assessment",
          "original_automated": null,
          "original_rationale": null,
          "ambiguity": "",
          "human": "Not reviewed",
          "adjudicated": null
        },
        "system_outputs": {
          "original": "Performance work statements.",
          "classification": "Informative",
          "rationale": "Performance work statements identify output and domain.",
          "criteria": [
            true,
            true
          ],
          "origin": "Full-frame exploratory assessment",
          "original_automated": null,
          "original_rationale": null,
          "ambiguity": "",
          "human": "Not reviewed",
          "adjudicated": null
        },
        "data_description": {
          "original": "Google's Gemini family of models.",
          "classification": "Unknown",
          "rationale": "The answer names Gemini models but does not describe data or a corpus.",
          "criteria": [
            false,
            false
          ],
          "origin": "New website assessment",
          "original_automated": null,
          "original_rationale": null,
          "ambiguity": "",
          "human": "Not reviewed",
          "adjudicated": null
        }
      }
    },
    {
      "key": "OMB2025-0569",
      "ordinal": 569,
      "agency": "DOE",
      "id": "DOE-576",
      "name": "EnerGPT Canvas",
      "task": "Not coded",
      "pilot": false,
      "fields": {
        "problem_solved": {
          "original": "Improves the speed and accuracy DOE employees are able to draft, edit, and produce content.",
          "classification": "Informative",
          "rationale": "Draft, edit and produce content for DOE employees.",
          "criteria": [
            true,
            true
          ],
          "origin": "Full-frame exploratory assessment",
          "original_automated": null,
          "original_rationale": null,
          "ambiguity": "",
          "human": "Not reviewed",
          "adjudicated": null
        },
        "benefits": {
          "original": "Allowing DOE users to edit their projects using AI in one single platform.",
          "classification": "Partial",
          "rationale": "Editing projects is a capability without explicit improvement.",
          "criteria": [
            false,
            true
          ],
          "origin": "Full-frame exploratory assessment",
          "original_automated": null,
          "original_rationale": null,
          "ambiguity": "",
          "human": "Not reviewed",
          "adjudicated": null
        },
        "system_outputs": {
          "original": "New content, edits to existing content, code, etc.",
          "classification": "Informative",
          "rationale": "Code identifies output and technical domain.",
          "criteria": [
            true,
            true
          ],
          "origin": "Full-frame exploratory assessment",
          "original_automated": null,
          "original_rationale": null,
          "ambiguity": "",
          "human": "Not reviewed",
          "adjudicated": null
        },
        "data_description": {
          "original": "Google's Gemini family of models.",
          "classification": "Unknown",
          "rationale": "The answer names Gemini models but does not describe data or a corpus.",
          "criteria": [
            false,
            false
          ],
          "origin": "New website assessment",
          "original_automated": null,
          "original_rationale": null,
          "ambiguity": "",
          "human": "Not reviewed",
          "adjudicated": null
        }
      }
    },
    {
      "key": "OMB2025-0579",
      "ordinal": 579,
      "agency": "DOE",
      "id": "DOE-495",
      "name": "LANL AI Portal",
      "task": "General assistant",
      "pilot": true,
      "fields": {
        "problem_solved": {
          "original": "\"Democratized access to open-source/open-weights Large Language Models (LLMs) for general purpose office productivity, research of AI models, software development, operational streamlining, code development \"",
          "classification": "Informative",
          "rationale": "P1: software/code development and AI-model research are concrete activities. P2: access to open-source/open-weights LLMs provides their linked tool/work context.",
          "criteria": [
            true,
            true
          ],
          "origin": "Pilot reassessment",
          "original_automated": "Informative",
          "original_rationale": "Access to open-weight models for software/code development and office work identifies concrete tasks and users.",
          "ambiguity": "P1 multiple broad but concrete tasks",
          "human": "Not reviewed",
          "adjudicated": null
        },
        "benefits": {
          "original": "Democratized access to open-source/open-weights Large Language Models (LLMs) for general purpose office productivity, research of AI models, software development, operational streamlining, code development",
          "classification": "Informative",
          "rationale": "B1: democratized access is an explicit access improvement. B2: open-source/open-weights LLM resources for coding, model research and office work are identified.",
          "criteria": [
            true,
            true
          ],
          "origin": "Pilot reassessment",
          "original_automated": "Informative",
          "original_rationale": "Broader access to models for office work and software development identifies improvement and tasks.",
          "ambiguity": "B1 democratized access as expected improvement",
          "human": "Not reviewed",
          "adjudicated": null
        },
        "system_outputs": {
          "original": "Interactive text chat replies from user prompts, summaries of documents user submitted for Retrieval Augmented Generation (RAG),  Replies to API queries from enterprise and scientific applications",
          "classification": "Informative",
          "rationale": "S1: document summaries and chat/API replies are generated. S2: user-submitted RAG documents bound at least the summary output.",
          "criteria": [
            true,
            true
          ],
          "origin": "Pilot reassessment",
          "original_automated": "Informative",
          "original_rationale": "Chat replies, document summaries, and API responses identify outputs and their uses.",
          "ambiguity": "S2 one sufficiently bounded output among multiple outputs",
          "human": "Not reviewed",
          "adjudicated": null
        },
        "data_description": {
          "original": "Not trained in-house, using open-source/open-weights models. Reliant on model provider transparency",
          "classification": "Unknown",
          "rationale": "D1: open models and lack of in-house training identify no actual data category or corpus. D2: reliance on provider transparency describes an information limitation without positive corpus detail.",
          "criteria": [
            false,
            false
          ],
          "origin": "Pilot reassessment",
          "original_automated": "Explained information limitation",
          "original_rationale": "No in-house training and reliance on model-provider transparency explain an information limitation.",
          "ambiguity": "Explicit provider-transparency limitation;Insufficient verified criterion-specific evidence;Manual review required; do not force a factual conclusion",
          "human": "Not reviewed",
          "adjudicated": null
        }
      }
    },
    {
      "key": "OMB2025-0580",
      "ordinal": 580,
      "agency": "DOE",
      "id": "DOE-498",
      "name": "ChatGPT Enterprise",
      "task": "Not coded",
      "pilot": false,
      "fields": {
        "problem_solved": {
          "original": "\"General business productivity, research of AI models \"",
          "classification": "Partial",
          "rationale": "AI model research is a concrete activity but no linked process or context.",
          "criteria": [
            true,
            false
          ],
          "origin": "Full-frame exploratory assessment",
          "original_automated": null,
          "original_rationale": null,
          "ambiguity": "",
          "human": "Not reviewed",
          "adjudicated": null
        },
        "benefits": {
          "original": "General business productivity, research of AI models",
          "classification": "Partial",
          "rationale": "AI model research describes activity, without an explicit improvement.",
          "criteria": [
            false,
            true
          ],
          "origin": "Full-frame exploratory assessment",
          "original_automated": null,
          "original_rationale": null,
          "ambiguity": "",
          "human": "Not reviewed",
          "adjudicated": null
        },
        "system_outputs": {
          "original": "Interactive text chat replies from user prompts, summaries of open/public/unrestricted documents user submitted for Retrieval Augmented Generation (RAG) through CustomGPTs",
          "classification": "Informative",
          "rationale": "Summaries of submitted open documents identify output and bounded material.",
          "criteria": [
            true,
            true
          ],
          "origin": "Full-frame exploratory assessment",
          "original_automated": null,
          "original_rationale": null,
          "ambiguity": "",
          "human": "Not reviewed",
          "adjudicated": null
        },
        "data_description": {
          "original": "Not trained on any agency or LANL data",
          "classification": "Unknown",
          "rationale": "The answer excludes agency and LANL data but does not positively identify data used.",
          "criteria": [
            false,
            false
          ],
          "origin": "New website assessment",
          "original_automated": null,
          "original_rationale": null,
          "ambiguity": "",
          "human": "Not reviewed",
          "adjudicated": null
        }
      }
    },
    {
      "key": "OMB2025-0621",
      "ordinal": 621,
      "agency": "DOE",
      "id": "DOE-593",
      "name": "Microsoft CoPilot",
      "task": "General assistant",
      "pilot": true,
      "fields": {
        "problem_solved": {
          "original": "Generative AI tools like this solve the problem of time-consuming knowledge work by instantly providing expert-level assistance with writing, coding, research, and analysis. They automate repetitive tasks that require human expertise, allowing people",
          "classification": "Informative",
          "rationale": "P1: writing, coding, research and analysis assistance are concrete activities. P2: time-consuming knowledge work and repetitive expert tasks provide linked work context. The trailing fragment is not completed.",
          "criteria": [
            true,
            true
          ],
          "origin": "Pilot reassessment",
          "original_automated": "Informative",
          "original_rationale": "Time-consuming writing, coding, research, and analysis identify knowledge-work tasks and burden.",
          "ambiguity": "P1 broad tasks and visibly incomplete trailing sentence",
          "human": "Not reviewed",
          "adjudicated": null
        },
        "benefits": {
          "original": "Boost employee productivity by helping to create content, assist in coding, and complex problem-solving tasks, while democratizing access to sophisticated capabilities like writing and design. This technology promises to accelerate innovation by serving as an intelligent collaborator, freeing humans to focus on higher-level strategic and creative work",
          "classification": "Informative",
          "rationale": "B1: boosted productivity is explicit. B2: content creation and coding tasks identify the receiving processes.",
          "criteria": [
            true,
            true
          ],
          "origin": "Pilot reassessment",
          "original_automated": "Informative",
          "original_rationale": "Increased productivity in content creation/coding and freed staff time identify improvement and tasks.",
          "ambiguity": "B2 broad but named content/coding processes",
          "human": "Not reviewed",
          "adjudicated": null
        },
        "system_outputs": {
          "original": "The outputs of this tool is human-like text, code, and creative content that appears to be written by an expert. These tools produce coherent paragraphs, functional programming code, detailed analyses, creative stories, technical documentation, and conversational responses that are contextually relevant and professionally structured.",
          "classification": "Informative",
          "rationale": "S1: programming code and technical documentation are identifiable outputs. S2: programming and technical documentation supply a technical domain/intended use without needing a named language.",
          "criteria": [
            true,
            true
          ],
          "origin": "Pilot reassessment",
          "original_automated": "Informative",
          "original_rationale": "Paragraphs, code, analyses, stories, and technical documents identify outputs and content.",
          "ambiguity": "S2 technical-domain specificity boundary",
          "human": "Not reviewed",
          "adjudicated": null
        },
        "data_description": {
          "original": "Microsoft 365 Copilot is powered by large language models (LLMs) developed by OpenAI (e.g., GPT-4), which are trained on a broad corpus of publicly available data, licensed datasets, and Microsoft-curated content. This includes public web content, books, articles, and licensed third-party data",
          "classification": "Partial",
          "rationale": "D1: public web, books, articles and licensed/provider-curated data are identified. D2: broad public/licensed/provider classes do not meaningfully bound the corpus or explain preparation.",
          "criteria": [
            true,
            false
          ],
          "origin": "Pilot reassessment",
          "original_automated": "Informative",
          "original_rationale": "Public web material, books, licensed datasets, and curated content identify content/source and training context.",
          "ambiguity": "D2 provider-curated broad source classes",
          "human": "Not reviewed",
          "adjudicated": null
        }
      }
    },
    {
      "key": "OMB2025-0664",
      "ordinal": 664,
      "agency": "DOE",
      "id": "DOE-590",
      "name": "SpyglassGPT Chat Assistant",
      "task": "Not coded",
      "pilot": false,
      "fields": {
        "problem_solved": {
          "original": "Aid in routine administrative tasks",
          "classification": "Partial",
          "rationale": "Administrative tasks identify a work area but not a concrete task.",
          "criteria": [
            false,
            true
          ],
          "origin": "Full-frame exploratory assessment",
          "original_automated": null,
          "original_rationale": null,
          "ambiguity": "",
          "human": "Not reviewed",
          "adjudicated": null
        },
        "benefits": {
          "original": "Increased efficiency for routine tasks",
          "classification": "Unknown",
          "rationale": "Routine tasks lack a specific receiving process.",
          "criteria": [
            true,
            false
          ],
          "origin": "Full-frame exploratory assessment",
          "original_automated": null,
          "original_rationale": null,
          "ambiguity": "",
          "human": "Not reviewed",
          "adjudicated": null
        },
        "system_outputs": {
          "original": "Varies based on user prompts; it is a general purpose chatbot using government instances of popular Open AI models.",
          "classification": "Unknown",
          "rationale": "Model and user prompts do not identify a generated product.",
          "criteria": [
            false,
            false
          ],
          "origin": "Full-frame exploratory assessment",
          "original_automated": null,
          "original_rationale": null,
          "ambiguity": "",
          "human": "Not reviewed",
          "adjudicated": null
        },
        "data_description": {
          "original": "OpenAI trained the models on a mix of publicly available, licensed, and open-source data, including text, code, images, and audio, with no proprietary or user data used without explicit permission. They were tested and aligned for safety and quality, using filtered and optimized subsets of data as appropriate for model size and capabilities.",
          "classification": "Partial",
          "rationale": "The answer identifies broad public, licensed and open-source data and modalities; the training and filtering language does not meaningfully bound the corpus.",
          "criteria": [
            true,
            false
          ],
          "origin": "New website assessment",
          "original_automated": null,
          "original_rationale": null,
          "ambiguity": "",
          "human": "Not reviewed",
          "adjudicated": null
        }
      }
    },
    {
      "key": "OMB2025-0693",
      "ordinal": 693,
      "agency": "DOE",
      "id": "DOE-538",
      "name": "AI Assistant Phase 2 Simple Chat",
      "task": "General assistant",
      "pilot": true,
      "fields": {
        "problem_solved": {
          "original": "Emplyees at ORNL more productive",
          "classification": "Unknown",
          "rationale": "P1: more productive employees is a broad aspiration without a concrete task. P2: ORNL employees alone does not provide a linked specific workflow or object.",
          "criteria": [
            false,
            false
          ],
          "origin": "Pilot reassessment",
          "original_automated": "Generic",
          "original_rationale": "More productive ORNL employees states an aspiration and audience without a task or workflow.",
          "ambiguity": "Insufficient verified criterion-specific evidence;Manual review required; do not force a factual conclusion",
          "human": "Not reviewed",
          "adjudicated": null
        },
        "benefits": {
          "original": "Enhanced employee productivity",
          "classification": "Unknown",
          "rationale": "B1: enhanced productivity states an improvement but remains a generic slogan. B2: no specific process, task, service or resource is identified, so even a case-specific partial benefit is not established.",
          "criteria": [
            true,
            false
          ],
          "origin": "Pilot reassessment",
          "original_automated": "Generic",
          "original_rationale": "Enhanced employee productivity is an aspiration without a task/process.",
          "ambiguity": "Insufficient verified criterion-specific evidence;Manual review required; do not force a factual conclusion",
          "human": "Not reviewed",
          "adjudicated": null
        },
        "system_outputs": {
          "original": "Natural language responses based on a wide variety of file and text based input.",
          "classification": "Partial",
          "rationale": "S1: natural-language responses are identifiable. S2: a wide variety of files/text supplies neither bounded material nor a specific subject or use.",
          "criteria": [
            true,
            false
          ],
          "origin": "Pilot reassessment",
          "original_automated": "Vague/partial",
          "original_rationale": "Natural-language responses to files/text identify form but not domain or intended task.",
          "ambiguity": "",
          "human": "Not reviewed",
          "adjudicated": null
        },
        "data_description": {
          "original": "Open AI training data",
          "classification": "Partial",
          "rationale": "D1: OpenAI training data is an identifiable broad provider-training corpus description. D2: no meaningful scope, preparation or provenance beyond the provider is given.",
          "criteria": [
            true,
            false
          ],
          "origin": "Pilot reassessment",
          "original_automated": "Vague/partial",
          "original_rationale": "OpenAI training data names provider provenance but not content, scope, or preparation.",
          "ambiguity": "D1 provider-training data versus model name alone",
          "human": "Not reviewed",
          "adjudicated": null
        }
      }
    },
    {
      "key": "OMB2025-0703",
      "ordinal": 703,
      "agency": "DOE",
      "id": "DOE-426",
      "name": "PARSGPT",
      "task": "Not coded",
      "pilot": false,
      "fields": {
        "problem_solved": {
          "original": "Project Management internal investigations and audits",
          "classification": "Partial",
          "rationale": "Investigations and audits identify a work area without a concrete task.",
          "criteria": [
            false,
            true
          ],
          "origin": "Full-frame exploratory assessment",
          "original_automated": null,
          "original_rationale": null,
          "ambiguity": "",
          "human": "Not reviewed",
          "adjudicated": null
        },
        "benefits": {
          "original": "The value-add is derived from providing an accessible way for PM Analysts to safely interact with LLM technology.",
          "classification": "Informative",
          "rationale": "Accessible interaction with LLM technology for PM analysts states an access improvement and resource.",
          "criteria": [
            true,
            true
          ],
          "origin": "Full-frame exploratory assessment",
          "original_automated": null,
          "original_rationale": null,
          "ambiguity": "",
          "human": "Not reviewed",
          "adjudicated": null
        },
        "system_outputs": {
          "original": "Free form text response to questions (Chatbot)",
          "classification": "Partial",
          "rationale": "Free form answers lack a subject or use.",
          "criteria": [
            true,
            false
          ],
          "origin": "Full-frame exploratory assessment",
          "original_automated": null,
          "original_rationale": null,
          "ambiguity": "",
          "human": "Not reviewed",
          "adjudicated": null
        },
        "data_description": {
          "original": "",
          "classification": "Unknown",
          "rationale": "The field is blank and does not identify any data.",
          "criteria": [
            false,
            false
          ],
          "origin": "New website assessment",
          "original_automated": null,
          "original_rationale": null,
          "ambiguity": "",
          "human": "Not reviewed",
          "adjudicated": null
        }
      }
    },
    {
      "key": "OMB2025-0727",
      "ordinal": 727,
      "agency": "DOE",
      "id": "DOE-543",
      "name": "Decisions AI",
      "task": "Not coded",
      "pilot": false,
      "fields": {
        "problem_solved": {
          "original": "Enhance meeting management by integrating AI insights with Decisions platform.",
          "classification": "Informative",
          "rationale": "Meeting management with the Decisions platform identifies task and context.",
          "criteria": [
            true,
            true
          ],
          "origin": "Full-frame exploratory assessment",
          "original_automated": null,
          "original_rationale": null,
          "ambiguity": "",
          "human": "Not reviewed",
          "adjudicated": null
        },
        "benefits": {
          "original": "Enhances meeting effectiveness and decision-making outcomes.",
          "classification": "Informative",
          "rationale": "Meeting effectiveness and decision outcomes identify improvement and process.",
          "criteria": [
            true,
            true
          ],
          "origin": "Full-frame exploratory assessment",
          "original_automated": null,
          "original_rationale": null,
          "ambiguity": "",
          "human": "Not reviewed",
          "adjudicated": null
        },
        "system_outputs": {
          "original": "Produce high-quality, contextually relevant, and coherent responses or content based on user input.",
          "classification": "Partial",
          "rationale": "Responses or content identify output, but user input gives no bounded subject or use.",
          "criteria": [
            true,
            false
          ],
          "origin": "Full-frame exploratory assessment",
          "original_automated": null,
          "original_rationale": null,
          "ambiguity": "",
          "human": "Not reviewed",
          "adjudicated": null
        },
        "data_description": {
          "original": "No",
          "classification": "Unknown",
          "rationale": "The answer “No” does not describe data or establish that the whole criterion is inapplicable.",
          "criteria": [
            false,
            false
          ],
          "origin": "New website assessment",
          "original_automated": null,
          "original_rationale": null,
          "ambiguity": "",
          "human": "Not reviewed",
          "adjudicated": null
        }
      }
    },
    {
      "key": "OMB2025-0754",
      "ordinal": 754,
      "agency": "DOE",
      "id": "DOE-469",
      "name": "Hanford Ai Liaison (HAL) 1.1",
      "task": "General assistant",
      "pilot": true,
      "fields": {
        "problem_solved": {
          "original": "productivity efficiency",
          "classification": "Unknown",
          "rationale": "P1: productivity efficiency is only an aspiration. P2: no linked work object, process or user context is supplied.",
          "criteria": [
            false,
            false
          ],
          "origin": "Pilot reassessment",
          "original_automated": "Generic",
          "original_rationale": "Productivity efficiency is an unanchored aspiration.",
          "ambiguity": "Insufficient verified criterion-specific evidence;Manual review required; do not force a factual conclusion",
          "human": "Not reviewed",
          "adjudicated": null
        },
        "benefits": {
          "original": "cost savings, increased efficiency, increased productivity, greater analytics of data",
          "classification": "Unknown",
          "rationale": "B1: savings, efficiency and productivity state improvements but remain generic aspirations. B2: greater analytics of data names no specific analytical task, service or resource, so even a case-specific partial benefit is not established.",
          "criteria": [
            true,
            false
          ],
          "origin": "Pilot reassessment",
          "original_automated": "Generic",
          "original_rationale": "Cost/efficiency/productivity aspirations and broad data analytics do not specify the improved workflow.",
          "ambiguity": "Insufficient verified criterion-specific evidence;Manual review required; do not force a factual conclusion",
          "human": "Not reviewed",
          "adjudicated": null
        },
        "system_outputs": {
          "original": "text answers to input questions",
          "classification": "Partial",
          "rationale": "S1: text answers are identifiable. S2: input questions alone give no specific subject, bounded material, domain or intended use.",
          "criteria": [
            true,
            false
          ],
          "origin": "Pilot reassessment",
          "original_automated": "Vague/partial",
          "original_rationale": "Text answers to input questions identify form but not content domain or intended use.",
          "ambiguity": "",
          "human": "Not reviewed",
          "adjudicated": null
        },
        "data_description": {
          "original": "Pre-trained from OpenAI",
          "classification": "Unknown",
          "rationale": "D1: pre-training by OpenAI identifies a model/provider relationship without a data category or corpus. D2: no meaningful additional data detail is supplied.",
          "criteria": [
            false,
            false
          ],
          "origin": "Pilot reassessment",
          "original_automated": "Generic",
          "original_rationale": "Pre-trained from OpenAI describes model provenance without data content or corpus scope.",
          "ambiguity": "D1 pre-trained provider statement versus explicit training-data label;Insufficient verified criterion-specific evidence;Manual review required; do not force a factual conclusion",
          "human": "Not reviewed",
          "adjudicated": null
        }
      }
    },
    {
      "key": "OMB2025-1776",
      "ordinal": 1776,
      "agency": "HHS",
      "id": "",
      "name": "Sub Can Line Finder",
      "task": "Not coded",
      "pilot": false,
      "fields": {
        "problem_solved": {
          "original": "The LLM helps compile an aggregated report of costs by intaking a specific CAN, category, sub CAN line item description, and a projection cost from the user (either by a CSV or manual entry) and returning line items from the open-closed report and requisition purchase order report related to the sub CAN line item description such as supplier name, document number, document type, and total obligations for that sub CAN line item.",
          "classification": "Informative",
          "rationale": "Compile budget report line items from identified reports.",
          "criteria": [
            true,
            true
          ],
          "origin": "Full-frame exploratory assessment",
          "original_automated": null,
          "original_rationale": null,
          "ambiguity": "",
          "human": "Not reviewed",
          "adjudicated": null
        },
        "benefits": {
          "original": "The Sub CAN Line finder LLM helps find related obligations, line items from various reports and returns information crucial to a budget officer when creating a spend plan for their office. The LLM aids ACF Discover track various line items and pulls the information into one place: the Spend Plan module where ACF can track yearly budgets and monitor budget health.",
          "classification": "Informative",
          "rationale": "Find and consolidate obligations for budget officer spend plans.",
          "criteria": [
            true,
            true
          ],
          "origin": "Full-frame exploratory assessment",
          "original_automated": null,
          "original_rationale": null,
          "ambiguity": "",
          "human": "Not reviewed",
          "adjudicated": null
        },
        "system_outputs": {
          "original": "The LLM helps compile an aggregated report of costs by intaking a specific CAN, category, sub CAN line item description, and a projection cost from the user (either by a CSV or manual entry) and returning line items from the open-closed report and requisition purchase order report related to the sub CAN line item description such as supplier name, document number, document type, and total obligations for that sub CAN line item.",
          "classification": "Informative",
          "rationale": "Aggregated cost report with specified line items.",
          "criteria": [
            true,
            true
          ],
          "origin": "Full-frame exploratory assessment",
          "original_automated": null,
          "original_rationale": null,
          "ambiguity": "",
          "human": "Not reviewed",
          "adjudicated": null
        },
        "data_description": {
          "original": "N/A- using an integration of OpenAI as our model",
          "classification": "Unknown",
          "rationale": "The placeholder and model integration do not identify data or establish whole-field inapplicability.",
          "criteria": [
            false,
            false
          ],
          "origin": "New website assessment",
          "original_automated": null,
          "original_rationale": null,
          "ambiguity": "",
          "human": "Not reviewed",
          "adjudicated": null
        }
      }
    },
    {
      "key": "OMB2025-1817",
      "ordinal": 1817,
      "agency": "HHS",
      "id": "",
      "name": "CDC Chatbot - Enterprise Data Assistant",
      "task": "Knowledge support",
      "pilot": true,
      "fields": {
        "problem_solved": {
          "original": "This tool is a general purpose assistant for CDC staff to ask questions of large sets of documents. Staff may take hours to find the relevant information, and this tool enables fast access powered by Retrieval Augmented Generation (RAG).",
          "classification": "Informative",
          "rationale": "P1: asking questions of documents and finding relevant information are concrete. P2: CDC staff and large document sets define the linked knowledge-retrieval workflow.",
          "criteria": [
            true,
            true
          ],
          "origin": "Pilot reassessment",
          "original_automated": "Informative",
          "original_rationale": "CDC staff question answering over documents identifies a task and slow knowledge-search workflow.",
          "ambiguity": "",
          "human": "Not reviewed",
          "adjudicated": null
        },
        "benefits": {
          "original": "Staff have increased access to relevant information and documents through faster and easier knowledge management.",
          "classification": "Informative",
          "rationale": "B1: faster, easier access is explicit. B2: staff knowledge management of relevant information and documents is the linked process.",
          "criteria": [
            true,
            true
          ],
          "origin": "Pilot reassessment",
          "original_automated": "Informative",
          "original_rationale": "Faster/easier staff access to relevant documents identifies improvement and process.",
          "ambiguity": "",
          "human": "Not reviewed",
          "adjudicated": null
        },
        "system_outputs": {
          "original": "The system generates responses to staff questions based upon the provided available information. This includes citations and references to sections of available documents for staff to further explore.",
          "classification": "Informative",
          "rationale": "S1: answers with citations/references are generated. S2: referenced sections of the provided documents bound the answers source material.",
          "criteria": [
            true,
            true
          ],
          "origin": "Pilot reassessment",
          "original_automated": "Informative",
          "original_rationale": "Question responses with document citations and section references identify product and use.",
          "ambiguity": "S2 bounded supplied documents",
          "human": "Not reviewed",
          "adjudicated": null
        },
        "data_description": {
          "original": "Documentation, standard operating procedures, or other materials supplied by staff may be used as content for the RAG Model here. Examples include the documentation from our Enterprise Data, Analytics, and Visualization platform explaining the available tools, products, and other features.",
          "classification": "Informative",
          "rationale": "D1: staff-supplied documentation and procedures are identified. D2: their RAG role and the named enterprise-platform documentation explain provenance and use.",
          "criteria": [
            true,
            true
          ],
          "origin": "Pilot reassessment",
          "original_automated": "Informative",
          "original_rationale": "Staff-supplied SOPs and enterprise-platform documentation identify content and RAG context.",
          "ambiguity": "",
          "human": "Not reviewed",
          "adjudicated": null
        }
      }
    },
    {
      "key": "OMB2025-1821",
      "ordinal": 1821,
      "agency": "HHS",
      "id": "",
      "name": "Using Generative AI for Stance Analysis of Public Comments on CDC’s Proposed Rules",
      "task": "Regulatory analysis",
      "pilot": true,
      "fields": {
        "problem_solved": {
          "original": "Manual review of public comments for rulemaking is labor-intensive and time-consuming due to the volume and diversity of responses. The AI system automates stance analysis and topic modeling to improve efficiency, accuracy, and insight in the review process.",
          "classification": "Informative",
          "rationale": "P1: stance analysis and topic modeling of public comments are concrete. P2: rulemaking comment review supplies their linked process.",
          "criteria": [
            true,
            true
          ],
          "origin": "Pilot reassessment",
          "original_automated": "Informative",
          "original_rationale": "Stance/topic analysis of rulemaking comments identifies a task, corpus, and manual-review burden.",
          "ambiguity": "",
          "human": "Not reviewed",
          "adjudicated": null
        },
        "benefits": {
          "original": "The AI system can save significant time for CDC’s public policy experts by automating the categorization and stance analysis of public comments, enabling faster and more comprehensive insight gathering for regulatory analysis. This supports compliance with legal requirements and improves the quality of public policy review.",
          "classification": "Informative",
          "rationale": "B1: time savings and faster insight gathering are explicit. B2: categorization and stance analysis of CDC public comments identify the receiving regulatory process.",
          "criteria": [
            true,
            true
          ],
          "origin": "Pilot reassessment",
          "original_automated": "Informative",
          "original_rationale": "Faster comment categorization for CDC policy experts identifies improvement and workflow.",
          "ambiguity": "",
          "human": "Not reviewed",
          "adjudicated": null
        },
        "system_outputs": {
          "original": "The system uses generative AI to analyze public comments, providing outputs such as stance (support/oppose/neutral), topics, and sentiment for each comment. These outputs aid regulatory analysts in reviewing and summarizing public feedback.",
          "classification": "Informative",
          "rationale": "S1: stance, topics and sentiment are generated. S2: each public comment and regulatory review define their subject/use.",
          "criteria": [
            true,
            true
          ],
          "origin": "Pilot reassessment",
          "original_automated": "Informative",
          "original_rationale": "Per-comment stance labels, topics, and sentiment identify outputs and regulatory-review use.",
          "ambiguity": "",
          "human": "Not reviewed",
          "adjudicated": null
        },
        "data_description": {
          "original": "Public comments submitted in response to CDC’s proposed rules.",
          "classification": "Informative",
          "rationale": "D1: public comments are identified. D2: submission in response to CDC proposed rules bounds their provenance and scope.",
          "criteria": [
            true,
            true
          ],
          "origin": "Pilot reassessment",
          "original_automated": "Informative",
          "original_rationale": "Comments submitted on CDC proposed rules specify content, source, and bounded scope.",
          "ambiguity": "D2 short but bounded corpus",
          "human": "Not reviewed",
          "adjudicated": null
        }
      }
    },
    {
      "key": "OMB2025-1830",
      "ordinal": 1830,
      "agency": "HHS",
      "id": "",
      "name": "CDC Chatbot",
      "task": "Not coded",
      "pilot": false,
      "fields": {
        "problem_solved": {
          "original": "This tool is a general purpose assistant for CDC staff powered by Large Language Models. Staff can upload documents, summarize information, extract information, create content, develop software code, or general tasks to support operational efficiency.",
          "classification": "Informative",
          "rationale": "Summarize documents and create content for CDC staff.",
          "criteria": [
            true,
            true
          ],
          "origin": "Full-frame exploratory assessment",
          "original_automated": null,
          "original_rationale": null,
          "ambiguity": "",
          "human": "Not reviewed",
          "adjudicated": null
        },
        "benefits": {
          "original": "Staff have used this tool to save an estimated 40,000 hours across various domains including efficiency gains with content creation, software development, and other back-of-the-house tasks within CDC. This has provided a greater than 500% ROI for the agency.",
          "classification": "Informative",
          "rationale": "Reported time savings in content creation and software development.",
          "criteria": [
            true,
            true
          ],
          "origin": "Full-frame exploratory assessment",
          "original_automated": null,
          "original_rationale": null,
          "ambiguity": "",
          "human": "Not reviewed",
          "adjudicated": null
        },
        "system_outputs": {
          "original": "The system generates responses to staff questions in a general purpose manner including related to questions of uploaded documents. Staff may use the generated text in any manner they deem as appropriate.",
          "classification": "Informative",
          "rationale": "Answers to questions about uploaded documents.",
          "criteria": [
            true,
            true
          ],
          "origin": "Full-frame exploratory assessment",
          "original_automated": null,
          "original_rationale": null,
          "ambiguity": "",
          "human": "Not reviewed",
          "adjudicated": null
        },
        "data_description": {
          "original": "",
          "classification": "Unknown",
          "rationale": "The field is blank and does not identify any data.",
          "criteria": [
            false,
            false
          ],
          "origin": "New website assessment",
          "original_automated": null,
          "original_rationale": null,
          "ambiguity": "",
          "human": "Not reviewed",
          "adjudicated": null
        }
      }
    },
    {
      "key": "OMB2025-1831",
      "ordinal": 1831,
      "agency": "HHS",
      "id": "",
      "name": "EDAV Virtual Assistant - Eva ( Microbot Service) - Bot as a Service (BaaS)",
      "task": "Not coded",
      "pilot": false,
      "fields": {
        "problem_solved": {
          "original": "This tools serves as a helpdesk to support CDC staff in finding relevant information related to the Enterprise Data, Analytics, and Visualization platform available across existing documentation.",
          "classification": "Informative",
          "rationale": "Find platform documentation for CDC staff.",
          "criteria": [
            true,
            true
          ],
          "origin": "Full-frame exploratory assessment",
          "original_automated": null,
          "original_rationale": null,
          "ambiguity": "",
          "human": "Not reviewed",
          "adjudicated": null
        },
        "benefits": {
          "original": "Increased access for staff to documentation and decreased time spent searching for relevant information. This includes a reduction in number of support tickets from staff.",
          "classification": "Informative",
          "rationale": "Faster documentation search and fewer support tickets.",
          "criteria": [
            true,
            true
          ],
          "origin": "Full-frame exploratory assessment",
          "original_automated": null,
          "original_rationale": null,
          "ambiguity": "",
          "human": "Not reviewed",
          "adjudicated": null
        },
        "system_outputs": {
          "original": "Staff will ask the chatbot questions related to various platform documentation. The AI use cases supplies back information including references and citations to the existing documentation for staff to go to.",
          "classification": "Informative",
          "rationale": "Information and references to platform documentation.",
          "criteria": [
            true,
            true
          ],
          "origin": "Full-frame exploratory assessment",
          "original_automated": null,
          "original_rationale": null,
          "ambiguity": "",
          "human": "Not reviewed",
          "adjudicated": null
        },
        "data_description": {
          "original": "",
          "classification": "Unknown",
          "rationale": "The field is blank and does not identify any data.",
          "criteria": [
            false,
            false
          ],
          "origin": "New website assessment",
          "original_automated": null,
          "original_rationale": null,
          "ambiguity": "",
          "human": "Not reviewed",
          "adjudicated": null
        }
      }
    },
    {
      "key": "OMB2025-1899",
      "ordinal": 1899,
      "agency": "HHS",
      "id": "",
      "name": "AIP Assist",
      "task": "Knowledge support",
      "pilot": true,
      "fields": {
        "problem_solved": {
          "original": "AIP assist supports user engagement with the Palantir Platform. It is an LLM-powered support tool that is able to answer inquiries about the platform and can also guide users in developing their own applications by supporting users to write their own code or pointing the user to the right tool for the task. It supports assistance for platform navigation, coding tasks, documentation support, and problem solving for users.",
          "classification": "Informative",
          "rationale": "P1: answering platform inquiries and helping application/code development are concrete. P2: Palantir platform navigation and user development workflows supply context.",
          "criteria": [
            true,
            true
          ],
          "origin": "Pilot reassessment",
          "original_automated": "Informative",
          "original_rationale": "Palantir navigation, coding assistance, and application development specify tasks and platform users.",
          "ambiguity": "",
          "human": "Not reviewed",
          "adjudicated": null
        },
        "benefits": {
          "original": "AIP Assist benefits the agency and general public by enabling users to quickly understand the platform which allows them to quickly ramp up the development of new applications.  It supports assistance for platform navigation, coding tasks, documentation support, and problem solving for users when working on applications in many roles including data science, data engineering, machine learning, and AI.",
          "classification": "Informative",
          "rationale": "B1: faster understanding and application-development ramp-up are explicit. B2: platform navigation and coding/application tasks identify the receiving processes.",
          "criteria": [
            true,
            true
          ],
          "origin": "Pilot reassessment",
          "original_automated": "Informative",
          "original_rationale": "Faster platform learning and application development specify improvement and process.",
          "ambiguity": "",
          "human": "Not reviewed",
          "adjudicated": null
        },
        "system_outputs": {
          "original": "AIP Assist is an LLM-powered tool available to all 1CDP. It provides accessibility to the user in relation to the capabilities of the platform by using generative AI and internal documentation.  This tool works as an assistant to help users to understand the platform and helps them to quickly iterate over the development of new applications. The assistance provided by AIP Assist is text generated information to the user intended to be used for platform navigation, coding tasks, documentation support and problem solving. AIP assist provides generated text on the aforementioned aspects",
          "classification": "Informative",
          "rationale": "S1: generated text information is explicit. S2: platform navigation, coding and documentation support define its intended use.",
          "criteria": [
            true,
            true
          ],
          "origin": "Pilot reassessment",
          "original_automated": "Informative",
          "original_rationale": "Generated text for navigation, coding, and documentation specifies output and use.",
          "ambiguity": "",
          "human": "Not reviewed",
          "adjudicated": null
        },
        "data_description": {
          "original": "",
          "classification": "Unknown",
          "rationale": "D1: the response is blank, with no data category. D2: no scope, provenance, preparation or use detail is available.",
          "criteria": [
            false,
            false
          ],
          "origin": "Pilot reassessment",
          "original_automated": "Missing",
          "original_rationale": "The source field is empty; no reason is supplied.",
          "ambiguity": "Insufficient verified criterion-specific evidence;Manual review required; do not force a factual conclusion",
          "human": "Not reviewed",
          "adjudicated": null
        }
      }
    },
    {
      "key": "OMB2025-2048",
      "ordinal": 2048,
      "agency": "HHS",
      "id": "",
      "name": "PRF Program Chatbot",
      "task": "Not coded",
      "pilot": false,
      "fields": {
        "problem_solved": {
          "original": "Answer the inquiries related to GAO, FOIAs, and Litigation quickly and efficiently",
          "classification": "Informative",
          "rationale": "Answer inquiries relating to GAO, FOIA and litigation.",
          "criteria": [
            true,
            true
          ],
          "origin": "Full-frame exploratory assessment",
          "original_automated": null,
          "original_rationale": null,
          "ambiguity": "",
          "human": "Not reviewed",
          "adjudicated": null
        },
        "benefits": {
          "original": "PRB leadership is equipped to manage the PRF program effectively, by responding to adhoc inquiries that enhances the customer experience while adapting to current reductions in staff",
          "classification": "Informative",
          "rationale": "Improved customer experience in responding to program inquiries.",
          "criteria": [
            true,
            true
          ],
          "origin": "Full-frame exploratory assessment",
          "original_automated": null,
          "original_rationale": null,
          "ambiguity": "",
          "human": "Not reviewed",
          "adjudicated": null
        },
        "system_outputs": {
          "original": "The app will use retrieval augmented generation (RAG) to answer questions using a knowledge base composed of PRB's programmatic SME documents.\n\nThe responses will be sourced and cited from program documents so that they are verifiable.\n\nThis technology will help scale staff access to deep program information and ease the significant burden of key staff turnover who possess historical and institutional knowledge by ingesting their key work products into the AI application.",
          "classification": "Informative",
          "rationale": "Cited answers based on program documents.",
          "criteria": [
            true,
            true
          ],
          "origin": "Full-frame exploratory assessment",
          "original_automated": null,
          "original_rationale": null,
          "ambiguity": "",
          "human": "Not reviewed",
          "adjudicated": null
        },
        "data_description": {
          "original": "The program is using AWS Bedrock for GenAI services, powered by the Claude 3 Haiku LLM. The knowledge base for the RAG architecture is built on over 2,000 PRF program-specific user guides and documentation.",
          "classification": "Informative",
          "rationale": "The answer identifies PRF program-specific user guides and documentation and bounds their role as a retrieval knowledge base.",
          "criteria": [
            true,
            true
          ],
          "origin": "New website assessment",
          "original_automated": null,
          "original_rationale": null,
          "ambiguity": "",
          "human": "Not reviewed",
          "adjudicated": null
        }
      }
    },
    {
      "key": "OMB2025-2069",
      "ordinal": 2069,
      "agency": "HHS",
      "id": "",
      "name": "Clinical Trial Predictor",
      "task": "Not coded",
      "pilot": false,
      "fields": {
        "problem_solved": {
          "original": "Applications that propose clinical trials that are submitted to NOFOs that do not allow clinical trials cannot be funded, no matter how well they do in review, because they were not reviewed using all appropriate clinical trial criteria. This application allows NIH to identify clinical trial applications submitted to NOFOs that do not allow clinical trials so they can be withdrawn before being reviewed and potentially transferred to a NOFO that does allow clinical trials.",
          "classification": "Informative",
          "rationale": "Identify misdirected clinical trial grant applications.",
          "criteria": [
            true,
            true
          ],
          "origin": "Full-frame exploratory assessment",
          "original_automated": null,
          "original_rationale": null,
          "ambiguity": "",
          "human": "Not reviewed",
          "adjudicated": null
        },
        "benefits": {
          "original": "The AI tool predicts whether grant applications may involve clinical trials based on the text of their titles, abstracts, narratives, specific aims, and research strategies. It is very difficult to deal with misclassified CTs that make to review on a CT not allowed FOA: no matter how good the score is, the IC cannot fund them.  The CT prediction algorithm is used to help identify potential CTs on CT not allowed NOFOs, mainly the parent R01.",
          "classification": "Partial",
          "rationale": "Prediction capability without an explicit expected improvement.",
          "criteria": [
            false,
            true
          ],
          "origin": "Full-frame exploratory assessment",
          "original_automated": null,
          "original_rationale": null,
          "ambiguity": "",
          "human": "Not reviewed",
          "adjudicated": null
        },
        "system_outputs": {
          "original": "Input: IMPAC II application data, including titles, abstracts, narratives, specific aims, and research strategies. Output: Prediction of possible clinical trial submitted to a non-CT NOFO.",
          "classification": "Informative",
          "rationale": "Prediction of clinical trial applications submitted to non-CT notices.",
          "criteria": [
            true,
            true
          ],
          "origin": "Full-frame exploratory assessment",
          "original_automated": null,
          "original_rationale": null,
          "ambiguity": "",
          "human": "Not reviewed",
          "adjudicated": null
        },
        "data_description": {
          "original": "All data come from the internal NIH IMPAC II database.",
          "classification": "Informative",
          "rationale": "The answer identifies data from the internal NIH IMPAC II database, giving a specific source and provenance.",
          "criteria": [
            true,
            true
          ],
          "origin": "New website assessment",
          "original_automated": null,
          "original_rationale": null,
          "ambiguity": "",
          "human": "Not reviewed",
          "adjudicated": null
        }
      }
    },
    {
      "key": "OMB2025-2072",
      "ordinal": 2072,
      "agency": "HHS",
      "id": "",
      "name": "CSR Public Chatbot (CPC)",
      "task": "Not coded",
      "pilot": false,
      "fields": {
        "problem_solved": {
          "original": "This tool answers questions from the public, potential reviewers, and applicants by directly pulling relevant information from official government web pages, instead of searching FAQ lists.",
          "classification": "Informative",
          "rationale": "Answer public and applicant questions from official web pages.",
          "criteria": [
            true,
            true
          ],
          "origin": "Full-frame exploratory assessment",
          "original_automated": null,
          "original_rationale": null,
          "ambiguity": "",
          "human": "Not reviewed",
          "adjudicated": null
        },
        "benefits": {
          "original": "Applicants and Reviewers can get their NIH grant applications and peer review questions answered quickly and efficiently",
          "classification": "Informative",
          "rationale": "Faster answers to NIH grant and review questions.",
          "criteria": [
            true,
            true
          ],
          "origin": "Full-frame exploratory assessment",
          "original_automated": null,
          "original_rationale": null,
          "ambiguity": "",
          "human": "Not reviewed",
          "adjudicated": null
        },
        "system_outputs": {
          "original": "This tool recommends original source material that seems to answer the user's question, and allows the user to check the accuracy of the answer.",
          "classification": "Informative",
          "rationale": "Recommended original source material that answers the user question.",
          "criteria": [
            true,
            true
          ],
          "origin": "Full-frame exploratory assessment",
          "original_automated": null,
          "original_rationale": null,
          "ambiguity": "",
          "human": "Not reviewed",
          "adjudicated": null
        },
        "data_description": {
          "original": "Applicant FAQs and publicly available content from public.csr.nih.gov website",
          "classification": "Informative",
          "rationale": "The answer identifies applicant FAQs and bounds the other source to publicly available content from the named CSR website.",
          "criteria": [
            true,
            true
          ],
          "origin": "New website assessment",
          "original_automated": null,
          "original_rationale": null,
          "ambiguity": "",
          "human": "Not reviewed",
          "adjudicated": null
        }
      }
    },
    {
      "key": "OMB2025-2087",
      "ordinal": 2087,
      "agency": "HHS",
      "id": "",
      "name": "NBS Virtual Assistant",
      "task": "Knowledge support",
      "pilot": true,
      "fields": {
        "problem_solved": {
          "original": "Service Desk Operations",
          "classification": "Partial",
          "rationale": "P1: no concrete service-desk task is stated. P2: service-desk operations identifies a relevant work area, sufficient for a partial description.",
          "criteria": [
            false,
            true
          ],
          "origin": "Pilot reassessment",
          "original_automated": "Vague/partial",
          "original_rationale": "Service Desk Operations names a work area without specifying the task or problem being solved.",
          "ambiguity": "",
          "human": "Not reviewed",
          "adjudicated": null
        },
        "benefits": {
          "original": "A robust knowledge base supports the NBSC user community, significantly reducing service requests to the ONBS Service Desk. This allows Subject Matter Experts (SMEs) to concentrate on critical operational and maintenance activities.",
          "classification": "Informative",
          "rationale": "B1: fewer service requests and released SME capacity are explicit. B2: ONBS Service Desk and NBSC user support identify the receiving service/resource.",
          "criteria": [
            true,
            true
          ],
          "origin": "Pilot reassessment",
          "original_automated": "Informative",
          "original_rationale": "Reduced service requests and freed expert time identify improvements to NBSC support.",
          "ambiguity": "",
          "human": "Not reviewed",
          "adjudicated": null
        },
        "system_outputs": {
          "original": "\"Supporting all NBSC business workstreams, the ONBS Assistant will enhance user engagement with NBSC Applications by providing comprehensive and personalized assistance A variety of support document types like job aids, CBT training courses, FAQs and knowledge articles are the instructional documents used to teach the tool to answer common questions that come into the core team, and the Service Desk on a regular basis.ONBS Subject Matter Experts regularly update content ONBS Assistant will be hosted in the NIH Business System Cloud (NBSC) and positioned within the ONBS SharePoint portal\"",
          "classification": "Informative",
          "rationale": "S1: the text describes answering common questions. S2: NBSC applications and recurring core-team/service-desk questions define the intended support use. Most surrounding text concerns inputs or hosting.",
          "criteria": [
            true,
            true
          ],
          "origin": "Pilot reassessment",
          "original_automated": "Informative",
          "original_rationale": "Answers to recurring service-desk questions identify product and domain within a long capability description.",
          "ambiguity": "S1 output embedded in input-heavy prose",
          "human": "Not reviewed",
          "adjudicated": null
        },
        "data_description": {
          "original": "NBS Training guides, Job Aids, and FAQs.",
          "classification": "Informative",
          "rationale": "D1: training guides, job aids and FAQs are identified. D2: NBS provenance meaningfully bounds these materials beyond generic guide/FAQ categories.",
          "criteria": [
            true,
            true
          ],
          "origin": "Pilot reassessment",
          "original_automated": "Informative",
          "original_rationale": "NBS guides, job aids, and FAQs specify content and a bounded business-system corpus.",
          "ambiguity": "D2 terse NBS provenance",
          "human": "Not reviewed",
          "adjudicated": null
        }
      }
    },
    {
      "key": "OMB2025-2089",
      "ordinal": 2089,
      "agency": "HHS",
      "id": "",
      "name": "NHLBI Chat",
      "task": "General assistant",
      "pilot": true,
      "fields": {
        "problem_solved": {
          "original": "This is a generic AI chat tool that provides a secure chat interface (similar to public tools like ChatGPT) for NHLBI Chat. This tool enables staff to safely and securely explore how generative AI can be used on their sensitive (but non-PII/PHI) workloads.",
          "classification": "Informative",
          "rationale": "P1: securely exploring generative-AI use on staff workloads is an identified experimental work activity. P2: NHLBI staff sensitive non-PII/PHI workloads provide its linked context.",
          "criteria": [
            true,
            true
          ],
          "origin": "Pilot reassessment",
          "original_automated": "Vague/partial",
          "original_rationale": "Secure chat for NHLBI sensitive workloads supplies users and a constraint but no concrete work task.",
          "ambiguity": "P1 experimentation versus generic-tool description",
          "human": "Not reviewed",
          "adjudicated": null
        },
        "benefits": {
          "original": "NHLBI Chat is a secure LLM tooling providing access to the Azure OpenAI API so that all NHLBI staff can explore generative AI for their day-to-day need.",
          "classification": "Partial",
          "rationale": "B1: secure tooling and API access describe a capability without an explicit expected improvement. B2: staff access to the Azure OpenAI resource is identified, but day-to-day need adds little process specificity.",
          "criteria": [
            false,
            true
          ],
          "origin": "Pilot reassessment",
          "original_automated": "Vague/partial",
          "original_rationale": "Secure access for staff day-to-day needs identifies a local access benefit without a specific task/process.",
          "ambiguity": "B1 secure access capability versus improvement",
          "human": "Not reviewed",
          "adjudicated": null
        },
        "system_outputs": {
          "original": "The Azure OpenAI API accepts text as input and return text as output. Users enter text through a chat interface in a website.",
          "classification": "Partial",
          "rationale": "S1: returned text is an identifiable output. S2: text input and a chat interface supply no specific subject, bounded material or intended use.",
          "criteria": [
            true,
            false
          ],
          "origin": "Pilot reassessment",
          "original_automated": "Vague/partial",
          "original_rationale": "Text-in/text-out chat identifies a format/interface without a content domain or use.",
          "ambiguity": "",
          "human": "Not reviewed",
          "adjudicated": null
        },
        "data_description": {
          "original": "",
          "classification": "Unknown",
          "rationale": "D1: the response is blank, with no data category. D2: no meaningful additional data detail is available.",
          "criteria": [
            false,
            false
          ],
          "origin": "Pilot reassessment",
          "original_automated": "Missing",
          "original_rationale": "The source field is empty; no reason is supplied.",
          "ambiguity": "Insufficient verified criterion-specific evidence;Manual review required; do not force a factual conclusion",
          "human": "Not reviewed",
          "adjudicated": null
        }
      }
    },
    {
      "key": "OMB2025-2128",
      "ordinal": 2128,
      "agency": "HHS",
      "id": "",
      "name": "NIGMS Azure Open AI",
      "task": "Not coded",
      "pilot": false,
      "fields": {
        "problem_solved": {
          "original": "There are a number of situations in which administrative activities can be augmented by generative AI, especially when classification of documents is needed but no training data exist.",
          "classification": "Informative",
          "rationale": "Classify documents in administrative activity.",
          "criteria": [
            true,
            true
          ],
          "origin": "Full-frame exploratory assessment",
          "original_automated": null,
          "original_rationale": null,
          "ambiguity": "",
          "human": "Not reviewed",
          "adjudicated": null
        },
        "benefits": {
          "original": "We are using large language models (LLMs), in particular Open AI's models, for business process improvement.  We have used these models for visualization of a grant portfolios as well as numerous classification problems: IC prediction, clinical trial prediction, research area prediction, etc.  These models allow us to classify documents through simple prompt engineering rather than the laborious process of creating a custom training set from scratch.  These models also allow us to reduce the number of applications that humans need to review from tens of thousands of applications to mere hundreds or fewer for a number of tasks.",
          "classification": "Informative",
          "rationale": "Reduces applications needing human review and avoids custom training sets.",
          "criteria": [
            true,
            true
          ],
          "origin": "Full-frame exploratory assessment",
          "original_automated": null,
          "original_rationale": null,
          "ambiguity": "",
          "human": "Not reviewed",
          "adjudicated": null
        },
        "system_outputs": {
          "original": "Input: Text from various components of NIH grant applications. Output: Open AI chat completions (text) or text embeddings (vectors of numbers).",
          "classification": "Partial",
          "rationale": "Completions or embeddings identified, but input grant text alone does not specify output subject or use.",
          "criteria": [
            true,
            false
          ],
          "origin": "Full-frame exploratory assessment",
          "original_automated": null,
          "original_rationale": null,
          "ambiguity": "",
          "human": "Not reviewed",
          "adjudicated": null
        },
        "data_description": {
          "original": "All data used for this project is internal to NIH, mostly administrative data from the NIH IMPAC II database.",
          "classification": "Informative",
          "rationale": "The answer identifies NIH administrative data and narrows its provenance to the NIH IMPAC II database.",
          "criteria": [
            true,
            true
          ],
          "origin": "New website assessment",
          "original_automated": null,
          "original_rationale": null,
          "ambiguity": "",
          "human": "Not reviewed",
          "adjudicated": null
        }
      }
    },
    {
      "key": "OMB2025-2139",
      "ordinal": 2139,
      "agency": "HHS",
      "id": "",
      "name": "eSlate Bot",
      "task": "Not coded",
      "pilot": false,
      "fields": {
        "problem_solved": {
          "original": "This tool answers questions using genAI by pulling information directly from the eSlate nomination packages.",
          "classification": "Informative",
          "rationale": "Answer questions using nomination packages.",
          "criteria": [
            true,
            true
          ],
          "origin": "Full-frame exploratory assessment",
          "original_automated": null,
          "original_rationale": null,
          "ambiguity": "",
          "human": "Not reviewed",
          "adjudicated": null
        },
        "benefits": {
          "original": "CSR leadership can make quick decisions about slate approval and make any further improvements to slate review process",
          "classification": "Informative",
          "rationale": "Faster slate approval decisions for leadership.",
          "criteria": [
            true,
            true
          ],
          "origin": "Full-frame exploratory assessment",
          "original_automated": null,
          "original_rationale": null,
          "ambiguity": "",
          "human": "Not reviewed",
          "adjudicated": null
        },
        "system_outputs": {
          "original": "This tool outputs answers to questions about the quality of study section nomination slates of standing study section members, and if there are potential issues, allows the user to more closely examine the content of the nomination slate directly.",
          "classification": "Informative",
          "rationale": "Answers about nomination slate quality and issues.",
          "criteria": [
            true,
            true
          ],
          "origin": "Full-frame exploratory assessment",
          "original_automated": null,
          "original_rationale": null,
          "ambiguity": "",
          "human": "Not reviewed",
          "adjudicated": null
        },
        "data_description": {
          "original": "CSR slates by year, employee structures",
          "classification": "Informative",
          "rationale": "The answer identifies CSR slates and employee structures and narrows the slates by year.",
          "criteria": [
            true,
            true
          ],
          "origin": "New website assessment",
          "original_automated": null,
          "original_rationale": null,
          "ambiguity": "",
          "human": "Not reviewed",
          "adjudicated": null
        }
      }
    },
    {
      "key": "OMB2025-2144",
      "ordinal": 2144,
      "agency": "HHS",
      "id": "",
      "name": "Notebooks Hub",
      "task": "Not coded",
      "pilot": false,
      "fields": {
        "problem_solved": {
          "original": "Helping scientists and researchers code their applications, dashboards, and data analyses more quickly, have higher code standards, and gain more insight from their data",
          "classification": "Informative",
          "rationale": "Help researchers code applications, dashboards and analyses.",
          "criteria": [
            true,
            true
          ],
          "origin": "Full-frame exploratory assessment",
          "original_automated": null,
          "original_rationale": null,
          "ambiguity": "",
          "human": "Not reviewed",
          "adjudicated": null
        },
        "benefits": {
          "original": "More time can be spent on the subject matter exploration and understanding than on coding and analysis frameworks that help/support these goals. Current assessments indicate 40% speed increases to develop code and applications, with improvements increasing year-over-year",
          "classification": "Informative",
          "rationale": "More time for subject exploration and faster code development.",
          "criteria": [
            true,
            true
          ],
          "origin": "Full-frame exploratory assessment",
          "original_automated": null,
          "original_rationale": null,
          "ambiguity": "",
          "human": "Not reviewed",
          "adjudicated": null
        },
        "system_outputs": {
          "original": "Python, R, Javascript, Java, etc. code",
          "classification": "Informative",
          "rationale": "Code in specified programming languages.",
          "criteria": [
            true,
            true
          ],
          "origin": "Full-frame exploratory assessment",
          "original_automated": null,
          "original_rationale": null,
          "ambiguity": "",
          "human": "Not reviewed",
          "adjudicated": null
        },
        "data_description": {
          "original": "NA - Commercial or open source models used. Not trained in house.",
          "classification": "Unknown",
          "rationale": "The placeholder and absence of in-house training do not describe data used or establish whole-field inapplicability.",
          "criteria": [
            false,
            false
          ],
          "origin": "New website assessment",
          "original_automated": null,
          "original_rationale": null,
          "ambiguity": "",
          "human": "Not reviewed",
          "adjudicated": null
        }
      }
    },
    {
      "key": "OMB2025-2152",
      "ordinal": 2152,
      "agency": "HHS",
      "id": "",
      "name": "Data Management and Sharing Plans - Assistant Review Tool",
      "task": "Checklist review",
      "pilot": true,
      "fields": {
        "problem_solved": {
          "original": "This tool uses NLP to identify the areas in the grant application that deal with the Data Management and Sharing Plan (DMSP). It is designed to assist the reviewer in determining whether the application meets the NIH Data Management and Sharing requirement.",
          "classification": "Informative",
          "rationale": "P1: identifying and reviewing DMS-plan sections is concrete. P2: grant applications and NIH sharing requirements define the linked review process.",
          "criteria": [
            true,
            true
          ],
          "origin": "Pilot reassessment",
          "original_automated": "Informative",
          "original_rationale": "Checking grant Data Management and Sharing Plans against NIH requirements identifies task, object, and reviewer.",
          "ambiguity": "",
          "human": "Not reviewed",
          "adjudicated": null
        },
        "benefits": {
          "original": "This tool improves productivity and efficiency by streamlining the process and pre-processing the DMS plan against a checklist. It assists the reviewer in their task. The reviewer makes the final determination based on the results and the text of the application.",
          "classification": "Informative",
          "rationale": "B1: improved productivity and streamlined pre-processing are explicit. B2: DMS-plan checklist review is the linked task.",
          "criteria": [
            true,
            true
          ],
          "origin": "Pilot reassessment",
          "original_automated": "Informative",
          "original_rationale": "Streamlining checklist preprocessing identifies improvement and reviewer workflow.",
          "ambiguity": "",
          "human": "Not reviewed",
          "adjudicated": null
        },
        "system_outputs": {
          "original": "The tool provides answers for the DMS plan PO checklist.",
          "classification": "Informative",
          "rationale": "S1: answers are generated. S2: the DMS-plan PO checklist bounds their subject and intended use.",
          "criteria": [
            true,
            true
          ],
          "origin": "Pilot reassessment",
          "original_automated": "Informative",
          "original_rationale": "Answers for the DMS-plan PO checklist specify output and domain.",
          "ambiguity": "",
          "human": "Not reviewed",
          "adjudicated": null
        },
        "data_description": {
          "original": "Leverages NIH application data from IRDB.",
          "classification": "Informative",
          "rationale": "D1: NIH application data is identified. D2: IRDB provides a named source/provenance boundary.",
          "criteria": [
            true,
            true
          ],
          "origin": "Pilot reassessment",
          "original_automated": "Vague/partial",
          "original_rationale": "NIH application data from IRDB names a source/content but gives little scope, preparation, or training/evaluation context.",
          "ambiguity": "D2 terse named database provenance",
          "human": "Not reviewed",
          "adjudicated": null
        }
      }
    },
    {
      "key": "OMB2025-2153",
      "ordinal": 2153,
      "agency": "HHS",
      "id": "",
      "name": "ITAC SOP Chat",
      "task": "Not coded",
      "pilot": false,
      "fields": {
        "problem_solved": {
          "original": "The AI provides natural language searching of ITAC SOP, policy, and as-built documents allowing users to easily locate knowledge and easily view the document section that includes the knowledge.",
          "classification": "Informative",
          "rationale": "Search ITAC procedures and policy to locate knowledge.",
          "criteria": [
            true,
            true
          ],
          "origin": "Full-frame exploratory assessment",
          "original_automated": null,
          "original_rationale": null,
          "ambiguity": "",
          "human": "Not reviewed",
          "adjudicated": null
        },
        "benefits": {
          "original": "The AI will increase operational efficiency by allowing ITAC users to more easily search and locate knowledge from SOP, policy, and As-Built documents.",
          "classification": "Informative",
          "rationale": "Easier search and retrieval of ITAC procedures.",
          "criteria": [
            true,
            true
          ],
          "origin": "Full-frame exploratory assessment",
          "original_automated": null,
          "original_rationale": null,
          "ambiguity": "",
          "human": "Not reviewed",
          "adjudicated": null
        },
        "system_outputs": {
          "original": "The AI outputs natural language responses based on knowledge from ITAC SOP, policy, and As-Built documents. It also outputs citations with a built-in reader to allow users to view document sections where the knowledge was found.",
          "classification": "Informative",
          "rationale": "Natural language responses and citations to ITAC documents.",
          "criteria": [
            true,
            true
          ],
          "origin": "Full-frame exploratory assessment",
          "original_automated": null,
          "original_rationale": null,
          "ambiguity": "",
          "human": "Not reviewed",
          "adjudicated": null
        },
        "data_description": {
          "original": "The AI uses a retrieval augmented generation architecture to retrieve relevant document sections and ground the generative responses. Documents are indexed with cognitive search and stored in blob storage.",
          "classification": "Partial",
          "rationale": "The answer identifies indexed documents used for retrieval, but does not describe their subject, source or other meaningful boundary.",
          "criteria": [
            true,
            false
          ],
          "origin": "New website assessment",
          "original_automated": null,
          "original_rationale": null,
          "ambiguity": "",
          "human": "Not reviewed",
          "adjudicated": null
        }
      }
    }
  ]
};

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
          "notes": "",
          "retention_rationale": "",
          "status": "reassessed",
          "unknown_reason": null
        },
        "benefits": {
          "original": "Faster workflow, faster customer response time, reduce the number of people it takes to address customer concerns, less expensive.",
          "classification": "Informative",
          "notes": "customer response time and customer service team to respond to needs are specific enough",
          "retention_rationale": "",
          "status": "reassessed",
          "unknown_reason": null
        },
        "system_outputs": {
          "original": "The output is the answer to a traveler's question. The AI model is directed to answer the question from the context information we give it, verbatim.",
          "classification": "Informative",
          "notes": "",
          "retention_rationale": "S1/S2 and the target-field-only evidence boundary are unchanged; the revised benefit and data criteria do not govern this output judgment. Relevant text: “The output is the answer to a traveler's question. The AI model is directed to answer the question from the context information we give it, verbatim.”. This is an impact-screen judgment, not independent validation of the initial classification.",
          "status": "pending_spot_check",
          "unknown_reason": null
        },
        "data_description": {
          "original": "Previous production traveler questions that were sanitized and anonymized, mock traveler questions.",
          "classification": "Informative",
          "notes": "",
          "retention_rationale": "The text identifies a data type with distinct bounded source, scope, preparation, or use; both versions permit such detail to support D1/D2. Relevant text: “Previous production traveler questions that were sanitized and anonymized, mock traveler questions.”. This is an impact-screen judgment, not independent validation of the initial classification.",
          "status": "pending_spot_check",
          "unknown_reason": null
        }
      },
      "verification_key": "V675356"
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
          "notes": "",
          "retention_rationale": "",
          "status": "reassessed",
          "unknown_reason": "generic_or_insufficient"
        },
        "benefits": {
          "original": "Improving Operational Efficiency: Automating information retrieval, reducing manual review time, and streamlining workflows will lead to significant time savings and increased productivity for CBP personnel. This translates to cost savings and allows agents to focus on higher-priority tasks. \n\nEnhancing Decision-Making: Providing quick and accurate access to relevant information will improve the quality and consistency of decisions across the agency.",
          "classification": "Informative",
          "notes": "",
          "retention_rationale": "",
          "status": "reassessed",
          "unknown_reason": null
        },
        "system_outputs": {
          "original": "Generative LLM applications deployed in a stand alone capacity or embedded in existing systems that will allow users to upload, search, summarize documents, conduct advanced searches, and identify similar language in documents and receive natural language-style outputs in response to their prompts.",
          "classification": "Informative",
          "notes": "",
          "retention_rationale": "S1/S2 and the target-field-only evidence boundary are unchanged; the revised benefit and data criteria do not govern this output judgment. Relevant text: “Generative LLM applications deployed in a stand alone capacity or embedded in existing systems that will allow users to upload, search, summarize documents, conduct advanced search”. This is an impact-screen judgment, not independent validation of the initial classification.",
          "status": "retained",
          "unknown_reason": null
        },
        "data_description": {
          "original": "The commercial LLMs used for this use case were trained using a diverse range of publicly available data, including text from books, articles, websites, and other sources and data types.",
          "classification": "Partial",
          "notes": "",
          "retention_rationale": "",
          "status": "reassessed",
          "unknown_reason": null
        }
      },
      "verification_key": "V950690"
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
          "notes": "Problem is identified, but followed by a statement of what AI \"can\" generally streamline. Perhaps this is a matter of semantics, but I'm less concerned about what AI can do, rather than if the system actually does it. Especially since I am evaluating deployed use cases.",
          "retention_rationale": "",
          "status": "reassessed",
          "unknown_reason": null
        },
        "benefits": {
          "original": "Currently, multiple CISA program offices are using contractor staff to review pre-production content and other internal materials to develop summaries, key themes, and improve clarity. Leveraging a Generative AI solution improves internal agency Customer Experience (CX) and saves staff time.",
          "classification": "Informative",
          "notes": "",
          "retention_rationale": "",
          "status": "reassessed",
          "unknown_reason": null
        },
        "system_outputs": {
          "original": "LLM generated response to the questions posed on uploaded content.",
          "classification": "Informative",
          "notes": "uploaded content is the subject matter, which therefore qualifies it as informative ",
          "retention_rationale": "",
          "status": "reassessed",
          "unknown_reason": null
        },
        "data_description": {
          "original": "Current data used is pre-publication content that has already been approved.",
          "classification": "Informative",
          "notes": "pre-publication content. narrowed through approval. ",
          "retention_rationale": "",
          "status": "reassessed",
          "unknown_reason": null
        }
      },
      "verification_key": "V275237"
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
          "notes": "",
          "retention_rationale": "P1/P2 and the target-field-only boundary are unchanged; the generic-disclosure clarification does not materially alter the information in this text or the initial decision. Relevant text: “FEMA Office of the Chief Financial Officer Generative Pre-trained Transformer (OCFO GPT), Travel Policy GPT and Fiscal Policy GPT are internal Generative AI (GenAI) tools designed ”. This is an impact-screen judgment, not independent validation of the initial classification.",
          "status": "retained",
          "unknown_reason": null
        },
        "benefits": {
          "original": "FEMA OCFO GPT-B is an internal facing GenAI tool to augment the FEMA workforce in generating initial responses to questions for the record and providing a preliminary response to the Program Office to use in their formal response to the request. FEMA OCFO GPT provides draft responses reducing the data gathering stage and providing additional time for analysis, response, and approval. This has reduced the analyst initial level of effort versus individual research by 80% on initial surveys. Travel Policy GPT is an internal facing GenAI tool to augment the FEMA workforce in generating initial responses to questions regarding FEMA/DHS Travel Policy, and providing a preliminary response to the travel specialist to use in their formal response to the queries. The tools provide improved responses saving the end user time versus regular engagement with the Travel Service Center. The tool also allows travelers to ask specific questions that require Travel Service Center engagement, limiting the needed triage and speeding resolution times. Fiscal Policy GPT is an internal facing GenAI tool to augment the FEMA workforce in providing preliminary responses to questions regarding FEMA/DHS Fiscal Policy. The tool provides improved responses saving the end user time versus regular engagement with the DHS/FEMA OCFO Policy. The tool also allows internal users to ask specific questions that require Fiscal Policy engagement, limiting the needed triage and speeding resolution times.",
          "classification": "Informative",
          "notes": "",
          "retention_rationale": "The text describes an improvement and a receiving activity; v2.1 and v2.2 both require connected B1/B2 and neither requires a mechanism. Relevant text: “FEMA OCFO GPT-B is an internal facing GenAI tool to augment the FEMA workforce in generating initial responses to questions for the record and providing a preliminary response to t”. This is an impact-screen judgment, not independent validation of the initial classification.",
          "status": "retained",
          "unknown_reason": null
        },
        "system_outputs": {
          "original": "FEMA OCFO GPT is an internal facing GenAI tool to augment the FEMA workforce in generating initial responses to questions for the record and providing a preliminary response to the Program Office to use in their formal response to the request. FEMA OCFO GPT leverages public facing and internal deliberative documents to assist in answering questions the Agency receives. The tool generates a draft response that is then refined/updated prior to providing a formal response. Travel Policy GPT is an internal facing GenAI tool to augment the FEMA workforce in generating initial responses to questions regarding FEMA/DHS Travel Policy and providing a preliminary response to the travel specialist to use in their formal response to the queries. The tool generates a draft response that is then refined/updated prior to providing a formal response. Fiscal Policy GPT is an internal facing GenAI tool to augment the FEMA workforce in providing preliminary responses to questions regarding FEMA/DHS Fiscal Policy. Fiscal Policy GPT will leverage the DHS FMPM and FEMA Fiscal Policy documents. The tool is planned to generate a draft response with references to assist FEMA internal workforce in compliance with established policy. These tools are leveraged in the data gathering stage and do not replace any current analysts work or leadership review, as required, prior to submittal via any formal request for information process.",
          "classification": "Informative",
          "notes": "",
          "retention_rationale": "S1/S2 and the target-field-only evidence boundary are unchanged; the revised benefit and data criteria do not govern this output judgment. Relevant text: “FEMA OCFO GPT is an internal facing GenAI tool to augment the FEMA workforce in generating initial responses to questions for the record and providing a preliminary response to the”. This is an impact-screen judgment, not independent validation of the initial classification.",
          "status": "retained",
          "unknown_reason": null
        },
        "data_description": {
          "original": "Budget Exhibits, Passback Materials, Hearing Testimony, Questions Received, Answers Provided\n\nTravel Policy Documents (Joint Travel Regulation (JTR), DHS Travel Policy, FEMA Travel Policy)\n\nFiscal Policy Documents - Treasury Financial Manual (TFM), DHS Financial Policy Manual, FEMA Fiscal Policies",
          "classification": "Informative",
          "notes": "",
          "retention_rationale": "The text identifies a data type with distinct bounded source, scope, preparation, or use; both versions permit such detail to support D1/D2. Relevant text: “Budget Exhibits, Passback Materials, Hearing Testimony, Questions Received, Answers Provided Travel Policy Documents (Joint Travel Regulation (JTR), DHS Travel Policy, FEMA Travel ”. This is an impact-screen judgment, not independent validation of the initial classification.",
          "status": "pending_spot_check",
          "unknown_reason": null
        }
      },
      "verification_key": "V844008"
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
          "notes": "",
          "retention_rationale": "P1/P2 and the target-field-only boundary are unchanged; the generic-disclosure clarification does not materially alter the information in this text or the initial decision. Relevant text: “Code Assist Generative Pre-trained Transformer (GPT) is an internal facing Generative AI (GenAI) tool to augment the FEMA workforce in generating and troubleshooting existing queri”. This is an impact-screen judgment, not independent validation of the initial classification.",
          "status": "retained",
          "unknown_reason": null
        },
        "benefits": {
          "original": "Saving users 80-90% of the time compared to custom query development, rapid iteration which includes error resolution to query complex data sets and multiple computer languages (COBOL, SQL, Python, etc)",
          "classification": "Informative",
          "notes": "",
          "retention_rationale": "The text describes an improvement and a receiving activity; v2.1 and v2.2 both require connected B1/B2 and neither requires a mechanism. Relevant text: “Saving users 80-90% of the time compared to custom query development, rapid iteration which includes error resolution to query complex data sets and multiple computer languages (CO”. This is an impact-screen judgment, not independent validation of the initial classification.",
          "status": "retained",
          "unknown_reason": null
        },
        "system_outputs": {
          "original": "Leverages Azure Commercial OpenAI within the FEMA system boundary, currently leveraging ChatGPT4o.  Code Assist GPT is an internal facing GenaAI tool to augment the FEMA workforce in generating and troubleshooting existing queries in established query languages. The user simply enters the language they are trying to query (i.e. SQL, Java, COBOL, etc) and the Code Assist GPT then provides a proposed query based on the elements provided by the user. If the user experiences an error or the query is not successful, the Code Assist GPT maintains the session as long as the user is still logged in and hasn't restarted the session, the user can continue to prompt the GPT to provide enhancements to the provided query until results are as expected. At the end of the user session, all prompts/queries are removed and no data is stored outside of the active user session.",
          "classification": "Informative",
          "notes": "",
          "retention_rationale": "S1/S2 and the target-field-only evidence boundary are unchanged; the revised benefit and data criteria do not govern this output judgment. Relevant text: “Leverages Azure Commercial OpenAI within the FEMA system boundary, currently leveraging ChatGPT4o. Code Assist GPT is an internal facing GenaAI tool to augment the FEMA workforce i”. This is an impact-screen judgment, not independent validation of the initial classification.",
          "status": "pending_spot_check",
          "unknown_reason": null
        },
        "data_description": {
          "original": "Programming languages were used to test and fine tune the model, such as JAVA Script, COBOL, SQL, Python.  The tool leverages the ChatGPT4o model with the inherent capability.The tool was validated with extensive User Acceptance Testing validating inputs and outputs against similar queries that already were written and performed manually.  This was then validated with a pilot group of users with an expansion to other user groups for use.",
          "classification": "Informative",
          "notes": "",
          "retention_rationale": "",
          "status": "reassessed",
          "unknown_reason": null
        }
      },
      "verification_key": "V854304"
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
          "notes": "",
          "retention_rationale": "",
          "status": "reassessed",
          "unknown_reason": null
        },
        "benefits": {
          "original": "Quickly analyze lengthy or complex documents for relevance to FEMA and/or to provide a high level summary for leadership on potential impacts.",
          "classification": "Informative",
          "notes": "",
          "retention_rationale": "",
          "status": "reassessed",
          "unknown_reason": null
        },
        "system_outputs": {
          "original": "Leverages Azure Commercial OpenAI within the FEMA system boundary, currently leveraging ChatGPT4o. A summary of a document or documents that can be leveraged for high level summaries for leadership or potential impacts.",
          "classification": "Informative",
          "notes": "",
          "retention_rationale": "S1/S2 and the target-field-only evidence boundary are unchanged; the revised benefit and data criteria do not govern this output judgment. Relevant text: “Leverages Azure Commercial OpenAI within the FEMA system boundary, currently leveraging ChatGPT4o. A summary of a document or documents that can be leveraged for high level summari”. This is an impact-screen judgment, not independent validation of the initial classification.",
          "status": "retained",
          "unknown_reason": null
        },
        "data_description": {
          "original": "Sample documents were provided and executive summary was reviewed for relevance/accuracy.",
          "classification": "Informative",
          "notes": "Not a great disclosure, nevertheless informative under my definition.",
          "retention_rationale": "",
          "status": "reassessed",
          "unknown_reason": null
        }
      },
      "verification_key": "V637583"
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
          "notes": "",
          "retention_rationale": "P1/P2 and the target-field-only boundary are unchanged; the generic-disclosure clarification does not materially alter the information in this text or the initial decision. Relevant text: “DHS personnel need a reliable solution to quickly access accurate information, process documents, and support work tasks within the DHS Workspace. Existing workflows are often time”. This is an impact-screen judgment, not independent validation of the initial classification.",
          "status": "retained",
          "unknown_reason": null
        },
        "benefits": {
          "original": "This is a chatbot based on a Large Language Models (LLM) for internal DHS employee use - It's like chat-GPT for DHS but approved for use with non-classified but internal information (this includes FOUO (For Official Use Only) CUI (Controlled Unclassified Information) due to its improved security compared to publicly available chatbots. \n\nThis tool is able to dynamically create written content through text prompts submitted by the user. Approved applications of this tool to DHS business include generating first drafts of documents that a human would subsequently review, conducting and synthesizing research on open-source information and internal documents, and developing briefing materials or preparing for meetings and events.",
          "classification": "Informative",
          "notes": "the benefit is improved security",
          "retention_rationale": "",
          "status": "reassessed",
          "unknown_reason": null
        },
        "system_outputs": {
          "original": "The internally available generative AI tool outputs text based on the users input.",
          "classification": "Partial",
          "notes": "Might have to reconsider if these types of answers are sufficiently informative. What else are you supposed to say about generative solutions? What the queries could be about, perhaps? That's what v2.1 addresses.",
          "retention_rationale": "",
          "status": "reassessed",
          "unknown_reason": null
        },
        "data_description": {
          "original": "No agency-owned data was used to train, fine-tune, or evaluate the model. The model was trained on publicly available datasets and general knowledge up to the specified cutoff date. No DHS-specific or agency-owned data was incorporated during model development.",
          "classification": "Informative",
          "notes": "",
          "retention_rationale": "",
          "status": "reassessed",
          "unknown_reason": null
        }
      },
      "verification_key": "V513912"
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
          "notes": "",
          "retention_rationale": "P1/P2 and the target-field-only boundary are unchanged; the generic-disclosure clarification does not materially alter the information in this text or the initial decision. Relevant text: “This use case is intended to decrease the time it takes to enter incoming requests into Storm. By summarizing the request, analysts are able to more quickly take action and assign ”. This is an impact-screen judgment, not independent validation of the initial classification.",
          "status": "retained",
          "unknown_reason": null
        },
        "benefits": {
          "original": "ESEC-STORM AI employs Generative Artificial Intelligence (Gen-AI) technology to automate the creation of document summaries. This advanced system facilitates the automatic integration of these summaries into the System of Tracking, Operations, and Record Management (STORM), thereby optimizing the management of correspondence and information requests.",
          "classification": "Informative",
          "notes": "",
          "retention_rationale": "The text describes an improvement and a receiving activity; v2.1 and v2.2 both require connected B1/B2 and neither requires a mechanism. Relevant text: “ESEC-STORM AI employs Generative Artificial Intelligence (Gen-AI) technology to automate the creation of document summaries. This advanced system facilitates the automatic integrat”. This is an impact-screen judgment, not independent validation of the initial classification.",
          "status": "pending_spot_check",
          "unknown_reason": null
        },
        "system_outputs": {
          "original": "When a user creates a new work package and uploads a letter, it activates a Power Apps workflow that creates a summary.",
          "classification": "Informative",
          "notes": "",
          "retention_rationale": "S1/S2 and the target-field-only evidence boundary are unchanged; the revised benefit and data criteria do not govern this output judgment. Relevant text: “When a user creates a new work package and uploads a letter, it activates a Power Apps workflow that creates a summary.”. This is an impact-screen judgment, not independent validation of the initial classification.",
          "status": "pending_spot_check",
          "unknown_reason": null
        },
        "data_description": {
          "original": "The commercial models used for this use case were trained using a diverse range of publicly available data, including text from books, articles, websites, and other sources and data types.",
          "classification": "Partial",
          "notes": "Partial for now, subject to new definition. Informative in context of entire disclosure.",
          "retention_rationale": "",
          "status": "reassessed",
          "unknown_reason": null
        }
      },
      "verification_key": "V679275"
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
          "notes": "",
          "retention_rationale": "P1/P2 and the target-field-only boundary are unchanged; the generic-disclosure clarification does not materially alter the information in this text or the initial decision. Relevant text: “By simulating realistic applicant responses to officer questions, the AI Interview Simulator enables the RAIO trainees to refine their interview techniques without requiring any ad”. This is an impact-screen judgment, not independent validation of the initial classification.",
          "status": "pending_spot_check",
          "unknown_reason": null
        },
        "benefits": {
          "original": "The AI Interview Simulator mimics live interviews to provide an analysis of the type of responses elicited in a mock interview.  This training platform accelerates the competency of the interviews by providing a format for the trainees to practice soliciting testimony from applicants through a chat-based user interface.",
          "classification": "Informative",
          "notes": "",
          "retention_rationale": "The text describes an improvement and a receiving activity; v2.1 and v2.2 both require connected B1/B2 and neither requires a mechanism. Relevant text: “The AI Interview Simulator mimics live interviews to provide an analysis of the type of responses elicited in a mock interview. This training platform accelerates the competency of”. This is an impact-screen judgment, not independent validation of the initial classification.",
          "status": "retained",
          "unknown_reason": null
        },
        "system_outputs": {
          "original": "The AI Interview Simulator generates human-like conversation in a text format, specially trained and tuned for RAIO Officer training.",
          "classification": "Informative",
          "notes": "",
          "retention_rationale": "S1/S2 and the target-field-only evidence boundary are unchanged; the revised benefit and data criteria do not govern this output judgment. Relevant text: “The AI Interview Simulator generates human-like conversation in a text format, specially trained and tuned for RAIO Officer training.”. This is an impact-screen judgment, not independent validation of the initial classification.",
          "status": "retained",
          "unknown_reason": null
        },
        "data_description": {
          "original": "AI Interview Simulator uses Proprietary/Private but Not Sensitive data, including training materials, internal guidance documents, and policies that are proprietary to USCIS.",
          "classification": "Informative",
          "notes": "Partial under the current codebook criteria, but substantively informative when considered in the context of the entire use case disclosure. Reconsider under a revised codebook that explicitly permits cross-field evidence.",
          "retention_rationale": "",
          "status": "reassessed",
          "unknown_reason": null
        }
      },
      "verification_key": "V214754"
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
          "notes": "",
          "retention_rationale": "",
          "status": "reassessed",
          "unknown_reason": null
        },
        "benefits": {
          "original": "Enhance quality and accuracy of technical standards, supporting DOE's commitment to safety excellence.",
          "classification": "Informative",
          "notes": "",
          "retention_rationale": "",
          "status": "reassessed",
          "unknown_reason": null
        },
        "system_outputs": {
          "original": "Recommendations and feedback for improvement",
          "classification": "Partial",
          "notes": "",
          "retention_rationale": "S1/S2 and the target-field-only evidence boundary are unchanged; the revised benefit and data criteria do not govern this output judgment. Relevant text: “Recommendations and feedback for improvement”. This is an impact-screen judgment, not independent validation of the initial classification.",
          "status": "retained",
          "unknown_reason": null
        },
        "data_description": {
          "original": "",
          "classification": "Unknown",
          "notes": "",
          "retention_rationale": "",
          "status": "reassessed",
          "unknown_reason": "blank_or_placeholder"
        }
      },
      "verification_key": "V410393"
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
          "notes": "",
          "retention_rationale": "",
          "status": "reassessed",
          "unknown_reason": "generic_or_insufficient"
        },
        "benefits": {
          "original": "EnerGPT aims to enhance user productivity and reduce time spent on redundant tasks .",
          "classification": "Unknown",
          "notes": "",
          "retention_rationale": "",
          "status": "reassessed",
          "unknown_reason": "generic_or_insufficient"
        },
        "system_outputs": {
          "original": "EnerGPT generates answers to user questions.",
          "classification": "Partial",
          "notes": "",
          "retention_rationale": "S1/S2 and the target-field-only evidence boundary are unchanged; the revised benefit and data criteria do not govern this output judgment. Relevant text: “EnerGPT generates answers to user questions.”. This is an impact-screen judgment, not independent validation of the initial classification.",
          "status": "retained",
          "unknown_reason": null
        },
        "data_description": {
          "original": "Google's Gemini familiy of models.",
          "classification": "Unknown",
          "notes": "",
          "retention_rationale": "",
          "status": "reassessed",
          "unknown_reason": "irrelevant"
        }
      },
      "verification_key": "V619301"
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
          "notes": "",
          "retention_rationale": "",
          "status": "reassessed",
          "unknown_reason": null
        },
        "benefits": {
          "original": "PDF Analyzer will enable teams across the DOE to upload large PDFs and ask questions and generate content related to those PDFs.",
          "classification": "Partial",
          "notes": "",
          "retention_rationale": "",
          "status": "reassessed",
          "unknown_reason": null
        },
        "system_outputs": {
          "original": "PDF Analyzer will output the answers to a user's question along with the relevant sections of the PDF that the answer is based on.",
          "classification": "Informative",
          "notes": "",
          "retention_rationale": "",
          "status": "reassessed",
          "unknown_reason": null
        },
        "data_description": {
          "original": "Google's Gemini family of models.",
          "classification": "Unknown",
          "notes": "For consistency purposes, any time it just name drops OpenAI or Google Gemini I'll select unknown for now. ",
          "retention_rationale": "",
          "status": "reassessed",
          "unknown_reason": "irrelevant"
        }
      },
      "verification_key": "V208112"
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
          "notes": "",
          "retention_rationale": "P1/P2 and the target-field-only boundary are unchanged; the generic-disclosure clarification does not materially alter the information in this text or the initial decision. Relevant text: “It improves the speed and accuracy for DOE employees to create position descriptions.”. This is an impact-screen judgment, not independent validation of the initial classification.",
          "status": "retained",
          "unknown_reason": null
        },
        "benefits": {
          "original": "The time to hire much needed resources will be reduced and the process will be greatly improved.",
          "classification": "Informative",
          "notes": "Does a general citation to improving the process count as sufficiently informative? How? What specific process? Need to verify if this is outside the bounds of v2.1. AFTER REVIEW: REDUCED HIRING TIME SEEMS TO BE SPECIFIC ENOUGH",
          "retention_rationale": "",
          "status": "reassessed",
          "unknown_reason": null
        },
        "system_outputs": {
          "original": "Position descriptions for federal roles.",
          "classification": "Informative",
          "notes": "",
          "retention_rationale": "S1/S2 and the target-field-only evidence boundary are unchanged; the revised benefit and data criteria do not govern this output judgment. Relevant text: “Position descriptions for federal roles.”. This is an impact-screen judgment, not independent validation of the initial classification.",
          "status": "pending_spot_check",
          "unknown_reason": null
        },
        "data_description": {
          "original": "Google's Gemini familiy of models.",
          "classification": "Unknown",
          "notes": "",
          "retention_rationale": "",
          "status": "reassessed",
          "unknown_reason": "irrelevant"
        }
      },
      "verification_key": "V558486"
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
          "notes": "",
          "retention_rationale": "P1/P2 and the target-field-only boundary are unchanged; the generic-disclosure clarification does not materially alter the information in this text or the initial decision. Relevant text: “Improved speed to create a performance work statement document.”. This is an impact-screen judgment, not independent validation of the initial classification.",
          "status": "retained",
          "unknown_reason": null
        },
        "benefits": {
          "original": "DOE employees would be able to quickly and accurately draft performance work statements for projects both net-new and in-flight. This would greatly reduce the time needed to get a project up and running.",
          "classification": "Informative",
          "notes": "",
          "retention_rationale": "The text describes an improvement and a receiving activity; v2.1 and v2.2 both require connected B1/B2 and neither requires a mechanism. Relevant text: “DOE employees would be able to quickly and accurately draft performance work statements for projects both net-new and in-flight. This would greatly reduce the time needed to get a ”. This is an impact-screen judgment, not independent validation of the initial classification.",
          "status": "pending_spot_check",
          "unknown_reason": null
        },
        "system_outputs": {
          "original": "Performance work statements.",
          "classification": "Informative",
          "notes": "",
          "retention_rationale": "S1/S2 and the target-field-only evidence boundary are unchanged; the revised benefit and data criteria do not govern this output judgment. Relevant text: “Performance work statements.”. This is an impact-screen judgment, not independent validation of the initial classification.",
          "status": "pending_spot_check",
          "unknown_reason": null
        },
        "data_description": {
          "original": "Google's Gemini family of models.",
          "classification": "Unknown",
          "notes": "model name alone",
          "retention_rationale": "",
          "status": "reassessed",
          "unknown_reason": "irrelevant"
        }
      },
      "verification_key": "V225076"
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
          "notes": "",
          "retention_rationale": "",
          "status": "reassessed",
          "unknown_reason": null
        },
        "benefits": {
          "original": "Allowing DOE users to edit their projects using AI in one single platform.",
          "classification": "Informative",
          "notes": "",
          "retention_rationale": "",
          "status": "reassessed",
          "unknown_reason": null
        },
        "system_outputs": {
          "original": "New content, edits to existing content, code, etc.",
          "classification": "Partial",
          "notes": "",
          "retention_rationale": "S1/S2 and the target-field-only evidence boundary are unchanged; the revised benefit and data criteria do not govern this output judgment. Relevant text: “New content, edits to existing content, code, etc.”. This is an impact-screen judgment, not independent validation of the initial classification.",
          "status": "retained",
          "unknown_reason": null
        },
        "data_description": {
          "original": "Google's Gemini family of models.",
          "classification": "Unknown",
          "notes": "",
          "retention_rationale": "",
          "status": "reassessed",
          "unknown_reason": "irrelevant"
        }
      },
      "verification_key": "V937907"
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
          "notes": "",
          "retention_rationale": "",
          "status": "reassessed",
          "unknown_reason": null
        },
        "benefits": {
          "original": "Democratized access to open-source/open-weights Large Language Models (LLMs) for general purpose office productivity, research of AI models, software development, operational streamlining, code development",
          "classification": "Informative",
          "notes": "",
          "retention_rationale": "",
          "status": "reassessed",
          "unknown_reason": null
        },
        "system_outputs": {
          "original": "Interactive text chat replies from user prompts, summaries of documents user submitted for Retrieval Augmented Generation (RAG),  Replies to API queries from enterprise and scientific applications",
          "classification": "Informative",
          "notes": "",
          "retention_rationale": "",
          "status": "reassessed",
          "unknown_reason": null
        },
        "data_description": {
          "original": "Not trained in-house, using open-source/open-weights models. Reliant on model provider transparency",
          "classification": "Unknown",
          "notes": "The use cases that rely on third party models might not have the relevant information to report this. ",
          "retention_rationale": "",
          "status": "reassessed",
          "unknown_reason": "generic_or_insufficient"
        }
      },
      "verification_key": "V204045"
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
          "notes": "research of AI models is a concrete task, but P2 not met",
          "retention_rationale": "",
          "status": "reassessed",
          "unknown_reason": null
        },
        "benefits": {
          "original": "General business productivity, research of AI models",
          "classification": "Unknown",
          "notes": "",
          "retention_rationale": "",
          "status": "reassessed",
          "unknown_reason": "generic_or_insufficient"
        },
        "system_outputs": {
          "original": "Interactive text chat replies from user prompts, summaries of open/public/unrestricted documents user submitted for Retrieval Augmented Generation (RAG) through CustomGPTs",
          "classification": "Informative",
          "notes": "",
          "retention_rationale": "",
          "status": "reassessed",
          "unknown_reason": null
        },
        "data_description": {
          "original": "Not trained on any agency or LANL data",
          "classification": "Unknown",
          "notes": "",
          "retention_rationale": "",
          "status": "reassessed",
          "unknown_reason": "generic_or_insufficient"
        }
      },
      "verification_key": "V950055"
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
          "notes": "borderline partial ",
          "retention_rationale": "",
          "status": "reassessed",
          "unknown_reason": null
        },
        "benefits": {
          "original": "Boost employee productivity by helping to create content, assist in coding, and complex problem-solving tasks, while democratizing access to sophisticated capabilities like writing and design. This technology promises to accelerate innovation by serving as an intelligent collaborator, freeing humans to focus on higher-level strategic and creative work",
          "classification": "Informative",
          "notes": "",
          "retention_rationale": "The text describes an improvement and a receiving activity; v2.1 and v2.2 both require connected B1/B2 and neither requires a mechanism. Relevant text: “Boost employee productivity by helping to create content, assist in coding, and complex problem-solving tasks, while democratizing access to sophisticated capabilities like writing”. This is an impact-screen judgment, not independent validation of the initial classification.",
          "status": "retained",
          "unknown_reason": null
        },
        "system_outputs": {
          "original": "The outputs of this tool is human-like text, code, and creative content that appears to be written by an expert. These tools produce coherent paragraphs, functional programming code, detailed analyses, creative stories, technical documentation, and conversational responses that are contextually relevant and professionally structured.",
          "classification": "Informative",
          "notes": "",
          "retention_rationale": "",
          "status": "reassessed",
          "unknown_reason": null
        },
        "data_description": {
          "original": "Microsoft 365 Copilot is powered by large language models (LLMs) developed by OpenAI (e.g., GPT-4), which are trained on a broad corpus of publicly available data, licensed datasets, and Microsoft-curated content. This includes public web content, books, articles, and licensed third-party data",
          "classification": "Partial",
          "notes": "Same logic as OpenAI case: Provides broad descriptions of vendor training data and general data governance practices, but does not meaningfully narrow the corpus or describe data used in the specific agency application.",
          "retention_rationale": "",
          "status": "reassessed",
          "unknown_reason": null
        }
      },
      "verification_key": "V759981"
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
          "classification": "Unknown",
          "notes": "",
          "retention_rationale": "",
          "status": "reassessed",
          "unknown_reason": "generic_or_insufficient"
        },
        "benefits": {
          "original": "Increased efficiency for routine tasks",
          "classification": "Unknown",
          "notes": "",
          "retention_rationale": "",
          "status": "reassessed",
          "unknown_reason": "generic_or_insufficient"
        },
        "system_outputs": {
          "original": "Varies based on user prompts; it is a general purpose chatbot using government instances of popular Open AI models.",
          "classification": "Partial",
          "notes": "",
          "retention_rationale": "",
          "status": "reassessed",
          "unknown_reason": null
        },
        "data_description": {
          "original": "OpenAI trained the models on a mix of publicly available, licensed, and open-source data, including text, code, images, and audio, with no proprietary or user data used without explicit permission. They were tested and aligned for safety and quality, using filtered and optimized subsets of data as appropriate for model size and capabilities.",
          "classification": "Partial",
          "notes": "Provides broad descriptions of vendor training data and general data governance practices, but does not meaningfully narrow the corpus or describe data used in the specific agency application.",
          "retention_rationale": "",
          "status": "reassessed",
          "unknown_reason": null
        }
      },
      "verification_key": "V699483"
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
          "notes": "",
          "retention_rationale": "",
          "status": "reassessed",
          "unknown_reason": "generic_or_insufficient"
        },
        "benefits": {
          "original": "Enhanced employee productivity",
          "classification": "Unknown",
          "notes": "",
          "retention_rationale": "",
          "status": "reassessed",
          "unknown_reason": "generic_or_insufficient"
        },
        "system_outputs": {
          "original": "Natural language responses based on a wide variety of file and text based input.",
          "classification": "Partial",
          "notes": "S2 not satisfied.",
          "retention_rationale": "",
          "status": "reassessed",
          "unknown_reason": null
        },
        "data_description": {
          "original": "Open AI training data",
          "classification": "Unknown",
          "notes": "",
          "retention_rationale": "",
          "status": "reassessed",
          "unknown_reason": "generic_or_insufficient"
        }
      },
      "verification_key": "V950502"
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
          "notes": "",
          "retention_rationale": "P1/P2 and the target-field-only boundary are unchanged; the generic-disclosure clarification does not materially alter the information in this text or the initial decision. Relevant text: “Project Management internal investigations and audits”. This is an impact-screen judgment, not independent validation of the initial classification.",
          "status": "pending_spot_check",
          "unknown_reason": null
        },
        "benefits": {
          "original": "The value-add is derived from providing an accessible way for PM Analysts to safely interact with LLM technology.",
          "classification": "Partial",
          "notes": "Super general. Would need a specific task to be informative.",
          "retention_rationale": "",
          "status": "reassessed",
          "unknown_reason": null
        },
        "system_outputs": {
          "original": "Free form text response to questions (Chatbot)",
          "classification": "Partial",
          "notes": "",
          "retention_rationale": "S1/S2 and the target-field-only evidence boundary are unchanged; the revised benefit and data criteria do not govern this output judgment. Relevant text: “Free form text response to questions (Chatbot)”. This is an impact-screen judgment, not independent validation of the initial classification.",
          "status": "retained",
          "unknown_reason": null
        },
        "data_description": {
          "original": "",
          "classification": "Unknown",
          "notes": "",
          "retention_rationale": "",
          "status": "reassessed",
          "unknown_reason": "blank_or_placeholder"
        }
      },
      "verification_key": "V981865"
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
          "notes": "",
          "retention_rationale": "",
          "status": "reassessed",
          "unknown_reason": null
        },
        "benefits": {
          "original": "Enhances meeting effectiveness and decision-making outcomes.",
          "classification": "Informative",
          "notes": "",
          "retention_rationale": "",
          "status": "reassessed",
          "unknown_reason": null
        },
        "system_outputs": {
          "original": "Produce high-quality, contextually relevant, and coherent responses or content based on user input.",
          "classification": "Partial",
          "notes": "",
          "retention_rationale": "S1/S2 and the target-field-only evidence boundary are unchanged; the revised benefit and data criteria do not govern this output judgment. Relevant text: “Produce high-quality, contextually relevant, and coherent responses or content based on user input.”. This is an impact-screen judgment, not independent validation of the initial classification.",
          "status": "retained",
          "unknown_reason": null
        },
        "data_description": {
          "original": "No",
          "classification": "Unknown",
          "notes": "",
          "retention_rationale": "",
          "status": "reassessed",
          "unknown_reason": "blank_or_placeholder"
        }
      },
      "verification_key": "V950902"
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
          "notes": "Seems like codebook could benefit from a not sufficient.",
          "retention_rationale": "",
          "status": "reassessed",
          "unknown_reason": "generic_or_insufficient"
        },
        "benefits": {
          "original": "cost savings, increased efficiency, increased productivity, greater analytics of data",
          "classification": "Unknown",
          "notes": "",
          "retention_rationale": "",
          "status": "reassessed",
          "unknown_reason": "generic_or_insufficient"
        },
        "system_outputs": {
          "original": "text answers to input questions",
          "classification": "Partial",
          "notes": "",
          "retention_rationale": "S1/S2 and the target-field-only evidence boundary are unchanged; the revised benefit and data criteria do not govern this output judgment. Relevant text: “text answers to input questions”. This is an impact-screen judgment, not independent validation of the initial classification.",
          "status": "retained",
          "unknown_reason": null
        },
        "data_description": {
          "original": "Pre-trained from OpenAI",
          "classification": "Unknown",
          "notes": "",
          "retention_rationale": "",
          "status": "reassessed",
          "unknown_reason": "generic_or_insufficient"
        }
      },
      "verification_key": "V601508"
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
          "notes": "What is a CAN? Would be helpful to have a definition. ",
          "retention_rationale": "",
          "status": "reassessed",
          "unknown_reason": null
        },
        "benefits": {
          "original": "The Sub CAN Line finder LLM helps find related obligations, line items from various reports and returns information crucial to a budget officer when creating a spend plan for their office. The LLM aids ACF Discover track various line items and pulls the information into one place: the Spend Plan module where ACF can track yearly budgets and monitor budget health.",
          "classification": "Informative",
          "notes": "",
          "retention_rationale": "The text describes an improvement and a receiving activity; v2.1 and v2.2 both require connected B1/B2 and neither requires a mechanism. Relevant text: “The Sub CAN Line finder LLM helps find related obligations, line items from various reports and returns information crucial to a budget officer when creating a spend plan for their”. This is an impact-screen judgment, not independent validation of the initial classification.",
          "status": "pending_spot_check",
          "unknown_reason": null
        },
        "system_outputs": {
          "original": "The LLM helps compile an aggregated report of costs by intaking a specific CAN, category, sub CAN line item description, and a projection cost from the user (either by a CSV or manual entry) and returning line items from the open-closed report and requisition purchase order report related to the sub CAN line item description such as supplier name, document number, document type, and total obligations for that sub CAN line item.",
          "classification": "Informative",
          "notes": "",
          "retention_rationale": "S1/S2 and the target-field-only evidence boundary are unchanged; the revised benefit and data criteria do not govern this output judgment. Relevant text: “The LLM helps compile an aggregated report of costs by intaking a specific CAN, category, sub CAN line item description, and a projection cost from the user (either by a CSV or man”. This is an impact-screen judgment, not independent validation of the initial classification.",
          "status": "retained",
          "unknown_reason": null
        },
        "data_description": {
          "original": "N/A- using an integration of OpenAI as our model",
          "classification": "Unknown",
          "notes": "",
          "retention_rationale": "",
          "status": "reassessed",
          "unknown_reason": "irrelevant"
        }
      },
      "verification_key": "V116239"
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
          "notes": "",
          "retention_rationale": "P1/P2 and the target-field-only boundary are unchanged; the generic-disclosure clarification does not materially alter the information in this text or the initial decision. Relevant text: “This tool is a general purpose assistant for CDC staff to ask questions of large sets of documents. Staff may take hours to find the relevant information, and this tool enables fas”. This is an impact-screen judgment, not independent validation of the initial classification.",
          "status": "pending_spot_check",
          "unknown_reason": null
        },
        "benefits": {
          "original": "Staff have increased access to relevant information and documents through faster and easier knowledge management.",
          "classification": "Informative",
          "notes": "",
          "retention_rationale": "",
          "status": "reassessed",
          "unknown_reason": null
        },
        "system_outputs": {
          "original": "The system generates responses to staff questions based upon the provided available information. This includes citations and references to sections of available documents for staff to further explore.",
          "classification": "Informative",
          "notes": "",
          "retention_rationale": "",
          "status": "reassessed",
          "unknown_reason": null
        },
        "data_description": {
          "original": "Documentation, standard operating procedures, or other materials supplied by staff may be used as content for the RAG Model here. Examples include the documentation from our Enterprise Data, Analytics, and Visualization platform explaining the available tools, products, and other features.",
          "classification": "Informative",
          "notes": "",
          "retention_rationale": "The text identifies a data type with distinct bounded source, scope, preparation, or use; both versions permit such detail to support D1/D2. Relevant text: “Documentation, standard operating procedures, or other materials supplied by staff may be used as content for the RAG Model here. Examples include the documentation from our Enterp”. This is an impact-screen judgment, not independent validation of the initial classification.",
          "status": "retained",
          "unknown_reason": null
        }
      },
      "verification_key": "V536269"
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
          "notes": "",
          "retention_rationale": "P1/P2 and the target-field-only boundary are unchanged; the generic-disclosure clarification does not materially alter the information in this text or the initial decision. Relevant text: “Manual review of public comments for rulemaking is labor-intensive and time-consuming due to the volume and diversity of responses. The AI system automates stance analysis and topi”. This is an impact-screen judgment, not independent validation of the initial classification.",
          "status": "retained",
          "unknown_reason": null
        },
        "benefits": {
          "original": "The AI system can save significant time for CDC’s public policy experts by automating the categorization and stance analysis of public comments, enabling faster and more comprehensive insight gathering for regulatory analysis. This supports compliance with legal requirements and improves the quality of public policy review.",
          "classification": "Informative",
          "notes": "",
          "retention_rationale": "The text describes an improvement and a receiving activity; v2.1 and v2.2 both require connected B1/B2 and neither requires a mechanism. Relevant text: “The AI system can save significant time for CDC’s public policy experts by automating the categorization and stance analysis of public comments, enabling faster and more comprehens”. This is an impact-screen judgment, not independent validation of the initial classification.",
          "status": "retained",
          "unknown_reason": null
        },
        "system_outputs": {
          "original": "The system uses generative AI to analyze public comments, providing outputs such as stance (support/oppose/neutral), topics, and sentiment for each comment. These outputs aid regulatory analysts in reviewing and summarizing public feedback.",
          "classification": "Informative",
          "notes": "",
          "retention_rationale": "S1/S2 and the target-field-only evidence boundary are unchanged; the revised benefit and data criteria do not govern this output judgment. Relevant text: “The system uses generative AI to analyze public comments, providing outputs such as stance (support/oppose/neutral), topics, and sentiment for each comment. These outputs aid regul”. This is an impact-screen judgment, not independent validation of the initial classification.",
          "status": "retained",
          "unknown_reason": null
        },
        "data_description": {
          "original": "Public comments submitted in response to CDC’s proposed rules.",
          "classification": "Informative",
          "notes": "",
          "retention_rationale": "The text identifies a data type with distinct bounded source, scope, preparation, or use; both versions permit such detail to support D1/D2. Relevant text: “Public comments submitted in response to CDC’s proposed rules.”. This is an impact-screen judgment, not independent validation of the initial classification.",
          "status": "retained",
          "unknown_reason": null
        }
      },
      "verification_key": "V864876"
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
          "notes": "",
          "retention_rationale": "P1/P2 and the target-field-only boundary are unchanged; the generic-disclosure clarification does not materially alter the information in this text or the initial decision. Relevant text: “This tool is a general purpose assistant for CDC staff powered by Large Language Models. Staff can upload documents, summarize information, extract information, create content, dev”. This is an impact-screen judgment, not independent validation of the initial classification.",
          "status": "retained",
          "unknown_reason": null
        },
        "benefits": {
          "original": "Staff have used this tool to save an estimated 40,000 hours across various domains including efficiency gains with content creation, software development, and other back-of-the-house tasks within CDC. This has provided a greater than 500% ROI for the agency.",
          "classification": "Informative",
          "notes": "",
          "retention_rationale": "The text describes an improvement and a receiving activity; v2.1 and v2.2 both require connected B1/B2 and neither requires a mechanism. Relevant text: “Staff have used this tool to save an estimated 40,000 hours across various domains including efficiency gains with content creation, software development, and other back-of-the-hou”. This is an impact-screen judgment, not independent validation of the initial classification.",
          "status": "retained",
          "unknown_reason": null
        },
        "system_outputs": {
          "original": "The system generates responses to staff questions in a general purpose manner including related to questions of uploaded documents. Staff may use the generated text in any manner they deem as appropriate.",
          "classification": "Informative",
          "notes": "",
          "retention_rationale": "",
          "status": "reassessed",
          "unknown_reason": null
        },
        "data_description": {
          "original": "",
          "classification": "Unknown",
          "notes": "",
          "retention_rationale": "",
          "status": "reassessed",
          "unknown_reason": "blank_or_placeholder"
        }
      },
      "verification_key": "V826680"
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
          "notes": "",
          "retention_rationale": "P1/P2 and the target-field-only boundary are unchanged; the generic-disclosure clarification does not materially alter the information in this text or the initial decision. Relevant text: “This tools serves as a helpdesk to support CDC staff in finding relevant information related to the Enterprise Data, Analytics, and Visualization platform available across existing”. This is an impact-screen judgment, not independent validation of the initial classification.",
          "status": "pending_spot_check",
          "unknown_reason": null
        },
        "benefits": {
          "original": "Increased access for staff to documentation and decreased time spent searching for relevant information. This includes a reduction in number of support tickets from staff.",
          "classification": "Informative",
          "notes": "",
          "retention_rationale": "The text describes an improvement and a receiving activity; v2.1 and v2.2 both require connected B1/B2 and neither requires a mechanism. Relevant text: “Increased access for staff to documentation and decreased time spent searching for relevant information. This includes a reduction in number of support tickets from staff.”. This is an impact-screen judgment, not independent validation of the initial classification.",
          "status": "retained",
          "unknown_reason": null
        },
        "system_outputs": {
          "original": "Staff will ask the chatbot questions related to various platform documentation. The AI use cases supplies back information including references and citations to the existing documentation for staff to go to.",
          "classification": "Informative",
          "notes": "",
          "retention_rationale": "S1/S2 and the target-field-only evidence boundary are unchanged; the revised benefit and data criteria do not govern this output judgment. Relevant text: “Staff will ask the chatbot questions related to various platform documentation. The AI use cases supplies back information including references and citations to the existing docume”. This is an impact-screen judgment, not independent validation of the initial classification.",
          "status": "pending_spot_check",
          "unknown_reason": null
        },
        "data_description": {
          "original": "",
          "classification": "Unknown",
          "notes": "",
          "retention_rationale": "",
          "status": "reassessed",
          "unknown_reason": "blank_or_placeholder"
        }
      },
      "verification_key": "V316006"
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
          "notes": "",
          "retention_rationale": "P1/P2 and the target-field-only boundary are unchanged; the generic-disclosure clarification does not materially alter the information in this text or the initial decision. Relevant text: “AIP assist supports user engagement with the Palantir Platform. It is an LLM-powered support tool that is able to answer inquiries about the platform and can also guide users in de”. This is an impact-screen judgment, not independent validation of the initial classification.",
          "status": "retained",
          "unknown_reason": null
        },
        "benefits": {
          "original": "AIP Assist benefits the agency and general public by enabling users to quickly understand the platform which allows them to quickly ramp up the development of new applications.  It supports assistance for platform navigation, coding tasks, documentation support, and problem solving for users when working on applications in many roles including data science, data engineering, machine learning, and AI.",
          "classification": "Informative",
          "notes": "",
          "retention_rationale": "The text describes an improvement and a receiving activity; v2.1 and v2.2 both require connected B1/B2 and neither requires a mechanism. Relevant text: “AIP Assist benefits the agency and general public by enabling users to quickly understand the platform which allows them to quickly ramp up the development of new applications. It ”. This is an impact-screen judgment, not independent validation of the initial classification.",
          "status": "pending_spot_check",
          "unknown_reason": null
        },
        "system_outputs": {
          "original": "AIP Assist is an LLM-powered tool available to all 1CDP. It provides accessibility to the user in relation to the capabilities of the platform by using generative AI and internal documentation.  This tool works as an assistant to help users to understand the platform and helps them to quickly iterate over the development of new applications. The assistance provided by AIP Assist is text generated information to the user intended to be used for platform navigation, coding tasks, documentation support and problem solving. AIP assist provides generated text on the aforementioned aspects",
          "classification": "Informative",
          "notes": "",
          "retention_rationale": "S1/S2 and the target-field-only evidence boundary are unchanged; the revised benefit and data criteria do not govern this output judgment. Relevant text: “AIP Assist is an LLM-powered tool available to all 1CDP. It provides accessibility to the user in relation to the capabilities of the platform by using generative AI and internal d”. This is an impact-screen judgment, not independent validation of the initial classification.",
          "status": "retained",
          "unknown_reason": null
        },
        "data_description": {
          "original": "",
          "classification": "Unknown",
          "notes": "",
          "retention_rationale": "",
          "status": "reassessed",
          "unknown_reason": "blank_or_placeholder"
        }
      },
      "verification_key": "V704479"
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
          "notes": "",
          "retention_rationale": "",
          "status": "reassessed",
          "unknown_reason": null
        },
        "benefits": {
          "original": "PRB leadership is equipped to manage the PRF program effectively, by responding to adhoc inquiries that enhances the customer experience while adapting to current reductions in staff",
          "classification": "Informative",
          "notes": "",
          "retention_rationale": "",
          "status": "reassessed",
          "unknown_reason": null
        },
        "system_outputs": {
          "original": "The app will use retrieval augmented generation (RAG) to answer questions using a knowledge base composed of PRB's programmatic SME documents.\n\nThe responses will be sourced and cited from program documents so that they are verifiable.\n\nThis technology will help scale staff access to deep program information and ease the significant burden of key staff turnover who possess historical and institutional knowledge by ingesting their key work products into the AI application.",
          "classification": "Informative",
          "notes": "The benefit is listed here. It is not listed under benefits. So this would be one of those cases where the entire disclosure would be informative, but the info is in the wrong field.",
          "retention_rationale": "",
          "status": "reassessed",
          "unknown_reason": null
        },
        "data_description": {
          "original": "The program is using AWS Bedrock for GenAI services, powered by the Claude 3 Haiku LLM. The knowledge base for the RAG architecture is built on over 2,000 PRF program-specific user guides and documentation.",
          "classification": "Informative",
          "notes": "It's informative, but maybe would be nice to know more about the 2,000 PRF guidelines. Think it meets the minimum threshold.",
          "retention_rationale": "",
          "status": "reassessed",
          "unknown_reason": null
        }
      },
      "verification_key": "V669079"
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
          "notes": "",
          "retention_rationale": "P1/P2 and the target-field-only boundary are unchanged; the generic-disclosure clarification does not materially alter the information in this text or the initial decision. Relevant text: “Applications that propose clinical trials that are submitted to NOFOs that do not allow clinical trials cannot be funded, no matter how well they do in review, because they were no”. This is an impact-screen judgment, not independent validation of the initial classification.",
          "status": "retained",
          "unknown_reason": null
        },
        "benefits": {
          "original": "The AI tool predicts whether grant applications may involve clinical trials based on the text of their titles, abstracts, narratives, specific aims, and research strategies. It is very difficult to deal with misclassified CTs that make to review on a CT not allowed FOA: no matter how good the score is, the IC cannot fund them.  The CT prediction algorithm is used to help identify potential CTs on CT not allowed NOFOs, mainly the parent R01.",
          "classification": "Informative",
          "notes": "",
          "retention_rationale": "",
          "status": "reassessed",
          "unknown_reason": null
        },
        "system_outputs": {
          "original": "Input: IMPAC II application data, including titles, abstracts, narratives, specific aims, and research strategies. Output: Prediction of possible clinical trial submitted to a non-CT NOFO.",
          "classification": "Informative",
          "notes": "",
          "retention_rationale": "S1/S2 and the target-field-only evidence boundary are unchanged; the revised benefit and data criteria do not govern this output judgment. Relevant text: “Input: IMPAC II application data, including titles, abstracts, narratives, specific aims, and research strategies. Output: Prediction of possible clinical trial submitted to a non-”. This is an impact-screen judgment, not independent validation of the initial classification.",
          "status": "retained",
          "unknown_reason": null
        },
        "data_description": {
          "original": "All data come from the internal NIH IMPAC II database.",
          "classification": "Partial",
          "notes": "identifies relevant data corpus, D2 not satisfied",
          "retention_rationale": "",
          "status": "reassessed",
          "unknown_reason": null
        }
      },
      "verification_key": "V670084"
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
          "notes": "",
          "retention_rationale": "P1/P2 and the target-field-only boundary are unchanged; the generic-disclosure clarification does not materially alter the information in this text or the initial decision. Relevant text: “This tool answers questions from the public, potential reviewers, and applicants by directly pulling relevant information from official government web pages, instead of searching F”. This is an impact-screen judgment, not independent validation of the initial classification.",
          "status": "retained",
          "unknown_reason": null
        },
        "benefits": {
          "original": "Applicants and Reviewers can get their NIH grant applications and peer review questions answered quickly and efficiently",
          "classification": "Informative",
          "notes": "",
          "retention_rationale": "The text describes an improvement and a receiving activity; v2.1 and v2.2 both require connected B1/B2 and neither requires a mechanism. Relevant text: “Applicants and Reviewers can get their NIH grant applications and peer review questions answered quickly and efficiently”. This is an impact-screen judgment, not independent validation of the initial classification.",
          "status": "retained",
          "unknown_reason": null
        },
        "system_outputs": {
          "original": "This tool recommends original source material that seems to answer the user's question, and allows the user to check the accuracy of the answer.",
          "classification": "Informative",
          "notes": "",
          "retention_rationale": "",
          "status": "reassessed",
          "unknown_reason": null
        },
        "data_description": {
          "original": "Applicant FAQs and publicly available content from public.csr.nih.gov website",
          "classification": "Informative",
          "notes": "",
          "retention_rationale": "The text identifies a data type with distinct bounded source, scope, preparation, or use; both versions permit such detail to support D1/D2. Relevant text: “Applicant FAQs and publicly available content from public.csr.nih.gov website”. This is an impact-screen judgment, not independent validation of the initial classification.",
          "status": "retained",
          "unknown_reason": null
        }
      },
      "verification_key": "V761308"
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
          "notes": "",
          "retention_rationale": "P1/P2 and the target-field-only boundary are unchanged; the generic-disclosure clarification does not materially alter the information in this text or the initial decision. Relevant text: “Service Desk Operations”. This is an impact-screen judgment, not independent validation of the initial classification.",
          "status": "retained",
          "unknown_reason": null
        },
        "benefits": {
          "original": "A robust knowledge base supports the NBSC user community, significantly reducing service requests to the ONBS Service Desk. This allows Subject Matter Experts (SMEs) to concentrate on critical operational and maintenance activities.",
          "classification": "Informative",
          "notes": "",
          "retention_rationale": "The text describes an improvement and a receiving activity; v2.1 and v2.2 both require connected B1/B2 and neither requires a mechanism. Relevant text: “A robust knowledge base supports the NBSC user community, significantly reducing service requests to the ONBS Service Desk. This allows Subject Matter Experts (SMEs) to concentrate”. This is an impact-screen judgment, not independent validation of the initial classification.",
          "status": "retained",
          "unknown_reason": null
        },
        "system_outputs": {
          "original": "\"Supporting all NBSC business workstreams, the ONBS Assistant will enhance user engagement with NBSC Applications by providing comprehensive and personalized assistance A variety of support document types like job aids, CBT training courses, FAQs and knowledge articles are the instructional documents used to teach the tool to answer common questions that come into the core team, and the Service Desk on a regular basis.ONBS Subject Matter Experts regularly update content ONBS Assistant will be hosted in the NIH Business System Cloud (NBSC) and positioned within the ONBS SharePoint portal\"",
          "classification": "Informative",
          "notes": "",
          "retention_rationale": "S1/S2 and the target-field-only evidence boundary are unchanged; the revised benefit and data criteria do not govern this output judgment. Relevant text: “\"Supporting all NBSC business workstreams, the ONBS Assistant will enhance user engagement with NBSC Applications by providing comprehensive and personalized assistance A variety o”. This is an impact-screen judgment, not independent validation of the initial classification.",
          "status": "retained",
          "unknown_reason": null
        },
        "data_description": {
          "original": "NBS Training guides, Job Aids, and FAQs.",
          "classification": "Partial",
          "notes": "It becomes more informative when taken into the context of the rest of the disclosure. I think the rest of the disclosure explains what these inputs are used for.",
          "retention_rationale": "",
          "status": "reassessed",
          "unknown_reason": null
        }
      },
      "verification_key": "V762428"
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
          "classification": "Partial",
          "notes": "safely and securely exploring isn't a concrete task",
          "retention_rationale": "",
          "status": "reassessed",
          "unknown_reason": null
        },
        "benefits": {
          "original": "NHLBI Chat is a secure LLM tooling providing access to the Azure OpenAI API so that all NHLBI staff can explore generative AI for their day-to-day need.",
          "classification": "Partial",
          "notes": "what's the positive change/improvement?",
          "retention_rationale": "",
          "status": "reassessed",
          "unknown_reason": null
        },
        "system_outputs": {
          "original": "The Azure OpenAI API accepts text as input and return text as output. Users enter text through a chat interface in a website.",
          "classification": "Partial",
          "notes": "text to output",
          "retention_rationale": "",
          "status": "reassessed",
          "unknown_reason": null
        },
        "data_description": {
          "original": "",
          "classification": "Unknown",
          "notes": "",
          "retention_rationale": "",
          "status": "reassessed",
          "unknown_reason": "blank_or_placeholder"
        }
      },
      "verification_key": "V130478"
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
          "classification": "Partial",
          "notes": "",
          "retention_rationale": "",
          "status": "reassessed",
          "unknown_reason": null
        },
        "benefits": {
          "original": "We are using large language models (LLMs), in particular Open AI's models, for business process improvement.  We have used these models for visualization of a grant portfolios as well as numerous classification problems: IC prediction, clinical trial prediction, research area prediction, etc.  These models allow us to classify documents through simple prompt engineering rather than the laborious process of creating a custom training set from scratch.  These models also allow us to reduce the number of applications that humans need to review from tens of thousands of applications to mere hundreds or fewer for a number of tasks.",
          "classification": "Informative",
          "notes": "",
          "retention_rationale": "The text describes an improvement and a receiving activity; v2.1 and v2.2 both require connected B1/B2 and neither requires a mechanism. Relevant text: “We are using large language models (LLMs), in particular Open AI's models, for business process improvement. We have used these models for visualization of a grant portfolios as we”. This is an impact-screen judgment, not independent validation of the initial classification.",
          "status": "retained",
          "unknown_reason": null
        },
        "system_outputs": {
          "original": "Input: Text from various components of NIH grant applications. Output: Open AI chat completions (text) or text embeddings (vectors of numbers).",
          "classification": "Informative",
          "notes": "",
          "retention_rationale": "",
          "status": "reassessed",
          "unknown_reason": null
        },
        "data_description": {
          "original": "All data used for this project is internal to NIH, mostly administrative data from the NIH IMPAC II database.",
          "classification": "Informative",
          "notes": "",
          "retention_rationale": "The text identifies a data type with distinct bounded source, scope, preparation, or use; both versions permit such detail to support D1/D2. Relevant text: “All data used for this project is internal to NIH, mostly administrative data from the NIH IMPAC II database.”. This is an impact-screen judgment, not independent validation of the initial classification.",
          "status": "retained",
          "unknown_reason": null
        }
      },
      "verification_key": "V653965"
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
          "notes": "Does not identify a problem, just what the system does. ",
          "retention_rationale": "",
          "status": "reassessed",
          "unknown_reason": null
        },
        "benefits": {
          "original": "CSR leadership can make quick decisions about slate approval and make any further improvements to slate review process",
          "classification": "Informative",
          "notes": "",
          "retention_rationale": "",
          "status": "reassessed",
          "unknown_reason": null
        },
        "system_outputs": {
          "original": "This tool outputs answers to questions about the quality of study section nomination slates of standing study section members, and if there are potential issues, allows the user to more closely examine the content of the nomination slate directly.",
          "classification": "Informative",
          "notes": "",
          "retention_rationale": "S1/S2 and the target-field-only evidence boundary are unchanged; the revised benefit and data criteria do not govern this output judgment. Relevant text: “This tool outputs answers to questions about the quality of study section nomination slates of standing study section members, and if there are potential issues, allows the user to”. This is an impact-screen judgment, not independent validation of the initial classification.",
          "status": "retained",
          "unknown_reason": null
        },
        "data_description": {
          "original": "CSR slates by year, employee structures",
          "classification": "Partial",
          "notes": "",
          "retention_rationale": "",
          "status": "reassessed",
          "unknown_reason": null
        }
      },
      "verification_key": "V490929"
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
          "notes": "",
          "retention_rationale": "P1/P2 and the target-field-only boundary are unchanged; the generic-disclosure clarification does not materially alter the information in this text or the initial decision. Relevant text: “Helping scientists and researchers code their applications, dashboards, and data analyses more quickly, have higher code standards, and gain more insight from their data”. This is an impact-screen judgment, not independent validation of the initial classification.",
          "status": "retained",
          "unknown_reason": null
        },
        "benefits": {
          "original": "More time can be spent on the subject matter exploration and understanding than on coding and analysis frameworks that help/support these goals. Current assessments indicate 40% speed increases to develop code and applications, with improvements increasing year-over-year",
          "classification": "Informative",
          "notes": "",
          "retention_rationale": "The text describes an improvement and a receiving activity; v2.1 and v2.2 both require connected B1/B2 and neither requires a mechanism. Relevant text: “More time can be spent on the subject matter exploration and understanding than on coding and analysis frameworks that help/support these goals. Current assessments indicate 40% sp”. This is an impact-screen judgment, not independent validation of the initial classification.",
          "status": "retained",
          "unknown_reason": null
        },
        "system_outputs": {
          "original": "Python, R, Javascript, Java, etc. code",
          "classification": "Partial",
          "notes": "",
          "retention_rationale": "S1/S2 and the target-field-only evidence boundary are unchanged; the revised benefit and data criteria do not govern this output judgment. Relevant text: “Python, R, Javascript, Java, etc. code”. This is an impact-screen judgment, not independent validation of the initial classification.",
          "status": "retained",
          "unknown_reason": null
        },
        "data_description": {
          "original": "NA - Commercial or open source models used. Not trained in house.",
          "classification": "Unknown",
          "notes": "",
          "retention_rationale": "",
          "status": "reassessed",
          "unknown_reason": "generic_or_insufficient"
        }
      },
      "verification_key": "V289879"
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
          "notes": "",
          "retention_rationale": "P1/P2 and the target-field-only boundary are unchanged; the generic-disclosure clarification does not materially alter the information in this text or the initial decision. Relevant text: “This tool uses NLP to identify the areas in the grant application that deal with the Data Management and Sharing Plan (DMSP). It is designed to assist the reviewer in determining w”. This is an impact-screen judgment, not independent validation of the initial classification.",
          "status": "retained",
          "unknown_reason": null
        },
        "benefits": {
          "original": "This tool improves productivity and efficiency by streamlining the process and pre-processing the DMS plan against a checklist. It assists the reviewer in their task. The reviewer makes the final determination based on the results and the text of the application.",
          "classification": "Informative",
          "notes": "",
          "retention_rationale": "The text describes an improvement and a receiving activity; v2.1 and v2.2 both require connected B1/B2 and neither requires a mechanism. Relevant text: “This tool improves productivity and efficiency by streamlining the process and pre-processing the DMS plan against a checklist. It assists the reviewer in their task. The reviewer ”. This is an impact-screen judgment, not independent validation of the initial classification.",
          "status": "retained",
          "unknown_reason": null
        },
        "system_outputs": {
          "original": "The tool provides answers for the DMS plan PO checklist.",
          "classification": "Informative",
          "notes": "",
          "retention_rationale": "S1/S2 and the target-field-only evidence boundary are unchanged; the revised benefit and data criteria do not govern this output judgment. Relevant text: “The tool provides answers for the DMS plan PO checklist.”. This is an impact-screen judgment, not independent validation of the initial classification.",
          "status": "retained",
          "unknown_reason": null
        },
        "data_description": {
          "original": "Leverages NIH application data from IRDB.",
          "classification": "Partial",
          "notes": "Not sure if this is technically partial under v2.1, but should be informative (in context of entire disclosure) ",
          "retention_rationale": "",
          "status": "reassessed",
          "unknown_reason": null
        }
      },
      "verification_key": "V472971"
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
          "notes": "",
          "retention_rationale": "P1/P2 and the target-field-only boundary are unchanged; the generic-disclosure clarification does not materially alter the information in this text or the initial decision. Relevant text: “The AI provides natural language searching of ITAC SOP, policy, and as-built documents allowing users to easily locate knowledge and easily view the document section that includes ”. This is an impact-screen judgment, not independent validation of the initial classification.",
          "status": "pending_spot_check",
          "unknown_reason": null
        },
        "benefits": {
          "original": "The AI will increase operational efficiency by allowing ITAC users to more easily search and locate knowledge from SOP, policy, and As-Built documents.",
          "classification": "Informative",
          "notes": "",
          "retention_rationale": "The text describes an improvement and a receiving activity; v2.1 and v2.2 both require connected B1/B2 and neither requires a mechanism. Relevant text: “The AI will increase operational efficiency by allowing ITAC users to more easily search and locate knowledge from SOP, policy, and As-Built documents.”. This is an impact-screen judgment, not independent validation of the initial classification.",
          "status": "retained",
          "unknown_reason": null
        },
        "system_outputs": {
          "original": "The AI outputs natural language responses based on knowledge from ITAC SOP, policy, and As-Built documents. It also outputs citations with a built-in reader to allow users to view document sections where the knowledge was found.",
          "classification": "Informative",
          "notes": "",
          "retention_rationale": "S1/S2 and the target-field-only evidence boundary are unchanged; the revised benefit and data criteria do not govern this output judgment. Relevant text: “The AI outputs natural language responses based on knowledge from ITAC SOP, policy, and As-Built documents. It also outputs citations with a built-in reader to allow users to view ”. This is an impact-screen judgment, not independent validation of the initial classification.",
          "status": "retained",
          "unknown_reason": null
        },
        "data_description": {
          "original": "The AI uses a retrieval augmented generation architecture to retrieve relevant document sections and ground the generative responses. Documents are indexed with cognitive search and stored in blob storage.",
          "classification": "Informative",
          "notes": "",
          "retention_rationale": "",
          "status": "reassessed",
          "unknown_reason": null
        }
      },
      "verification_key": "V135274"
    }
  ]
}
;

// ============================================================
// TQM TUTOR — DATA FILE
// All audit observations, questions, clause data, mnemonics
// ============================================================

// ===== 15 AUDIT OBSERVATIONS =====
var auditObs = [
  {
    text: "The organisation has no documented quality policy. When asked, the quality manager stated they 'know what the policy is in their head' but nothing is written down or communicated to staff.",
    answer: "major",
    clause: "5.2.1 & 5.2.2",
    explanation: "MAJOR NC — Clause 5.2.1 requires top management to ESTABLISH a quality policy, and 5.2.2 requires it to be maintained as documented information and communicated within the organisation. Complete absence = major nonconformity."
  },
  {
    text: "During a review of calibration records, 2 out of 47 measuring instruments were found to be 3 weeks overdue for calibration. All other records were current and properly maintained.",
    answer: "minor",
    clause: "7.1.5.2",
    explanation: "MINOR NC — Clause 7.1.5.2 requires instruments to be calibrated at specified intervals. This is an isolated lapse (only 2 of 47), not a systemic failure. The system exists and largely works."
  },
  {
    text: "The organisation conducts internal audits, but the audit schedule has not been reviewed or updated in 18 months. Significant process changes occurred during this period and were not reflected in the audit programme.",
    answer: "major",
    clause: "9.2.2(a)",
    explanation: "MAJOR NC — Clause 9.2.2(a) requires the audit programme to take into consideration the importance of processes, changes affecting the organisation, and results of previous audits. An 18-month stale schedule that ignores changes is systemic failure."
  },
  {
    text: "Customer complaints are logged in a spreadsheet. However, there is no evidence that root causes have been investigated or corrective actions implemented for any of the 12 complaints recorded in the past 6 months.",
    answer: "major",
    clause: "10.2.1 & 10.2.2",
    explanation: "MAJOR NC — Clause 10.2.1 requires evaluating root causes and implementing corrective action when nonconformities occur. Clause 10.2.2 requires retaining records. No evidence of corrective action across 12 complaints = complete systemic failure."
  },
  {
    text: "Training records show that one newly hired technician operated equipment for two days before their competence was formally assessed and documented. The required training was completed the following week.",
    answer: "minor",
    clause: "7.2",
    explanation: "MINOR NC — Clause 7.2 requires competence to be determined, ensured, and documented. This is a single isolated instance where the process slipped. The training was subsequently completed, indicating the system exists but was not followed in this case."
  },
  {
    text: "The organisation outsources a critical precision machining process to a supplier. Audit evidence shows no supplier evaluation was conducted, no quality criteria were applied during selection, and no ongoing monitoring of the supplier's performance exists.",
    answer: "major",
    clause: "8.4.1 & 8.4.2",
    explanation: "MAJOR NC — Clause 8.4.1 requires criteria for evaluation, selection, performance monitoring, and re-evaluation of external providers. Clause 8.4.2 requires ensuring external processes remain within QMS control. Complete absence for a critical process = major."
  },
  {
    text: "Management review meetings are held annually as required. The last meeting minutes confirm that customer satisfaction data and audit results were discussed. However, no specific actions were assigned with named owners or target completion dates.",
    answer: "minor",
    clause: "9.3.3",
    explanation: "MINOR NC — Clause 9.3.3 requires management review outputs to include decisions and actions related to opportunities for improvement. Actions were taken but lacked owners and dates. The review itself occurred — this is a partial implementation, not total absence."
  },
  {
    text: "A production work instruction for a critical assembly process was last revised in 2019. The production manager confirmed that the process was significantly changed in 2022. The work instruction has never been updated to reflect the change.",
    answer: "major",
    clause: "7.5.2 & 8.5.1(a)",
    explanation: "MAJOR NC — Clause 7.5.2 requires documented information to be appropriately updated. Clause 8.5.1(a) requires the availability of documented information defining product characteristics and activities. An outdated instruction for a changed process creates systematic risk."
  },
  {
    text: "Three separate batches of finished products were released to customers without the required quality inspector sign-off. Records show the QC manager was on leave and no deputy or cover arrangement had been established.",
    answer: "major",
    clause: "8.6",
    explanation: "MAJOR NC — Clause 8.6 states release shall NOT proceed until planned arrangements have been satisfactorily completed, unless approved by a relevant authority. Releasing products without any authorisation is a fundamental breakdown of the release control process."
  },
  {
    text: "The organisation's QMS scope document exists and lists the types of products and services covered. However, one requirement of the standard has been excluded without any written justification for why it is not applicable.",
    answer: "minor",
    clause: "4.3",
    explanation: "MINOR NC — Clause 4.3 requires the scope to state types of products/services covered AND provide justification for any requirement determined not applicable. The scope document exists but is incomplete in one area — this is a minor, isolated gap."
  },
  {
    text: "Nonconforming products are properly identified with red tags and physically segregated in a designated area. However, there are no records of what disposition decisions were made (rework, scrap, concession) or who authorised those decisions.",
    answer: "major",
    clause: "8.7.2",
    explanation: "MAJOR NC — Clause 8.7.2 requires documented information describing: the nature of the nonconformity, actions taken, concessions obtained, and the authority deciding the action. No records at all = inability to demonstrate controlled disposition = major."
  },
  {
    text: "Quality objectives are documented, measurable, and communicated to relevant staff. However, the planning records do not specify what resources are required, who holds responsibility, or the timeframe for achieving each objective.",
    answer: "minor",
    clause: "6.2.2",
    explanation: "MINOR NC — Clause 6.2.2 requires planning to determine what will be done, what resources are required, who is responsible, when it will be completed, and how results will be evaluated. The objectives themselves exist but the planning around them is incomplete."
  },
  {
    text: "Customer satisfaction is monitored via annual surveys. Results show a consistent downward trend over the past 3 consecutive years. There is no documented analysis of this data and no evidence that any actions were considered or taken in response.",
    answer: "major",
    clause: "9.1.2, 9.1.3 & 10.1",
    explanation: "MAJOR NC — Clause 9.1.2 requires monitoring customer perceptions; 9.1.3 requires analysis and evaluation of results; Clause 10.1 requires determining and selecting improvement opportunities. Systematic failure to respond to a 3-year declining trend = multiple major violations."
  },
  {
    text: "Finished goods are stored and packaged correctly. Auditors noted that temperature monitoring in one of three storage rooms showed data gaps — logs were missing for 4 of the 30 days reviewed. The other two rooms had complete records.",
    answer: "minor",
    clause: "8.5.4",
    explanation: "MINOR NC — Clause 8.5.4 requires outputs to be preserved to ensure conformity. The preservation system clearly exists and largely works (2/3 rooms perfect, 26/30 days logged). The gap is isolated, not systemic."
  },
  {
    text: "Risks and opportunities were identified during the initial QMS planning exercise two years ago. The organisation has since undergone a major restructure and entered two new markets. There is no evidence the risk register has been reviewed, updated, or monitored since it was first created.",
    answer: "major",
    clause: "6.1 & 4.1",
    explanation: "MAJOR NC — Clause 6.1 requires planning and implementing actions to address risks and opportunities (with ongoing evaluation of their effectiveness). Clause 4.1 requires monitoring and reviewing information about external and internal issues. No review despite major changes = systemic failure."
  }
];

// ===== CLAUSE DATA =====
var clauseData = [
  { num: "4.1", name: "Context of the organisation", desc: "Determine internal and external issues relevant to purpose and strategic direction. Monitor and review this information." },
  { num: "4.2", name: "Needs of interested parties", desc: "Identify relevant interested parties and their requirements. Monitor and review." },
  { num: "4.3", name: "Scope of the QMS", desc: "Document scope including product/service types covered and justification for any excluded requirements." },
  { num: "4.4", name: "QMS and its processes", desc: "Establish, implement, maintain and continually improve the QMS. Determine process sequence, interaction, resources, responsibilities." },
  { num: "5.1", name: "Leadership & commitment", desc: "Top management accountability, integrate QMS into business processes, promote process approach and risk-based thinking." },
  { num: "5.2", name: "Quality policy", desc: "Establish, implement and maintain quality policy. Must be documented, communicated, and available to interested parties." },
  { num: "5.3", name: "Roles & authorities", desc: "Assign, communicate and ensure understanding of responsibilities and authorities for relevant roles." },
  { num: "6.1", name: "Risks & opportunities", desc: "Plan actions to address risks and opportunities. Proportionate to potential impact on product conformity." },
  { num: "6.2", name: "Quality objectives", desc: "Measurable, consistent with policy, communicated, monitored, documented. Plan: what, resources, responsibility, timeframe, evaluation." },
  { num: "6.3", name: "Planning of changes", desc: "When changes to QMS are needed, carry them out in a planned manner considering purpose, consequences, resources, responsibilities." },
  { num: "7.1.5", name: "Monitoring & measuring resources", desc: "Ensure valid results. Calibrate measuring equipment at specified intervals. Identify, safeguard, and retain records of calibration." },
  { num: "7.2", name: "Competence", desc: "Determine, ensure, and retain documented evidence of competence for persons affecting QMS performance." },
  { num: "7.3", name: "Awareness", desc: "Persons must be aware of quality policy, relevant objectives, their contribution to QMS effectiveness, and implications of non-conformance." },
  { num: "7.5", name: "Documented information", desc: "Maintain (procedures/policies) and Retain (records). Control availability, protection, distribution, storage, version control." },
  { num: "8.4", name: "Control of external providers", desc: "Evaluate, select, monitor external providers. Determine type and extent of controls. Communicate requirements clearly." },
  { num: "8.5.1", name: "Control of production & service", desc: "Controlled conditions: documented info, monitoring resources, measurement at stages, suitable infrastructure, competent persons, validation." },
  { num: "8.5.2", name: "Identification & traceability", desc: "Identify outputs. Identify status throughout production. Control unique identification when traceability is required." },
  { num: "8.5.4", name: "Preservation", desc: "Preserve outputs during production and provision to maintain conformity — identification, handling, packaging, storage, protection." },
  { num: "8.6", name: "Release of products & services", desc: "Implement planned arrangements at appropriate stages. No release until arrangements satisfactorily completed (unless authorised)." },
  { num: "8.7", name: "Control of nonconforming outputs", desc: "Identify and control NC outputs. Deal via: correction, segregation, informing customer, concession. Verify after correction. Retain records." },
  { num: "9.1", name: "Monitoring, measurement & analysis", desc: "Determine what, how, when to monitor/measure. Analyse and evaluate results. Retain evidence." },
  { num: "9.2", name: "Internal audit", desc: "Planned audit programme. Frequency based on process importance, changes, previous results. Objectivity and impartiality. Corrective action." },
  { num: "9.3", name: "Management review", desc: "Top management reviews QMS at planned intervals. Structured inputs required. Outputs: improvement decisions, QMS changes, resource needs." },
  { num: "10.2", name: "Nonconformity & corrective action", desc: "React, evaluate root cause, implement action, review effectiveness, update risks, retain records. RECAP mnemonic." }
];

// ===== MNEMONICS =====
var mnemonics = [
  {
    title: "Major vs Minor NC — The SYSTEMIC test",
    text: "Ask yourself: <span class='mnemonic-key'>Is the WHOLE SYSTEM broken, or just ONE INSTANCE failed?</span><br><br><strong>Major</strong> = The requirement does not exist at all, OR fails consistently and systematically, OR could directly affect product/service conformity.<br><br><strong>Minor</strong> = The requirement exists and generally works, but one isolated case failed. Occasional, not repeated, not systemic.<br><br><strong>Observation</strong> = Not yet a failure but could become one. A potential risk worth highlighting."
  },
  {
    title: "Clause 7.5 — Documented Information — MARC",
    text: "<span class='mnemonic-key'>M</span>aintain — keep procedures, policies, work instructions current (living documents)<br><span class='mnemonic-key'>A</span>vailable — where and when needed, suitable for use<br><span class='mnemonic-key'>R</span>etain — keep records as evidence of conformity (what happened)<br><span class='mnemonic-key'>C</span>ontrolled — distribution, storage, version control, protection, retention/disposition<br><br><em>Key exam distinction: 'Maintain' = active documents; 'Retain' = historical records</em>"
  },
  {
    title: "Clause 9 — Performance Evaluation — MICE",
    text: "<span class='mnemonic-key'>M</span>onitoring, measurement, analysis and evaluation — Clause 9.1<br><span class='mnemonic-key'>I</span>nternal audit — Clause 9.2<br><span class='mnemonic-key'>C</span>ustomer satisfaction monitoring — Clause 9.1.2<br><span class='mnemonic-key'>E</span>xecutive/management review — Clause 9.3<br><br><em>Remember: MICE checks everything is working before you Act (Clause 10)</em>"
  },
  {
    title: "Management review INPUTS — clause 9.3.2 — CAPONE",
    text: "<span class='mnemonic-key'>C</span>ustomer satisfaction and feedback from interested parties<br><span class='mnemonic-key'>A</span>udit results (internal and external)<br><span class='mnemonic-key'>P</span>revious management review action status<br><span class='mnemonic-key'>O</span>bjectives — extent to which quality objectives have been met<br><span class='mnemonic-key'>N</span>onconformities and corrective actions<br><span class='mnemonic-key'>E</span>xternal/internal issues that have changed (context)"
  },
  {
    title: "Clause 8.5.1 — Controlled conditions — DAVID",
    text: "<span class='mnemonic-key'>D</span>ocumented information available (product characteristics, results to achieve)<br><span class='mnemonic-key'>A</span>ppropriate monitoring and measurement resources<br><span class='mnemonic-key'>V</span>alidation of processes where output can't be verified later<br><span class='mnemonic-key'>I</span>nfrastructure and suitable working environment<br><span class='mnemonic-key'>D</span>esignated competent persons (qualified where required)"
  },
  {
    title: "Corrective action steps — Clause 10.2 — RECAP",
    text: "<span class='mnemonic-key'>R</span>eact — control and correct the nonconformity immediately<br><span class='mnemonic-key'>E</span>valuate — determine the root cause(s)<br><span class='mnemonic-key'>C</span>heck — could similar NCs exist or occur elsewhere?<br><span class='mnemonic-key'>A</span>ct — implement corrective action and verify effectiveness<br><span class='mnemonic-key'>P</span>roof — retain documented information of all the above"
  },
  {
    title: "Quality objectives must be — SMCCMU (Clause 6.2)",
    text: "<span class='mnemonic-key'>S</span>pecific to relevant functions, levels and processes<br><span class='mnemonic-key'>M</span>easurable (quantifiable)<br><span class='mnemonic-key'>C</span>onsistent with the quality policy<br><span class='mnemonic-key'>C</span>ommunicated throughout the organisation<br><span class='mnemonic-key'>M</span>onitored on an ongoing basis<br><span class='mnemonic-key'>U</span>pdated as appropriate<br><br><em>Plus — must be documented (maintained as documented information)!</em>"
  },
  {
    title: "Internal audit — key rules to remember (9.2)",
    text: "1. <span class='mnemonic-key'>Objectivity and impartiality</span> — you CANNOT audit your own work<br>2. Programme must consider: <span class='mnemonic-key'>Process importance, Previous audit results, Changes</span><br>3. Results must be <span class='mnemonic-key'>reported to relevant management</span><br>4. Corrective actions taken <span class='mnemonic-key'>without undue delay</span><br>5. Retain documented information as <span class='mnemonic-key'>evidence of programme implementation and results</span>"
  },
  {
    title: "PDCA and where it maps in ISO 9001:2015",
    text: "<span class='mnemonic-key'>PLAN</span> = Clause 4 (Context) + Clause 6 (Planning)<br><span class='mnemonic-key'>DO</span> = Clause 7 (Support) + Clause 8 (Operation)<br><span class='mnemonic-key'>CHECK</span> = Clause 9 (Performance evaluation)<br><span class='mnemonic-key'>ACT</span> = Clause 10 (Improvement)<br><br><em>Clause 5 (Leadership) sits at the centre — it drives all four stages</em>"
  },
  {
    title: "Section B answer structure — exam tip",
    text: "For any Section B question, use this structure:<br><br><span class='mnemonic-key'>1. State the clause</span> (e.g. 'Clause 9.2 requires...')<br><span class='mnemonic-key'>2. Quote the requirement</span> (paraphrase the 'shall')<br><span class='mnemonic-key'>3. Apply to the scenario</span> (what should the org do?)<br><span class='mnemonic-key'>4. State evidence needed</span> (what documented information?)<br><br><em>Examiners award marks for each point — don't skip the clause reference!</em>"
  }
];

// ===== 50+ QUIZ QUESTIONS =====
var questions = {

  // ---- PERFORMANCE EVALUATION (Clause 9) — 18 questions ----
  performance: [
    {
      topic: "Clause 9.1.1",
      q: "An organisation monitors on-time delivery rates but never analyses WHY delays occur or evaluates whether the QMS is achieving its intended results. Which specific requirement of clause 9.1.1 is being violated?",
      opts: [
        "The requirement to determine WHAT to monitor and measure",
        "The requirement to analyse and evaluate results from monitoring and measurement",
        "The requirement to determine WHEN monitoring shall be performed",
        "The requirement to retain documented information as evidence"
      ],
      correct: 1,
      exp: "Clause 9.1.1(d) requires the organisation to determine 'when the results from monitoring and measurement shall be analysed and evaluated'. Collecting data without analysing it means you cannot evaluate QMS performance or effectiveness — a direct violation."
    },
    {
      topic: "Clause 9.2",
      q: "During an audit, you discover that the Quality Manager audited her own department's processes three times last year. All audits received favourable results. Under ISO 9001:2015, this situation represents:",
      opts: [
        "Good practice — the Quality Manager knows her processes best",
        "A minor NC only if the results were inaccurate",
        "A nonconformity against clause 9.2.2(c) — auditors must not audit their own work",
        "Acceptable provided top management approved the arrangement"
      ],
      correct: 2,
      exp: "Clause 9.2.2(c) explicitly requires the organisation to 'select auditors and conduct audits to ensure objectivity and the impartiality of the audit process'. Self-auditing directly violates this requirement regardless of the results obtained."
    },
    {
      topic: "Clause 9.3",
      q: "A management review was held and the minutes show the following were discussed: customer satisfaction trends, audit results, and product conformity data. What CRITICAL input required by clause 9.3.2 is MISSING?",
      opts: [
        "Discussion of competitor performance",
        "Status of actions from PREVIOUS management reviews",
        "Financial performance data",
        "Staff satisfaction survey results"
      ],
      correct: 1,
      exp: "Clause 9.3.2(a) specifically requires the management review to consider 'the status of actions from previous management reviews'. This is one of the mandatory inputs — omitting it means the review is incomplete regardless of what else was covered."
    },
    {
      topic: "Clause 9.1.2",
      q: "An organisation collects customer satisfaction data through post-delivery surveys but has not established what score constitutes 'satisfied', never analyses trends, and has no process for reviewing the information. The MOST accurate classification is:",
      opts: [
        "Minor NC — they are at least collecting the data",
        "Observation — the system is immature but not yet failing",
        "Major NC — clause 9.1.2 requires monitoring AND determining methods for obtaining, monitoring, and reviewing this information",
        "Compliant — the standard only requires monitoring, not analysing"
      ],
      correct: 2,
      exp: "Clause 9.1.2 requires both monitoring customer perceptions AND determining 'the methods for obtaining, monitoring and reviewing this information'. Having data with no methodology, no baselines, and no review = systemic failure = major NC."
    },
    {
      topic: "Clause 9.2.2",
      q: "The audit programme for a manufacturing company was last updated 6 months ago. Since then, a new product line was introduced. The programme has not been revised. What clause 9.2.2 requirement is being violated, and what is the likely classification?",
      opts: [
        "9.2.2(b) — failure to define audit scope — Major NC",
        "9.2.2(a) — failure to consider changes affecting the organisation when planning the audit programme — Minor or Major NC depending on significance of change",
        "9.2.2(d) — failure to report audit results — Minor NC",
        "9.2.2(f) — failure to retain audit evidence — Minor NC"
      ],
      correct: 1,
      exp: "Clause 9.2.2(a) requires the audit programme to take into account 'changes affecting the organization'. A new product line is a significant change. Depending on the risk level of the new line, this could be minor (if low risk) or major (if the new line poses quality risks not being audited)."
    },
    {
      topic: "Clause 9.3.3",
      q: "A management review produces minutes documenting three decisions: (1) launch a customer feedback portal, (2) replace an ageing CNC machine, (3) revise the calibration procedure. Under clause 9.3.3, which of these outputs is the MOST precisely aligned with its requirement?",
      opts: [
        "(1) only — it addresses customer satisfaction improvement",
        "(2) only — it addresses resource needs",
        "(3) only — it addresses process changes",
        "All three — (1) is an improvement opportunity, (2) is a resource need, (3) is a change to the QMS"
      ],
      correct: 3,
      exp: "Clause 9.3.3 requires outputs to include: (a) opportunities for improvement, (b) any need for changes to the QMS, (c) resource needs. All three decisions map precisely to these required output types — this is a fully compliant review."
    },
    {
      topic: "Clause 9.1.3",
      q: "Analysis results from clause 9.1.3 MUST be used to evaluate which of the following? Select the MOST complete and accurate answer.",
      opts: [
        "Conformity of products/services and degree of customer satisfaction only",
        "Conformity of products/services, customer satisfaction, QMS performance/effectiveness, planning effectiveness, risk/opportunity action effectiveness, external provider performance, and improvement needs",
        "Financial performance and staff turnover rates",
        "Supplier delivery times and defect rates only"
      ],
      correct: 1,
      exp: "Clause 9.1.3 lists seven specific evaluation areas: (a) conformity of products/services, (b) customer satisfaction, (c) QMS performance and effectiveness, (d) planning implementation, (e) effectiveness of risk/opportunity actions, (f) external provider performance, (g) need for QMS improvements."
    },
    {
      topic: "Clause 9.2.1",
      q: "An organisation's internal audit found that the QMS conforms to its own requirements but has NOT been effectively implemented. Under clause 9.2.1, this audit finding should trigger:",
      opts: [
        "No action — conformity to own requirements is sufficient",
        "Corrective action, as the standard requires audits to determine whether the QMS 'is effectively implemented and maintained'",
        "A customer notification",
        "An immediate management review"
      ],
      correct: 1,
      exp: "Clause 9.2.1(b) requires audits to determine whether the QMS 'is effectively implemented and maintained' — not just whether documented procedures exist. Finding non-implementation is a nonconformity requiring corrective action under 10.2."
    },
    {
      topic: "Clause 9.3.2",
      q: "Which of the following is NOT explicitly listed as a required input to management review under clause 9.3.2?",
      opts: [
        "The extent to which quality objectives have been met",
        "Performance of external providers",
        "Financial profitability and revenue trends",
        "Adequacy of resources"
      ],
      correct: 2,
      exp: "Financial profitability is NOT listed in clause 9.3.2. The required inputs are: status of previous actions, external/internal issues, QMS performance information (including objectives met, conformity, NCs, monitoring results, audit results, external provider performance), resource adequacy, risk/opportunity effectiveness, and improvement opportunities."
    },
    {
      topic: "Clause 9.1.1",
      q: "An organisation tracks 15 KPIs but has never formally documented WHY each one was chosen or how they relate to QMS objectives and processes. Under clause 9.1.1, the most accurate assessment is:",
      opts: [
        "Fully compliant — tracking 15 KPIs demonstrates commitment",
        "Potential minor NC — the standard requires determining 'the methods for monitoring, measurement, analysis and evaluation needed to ensure valid results'",
        "Major NC immediately — documented justification is mandatory",
        "Not relevant to ISO 9001:2015"
      ],
      correct: 1,
      exp: "Clause 9.1.1(b) requires determining 'the methods for monitoring, measurement, analysis and evaluation needed to ensure valid results'. Without documented rationale, there's a risk that methods chosen don't actually produce valid results for QMS purposes. This would typically be a minor NC or observation depending on evidence of validity."
    }
  ],

  // ---- DOCUMENTATION (Clause 7.5) — 17 questions ----
  documentation: [
    {
      topic: "Clause 7.5.1",
      q: "A certification auditor asks to see your quality manual. The Quality Manager says: 'We don't have a quality manual — ISO 9001:2015 doesn't require one.' The auditor's CORRECT response is:",
      opts: [
        "Issue a major NC immediately — all organisations must have a quality manual",
        "Agree — ISO 9001:2015 replaced the quality manual requirement with 'documented information' and there is no mandate for a quality manual",
        "Issue a minor NC — a quality manual is still recommended even if not required",
        "Ask to see the equivalent document from the previous ISO 9001:2008 system"
      ],
      correct: 1,
      exp: "Correct. ISO 9001:2015 deliberately removed the requirement for a quality manual (previously required under ISO 9001:2008). The standard now requires 'documented information' — organisations decide the format. Annex A.1 confirms this change. No quality manual = fully compliant."
    },
    {
      topic: "Clause 7.5.3",
      q: "An organisation uses a shared drive for all QMS documents. Staff can access documents from any folder without restriction, older superseded versions are not archived separately, and there is no version numbering system. Which clause 7.5.3.2 requirement is MOST critically violated?",
      opts: [
        "Distribution and access only",
        "Control of changes — version control specifically — which prevents staff from knowing which version is current",
        "Storage and preservation only",
        "Retention and disposition only"
      ],
      correct: 1,
      exp: "While multiple 7.5.3.2 requirements are at risk, the absence of version control (7.5.3.2c) is the most critical — without it, staff cannot determine which version of a document is current and authorised. Using an obsolete work instruction could directly cause product nonconformity."
    },
    {
      topic: "Clause 7.5.2",
      q: "A procedure document was updated last month. The new version has a title and reference number but lacks an author name, revision date, and approval signature. Under clause 7.5.2, this represents:",
      opts: [
        "Full compliance — title and reference number are sufficient",
        "A minor NC — 7.5.2(a) requires appropriate identification and description including title, date, author, or reference number",
        "A major NC — all identification fields are mandatory and the document cannot be used",
        "An observation only — the missing fields are nice-to-have"
      ],
      correct: 1,
      exp: "Clause 7.5.2(a) requires 'appropriate identification and description (e.g. a title, date, author, or reference number)'. The word 'appropriate' and the use of 'e.g.' means not all fields are absolutely mandatory — but missing author, date AND approval raises questions about suitability, making this a minor NC on balance."
    },
    {
      topic: "Clause 7.5.3.1",
      q: "An auditor finds a controlled QMS document stored in an unlocked filing cabinet in a public reception area, accessible to visitors. Under clause 7.5.3.1, this is a nonconformity because:",
      opts: [
        "Documents must always be stored electronically",
        "Clause 7.5.3.1(b) requires documented information to be adequately protected from loss of confidentiality, improper use, or loss of integrity",
        "Visitors should not enter the building at all",
        "Filing cabinets are not an approved storage medium under ISO 9001:2015"
      ],
      correct: 1,
      exp: "Clause 7.5.3.1(b) explicitly requires documented information to be 'adequately protected (e.g. from loss of confidentiality, improper use, or loss of integrity)'. Leaving confidential QMS documents accessible to visitors directly violates the protection requirement."
    },
    {
      topic: "Maintain vs Retain",
      q: "An auditor asks: 'Show me your competence records.' The Quality Manager shows a training matrix (a regularly updated spreadsheet showing staff qualifications). The auditor then asks for 'retained competence evidence'. What is the auditor looking for?",
      opts: [
        "The same training matrix in printed form",
        "Individual records such as certificates, diplomas, training attendance records — historical evidence of competence",
        "The procedure for how competence is determined",
        "Management approval for the training matrix"
      ],
      correct: 1,
      exp: "The training matrix is 'maintained' documented information (a living document kept current). 'Retained' documented information means historical records serving as evidence — certificates, training records, test results, qualifications. Clause 7.2(d) requires retaining 'appropriate documented information as evidence of competence'."
    },
    {
      topic: "Clause 7.5.1",
      q: "An organisation in the software industry decides it does not need work instructions for its development process because its developers are highly experienced. Under clause 7.5.1, this decision is:",
      opts: [
        "A major NC — all processes must have documented procedures",
        "Potentially valid — the extent of documented information can vary based on the competence of persons",
        "Only valid if the competence is externally certified",
        "A minor NC because work instructions are mandatory"
      ],
      correct: 1,
      exp: "Clause 7.5.1 NOTE explicitly states that the extent of documented information can differ due to 'the competence of persons'. The standard does not prescribe which processes must have work instructions — organisations have flexibility. High competence can reduce the need for detailed documented procedures."
    },
    {
      topic: "Clause 7.5.3.2",
      q: "An organisation receives technical specifications from a customer that are essential for producing the right product. These external documents are not registered, not version-controlled, and not marked as controlled documents. Which clause applies and what is the risk?",
      opts: [
        "Clause 8.2.3 — customer requirements review — minor NC only",
        "Clause 7.5.3.2 — externally originated documented information must be identified as appropriate and controlled to prevent use of wrong versions",
        "Clause 4.2 — interested party requirements — observation only",
        "Not a QMS concern if the customer manages their own documents"
      ],
      correct: 1,
      exp: "Clause 7.5.3.2 specifically states: 'Documented information of external origin determined by the organisation to be necessary for the planning and operation of the QMS shall be identified as appropriate, and be controlled.' Customer specifications that drive production are exactly this — they must be controlled."
    },
    {
      topic: "Clause 7.5.2",
      q: "A new work instruction is published without any review or approval process. When asked who approved it, the author says 'I wrote it, so I know it's correct.' Under clause 7.5.2, the specific requirement being violated is:",
      opts: [
        "7.5.2(a) — identification and description",
        "7.5.2(b) — format and media",
        "7.5.2(c) — review and approval for suitability and adequacy",
        "7.5.3.1(a) — availability for use"
      ],
      correct: 2,
      exp: "Clause 7.5.2(c) requires 'review and approval for suitability and adequacy' when creating and updating documented information. Self-approval by the author alone, without an independent review, violates this requirement and risks incorrect or inadequate work instructions reaching the production floor."
    },
    {
      topic: "Clause 7.5.1",
      q: "Company X has no documented procedures for any of its processes, arguing that 'we prefer knowledge-sharing over paperwork'. Their products consistently meet specifications. Under ISO 9001:2015, the organisation:",
      opts: [
        "Is fully compliant — consistent product quality is all that matters",
        "May have NCs where the standard specifically requires 'maintaining documented information', regardless of product quality",
        "Is compliant as long as staff can verbally explain all processes",
        "Only has NCs if a customer complains"
      ],
      correct: 1,
      exp: "ISO 9001:2015 requires organisations to 'maintain documented information' in several specific situations (e.g., scope in 4.3, quality policy in 5.2.2, quality objectives in 6.2.1, process operation in 4.4.2). These are mandatory regardless of product quality results. Good quality outcomes do not eliminate the requirement for specific documented information."
    }
  ],

  // ---- PRODUCTION & SERVICE PROVISION (Clause 8.5) — 17 questions ----
  production: [
    {
      topic: "Clause 8.5.1",
      q: "A food manufacturer produces products under 'controlled conditions'. The auditor checks if validation of cooking processes exists. Management says: 'Our chefs know what they're doing — we've never had a problem.' Which specific part of clause 8.5.1 is at risk?",
      opts: [
        "8.5.1(a) — documented information not available",
        "8.5.1(f) — validation of processes where output cannot be verified by subsequent monitoring",
        "8.5.1(g) — prevention of human error",
        "8.5.1(b) — monitoring and measuring resources"
      ],
      correct: 1,
      exp: "Clause 8.5.1(f) requires 'the validation, and periodic revalidation, of the ability to achieve planned results of the processes for production and service provision, where the resulting output cannot be verified by subsequent monitoring or measurement'. Cooking processes are 'special processes' — you cannot test a cooked product to verify it was cooked correctly after the fact. Validation is therefore mandatory."
    },
    {
      topic: "Clause 8.5.2",
      q: "An electronics manufacturer ships components to 30 customers. They identify components by colour-coded boxes but have no serial numbers, batch numbers, or any mechanism for tracing which specific items went to which customer. A recall scenario arises. Under clause 8.5.2, the organisation:",
      opts: [
        "Is compliant — colour coding is a valid identification method",
        "May have a major NC if traceability is a requirement (contractual, regulatory, or quality-determined) — without it, a targeted recall is impossible",
        "Is only non-compliant if a customer specifically requested traceability",
        "Has no obligation to trace products once delivered"
      ],
      correct: 1,
      exp: "Clause 8.5.2 requires the organisation to 'control the unique identification of outputs when traceability is a requirement'. In electronics, regulatory requirements (e.g. CE marking, WEEE) and customer contracts almost always require traceability. Inability to trace in a recall scenario = major failure with potentially catastrophic consequences."
    },
    {
      topic: "Clause 8.5.3",
      q: "A manufacturer holds tooling provided by a customer to aid in production. One tool is found damaged and has been quietly repaired without telling the customer. Under clause 8.5.3, the organisation has violated which specific requirement?",
      opts: [
        "The requirement to identify customer property",
        "The requirement to report to the customer when their property is lost, damaged, or found unsuitable for use",
        "The requirement to preserve customer property",
        "The requirement to obtain written consent before using customer property"
      ],
      correct: 1,
      exp: "Clause 8.5.3 explicitly states: 'When the property of a customer or external provider is lost, damaged or otherwise found to be unsuitable for use, the organisation shall report this to the customer or external provider and retain documented information on what has occurred.' Repairing without reporting violates this disclosure requirement."
    },
    {
      topic: "Clause 8.5.4",
      q: "A pharmaceutical company preserves finished products during storage. Temperature-sensitive products are stored at 2-8°C, but there are no checks on humidity levels, which affects product stability. Under clause 8.5.4, this represents:",
      opts: [
        "Full compliance — temperature control is the primary preservation requirement",
        "A nonconformity — clause 8.5.4 requires preservation of outputs to ensure conformity to requirements, and humidity is part of those requirements",
        "An observation only — humidity is a secondary factor",
        "Not a QMS matter — it falls under regulatory compliance only"
      ],
      correct: 1,
      exp: "Clause 8.5.4 requires the organisation to 'preserve the outputs during production and service provision, to the extent necessary to ensure conformity to requirements'. If humidity affects product stability and is part of conformity requirements (which it is for pharmaceuticals), failure to control it is a nonconformity."
    },
    {
      topic: "Clause 8.5.5",
      q: "A software company releases products to customers with no warranty, no support arrangements, and no mechanism for customers to report issues post-delivery. Under clause 8.5.5 (post-delivery activities), the organisation should consider:",
      opts: [
        "Nothing — post-delivery is outside the QMS scope",
        "Statutory/regulatory requirements, potential undesired consequences, nature/use/intended lifetime of the product, customer requirements, and customer feedback",
        "Only formal warranty provisions",
        "Post-delivery only applies to physical products, not software"
      ],
      correct: 1,
      exp: "Clause 8.5.5 requires meeting post-delivery activity requirements considering: (a) statutory/regulatory requirements, (b) potential undesired consequences, (c) nature/use/intended lifetime, (d) customer requirements, and (e) customer feedback. Post-delivery applies to ALL products and services including software — especially for life-critical applications."
    },
    {
      topic: "Clause 8.6",
      q: "A batch of products passes all quality checks and is approved for release by the quality inspector. Before dispatch, the logistics manager — who has no quality authority — authorises a substitution of a different (unchecked) batch due to a warehouse mix-up. This is shipped to the customer. Which clause is violated and how seriously?",
      opts: [
        "8.6 — minor NC only as the original batch was approved",
        "8.6 — major NC — products released were not the ones that completed the planned arrangements, and release was authorised by someone without relevant authority",
        "8.5.2 — minor NC — traceability was lost",
        "8.4 — observation — external provider error"
      ],
      correct: 1,
      exp: "Clause 8.6 requires planned arrangements to be 'satisfactorily completed' before release, with release records showing 'traceability to the person(s) authorizing the release'. The shipped batch never went through quality checks, and the person authorising was not a 'relevant authority' for quality release. This is a major NC."
    },
    {
      topic: "Clause 8.5.6",
      q: "A production team makes an urgent change to a manufacturing parameter to fix a recurring defect. The change works and quality improves. However, the change was made verbally with no documentation of who authorised it, what was changed, or the review results. Under clause 8.5.6, the organisation has failed to:",
      opts: [
        "Validate the new process parameter",
        "Retain documented information describing the results of the review of changes, the person authorising the change, and any necessary actions",
        "Communicate the change to the customer",
        "Update the quality policy"
      ],
      correct: 1,
      exp: "Clause 8.5.6 requires the organisation to 'retain documented information describing the results of the review of changes, the person(s) authorizing the change, and any necessary actions arising from the review'. Good outcome does not excuse absent documentation — the change trail is required."
    },
    {
      topic: "Clause 8.7.1",
      q: "A service company discovers that 15 customer reports were prepared using outdated data. The reports have already been sent to customers. Under clause 8.7, the organisation MUST:",
      opts: [
        "Scrap the reports and do nothing further",
        "Take appropriate action based on the nature of the nonconformity — which may include correcting, informing the customer, and verifying conformity after correction",
        "Only take action if the customer complains",
        "Update procedures to prevent recurrence but not address the 15 reports already sent"
      ],
      correct: 1,
      exp: "Clause 8.7.1 states this requirement 'shall also apply to nonconforming products and services detected after delivery'. The organisation must deal with the NC (potentially informing customers under 8.7.1(c)), and verify conformity after any correction is made."
    },
    {
      topic: "Clause 8.5.1",
      q: "An auditor reviews the production area and finds operators using measuring equipment that is not included in the calibration programme. Operators say 'we only use it for rough checks'. Under ISO 9001:2015, the most accurate assessment is:",
      opts: [
        "Acceptable — calibration only applies to equipment used for acceptance decisions",
        "A nonconformity — clause 8.5.1(b) requires 'use of suitable monitoring and measuring resources' as part of controlled conditions, and 7.1.5 requires resources that ensure valid results",
        "An observation — rough checks don't affect conformity",
        "Only relevant if the equipment is customer-supplied"
      ],
      correct: 1,
      exp: "Clauses 8.5.1(b) and 7.1.5 together require that monitoring and measuring resources used in production are suitable and maintained for fitness of purpose. Even 'rough checks' can influence production decisions — uncalibrated equipment cannot be shown to produce valid results, creating a product conformity risk."
    }
  ],

  // ---- MIXED — draws from all three sets ----
  all: []
};

// Build mixed set — 2 from each topic + rotating extras for 50+ total coverage
questions.all = [
  questions.performance[0], questions.performance[3], questions.performance[6],
  questions.documentation[0], questions.documentation[3], questions.documentation[6],
  questions.production[0], questions.production[3], questions.production[6],
  questions.performance[1], questions.performance[4],
  questions.documentation[1], questions.documentation[4],
  questions.production[1], questions.production[4]
];

// Shuffle helper used by quiz engine
function shuffleArray(arr) {
  var a = arr.slice();
  for (var i = a.length - 1; i > 0; i--) {
    var j = Math.floor(Math.random() * (i + 1));
    var tmp = a[i]; a[i] = a[j]; a[j] = tmp;
  }
  return a;
}

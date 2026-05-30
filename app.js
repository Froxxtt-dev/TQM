// ============================================================
// TQM TUTOR — APP LOGIC
// Fully offline — no API key required
// ============================================================

// ===== STATE =====
var auditAnswered = 0;
var quizScore = 0;
var quizAnswered = 0;
var quizStreak = 0;
var currentQuestions = [];
var currentQIndex = 0;
var chatHistory = [];

// ===== PANEL NAVIGATION =====
function showPanel(id) {
  document.querySelectorAll('.panel').forEach(function(p) { p.classList.remove('active'); });
  document.querySelectorAll('.nav-btn').forEach(function(b) { b.classList.remove('active'); });
  document.getElementById('panel-' + id).classList.add('active');
  document.querySelectorAll('[data-panel="' + id + '"]').forEach(function(b) { b.classList.add('active'); });

  if (id === 'audit') renderAudit();
  if (id === 'clauses') renderClauses();
  if (id === 'mnemonics') renderMnemonics();
  if (id === 'quiz') resetQuizView();
}

// ===== AUDIT =====
function renderAudit() {
  var list = document.getElementById('audit-list');
  if (list.children.length > 0) return;
  auditObs.forEach(function(obs, i) {
    var div = document.createElement('div');
    div.className = 'obs-card';
    div.id = 'obs-' + i;
    div.innerHTML =
      '<div class="obs-num">Observation ' + (i + 1) + ' of ' + auditObs.length + '</div>' +
      '<div class="obs-text">' + obs.text + '</div>' +
      '<div class="answer-row">' +
        '<button class="ans-btn" onclick="classifyObs(' + i + ',\'major\')"><span class="badge badge-major">Major NC</span></button>' +
        '<button class="ans-btn" onclick="classifyObs(' + i + ',\'minor\')"><span class="badge badge-minor">Minor NC</span></button>' +
        '<button class="ans-btn" onclick="classifyObs(' + i + ',\'obs\')"><span class="badge badge-obs">Observation</span></button>' +
      '</div>' +
      '<div class="feedback" id="fb-' + i + '"></div>';
    list.appendChild(div);
  });
}

function classifyObs(i, choice) {
  var obs = auditObs[i];
  var fb = document.getElementById('fb-' + i);
  var card = document.getElementById('obs-' + i);

  if (fb.style.display === 'block' || fb.className.indexOf('correct') > -1 || fb.className.indexOf('wrong') > -1) return;

  var buttons = card.querySelectorAll('.ans-btn');
  buttons.forEach(function(b) { b.disabled = true; b.style.opacity = '0.55'; });

  var correct = obs.answer;
  var choiceLabel = choice === 'major' ? 'Major NC' : choice === 'minor' ? 'Minor NC' : 'Observation';
  var correctLabel = correct === 'major' ? 'Major NC' : correct === 'minor' ? 'Minor NC' : 'Observation';

  auditAnswered++;
  document.getElementById('audit-done').textContent = auditAnswered;
  var pct = Math.round((auditAnswered / auditObs.length) * 100);
  document.getElementById('audit-bar').style.width = pct + '%';
  document.getElementById('stat-audit').textContent = auditAnswered + '/' + auditObs.length;

  if (choice === correct) {
    fb.className = 'feedback correct';
    fb.innerHTML = '<strong>✓ Correct — ' + correctLabel + '</strong><br>' + obs.explanation + '<br><br><strong>Clause violated: ' + obs.clause + '</strong>';
    card.style.borderLeftColor = '#22c55e';
    quizStreak++;
    document.getElementById('stat-streak').textContent = quizStreak;
  } else {
    fb.className = 'feedback wrong';
    fb.innerHTML = '<strong>✗ You selected: ' + choiceLabel + ' — Correct answer: ' + correctLabel + '</strong><br>' + obs.explanation + '<br><br><strong>Clause violated: ' + obs.clause + '</strong>';
    card.style.borderLeftColor = '#f87171';
    quizStreak = 0;
    document.getElementById('stat-streak').textContent = quizStreak;
  }
}

function resetAudit() {
  auditAnswered = 0;
  document.getElementById('audit-list').innerHTML = '';
  document.getElementById('audit-done').textContent = '0';
  document.getElementById('audit-bar').style.width = '0%';
  document.getElementById('stat-audit').textContent = '0/' + auditObs.length;
  renderAudit();
}

// ===== CLAUSES =====
function renderClauses() {
  var grid = document.getElementById('clause-grid');
  if (grid.children.length > 0) return;
  clauseData.forEach(function(c) {
    var div = document.createElement('div');
    div.className = 'clause-item';
    div.innerHTML =
      '<div class="clause-num">' + c.num + '</div>' +
      '<div class="clause-name">' + c.name + '</div>' +
      '<div class="clause-desc">' + c.desc + '</div>';
    grid.appendChild(div);
  });
}

// ===== MNEMONICS =====
function renderMnemonics() {
  var list = document.getElementById('mnemonic-list');
  if (list.children.length > 0) return;
  mnemonics.forEach(function(m) {
    var div = document.createElement('div');
    div.className = 'mnemonic-card';
    div.innerHTML =
      '<div class="mnemonic-title">' + m.title + '</div>' +
      '<div class="mnemonic-text">' + m.text + '</div>';
    list.appendChild(div);
  });
}

// ===== QUIZ =====
function startQuiz(topic) {
  showPanel('quiz');

  var pool = questions[topic] ? questions[topic].slice() : questions.all.slice();
  currentQuestions = shuffleArray(pool);
  currentQIndex = 0;
  quizScore = 0;
  quizAnswered = 0;

  document.getElementById('quiz-topic-select').classList.add('hidden');
  document.getElementById('quiz-active').classList.remove('hidden');
  document.getElementById('quiz-result').classList.add('hidden');
  document.getElementById('q-total').textContent = currentQuestions.length;
  document.getElementById('q-next').classList.add('hidden');
  showQuestion();
}

function showQuestion() {
  var q = currentQuestions[currentQIndex];
  document.getElementById('q-num').textContent = currentQIndex + 1;
  document.getElementById('q-score').textContent = quizScore;
  document.getElementById('q-answered').textContent = quizAnswered;
  var pct = Math.round((currentQIndex / currentQuestions.length) * 100);
  document.getElementById('q-bar').style.width = pct + '%';

  var optsHtml = q.opts.map(function(o, i) {
    return '<button class="q-opt" onclick="answerQ(' + i + ')">' + o + '</button>';
  }).join('');

  document.getElementById('q-container').innerHTML =
    '<div class="q-box">' +
      '<div class="q-meta">' + (q.topic || 'ISO 9001:2015') + '</div>' +
      '<div class="q-text">' + q.q + '</div>' +
      '<div class="q-options">' + optsHtml + '</div>' +
    '</div>';
}

function answerQ(idx) {
  var q = currentQuestions[currentQIndex];
  var opts = document.querySelectorAll('.q-opt');
  opts.forEach(function(o) { o.disabled = true; });

  var isCorrect = idx === q.correct;
  opts[idx].classList.add(isCorrect ? 'correct' : 'wrong');
  if (!isCorrect) opts[q.correct].classList.add('correct');

  if (isCorrect) { quizScore++; quizStreak++; }
  else { quizStreak = 0; }
  quizAnswered++;

  // Add explanation
  var box = document.querySelector('.q-box');
  var expDiv = document.createElement('div');
  expDiv.className = 'q-explanation';
  expDiv.innerHTML = (isCorrect ? '<strong>✓ Correct!</strong> ' : '<strong>✗ Incorrect.</strong> ') + q.exp;
  box.appendChild(expDiv);

  // Update stats
  var overall = quizAnswered > 0 ? Math.round((quizScore / quizAnswered) * 100) : 0;
  document.getElementById('q-score').textContent = quizScore;
  document.getElementById('q-answered').textContent = quizAnswered;
  document.getElementById('stat-score').textContent = overall + '%';
  document.getElementById('stat-streak').textContent = quizStreak;

  if (currentQIndex < currentQuestions.length - 1) {
    document.getElementById('q-next').classList.remove('hidden');
  } else {
    setTimeout(endQuiz, 1400);
  }
}

function nextQuestion() {
  currentQIndex++;
  document.getElementById('q-next').classList.add('hidden');
  showQuestion();
}

function endQuiz() {
  document.getElementById('quiz-active').classList.add('hidden');
  document.getElementById('quiz-result').classList.remove('hidden');
  var pct = quizAnswered > 0 ? Math.round((quizScore / quizAnswered) * 100) : 0;
  document.getElementById('result-bar').style.width = pct + '%';
  var emoji = pct >= 80 ? '🎉' : pct >= 60 ? '💪' : '📚';
  var title = pct >= 80 ? 'Excellent work!' : pct >= 60 ? 'Good effort — keep going!' : 'Keep studying — you\'ll get there!';
  var feedback = pct >= 80
    ? 'You\'re exam-ready on this topic. Try the Mixed quiz for a full challenge.'
    : pct >= 60
    ? 'Review the Memory Aids and re-attempt this topic. Focus on clause numbers.'
    : 'Go through the Clause Guide and Mnemonics, then try again.';
  document.getElementById('result-emoji').textContent = emoji;
  document.getElementById('result-title').textContent = title;
  document.getElementById('result-sub').textContent = 'Score: ' + quizScore + '/' + quizAnswered + ' (' + pct + '%) — ' + feedback;
}

function resetQuizView() {
  document.getElementById('quiz-topic-select').classList.remove('hidden');
  document.getElementById('quiz-active').classList.add('hidden');
  document.getElementById('quiz-result').classList.add('hidden');
}

// ===== OFFLINE AI TUTOR =====
// Keyword-based intelligent response engine — no API required

var tutorKnowledge = [
  {
    keys: ['major', 'minor', 'difference', 'classify', 'classification', 'nc', 'nonconformity', 'non-conformity'],
    response: "**Major vs Minor NC — The Core Distinction:**\n\n**Major NC** = The requirement is completely absent, fails systematically across the organisation, or could directly threaten product/service conformity or the integrity of the QMS. Ask: 'If I left this unaddressed, could a customer receive a nonconforming product?'\n\n**Minor NC** = The requirement exists and the system is fundamentally in place, but one isolated instance failed. It's a slip, not a collapse.\n\n**Observation** = Not yet a failure, but a potential risk or area for improvement worth flagging.\n\n**The systemic test:** One isolated failure = minor. Same failure across multiple instances, or complete absence of a process = major.\n\nExam tip: Always state the specific clause number and sub-clause when classifying in Section A."
  },
  {
    keys: ['9.2', 'internal audit', 'audit programme', 'audit schedule', 'auditor'],
    response: "**Clause 9.2 — Internal Audit Key Requirements:**\n\n**9.2.1** — Audits must determine whether the QMS: (a) conforms to the organisation's own requirements AND the standard's requirements, and (b) is **effectively implemented and maintained**.\n\n**9.2.2 — The programme SHALL:**\n• Consider: importance of processes, **changes affecting the org**, and **previous audit results**\n• Define audit criteria and scope for each audit\n• Select auditors to ensure **objectivity and impartiality** (cannot audit own work)\n• Report results to relevant management\n• Take correction and corrective action **without undue delay**\n• Retain documented information as evidence\n\n**Common exam scenario:** Stale audit schedule not updated after major changes = Major NC against 9.2.2(a). Self-auditing = Major NC against 9.2.2(c)."
  },
  {
    keys: ['9.3', 'management review', 'review input', 'review output'],
    response: "**Clause 9.3 — Management Review:**\n\n**Inputs (9.3.2) — use CAPONE:**\n• **C**ustomer satisfaction and feedback\n• **A**udit results\n• **P**revious review action status\n• **O**bjectives — extent met\n• **N**onconformities and corrective actions\n• **E**xternal/internal issues (context changes)\n+ Also: monitoring/measurement results, external provider performance, resource adequacy, risk/opportunity action effectiveness\n\n**Outputs (9.3.3) — must include:**\n1. Opportunities for improvement\n2. Any need for changes to the QMS\n3. Resource needs\n\n**Exam trap:** Missing ANY of the required inputs = NC. Outputs without named owners and dates = typically a minor NC."
  },
  {
    keys: ['7.5', 'documented information', 'document control', 'records', 'maintain', 'retain'],
    response: "**Clause 7.5 — Documented Information (MARC):**\n\n**Maintain** = active documents you keep current — procedures, work instructions, policies (living documents)\n**Retain** = historical records kept as evidence — certificates, test results, audit records (what happened)\n\n**Creating and updating (7.5.2):**\n• Appropriate identification — title, date, author, reference number\n• Format and media\n• Review and approval for suitability and adequacy\n\n**Control (7.5.3) — must address:**\n• Distribution, access, retrieval and use\n• Storage and preservation (including legibility)\n• Version control (control of changes)\n• Retention and disposition\n• Protection from confidentiality loss, improper use, or integrity loss\n\n**Key exam fact:** ISO 9001:2015 does NOT require a quality manual. The term 'documented information' replaced manual/procedures/records."
  },
  {
    keys: ['8.5', 'production', 'service provision', 'controlled conditions'],
    response: "**Clause 8.5 — Production & Service Provision (DAVID):**\n\n**Controlled conditions (8.5.1) must include:**\n• **D**ocumented information defining product characteristics and results to achieve\n• **A**ppropriate monitoring and measuring resources\n• **V**alidation of processes where output cannot be verified afterwards (special processes)\n• **I**nfrastructure and suitable environment\n• **D**esignated competent persons\n+ Prevention of human error; implementation of release/delivery/post-delivery activities\n\n**8.5.2 — Traceability:** Required when it's a requirement (contractual, regulatory, or organisational). Must retain documented information to enable traceability.\n\n**8.5.4 — Preservation:** Maintain conformity during production — identification, handling, packaging, storage, protection.\n\n**8.5.5 — Post-delivery:** Consider statutory requirements, potential consequences, product lifetime, customer requirements, and customer feedback."
  },
  {
    keys: ['8.6', 'release', 'product release', 'service release'],
    response: "**Clause 8.6 — Release of Products and Services:**\n\nThe organisation must implement planned arrangements at appropriate stages to **verify requirements have been met**.\n\n**Release SHALL NOT proceed** until planned arrangements are satisfactorily completed — UNLESS approved by a relevant authority (and where applicable, by the customer).\n\n**Records must include:**\n• Evidence of conformity with acceptance criteria\n• Traceability to the person(s) authorising the release\n\n**Common exam scenarios:**\n• Release without QC sign-off = Major NC\n• Release authorised by a person with no quality authority = Major NC\n• Release before all checks completed (even under time pressure) = Major NC unless properly authorised concession"
  },
  {
    keys: ['8.7', 'nonconforming', 'non-conforming', 'nc product', 'defect', 'scrap', 'rework', 'concession'],
    response: "**Clause 8.7 — Control of Nonconforming Outputs:**\n\n**8.7.1 — Ways to deal with NCs:**\na) Correction (rework, repair)\nb) Segregation, containment, return, or suspension\nc) Informing the customer\nd) Obtaining authorisation for acceptance under concession\n\n**Important:** This applies AFTER delivery too — detected NCs post-delivery must also be addressed.\n\n**8.7.2 — Records MUST describe:**\n• The nature of the nonconformity\n• Actions taken\n• Any concessions obtained\n• The authority deciding the action\n\n**Exam trap:** Finding nonconforming products in a yellow-tagged area is good. Finding them with NO records of what was decided or who authorised the disposition = Major NC against 8.7.2."
  },
  {
    keys: ['10.2', 'corrective action', 'root cause', 'ncr', 'recap'],
    response: "**Clause 10.2 — Corrective Action (RECAP):**\n\n**R**eact — control and correct the nonconformity immediately\n**E**valuate — determine root cause(s); review and analyse the NC; check if similar NCs exist elsewhere\n**C**heck — implement the corrective action needed\n**A**ct — review the effectiveness of the corrective action taken\n**P**roof — retain documented information as evidence of the NC nature, actions taken, and CA results\n\n+ Update risks and opportunities if necessary\n+ Make changes to the QMS if necessary\n\n**Corrective actions must be proportionate to the effects of the nonconformities encountered.**\n\n**Exam tip:** If an organisation reacts and corrects but never evaluates root cause or checks effectiveness = NC against 10.2.1(b) and (d)."
  },
  {
    keys: ['pdca', 'plan do check act', 'process approach', 'risk based'],
    response: "**PDCA Cycle mapped to ISO 9001:2015:**\n\n• **PLAN** → Clause 4 (Context) + Clause 6 (Planning)\n  Set objectives, determine risks/opportunities, plan QMS\n\n• **DO** → Clause 7 (Support) + Clause 8 (Operation)\n  Provide resources, implement processes, produce products/services\n\n• **CHECK** → Clause 9 (Performance evaluation)\n  Monitor, measure, audit, management review\n\n• **ACT** → Clause 10 (Improvement)\n  Correct NCs, take corrective action, continually improve\n\n• **Clause 5 (Leadership)** sits at the centre — drives all four stages\n\n**Risk-based thinking** (0.3.3) is embedded throughout — not a separate clause but woven into planning (6.1), processes (4.4), and operation (8.1)."
  },
  {
    keys: ['6.1', 'risk', 'opportunity', 'risk based thinking'],
    response: "**Clause 6.1 — Actions to Address Risks and Opportunities:**\n\nWhen planning the QMS, the organisation shall determine risks and opportunities that need addressing to:\n(a) Give assurance the QMS can achieve intended results\n(b) Enhance desirable effects\n(c) Prevent or reduce undesired effects\n(d) Achieve improvement\n\n**Key exam points:**\n• No requirement for a formal risk register or risk management methodology\n• Actions taken must be proportionate to potential impact on product conformity\n• Options for addressing risk: avoid, take risk to pursue opportunity, eliminate source, change likelihood/consequences, share the risk, or retain by informed decision\n• Risk register must be REVIEWED and UPDATED when the organisation's context changes — a static risk register after major changes = Major NC"
  },
  {
    keys: ['5.2', 'quality policy', 'policy'],
    response: "**Clause 5.2 — Quality Policy:**\n\n**Establishing (5.2.1)** — Top management shall establish a quality policy that:\n(a) Is appropriate to the organisation's purpose and context, supports strategic direction\n(b) Provides a framework for setting quality objectives\n(c) Includes commitment to satisfy applicable requirements\n(d) Includes commitment to continual improvement of the QMS\n\n**Communicating (5.2.2)** — The quality policy SHALL:\n(a) Be available and maintained as **documented information**\n(b) Be **communicated, understood and applied** within the organisation\n(c) Be **available to relevant interested parties** as appropriate\n\n**Exam trap:** 'We have a policy but staff don't know it' = NC against 5.2.2(b). Complete absence of a written policy = Major NC against both 5.2.1 and 5.2.2."
  },
  {
    keys: ['section b', 'exam answer', 'how to answer', 'answer structure', 'question technique'],
    response: "**Section B Exam Answer Structure:**\n\nFor any Section B question (Performance Evaluation / Documentation / Production & Service Provision), use this framework:\n\n**1. IDENTIFY the clause** — Be specific: 'Clause 9.2.2(c) of ISO 9001:2015 requires...'\n\n**2. STATE the requirement** — Paraphrase the 'shall' statement from the standard\n\n**3. APPLY to the scenario** — What should the organisation actually do?\n\n**4. EVIDENCE** — What documented information does the standard require to be maintained or retained?\n\n**5. CONSEQUENCES** — What is the risk/impact if the requirement is not met?\n\n**Mark-scoring tip:** Examiners award marks for each element. Even if you're unsure of the exact clause number, correctly describing the requirement will earn marks. Never skip the clause reference if you know it."
  },
  {
    keys: ['7.2', 'competence', 'training', 'qualification'],
    response: "**Clause 7.2 — Competence:**\n\nThe organisation SHALL:\n(a) Determine the necessary competence of persons affecting QMS performance\n(b) Ensure persons are competent based on appropriate **education, training, or experience**\n(c) Take actions to acquire competence where needed, and evaluate effectiveness of actions\n(d) Retain documented information as **evidence of competence**\n\n**Examples of actions:** training, mentoring, reassignment, hiring competent persons\n\n**Exam distinction:**\n• The training matrix = **maintained** documented information\n• Individual certificates, attendance records = **retained** documented information (evidence)\n• Both are required — the plan AND the proof\n\n**Common NC scenario:** New employee operates equipment before competence assessed = Minor NC (isolated). No competence records for any staff = Major NC."
  },
  {
    keys: ['4.1', '4.2', 'context', 'interested parties', 'stakeholder'],
    response: "**Clause 4.1 & 4.2 — Context of the Organisation:**\n\n**4.1** — Determine and monitor external AND internal issues relevant to:\n• The organisation's purpose\n• Strategic direction\n• Ability to achieve QMS intended results\n\nExamples: External = market conditions, regulation, competition, economic environment. Internal = culture, values, knowledge, organisational performance.\n\n**4.2** — Determine:\n(a) Interested parties relevant to the QMS\n(b) Their requirements relevant to the QMS\n\nThen monitor and review this information.\n\n**Critical exam point:** 4.1 and 4.2 are the INPUTS to planning (Clause 6). If context is never reviewed = major NC. Interested party requirements feed directly into QMS scope (4.3) and risk planning (6.1)."
  },
  {
    keys: ['8.4', 'external provider', 'supplier', 'outsource', 'purchasing'],
    response: "**Clause 8.4 — Control of External Providers:**\n\n**When does it apply?** When:\n(a) Products/services from external providers are incorporated into your own\n(b) External providers deliver directly to your customers on your behalf\n(c) A process is outsourced to an external provider\n\n**8.4.1** — Must determine and apply criteria for: **evaluation, selection, performance monitoring, and re-evaluation** based on ability to meet requirements. Retain records.\n\n**8.4.2** — Type and extent of control depends on risk. Must ensure external processes remain within QMS control.\n\n**8.4.3** — Communicate requirements for: processes/products/services, approval, competence of persons, interactions, monitoring/controls, verification activities.\n\n**Exam scenario:** No supplier evaluation for a critical process = Major NC against 8.4.1."
  }
];

var fallbackResponses = [
  "That's a great question for exam preparation. To give you the most useful answer, let me direct you to the key principle: ISO 9001:2015 uses risk-based thinking throughout. When in doubt about whether a finding is a nonconformity, ask: 'Does this prevent the organisation from reliably delivering conforming products or services?' Try asking me about a specific clause number like '9.2', '7.5', or '8.5' for detailed guidance.",
  "Good question. The short answer is: check whether the 'shall' statement of the relevant clause is being met. ISO 9001:2015 distinguishes between 'shall' (a requirement), 'should' (a recommendation), 'may' (permission), and 'can' (possibility). Only 'shall' statements create nonconformities. Try asking me about specific topics like 'corrective action', 'internal audit', or 'documented information'.",
  "For your exam, remember that ISO 9001:2015 does not prescribe HOW requirements are met — only WHAT must be achieved. The organisation has flexibility in implementation. This is why context matters so much. Try asking me about 'major vs minor NC', 'PDCA cycle', or a specific clause for a detailed breakdown.",
  "That's worth unpacking carefully. The core framework of ISO 9001:2015 is PDCA: Plan (clauses 4-6), Do (clauses 7-8), Check (clause 9), Act (clause 10), with Leadership (clause 5) at the centre. Most exam questions test whether you can identify which part of this framework is failing. Try asking about a specific clause or scenario."
];

var fallbackIndex = 0;

function getBotResponse(userMsg) {
  var msg = userMsg.toLowerCase();
  var bestMatch = null;
  var bestScore = 0;

  tutorKnowledge.forEach(function(entry) {
    var score = 0;
    entry.keys.forEach(function(k) {
      if (msg.indexOf(k) > -1) score++;
    });
    if (score > bestScore) { bestScore = score; bestMatch = entry; }
  });

  if (bestMatch && bestScore > 0) {
    return formatBotResponse(bestMatch.response);
  }

  // Clause number detection fallback
  var clauseMatch = msg.match(/clause\s*([\d.]+)|(\d+\.\d+)/);
  if (clauseMatch) {
    var num = (clauseMatch[1] || clauseMatch[2]).replace(/^0+/, '');
    var found = clauseData.filter(function(c) { return c.num === num || c.num.indexOf(num) === 0; });
    if (found.length > 0) {
      var c = found[0];
      return formatBotResponse('**Clause ' + c.num + ' — ' + c.name + ':**\n\n' + c.desc + '\n\nFor a deeper explanation of how this applies in exam scenarios, try asking me: "Explain clause ' + c.num + ' with an audit example" or look it up in the Clause Guide tab.');
    }
  }

  var resp = fallbackResponses[fallbackIndex % fallbackResponses.length];
  fallbackIndex++;
  return formatBotResponse(resp);
}

function formatBotResponse(text) {
  return text
    .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
    .replace(/\n/g, '<br>');
}

function sendChat() {
  var input = document.getElementById('chat-input');
  var msg = input.value.trim();
  if (!msg) return;
  input.value = '';

  appendMsg(msg, 'user');

  var typingDiv = appendMsg('<em>Thinking...</em>', 'ai');

  setTimeout(function() {
    var response = getBotResponse(msg);
    typingDiv.innerHTML = response;
    document.getElementById('chat-messages').scrollTop = 9999;
  }, 400);
}

function quickChat(msg) {
  document.getElementById('chat-input').value = msg;
  sendChat();
}

function appendMsg(html, role) {
  var messages = document.getElementById('chat-messages');
  var div = document.createElement('div');
  div.className = 'msg msg-' + role;
  div.innerHTML = html;
  messages.appendChild(div);
  messages.scrollTop = 9999;
  return div;
}

// ===== INIT =====
document.addEventListener('DOMContentLoaded', function() {
  renderAudit();
});

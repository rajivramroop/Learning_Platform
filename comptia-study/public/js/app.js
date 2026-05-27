// ═══════════════════════════════════════════════════════════════
//  CompTIA Study Hub — Application Logic
// ═══════════════════════════════════════════════════════════════

// ─── STATE ───
let currentExam = "net"; // "net" or "sec"
let quizState = null;
let fcState = { cards: [], index: 0, type: null };

// ─── INIT ───
document.addEventListener("DOMContentLoaded", () => {
  renderDomainCards("net", NET_DOMAINS, "net-domains");
  renderDomainCards("sec", SEC_DOMAINS, "sec-domains");
  setupNav();
});

// ═══════════════ NAVIGATION ═══════════════
function setupNav() {
  const nav = document.getElementById("topnav");
  const links = document.querySelectorAll(".nav-links a");
  let lastScroll = 0;

  window.addEventListener("scroll", () => {
    const y = window.scrollY;
    nav.classList.toggle("hidden", y > lastScroll && y > 120);
    lastScroll = y;

    // Highlight active section
    const sections = ["learn", "test", "flashcards"];
    for (const id of sections) {
      const el = document.getElementById(id);
      if (!el) continue;
      const rect = el.getBoundingClientRect();
      if (rect.top < 300 && rect.bottom > 100) {
        links.forEach(l => l.classList.remove("active"));
        const match = document.querySelector(`.nav-links a[href="#${id}"]`);
        if (match) match.classList.add("active");
      }
    }
  });

  // Smooth scroll
  links.forEach(link => {
    link.addEventListener("click", e => {
      e.preventDefault();
      const target = document.querySelector(link.getAttribute("href"));
      if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  });

  // Hero buttons smooth scroll
  document.querySelectorAll('.hero-btns a, .btn-outline').forEach(btn => {
    btn.addEventListener("click", e => {
      const href = btn.getAttribute("href");
      if (href && href.startsWith("#")) {
        e.preventDefault();
        document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
      }
    });
  });
}

// ═══════════════ LEARN SECTION ═══════════════

function switchExam(type) {
  currentExam = type;
  // Update learn tabs
  document.querySelectorAll("#learn .tab-btn").forEach(b => {
    b.classList.remove("active-net", "active-sec");
  });
  const btns = document.querySelectorAll("#learn .tab-btn");
  if (type === "net") btns[0]?.classList.add("active-net");
  else btns[1]?.classList.add("active-sec");

  document.getElementById("learn-net").classList.toggle("active", type === "net");
  document.getElementById("learn-sec").classList.toggle("active", type === "sec");
}

function renderDomainCards(type, domains, containerId) {
  const container = document.getElementById(containerId);
  if (!container) return;
  container.innerHTML = domains.map((d, i) => `
    <div class="domain-card" style="--card-accent:${d.accent}" onclick="openTopic('${type}', ${i})">
      <div class="domain-num">${d.num}</div>
      <h3>${d.title}</h3>
      <p>${d.summary}</p>
      <span class="domain-pct" style="color:${d.accent}">${d.pct}%</span>
      <span class="domain-pct-label">of exam</span>
    </div>
  `).join("");
}

function openTopic(type, index) {
  const domains = type === "net" ? NET_DOMAINS : SEC_DOMAINS;
  const d = domains[index];
  const panelId = `${type}-topic-panel`;
  const panel = document.getElementById(panelId);
  if (!panel) return;

  panel.innerHTML = `
    <div class="topic-panel-header">
      <h3 style="color:${d.accent}">${d.num} — ${d.title}</h3>
      <button class="topic-panel-close" onclick="closeTopic('${type}')">&times;</button>
    </div>
    <div class="topic-content">${d.content}</div>
  `;
  panel.classList.add("open");
  setTimeout(() => panel.scrollIntoView({ behavior: "smooth", block: "start" }), 50);
}

function closeTopic(type) {
  const panel = document.getElementById(`${type}-topic-panel`);
  if (panel) panel.classList.remove("open");
}

// ═══════════════ QUIZ SECTION ═══════════════

function startQuiz(type) {
  // Update tabs
  const tabNet = document.getElementById("quiz-tab-net");
  const tabSec = document.getElementById("quiz-tab-sec");
  tabNet.classList.remove("active-net", "active-sec");
  tabSec.classList.remove("active-net", "active-sec");
  if (type === "net") tabNet.classList.add("active-net");
  else tabSec.classList.add("active-sec");

  const questions = shuffle([...(type === "net" ? NET_QUIZ : SEC_QUIZ)]);
  quizState = {
    type,
    questions,
    current: 0,
    score: 0,
    answered: false
  };
  renderQuestion();
}

function renderQuestion() {
  if (!quizState) return;
  const { questions, current, score, type } = quizState;

  if (current >= questions.length) {
    renderResults();
    return;
  }

  const q = questions[current];
  const accentColor = type === "net" ? "var(--accent-net)" : "var(--accent-sec)";
  const pct = ((current / questions.length) * 100).toFixed(0);

  const area = document.getElementById("quiz-area");
  area.innerHTML = `
    <div class="quiz-header">
      <div class="quiz-progress">
        <div class="quiz-progress-bar">
          <div class="quiz-progress-fill" style="width:${pct}%;background:${accentColor}"></div>
        </div>
        <span class="quiz-progress-text">${current + 1} / ${questions.length}</span>
      </div>
      <div class="quiz-score">Score: ${score} / ${current}</div>
    </div>
    <div class="question-card">
      <div class="q-domain">${q.domain}</div>
      <div class="q-text">${q.q}</div>
      <div id="answer-options">
        ${q.options.map((opt, i) => `
          <button class="answer-option" onclick="selectAnswer(${i})" id="opt-${i}">${opt}</button>
        `).join("")}
      </div>
      <div id="explanation-box"></div>
    </div>
    <div class="quiz-nav">
      <span></span>
      <button class="btn btn-outline" id="next-btn" style="display:none;" onclick="nextQuestion()">Next Question →</button>
    </div>
  `;

  quizState.answered = false;
}

function selectAnswer(idx) {
  if (!quizState || quizState.answered) return;
  quizState.answered = true;

  const q = quizState.questions[quizState.current];
  const isCorrect = idx === q.correct;
  if (isCorrect) quizState.score++;

  // Style options
  for (let i = 0; i < q.options.length; i++) {
    const btn = document.getElementById(`opt-${i}`);
    btn.classList.add("disabled");
    if (i === q.correct) btn.classList.add("correct", "show-correct");
    if (i === idx && !isCorrect) btn.classList.add("incorrect");
  }

  // Show explanation
  document.getElementById("explanation-box").innerHTML = `
    <div class="explanation">
      <strong>${isCorrect ? "✓ Correct!" : "✗ Incorrect."}</strong> ${q.explanation}
    </div>
  `;

  document.getElementById("next-btn").style.display = "inline-flex";
}

function nextQuestion() {
  if (!quizState) return;
  quizState.current++;
  renderQuestion();
}

function renderResults() {
  const { score, questions, type } = quizState;
  const pct = Math.round((score / questions.length) * 100);
  const passing = type === "net" ? 80 : 83; // roughly mapped from 720/900 and 750/900
  const passed = pct >= passing;
  const accentColor = type === "net" ? "var(--accent-net)" : "var(--accent-sec)";

  document.getElementById("quiz-area").innerHTML = `
    <div class="results-card">
      <div class="q-domain" style="font-size:0.85rem;">PRACTICE EXAM RESULTS</div>
      <div class="score-big ${passed ? 'pass' : 'fail'}">${pct}%</div>
      <p>${passed ? "🎉 You passed!" : "Keep studying — you'll get there!"}</p>
      <p class="pass-line">Passing threshold: ~${passing}% &nbsp;|&nbsp; Your score: ${score}/${questions.length}</p>
      <div class="results-breakdown">
        <div class="breakdown-item">
          <div class="bd-label">Correct</div>
          <div class="bd-val" style="color:var(--accent-green)">${score}</div>
        </div>
        <div class="breakdown-item">
          <div class="bd-label">Incorrect</div>
          <div class="bd-val" style="color:var(--accent-red)">${questions.length - score}</div>
        </div>
        <div class="breakdown-item">
          <div class="bd-label">Total Questions</div>
          <div class="bd-val">${questions.length}</div>
        </div>
      </div>
      <div style="margin-top:2rem;">
        <button class="btn ${type === 'net' ? 'btn-net' : 'btn-sec'}" onclick="startQuiz('${type}')">Retake Exam</button>
        <button class="btn btn-outline" onclick="startQuiz('${type === 'net' ? 'sec' : 'net'}')">Try ${type === 'net' ? 'Security+' : 'Network+'}</button>
      </div>
    </div>
  `;
}

// ═══════════════ FLASHCARDS ═══════════════

function loadFlashcards(type) {
  const tabNet = document.getElementById("fc-tab-net");
  const tabSec = document.getElementById("fc-tab-sec");
  tabNet.classList.remove("active-net", "active-sec");
  tabSec.classList.remove("active-net", "active-sec");
  if (type === "net") tabNet.classList.add("active-net");
  else tabSec.classList.add("active-sec");

  fcState.cards = shuffle([...(type === "net" ? NET_FLASHCARDS : SEC_FLASHCARDS)]);
  fcState.index = 0;
  fcState.type = type;
  showFlashcard();
}

function showFlashcard() {
  const card = fcState.cards[fcState.index];
  if (!card) return;
  const fc = document.getElementById("flashcard");
  fc.classList.remove("flipped");

  document.getElementById("fc-label").textContent = fcState.type === "net" ? "Network+" : "Security+";
  document.getElementById("fc-term").textContent = card.term;
  document.getElementById("fc-def").textContent = card.def;
  document.getElementById("fc-counter").textContent = `${fcState.index + 1} / ${fcState.cards.length}`;
}

function flipCard() {
  document.getElementById("flashcard").classList.toggle("flipped");
}

function nextCard() {
  if (fcState.cards.length === 0) return;
  fcState.index = (fcState.index + 1) % fcState.cards.length;
  showFlashcard();
}

function prevCard() {
  if (fcState.cards.length === 0) return;
  fcState.index = (fcState.index - 1 + fcState.cards.length) % fcState.cards.length;
  showFlashcard();
}

// ═══════════════ UTILS ═══════════════

function shuffle(arr) {
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

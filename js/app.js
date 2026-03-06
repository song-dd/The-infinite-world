// ========== App State ==========
const state = {
  currentDay: 1,
  todayDay: 1,
  knownWords: {},       // { day: Set of word indices }
  visitedDays: new Set(),
  quizScore: 0,
  quizTotal: 0,
  fcIndex: 0,
  fcFlipped: false,
  fcCorrect: 0,
  fcWrong: 0,
  fcQueue: [],
  quizQuestions: [],
  quizCurrent: 0,
  quizAnswered: false,
};

// ========== LocalStorage ==========
function saveState() {
  const toSave = {
    knownWords: {},
    visitedDays: [...state.visitedDays],
  };
  for (const [day, set] of Object.entries(state.knownWords)) {
    toSave.knownWords[day] = [...set];
  }
  localStorage.setItem('wordApp_state', JSON.stringify(toSave));
}

function loadState() {
  try {
    const raw = localStorage.getItem('wordApp_state');
    if (!raw) return;
    const saved = JSON.parse(raw);
    if (saved.visitedDays) {
      state.visitedDays = new Set(saved.visitedDays.map(Number));
    }
    if (saved.knownWords) {
      for (const [day, arr] of Object.entries(saved.knownWords)) {
        state.knownWords[day] = new Set(arr);
      }
    }
  } catch (e) {
    console.error('State load error:', e);
  }
}

// ========== Init ==========
function init() {
  loadState();
  state.todayDay = getTodayDayNumber();
  state.currentDay = state.todayDay;
  state.visitedDays.add(state.currentDay);
  saveState();

  renderDaySelector();
  renderHeatmap();
  renderProgressList();
  renderOverviewStats();
  switchDay(state.currentDay);
  renderParticles();
  updateDateBadge();
}

function updateDateBadge() {
  const el = document.getElementById('dateBadge');
  if (!el) return;
  const today = new Date();
  const options = { year: 'numeric', month: 'long', day: 'numeric', weekday: 'short' };
  el.textContent = today.toLocaleDateString('ko-KR', options);
}

// ========== Particles ==========
function renderParticles() {
  const container = document.getElementById('bgParticles');
  const colors = ['#6C63FF', '#43D9AD', '#FF6584', '#FFD166'];
  for (let i = 0; i < 12; i++) {
    const p = document.createElement('div');
    p.className = 'particle';
    const size = Math.random() * 80 + 30;
    const color = colors[Math.floor(Math.random() * colors.length)];
    p.style.cssText = `
      width: ${size}px; height: ${size}px;
      background: ${color};
      left: ${Math.random() * 100}%;
      animation-duration: ${Math.random() * 20 + 15}s;
      animation-delay: ${Math.random() * 10}s;
    `;
    container.appendChild(p);
  }
}

// ========== Day Management ==========
function switchDay(day) {
  state.currentDay = day;
  state.visitedDays.add(day);
  saveState();

  // Update UI
  document.getElementById('dayBadge').textContent = `Day ${day}`;
  document.querySelectorAll('.day-btn').forEach(btn => {
    btn.classList.toggle('active', parseInt(btn.dataset.day) === day);
  });

  // Reset modes
  state.fcIndex = 0;
  state.fcFlipped = false;
  state.fcCorrect = 0;
  state.fcWrong = 0;
  state.quizScore = 0;
  state.quizTotal = 0;
  state.quizCurrent = 0;
  state.quizAnswered = false;

  // Re-render active panel
  const activeTab = document.querySelector('.tab-btn.active');
  if (activeTab) {
    const tab = activeTab.dataset.tab;
    if (tab === 'list') renderWordList();
    else if (tab === 'flashcard') initFlashcard();
    else if (tab === 'quiz') initQuiz();
  } else {
    renderWordList();
  }

  renderHeatmap();
  renderProgressList();
  renderOverviewStats();
}

// ========== Tab Navigation ==========
function switchTab(tab) {
  document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
  document.querySelectorAll('.panel').forEach(p => p.classList.remove('active'));

  document.querySelector(`.tab-btn[data-tab="${tab}"]`).classList.add('active');
  document.getElementById(`panel-${tab}`).classList.add('active');

  if (tab === 'list') renderWordList();
  else if (tab === 'flashcard') initFlashcard();
  else if (tab === 'quiz') initQuiz();
  else if (tab === 'progress') {
    renderHeatmap();
    renderProgressList();
    renderOverviewStats();
  }
}

// ========== Word List ==========
function renderWordList() {
  const words = getWordsForDay(state.currentDay);
  const container = document.getElementById('wordListContainer');
  const known = state.knownWords[state.currentDay] || new Set();

  container.innerHTML = words.map((w, i) => `
    <div class="word-card ${known.has(i) ? 'known' : ''}" id="wc-${i}">
      <div class="word-header">
        <span class="word-text">${w.word}</span>
        <span class="word-pron">${w.pronunciation}</span>
      </div>
      <div class="word-meaning">${w.meaning}</div>
      <div class="word-example">"${w.example}"</div>
      <div class="word-example-ko">${w.exampleKo}</div>
      <div class="word-actions">
        <button class="btn-know ${known.has(i) ? 'active' : ''}" onclick="toggleKnown(${i}, event)">
          ${known.has(i) ? '✅ 암기 완료' : '☐ 암기하기'}
        </button>
        <button class="btn-speak" onclick="speakWord('${w.word}', event)">
          🔊 발음 듣기
        </button>
      </div>
    </div>
  `).join('');

  updateWordCount();
}

function updateWordCount() {
  const words = getWordsForDay(state.currentDay);
  const known = state.knownWords[state.currentDay] || new Set();
  document.getElementById('wordCountBadge').textContent = `${known.size} / ${words.length} 암기`;
}

function toggleKnown(idx, e) {
  e.stopPropagation();
  if (!state.knownWords[state.currentDay]) {
    state.knownWords[state.currentDay] = new Set();
  }
  const set = state.knownWords[state.currentDay];
  if (set.has(idx)) set.delete(idx);
  else set.add(idx);
  saveState();
  renderWordList();
  renderProgressList();
  renderOverviewStats();
}

function speakWord(word, e) {
  if (e) e.stopPropagation();
  if ('speechSynthesis' in window) {
    const utter = new SpeechSynthesisUtterance(word);
    utter.lang = 'en-US';
    utter.rate = 0.85;
    speechSynthesis.speak(utter);
  }
}

// ========== Flashcard ==========
function initFlashcard() {
  const words = getWordsForDay(state.currentDay);
  state.fcQueue = words.map((_, i) => i);
  // shuffle
  for (let i = state.fcQueue.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [state.fcQueue[i], state.fcQueue[j]] = [state.fcQueue[j], state.fcQueue[i]];
  }
  state.fcIndex = 0;
  state.fcCorrect = 0;
  state.fcWrong = 0;
  state.fcFlipped = false;

  document.getElementById('fcResult').style.display = 'none';
  document.getElementById('fcMain').style.display = '';
  renderFlashcard();
}

function renderFlashcard() {
  const words = getWordsForDay(state.currentDay);
  const total = state.fcQueue.length;

  if (state.fcIndex >= total) {
    showFCResult();
    return;
  }

  const wordIdx = state.fcQueue[state.fcIndex];
  const w = words[wordIdx];

  // Progress
  const pct = ((state.fcIndex) / total) * 100;
  document.getElementById('fcProgressFill').style.width = pct + '%';
  document.getElementById('fcProgressText').textContent = `${state.fcIndex + 1} / ${total}`;

  // Card faces
  document.getElementById('fcWord').textContent = w.word;
  document.getElementById('fcPron').textContent = w.pronunciation;
  document.getElementById('fcMeaning').textContent = w.meaning;
  document.getElementById('fcExample').textContent = `"${w.example}"`;
  document.getElementById('fcExampleKo').textContent = w.exampleKo;

  // Reset flip
  state.fcFlipped = false;
  document.getElementById('flashcard').classList.remove('flipped');

  // Show/hide buttons
  document.getElementById('fcBtnWrong').style.display = 'none';
  document.getElementById('fcBtnCorrect').style.display = 'none';
  document.getElementById('fcBtnFlip').style.display = '';
}

function flipCard() {
  state.fcFlipped = !state.fcFlipped;
  document.getElementById('flashcard').classList.toggle('flipped', state.fcFlipped);
  if (state.fcFlipped) {
    document.getElementById('fcBtnWrong').style.display = '';
    document.getElementById('fcBtnCorrect').style.display = '';
    document.getElementById('fcBtnFlip').style.display = 'none';
  }
}

function fcAnswer(correct) {
  if (correct) {
    state.fcCorrect++;
    // Mark as known
    const wordIdx = state.fcQueue[state.fcIndex];
    if (!state.knownWords[state.currentDay]) state.knownWords[state.currentDay] = new Set();
    state.knownWords[state.currentDay].add(wordIdx);
    saveState();
  } else {
    state.fcWrong++;
  }
  state.fcIndex++;
  renderFlashcard();
}

function showFCResult() {
  document.getElementById('fcMain').style.display = 'none';
  const result = document.getElementById('fcResult');
  result.style.display = 'block';

  const total = state.fcQueue.length;
  const pct = Math.round((state.fcCorrect / total) * 100);

  let emoji = '😅', title = '더 연습해보세요!', subtitle = '포기하지 말고 계속 도전하세요 💪';
  if (pct >= 90) { emoji = '🎉'; title = '완벽해요!'; subtitle = '오늘의 단어를 완전히 마스터했어요!'; }
  else if (pct >= 70) { emoji = '😊'; title = '잘 했어요!'; subtitle = '조금 더 연습하면 완벽할 거예요!'; }
  else if (pct >= 50) { emoji = '🙂'; title = '반 이상 맞혔어요!'; subtitle = '틀린 단어를 다시 복습해보세요.'; }

  result.innerHTML = `
    <div class="result-emoji">${emoji}</div>
    <div class="result-title">${title}</div>
    <div class="result-subtitle">${subtitle}</div>
    <div class="result-stats">
      <div class="stat-box stat-correct">
        <div class="stat-num">${state.fcCorrect}</div>
        <div class="stat-label">✅ 알아요</div>
      </div>
      <div class="stat-box stat-wrong">
        <div class="stat-num">${state.fcWrong}</div>
        <div class="stat-label">❌ 모르겠어요</div>
      </div>
      <div class="stat-box">
        <div class="stat-num" style="color:var(--primary-light)">${pct}%</div>
        <div class="stat-label">정확도</div>
      </div>
    </div>
    <button class="btn-restart" onclick="initFlashcard()">🔄 다시 하기</button>
  `;
}

// ========== Quiz ==========
function initQuiz() {
  const words = getWordsForDay(state.currentDay);
  const allDayWords = Object.values(WORD_DATA).flat();

  state.quizQuestions = [];
  state.quizCurrent = 0;
  state.quizScore = 0;
  state.quizTotal = 0;
  state.quizAnswered = false;

  // Generate questions (2 types: meaning, word)
  const shuffled = [...words].sort(() => Math.random() - 0.5);
  shuffled.forEach(w => {
    // Type 1: Word → Meaning
    const wrongMeanings = allDayWords
      .filter(x => x.word !== w.word)
      .sort(() => Math.random() - 0.5)
      .slice(0, 3)
      .map(x => x.meaning);
    const options1 = [...wrongMeanings, w.meaning].sort(() => Math.random() - 0.5);
    state.quizQuestions.push({
      type: 'word-to-meaning',
      question: w.word,
      sub: w.pronunciation,
      answer: w.meaning,
      options: options1,
      example: w.example,
      exampleKo: w.exampleKo,
    });

    // Type 2: Meaning → Word
    const wrongWords = allDayWords
      .filter(x => x.word !== w.word)
      .sort(() => Math.random() - 0.5)
      .slice(0, 3)
      .map(x => x.word);
    const options2 = [...wrongWords, w.word].sort(() => Math.random() - 0.5);
    state.quizQuestions.push({
      type: 'meaning-to-word',
      question: w.meaning,
      sub: '알맞은 영단어를 고르세요',
      answer: w.word,
      options: options2,
      example: w.example,
      exampleKo: w.exampleKo,
    });
  });

  // Shuffle questions
  state.quizQuestions.sort(() => Math.random() - 0.5);
  state.quizTotal = state.quizQuestions.length;

  renderQuiz();
}

function renderQuiz() {
  const container = document.getElementById('quizContainer');

  if (state.quizCurrent >= state.quizTotal) {
    showQuizResult();
    return;
  }

  const q = state.quizQuestions[state.quizCurrent];
  const labels = ['A', 'B', 'C', 'D'];
  state.quizAnswered = false;

  const typeLabel = q.type === 'word-to-meaning' ? '🔤 뜻 고르기' : '📝 단어 고르기';

  container.innerHTML = `
    <div class="quiz-header">
      <div class="quiz-score">
        <span class="score-icon">⭐</span>
        <span>${state.quizScore}점</span>
      </div>
      <div class="quiz-progress">${state.quizCurrent + 1} / ${state.quizTotal}</div>
    </div>
    <div style="margin-bottom: 8px;">
      <div class="progress-bar-wrap">
        <div class="progress-bar-fill" style="width:${(state.quizCurrent / state.quizTotal) * 100}%"></div>
      </div>
    </div>
    <div class="quiz-card">
      <span class="quiz-type-badge">${typeLabel}</span>
      <div class="quiz-question">${q.question}</div>
      <div class="quiz-sub">${q.sub}</div>
      <div class="quiz-options">
        ${q.options.map((opt, i) => `
          <button class="option-btn" onclick="selectAnswer(this, '${opt.replace(/'/g, "\\'")}', '${q.answer.replace(/'/g, "\\'")}', ${i})" id="opt-${i}">
            <span class="option-label">${labels[i]}</span>
            <span>${opt}</span>
          </button>
        `).join('')}
      </div>
      <div class="quiz-feedback" id="quizFeedback"></div>
    </div>
    <button class="btn-next-quiz" id="btnNextQuiz" onclick="nextQuiz()">다음 문제 →</button>
  `;
}

function selectAnswer(btn, selected, answer, idx) {
  if (state.quizAnswered) return;
  state.quizAnswered = true;

  const isCorrect = selected === answer;
  const feedback = document.getElementById('quizFeedback');
  const q = state.quizQuestions[state.quizCurrent];

  // Disable all options
  document.querySelectorAll('.option-btn').forEach(b => b.disabled = true);

  // Mark correct/wrong
  if (isCorrect) {
    btn.classList.add('correct');
    state.quizScore += 10;
    feedback.className = 'quiz-feedback correct-fb show';
    feedback.innerHTML = `✅ 정답! <strong>${answer}</strong><br><small style="opacity:0.8;font-style:italic;">"${q.example}"</small>`;
  } else {
    btn.classList.add('wrong');
    // Highlight correct
    document.querySelectorAll('.option-btn').forEach(b => {
      const optText = b.querySelector('span:last-child').textContent;
      if (optText === answer) b.classList.add('correct');
    });
    feedback.className = 'quiz-feedback wrong-fb show';
    feedback.innerHTML = `❌ 오답! 정답은 <strong>${answer}</strong><br><small style="opacity:0.8;font-style:italic;">"${q.example}"</small>`;
  }

  document.getElementById('btnNextQuiz').classList.add('show');
}

function nextQuiz() {
  state.quizCurrent++;
  renderQuiz();
}

function showQuizResult() {
  const pct = Math.round((state.quizScore / (state.quizTotal * 10)) * 100);
  let emoji = '😅', title = '다시 도전해보세요!';
  if (pct >= 90) { emoji = '🏆'; title = '만점에 가까워요!'; }
  else if (pct >= 70) { emoji = '🎊'; title = '훌륭해요!'; }
  else if (pct >= 50) { emoji = '👍'; title = '절반 이상 맞혔어요!'; }

  document.getElementById('quizContainer').innerHTML = `
    <div class="flashcard-result" style="display:block">
      <div class="result-emoji">${emoji}</div>
      <div class="result-title">${title}</div>
      <div class="result-subtitle">총 ${state.quizTotal}문제 중 ${Math.round(state.quizScore/10)}개 정답</div>
      <div class="result-stats">
        <div class="stat-box stat-correct">
          <div class="stat-num">${state.quizScore}</div>
          <div class="stat-label">획득 점수</div>
        </div>
        <div class="stat-box">
          <div class="stat-num" style="color:var(--primary-light)">${pct}%</div>
          <div class="stat-label">정확도</div>
        </div>
      </div>
      <button class="btn-restart" onclick="initQuiz()">🔄 다시 풀기</button>
    </div>
  `;
}

// ========== Progress ==========
function renderDaySelector() {
  const grid = document.getElementById('daySelectorGrid');
  grid.innerHTML = '';
  for (let d = 1; d <= 30; d++) {
    const btn = document.createElement('button');
    btn.className = 'day-btn' +
      (d === state.todayDay ? ' active' : '') +
      (state.visitedDays.has(d) && d !== state.todayDay ? ' completed' : '');
    btn.dataset.day = d;
    btn.textContent = d;
    btn.title = `Day ${d}`;
    btn.onclick = () => switchDay(d);
    grid.appendChild(btn);
  }
}

function renderHeatmap() {
  const grid = document.getElementById('heatmapGrid');
  grid.innerHTML = '';
  for (let d = 1; d <= 30; d++) {
    const cell = document.createElement('div');
    const words = getWordsForDay(d);
    const known = state.knownWords[d] || new Set();
    const pct = Math.round((known.size / words.length) * 100);

    cell.className = 'heatmap-cell' +
      (d === state.todayDay ? ' today' : '') +
      (state.visitedDays.has(d) ? ' visited' : '') +
      (pct >= 80 ? ' completed-day' : '');
    cell.textContent = d;
    cell.title = `Day ${d}: ${known.size}/${words.length} 암기 (${pct}%)`;
    cell.onclick = () => switchDay(d);
    grid.appendChild(cell);
  }
}

function renderProgressList() {
  const list = document.getElementById('progressList');
  list.innerHTML = '';

  // Show today + surrounding days
  const showDays = [];
  for (let d = Math.max(1, state.todayDay - 2); d <= Math.min(30, state.todayDay + 4); d++) {
    showDays.push(d);
  }

  showDays.forEach(d => {
    const words = getWordsForDay(d);
    const known = state.knownWords[d] || new Set();
    const pct = Math.round((known.size / words.length) * 100);

    const item = document.createElement('div');
    item.className = 'progress-item';
    item.onclick = () => switchDay(d);

    item.innerHTML = `
      <div class="pi-day ${d === state.todayDay ? 'today' : (pct === 100 ? 'done' : '')}">
        ${d === state.todayDay ? '오늘' : `D${d}`}
      </div>
      <div class="pi-info">
        <div class="pi-title">Day ${d} — ${words.length}개 단어</div>
        <div class="pi-bar">
          <div class="pi-fill" style="width:${pct}%"></div>
        </div>
      </div>
      <div class="pi-pct">${pct}%</div>
    `;
    list.appendChild(item);
  });
}

function renderOverviewStats() {
  let totalKnown = 0, totalWords = 0, daysCompleted = 0;
  for (let d = 1; d <= 30; d++) {
    const words = getWordsForDay(d);
    const known = state.knownWords[d] || new Set();
    totalKnown += known.size;
    totalWords += words.length;
    if (known.size === words.length) daysCompleted++;
  }
  document.getElementById('ovTotalKnown').textContent = totalKnown;
  document.getElementById('ovTotalWords').textContent = totalWords;
  document.getElementById('ovDaysCompleted').textContent = daysCompleted;
  document.getElementById('ovVisitedDays').textContent = state.visitedDays.size;
}

// ========== Keyboard Shortcuts ==========
document.addEventListener('keydown', (e) => {
  const activeTab = document.querySelector('.tab-btn.active')?.dataset.tab;
  if (activeTab === 'flashcard') {
    if (e.code === 'Space') { e.preventDefault(); flipCard(); }
    if (e.code === 'ArrowRight' || e.code === 'KeyO') fcAnswer(true);
    if (e.code === 'ArrowLeft' || e.code === 'KeyX') fcAnswer(false);
  }
});

// ========== Boot ==========
document.addEventListener('DOMContentLoaded', init);

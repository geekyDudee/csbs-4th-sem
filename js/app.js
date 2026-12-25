(() => {
  'use strict';

  const STORAGE_KEY = 'csbs_4th_sem_hitk_v12';

  const QUOTES_LIST = (typeof QUOTES !== 'undefined' && Array.isArray(QUOTES) && QUOTES.length)
    ? QUOTES
    : [{ text: 'Progress, not perfection.', author: 'Unknown' }];

  const SUBJECT_COLORS = ['#5d78ff', '#2dd4bf', '#34d399', '#f5c542', '#38bdf8', '#fb923c'];
  const WEEK_LABELS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
  const DAILY_SLOT_LABELS = ['12-4a', '4-8a', '8-12p', '12-4p', '4-8p', '8-12a'];

  const pad2 = (n) => String(n).padStart(2, '0');
  const dateToISO = (d) => `${d.getFullYear()}-${pad2(d.getMonth() + 1)}-${pad2(d.getDate())}`;
  const todayISO = () => dateToISO(new Date());
  const currentSlotIdx = () => Math.min(5, Math.floor(new Date().getHours() / 4));

  const defaultState = () => ({
    theme: 'dark',
    dailyGoalMins: 180,
    doneTopics: {},
    doneFromPomodoro: {},
    watchedVideos: {},
    solvedQuestions: {},
    groupAAnswers: {},
    notes: {},
    upcomingExams: [],
    focusQueue: [
      { subjectId: 'cbs2201', moduleId: 'daa-m1' }
    ],
    studyLogByDate: {},       // { "YYYY-MM-DD": totalMinutes }
    dailySlotsByDate: {},     // { "YYYY-MM-DD": [m0, m1, m2, m3, m4, m5] }
    studyMinutes: 0,
    pomodoroSessions: 0,
    streakDays: 0,
    lastActiveDate: ''
  });

  function computeStreak(logMap) {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    let streak = 0;
    const cursor = new Date(today);
    // If today has 0 mins, check starting from yesterday so active streak isn't lost mid-day
    if (!(logMap[dateToISO(cursor)] > 0)) {
      cursor.setDate(cursor.getDate() - 1);
    }
    while (logMap[dateToISO(cursor)] > 0) {
      streak++;
      cursor.setDate(cursor.getDate() - 1);
    }
    return streak;
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY)
        || localStorage.getItem('geekys_4th_sem_state_v9')
        || localStorage.getItem('geekys_4th_sem_state_v8');
      if (!raw) return defaultState();
      const parsed = JSON.parse(raw);
      const merged = {
        ...defaultState(),
        ...parsed,
        upcomingExams: Array.isArray(parsed.upcomingExams) ? parsed.upcomingExams : [],
        studyLogByDate: parsed.studyLogByDate && typeof parsed.studyLogByDate === 'object' ? parsed.studyLogByDate : {},
        dailySlotsByDate: parsed.dailySlotsByDate && typeof parsed.dailySlotsByDate === 'object' ? parsed.dailySlotsByDate : {}
      };
      // Migrate older todayMinutes into studyLogByDate if needed
      if (parsed.todayMinutes > 0 && parsed.todayDate && !merged.studyLogByDate[parsed.todayDate]) {
        merged.studyLogByDate[parsed.todayDate] = parsed.todayMinutes;
      }
      merged.streakDays = computeStreak(merged.studyLogByDate);
      return merged;
    } catch {
      return defaultState();
    }
  }

  let state = loadState();
  function saveState() {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch {}
  }

  // Runtime UI state
  let currentView = 'dashboard';
  let currentSubjectTab = 'syllabus';
  let syllabusFilter = 'ALL';

  let modBreakdownSubject = 'ALL';     // 'ALL' or subjectId
  let studyChartRange = 'weekly';      // 'daily' | 'weekly' | 'monthly'
  let activeChartIdx = null;
  let currentQuoteIdx = Math.floor(Math.random() * QUOTES_LIST.length);

  let csSubjectFilter = 'ALL';
  let csStatusFilter = 'ALL';
  let csPriorityFilter = 'ALL';

  let focusSelSubject = STUDY_DATA.subjects[0].id;
  let focusSelModule = STUDY_DATA.subjects[0].modules[0].id;
  let openQuestionIds = {};
  let shownSolutionIds = {};

  let pomo = {
    mode: 'focus',
    focusMins: 25,
    breakMins: 5,
    remaining: 25 * 60,
    running: false,
    timerId: null
  };

  let vaultSubjectId = STUDY_DATA.subjects[0].id;
  let vaultSectionId = 'syllabus';
  let vaultSearchTerm = '';
  let vaultFontSize = 15;
  let vaultTheaterMode = false;
  let lightboxOrigColors = false;

  const $ = (sel) => document.querySelector(sel);
  const esc = (s) => String(s ?? '').replace(/[&<>"']/g, m => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[m]));

  function showToast(msg) {
    const el = $('#toast');
    el.textContent = msg;
    el.classList.remove('hidden');
    clearTimeout(showToast._t);
    showToast._t = setTimeout(() => el.classList.add('hidden'), 2900);
  }

  function playChime() {
    try {
      const ctx = new (window.AudioContext || window.webkitAudioContext)();
      [523.25, 659.25, 783.99].forEach((freq, i) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.value = freq;
        gain.gain.setValueAtTime(0.08, ctx.currentTime + i * 0.14);
        gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + i * 0.14 + 0.35);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(ctx.currentTime + i * 0.14);
        osc.stop(ctx.currentTime + i * 0.14 + 0.36);
      });
    } catch {}
  }

  // Topic Lookup Map
  const TOPIC_MAP = {};
  STUDY_DATA.subjects.forEach(sub => {
    (sub.prereqTopics || []).forEach(p => {
      TOPIC_MAP[p.id] = { ...p, subjectId: sub.id, subjectShort: sub.short, isPrereq: true };
    });
    sub.modules.forEach(mod => {
      mod.topics.forEach(t => {
        TOPIC_MAP[t.id] = { ...t, subjectId: sub.id, subjectShort: sub.short, moduleId: mod.id, moduleShort: mod.shortName, isPrereq: false };
      });
    });
  });

  function getSubject(id) { return STUDY_DATA.subjects.find(s => s.id === id); }
  function getModule(subjectId, moduleId) {
    const sub = getSubject(subjectId);
    return sub ? sub.modules.find(m => m.id === moduleId) : null;
  }
  function isModuleCompleted(mod) {
    return mod.topics.length > 0 && mod.topics.every(t => !!state.doneTopics[t.id]);
  }

  function getTodayMinutes() {
    return state.studyLogByDate[todayISO()] || 0;
  }

  function logStudyMinutes(mins) {
    if (!mins || mins <= 0) return;
    const tKey = todayISO();
    state.studyMinutes += mins;
    state.studyLogByDate[tKey] = (state.studyLogByDate[tKey] || 0) + mins;
    if (!Array.isArray(state.dailySlotsByDate[tKey]) || state.dailySlotsByDate[tKey].length !== 6) {
      state.dailySlotsByDate[tKey] = [0, 0, 0, 0, 0, 0];
    }
    state.dailySlotsByDate[tKey][currentSlotIdx()] += mins;
    state.lastActiveDate = tKey;
    state.streakDays = computeStreak(state.studyLogByDate);
    saveState();
  }

  function setTopicDone(topicId, isDone, fromPomodoro = false) {
    const wasDone = !!state.doneTopics[topicId];
    const info = TOPIC_MAP[topicId];
    const parentMod = info && !info.isPrereq ? getModule(info.subjectId, info.moduleId) : null;
    const wasModComplete = parentMod ? isModuleCompleted(parentMod) : false;

    if (isDone) {
      state.doneTopics[topicId] = true;
      if (fromPomodoro) state.doneFromPomodoro[topicId] = true;
    } else {
      delete state.doneTopics[topicId];
      delete state.doneFromPomodoro[topicId];
    }
    saveState();

    if (isDone && !wasDone) {
      let newlyUnlockedDesc = 0;
      STUDY_DATA.subjects.forEach(s => s.modules.forEach(m => {
        newlyUnlockedDesc += (m.questions || []).filter(q => q.topicId === topicId).length;
      }));
      const nowModComplete = parentMod ? isModuleCompleted(parentMod) : false;
      const newlyUnlockedGA = (!wasModComplete && nowModComplete && parentMod) ? (parentMod.groupAQuestions || []).length : 0;

      if (newlyUnlockedGA > 0 && newlyUnlockedDesc > 0) {
        showToast(`🎉 Module complete! 🔓 +${newlyUnlockedDesc} PYQ & +${newlyUnlockedGA} Group-A MCQs unlocked!`);
      } else if (newlyUnlockedGA > 0) {
        showToast(`🎉 Module complete! 🔓 ${newlyUnlockedGA} Group-A MCQs unlocked!`);
      } else if (newlyUnlockedDesc > 0) {
        showToast(`✅ Topic done! 🔓 +${newlyUnlockedDesc} practice question${newlyUnlockedDesc > 1 ? 's' : ''} unlocked!`);
      } else if (fromPomodoro) {
        showToast('✅ Topic completed & synced to Complete Syllabus!');
      }
    }
  }

  function getSubjectStats(sub) {
    const topics = sub.modules.flatMap(m => m.topics);
    const done = topics.filter(t => state.doneTopics[t.id]).length;
    const pct = topics.length ? Math.round((done / topics.length) * 100) : 0;
    const completedModules = sub.modules.filter(m => isModuleCompleted(m)).length;
    const watched = sub.videos.filter(v => state.watchedVideos[v.id]).length;
    const descQs = sub.modules.flatMap(m => m.questions || []);
    const unlockedDesc = descQs.filter(q => state.doneTopics[q.topicId]).length;
    const gaQs = sub.modules.flatMap(m => m.groupAQuestions || []);
    const unlockedGA = sub.modules.reduce((acc, m) => acc + (isModuleCompleted(m) ? (m.groupAQuestions || []).length : 0), 0);
    const nextMod = sub.modules.find(m => !isModuleCompleted(m)) || sub.modules[0];
    return {
      total: topics.length,
      done,
      pct,
      completedModules,
      totalModules: sub.modules.length,
      watched,
      totalVideos: sub.videos.length,
      unlockedDesc,
      totalDesc: descQs.length,
      unlockedGA,
      totalGA: gaQs.length,
      nextModId: nextMod.id
    };
  }

  function getModuleBreakdown(subjectFilter) {
    const targetSubjects = subjectFilter === 'ALL'
      ? STUDY_DATA.subjects
      : STUDY_DATA.subjects.filter(s => s.id === subjectFilter);

    return [0, 1, 2, 3].map(idx => {
      let d = 0, tot = 0;
      targetSubjects.forEach(s => {
        const m = s.modules[idx];
        if (!m) return;
        tot += m.topics.length;
        d += m.topics.filter(t => state.doneTopics[t.id]).length;
      });
      return { name: `Module ${idx + 1}`, done: d, total: tot, pct: tot ? Math.round((d / tot) * 100) : 0 };
    });
  }

  function getOverallStats() {
    const allTopics = STUDY_DATA.subjects.flatMap(s => s.modules.flatMap(m => m.topics));
    const doneTopics = allTopics.filter(t => state.doneTopics[t.id]).length;
    const startedSubjects = STUDY_DATA.subjects.filter(s => getSubjectStats(s).done > 0).length;

    let totalDesc = 0, unlockedDesc = 0, practicedDesc = 0;
    let totalGA = 0, unlockedGA = 0, answeredGA = 0, correctGA = 0;
    let totalModules = 0, completedModules = 0;

    STUDY_DATA.subjects.forEach(s => {
      s.modules.forEach(m => {
        totalModules++;
        const modDone = isModuleCompleted(m);
        if (modDone) completedModules++;
        const qs = m.questions || [];
        totalDesc += qs.length;
        unlockedDesc += qs.filter(q => state.doneTopics[q.topicId]).length;
        practicedDesc += qs.filter(q => state.solvedQuestions[q.id]).length;

        const gas = m.groupAQuestions || [];
        totalGA += gas.length;
        if (modDone) unlockedGA += gas.length;
        gas.forEach(g => {
          if (state.groupAAnswers[g.id] !== undefined) {
            answeredGA++;
            if (state.groupAAnswers[g.id] === g.ans) correctGA++;
          }
        });
      });
    });

    const todayMins = getTodayMinutes();
    const goalMins = state.dailyGoalMins || 180;
    const goalPct = Math.min(100, Math.round((todayMins / goalMins) * 100));
    const remMins = Math.max(0, goalMins - todayMins);

    return {
      totalTopics: allTopics.length,
      doneTopics,
      topicPct: allTopics.length ? Math.round((doneTopics / allTopics.length) * 100) : 0,
      startedSubjects,
      totalSubjects: STUDY_DATA.subjects.length,
      totalDesc,
      unlockedDesc,
      practicedDesc,
      totalGA,
      unlockedGA,
      answeredGA,
      correctGA,
      totalModules,
      completedModules,
      modPct: totalModules ? Math.round((completedModules / totalModules) * 100) : 0,
      todayMins,
      goalPct,
      remMins,
      totalHours: (state.studyMinutes / 60).toFixed(1)
    };
  }

  function renderFillBar(pct, overlayText) {
    const safePct = Math.max(0, Math.min(100, pct));
    return `
      <div class="fill-bar">
        <div class="fill-bar-inner ${safePct >= 70 ? 'tone-high' : ''}" style="width:${safePct}%"></div>
        <div class="fill-bar-label">${esc(overlayText)}</div>
      </div>
    `;
  }

  function priorityBadge(p) {
    if (p === 'MUST') return '<span class="badge badge-must">MUST DO</span>';
    if (p === 'HIGH') return '<span class="badge badge-high">HIGH</span>';
    if (p === 'MED')  return '<span class="badge badge-med">MEDIUM</span>';
    if (p === 'PREREQ') return '<span class="badge badge-prereq">PREREQUISITE</span>';
    return '<span class="badge badge-low">LOW / SKIP</span>';
  }

  function renderYtChips(videos, labelPrefix = '▶') {
    if (!videos || !videos.length) return '';
    return `
      <div class="yt-chips">
        ${videos.map(v => `
          <a href="${esc(v.url)}" target="_blank" rel="noopener noreferrer" class="yt-chip">
            ${labelPrefix} ${esc(v.title)} ↗
          </a>
        `).join('')}
      </div>
    `;
  }

  function daysUntil(dateStr) {
    if (!dateStr) return null;
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const target = new Date(dateStr + 'T00:00:00');
    return Math.ceil((target - today) / 86400000);
  }

  function formatDayMon(dateStr) {
    if (!dateStr) return { day: '--', mon: '---' };
    const d = new Date(dateStr + 'T00:00:00');
    return { day: pad2(d.getDate()), mon: d.toLocaleDateString('en-US', { month: 'short' }) };
  }

  function addModuleToFocusQueue(subjectId, moduleId, jumpToFocus = false) {
    const exists = state.focusQueue.some(item => item.subjectId === subjectId && item.moduleId === moduleId);
    if (!exists) {
      state.focusQueue.unshift({ subjectId, moduleId });
      saveState();
      const sub = getSubject(subjectId);
      const mod = getModule(subjectId, moduleId);
      showToast(`Added ${sub.short} — ${mod.shortName} to Study Queue!`);
    } else if (!jumpToFocus) {
      showToast('This module is already in your Study Queue.');
    }
    if (jumpToFocus) navigate('focus');
  }

  function pickNextRandomQuote() {
    if (QUOTES_LIST.length <= 1) return;
    let next = currentQuoteIdx;
    while (next === currentQuoteIdx) {
      next = Math.floor(Math.random() * QUOTES_LIST.length);
    }
    currentQuoteIdx = next;
  }

  // Theme & Header
  function applyTheme() {
    document.documentElement.setAttribute('data-theme', state.theme);
    $('#themeToggle').setAttribute('aria-checked', state.theme === 'dark' ? 'true' : 'false');
  }
  function toggleTheme() {
    state.theme = state.theme === 'dark' ? 'light' : 'dark';
    saveState();
    applyTheme();
  }

  function setHeader(title, subtitle) {
    $('#headerTitle').textContent = title;
    $('#headerSubtitle').textContent = subtitle;
  }

  function setActiveNav() {
    document.querySelectorAll('.side-nav-item[data-view]').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.view === currentView);
    });
  }

  function closeMobileSidebar() {
    $('#sidebar').classList.remove('open');
    $('#sidebarBackdrop').classList.remove('open');
  }

  function navigate(view, subTab) {
    currentView = view;
    if (subTab) currentSubjectTab = subTab;
    closeMobileSidebar();
    setActiveNav();
    renderView();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  // ---------------------------------------------------------
  // DYNAMIC ORANGE-GLOWING STUDY STREAK CALENDAR HEATMAP
  // ---------------------------------------------------------
  function buildStreakCalendarHtml() {
    const now = new Date();
    const year = now.getFullYear();
    const month = now.getMonth();
    const monthLabel = now.toLocaleDateString('en-US', { month: 'long', year: 'numeric' });
    const firstDayOffset = (new Date(year, month, 1).getDay() + 6) % 7; // Mon=0 .. Sun=6
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const todayKey = todayISO();

    // Dynamic peak = maximum minutes studied on any single recorded day!
    const allLoggedVals = Object.values(state.studyLogByDate).filter(v => v > 0);
    const peakMins = allLoggedVals.length ? Math.max(...allLoggedVals) : 0;
    const peakHrs = (peakMins / 60).toFixed(1);

    let cells = '';
    for (let i = 0; i < firstDayOffset; i++) {
      cells += `<div class="cal-day empty"></div>`;
    }

    for (let day = 1; day <= daysInMonth; day++) {
      const iso = `${year}-${pad2(month + 1)}-${pad2(day)}`;
      const mins = state.studyLogByDate[iso] || 0;
      const isToday = iso === todayKey;

      if (mins > 0 && peakMins > 0) {
        const ratio = Math.min(1, mins / peakMins); // dynamic ratio relative to most studied day!
        const alpha = (0.24 + ratio * 0.76).toFixed(2);
        const glowBlur = Math.round(5 + ratio * 16);
        const glowAlpha = (0.18 + ratio * 0.68).toFixed(2);
        const hrs = (mins / 60).toFixed(1);
        const pctPeak = Math.round(ratio * 100);
        const style = `background:rgba(255,126,24,${alpha});box-shadow:0 0 ${glowBlur}px rgba(255,126,24,${glowAlpha});`;
        cells += `<div class="cal-day studied ${isToday ? 'today-ring' : ''}" style="${style}" title="${monthLabel.split(' ')[0]} ${day}: ${hrs} hrs (${mins}m • ${pctPeak}% of peak)">${day}</div>`;
      } else {
        cells += `<div class="cal-day ${isToday ? 'today-ring' : ''}" title="${monthLabel.split(' ')[0]} ${day}: 0 hrs studied">${day}</div>`;
      }
    }

    return `
      <div class="streak-calendar-popover">
        <div class="cal-header">
          <span class="cal-month-lbl">🔥 ${esc(monthLabel)}</span>
          <span class="cal-peak-pill">Peak: ${peakMins ? peakHrs + 'h' : '0h'}</span>
        </div>
        <div class="cal-weekdays">
          <span>M</span><span>T</span><span>W</span><span>T</span><span>F</span><span>S</span><span>S</span>
        </div>
        <div class="cal-grid">${cells}</div>
        <div class="cal-legend">
          <span>${peakMins ? 'Glow scales to peak day' : 'Log study time to light up!'}</span>
          <div class="cal-swatches" title="Dimmer → Brighter Orange">
            <span class="cal-swatch" style="background:rgba(148,144,200,0.14);"></span>
            <span class="cal-swatch" style="background:rgba(255,126,24,0.34);"></span>
            <span class="cal-swatch" style="background:rgba(255,126,24,0.6);"></span>
            <span class="cal-swatch" style="background:rgba(255,126,24,0.85);box-shadow:0 0 6px rgba(255,126,24,0.6);"></span>
            <span class="cal-swatch" style="background:rgba(255,126,24,1);box-shadow:0 0 10px rgba(255,126,24,0.9);"></span>
          </div>
        </div>
      </div>
    `;
  }

  // ---------------------------------------------------------
  // ADD EXAM MODAL & GOAL MODAL
  // ---------------------------------------------------------
  function populateExamModalModules(subjectId, selectAll = false) {
    const sub = getSubject(subjectId) || STUDY_DATA.subjects[0];
    const container = $('#examModulesCheckboxes');
    container.innerHTML = sub.modules.map((m, idx) => `
      <label class="mod-check-item">
        <input type="checkbox" class="exam-mod-cb" value="${m.id}" ${(selectAll || idx === 0) ? 'checked' : ''} />
        <span><strong>${esc(m.shortName)}:</strong> ${esc(m.name.replace(/^Module [IVX]+:\s*/i, ''))}</span>
      </label>
    `).join('');
    $('#examAllModulesChk').checked = selectAll;

    container.querySelectorAll('.exam-mod-cb').forEach(cb => {
      cb.addEventListener('change', () => {
        const allCbs = [...container.querySelectorAll('.exam-mod-cb')];
        $('#examAllModulesChk').checked = allCbs.every(c => c.checked);
      });
    });
  }

  function openExamModal(preselectSubjectId = null) {
    const subSel = $('#examSubjectSelect');
    subSel.innerHTML = STUDY_DATA.subjects.map(s => `<option value="${s.id}">${s.icon} ${esc(s.code)} — ${esc(s.name)}</option>`).join('');
    if (preselectSubjectId && getSubject(preselectSubjectId)) subSel.value = preselectSubjectId;

    $('#examTypeSelect').value = 'Class Test';
    $('#customExamNameWrap').classList.add('hidden');
    $('#customExamNameInput').value = '';
    $('#examNoteInput').value = '';

    const defDate = new Date();
    defDate.setDate(defDate.getDate() + 7);
    $('#examDateInput').value = dateToISO(defDate);

    populateExamModalModules(subSel.value, false);
    $('#examModalBackdrop').classList.remove('hidden');
  }

  function closeExamModal() { $('#examModalBackdrop').classList.add('hidden'); }

  function openGoalModal() {
    $('#dailyGoalInput').value = state.dailyGoalMins || 180;
    $('#goalModalBackdrop').classList.remove('hidden');
  }
  function closeGoalModal() { $('#goalModalBackdrop').classList.add('hidden'); }

  function setupModals() {
    $('#closeExamModalBtn').addEventListener('click', closeExamModal);
    $('#cancelExamModalBtn').addEventListener('click', closeExamModal);
    $('#examModalBackdrop').addEventListener('click', (e) => { if (e.target === $('#examModalBackdrop')) closeExamModal(); });

    $('#examTypeSelect').addEventListener('change', (e) => {
      const val = e.target.value;
      $('#customExamNameWrap').classList.toggle('hidden', val !== 'Custom');
      if (val === 'Custom') $('#customExamNameInput').focus();
      if (val === 'End Sem') populateExamModalModules($('#examSubjectSelect').value, true);
    });
    $('#examSubjectSelect').addEventListener('change', (e) => {
      populateExamModalModules(e.target.value, $('#examTypeSelect').value === 'End Sem');
    });
    $('#examAllModulesChk').addEventListener('change', (e) => {
      document.querySelectorAll('.exam-mod-cb').forEach(cb => { cb.checked = e.target.checked; });
    });

    $('#addExamForm').addEventListener('submit', (e) => {
      e.preventDefault();
      const type = $('#examTypeSelect').value;
      const customName = $('#customExamNameInput').value.trim();
      const name = (type === 'Custom') ? (customName || 'Custom Exam') : type;
      const subjectId = $('#examSubjectSelect').value;
      const date = $('#examDateInput').value;
      const note = $('#examNoteInput').value.trim();
      const moduleIds = [...document.querySelectorAll('.exam-mod-cb:checked')].map(cb => cb.value);

      if (!date) return showToast('Please choose an exam date.');
      if (!moduleIds.length) return showToast('Please select at least one module.');

      state.upcomingExams.push({ id: 'ex-' + Date.now(), name, type, subjectId, moduleIds, date, note });
      saveState();
      closeExamModal();
      showToast(`📅 Added "${name}" to Upcoming Exams!`);
      renderView();
    });

    // Goal Modal
    $('#closeGoalModalBtn').addEventListener('click', closeGoalModal);
    $('#cancelGoalModalBtn').addEventListener('click', closeGoalModal);
    $('#goalModalBackdrop').addEventListener('click', (e) => { if (e.target === $('#goalModalBackdrop')) closeGoalModal(); });
    $('#saveGoalModalBtn').addEventListener('click', () => {
      const val = Math.max(15, parseInt($('#dailyGoalInput').value, 10) || 180);
      state.dailyGoalMins = val;
      saveState();
      closeGoalModal();
      showToast(`🎯 Daily Study Goal set to ${val} mins!`);
      renderView();
    });

    $('#exportBtn').addEventListener('click', exportBackup);
    $('#importInput').addEventListener('change', (e) => {
      if (e.target.files[0]) importBackup(e.target.files[0]);
      e.target.value = '';
    });

    // Diagram Lightbox
    $('#closeLightboxBtn').addEventListener('click', closeDiagramLightbox);
    $('#diagramLightbox').addEventListener('click', (e) => {
      if (e.target === $('#diagramLightbox')) closeDiagramLightbox();
    });
    $('#lightboxColorToggle').addEventListener('click', () => {
      lightboxOrigColors = !lightboxOrigColors;
      $('#lightboxImgWrap').classList.toggle('orig-colors', lightboxOrigColors);
      $('#lightboxColorToggle').textContent = lightboxOrigColors ? '🌙 Night-Matched' : '🎨 Original Colors';
    });
  }

  // ---------------------------------------------------------
  // SVG CHARTS (Donut, Dynamic Daily/Weekly/Monthly Spline, Goal Ring)
  // ---------------------------------------------------------
  function buildDonutSvg(subjectStats, overallPct) {
    const r = 48, cx = 64, cy = 64;
    const C = 2 * Math.PI * r;
    const totalDone = subjectStats.reduce((a, x) => a + x.st.done, 0);
    let segments = '';
    if (totalDone === 0) {
      segments = `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="rgba(154,144,224,0.18)" stroke-width="14"/>`;
    } else {
      let offset = 0;
      const activeTotal = subjectStats.reduce((a, x) => a + Math.max(x.st.pct, 0), 0) || 1;
      subjectStats.forEach(({ st }, i) => {
        if (st.pct <= 0) return;
        const frac = st.pct / activeTotal;
        const dash = frac * C;
        segments += `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${SUBJECT_COLORS[i % SUBJECT_COLORS.length]}" stroke-width="14" stroke-dasharray="${dash.toFixed(2)} ${(C - dash).toFixed(2)}" stroke-dashoffset="${(-offset).toFixed(2)}" transform="rotate(-90 ${cx} ${cy})"/>`;
        offset += dash;
      });
    }

    return `
      <div class="donut-svg-wrap">
        <svg viewBox="0 0 128 128">
          <circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="rgba(154,144,224,0.15)" stroke-width="14"/>
          ${segments}
        </svg>
        <div class="donut-center">
          <strong>${overallPct}%</strong>
          <span>Overall</span>
        </div>
      </div>
    `;
  }

  function getStudyChartSeries(range) {
    const now = new Date();

    if (range === 'daily') {
      const slots = state.dailySlotsByDate[todayISO()] || [0, 0, 0, 0, 0, 0];
      return DAILY_SLOT_LABELS.map((lbl, i) => ({
        label: lbl,
        val: Number(((slots[i] || 0) / 60).toFixed(1))
      }));
    }

    if (range === 'monthly') {
      const y = now.getFullYear(), m = now.getMonth();
      const daysInM = new Date(y, m + 1, 0).getDate();
      const buckets = [
        { label: '1-5', start: 1, end: 5 },
        { label: '6-10', start: 6, end: 10 },
        { label: '11-15', start: 11, end: 15 },
        { label: '16-20', start: 16, end: 20 },
        { label: '21-25', start: 21, end: 25 },
        { label: `26-${daysInM}`, start: 26, end: daysInM }
      ];
      return buckets.map(b => {
        let mins = 0;
        for (let d = b.start; d <= b.end; d++) {
          mins += state.studyLogByDate[`${y}-${pad2(m + 1)}-${pad2(d)}`] || 0;
        }
        return { label: b.label, val: Number((mins / 60).toFixed(1)) };
      });
    }

    // Default: weekly (Mon .. Sun of current week)
    const dayOfWeek = (now.getDay() + 6) % 7; // Mon=0
    const mon = new Date(now);
    mon.setHours(0, 0, 0, 0);
    mon.setDate(now.getDate() - dayOfWeek);
    return WEEK_LABELS.map((lbl, i) => {
      const d = new Date(mon);
      d.setDate(mon.getDate() + i);
      const mins = state.studyLogByDate[dateToISO(d)] || 0;
      return { label: lbl, val: Number((mins / 60).toFixed(1)) };
    });
  }

  function buildStudyHoursSvg(range) {
    const series = getStudyChartSeries(range);
    const n = series.length;
    const rawMax = Math.max(...series.map(s => s.val), 0);
    const defaultMax = range === 'daily' ? 4 : range === 'monthly' ? 20 : 8;
    const maxVal = Math.max(defaultMax, Math.ceil((rawMax + 0.5) / 2) * 2);

    const left = 28, right = 252, top = 14, bottom = 104;
    const w = right - left, h = bottom - top;

    const pts = series.map((item, i) => ({
      x: left + (i / (n - 1)) * w,
      y: bottom - (item.val / maxVal) * h,
      val: item.val,
      label: item.label
    }));

    let lineD = `M ${pts[0].x} ${pts[0].y}`;
    for (let i = 0; i < pts.length - 1; i++) {
      const p0 = pts[i], p1 = pts[i + 1];
      const midX = (p0.x + p1.x) / 2;
      lineD += ` C ${midX} ${p0.y}, ${midX} ${p1.y}, ${p1.x} ${p1.y}`;
    }
    const areaD = `${lineD} L ${pts[n - 1].x} ${bottom} L ${pts[0].x} ${bottom} Z`;

    let selIdx = activeChartIdx;
    if (selIdx === null || selIdx < 0 || selIdx >= n) {
      if (range === 'daily') selIdx = currentSlotIdx();
      else if (range === 'weekly') selIdx = (new Date().getDay() + 6) % 7;
      else selIdx = Math.min(n - 1, Math.floor((new Date().getDate() - 1) / 5));
    }

    const sel = pts[selIdx];
    const tipX = Math.max(32, Math.min(200, sel.x - 30));
    const tipY = Math.max(2, sel.y - 36);
    const gridSteps = [maxVal, maxVal * 0.75, maxVal * 0.5, maxVal * 0.25, 0];

    return `
      <div class="weekly-chart-box">
        <svg viewBox="0 0 266 124" preserveAspectRatio="none">
          <defs>
            <linearGradient id="areaGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="#2dd4bf" stop-opacity="0.48"/>
              <stop offset="100%" stop-color="#2dd4bf" stop-opacity="0.02"/>
            </linearGradient>
          </defs>
          ${gridSteps.map((gv, idx) => {
            const gy = top + (idx / 4) * h;
            return `<line x1="${left}" y1="${gy}" x2="${right}" y2="${gy}" class="chart-grid-stroke"/>
                    <text x="1" y="${gy + 3}" class="chart-axis-lbl">${Math.round(gv)}h</text>`;
          }).join('')}

          <path d="${areaD}" fill="url(#areaGrad)"/>
          <path d="${lineD}" fill="none" stroke="#2dd4bf" stroke-width="2.6" stroke-linecap="round"/>

          <line x1="${sel.x}" y1="${sel.y}" x2="${sel.x}" y2="${bottom}" stroke="rgba(255,255,255,0.32)" stroke-dasharray="3 3" stroke-width="1"/>

          ${pts.map((p, idx) => `
            <circle cx="${p.x}" cy="${p.y}" r="${idx === selIdx ? 5 : 3.8}" fill="${idx === selIdx ? '#ffffff' : '#c4b5fd'}" stroke="#2541b2" stroke-width="2.2" class="chart-dot" data-chart-pt="${idx}"/>
            <text x="${p.x}" y="119" text-anchor="middle" class="chart-axis-lbl">${esc(p.label)}</text>
          `).join('')}

          <g transform="translate(${tipX}, ${tipY})">
            <rect width="60" height="28" rx="7" fill="#131126" stroke="rgba(154,144,224,0.45)" stroke-width="1"/>
            <text x="30" y="12" text-anchor="middle" fill="#ffffff" font-size="9.5" font-weight="700" font-family="JetBrains Mono, monospace">${sel.val} h</text>
            <text x="30" y="22.5" text-anchor="middle" fill="#a69ce0" font-size="8.2" font-family="Inter, sans-serif">${esc(sel.label)}</text>
          </g>
        </svg>
      </div>
    `;
  }

  function buildGoalRingSvg(pct) {
    const r = 34, cx = 42, cy = 42;
    const C = 2 * Math.PI * r;
    const dash = (Math.min(100, pct) / 100) * C;
    return `
      <div class="goal-ring-wrap">
        <svg viewBox="0 0 84 84">
          <defs>
            <linearGradient id="goalGrad" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stop-color="#2dd4bf"/>
              <stop offset="55%" stop-color="#4ade80"/>
              <stop offset="100%" stop-color="#58a6ff"/>
            </linearGradient>
          </defs>
          <circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="rgba(154,144,224,0.16)" stroke-width="8"/>
          <circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="url(#goalGrad)" stroke-width="8" stroke-linecap="round" stroke-dasharray="${dash.toFixed(1)} ${(C - dash).toFixed(1)}" transform="rotate(-90 ${cx} ${cy})"/>
        </svg>
        <div class="goal-ring-pct">${pct}%</div>
      </div>
    `;
  }

  // ---------------------------------------------------------
  // VIEW ROUTER (Only Dashboard, Study a Module, Complete Syllabus, PDF Vault, Subject Hub)
  // ---------------------------------------------------------
  function renderView() {
    const vc = $('#viewContainer');
    if (currentView === 'dashboard') return renderDashboard(vc);
    if (currentView === 'focus') return renderFocus(vc);
    if (currentView === 'syllabus') return renderCompleteSyllabus(vc);
    if (currentView === 'pdfs') return renderPdfs(vc);
    if (currentView.startsWith('subject:')) return renderSubject(vc, getSubject(currentView.split(':')[1]));
    return renderDashboard(vc);
  }

  // ---------------------------------------------------------
  // 1. DASHBOARD
  // ---------------------------------------------------------
  function renderDashboard(vc) {
    setHeader('CSBS 4th Sem', 'Heritage Institute of Technology, Kolkata • 2nd Year, 2nd Semester');
    const ov = getOverallStats();
    const subjectStats = STUDY_DATA.subjects.map((sub, i) => ({ sub, st: getSubjectStats(sub), color: SUBJECT_COLORS[i % SUBJECT_COLORS.length] }));
    const modBreakdown = getModuleBreakdown(modBreakdownSubject);
    const sortedExams = [...state.upcomingExams]
      .map(ex => ({ ...ex, days: daysUntil(ex.date) }))
      .sort((a, b) => (a.date || '').localeCompare(b.date || ''));
    const quote = QUOTES_LIST[currentQuoteIdx % QUOTES_LIST.length];
    const modColors = ['fill-purple', 'fill-blue', 'fill-green', 'fill-orange'];

    const chartTitles = { daily: 'Daily Hours', weekly: 'Study Hours', monthly: 'Monthly Hours' };
    const remHrs = (ov.remMins / 60).toFixed(1);
    const goalText = ov.remMins === 0
      ? `Daily goal <strong>completed! 🎉</strong>`
      : `Study for <strong>${ov.remMins >= 60 ? remHrs + ' more hours' : ov.remMins + ' more mins'}</strong> today!`;

    vc.innerHTML = `
      <!-- Top Row: 4 Glowing KPI Cards -->
      <section class="kpi-grid">
        <div class="kpi-card kpi-purple">
          <div class="kpi-icon-ring ring-purple">📖</div>
          <div class="kpi-body">
            <div class="kpi-label">Syllabus Progress</div>
            <div class="kpi-value">${ov.topicPct}%</div>
            <div class="line-track"><div class="line-fill fill-purple" style="width:${ov.topicPct}%"></div></div>
            <div class="kpi-foot"><span>${ov.startedSubjects} / ${ov.totalSubjects} Subjects</span></div>
          </div>
          <div class="hover-tip">
            <div class="tip-row"><span>Topics Completed</span><strong>${ov.doneTopics} / ${ov.totalTopics}</strong></div>
            <div class="tip-row"><span>Modules Completed</span><strong>${ov.completedModules} / ${ov.totalModules}</strong></div>
            <div class="tip-row"><span>Descriptive PYQs</span><strong>${ov.unlockedDesc} / ${ov.totalDesc}</strong></div>
          </div>
        </div>

        <div class="kpi-card kpi-green">
          <div class="kpi-icon-ring ring-green">✓</div>
          <div class="kpi-body">
            <div class="kpi-label">Modules Completed</div>
            <div class="kpi-value">${ov.completedModules} / ${ov.totalModules}</div>
            <div class="line-track"><div class="line-fill fill-green" style="width:${ov.modPct}%"></div></div>
            <div class="kpi-foot"><span>${ov.modPct}% of 4th Sem</span></div>
          </div>
          <div class="hover-tip">
            <div class="tip-row"><span>Group-A MCQs Unlocked</span><strong>${ov.unlockedGA} / ${ov.totalGA}</strong></div>
            <div class="tip-row"><span>MCQs Correct</span><strong>${ov.correctGA} / ${ov.answeredGA}</strong></div>
          </div>
        </div>

        <!-- Study Streak Card with Dynamic Glowing Orange Calendar on Hover -->
        <div class="kpi-card kpi-amber streak-card">
          <div class="kpi-icon-ring ring-amber">🔥</div>
          <div class="kpi-body">
            <div class="kpi-label">Study Streak</div>
            <div class="kpi-value">${state.streakDays} Day${state.streakDays === 1 ? '' : 's'}</div>
            <div class="kpi-foot"><span>Hover for calendar</span><span class="kpi-trend">▲ ${state.pomodoroSessions} sprints</span></div>
          </div>
          ${buildStreakCalendarHtml()}
        </div>

        <div class="kpi-card kpi-blue">
          <div class="kpi-icon-ring ring-blue">🕒</div>
          <div class="kpi-body">
            <div class="kpi-label">Total Study Time</div>
            <div class="kpi-value">${ov.totalHours} hrs</div>
            <div class="kpi-foot"><span class="kpi-trend">▲ ${ov.todayMins}m today</span></div>
          </div>
          <div class="mini-bars" aria-hidden="true">
            <span style="height:28%"></span>
            <span style="height:46%"></span>
            <span style="height:64%"></span>
            <span style="height:82%"></span>
            <span style="height:100%"></span>
          </div>
          <div class="hover-tip">
            <div class="tip-row"><span>Logged Today</span><strong>${ov.todayMins} min</strong></div>
            <div class="tip-row"><span>Daily Goal</span><strong>${state.dailyGoalMins} min</strong></div>
            <div class="tip-row"><span>Total Minutes</span><strong>${state.studyMinutes} min</strong></div>
          </div>
        </div>
      </section>

      <!-- Main 2-Column Dashboard Grid -->
      <div class="dash-columns">
        <div class="dash-left">
          <!-- 3 Middle Analytics Cards -->
          <div class="dash-charts-row">
            <div class="card">
              <div class="card-title-row">
                <div class="card-title-left"><span class="card-title-icon">◔</span> Subject-wise Progress</div>
                <button class="view-details-link" data-view="syllabus">Syllabus →</button>
              </div>
              <div class="donut-layout">
                ${buildDonutSvg(subjectStats, ov.topicPct)}
                <div class="donut-legend">
                  ${subjectStats.map(({ sub, st, color }) => `
                    <div class="legend-item">
                      <span class="legend-left"><span class="legend-dot" style="background:${color}"></span>${esc(sub.short)}</span>
                      <span class="legend-pct">${st.pct}%</span>
                    </div>
                  `).join('')}
                </div>
              </div>
            </div>

            <!-- Study Hours Graph with Daily / Weekly / Monthly Toggle -->
            <div class="card">
              <div class="card-title-row">
                <div class="card-title-left"><span class="card-title-icon">📅</span> ${chartTitles[studyChartRange]}</div>
                <div class="seg-toggle" role="group" aria-label="Study Hours Range">
                  <button class="seg-btn ${studyChartRange === 'daily' ? 'active' : ''}" data-chart-range="daily">Daily</button>
                  <button class="seg-btn ${studyChartRange === 'weekly' ? 'active' : ''}" data-chart-range="weekly">Weekly</button>
                  <button class="seg-btn ${studyChartRange === 'monthly' ? 'active' : ''}" data-chart-range="monthly">Monthly</button>
                </div>
              </div>
              ${buildStudyHoursSvg(studyChartRange)}
            </div>

            <!-- Module Breakdown with Subject Toggle -->
            <div class="card">
              <div class="card-title-row">
                <div class="card-title-left"><span class="card-title-icon">🧊</span> Module Breakdown</div>
                <select id="modBreakdownSubSelect" class="compact-select" aria-label="Filter Module Breakdown by Subject">
                  <option value="ALL" ${modBreakdownSubject === 'ALL' ? 'selected' : ''}>All Subjects</option>
                  ${STUDY_DATA.subjects.map(s => `<option value="${s.id}" ${modBreakdownSubject === s.id ? 'selected' : ''}>${esc(s.short)}</option>`).join('')}
                </select>
              </div>
              <div class="mod-break-list">
                ${modBreakdown.map((mb, i) => `
                  <div class="mod-break-item" title="${mb.done}/${mb.total} topics done">
                    <div class="mod-break-head">
                      <span>${esc(mb.name)}</span>
                      <span>${mb.pct}%</span>
                    </div>
                    <div class="line-track">
                      <div class="line-fill ${modColors[i]}" style="width:${mb.pct}%"></div>
                    </div>
                  </div>
                `).join('')}
              </div>
            </div>
          </div>

          <!-- Subjects Grid (Compact single-screen fit) -->
          <div class="subjects-grid">
              ${subjectStats.map(({ sub, st }) => `
                <div class="subject-card" data-open-subject="${sub.id}">
                  <div class="subj-top">
                    <span class="code-pill">${esc(sub.code)} • ${sub.credits} Credits</span>
                    <span class="pct-pill">${st.pct}%</span>
                  </div>
                  <div class="subj-title-row">
                    <span class="subj-icon-box">${sub.icon}</span>
                    <span>${esc(sub.name)}</span>
                  </div>
                  <div class="line-track">
                    <div class="line-fill fill-purple" style="width:${st.pct}%"></div>
                  </div>
                  <div class="subj-bottom">
                    <span class="subj-mod-txt">${st.completedModules} / ${st.totalModules} Modules</span>
                    <button class="continue-btn" data-continue-mod="${sub.id}|${st.nextModId}">Continue →</button>
                  </div>
                  <div class="hover-tip">
                    <div class="tip-row"><span>Topics Completed</span><strong>${st.done} / ${st.total}</strong></div>
                    <div class="tip-row"><span>Modules Completed</span><strong>${st.completedModules} / ${st.totalModules}</strong></div>
                    <div class="tip-row"><span>Descriptive PYQs</span><strong>${st.unlockedDesc} / ${st.totalDesc}</strong></div>
                    <div class="tip-row"><span>Group-A MCQs</span><strong>${st.unlockedGA} / ${st.totalGA}</strong></div>
                  </div>
                </div>
              `).join('')}
          </div>
        </div>

        <!-- Right Rail -->
        <aside class="dash-right">
          <div class="card">
            <div class="card-title-row">
              <div class="card-title-left"><span class="card-title-icon">📅</span> Upcoming Exams</div>
              <button class="view-details-link" id="railAddExamBtn">Add +</button>
            </div>
            ${sortedExams.length ? `
              <div class="exam-list">
                ${sortedExams.map(ex => {
                  const sub = getSubject(ex.subjectId);
                  const dm = formatDayMon(ex.date);
                  const dayLabel = ex.days < 0 ? 'Passed' : ex.days === 0 ? 'Today!' : `${ex.days}d left`;
                  return `
                    <div class="exam-row" data-study-exam="${ex.id}" title="Click to study exam modules in Pomodoro">
                      <div class="date-chip">
                        <strong>${dm.day}</strong>
                        <span>${dm.mon}</span>
                      </div>
                      <div class="exam-row-info">
                        <div class="exam-row-title">${esc(sub ? sub.short : ex.subjectId)} — ${esc(ex.name)}</div>
                        <div class="exam-row-sub">${(ex.moduleIds || []).length} mod(s) • ${dayLabel}</div>
                      </div>
                      <button class="exam-del-x" data-del-exam="${ex.id}" title="Remove exam">✕</button>
                    </div>
                  `;
                }).join('')}
              </div>
            ` : `
              <div style="text-align:center;padding:10px 4px;">
                <p class="muted mb-12">No exams added yet.</p>
                <button class="pill-btn pill-btn-purple" id="emptyRailAddExam">+ Add Upcoming Exam</button>
              </div>
            `}
          </div>

          <div class="card">
            <div class="card-title-row">
              <div class="card-title-left"><span class="card-title-icon">🎯</span> Study Goal</div>
              <button class="view-details-link" id="editGoalBtn">Edit</button>
            </div>
            <div class="goal-layout">
              ${buildGoalRingSvg(ov.goalPct)}
              <div class="goal-copy">${goalText}</div>
            </div>
          </div>

          <div class="quote-card" id="quoteCard" title="Click for a new random quote">
            <div class="quote-card-content">
              <div class="quote-mark">“</div>
              <div class="quote-text">${esc(quote.text)}</div>
              <div class="quote-author">— ${esc(quote.author)}</div>
            </div>
            <svg class="quote-campus-svg" viewBox="0 0 300 100" preserveAspectRatio="xMaxYMax slice" aria-hidden="true">
              <!-- Minimal HITK Main Building Silhouette (Flanking Wings + 4 Ribbon Glass Bands + Portico) -->
              <rect x="132" y="44" width="38" height="56" class="qc-wall"/>
              <rect x="132" y="39" width="38" height="7" class="qc-glass"/>
              <rect x="170" y="28" width="90" height="72" class="qc-wall"/>
              <rect x="179" y="36" width="72" height="5.5" rx="1" class="qc-glass"/>
              <rect x="179" y="45" width="72" height="5.5" rx="1" class="qc-glass"/>
              <rect x="179" y="54" width="72" height="5.5" rx="1" class="qc-glass"/>
              <rect x="179" y="63" width="72" height="5.5" rx="1" class="qc-glass"/>
              <rect x="260" y="44" width="40" height="56" class="qc-wall"/>
              <rect x="260" y="39" width="40" height="7" class="qc-glass"/>
              <!-- Central Atrium & Portico -->
              <rect x="200" y="73" width="30" height="15" class="qc-glass"/>
              <rect x="194" y="83" width="42" height="5" rx="1" class="qc-portico"/>
              <rect x="197" y="88" width="4" height="12" class="qc-portico"/>
              <rect x="229" y="88" width="4" height="12" class="qc-portico"/>
              <!-- Subtle Palm Silhouette -->
              <path d="M122 100 Q124 84 121 72 M121 72 Q113 69 109 74 M121 72 Q129 69 133 74" fill="none" stroke="rgba(255,255,255,0.22)" stroke-width="1.6" stroke-linecap="round"/>
            </svg>
          </div>
        </aside>
      </div>
    `;

    // Wire Dashboard Controls
    $('#railAddExamBtn').addEventListener('click', () => openExamModal());
    $('#editGoalBtn').addEventListener('click', openGoalModal);
    const emptyRail = $('#emptyRailAddExam');
    if (emptyRail) emptyRail.addEventListener('click', () => openExamModal());

    $('#modBreakdownSubSelect').addEventListener('change', (e) => {
      modBreakdownSubject = e.target.value;
      renderDashboard(vc);
    });

    vc.querySelectorAll('[data-chart-range]').forEach(btn => {
      btn.addEventListener('click', () => {
        studyChartRange = btn.dataset.chartRange;
        activeChartIdx = null;
        renderDashboard(vc);
      });
    });

    vc.querySelectorAll('[data-chart-pt]').forEach(dot => {
      dot.addEventListener('mouseenter', () => {
        activeChartIdx = Number(dot.dataset.chartPt);
        renderDashboard(vc);
      });
    });

    vc.querySelectorAll('[data-open-subject]').forEach(card => {
      card.addEventListener('click', (e) => {
        if (e.target.closest('[data-continue-mod]')) return;
        navigate(`subject:${card.dataset.openSubject}`, 'syllabus');
      });
    });

    vc.querySelectorAll('[data-continue-mod]').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const [sid, mid] = btn.dataset.continueMod.split('|');
        addModuleToFocusQueue(sid, mid, true);
      });
    });

    vc.querySelectorAll('[data-del-exam]').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        state.upcomingExams = state.upcomingExams.filter(x => x.id !== btn.dataset.delExam);
        saveState();
        showToast('Exam removed.');
        renderDashboard(vc);
      });
    });

    vc.querySelectorAll('[data-study-exam]').forEach(row => {
      row.addEventListener('click', (e) => {
        if (e.target.closest('[data-del-exam]')) return;
        const ex = state.upcomingExams.find(x => x.id === row.dataset.studyExam);
        if (!ex) return;
        [...ex.moduleIds].reverse().forEach(mid => {
          if (!state.focusQueue.some(q => q.subjectId === ex.subjectId && q.moduleId === mid)) {
            state.focusQueue.unshift({ subjectId: ex.subjectId, moduleId: mid });
          }
        });
        saveState();
        showToast(`Loaded ${ex.name} module(s) into Study a Module!`);
        navigate('focus');
      });
    });

    $('#quoteCard').addEventListener('click', () => {
      pickNextRandomQuote();
      renderDashboard(vc);
    });
  }

  // ---------------------------------------------------------
  // 2. STUDY A MODULE (Focus & Pomodoro)
  // ---------------------------------------------------------
  function formatTime(sec) {
    const m = String(Math.floor(sec / 60)).padStart(2, '0');
    const s = String(sec % 60).padStart(2, '0');
    return `${m}:${s}`;
  }

  function startStopPomo() {
    if (pomo.running) {
      clearInterval(pomo.timerId);
      pomo.running = false;
      document.title = "CSBS 4th Sem — Heritage Institute of Technology, Kolkata";
    } else {
      pomo.running = true;
      pomo.timerId = setInterval(() => {
        pomo.remaining--;
        if (pomo.remaining <= 0) {
          clearInterval(pomo.timerId);
          pomo.running = false;
          playChime();
          if (pomo.mode === 'focus') {
            state.pomodoroSessions++;
            logStudyMinutes(pomo.focusMins);
            showToast(`🎉 Focus sprint done! +${pomo.focusMins} mins logged.`);
            pomo.mode = 'break';
            pomo.remaining = pomo.breakMins * 60;
          } else {
            showToast('Break over! Ready for the next sprint.');
            pomo.mode = 'focus';
            pomo.remaining = pomo.focusMins * 60;
          }
          document.title = "CSBS 4th Sem — Heritage Institute of Technology, Kolkata";
        } else {
          document.title = `(${formatTime(pomo.remaining)}) CSBS 4th Sem`;
        }
        const disp = $('#pomoDisplay');
        if (disp) disp.textContent = formatTime(pomo.remaining);
        if (!pomo.running && currentView === 'focus') renderFocus($('#viewContainer'));
      }, 1000);
    }
    if (currentView === 'focus') renderFocus($('#viewContainer'));
  }

  function renderFocus(vc) {
    setHeader('Study a Module', 'Select a Module → Clear Prerequisites → Watch Videos → Unlock Topic PYQs & Module Group-A MCQs');
    const selSub = getSubject(focusSelSubject) || STUDY_DATA.subjects[0];
    if (!selSub.modules.some(m => m.id === focusSelModule)) {
      focusSelModule = selSub.modules[0].id;
    }

    vc.innerHTML = `
      <div class="focus-layout">
        <div class="card sticky-timer" style="text-align:center;">
          <div class="flex-row" style="justify-content:center;">
            <button class="btn btn-sm ${pomo.mode === 'focus' ? 'btn-primary' : 'btn-secondary'}" id="pomoFocusTab">Focus (${pomo.focusMins}m)</button>
            <button class="btn btn-sm ${pomo.mode === 'break' ? 'btn-primary' : 'btn-secondary'}" id="pomoBreakTab">Break (${pomo.breakMins}m)</button>
          </div>
          <div class="timer-display" id="pomoDisplay">${formatTime(pomo.remaining)}</div>
          <div class="flex-row" style="justify-content:center;margin-bottom:14px;">
            <button class="btn btn-primary" id="pomoToggleBtn">${pomo.running ? '⏸ Pause' : '▶ Start'}</button>
            <button class="btn btn-secondary" id="pomoResetBtn">↺ Reset</button>
          </div>
          <div class="flex-row" style="justify-content:center;">
            <button class="btn btn-ghost btn-xs" data-preset="25,5">25 / 5</button>
            <button class="btn btn-ghost btn-xs" data-preset="50,10">50 / 10</button>
            <button class="btn btn-ghost btn-xs" data-preset="15,3">15 / 3</button>
          </div>
          <div class="mt-12">
            <button class="btn btn-ghost btn-xs" id="quickLog30Btn">+ Quick Log 30m Study</button>
          </div>
          <p class="muted mt-12">Today: <strong>${getTodayMinutes()}m</strong> • Total: <strong>${(state.studyMinutes / 60).toFixed(1)}h</strong></p>
          <hr style="border:none;border-top:1px solid var(--border);margin:14px 0;" />
          <p class="muted" style="text-align:left;font-size:0.78rem;">
            💡 <strong>How Unlocks Work:</strong><br/>
            • Finish a <strong>topic</strong> → unlocks its descriptive PYQ question(s) &amp; auto-syncs <strong>Complete Syllabus</strong>.<br/>
            • Finish <strong>all topics in the module</strong> → unlocks interactive <strong>Group-A MCQs</strong>!
          </p>
        </div>

        <div>
          <div class="card mb-12">
            <h3 class="mb-12">📋 Add a Module to Your Study Queue</h3>
            <div class="flex-row">
              <select id="focusSubjectSelect" style="flex:1;min-width:165px;">
                ${STUDY_DATA.subjects.map(s => `<option value="${s.id}" ${s.id === selSub.id ? 'selected' : ''}>${s.icon} ${esc(s.code)} — ${esc(s.short)}</option>`).join('')}
              </select>
              <select id="focusModuleSelect" style="flex:2;min-width:220px;">
                ${selSub.modules.map(m => `<option value="${m.id}" ${m.id === focusSelModule ? 'selected' : ''}>${esc(m.name)}</option>`).join('')}
              </select>
              <button class="btn btn-primary" id="addModuleQueueBtn">+ Add Module</button>
            </div>
          </div>

          <div id="focusQueueContainer">
            ${state.focusQueue.length ? state.focusQueue.map(entry => renderFocusModuleCard(entry)).join('') : `
              <div class="card" style="text-align:center;padding:34px;">
                <h3>No modules in your Study Queue yet</h3>
                <p class="muted mt-12">Pick any Subject &amp; Module above and click <strong>+ Add Module</strong> to start studying!</p>
              </div>
            `}
          </div>
        </div>
      </div>
    `;

    $('#pomoToggleBtn').addEventListener('click', startStopPomo);
    $('#pomoResetBtn').addEventListener('click', () => {
      clearInterval(pomo.timerId); pomo.running = false;
      pomo.remaining = (pomo.mode === 'focus' ? pomo.focusMins : pomo.breakMins) * 60;
      renderFocus(vc);
    });
    $('#pomoFocusTab').addEventListener('click', () => {
      clearInterval(pomo.timerId); pomo.running = false; pomo.mode = 'focus'; pomo.remaining = pomo.focusMins * 60; renderFocus(vc);
    });
    $('#pomoBreakTab').addEventListener('click', () => {
      clearInterval(pomo.timerId); pomo.running = false; pomo.mode = 'break'; pomo.remaining = pomo.breakMins * 60; renderFocus(vc);
    });
    vc.querySelectorAll('[data-preset]').forEach(b => b.addEventListener('click', () => {
      const [f, br] = b.dataset.preset.split(',').map(Number);
      clearInterval(pomo.timerId); pomo.running = false; pomo.focusMins = f; pomo.breakMins = br; pomo.mode = 'focus'; pomo.remaining = f * 60;
      renderFocus(vc);
    }));
    $('#quickLog30Btn').addEventListener('click', () => {
      logStudyMinutes(30);
      showToast('🔥 Logged +30 mins! Updated Streak Calendar & Study Graphs.');
      renderFocus(vc);
    });

    $('#focusSubjectSelect').addEventListener('change', (e) => {
      focusSelSubject = e.target.value;
      focusSelModule = getSubject(focusSelSubject).modules[0].id;
      renderFocus(vc);
    });
    $('#focusModuleSelect').addEventListener('change', (e) => { focusSelModule = e.target.value; });
    $('#addModuleQueueBtn').addEventListener('click', () => {
      addModuleToFocusQueue(focusSelSubject, focusSelModule, false);
      renderFocus(vc);
    });

    vc.querySelectorAll('[data-remove-mod]').forEach(btn => btn.addEventListener('click', () => {
      const [sid, mid] = btn.dataset.removeMod.split('|');
      state.focusQueue = state.focusQueue.filter(x => !(x.subjectId === sid && x.moduleId === mid));
      saveState();
      renderFocus(vc);
    }));

    vc.querySelectorAll('[data-pomo-topic]').forEach(cb => cb.addEventListener('change', (e) => {
      e.stopPropagation();
      setTopicDone(cb.dataset.pomoTopic, cb.checked, true);
      renderFocus(vc);
    }));
    vc.querySelectorAll('[data-pomo-row]').forEach(row => row.addEventListener('click', (e) => {
      if (e.target.tagName === 'INPUT' || e.target.closest('a') || e.target.closest('button')) return;
      const tid = row.dataset.pomoRow;
      setTopicDone(tid, !state.doneTopics[tid], true);
      renderFocus(vc);
    }));

    vc.querySelectorAll('[data-toggle-q]').forEach(hdr => hdr.addEventListener('click', (e) => {
      if (e.target.tagName === 'INPUT' || e.target.closest('a')) return;
      const qid = hdr.dataset.toggleQ;
      if (hdr.dataset.locked === '1') {
        showToast('🔒 Complete the linked topic above first to unlock this question!');
        return;
      }
      openQuestionIds[qid] = !openQuestionIds[qid];
      renderFocus(vc);
    }));
    vc.querySelectorAll('[data-show-sol]').forEach(btn => btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const qid = btn.dataset.showSol;
      shownSolutionIds[qid] = !shownSolutionIds[qid];
      renderFocus(vc);
    }));
    vc.querySelectorAll('[data-mark-q-solved]').forEach(cb => cb.addEventListener('change', (e) => {
      e.stopPropagation();
      state.solvedQuestions[cb.dataset.markQSolved] = cb.checked;
      saveState();
      renderFocus(vc);
    }));

    vc.querySelectorAll('[data-ga-opt]').forEach(btn => btn.addEventListener('click', () => {
      const [gaId, optIdxStr] = btn.dataset.gaOpt.split('|');
      state.groupAAnswers[gaId] = parseInt(optIdxStr, 10);
      saveState();
      renderFocus(vc);
    }));
    vc.querySelectorAll('[data-ga-retry]').forEach(btn => btn.addEventListener('click', () => {
      delete state.groupAAnswers[btn.dataset.gaRetry];
      saveState();
      renderFocus(vc);
    }));
    vc.querySelectorAll('[data-ga-reset-mod]').forEach(btn => btn.addEventListener('click', () => {
      const [sid, mid] = btn.dataset.gaResetMod.split('|');
      const m = getModule(sid, mid);
      if (m) (m.groupAQuestions || []).forEach(g => delete state.groupAAnswers[g.id]);
      saveState();
      showToast('Module Group-A MCQs reset!');
      renderFocus(vc);
    }));
  }

  function renderFocusModuleCard(entry) {
    const sub = getSubject(entry.subjectId);
    const mod = getModule(entry.subjectId, entry.moduleId);
    if (!sub || !mod) return '';

    const prereqItems = (mod.prereqs || []).map(pid => TOPIC_MAP[pid]).filter(Boolean);
    const pendingPrereqs = prereqItems.filter(p => !state.doneTopics[p.id]);

    const doneTopics = mod.topics.filter(t => state.doneTopics[t.id]).length;
    const topicPct = mod.topics.length ? Math.round((doneTopics / mod.topics.length) * 100) : 0;
    const modComplete = isModuleCompleted(mod);

    const descQs = mod.questions || [];
    const unlockedDesc = descQs.filter(q => state.doneTopics[q.topicId]).length;

    const gaQs = mod.groupAQuestions || [];
    const unlockedGA = modComplete ? gaQs.length : 0;
    const totalUnlocked = unlockedDesc + unlockedGA;
    const totalQs = descQs.length + gaQs.length;
    const gaCorrect = gaQs.filter(g => state.groupAAnswers[g.id] === g.ans).length;
    const gaAnswered = gaQs.filter(g => state.groupAAnswers[g.id] !== undefined).length;

    return `
      <div class="queue-module-card">
        <div class="space-between">
          <div>
            <div class="flex-row" style="margin-bottom:4px;">
              <span class="badge badge-code">${esc(sub.code)} • ${esc(sub.short)}</span>
              <span class="badge ${totalUnlocked === totalQs ? 'badge-green' : 'badge-med'}">🔓 ${totalUnlocked} / ${totalQs} Questions Unlocked</span>
              <span class="badge ${modComplete ? 'badge-green' : 'badge-low'}">${doneTopics}/${mod.topics.length} Topics</span>
            </div>
            <h3>${sub.icon} ${esc(mod.name)}</h3>
          </div>
          <button class="btn btn-ghost btn-xs" data-remove-mod="${sub.id}|${mod.id}">✕ Remove</button>
        </div>

        <div class="mt-12 mb-12">${renderFillBar(topicPct, `${topicPct}%`)}</div>

        ${prereqItems.length ? (
          pendingPrereqs.length ? `
            <div class="prereq-box">
              <div class="space-between mb-12">
                <strong style="color:var(--orange);">⚠️ Prerequisites Not Done Yet (${pendingPrereqs.length} remaining — Complete One by One First!)</strong>
                <span class="badge badge-prereq">Auto-Detected</span>
              </div>
              ${pendingPrereqs.map((p, idx) => `
                <div class="topic-row clickable" data-pomo-row="${p.id}">
                  <input type="checkbox" data-pomo-topic="${p.id}" ${state.doneTopics[p.id] ? 'checked' : ''} />
                  <div class="topic-main">
                    <div class="space-between">
                      <span class="topic-title">${idx + 1}. ${esc(p.title)}</span>
                      <span class="badge badge-prereq">Prereq</span>
                    </div>
                    ${p.note ? `<div class="topic-note">${esc(p.note)}</div>` : ''}
                    ${renderYtChips(p.videos, '▶ Watch Prereq:')}
                  </div>
                </div>
              `).join('')}
            </div>
          ` : `
            <div class="prereq-ok-banner">
              ✅ All ${prereqItems.length} prerequisite topic${prereqItems.length > 1 ? 's' : ''} for ${esc(mod.shortName)} completed!
            </div>
          `
        ) : ''}

        <div class="mt-12">
          <div class="space-between mb-12">
            <h4>📚 Module Topics &amp; YouTube Videos</h4>
            <span class="muted">Finish topics to unlock PYQs • Finish all ${mod.topics.length} to unlock Group-A MCQs</span>
          </div>
          ${mod.topics.map((t, i) => {
            const isDone = !!state.doneTopics[t.id];
            const linkedQs = descQs.filter(q => q.topicId === t.id).length;
            return `
              <div class="topic-row clickable ${isDone ? 'done' : ''}" data-pomo-row="${t.id}">
                <input type="checkbox" data-pomo-topic="${t.id}" ${isDone ? 'checked' : ''} />
                <div class="topic-main">
                  <div class="space-between">
                    <span class="topic-title">${i + 1}. ${esc(t.title)}</span>
                    <div class="flex-row" style="gap:5px;">
                      ${linkedQs ? `<span class="badge ${isDone ? 'badge-green' : 'badge-low'}">${isDone ? '🔓' : '🔒'} ${linkedQs} Q${linkedQs > 1 ? 's' : ''}</span>` : ''}
                      ${priorityBadge(t.priority)}
                    </div>
                  </div>
                  <div class="topic-note">${esc(t.note)}</div>
                  ${renderYtChips(t.videos, '▶')}
                </div>
              </div>
            `;
          }).join('')}
        </div>

        <div class="questions-section">
          <div class="space-between mb-12">
            <h4>📝 Descriptive PYQ Questions (${unlockedDesc} of ${descQs.length} Unlocked)</h4>
            <span class="muted">Click unlocked question → click <strong>Show Solution</strong></span>
          </div>

          ${descQs.map((q, idx) => {
            const unlocked = !!state.doneTopics[q.topicId];
            const isOpen = !!openQuestionIds[q.id];
            const solShown = !!shownSolutionIds[q.id];
            const isSolved = !!state.solvedQuestions[q.id];
            const reqTopic = TOPIC_MAP[q.topicId];

            if (!unlocked) {
              return `
                <div class="question-card locked">
                  <div class="question-header" data-toggle-q="${q.id}" data-locked="1">
                    <div>
                      <strong>🔒 Question ${idx + 1} (Locked)</strong>
                      <div class="muted">Complete topic: <em>"${esc(reqTopic ? reqTopic.title : q.topicId)}"</em> above to unlock</div>
                    </div>
                    <span class="badge badge-low">${esc(q.year)} • ${q.marks}M</span>
                  </div>
                </div>
              `;
            }

            return `
              <div class="question-card unlocked">
                <div class="question-header" data-toggle-q="${q.id}" data-locked="0">
                  <div class="flex-row" style="gap:8px;">
                    <input type="checkbox" data-mark-q-solved="${q.id}" ${isSolved ? 'checked' : ''} title="Mark as practiced" style="width:17px;height:17px;accent-color:var(--green);cursor:pointer;" />
                    <div>
                      <strong>🔓 Q${idx + 1}: ${esc(q.question.split('\n')[0].slice(0, 92))}${q.question.length > 92 ? '…' : ''}</strong>
                      <div class="muted">Topic: ${esc(reqTopic ? reqTopic.title : '')} ${isSolved ? '• ✅ Practiced' : ''}</div>
                    </div>
                  </div>
                  <div class="flex-row" style="gap:6px;">
                    <span class="badge badge-code">${esc(q.year)} • ${q.marks}M</span>
                    <span class="badge badge-med">${isOpen ? '▲ Collapse' : '▼ Open'}</span>
                  </div>
                </div>

                ${isOpen ? `
                  <div class="question-body">
                    <div class="question-prompt">${esc(q.question)}</div>
                    <div class="flex-row">
                      <button class="btn btn-sm ${solShown ? 'btn-secondary' : 'btn-primary'}" data-show-sol="${q.id}">
                        ${solShown ? '🙈 Hide Solution' : '👁️ Show Solution'}
                      </button>
                      ${!solShown ? '<span class="muted">Solution hidden — attempt it first!</span>' : ''}
                    </div>

                    ${solShown ? `
                      <div class="solution-box">
                        <div class="space-between mb-12">
                          <strong style="color:var(--green);">✅ Step-by-Step Exam Solution</strong>
                          <span class="badge badge-green">Solution Revealed</span>
                        </div>
                        <div class="solution-text">${esc(q.solution)}</div>
                        <div class="mt-12">
                          <div class="muted" style="margin-bottom:4px;font-weight:600;">📺 YouTube Video Solving This / Similar Question:</div>
                          ${renderYtChips(q.videos, '▶ Video Solution:')}
                        </div>
                      </div>
                    ` : ''}
                  </div>
                ` : ''}
              </div>
            `;
          }).join('')}
        </div>

        <div class="group-a-block">
          <div class="space-between mb-12">
            <h4>⚡ Group-A Exam MCQs (${unlockedGA} of ${gaQs.length} Unlocked${modComplete ? ` • Score: ${gaCorrect}/${gaAnswered}` : ''})</h4>
            ${modComplete && gaAnswered > 0 ? `<button class="btn btn-ghost btn-xs" data-ga-reset-mod="${sub.id}|${mod.id}">↺ Reset MCQs</button>` : ''}
          </div>

          ${!modComplete ? `
            <div class="question-card locked">
              <div class="question-header" style="cursor:default;">
                <div>
                  <strong>🔒 ${gaQs.length} Group-A PYQ MCQs Locked</strong>
                  <div class="muted">Complete ALL topics in <strong>${esc(mod.shortName)}</strong> (${doneTopics}/${mod.topics.length} done, ${mod.topics.length - doneTopics} left) to unlock Group-A MCQs!</div>
                </div>
                <span class="badge badge-low">Module Reward</span>
              </div>
            </div>
          ` : gaQs.map((gq, gIdx) => {
            const sel = state.groupAAnswers[gq.id];
            const answered = sel !== undefined;
            const isRight = answered && sel === gq.ans;

            return `
              <div class="mcq-card">
                <div class="space-between">
                  <span class="badge badge-code">Group-A MCQ ${gIdx + 1} • ${esc(gq.year)}</span>
                  ${answered ? `<button class="btn btn-ghost btn-xs" data-ga-retry="${gq.id}">↺ Retry</button>` : '<span class="muted">Click an option</span>'}
                </div>
                <div class="mcq-q">${esc(gq.q)}</div>
                <div>
                  ${gq.options.map((opt, oi) => {
                    let cls = 'quiz-option';
                    if (answered) {
                      if (oi === gq.ans) cls += ' correct';
                      else if (oi === sel) cls += ' wrong';
                    }
                    return `<button class="${cls}" data-ga-opt="${gq.id}|${oi}" ${answered ? 'disabled' : ''}><strong>${String.fromCharCode(65 + oi)}.</strong> ${esc(opt)}</button>`;
                  }).join('')}
                </div>

                ${answered ? (isRight ? `
                  <div class="exp-short-box">
                    <div class="exp-title" style="color:var(--green);">✅ Correct! Quick Explanation</div>
                    <div>${esc(gq.shortExp)}</div>
                  </div>
                ` : `
                  <div class="exp-long-box">
                    <div class="exp-title" style="color:#f87171;">❌ Wrong Answer — Detailed Topic Explanation (Correct: ${String.fromCharCode(65 + gq.ans)})</div>
                    <div>${esc(gq.longExp)}</div>
                  </div>
                `) : ''}
              </div>
            `;
          }).join('')}
        </div>
      </div>
    `;
  }

  // ---------------------------------------------------------
  // 3. COMPLETE SYLLABUS CHECKLIST
  // ---------------------------------------------------------
  function renderCompleteSyllabus(vc) {
    const ov = getOverallStats();
    setHeader('Complete Syllabus Checklist', `Clickable topic-wise To-Do list • ${ov.doneTopics}/${ov.totalTopics} topics completed (auto-synced with Pomodoro)`);
    const filteredSubjects = csSubjectFilter === 'ALL'
      ? STUDY_DATA.subjects
      : STUDY_DATA.subjects.filter(s => s.id === csSubjectFilter);

    vc.innerHTML = `
      <div class="card mb-12">
        <div class="flex-row mb-12">
          <button class="btn btn-xs ${csSubjectFilter === 'ALL' ? 'btn-primary' : 'btn-secondary'}" data-cs-sub="ALL">All 6 Subjects</button>
          ${STUDY_DATA.subjects.map(s => `
            <button class="btn btn-xs ${csSubjectFilter === s.id ? 'btn-primary' : 'btn-secondary'}" data-cs-sub="${s.id}">${s.icon} ${esc(s.short)}</button>
          `).join('')}
        </div>
        <div class="flex-row">
          <select id="csStatusSel">
            <option value="ALL" ${csStatusFilter === 'ALL' ? 'selected' : ''}>Status: All Topics</option>
            <option value="PENDING" ${csStatusFilter === 'PENDING' ? 'selected' : ''}>⏳ Pending Only</option>
            <option value="DONE" ${csStatusFilter === 'DONE' ? 'selected' : ''}>✅ Completed Only</option>
          </select>
          <select id="csPrioritySel">
            <option value="ALL" ${csPriorityFilter === 'ALL' ? 'selected' : ''}>Priority: All</option>
            <option value="MUST" ${csPriorityFilter === 'MUST' ? 'selected' : ''}>🔥 MUST DO Only</option>
            <option value="PREREQ" ${csPriorityFilter === 'PREREQ' ? 'selected' : ''}>⚠️ Prerequisites Only</option>
          </select>
        </div>
      </div>

      ${filteredSubjects.map(sub => {
        const st = getSubjectStats(sub);
        const prereqs = (sub.prereqTopics || []).filter(p => {
          const isDone = !!state.doneTopics[p.id];
          if (csStatusFilter === 'PENDING' && isDone) return false;
          if (csStatusFilter === 'DONE' && !isDone) return false;
          if (csPriorityFilter === 'MUST') return false;
          return true;
        });

        const renderedModules = sub.modules.map(mod => {
          if (csPriorityFilter === 'PREREQ') return '';
          const topics = mod.topics.filter(t => {
            const isDone = !!state.doneTopics[t.id];
            if (csStatusFilter === 'PENDING' && isDone) return false;
            if (csStatusFilter === 'DONE' && !isDone) return false;
            if (csPriorityFilter === 'MUST' && t.priority !== 'MUST') return false;
            return true;
          });
          if (!topics.length) return '';
          const modDone = mod.topics.filter(t => state.doneTopics[t.id]).length;
          return `
            <div style="margin-top:14px;">
              <div class="space-between mb-12" style="padding:6px 0;border-bottom:1px solid var(--border);">
                <div>
                  <strong>${esc(mod.name)}</strong>
                  <span class="badge badge-code" style="margin-left:8px;">${modDone}/${mod.topics.length} done</span>
                </div>
                <button class="btn btn-ghost btn-xs" data-send-pomo="${sub.id}|${mod.id}">⏱️ Study in Pomodoro</button>
              </div>
              ${topics.map(t => {
                const isDone = !!state.doneTopics[t.id];
                const fromPomo = !!state.doneFromPomodoro[t.id];
                return `
                  <div class="topic-row clickable ${isDone ? 'done' : ''}" data-cs-row="${t.id}">
                    <input type="checkbox" data-cs-chk="${t.id}" ${isDone ? 'checked' : ''} />
                    <div class="topic-main">
                      <div class="space-between">
                        <span class="topic-title">${esc(t.title)}</span>
                        <div class="flex-row" style="gap:5px;">
                          ${isDone && fromPomo ? '<span class="badge badge-green">⏱️ Done in Pomodoro</span>' : ''}
                          ${priorityBadge(t.priority)}
                        </div>
                      </div>
                      <div class="topic-note">${esc(t.note)}</div>
                    </div>
                  </div>
                `;
              }).join('')}
            </div>
          `;
        }).join('');

        if (!prereqs.length && !renderedModules.trim()) return '';

        return `
          <div class="card module-card">
            <div class="space-between mb-12">
              <h3>${sub.icon} ${esc(sub.code)} — ${esc(sub.name)}</h3>
              <span class="badge badge-code">${st.done}/${st.total} (${st.pct}%)</span>
            </div>
            <div class="mb-12">${renderFillBar(st.pct, `${st.pct}%`)}</div>

            ${prereqs.length ? `
              <div class="mb-12">
                <div class="muted" style="font-weight:700;margin-bottom:6px;">⚠️ Step 0 Prerequisites</div>
                ${prereqs.map(p => {
                  const isDone = !!state.doneTopics[p.id];
                  const fromPomo = !!state.doneFromPomodoro[p.id];
                  return `
                    <div class="topic-row clickable ${isDone ? 'done' : ''}" data-cs-row="${p.id}">
                      <input type="checkbox" data-cs-chk="${p.id}" ${isDone ? 'checked' : ''} />
                      <div class="topic-main">
                        <div class="space-between">
                          <span class="topic-title">${esc(p.title)}</span>
                          <div class="flex-row" style="gap:5px;">
                            ${isDone && fromPomo ? '<span class="badge badge-green">⏱️ Done in Pomodoro</span>' : ''}
                            ${priorityBadge('PREREQ')}
                          </div>
                        </div>
                        <div class="topic-note">${esc(p.note)}</div>
                      </div>
                    </div>
                  `;
                }).join('')}
              </div>
            ` : ''}

            ${renderedModules}
          </div>
        `;
      }).join('') || '<div class="card"><p class="muted">No syllabus items match the active filters.</p></div>'}
    `;

    vc.querySelectorAll('[data-cs-sub]').forEach(b => b.addEventListener('click', () => {
      csSubjectFilter = b.dataset.csSub;
      renderCompleteSyllabus(vc);
    }));
    $('#csStatusSel').addEventListener('change', (e) => { csStatusFilter = e.target.value; renderCompleteSyllabus(vc); });
    $('#csPrioritySel').addEventListener('change', (e) => { csPriorityFilter = e.target.value; renderCompleteSyllabus(vc); });

    vc.querySelectorAll('[data-cs-chk]').forEach(cb => cb.addEventListener('change', (e) => {
      e.stopPropagation();
      setTopicDone(cb.dataset.csChk, cb.checked, false);
      renderCompleteSyllabus(vc);
    }));
    vc.querySelectorAll('[data-cs-row]').forEach(row => row.addEventListener('click', (e) => {
      if (e.target.tagName === 'INPUT' || e.target.closest('a') || e.target.closest('button')) return;
      const tid = row.dataset.csRow;
      setTopicDone(tid, !state.doneTopics[tid], false);
      renderCompleteSyllabus(vc);
    }));
    vc.querySelectorAll('[data-send-pomo]').forEach(btn => btn.addEventListener('click', () => {
      const [sid, mid] = btn.dataset.sendPomo.split('|');
      addModuleToFocusQueue(sid, mid, true);
    }));
  }

  // ---------------------------------------------------------
  // 4. SUBJECT HUB
  // ---------------------------------------------------------
  function renderSubject(vc, sub) {
    if (!sub) return navigate('dashboard');
    const st = getSubjectStats(sub);
    setHeader(`${sub.icon} ${sub.name}`, `${sub.code} • ${sub.credits} Credits • ${sub.examPattern}`);

    vc.innerHTML = `
      <div class="space-between mb-12">
        <div class="flex-row">
          <button class="btn btn-ghost btn-xs" data-view="dashboard">← Back to Dashboard</button>
          <button class="btn btn-primary btn-xs" id="subAddExamBtn">📅 + Add Exam</button>
        </div>
        <div style="min-width:200px;">${renderFillBar(st.pct, `${st.pct}% (${st.done}/${st.total})`)}</div>
      </div>

      <div class="tabs">
        <button class="tab-btn ${currentSubjectTab === 'syllabus' ? 'active' : ''}" data-subtab="syllabus">✅ Syllabus &amp; Checklist</button>
        <button class="tab-btn ${currentSubjectTab === 'pyq' ? 'active' : ''}" data-subtab="pyq">🎯 PYQ Repeat Radar</button>
        <button class="tab-btn ${currentSubjectTab === 'videos' ? 'active' : ''}" data-subtab="videos">▶️ YouTube Playlist (${st.watched}/${st.totalVideos})</button>
        <button class="tab-btn ${currentSubjectTab === 'formulas' ? 'active' : ''}" data-subtab="formulas">📌 Formula Cheat Sheet</button>
        <button class="tab-btn ${currentSubjectTab === 'notes' ? 'active' : ''}" data-subtab="notes">📝 My Notes</button>
      </div>

      <div id="subjectTabBody"></div>
    `;

    $('#subAddExamBtn').addEventListener('click', () => openExamModal(sub.id));
    vc.querySelectorAll('[data-subtab]').forEach(btn => {
      btn.addEventListener('click', () => { currentSubjectTab = btn.dataset.subtab; renderSubject(vc, sub); });
    });

    const body = $('#subjectTabBody');

    if (currentSubjectTab === 'syllabus') {
      body.innerHTML = `
        <div class="flex-row mb-12">
          <button class="btn btn-sm ${syllabusFilter === 'ALL' ? 'btn-primary' : 'btn-secondary'}" data-sfilter="ALL">All Topics</button>
          <button class="btn btn-sm ${syllabusFilter === 'MUST' ? 'btn-primary' : 'btn-secondary'}" data-sfilter="MUST">🔥 MUST DO Only</button>
          <button class="btn btn-sm ${syllabusFilter === 'PENDING' ? 'btn-primary' : 'btn-secondary'}" data-sfilter="PENDING">⏳ Pending Only</button>
        </div>
        ${sub.modules.map(mod => {
          const filtered = mod.topics.filter(t => {
            if (syllabusFilter === 'MUST') return t.priority === 'MUST';
            if (syllabusFilter === 'PENDING') return !state.doneTopics[t.id];
            return true;
          });
          if (!filtered.length) return '';
          const modDone = mod.topics.filter(t => state.doneTopics[t.id]).length;
          return `
            <div class="card module-card">
              <div class="module-head">
                <h3>${esc(mod.name)}</h3>
                <div class="flex-row">
                  <span class="badge badge-code">${modDone}/${mod.topics.length} done</span>
                  <button class="btn btn-secondary btn-xs" data-sub-pomo="${sub.id}|${mod.id}">⏱️ Study in Pomodoro</button>
                </div>
              </div>
              ${filtered.map(t => {
                const isDone = !!state.doneTopics[t.id];
                return `
                  <div class="topic-row clickable ${isDone ? 'done' : ''}" data-sub-row="${t.id}">
                    <input type="checkbox" data-topic="${t.id}" ${isDone ? 'checked' : ''} />
                    <div class="topic-main">
                      <div class="space-between">
                        <span class="topic-title">${esc(t.title)}</span>
                        <div class="flex-row" style="gap:5px;">
                          ${isDone && state.doneFromPomodoro[t.id] ? '<span class="badge badge-green">⏱️ Done in Pomodoro</span>' : ''}
                          ${priorityBadge(t.priority)}
                        </div>
                      </div>
                      <div class="topic-note">${esc(t.note)}</div>
                      ${renderYtChips(t.videos, '▶')}
                    </div>
                  </div>
                `;
              }).join('')}
            </div>
          `;
        }).join('') || '<div class="card"><p class="muted">No topics match this filter.</p></div>'}
      `;

      body.querySelectorAll('[data-sfilter]').forEach(b => b.addEventListener('click', () => { syllabusFilter = b.dataset.sfilter; renderSubject(vc, sub); }));
      body.querySelectorAll('[data-topic]').forEach(cb => cb.addEventListener('change', (e) => { e.stopPropagation(); setTopicDone(cb.dataset.topic, cb.checked, false); renderSubject(vc, sub); }));
      body.querySelectorAll('[data-sub-row]').forEach(row => row.addEventListener('click', (e) => {
        if (e.target.tagName === 'INPUT' || e.target.closest('a') || e.target.closest('button')) return;
        const tid = row.dataset.subRow; setTopicDone(tid, !state.doneTopics[tid], false); renderSubject(vc, sub);
      }));
      body.querySelectorAll('[data-sub-pomo]').forEach(btn => btn.addEventListener('click', () => {
        const [sid, mid] = btn.dataset.subPomo.split('|'); addModuleToFocusQueue(sid, mid, true);
      }));
    } else if (currentSubjectTab === 'pyq') {
      body.innerHTML = `
        <div class="card mb-12">
          <div class="space-between mb-12">
            <h3>🔁 Exact &amp; High-Frequency Repeats (${esc(sub.pyqAnalysis.yearsCovered)})</h3>
            <button class="btn btn-sm btn-secondary" id="openSubPdfBtn">📖 Open Native PYQ Papers →</button>
          </div>
          <ul style="padding-left:20px;line-height:1.8;">
            ${sub.pyqAnalysis.exactRepeats.map(r => `<li>${esc(r)}</li>`).join('')}
          </ul>
        </div>
        <div class="card">
          <h3 class="mb-12">⏭️ Lower-Priority / Safely Deprioritizable Topics</h3>
          <ul style="padding-left:20px;line-height:1.8;color:var(--text-muted);">
            ${sub.pyqAnalysis.canAvoid.map(a => `<li>${esc(a)}</li>`).join('')}
          </ul>
        </div>
      `;
      $('#openSubPdfBtn').addEventListener('click', () => {
        vaultSubjectId = sub.id; const secs = (typeof VAULT_DATA !== 'undefined' && VAULT_DATA[sub.id]) ? VAULT_DATA[sub.id] : []; vaultSectionId = secs.length > 1 ? secs[secs.length - 1].id : 'syllabus'; vaultSearchTerm = ''; navigate('pdfs');
      });
    } else if (currentSubjectTab === 'videos') {
      body.innerHTML = `
        <div class="card mb-12">
          <h3 class="mb-12">📺 Full-Course Reference Playlists</h3>
          <div class="flex-row">
            ${sub.playlists.map(p => `<a href="${esc(p.url)}" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-sm">▶ ${esc(p.title)} (${esc(p.note)})</a>`).join('')}
          </div>
        </div>
        <div class="card">
          <h3 class="mb-12">🎯 Topic-by-Topic Curated Videos</h3>
          ${sub.videos.map(v => `
            <div class="video-row ${state.watchedVideos[v.id] ? 'done' : ''}">
              <div class="video-left">
                <input type="checkbox" data-vid="${v.id}" ${state.watchedVideos[v.id] ? 'checked' : ''} style="width:18px;height:18px;accent-color:var(--green);cursor:pointer;" />
                <div>
                  <div class="topic-title">${esc(v.title)}</div>
                  <div class="video-meta"><span class="badge badge-code">${esc(v.mod)}</span> • ${esc(v.channel)} • ⏱ ${esc(v.dur)}</div>
                </div>
              </div>
              <a href="${esc(v.url)}" target="_blank" rel="noopener noreferrer" class="btn btn-secondary btn-sm">Watch ↗</a>
            </div>
          `).join('')}
        </div>
      `;
      body.querySelectorAll('[data-vid]').forEach(cb => cb.addEventListener('change', () => {
        state.watchedVideos[cb.dataset.vid] = cb.checked; saveState(); renderSubject(vc, sub);
      }));
    } else if (currentSubjectTab === 'formulas') {
      body.innerHTML = `
        <div class="card">
          <h3 class="mb-12">📌 High-Yield Formulas, Theorems &amp; Exam Cheat Sheet</h3>
          ${sub.formulas.map(f => `
            <div class="formula-card">
              <div class="formula-title">${esc(f.title)}</div>
              <div class="formula-expr">${esc(f.expr)}</div>
            </div>
          `).join('')}
        </div>
      `;
    } else if (currentSubjectTab === 'notes') {
      const val = state.notes[sub.id] || '';
      body.innerHTML = `
        <div class="card">
          <div class="space-between mb-12">
            <h3>📝 Personal Revision Notes — ${esc(sub.short)}</h3>
            <div class="flex-row">
              <span class="muted" id="noteSaveStatus">Auto-saved</span>
              <button class="btn btn-secondary btn-sm" id="downloadNotesBtn">⬇ Download .md</button>
            </div>
          </div>
          <textarea id="subjectNotesArea" class="notes-area" placeholder="Write key points, mnemonics, doubts, or tricky numericals here...">${esc(val)}</textarea>
        </div>
      `;
      $('#subjectNotesArea').addEventListener('input', (e) => {
        state.notes[sub.id] = e.target.value; saveState(); $('#noteSaveStatus').textContent = 'Saved ✓';
      });
      $('#downloadNotesBtn').addEventListener('click', () => {
        const blob = new Blob([`# ${sub.code} - ${sub.name} Notes\n\n${state.notes[sub.id] || ''}`], { type: 'text/markdown' });
        const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = `${sub.code}_Notes.md`; a.click();
      });
    }
  }

  // ---------------------------------------------------------
  // 5. NATIVE STUDY VAULT (Projected Syllabus & PYQ Text, Tables & Diagrams)
  // ---------------------------------------------------------
  function highlightSearch(html, searchTerm) {
    if (!searchTerm) return html;
    const safeTerm = searchTerm.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    return html.replace(new RegExp(`(${safeTerm})`, 'gi'), '<mark class="doc-hl">$1</mark>');
  }

  function formatDocText(rawText, searchTerm) {
    // Extract trailing Course Outcome / Cognition tags like [(CO1)(Apply/IOCQ)] into sleek pills
    let html = esc(rawText);
    html = html.replace(/(\[\([^\]]+\)(?:\s*\([^\]]+\))*\])/g, '<span class="doc-co-tag">$1</span>');
    // Bold leading question numbers (e.g. "2. (a)", "(a)", "(i)")
    html = html.replace(/^(\d+\.\s*(?:\([a-z]\))?|\([a-z]\)|\([ivx]+\))/i, '<strong>$1</strong>');
    // Also bold any inline roman sub-part markers like "(ii)", "(iii)", "(iv)" uniformly
    html = html.replace(/(\s)(\((?:i|ii|iii|iv|v)\))(?=\s)/gi, '$1<strong>$2</strong>');
    return highlightSearch(html, searchTerm);
  }

  // Split Group-A option lines cleanly into strictly ordered (a) < (b) < (c) < (d) items
  // Preserves option text like "(d) Both (a) & (b)" without breaking it!
  function splitGroupAOptions(text) {
    const regex = /(?:^|\s)(\([a-d]\))/g;
    const valid = [];
    let lastCode = 0;
    let m;
    while ((m = regex.exec(text)) !== null) {
      const lbl = m[1];
      const chCode = lbl.charCodeAt(1);
      if (chCode > lastCode) {
        const start = m.index + (m[0].length - lbl.length);
        valid.push({ start, end: start + lbl.length, lbl });
        lastCode = chCode;
      }
    }
    if (!valid.length) return null;
    return valid.map((item, idx) => {
      const nextStart = idx + 1 < valid.length ? valid[idx + 1].start : text.length;
      return { lbl: item.lbl, body: text.slice(item.end, nextStart).trim() };
    });
  }

  function formatOptionLine(rawText, searchTerm) {
    const opts = splitGroupAOptions(rawText);
    if (!opts) return formatDocText(rawText, searchTerm);
    return opts.map(o => {
      const bodyHtml = highlightSearch(esc(o.body), searchTerm);
      return `<span class="doc-opt-item"><strong class="doc-opt-lbl">${esc(o.lbl)}</strong> <span>${bodyHtml}</span></span>`;
    }).join('');
  }

  function classifyLineClass(text, inGroupA) {
    if (/^(\d+\.\s)/.test(text)) return 'is-q';
    if (/^(\([a-d]\))/i.test(text)) return inGroupA ? 'is-opt' : 'is-subq';
    if (/^(\([ivx]+\)\s)/i.test(text)) return 'is-subq';
    if (/[{};]/.test(text) && text.length < 110) return 'is-code';
    return '';
  }

  function renderNativeBlocks(blocks, searchTerm) {
    if (!blocks || !blocks.length) {
      return '<p class="muted">No content available for this section.</p>';
    }

    const q = (searchTerm || '').trim().toLowerCase();
    let out = '';
    let i = 0;
    let inGroupA = false;

    while (i < blocks.length) {
      const b = blocks[i];

      // Group consecutive 'meta' blocks into a clean exam/syllabus banner card
      if (b.type === 'meta') {
        const metaLines = [];
        while (i < blocks.length && blocks[i].type === 'meta') {
          metaLines.push(blocks[i].text);
          i++;
        }
        out += `
          <div class="doc-meta-banner">
            ${metaLines.map(ml => `<div class="doc-meta-line">${formatDocText(ml, searchTerm)}</div>`).join('')}
          </div>
        `;
        continue;
      }

      if (b.type === 'heading') {
        inGroupA = /^Group\s*[-–]\s*A\b/i.test(b.text.trim());
        out += `<div class="doc-heading">${formatDocText(b.text, searchTerm)}</div>`;
      } else if (b.type === 'table') {
        const rows = b.rows || [];
        if (rows.length) {
          out += `
            <div class="doc-table-wrap">
              <table class="doc-table">
                <thead>
                  <tr>${rows[0].map(cell => `<th>${formatDocText(cell, searchTerm)}</th>`).join('')}</tr>
                </thead>
                <tbody>
                  ${rows.slice(1).map(r => `<tr>${r.map(cell => `<td>${formatDocText(cell, searchTerm)}</td>`).join('')}</tr>`).join('')}
                </tbody>
              </table>
            </div>
          `;
        }
      } else if (b.type === 'image') {
        out += `
          <figure class="doc-diagram-box" data-zoom-img="${esc(b.src)}">
            <img class="doc-diagram-img" src="${esc(b.src)}" alt="Exam Diagram" loading="lazy" />
            <figcaption class="doc-diagram-cap">🔍 Click diagram to zoom • Adapts automatically to HITK Night &amp; Day mode</figcaption>
          </figure>
        `;
      } else if (b.type === 'text') {
        const cls = classifyLineClass(b.text, inGroupA);
        const dimStyle = (q && !b.text.toLowerCase().includes(q)) ? 'opacity:0.45;' : '';
        const contentHtml = cls === 'is-opt'
          ? formatOptionLine(b.text, searchTerm)
          : formatDocText(b.text, searchTerm);
        out += `<div class="doc-line ${cls}" style="${dimStyle}">${contentHtml}</div>`;
      }
      i++;
    }
    return out;
  }

  function openDiagramLightbox(src) {
    lightboxOrigColors = false;
    $('#lightboxImg').src = src;
    $('#lightboxImgWrap').classList.remove('orig-colors');
    $('#lightboxColorToggle').textContent = '🎨 Original Colors';
    $('#diagramLightbox').classList.remove('hidden');
  }

  function closeDiagramLightbox() {
    $('#diagramLightbox').classList.add('hidden');
  }

  function renderPdfs(vc) {
    setHeader('Study Vault', 'Native projected Syllabus & PYQ Papers — clean text, HTML tables & theme-matched diagrams');

    const vaultMap = (typeof VAULT_DATA !== 'undefined') ? VAULT_DATA : {};
    const activeSub = getSubject(vaultSubjectId) || STUDY_DATA.subjects[0];
    const sections = vaultMap[activeSub.id] || [];
    let activeSec = sections.find(s => s.id === vaultSectionId) || sections[0];
    if (activeSec) vaultSectionId = activeSec.id;

    const diagCount = activeSec ? activeSec.blocks.filter(b => b.type === 'image').length : 0;
    const tblCount = activeSec ? activeSec.blocks.filter(b => b.type === 'table').length : 0;

    vc.innerHTML = `
      <!-- Subject Shelf (All 6 Subjects Built-In — No External PDFs Needed!) -->
      <div class="pdf-shelf-grid">
        ${STUDY_DATA.subjects.map(sub => {
          const secs = vaultMap[sub.id] || [];
          const pyqCount = secs.filter(s => s.id !== 'syllabus').length;
          const isActive = sub.id === activeSub.id;
          return `
            <div class="pdf-doc-card ${isActive ? 'active-pdf' : ''}" data-vault-sub="${sub.id}">
              <div class="subj-top">
                <span class="code-pill">${esc(sub.code)}</span>
                <span class="badge ${isActive ? 'badge-green' : 'badge-low'}">${isActive ? '● Active' : `Syllabus + ${pyqCount} PYQs`}</span>
              </div>
              <div class="pdf-doc-title">
                <span class="subj-icon-box">${sub.icon}</span>
                <span>${esc(sub.name)}</span>
              </div>
              <div class="pdf-doc-foot">
                <span>${secs.length} native documents built-in</span>
                <span class="pdf-read-pill">${isActive ? 'Reading' : 'Open →'}</span>
              </div>
            </div>
          `;
        }).join('')}
      </div>

      <!-- Native Projected Document Reader -->
      <div class="doc-reader-shell ${vaultTheaterMode ? 'theater' : ''}" id="docReaderShell">
        <div class="doc-reader-header">
          <div class="space-between">
            <div class="flex-row" style="gap:8px;">
              <span class="code-pill">${esc(activeSub.code)}</span>
              <strong style="font-size:0.96rem;">${activeSub.icon} ${esc(activeSub.name)} — ${esc(activeSec ? activeSec.title : '')}</strong>
              ${diagCount ? `<span class="badge badge-med">🖼️ ${diagCount} diagram${diagCount > 1 ? 's' : ''}</span>` : ''}
              ${tblCount ? `<span class="badge badge-low">📊 ${tblCount} table${tblCount > 1 ? 's' : ''}</span>` : ''}
            </div>

            <div class="flex-row" style="gap:6px;">
              <input type="text" id="vaultSearchInput" class="doc-search-input" placeholder="Find in paper..." value="${esc(vaultSearchTerm)}" />
              <button class="btn btn-ghost btn-xs" id="vaultFontDecBtn" title="Smaller text">A−</button>
              <button class="btn btn-ghost btn-xs" id="vaultFontIncBtn" title="Larger text">A+</button>
              <button class="btn btn-ghost btn-xs" id="vaultTheaterBtn" title="Expand fullscreen">${vaultTheaterMode ? '🗗 Exit' : '⛶ Expand'}</button>
            </div>
          </div>

          <div class="doc-tabs-strip">
            ${sections.map(sec => `
              <button class="doc-sec-tab ${sec.id === vaultSectionId ? 'active' : ''}" data-vault-sec="${sec.id}">
                ${sec.id === 'syllabus' ? '📘' : '📄'} ${esc(sec.short)}
              </button>
            `).join('')}
          </div>
        </div>

        <div class="doc-paper-body" id="docPaperBody" style="font-size:${vaultFontSize}px;">
          ${activeSec ? renderNativeBlocks(activeSec.blocks, vaultSearchTerm) : '<p class="muted">No document data found.</p>'}
        </div>
      </div>
    `;

    // Subject shelf click
    vc.querySelectorAll('[data-vault-sub]').forEach(card => card.addEventListener('click', () => {
      vaultSubjectId = card.dataset.vaultSub;
      vaultSectionId = 'syllabus';
      vaultSearchTerm = '';
      renderPdfs(vc);
      const shell = $('#docReaderShell');
      if (shell && !vaultTheaterMode) shell.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }));

    // Section tab click (Syllabus / 2022 / 2023 / 2024 / 2025 / 2026)
    vc.querySelectorAll('[data-vault-sec]').forEach(btn => btn.addEventListener('click', () => {
      vaultSectionId = btn.dataset.vaultSec;
      vaultSearchTerm = '';
      renderPdfs(vc);
    }));

    // Live in-document search (preserve cursor position cleanly)
    const vsInp = $('#vaultSearchInput');
    vsInp.addEventListener('input', (e) => {
      vaultSearchTerm = e.target.value;
      const bodyEl = $('#docPaperBody');
      if (bodyEl && activeSec) {
        bodyEl.innerHTML = renderNativeBlocks(activeSec.blocks, vaultSearchTerm);
        bodyEl.querySelectorAll('[data-zoom-img]').forEach(fig => fig.addEventListener('click', () => openDiagramLightbox(fig.dataset.zoomImg)));
      }
    });

    // Font size controls
    $('#vaultFontDecBtn').addEventListener('click', () => {
      vaultFontSize = Math.max(12, vaultFontSize - 1);
      $('#docPaperBody').style.fontSize = `${vaultFontSize}px`;
    });
    $('#vaultFontIncBtn').addEventListener('click', () => {
      vaultFontSize = Math.min(22, vaultFontSize + 1);
      $('#docPaperBody').style.fontSize = `${vaultFontSize}px`;
    });

    // Theater mode
    $('#vaultTheaterBtn').addEventListener('click', () => {
      vaultTheaterMode = !vaultTheaterMode;
      renderPdfs(vc);
    });

    // Diagram click-to-zoom lightbox
    vc.querySelectorAll('[data-zoom-img]').forEach(fig => fig.addEventListener('click', () => {
      openDiagramLightbox(fig.dataset.zoomImg);
    }));
  }

  // ---------------------------------------------------------
  // GLOBAL SEARCH & BACKUP
  // ---------------------------------------------------------
  function runSearch(q) {
    const panel = $('#searchResultsPanel');
    const body = $('#searchResultsBody');
    const term = q.trim().toLowerCase();
    if (!term) { panel.classList.add('hidden'); return; }

    const hits = [];
    STUDY_DATA.subjects.forEach(sub => {
      sub.modules.forEach(mod => {
        mod.topics.forEach(t => {
          if (t.title.toLowerCase().includes(term) || t.note.toLowerCase().includes(term)) {
            hits.push({ kind: 'Syllabus', sub: sub.short, title: t.title, action: () => navigate(`subject:${sub.id}`, 'syllabus') });
          }
        });
        (mod.questions || []).forEach(qn => {
          if (qn.question.toLowerCase().includes(term)) {
            hits.push({ kind: 'PYQ Question', sub: sub.short, title: qn.question.slice(0, 75), action: () => addModuleToFocusQueue(sub.id, mod.id, true) });
          }
        });
        (mod.groupAQuestions || []).forEach(gq => {
          if (gq.q.toLowerCase().includes(term)) {
            hits.push({ kind: 'Group-A MCQ', sub: sub.short, title: gq.q.slice(0, 75), action: () => addModuleToFocusQueue(sub.id, mod.id, true) });
          }
        });
      });
      sub.videos.forEach(v => {
        if (v.title.toLowerCase().includes(term) || v.channel.toLowerCase().includes(term)) {
          hits.push({ kind: 'Video', sub: sub.short, title: v.title, url: v.url });
        }
      });
    });

    panel.classList.remove('hidden');
    if (!hits.length) {
      body.innerHTML = `<p class="muted">No matches for "${esc(q)}".</p>`;
      return;
    }

    body.innerHTML = hits.slice(0, 12).map((h, i) => `
      <div class="search-hit" data-hit="${i}">
        <div class="space-between">
          <span class="badge badge-code">${esc(h.kind)}</span>
          <span class="muted">${esc(h.sub)}</span>
        </div>
        <div style="font-weight:600;margin-top:6px;font-size:0.86rem;">${esc(h.title)}</div>
      </div>
    `).join('');

    body.querySelectorAll('[data-hit]').forEach(el => {
      const h = hits[Number(el.dataset.hit)];
      el.addEventListener('click', () => {
        if (h.url) window.open(h.url, '_blank', 'noopener');
        else if (h.action) { $('#globalSearchInput').value = ''; panel.classList.add('hidden'); h.action(); }
      });
    });
  }

  function exportBackup() {
    const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = `csbs-4th-sem-hitk-backup-${todayISO()}.json`;
    a.click();
    showToast('Progress backup downloaded!');
  }

  function importBackup(file) {
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(reader.result);
        state = {
          ...defaultState(),
          ...parsed,
          upcomingExams: Array.isArray(parsed.upcomingExams) ? parsed.upcomingExams : [],
          studyLogByDate: parsed.studyLogByDate && typeof parsed.studyLogByDate === 'object' ? parsed.studyLogByDate : {},
          dailySlotsByDate: parsed.dailySlotsByDate && typeof parsed.dailySlotsByDate === 'object' ? parsed.dailySlotsByDate : {}
        };
        state.streakDays = computeStreak(state.studyLogByDate);
        saveState();
        applyTheme();
        setActiveNav();
        renderView();
        showToast('Backup restored successfully!');
      } catch {
        showToast('Invalid backup JSON file.');
      }
    };
    reader.readAsText(file);
  }

  // Init
  function init() {
    applyTheme();
    setActiveNav();
    setupModals();
    renderView();

    document.addEventListener('click', (e) => {
      const navBtn = e.target.closest('[data-view]');
      if (navBtn) navigate(navBtn.dataset.view);
    });

    $('#themeToggle').addEventListener('click', toggleTheme);

    $('#mobileMenuBtn').addEventListener('click', () => {
      $('#sidebar').classList.add('open');
      $('#sidebarBackdrop').classList.add('open');
    });
    $('#sidebarBackdrop').addEventListener('click', closeMobileSidebar);

    const searchInp = $('#globalSearchInput');
    searchInp.addEventListener('input', (e) => runSearch(e.target.value));
    $('#clearSearchBtn').addEventListener('click', () => {
      searchInp.value = '';
      $('#searchResultsPanel').classList.add('hidden');
    });

    document.addEventListener('keydown', (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        searchInp.focus();
      } else if (e.key === '/' && document.activeElement.tagName !== 'INPUT' && document.activeElement.tagName !== 'TEXTAREA') {
        e.preventDefault();
        searchInp.focus();
      } else if (e.key === 'Escape') {
        if (!$('#diagramLightbox').classList.contains('hidden')) closeDiagramLightbox();
        else if (vaultTheaterMode) { vaultTheaterMode = false; if (currentView === 'pdfs') renderPdfs($('#viewContainer')); }
        else if (!$('#examModalBackdrop').classList.contains('hidden')) closeExamModal();
        else if (!$('#goalModalBackdrop').classList.contains('hidden')) closeGoalModal();
        else { searchInp.value = ''; $('#searchResultsPanel').classList.add('hidden'); }
      }
    });
  }

  document.addEventListener('DOMContentLoaded', () => {
    try {
      init();
    } catch (err) {
      console.error('CSBS 4th Sem Init Error:', err);
      const vc = document.getElementById('viewContainer');
      if (vc) {
        vc.innerHTML = `<div class="card" style="border-color:var(--red);"><h3>Failed to load dashboard</h3><p class="muted mt-12">${String(err)}</p></div>`;
      }
    }
  });
})();

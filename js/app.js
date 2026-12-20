(function () {
  'use strict';

  const STORAGE_KEY_PREFIX = 'todai_tohoku_math_study_v1';

  function getActiveStorageKey(userId) {
    return userId ? `${STORAGE_KEY_PREFIX}:user:${userId}` : `${STORAGE_KEY_PREFIX}:guest`;
  }

  function createEmptyUserState(theme) {
    return {
      theme: theme || 'light',
      status: {},
      bookmarks: {},
      notes: {},
      kpDone: {},
      practice: {}, roadmap: {}
    };
  }

  // ---------------- Minimalist 1.5px Monochrome SVG Icons ----------------
  const SVG_PATHS = {
    check: '<polyline points="20 6 9 17 4 12"/>',
    x: '<line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>',
    chevronDown: '<polyline points="6 9 12 15 18 9"/>',
    chevronLeft: '<polyline points="15 18 9 12 15 6"/>',
    chevronRight: '<polyline points="9 18 15 12 9 6"/>',
    book: '<path d="M2 4h6a4 4 0 0 1 4 4v13a3 3 0 0 0-3-3H2z"/><path d="M22 4h-6a4 4 0 0 0-4 4v13a3 3 0 0 1 3-3h7z"/>',
    eye: '<path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/>',
    eyeOff: '<path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94"/><path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19"/><line x1="1" y1="1" x2="23" y2="23"/>',
    sync: '<polyline points="23 4 23 10 17 10"/><polyline points="1 20 1 14 7 14"/><path d="M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15"/>',
    user: '<path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>',
    logout: '<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/>',
    bookmark: '<path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/>',
    repeat: '<polyline points="17 1 21 5 17 9"/><path d="M3 11V9a4 4 0 0 1 4-4h14"/><polyline points="7 23 3 19 7 15"/><path d="M21 13v2a4 4 0 0 1-4 4H3"/>',
    note: '<path d="M12 20h9"/><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"/>',
    play: '<polygon points="6 4 20 12 6 20 6 4"/>',
    pause: '<rect x="6" y="4" width="4" height="16"/><rect x="14" y="4" width="4" height="16"/>',
    external: '<path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/>',
    sigma: '<path d="M18 4H6l6 8-6 8h12"/>',
    target: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="4"/>'
  };

  function ico(name, extraCls) {
    const p = SVG_PATHS[name] || '';
    return `<svg class="ico ${extraCls || ''}" viewBox="0 0 24 24" aria-hidden="true">${p}</svg>`;
  }

  // ---------------- State ----------------
  const state = {
    view: 'dashboard', // dashboard | problems | knowledge | review
    allProblems: [],
    problemMap: {},
    allChapters: [],
    subtopicMap: {},
    moduleMap: {},
    // Filters for problem bank
    filter: {
      module: 'ALL',
      subtopic: 'ALL',
      difficulty: 0, // 0 = all, 1..5
      source: 'ALL', // ALL | study_bank | math1 | math2
      status: 'ALL', // ALL | todo | done | review | bookmarked
      query: '',
      sort: 'default', // default | diff_asc | diff_desc | year_desc
      page: 1,
      pageSize: 25
    },
    filteredProblems: [],
    // Knowledge state
    knowledge: {
      bookFilter: 'ALL', // ALL | 数学I | 数学II
      chapterId: 'ch1-1',
      mode: 'catalog', // catalog (教材全知识点+公式) | guides (基础/标准/进阶精讲+例题)
      examFilter: 'ALL', // ALL | exam_needed | must | todai | optional | skip
      tier: 'all', // all | basic | standard | advanced
      collapsedSecs: {} // `${chapterId}:${sIdx}` -> true
    },
    // Catalog & Formula state
    catalogByChapter: {},
    allFormulas: [],
    formulaMap: {},
    formulasView: {
      tab: 'list', // list | quiz
      module: 'ALL',
      chapterId: 'ALL',
      examFilter: 'exam_needed', // ALL | exam_needed | must | todai | optional | skip
      masteryFilter: 'ALL', // ALL | untested | forgot | fuzzy | mastered
      query: '',
      maskAll: false,
      revealedIds: {},
      page: 1,
      pageSize: 30
    },
    quiz: {
      active: false,
      finished: false,
      mode: 'flashcard', // flashcard | mcq_formula | mcq_name
      scope: 'exam_needed', // exam_needed | must | weak | module | chapter | all
      moduleId: 'M1',
      chapterId: 'ch1-1',
      count: 15,
      items: [],
      index: 0,
      revealed: false,
      selectedOpt: null,
      results: [] // { id, correct: 'mastered'|'fuzzy'|'forgot' }
    },
    // Review view tab
    reviewTab: 'review', // review | bookmarked | done
    // Modal state
    currentProblemId: null,
    modalLang: 'jp', // both | zh | jp
    modalShowAns: false,
    // Timer
    timerSec: 0,
    timerRunning: false,
    timerHandle: null,
    // Auth modal tab
    authTab: 'login', // login | signup
    authFeedback: null, // { type: 'error'|'ok'|'info', text: string }
    // Persisted user progress (isolated per user_id!)
    activeUserId: null,
    user: createEmptyUserState('light')
  };

  const practice = window.createPractice(state, openProblemModal, saveUserData, syncProblemToCloud, refreshActiveViewQuiet, escapeHtml);

  // ---------------- Persistence (Isolated per user_id + Cloud Sync) ----------------
  function loadUserData(userId) {
    state.activeUserId = userId || null;
    const key = getActiveStorageKey(state.activeUserId);
    let loaded = createEmptyUserState(state.user ? state.user.theme : 'light');
    try {
      let raw = localStorage.getItem(key);
      // Migrate legacy single-user key into guest bucket once
      if (!raw && !state.activeUserId) {
        const legacy = localStorage.getItem(STORAGE_KEY_PREFIX);
        if (legacy) raw = legacy;
      }
      if (raw) {
        loaded = Object.assign(createEmptyUserState('light'), JSON.parse(raw));
      }
    } catch (e) {
      console.warn('Failed to load localStorage:', e);
    }
    state.user = loaded;
    document.documentElement.setAttribute('data-theme', state.user.theme || 'light');
  }

  function saveUserData() {
    try {
      const key = getActiveStorageKey(state.activeUserId);
      localStorage.setItem(key, JSON.stringify(state.user));
    } catch (e) {
      console.warn('Failed to save localStorage:', e);
    }
    updateSidebarStats();
  }

  function hasAnyProgress(u) {
    if (!u) return false;
    return Object.keys(u.practice || {}).length > 0 ||
      Object.keys(u.status || {}).some(k => u.status[k]) ||
      Object.keys(u.bookmarks || {}).some(k => u.bookmarks[k]) ||
      Object.keys(u.notes || {}).some(k => (u.notes[k] || '').trim()) ||
      Object.keys(u.kpDone || {}).some(k => u.kpDone[k]) ||
      Object.keys(u.roadmap || {}).some(k => u.roadmap[k]);
  }

  function mergeCloudAndLocal(cloudState, localState) {
    const merged = createEmptyUserState(cloudState.theme || localState.theme || 'light');
    // Start with local, then let cloud overwrite existing keys (so cloud is authoritative, while preserving unsynced local additions)
    merged.status = Object.assign({}, localState.status || {}, cloudState.status || {});
    merged.bookmarks = Object.assign({}, localState.bookmarks || {}, cloudState.bookmarks || {});
    merged.notes = Object.assign({}, localState.notes || {}, cloudState.notes || {});
    merged.kpDone = Object.assign({}, localState.kpDone || {}, cloudState.kpDone || {});
    merged.roadmap = Object.assign({}, localState.roadmap || {}, cloudState.roadmap || {});
    merged.practice = localState.practice || {};
    return merged;
  }

  function syncProblemToCloud(probId, debounceMs) {
    if (!window.MathSupabase || !window.MathSupabase.isSignedIn()) return;
    window.MathSupabase.syncProblemRecord(probId, {
      status: state.user.status[probId] || '',
      bookmarked: !!state.user.bookmarks[probId],
      note: state.user.notes[probId] || ''
    }, debounceMs || 0);
  }

  // ---------------- Initialize Data ----------------
  function initData() {
    const syl = window.MATH_SYLLABUS;
    syl.modules.forEach(m => {
      state.moduleMap[m.id] = m;
      m.subtopics.forEach(st => {
        state.subtopicMap[st.id] = Object.assign({}, st, { moduleId: m.id, moduleName: m.name, color: m.color });
      });
    });

    const probs = [];
    const pStore = window.MATH_PROBLEMS || {};
    ['M1', 'M2', 'M3', 'M4', 'M5', 'M6'].forEach(mod => {
      const arr = pStore[mod] || [];
      arr.forEach(p => {
        probs.push(p);
        state.problemMap[p.id] = p;
      });
    });
    state.allProblems = probs;

    const chapters = [];
    const kStore = window.MATH_KNOWLEDGE || {};
    ['M1', 'M2', 'M3', 'M4', 'M5', 'M6'].forEach(mod => {
      const arr = kStore[mod] || [];
      arr.forEach(ch => chapters.push(ch));
    });
    state.allChapters = chapters;
    if (chapters.length > 0) state.knowledge.chapterId = chapters[0].id;

    // Index full textbook catalogs & flatten all numbered/key formulas
    const catStore = window.MATH_CATALOG || {};
    const allF = [];
    ['M1', 'M2', 'M3', 'M4', 'M5', 'M6'].forEach(mod => {
      (catStore[mod] || []).forEach(catCh => {
        state.catalogByChapter[catCh.chapterId] = catCh;
        (catCh.sections || []).forEach((sec, sIdx) => {
          (sec.items || []).forEach((it, iIdx) => {
            const effStatus = it.examStatus || sec.examStatus || 'must';
            const effNote = it.examNote || sec.examNote || '';
            (it.formulas || []).forEach((f, fIdx) => {
              const fid = `${catCh.chapterId}:${sIdx}:${iIdx}:${fIdx}`;
              const entry = Object.assign({}, f, {
                id: fid,
                book: catCh.book,
                module: catCh.module || mod,
                chapterId: catCh.chapterId,
                chapterTitle: catCh.chapterTitle,
                pdf: catCh.pdf,
                pdfPage: sec.pdfPage || 0,
                secCode: sec.secCode,
                secTitle: sec.title,
                itemCode: it.code,
                itemTitle: it.title,
                examStatus: effStatus,
                examNote: effNote
              });
              allF.push(entry);
              state.formulaMap[fid] = entry;
            });
          });
        });
      });
    });
    state.allFormulas = allF;
  }

  // ---------------- Formula Mastery Helpers (Synced via kpDone -> Supabase RLS) ----------------
  function getFormulaMastery(fid) {
    const kd = state.user.kpDone || {};
    if (kd[`fm:mastered:${fid}`]) return 'mastered';
    if (kd[`fm:fuzzy:${fid}`]) return 'fuzzy';
    if (kd[`fm:forgot:${fid}`]) return 'forgot';
    return '';
  }

  function setFormulaMastery(fid, level) {
    const kd = state.user.kpDone;
    const levels = ['mastered', 'fuzzy', 'forgot'];
    levels.forEach(lv => {
      const k = `fm:${lv}:${fid}`;
      const val = (lv === level);
      if (!!kd[k] !== val) {
        if (val) kd[k] = true;
        else delete kd[k];
        if (window.MathSupabase && window.MathSupabase.isSignedIn()) {
          window.MathSupabase.syncKnowledgePoint(k, val);
        }
      }
    });
    saveUserData();
  }

  function examStatusBadgeHtml(status, note) {
    const map = {
      must: { cls: 'exam-tag-must', label: '两校必考' },
      todai: { cls: 'exam-tag-todai', label: '东大保险' },
      optional: { cls: 'exam-tag-optional', label: '了解选学' },
      skip: { cls: 'exam-tag-skip', label: '可省略' }
    };
    const m = map[status] || map.must;
    return `<span class="badge ${m.cls}" title="${escapeHtml(note || '')}">${m.label}</span>`;
  }

  function matchesExamFilter(status, filterVal) {
    if (filterVal === 'ALL') return true;
    if (filterVal === 'exam_needed') return status === 'must' || status === 'todai';
    return status === filterVal;
  }

  // ---------------- Safe Markdown + KaTeX Renderer ----------------
  function escapeHtml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function renderRichMarkdown(md) {
    if (!md) return '';
    // 1. Protect LaTeX blocks ($$...$$, \[...\], $...$, \(...\)) before markdown formatting
    const mathTokens = [];
    let s = String(md).replace(/\r\n/g, '\n');

    const stash = (match) => {
      const idx = mathTokens.length;
      // Keep circled equation references legible with KaTeX's bundled fonts.
      const circled = c => '\\text{\\textcircled{' + (c.codePointAt(0) - 0x245f) + '}}';
      mathTokens.push(match
        .replace(/\\tag\{([①-⑦])\}/g, (_, c) => '\\tag*{' + circled(c) + '}')
        .replace(/\\text\{\(([①-⑦])\)\}/g, (_, c) => circled(c))
        .replace(/[①-⑦]/g, circled));
      return `@@MATH_TOKEN_${idx}@@`;
    };

    // Display math first
    s = s.replace(/\$\$[\s\S]+?\$\$/g, stash);
    s = s.replace(/\\\[[\s\S]+?\\\]/g, stash);
    // Inline math ($...$, avoiding escaped \$ and empty $$)
    s = s.replace(/(?<!\\)\$(?!\$)([^\n$]+?)(?<!\\)\$/g, stash);
    s = s.replace(/\\\([\s\S]+?\\\)/g, stash);

    // 2. Escape HTML on non-math text
    s = escapeHtml(s);

    // 3. Basic Markdown formatting
    const lines = s.split('\n');
    const out = [];
    let listTag = '';
    let inQuote = false;

    const closeList = () => { if (listTag) { out.push(`</${listTag}>`); listTag = ''; } };
    const closeQuote = () => { if (inQuote) { out.push('</blockquote>'); inQuote = false; } };

    for (let i = 0; i < lines.length; i++) {
      const line = lines[i].trimEnd();
      const trimmed = line.trim();
      if (/^```\w*$/.test(trimmed)) {
        closeList(); closeQuote();
        const code = [];
        while (++i < lines.length && lines[i].trim() !== '```') code.push(lines[i]);
        out.push(`<pre class="solution-code"><code>${code.join('\n')}</code></pre>`);
      } else if (trimmed.startsWith('|') && /^\s*\|(?:\s*:?-+:?\s*\|)+\s*$/.test(lines[i + 1])) {
        closeList(); closeQuote();
        const row = (line, tag) => '<tr>' + line.trim().slice(1, -1).split('|')
          .map(cell => `<${tag}>${inlineFmt(cell.trim())}</${tag}>`).join('') + '</tr>';
        out.push('<div class="table-scroll"><table><thead>', row(trimmed, 'th'), '</thead><tbody>');
        i++;
        while (/^\s*\|.*\|\s*$/.test(lines[i + 1])) out.push(row(lines[++i], 'td'));
        out.push('</tbody></table></div>');
      } else if (/^#{1,4}\s+/.test(trimmed)) {
        closeList(); closeQuote();
        const text = trimmed.replace(/^#{1,4}\s+/, '');
        out.push(`<h4>${inlineFmt(text)}</h4>`);
      } else if (/^&gt;\s?/.test(trimmed)) {
        closeList();
        if (!inQuote) { out.push('<blockquote class="editorial-note">'); inQuote = true; }
        const text = trimmed.replace(/^&gt;\s?/, '');
        if (text) out.push(`<p>${inlineFmt(text)}</p>`);
      } else if (/^[-*]\s+/.test(trimmed)) {
        closeQuote();
        if (listTag !== 'ul') { closeList(); out.push('<ul>'); listTag = 'ul'; }
        const text = trimmed.replace(/^[-*]\s+/, '');
        out.push(`<li>${inlineFmt(text)}</li>`);
      } else if (/^\d+\.\s+/.test(trimmed)) {
        closeQuote();
        if (listTag !== 'ol') { closeList(); out.push('<ol>'); listTag = 'ol'; }
        const text = trimmed.replace(/^\d+\.\s+/, '');
        out.push(`<li value="${parseInt(trimmed, 10)}">${inlineFmt(text)}</li>`);
      } else if (trimmed === '') {
        closeList(); closeQuote();
      } else {
        if (inQuote && !/^&gt;/.test(trimmed)) closeQuote();
        if (listTag && /^@@MATH_TOKEN_\d+@@$/.test(trimmed)) {
          out[out.length - 1] = out[out.length - 1].replace(/<\/li>$/, `<div class="math-list-block">${trimmed}</div></li>`);
        } else {
          closeList();
          out.push(`<p>${inlineFmt(trimmed)}</p>`);
        }
      }
    }
    closeList();
    closeQuote();

    let html = out.join('\n');
    // 4. Restore stashed math (HTML-escape < and > inside math so browser doesn't eat tags like a<b)
    html = html.replace(/@@MATH_TOKEN_(\d+)@@/g, (_, idx) => {
      return escapeHtml(mathTokens[Number(idx)]);
    });
    return html;
  }

  function inlineFmt(text) {
    return text
      .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
      .replace(/`([^`]+)`/g, '<code>$1</code>');
  }

  function triggerKatex(el) {
    if (!el) return;
    if (typeof window.renderMathInElement === 'function') {
      try {
        window.renderMathInElement(el, {
          delimiters: [
            { left: '$$', right: '$$', display: true },
            { left: '\\[', right: '\\]', display: true },
            { left: '$', right: '$', display: false },
            { left: '\\(', right: '\\)', display: false }
          ],
          throwOnError: false,
          strict: false
        });
      } catch (e) {
        console.warn('KaTeX error:', e);
      }
    } else {
      // KaTeX script still loading (defer) -> retry briefly once
      setTimeout(() => {
        if (typeof window.renderMathInElement === 'function') {
          triggerKatex(el);
        }
      }, 300);
    }
  }

  // ---------------- Sidebar & Global UI ----------------
  function renderSidebarModules() {
    const box = document.getElementById('sidebarModules');
    const counts = {};
    state.allProblems.forEach(p => { counts[p.module] = (counts[p.module] || 0) + 1; });

    box.innerHTML = window.MATH_SYLLABUS.modules.map(m => `
      <button class="mod-shortcut" data-jump-mod="${m.id}">
        <span class="mod-code-tag">${m.id}</span>
        <span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${m.name}</span>
        <span class="mod-cnt">${counts[m.id] || 0}</span>
      </button>
    `).join('');

    box.querySelectorAll('[data-jump-mod]').forEach(btn => {
      btn.addEventListener('click', () => {
        state.filter.module = btn.dataset.jumpMod;
        state.filter.subtopic = 'ALL';
        state.filter.page = 1;
        switchView('problems');
        closeMobileSidebar();
      });
    });
  }

  function updateSidebarStats() {
    const total = state.allProblems.length;
    const doneCount = Object.values(state.user.status).filter(v => v === 'done').length;
    const reviewCount = Object.values(state.user.status).filter(v => v === 'review').length;
    const bmCount = Object.keys(state.user.bookmarks).filter(k => state.user.bookmarks[k]).length;

    document.getElementById('navTotalProblems').textContent = total;
    document.getElementById('navTotalChapters').textContent = state.allChapters.length;
    const nfEl = document.getElementById('navTotalFormulas');
    if (nfEl) nfEl.textContent = state.allFormulas.length;
    document.getElementById('navReviewCount').textContent = reviewCount + bmCount;
    document.getElementById('sidebarProgressText').textContent = `${doneCount} / ${total}`;
    const pct = total ? Math.round((doneCount / total) * 100) : 0;
    document.getElementById('sidebarProgressBar').style.width = `${pct}%`;
  }

  function switchView(view) {
    state.view = view;
    document.querySelectorAll('.nav-item[data-view], .mobile-tab[data-view]').forEach(b => {
      b.classList.toggle('active', b.dataset.view === view);
    });
    const titles = {
      dashboard: ['学习首页', '今日练习 · 真题考点分布 · 备考路线'],
      problems: ['考点题库 · 5 级难度刷题', '完整整合 my_study_bank 真题与《数学 I・II》例題/問題研究'],
      knowledge: ['数学 I & II 全知识点与公式学习', '逐章完整列出教材 §1–§N 全部条目与公式（标明必考/省略）+ 基础/标准/进阶精讲与小例题'],
      formulas: ['公式大全 & 掌握度检测小练习', '覆盖《数学 I & II》全部 649 条编号公式 + 94 条核心定义，支持遮罩默写与四选一测验'],
      review: ['错题本与收藏夹', '集中复盘待复习错题、收藏好题与个人笔记']
    };
    document.getElementById('topbarTitle').textContent = titles[view][0];
    document.getElementById('topbarSub').textContent = titles[view][1];

    if (view === 'dashboard') renderDashboard();
    else if (view === 'problems') renderProblemBank();
    else if (view === 'knowledge') renderKnowledgeView();
    else if (view === 'formulas') renderFormulasView();
    else if (view === 'review') renderReviewView();
    window.scrollTo({ top: 0, behavior: 'instant' });
  }

  // ---------------- View 1: Dashboard ----------------
  function renderDashboard() {
    const body = document.getElementById('pageBody');
    const total = state.allProblems.length;
    const sbCount = state.allProblems.filter(p => p.source === 'study_bank').length;
    const m1Count = state.allProblems.filter(p => p.source === 'math1').length;
    const m2Count = state.allProblems.filter(p => p.source === 'math2').length;
    const doneCount = Object.values(state.user.status).filter(v => v === 'done').length;
    const reviewCount = Object.values(state.user.status).filter(v => v === 'review').length;

    let totalKp = 0;
    state.allChapters.forEach(ch => {
      totalKp += ch.levels.basic.length + ch.levels.standard.length + ch.levels.advanced.length;
    });
    const kpMastered = Object.keys(state.user.kpDone).filter(k => !k.startsWith('fm:') && state.user.kpDone[k]).length;

    // Difficulty counts
    const diffCounts = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 };
    const subCounts = {};
    const modCounts = {};
    const modDone = {};
    state.allProblems.forEach(p => {
      diffCounts[p.difficulty] = (diffCounts[p.difficulty] || 0) + 1;
      subCounts[p.subtopic] = (subCounts[p.subtopic] || 0) + 1;
      modCounts[p.module] = (modCounts[p.module] || 0) + 1;
      if (state.user.status[p.id] === 'done') modDone[p.module] = (modDone[p.module] || 0) + 1;
    });

    const syl = window.MATH_SYLLABUS;

    body.innerHTML = `
      <div class="stats-grid">
        <div class="stat-card">
          <div class="stat-label">全站整合总题量</div>
          <div class="stat-value">${total}</div>
          <div class="stat-note">真题库 ${sbCount} · 数学I ${m1Count} · 数学II ${m2Count}</div>
        </div>
        <div class="stat-card">
          <div class="stat-label">已掌握题目</div>
          <div class="stat-value" style="color:var(--green-ink)">${doneCount}</div>
          <div class="stat-note">完成率 ${total ? (doneCount * 100 / total).toFixed(1) : 0}% · 错题待复习 ${reviewCount} 道</div>
        </div>
        <div class="stat-card">
          <div class="stat-label">知识点精讲（含小例题）</div>
          <div class="stat-value" style="color:var(--accent)">${kpMastered} / ${totalKp}</div>
          <div class="stat-note">覆盖数学I &amp; II 全部 ${state.allChapters.length} 个章节单元</div>
        </div>
        <div class="stat-card">
          <div class="stat-label">核心战略覆盖</div>
          <div class="stat-value">M1–M4</div>
          <div class="stat-note">吃透 4 大重合模块 = 东北大100% + 东大6选3握4题</div>
        </div>
      </div>

      <div class="grid-2">
        <div class="card">
          <div class="section-heading">两校考情对比与战略定位</div>
          <div class="table-wrap">
          <table class="exam-table">
            <thead>
              <tr><th style="width:92px;">维度</th><th>东京大学 精密工学専攻</th><th>东北大学 ロボティクス専攻</th></tr>
            </thead>
            <tbody>
              <tr>
                <td><strong>笔试构成</strong></td>
                <td>数学 + 物理学（无专攻独自笔试）</td>
                <td><strong>仅考数学 A + 数学 B</strong>（数学占笔试 100%）</td>
              </tr>
              <tr>
                <td><strong>时长题量</strong></td>
                <td>150 分钟，<strong>6 道大题选做 3 题</strong></td>
                <td>数学 A（60分）+ 数学 B（60分），全部必答</td>
              </tr>
              <tr>
                <td><strong>考察板块</strong></td>
                <td>①常微分 ②线代 ③复变 ④微积分/向量 ⑤傅里叶/拉氏/PDE ⑥概统</td>
                <td><strong>数学A</strong>：微积分、线代、向量解析<br/><strong>数学B</strong>：常/偏微分方程、傅里叶、拉普拉斯<br/>不考：复变函数、概率统计</td>
              </tr>
              <tr>
                <td><strong>风格对策</strong></td>
                <td>综合深、偶有抽象证明 → 攻克 Lv.4–Lv.5</td>
                <td>题型经典、时间极紧 → 训练 Lv.2–Lv.4 稳准快</td>
              </tr>
            </tbody>
          </table>
          </div>
        </div>

        <div class="card">
          <div class="section-heading">
            <span>5 级难度分布（点击直达刷题）</span>
          </div>
          ${syl.difficulties.map(d => {
            const c = diffCounts[d.level] || 0;
            const pct = total ? Math.round((c / total) * 100) : 0;
            return `
              <div class="diff-bar-row" style="cursor:pointer;" data-jump-diff="${d.level}">
                <span class="diff-badge diff-${d.level}" style="min-width:96px;justify-content:center;">${d.name}</span>
                <div class="diff-bar-track">
                  <div class="diff-bar-fill" style="width:${pct}%;background:${d.color}"></div>
                </div>
                <span style="min-width:74px;text-align:right;font-family:var(--font-mono);font-weight:600;">${c} (${pct}%)</span>
              </div>
              <div style="font-size:11.5px;color:var(--text-soft);margin:-6px 0 10px 106px;">${d.desc}</div>
            `;
          }).join('')}
        </div>
      </div>

      <div class="section-heading" style="margin-top:8px;">
        <span>全考点地图（按考纲 6 大模块分类）</span>
        <button class="btn btn-sm" id="btnGoKnowledgeFromDash">${ico('book', 'ico-sm')} 进入章节知识点学习</button>
      </div>
      <div class="grid-3">
        ${syl.modules.map(m => {
          const cnt = modCounts[m.id] || 0;
          const dn = modDone[m.id] || 0;
          const pct = cnt ? Math.round((dn / cnt) * 100) : 0;
          const badgeCls = m.priority === 'core' ? 'badge-core' : (m.priority === 'optional' ? 'badge-optional' : 'badge-skip');
          const modCardCls = m.priority === 'optional' ? 'mod-optional' : (m.priority === 'skip' ? 'mod-skip' : '');
          return `
            <div class="module-card ${modCardCls}">
              <div class="module-card-header">
                <div>
                  <div class="module-card-title"><span style="font-family:var(--font-mono);color:var(--primary);margin-right:6px;">${m.id}</span>${m.name}</div>
                  <div class="module-card-meta">${m.book} · ${cnt} 题（已掌握 ${dn}）</div>
                </div>
                <span class="badge ${badgeCls}">${m.priorityLabel}</span>
              </div>
              <div style="font-size:12px;color:var(--text-muted);">
                <div><strong>东大</strong>：${m.todai}</div>
                <div><strong>东北大</strong>：${m.tohoku}</div>
              </div>
              <div class="diff-bar-track" style="height:4px;">
                <div class="diff-bar-fill" style="width:${pct}%;background:var(--primary)"></div>
              </div>
              <div class="subtopic-pills">
                ${m.subtopics.map(st => `
                  <button class="subtopic-pill" data-jump-sub="${st.id}" title="${st.note}">
                    ${st.name.replace(/（.*?）/g, '')} (${subCounts[st.id] || 0})
                  </button>
                `).join('')}
              </div>
              <div style="display:flex;gap:8px;margin-top:auto;padding-top:6px;">
                <button class="btn btn-sm btn-primary" style="flex:1;" data-open-mod-probs="${m.id}">刷本模块题库</button>
                <button class="btn btn-sm" style="flex:1;" data-open-mod-kp="${m.id}">学本模块知识</button>
              </div>
            </div>
          `;
        }).join('')}
      </div>

      <div class="grid-2">
        <div class="card">
          <div class="section-heading">四阶段推进路线图（可勾选保存）</div>
          ${syl.roadmap.map(st => `
            <div class="roadmap-stage">
              <div style="font-weight:700;font-size:14px;">
                <span class="badge badge-core" style="margin-right:6px;">${st.phase}</span>${st.title}
              </div>
              ${st.items.map(it => {
                const checked = !!state.user.roadmap[it.id];
                return `
                  <label class="roadmap-check ${checked ? 'checked' : ''}">
                    <input type="checkbox" data-roadmap-id="${it.id}" ${checked ? 'checked' : ''} />
                    <span>${it.text}</span>
                  </label>
                `;
              }).join('')}
            </div>
          `).join('')}
        </div>

        <div class="card">
          <div class="section-heading">精准取舍与战略跳过清单（省 30%–40% 时间）</div>
          <div class="table-wrap">
          <table class="exam-table">
            <thead><tr><th>对应内容</th><th style="width:96px;">策略</th><th>原因说明</th></tr></thead>
            <tbody>
              ${syl.skipList.map(row => `
                <tr>
                  <td><strong>${row.target}</strong></td>
                  <td><span class="badge ${row.action.includes('选修') ? 'badge-optional' : 'badge-skip'}">${row.action}</span></td>
                  <td style="color:var(--text-muted);">${row.reason}</td>
                </tr>
              `).join('')}
            </tbody>
          </table>
          </div>
        </div>
      </div>
    `;

    // Bind Dashboard actions
    practice.overview(body);
    body.querySelectorAll('[data-jump-diff]').forEach(el => {
      el.addEventListener('click', () => {
        state.filter.module = 'ALL';
        state.filter.subtopic = 'ALL';
        state.filter.difficulty = Number(el.dataset.jumpDiff);
        state.filter.page = 1;
        switchView('problems');
      });
    });
    body.querySelectorAll('[data-jump-sub]').forEach(el => {
      el.addEventListener('click', () => {
        const st = state.subtopicMap[el.dataset.jumpSub];
        state.filter.module = st ? st.moduleId : 'ALL';
        state.filter.subtopic = el.dataset.jumpSub;
        state.filter.difficulty = 0;
        state.filter.page = 1;
        switchView('problems');
      });
    });
    body.querySelectorAll('[data-open-mod-probs]').forEach(el => {
      el.addEventListener('click', () => {
        state.filter.module = el.dataset.openModProbs;
        state.filter.subtopic = 'ALL';
        state.filter.difficulty = 0;
        state.filter.page = 1;
        switchView('problems');
      });
    });
    body.querySelectorAll('[data-open-mod-kp]').forEach(el => {
      el.addEventListener('click', () => {
        const mod = el.dataset.openModKp;
        const firstCh = state.allChapters.find(c => c.module === mod);
        if (firstCh) {
          state.knowledge.bookFilter = 'ALL';
          state.knowledge.chapterId = firstCh.id;
          state.knowledge.tier = 'all';
        }
        switchView('knowledge');
      });
    });
    body.querySelector('#btnGoKnowledgeFromDash').addEventListener('click', () => switchView('knowledge'));
    body.querySelectorAll('[data-roadmap-id]').forEach(chk => {
      chk.addEventListener('change', () => {
        const itemId = chk.dataset.roadmapId;
        state.user.roadmap[itemId] = chk.checked;
        chk.closest('.roadmap-check').classList.toggle('checked', chk.checked);
        saveUserData();
        if (window.MathSupabase && window.MathSupabase.isSignedIn()) {
          window.MathSupabase.syncRoadmapItem(itemId, chk.checked);
        }
      });
    });
  }

  // ---------------- View 2: Problem Bank ----------------
  function applyFilters() {
    const f = state.filter;
    const q = (f.query || '').trim().toLowerCase();

    let list = state.allProblems.filter(p => {
      if (f.module !== 'ALL' && p.module !== f.module) {
        // Also allow cross-tagged subtopics matching module
        if (!p.allSubtopics || !p.allSubtopics.some(s => s.startsWith(f.module + '-'))) return false;
      }
      if (f.subtopic !== 'ALL') {
        const hit = p.subtopic === f.subtopic || (p.allSubtopics && p.allSubtopics.includes(f.subtopic));
        if (!hit) return false;
      }
      if (f.difficulty > 0 && p.difficulty !== f.difficulty) return false;
      if (f.source !== 'ALL' && p.source !== f.source) return false;
      if (f.status !== 'ALL') {
        const st = state.user.status[p.id] || 'todo';
        const bm = !!state.user.bookmarks[p.id];
        if (f.status === 'todo' && st !== 'todo') return false;
        if (f.status === 'done' && st !== 'done') return false;
        if (f.status === 'review' && st !== 'review') return false;
        if (f.status === 'bookmarked' && !bm) return false;
      }
      if (q) {
        const hay = `${p.id} ${p.title} ${p.univ} ${p.year} ${(p.tags || []).join(' ')} ${p.qZh} ${p.qJp}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    if (f.sort === 'diff_asc') {
      list = list.slice().sort((a, b) => a.difficulty - b.difficulty);
    } else if (f.sort === 'diff_desc') {
      list = list.slice().sort((a, b) => b.difficulty - a.difficulty);
    } else if (f.sort === 'year_desc') {
      list = list.slice().sort((a, b) => (Number(b.year) || 0) - (Number(a.year) || 0));
    }

    state.filteredProblems = list;
    const maxPage = Math.max(1, Math.ceil(list.length / f.pageSize));
    if (f.page > maxPage) f.page = maxPage;
  }

  function renderProblemBank() {
    applyFilters();
    const body = document.getElementById('pageBody');
    const f = state.filter;
    const syl = window.MATH_SYLLABUS;

    // Available subtopics for current module
    const subList = f.module === 'ALL'
      ? syl.modules.flatMap(m => m.subtopics.map(s => Object.assign({}, s, { modId: m.id })))
      : (state.moduleMap[f.module]?.subtopics || []);

    const totalFiltered = state.filteredProblems.length;
    const startIdx = (f.page - 1) * f.pageSize;
    const pageItems = state.filteredProblems.slice(startIdx, startIdx + f.pageSize);
    const totalPages = Math.max(1, Math.ceil(totalFiltered / f.pageSize));

    body.innerHTML = `
      <div class="filter-panel">
        <div class="filter-row filter-row-wrap">
          <input class="search-input" id="pbSearch" type="text" value="${escapeHtml(f.query)}" placeholder="搜索大学名（如 東京大学 / 東北大学）、考点标签（如 Jordan / Stokes / ラプラス）、题号（如 例題 1.5）..." />
          <select class="select-input" id="pbSource">
            <option value="ALL" ${f.source==='ALL'?'selected':''}>全部来源</option>
            <option value="study_bank" ${f.source==='study_bank'?'selected':''}>真题库 (my_study_bank)</option>
            <option value="math1" ${f.source==='math1'?'selected':''}>《数学 I》例題/問題研究</option>
            <option value="math2" ${f.source==='math2'?'selected':''}>《数学 II》例題/問題研究</option>
          </select>
          <select class="select-input" id="pbStatus">
            <option value="ALL" ${f.status==='ALL'?'selected':''}>全部状态</option>
            <option value="todo" ${f.status==='todo'?'selected':''}>未做</option>
            <option value="done" ${f.status==='done'?'selected':''}>已掌握</option>
            <option value="review" ${f.status==='review'?'selected':''}>错题待复习</option>
            <option value="bookmarked" ${f.status==='bookmarked'?'selected':''}>已收藏</option>
          </select>
          <select class="select-input" id="pbSort">
            <option value="default" ${f.sort==='default'?'selected':''}>默认排序</option>
            <option value="diff_asc" ${f.sort==='diff_asc'?'selected':''}>难度：Lv.1 → Lv.5</option>
            <option value="diff_desc" ${f.sort==='diff_desc'?'selected':''}>难度：Lv.5 → Lv.1</option>
            <option value="year_desc" ${f.sort==='year_desc'?'selected':''}>年份：最新优先</option>
          </select>
        </div>

        <div class="filter-row">
          <span class="filter-label">模块：</span>
          <button class="chip ${f.module==='ALL'?'active':''}" data-f-mod="ALL">全部 (${state.allProblems.length})</button>
          ${syl.modules.map(m => `
            <button class="chip ${f.module===m.id?'active':''}" data-f-mod="${m.id}">${m.id} ${m.name}</button>
          `).join('')}
        </div>

        <div class="filter-row">
          <span class="filter-label">考点：</span>
          <select class="select-input" id="pbSubtopic" style="max-width:440px;">
            <option value="ALL" ${f.subtopic==='ALL'?'selected':''}>全部考点（${subList.length} 个细项）</option>
            ${subList.map(st => `
              <option value="${st.id}" ${f.subtopic===st.id?'selected':''}>${st.id} ${st.name} [${st.freq}]</option>
            `).join('')}
          </select>
        </div>

        <div class="filter-row">
          <span class="filter-label">难度：</span>
          <button class="chip ${f.difficulty===0?'active':''}" data-f-diff="0">全部等级</button>
          ${syl.difficulties.map(d => `
            <button class="chip diff-chip-${d.level} ${f.difficulty===d.level?'active':''}" data-f-diff="${d.level}">
              ${d.name} ${d.stars}
            </button>
          `).join('')}
          <button class="btn btn-sm btn-ghost" id="btnResetFilters" style="margin-left:auto;">重置筛选</button>
        </div>
      </div>

      <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:12px;font-size:13px;color:var(--text-soft);">
        <span>当前共筛选出 <strong style="color:var(--text);">${totalFiltered}</strong> 道题（第 ${f.page} / ${totalPages} 页）</span>
        <span>提示：点击任意题目卡片展开完整 LaTeX 题面、可折叠解答与个人笔记</span>
      </div>

      <div class="problem-list" id="problemListBox">
        ${pageItems.length === 0 ? `<div class="card empty-state">没有符合当前筛选条件的题目，请调整筛选项或重置筛选。</div>` :
          pageItems.map(p => renderProblemCardHtml(p)).join('')
        }
      </div>

      ${totalPages > 1 ? `
        <div class="pagination">
          <button class="btn btn-sm" id="btnPrevPage" ${f.page<=1?'disabled':''}>← 上一页</button>
          <span style="font-size:13px;color:var(--text-muted);padding:0 10px;">第 ${f.page} / ${totalPages} 页</span>
          <button class="btn btn-sm" id="btnNextPage" ${f.page>=totalPages?'disabled':''}>下一页 →</button>
        </div>
      ` : ''}
    `;

    // Bind filter events
    const searchEl = document.getElementById('pbSearch');
    let searchTimer = null;
    searchEl.addEventListener('input', () => {
      clearTimeout(searchTimer);
      searchTimer = setTimeout(() => {
        state.filter.query = searchEl.value;
        state.filter.page = 1;
        renderProblemBank();
      }, 220);
    });
    document.getElementById('pbSource').addEventListener('change', (e) => {
      state.filter.source = e.target.value; state.filter.page = 1; renderProblemBank();
    });
    document.getElementById('pbStatus').addEventListener('change', (e) => {
      state.filter.status = e.target.value; state.filter.page = 1; renderProblemBank();
    });
    document.getElementById('pbSort').addEventListener('change', (e) => {
      state.filter.sort = e.target.value; state.filter.page = 1; renderProblemBank();
    });
    document.getElementById('pbSubtopic').addEventListener('change', (e) => {
      state.filter.subtopic = e.target.value; state.filter.page = 1; renderProblemBank();
    });
    body.querySelectorAll('[data-f-mod]').forEach(btn => {
      btn.addEventListener('click', () => {
        state.filter.module = btn.dataset.fMod;
        state.filter.subtopic = 'ALL';
        state.filter.page = 1;
        renderProblemBank();
      });
    });
    body.querySelectorAll('[data-f-diff]').forEach(btn => {
      btn.addEventListener('click', () => {
        state.filter.difficulty = Number(btn.dataset.fDiff);
        state.filter.page = 1;
        renderProblemBank();
      });
    });
    document.getElementById('btnResetFilters').addEventListener('click', () => {
      state.filter = Object.assign(state.filter, {
        module: 'ALL', subtopic: 'ALL', difficulty: 0, source: 'ALL', status: 'ALL', query: '', sort: 'default', page: 1
      });
      renderProblemBank();
    });
    const prevBtn = document.getElementById('btnPrevPage');
    const nextBtn = document.getElementById('btnNextPage');
    if (prevBtn) prevBtn.addEventListener('click', () => { if (state.filter.page > 1) { state.filter.page--; renderProblemBank(); window.scrollTo({ top: 0, behavior: 'smooth' }); } });
    if (nextBtn) nextBtn.addEventListener('click', () => { if (state.filter.page < totalPages) { state.filter.page++; renderProblemBank(); window.scrollTo({ top: 0, behavior: 'smooth' }); } });

    bindProblemCardClicks(body);
  }

  function renderProblemCardHtml(p) {
    const st = state.subtopicMap[p.subtopic];
    const diffInfo = window.MATH_SYLLABUS.difficulties[p.difficulty - 1];
    const userSt = state.user.status[p.id] || '';
    const isBm = !!state.user.bookmarks[p.id];
    const hasNote = !!(state.user.notes[p.id] && state.user.notes[p.id].trim());

    return `
      <div class="problem-item ${userSt==='done'?'status-done':(userSt==='review'?'status-review':'')}" data-open-prob="${escapeHtml(p.id)}">
        <div class="problem-head">
          <span class="diff-badge diff-${p.difficulty}">Lv.${p.difficulty} ${diffInfo.stars}</span>
          <span class="badge badge-source">${escapeHtml(p.sourceLabel)}</span>
          <span class="badge badge-core">${escapeHtml(st ? `${st.id} ${st.name.replace(/（.*?）/g,'')}` : p.subtopic)}</span>
          <span class="problem-id">${escapeHtml(p.id)}</span>
          ${practice.badge(p)}
          ${p.pdfPage ? `<span class="badge badge-skip">PDF P.${p.pdfPage}</span>` : ''}
          <span style="margin-left:auto;display:flex;align-items:center;gap:8px;font-size:12px;">
            ${userSt==='done' ? `<span style="color:var(--green-ink);font-weight:600;">${ico('check','ico-sm')} 已掌握</span>` : ''}
            ${userSt==='review' ? `<span style="color:var(--orange-ink);font-weight:600;">${ico('repeat','ico-sm')} 待复习</span>` : ''}
            ${isBm ? `<span style="color:var(--primary);" title="已收藏">${ico('bookmark','ico-sm')}</span>` : ''}
            ${hasNote ? `<span style="color:var(--text-soft);" title="有笔记">${ico('note','ico-sm')}</span>` : ''}
          </span>
        </div>
        <div class="problem-title">${escapeHtml(p.title)}</div>
        ${(p.tags && p.tags.length) ? `
          <div class="problem-tags">
            ${p.tags.slice(0, 6).map(t => `<span class="tag-pill">${escapeHtml(t)}</span>`).join('')}
          </div>
        ` : ''}
      </div>
    `;
  }

  function bindProblemCardClicks(container) {
    container.querySelectorAll('[data-open-prob]').forEach(card => {
      card.addEventListener('click', () => openProblemModal(card.dataset.openProb));
    });
  }

  // ---------------- View 3: Knowledge Learning (Full Textbook Catalog + Tiered Guides) ----------------
  function renderKnowledgeView() {
    const body = document.getElementById('pageBody');
    const kState = state.knowledge;
    const filteredChapters = state.allChapters.filter(ch =>
      kState.bookFilter === 'ALL' || ch.book === kState.bookFilter
    );
    let currentCh = filteredChapters.find(c => c.id === kState.chapterId) || filteredChapters[0];
    if (currentCh) kState.chapterId = currentCh.id;

    const m1Chs = filteredChapters.filter(c => c.book === '数学I');
    const m2Chs = filteredChapters.filter(c => c.book === '数学II');

    const linkedProbs = currentCh
      ? state.allProblems.filter(p => currentCh.linkedSubtopics.includes(p.subtopic) || (p.allSubtopics && p.allSubtopics.some(s => currentCh.linkedSubtopics.includes(s))))
      : [];
    const currentCat = currentCh ? state.catalogByChapter[currentCh.chapterId || currentCh.id] : null;
    const chFormulas = currentCh ? state.allFormulas.filter(f => f.chapterId === currentCh.id) : [];

    const tiersToShow = kState.tier === 'all' ? ['basic', 'standard', 'advanced'] : [kState.tier];
    const tierMeta = {
      basic: { label: '基础 · Basic', pillCls: 'pill-basic', cardCls: 'tier-basic' },
      standard: { label: '标准 · Standard', pillCls: 'pill-standard', cardCls: 'tier-standard' },
      advanced: { label: '进阶 · Advanced', pillCls: 'pill-advanced', cardCls: 'tier-advanced' }
    };

    const renderChBtn = (ch) => {
      const cat = state.catalogByChapter[ch.id];
      let secCount = 0, itemCount = 0, fCount = 0;
      if (cat) {
        secCount = (cat.sections || []).length;
        (cat.sections || []).forEach(s => {
          itemCount += (s.items || []).length;
          (s.items || []).forEach(it => { fCount += (it.formulas || []).length; });
        });
      }
      return `
        <button class="chapter-btn ${ch.id === currentCh.id ? 'active' : ''}" data-select-ch="${ch.id}">
          <span>${ch.chapterNum} · ${ch.title.split('（')[0]}</span>
          <span class="chapter-btn-sub">${secCount}节 · ${itemCount}项 · ${fCount}公式 · ${ch.priority === 'core' ? '必考' : (ch.priority === 'optional' ? '东大保险' : '可省略')}</span>
        </button>
      `;
    };

    // Build Full Textbook Catalog HTML for current chapter
    let catalogHtml = '';
    if (currentCh && kState.mode === 'catalog') {
      if (!currentCat) {
        catalogHtml = `<div class="card empty-state">本章完整教材目录加载中…</div>`;
      } else {
        const secs = currentCat.sections || [];
        let totalItems = 0, mustItems = 0, skipItems = 0;
        secs.forEach(s => (s.items || []).forEach(it => {
          const st = it.examStatus || s.examStatus || 'must';
          totalItems++;
          if (st === 'must' || st === 'todai') mustItems++;
          if (st === 'skip') skipItems++;
        }));

        const secBlocks = secs.map((sec, sIdx) => {
          const visibleItems = (sec.items || []).map((it, iIdx) => ({ it, iIdx })).filter(({ it }) => {
            const st = it.examStatus || sec.examStatus || 'must';
            return matchesExamFilter(st, kState.examFilter);
          });
          if (visibleItems.length === 0) return '';
          const secStatus = sec.examStatus || 'must';
          const secKey = `${currentCh.id}:${sIdx}`;
          const isCollapsed = !!kState.collapsedSecs[secKey];
          const pdfLink = currentCat.pdf && sec.pdfPage ? `../${encodeURIComponent(currentCat.pdf)}#page=${sec.pdfPage}` : '';

          return `
            <div class="sec-block ${secStatus === 'skip' ? 'is-skip' : ''} ${isCollapsed ? 'is-collapsed' : ''}" id="sec-anchor-${sIdx}">
              <div class="sec-block-head" data-toggle-sec="${secKey}">
                <div style="display:flex;align-items:center;flex-wrap:wrap;gap:8px;">
                  <span class="sec-chevron">${ico('chevronDown', 'ico-sm')}</span>
                  <span class="sec-block-title">${escapeHtml(sec.secCode)} ${escapeHtml(sec.title)}</span>
                  ${examStatusBadgeHtml(secStatus, sec.examNote)}
                  <span style="font-family:var(--font-mono);font-size:11px;color:var(--text-soft);">${visibleItems.length} 项</span>
                </div>
                <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
                  ${sec.examNote ? `<span style="font-size:12px;color:var(--text-soft);">${escapeHtml(sec.examNote)}</span>` : ''}
                  ${pdfLink ? `<a class="btn btn-sm" href="${pdfLink}" target="_blank" rel="noopener" data-stop-prop="1">${ico('external','ico-sm')} PDF P.${sec.pdfPage}</a>` : ''}
                </div>
              </div>
              <div class="sec-block-body">
                ${visibleItems.map(({ it, iIdx }) => {
                  const st = it.examStatus || secStatus;
                  const note = it.examNote || '';
                  return `
                    <div class="sec-item ${st === 'skip' ? 'is-skip-item' : ''}">
                      <div class="sec-item-head">
                        <span class="sec-item-code">${escapeHtml(it.code)}</span>
                        <span class="sec-item-title">${escapeHtml(it.title)}</span>
                        ${examStatusBadgeHtml(st, note)}
                        ${note ? `<span style="font-size:11.5px;color:var(--text-soft);">${escapeHtml(note)}</span>` : ''}
                      </div>
                      ${it.summary ? `<div class="sec-item-summary">${renderRichMarkdown(it.summary)}</div>` : ''}
                      ${(it.formulas && it.formulas.length) ? `
                        <div class="formula-list">
                          ${it.formulas.map((f, fIdx) => {
                            const fid = `${currentCh.id}:${sIdx}:${iIdx}:${fIdx}`;
                            const m = getFormulaMastery(fid);
                            return `
                              <div class="formula-row ${m ? 'm-' + m : ''}">
                                <div class="formula-row-top">
                                  ${f.eqNum ? `<span class="eq-num-badge">${escapeHtml(f.eqNum)}</span>` : '<span class="eq-num-badge">要点</span>'}
                                  <strong>${escapeHtml(f.name || '')}</strong>
                                </div>
                                <div class="formula-math-display">$$${escapeHtml(f.full || '')}$$</div>
                                <div class="formula-row-foot">
                                  ${f.hint ? `<div class="formula-hint">注：${renderRichMarkdown(f.hint)}</div>` : '<span></span>'}
                                  <div class="mastery-btns">
                                    <button class="m-btn ${m==='mastered'?'active-mastered':''}" data-set-fm="${fid}" data-fm-lv="mastered" title="标记为已熟记">熟记</button>
                                    <button class="m-btn ${m==='fuzzy'?'active-fuzzy':''}" data-set-fm="${fid}" data-fm-lv="fuzzy" title="标记为模糊待强化">模糊</button>
                                    <button class="m-btn ${m==='forgot'?'active-forgot':''}" data-set-fm="${fid}" data-fm-lv="forgot" title="标记为未掌握">未掌</button>
                                  </div>
                                </div>
                              </div>
                            `;
                          }).join('')}
                        </div>
                      ` : ''}
                    </div>
                  `;
                }).join('')}
              </div>
            </div>
          `;
        }).join('');

        const anyExpanded = secs.some((_, idx) => !kState.collapsedSecs[`${currentCh.id}:${idx}`]);
        catalogHtml = `
          <div class="filter-panel" style="padding:11px 14px;">
            <div class="filter-row">
              <span class="filter-label">考纲</span>
              <button class="chip ${kState.examFilter==='ALL'?'active':''}" data-kef="ALL">全部 (${totalItems}项 / ${chFormulas.length}式)</button>
              <button class="chip ${kState.examFilter==='exam_needed'?'active':''}" data-kef="exam_needed">只看我要考的 (${mustItems})</button>
              <button class="chip ${kState.examFilter==='must'?'active':''}" data-kef="must">两校必考</button>
              <button class="chip ${kState.examFilter==='todai'?'active':''}" data-kef="todai">东大保险</button>
              <button class="chip ${kState.examFilter==='optional'?'active':''}" data-kef="optional">了解选学</button>
              <button class="chip ${kState.examFilter==='skip'?'active':''}" data-kef="skip">可省略 (${skipItems})</button>
              <button class="btn btn-sm btn-ghost" id="btnToggleAllSecs" style="margin-left:auto;">${anyExpanded ? '全部折叠' : '全部展开'}</button>
            </div>
          </div>
          ${secBlocks || '<div class="card empty-state">本章在该考纲筛选下没有条目，可切换为「全部」查看。</div>'}
        `;
      }
    }

    const curChIdx = filteredChapters.findIndex(c => currentCh && c.id === currentCh.id);
    const curCatSecs = (currentCat && currentCat.sections) ? currentCat.sections : [];

    body.innerHTML = `
      <div class="mobile-chapter-picker">
        <div style="display:flex;align-items:center;gap:6px;margin-bottom:8px;">
          <button class="chip ${kState.bookFilter==='ALL'?'active':''}" data-kbook="ALL" style="flex:1;text-align:center;">全部</button>
          <button class="chip ${kState.bookFilter==='数学I'?'active':''}" data-kbook="数学I" style="flex:1;text-align:center;">数学 I</button>
          <button class="chip ${kState.bookFilter==='数学II'?'active':''}" data-kbook="数学II" style="flex:1;text-align:center;">数学 II</button>
        </div>
        <div class="chapter-stepper">
          <button class="chapter-step-btn" id="btnPrevChapter" aria-label="上一章" ${curChIdx <= 0 ? 'disabled' : ''}>${ico('chevronLeft')}</button>
          <select class="select-input" id="mobileChapterSel">
            ${filteredChapters.map(ch => `
              <option value="${ch.id}" ${currentCh && ch.id === currentCh.id ? 'selected' : ''}>
                ${ch.book} · ${ch.chapterNum} ${ch.title.split('（')[0]}
              </option>
            `).join('')}
          </select>
          <button class="chapter-step-btn" id="btnNextChapter" aria-label="下一章" ${curChIdx < 0 || curChIdx >= filteredChapters.length - 1 ? 'disabled' : ''}>${ico('chevronRight')}</button>
        </div>
        ${kState.mode === 'catalog' && curCatSecs.length > 1 ? `
          <div class="sec-jump-strip">
            <span style="font-family:var(--font-mono);font-size:10.5px;color:var(--text-soft);flex-shrink:0;">定位</span>
            ${curCatSecs.map((s, idx) => `
              <button class="sec-jump-pill ${s.examStatus === 'skip' ? 'is-skip-pill' : ''}" data-jump-sec="${idx}" title="${escapeHtml(s.title)}">
                ${escapeHtml(s.secCode)}
              </button>
            `).join('')}
          </div>
        ` : ''}
      </div>

      <div class="knowledge-layout">
        <aside class="chapter-nav">
          <div style="display:flex;gap:5px;margin-bottom:8px;">
            <button class="chip ${kState.bookFilter==='ALL'?'active':''}" data-kbook="ALL" style="flex:1;text-align:center;">全部</button>
            <button class="chip ${kState.bookFilter==='数学I'?'active':''}" data-kbook="数学I" style="flex:1;text-align:center;">数学 I</button>
            <button class="chip ${kState.bookFilter==='数学II'?'active':''}" data-kbook="数学II" style="flex:1;text-align:center;">数学 II</button>
          </div>
          ${m1Chs.length ? `<div class="chapter-group-label">VOL. I · 数学 I（1–3 編）</div>${m1Chs.map(renderChBtn).join('')}` : ''}
          ${m2Chs.length ? `<div class="chapter-group-label">VOL. II · 数学 II（4–6 編）</div>${m2Chs.map(renderChBtn).join('')}` : ''}
        </aside>

        <section id="knowledgeMain">
          ${currentCh ? `
            <div class="card" style="margin-bottom:14px;">
              <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;margin-bottom:10px;">
                <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
                  <span class="badge ${currentCh.priority==='core'?'badge-core':(currentCh.priority==='optional'?'badge-optional':'badge-skip')}">${currentCh.book} · ${currentCh.chapterNum}</span>
                  <span class="badge badge-source">${currentCh.examBadge}</span>
                </div>
                <div class="ch-action-grid">
                  <button class="btn btn-sm" id="btnQuizChapterFormulas">${ico('sigma','ico-sm')} 测验本章公式 (${chFormulas.length})</button>
                  <button class="btn btn-primary btn-sm" id="btnJumpChapterProbs">${ico('target','ico-sm')} 刷本章题库 (${linkedProbs.length})</button>
                </div>
              </div>
              <h2 style="font-size:21px;margin-bottom:6px;">${currentCh.title}</h2>
              <div style="font-family:var(--font-mono);font-size:12px;color:var(--text-soft);margin-bottom:8px;">教材节次：${currentCh.sections}</div>
              <p style="font-size:14px;color:var(--text-muted);">${currentCh.overview}</p>
            </div>

            <div class="tier-tabs" style="margin-top:0;">
              <button class="tier-tab ${kState.mode==='catalog'?'active-all':''}" data-kmode="catalog">
                ${ico('book','ico-sm')} 教材全知识点与公式清单（§1–§N · ${chFormulas.length}式）
              </button>
              <button class="tier-tab ${kState.mode==='guides'?'active-standard':''}" data-kmode="guides">
                ${ico('target','ico-sm')} 基础 / 标准 / 进阶精讲 + 小例题（${currentCh.levels.basic.length + currentCh.levels.standard.length + currentCh.levels.advanced.length}讲）
              </button>
            </div>

            ${kState.mode === 'catalog' ? catalogHtml : `
              <div class="tier-tabs">
                <button class="tier-tab ${kState.tier==='all'?'active-all':''}" data-ktier="all">
                  全部层级 (${currentCh.levels.basic.length + currentCh.levels.standard.length + currentCh.levels.advanced.length})
                </button>
                <button class="tier-tab ${kState.tier==='basic'?'active-basic':''}" data-ktier="basic">
                  基础 (${currentCh.levels.basic.length})
                </button>
                <button class="tier-tab ${kState.tier==='standard'?'active-standard':''}" data-ktier="standard">
                  标准 (${currentCh.levels.standard.length})
                </button>
                <button class="tier-tab ${kState.tier==='advanced'?'active-advanced':''}" data-ktier="advanced">
                  进阶 (${currentCh.levels.advanced.length})
                </button>
              </div>

              ${tiersToShow.map(tier => {
                const items = currentCh.levels[tier] || [];
                const meta = tierMeta[tier];
                return items.map((kp, idx) => {
                  const kpKey = `${currentCh.id}:${tier}:${idx}`;
                  const mastered = !!state.user.kpDone[kpKey];
                  return `
                    <article class="kp-card ${meta.cardCls}">
                      <div class="kp-header">
                        <div>
                          <span class="kp-tier-pill ${meta.pillCls}" style="margin-bottom:6px;display:inline-block;">${meta.label}</span>
                          <h3 class="kp-title">${kp.title}</h3>
                        </div>
                        <button class="btn btn-sm ${mastered ? 'btn-success' : ''}" data-toggle-kp="${kpKey}">
                          ${mastered ? `${ico('check','ico-sm')} 已掌握` : '标记掌握'}
                        </button>
                      </div>
                      <div class="kp-body">${renderRichMarkdown(kp.summary)}</div>
                      ${kp.examTip ? `<div class="exam-tip"><strong>考场要点：</strong>${renderRichMarkdown(kp.examTip)}</div>` : ''}
                      <div class="mini-example">
                        <div class="mini-example-label">
                          <span>EXAMPLE · 配套小例题</span>
                          <button class="btn btn-sm" data-toggle-ex="${kpKey}">展开分步解答 ▾</button>
                        </div>
                        <div class="kp-body" style="margin-bottom:0;">${renderRichMarkdown(kp.example.q)}</div>
                        <div class="mini-answer" id="ex-ans-${kpKey.replace(/:/g,'-')}" style="display:none;">
                          <div style="font-family:var(--font-mono);font-size:11.5px;font-weight:700;color:var(--green-ink);margin-bottom:6px;">SOLUTION · 参考分步解答</div>
                          ${renderRichMarkdown(kp.example.a)}
                        </div>
                      </div>
                    </article>
                  `;
                }).join('');
              }).join('')}
            `}
          ` : ''}
        </section>
      </div>
    `;

    // Bind knowledge interactions
    body.querySelectorAll('[data-kbook]').forEach(b => {
      b.addEventListener('click', () => { state.knowledge.bookFilter = b.dataset.kbook; renderKnowledgeView(); });
    });
    body.querySelectorAll('[data-select-ch]').forEach(b => {
      b.addEventListener('click', () => { state.knowledge.chapterId = b.dataset.selectCh; renderKnowledgeView(); window.scrollTo({ top: 0, behavior: 'smooth' }); });
    });
    const mobChSel = document.getElementById('mobileChapterSel');
    if (mobChSel) {
      mobChSel.addEventListener('change', (e) => {
        state.knowledge.chapterId = e.target.value;
        renderKnowledgeView();
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    }
    const btnPrevCh = document.getElementById('btnPrevChapter');
    const btnNextCh = document.getElementById('btnNextChapter');
    if (btnPrevCh && curChIdx > 0) {
      btnPrevCh.addEventListener('click', () => {
        state.knowledge.chapterId = filteredChapters[curChIdx - 1].id;
        renderKnowledgeView();
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    }
    if (btnNextCh && curChIdx >= 0 && curChIdx < filteredChapters.length - 1) {
      btnNextCh.addEventListener('click', () => {
        state.knowledge.chapterId = filteredChapters[curChIdx + 1].id;
        renderKnowledgeView();
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    }
    body.querySelectorAll('[data-jump-sec]').forEach(b => {
      b.addEventListener('click', () => {
        const sIdx = Number(b.dataset.jumpSec);
        const secKey = `${currentCh.id}:${sIdx}`;
        // Ensure target section is expanded before scrolling to it
        if (state.knowledge.collapsedSecs[secKey]) {
          delete state.knowledge.collapsedSecs[secKey];
          renderKnowledgeView();
        }
        const targetEl = document.getElementById(`sec-anchor-${sIdx}`);
        if (targetEl) targetEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    });
    body.querySelectorAll('[data-stop-prop]').forEach(a => {
      a.addEventListener('click', (e) => e.stopPropagation());
    });
    body.querySelectorAll('[data-toggle-sec]').forEach(head => {
      head.addEventListener('click', () => {
        const key = head.dataset.toggleSec;
        if (state.knowledge.collapsedSecs[key]) delete state.knowledge.collapsedSecs[key];
        else state.knowledge.collapsedSecs[key] = true;
        renderKnowledgeView();
      });
    });
    const btnToggleAllSecs = document.getElementById('btnToggleAllSecs');
    if (btnToggleAllSecs && currentCat) {
      btnToggleAllSecs.addEventListener('click', () => {
        const secs = currentCat.sections || [];
        const anyOpen = secs.some((_, idx) => !state.knowledge.collapsedSecs[`${currentCh.id}:${idx}`]);
        secs.forEach((_, idx) => {
          const k = `${currentCh.id}:${idx}`;
          if (anyOpen) state.knowledge.collapsedSecs[k] = true;
          else delete state.knowledge.collapsedSecs[k];
        });
        renderKnowledgeView();
      });
    }
    body.querySelectorAll('[data-kmode]').forEach(b => {
      b.addEventListener('click', () => { state.knowledge.mode = b.dataset.kmode; renderKnowledgeView(); });
    });
    body.querySelectorAll('[data-kef]').forEach(b => {
      b.addEventListener('click', () => { state.knowledge.examFilter = b.dataset.kef; renderKnowledgeView(); });
    });
    body.querySelectorAll('[data-ktier]').forEach(b => {
      b.addEventListener('click', () => { state.knowledge.tier = b.dataset.ktier; renderKnowledgeView(); });
    });
    body.querySelectorAll('[data-toggle-kp]').forEach(b => {
      b.addEventListener('click', () => {
        const key = b.dataset.toggleKp;
        state.user.kpDone[key] = !state.user.kpDone[key];
        saveUserData();
        if (window.MathSupabase && window.MathSupabase.isSignedIn()) {
          window.MathSupabase.syncKnowledgePoint(key, state.user.kpDone[key]);
        }
        renderKnowledgeView();
      });
    });
    body.querySelectorAll('[data-toggle-ex]').forEach(b => {
      b.addEventListener('click', () => {
        const ansEl = document.getElementById('ex-ans-' + b.dataset.toggleEx.replace(/:/g, '-'));
        if (!ansEl) return;
        const isHidden = ansEl.style.display === 'none';
        ansEl.style.display = isHidden ? 'block' : 'none';
        b.textContent = isHidden ? '收起解答 ▴' : '展开分步解答 ▾';
        if (isHidden) triggerKatex(ansEl);
      });
    });
    body.querySelectorAll('[data-set-fm]').forEach(b => {
      b.addEventListener('click', () => {
        const fid = b.dataset.setFm;
        const lv = b.dataset.fmLv;
        const cur = getFormulaMastery(fid);
        setFormulaMastery(fid, cur === lv ? '' : lv);
        renderKnowledgeView();
      });
    });
    const jumpBtn = document.getElementById('btnJumpChapterProbs');
    if (jumpBtn && currentCh) {
      jumpBtn.addEventListener('click', () => {
        state.filter.module = currentCh.module;
        state.filter.subtopic = currentCh.linkedSubtopics.length === 1 ? currentCh.linkedSubtopics[0] : 'ALL';
        state.filter.difficulty = 0;
        state.filter.page = 1;
        switchView('problems');
      });
    }
    const quizChBtn = document.getElementById('btnQuizChapterFormulas');
    if (quizChBtn && currentCh) {
      quizChBtn.addEventListener('click', () => {
        state.formulasView.tab = 'quiz';
        state.quiz.active = false;
        state.quiz.finished = false;
        state.quiz.scope = 'chapter';
        state.quiz.chapterId = currentCh.id;
        switchView('formulas');
      });
    }

    triggerKatex(document.getElementById('knowledgeMain'));
  }

  // ---------------- View 3B: Formulas Compendium & Mastery Quiz ----------------
  function shuffleArr(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const tmp = a[i]; a[i] = a[j]; a[j] = tmp;
    }
    return a;
  }

  function buildQuizPool() {
    const q = state.quiz;
    let pool = state.allFormulas.filter(f => f.full && f.full.trim());
    if (q.scope === 'exam_needed') pool = pool.filter(f => f.examStatus === 'must' || f.examStatus === 'todai');
    else if (q.scope === 'must') pool = pool.filter(f => f.examStatus === 'must');
    else if (q.scope === 'weak') pool = pool.filter(f => {
      const m = getFormulaMastery(f.id);
      return m === 'forgot' || m === 'fuzzy' || (m === '' && (f.examStatus === 'must' || f.examStatus === 'todai'));
    });
    else if (q.scope === 'module') pool = pool.filter(f => f.module === q.moduleId);
    else if (q.scope === 'chapter') pool = pool.filter(f => f.chapterId === q.chapterId);
    return pool;
  }

  function startFormulaQuiz(customIds) {
    const q = state.quiz;
    let pool = customIds
      ? customIds.map(id => state.formulaMap[id]).filter(Boolean)
      : buildQuizPool();
    if (!pool.length) {
      alert('当前所选范围内没有可用公式，请调整测验范围！');
      return;
    }
    const shuffled = shuffleArr(pool);
    const picked = (q.count > 0 && !customIds) ? shuffled.slice(0, Math.min(q.count, shuffled.length)) : shuffled;

    // Pre-generate 4 options for MCQ modes using same-module formulas as smart distractors
    q.items = picked.map(f => {
      let sameMod = state.allFormulas.filter(x => x.id !== f.id && x.module === f.module && x.full !== f.full && x.name !== f.name);
      if (sameMod.length < 3) sameMod = state.allFormulas.filter(x => x.id !== f.id && x.full !== f.full);
      const distractors = shuffleArr(sameMod).slice(0, 3);
      const opts = shuffleArr([f, ...distractors]);
      return { formula: f, options: opts };
    });
    q.active = true;
    q.finished = false;
    q.index = 0;
    q.revealed = false;
    q.selectedOpt = null;
    q.results = [];
    renderFormulasView();
  }

  function renderFormulasView() {
    const body = document.getElementById('pageBody');
    const fv = state.formulasView;
    const allF = state.allFormulas;

    // Mastery summary stats
    const examF = allF.filter(f => f.examStatus === 'must' || f.examStatus === 'todai');
    let masteredAll = 0, fuzzyAll = 0, forgotAll = 0, masteredExam = 0;
    allF.forEach(f => {
      const m = getFormulaMastery(f.id);
      if (m === 'mastered') { masteredAll++; if (f.examStatus === 'must' || f.examStatus === 'todai') masteredExam++; }
      else if (m === 'fuzzy') fuzzyAll++;
      else if (m === 'forgot') forgotAll++;
    });
    const examPct = examF.length ? Math.round((masteredExam * 100) / examF.length) : 0;

    let tabContentHtml = '';

    if (fv.tab === 'list') {
      const qStr = (fv.query || '').trim().toLowerCase();
      const filtered = allF.filter(f => {
        if (fv.module !== 'ALL' && f.module !== fv.module) return false;
        if (!matchesExamFilter(f.examStatus, fv.examFilter)) return false;
        if (fv.masteryFilter !== 'ALL') {
          const m = getFormulaMastery(f.id);
          if (fv.masteryFilter === 'untested' && m !== '') return false;
          if (fv.masteryFilter !== 'untested' && m !== fv.masteryFilter) return false;
        }
        if (qStr) {
          const hay = `${f.eqNum} ${f.name} ${f.secTitle} ${f.itemTitle} ${f.chapterTitle} ${f.hint} ${f.full}`.toLowerCase();
          if (!hay.includes(qStr)) return false;
        }
        return true;
      });
      const totalPages = Math.max(1, Math.ceil(filtered.length / fv.pageSize));
      if (fv.page > totalPages) fv.page = totalPages;
      const pageItems = filtered.slice((fv.page - 1) * fv.pageSize, fv.page * fv.pageSize);

      tabContentHtml = `
        <div class="filter-panel">
          <div class="filter-row filter-row-wrap">
            <input class="search-input" id="fmSearch" type="text" value="${escapeHtml(fv.query)}" placeholder="搜索公式编号（如 (1.45) / (4.1)）、公式名称（如 Parseval / 留数 / 雅可比）..." />
            <select class="select-input" id="fmMasterySel">
              <option value="ALL" ${fv.masteryFilter==='ALL'?'selected':''}>全部掌握状态</option>
              <option value="untested" ${fv.masteryFilter==='untested'?'selected':''}>尚未检测</option>
              <option value="forgot" ${fv.masteryFilter==='forgot'?'selected':''}>未掌握</option>
              <option value="fuzzy" ${fv.masteryFilter==='fuzzy'?'selected':''}>有点模糊</option>
              <option value="mastered" ${fv.masteryFilter==='mastered'?'selected':''}>已熟记</option>
            </select>
            <button class="btn btn-sm ${fv.maskAll ? 'btn-warn' : ''}" id="btnToggleMaskAll">
              ${fv.maskAll ? `${ico('eye','ico-sm')} 取消遮罩` : `${ico('eyeOff','ico-sm')} 遮罩默背模式`}
            </button>
          </div>
          <div class="filter-row">
            <span class="filter-label">模块</span>
            <button class="chip ${fv.module==='ALL'?'active':''}" data-fm-mod="ALL">全部 (${allF.length})</button>
            ${window.MATH_SYLLABUS.modules.map(m => `
              <button class="chip ${fv.module===m.id?'active':''}" data-fm-mod="${m.id}">${m.id} ${m.name}</button>
            `).join('')}
          </div>
          <div class="filter-row">
            <span class="filter-label">考纲</span>
            <button class="chip ${fv.examFilter==='exam_needed'?'active':''}" data-fm-ef="exam_needed">只看我要考的 (${examF.length})</button>
            <button class="chip ${fv.examFilter==='must'?'active':''}" data-fm-ef="must">两校必考</button>
            <button class="chip ${fv.examFilter==='todai'?'active':''}" data-fm-ef="todai">东大保险</button>
            <button class="chip ${fv.examFilter==='optional'?'active':''}" data-fm-ef="optional">了解选学</button>
            <button class="chip ${fv.examFilter==='skip'?'active':''}" data-fm-ef="skip">可省略</button>
            <button class="chip ${fv.examFilter==='ALL'?'active':''}" data-fm-ef="ALL">全部 (${allF.length})</button>
          </div>
        </div>

        <div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:8px;margin-bottom:12px;font-size:13px;color:var(--text-soft);">
          <span>共筛选出 <strong style="color:var(--text);">${filtered.length}</strong> 条公式（第 ${fv.page} / ${totalPages} 页）</span>
          <button class="btn btn-primary btn-sm" id="btnStartQuizFromFiltered">${ico('sigma','ico-sm')} 用当前筛选开始测验</button>
        </div>

        <div class="formula-list" id="formulaListContainer">
          ${pageItems.length === 0 ? `<div class="card empty-state">没有匹配的公式，请调整筛选条件。</div>` : pageItems.map(f => {
            const m = getFormulaMastery(f.id);
            const isMasked = fv.maskAll && !fv.revealedIds[f.id];
            const pdfHref = f.pdf && f.pdfPage ? `../${encodeURIComponent(f.pdf)}#page=${f.pdfPage}` : '';
            return `
              <div class="formula-row ${m ? 'm-' + m : ''}">
                <div class="formula-row-top">
                  ${f.eqNum ? `<span class="eq-num-badge">${escapeHtml(f.eqNum)}</span>` : '<span class="eq-num-badge">核心</span>'}
                  ${examStatusBadgeHtml(f.examStatus, f.examNote)}
                  <span class="badge badge-source">${escapeHtml(f.book)} · ${escapeHtml(f.secCode)} ${escapeHtml(f.itemCode)}</span>
                  <strong>${escapeHtml(f.name)}</strong>
                  ${pdfHref ? `<a href="${pdfHref}" target="_blank" rel="noopener" style="font-family:var(--font-mono);font-size:11px;color:var(--primary);text-decoration:none;">P.${f.pdfPage}</a>` : ''}
                </div>
                ${isMasked ? `
                  <div style="display:flex;align-items:center;flex-wrap:wrap;gap:12px;padding:6px 4px;">
                    ${f.lhs ? `<span>$${escapeHtml(f.lhs)}$</span>` : ''}
                    <span class="formula-veil" data-reveal-fid="${f.id}">${ico('eye','ico-sm')} 点击揭示右侧公式</span>
                  </div>
                ` : `
                  <div class="formula-math-display">$$${escapeHtml(f.full)}$$</div>
                `}
                <div class="formula-row-foot">
                  ${(!isMasked && f.hint) ? `<div class="formula-hint">注：${renderRichMarkdown(f.hint)}</div>` : '<span></span>'}
                  <div class="mastery-btns">
                    <button class="m-btn ${m==='mastered'?'active-mastered':''}" data-set-fm="${f.id}" data-fm-lv="mastered">熟记</button>
                    <button class="m-btn ${m==='fuzzy'?'active-fuzzy':''}" data-set-fm="${f.id}" data-fm-lv="fuzzy">模糊</button>
                    <button class="m-btn ${m==='forgot'?'active-forgot':''}" data-set-fm="${f.id}" data-fm-lv="forgot">未掌</button>
                  </div>
                </div>
              </div>
            `;
          }).join('')}
        </div>

        ${totalPages > 1 ? `
          <div class="pagination">
            <button class="btn btn-sm" id="btnFmPrev" ${fv.page<=1?'disabled':''}>← 上一页</button>
            <span style="font-size:13px;color:var(--text-muted);padding:0 10px;">第 ${fv.page} / ${totalPages} 页</span>
            <button class="btn btn-sm" id="btnFmNext" ${fv.page>=totalPages?'disabled':''}>下一页 →</button>
          </div>
        ` : ''}
      `;
    } else {
      // Quiz Tab
      tabContentHtml = renderFormulaQuizHtml();
    }

    body.innerHTML = `
      <div class="stats-grid">
        <div class="stat-card">
          <div class="stat-label">必考公式掌握率（两校+东大保险）</div>
          <div class="stat-value">${examPct}%</div>
          <div class="stat-note">已熟记 ${masteredExam} / ${examF.length} 条必考公式</div>
        </div>
        <div class="stat-card">
          <div class="stat-label">已熟记公式</div>
          <div class="stat-value" style="color:var(--green-ink)">${masteredAll}</div>
          <div class="stat-note">全书共收录 ${allF.length} 条公式</div>
        </div>
        <div class="stat-card">
          <div class="stat-label">模糊待强化</div>
          <div class="stat-value" style="color:var(--orange-ink)">${fuzzyAll}</div>
          <div class="stat-note">可在测验中选「专攻薄弱项」集中攻克</div>
        </div>
        <div class="stat-card">
          <div class="stat-label">尚未掌握</div>
          <div class="stat-value" style="color:var(--red-ink)">${forgotAll}</div>
          <div class="stat-note">数据自动绑定账号云同步</div>
        </div>
      </div>

      <div class="tier-tabs" style="margin-top:0;">
        <button class="tier-tab ${fv.tab==='list'?'active-all':''}" data-ftab="list">${ico('book','ico-sm')} 全书公式总表 (${allF.length})</button>
        <button class="tier-tab ${fv.tab==='quiz'?'active-standard':''}" data-ftab="quiz">${ico('sigma','ico-sm')} 公式掌握度检测小练习</button>
      </div>

      <div id="formulasTabBody">${tabContentHtml}</div>
    `;

    // Bind top tabs
    body.querySelectorAll('[data-ftab]').forEach(b => {
      b.addEventListener('click', () => { state.formulasView.tab = b.dataset.ftab; renderFormulasView(); });
    });

    if (fv.tab === 'list') {
      const sEl = document.getElementById('fmSearch');
      let tmr = null;
      sEl.addEventListener('input', () => {
        clearTimeout(tmr);
        tmr = setTimeout(() => { state.formulasView.query = sEl.value; state.formulasView.page = 1; renderFormulasView(); }, 220);
      });
      document.getElementById('fmMasterySel').addEventListener('change', (e) => {
        state.formulasView.masteryFilter = e.target.value; state.formulasView.page = 1; renderFormulasView();
      });
      document.getElementById('btnToggleMaskAll').addEventListener('click', () => {
        state.formulasView.maskAll = !state.formulasView.maskAll;
        state.formulasView.revealedIds = {};
        renderFormulasView();
      });
      body.querySelectorAll('[data-fm-mod]').forEach(b => {
        b.addEventListener('click', () => { state.formulasView.module = b.dataset.fmMod; state.formulasView.page = 1; renderFormulasView(); });
      });
      body.querySelectorAll('[data-fm-ef]').forEach(b => {
        b.addEventListener('click', () => { state.formulasView.examFilter = b.dataset.fmEf; state.formulasView.page = 1; renderFormulasView(); });
      });
      body.querySelectorAll('[data-reveal-fid]').forEach(el => {
        el.addEventListener('click', () => { state.formulasView.revealedIds[el.dataset.revealFid] = true; renderFormulasView(); });
      });
      body.querySelectorAll('[data-set-fm]').forEach(b => {
        b.addEventListener('click', () => {
          const fid = b.dataset.setFm;
          const lv = b.dataset.fmLv;
          const cur = getFormulaMastery(fid);
          setFormulaMastery(fid, cur === lv ? '' : lv);
          renderFormulasView();
        });
      });
      const btnPrev = document.getElementById('btnFmPrev');
      const btnNext = document.getElementById('btnFmNext');
      if (btnPrev) btnPrev.addEventListener('click', () => { if (fv.page > 1) { fv.page--; renderFormulasView(); window.scrollTo({ top: 0, behavior: 'smooth' }); } });
      if (btnNext) btnNext.addEventListener('click', () => { fv.page++; renderFormulasView(); window.scrollTo({ top: 0, behavior: 'smooth' }); });
      const btnStartFiltered = document.getElementById('btnStartQuizFromFiltered');
      if (btnStartFiltered) {
        btnStartFiltered.addEventListener('click', () => {
          const qStr2 = (fv.query || '').trim().toLowerCase();
          const ids = allF.filter(f => {
            if (fv.module !== 'ALL' && f.module !== fv.module) return false;
            if (!matchesExamFilter(f.examStatus, fv.examFilter)) return false;
            if (fv.masteryFilter !== 'ALL') {
              const m = getFormulaMastery(f.id);
              if (fv.masteryFilter === 'untested' && m !== '') return false;
              if (fv.masteryFilter !== 'untested' && m !== fv.masteryFilter) return false;
            }
            if (qStr2) {
              const hay = `${f.eqNum} ${f.name} ${f.secTitle} ${f.itemTitle} ${f.chapterTitle} ${f.hint} ${f.full}`.toLowerCase();
              if (!hay.includes(qStr2)) return false;
            }
            return true;
          }).map(f => f.id);
          state.formulasView.tab = 'quiz';
          startFormulaQuiz(ids.slice(0, 25));
        });
      }
    } else {
      bindFormulaQuizEvents(body);
    }

    triggerKatex(document.getElementById('formulasTabBody'));
  }

  function renderFormulaQuizHtml() {
    const q = state.quiz;

    // 1. Finished summary screen
    if (q.finished) {
      const total = q.results.length;
      const okCnt = q.results.filter(r => r.level === 'mastered').length;
      const fuzzyCnt = q.results.filter(r => r.level === 'fuzzy').length;
      const badCnt = q.results.filter(r => r.level === 'forgot').length;
      const acc = total ? Math.round((okCnt * 100) / total) : 0;
      const weakIds = q.results.filter(r => r.level !== 'mastered').map(r => r.id);

      return `
        <div class="quiz-card">
          <div style="text-align:center;margin-bottom:20px;">
            <span class="badge badge-core" style="margin-bottom:8px;">QUIZ REPORT · 本轮公式掌握度检测完成</span>
            <h2 style="font-size:28px;margin-bottom:6px;font-family:var(--font-mono);">熟记率 ${acc}%</h2>
            <p style="color:var(--text-muted);font-size:13.5px;">共检测 ${total} 条公式：熟记 ${okCnt} · 模糊 ${fuzzyCnt} · 未掌握 ${badCnt}（结果已自动记录并同步）</p>
          </div>
          <div style="display:flex;justify-content:center;gap:10px;flex-wrap:wrap;margin-bottom:20px;">
            ${weakIds.length ? `<button class="btn btn-warn" id="btnRetryWeak">${ico('repeat','ico-sm')} 只重测本轮薄弱公式 (${weakIds.length})</button>` : ''}
            <button class="btn btn-primary" id="btnRestartNewQuiz">再来一轮新测验</button>
            <button class="btn" id="btnBackToQuizSetup">调整测验范围与题型</button>
          </div>
          ${weakIds.length ? `
            <h3 style="font-size:15px;margin-bottom:10px;">本轮需强化的公式清单</h3>
            <div class="formula-list">
              ${weakIds.map(id => {
                const f = state.formulaMap[id];
                if (!f) return '';
                return `
                  <div class="formula-row m-forgot">
                    <div class="formula-row-top">
                      ${f.eqNum ? `<span class="eq-num-badge">${escapeHtml(f.eqNum)}</span>` : ''}
                      <strong>${escapeHtml(f.name)}</strong>
                      <span class="badge badge-source">${escapeHtml(f.chapterTitle)} · ${escapeHtml(f.secCode)}</span>
                    </div>
                    <div class="formula-math-display">$$${escapeHtml(f.full)}$$</div>
                    ${f.hint ? `<div class="formula-hint">注：${renderRichMarkdown(f.hint)}</div>` : ''}
                  </div>
                `;
              }).join('')}
            </div>
          ` : `<div class="auth-alert auth-alert-ok" style="text-align:center;">本轮所有公式全部秒答熟记。</div>`}
        </div>
      `;
    }

    // 2. Setup screen
    if (!q.active) {
      const previewPool = buildQuizPool();
      return `
        <div class="quiz-card">
          <h2 style="font-size:19px;margin-bottom:6px;">配置公式掌握度检测小练习</h2>
          <p style="font-size:13.5px;color:var(--text-muted);margin-bottom:18px;">检测结果会自动更新每条公式的掌握度（熟记 / 模糊 / 未掌握），并同步至你的云端账号。</p>

          <div class="auth-form">
            <div class="form-group">
              <span class="form-label">01 · 选择检测模式</span>
              <div style="display:flex;gap:8px;flex-wrap:wrap;">
                <button class="chip ${q.mode==='flashcard'?'active':''}" data-qmode="flashcard">遮罩默写闪卡自测（推荐）</button>
                <button class="chip ${q.mode==='mcq_formula'?'active':''}" data-qmode="mcq_formula">看名称选公式（四选一）</button>
                <button class="chip ${q.mode==='mcq_name'?'active':''}" data-qmode="mcq_name">看公式选定理名称（反向辨识）</button>
              </div>
            </div>

            <div class="form-group">
              <span class="form-label">02 · 选择考察范围（当前匹配 <strong>${previewPool.length}</strong> 条公式）</span>
              <div style="display:flex;gap:8px;flex-wrap:wrap;">
                <button class="chip ${q.scope==='exam_needed'?'active':''}" data-qscope="exam_needed">只测我要考的（必考+东大保险）</button>
                <button class="chip ${q.scope==='must'?'active':''}" data-qscope="must">只测两校核心必考</button>
                <button class="chip ${q.scope==='weak'?'active':''}" data-qscope="weak">专攻模糊 / 未掌握 / 未测必考</button>
                <button class="chip ${q.scope==='module'?'active':''}" data-qscope="module">按模块测</button>
                <button class="chip ${q.scope==='chapter'?'active':''}" data-qscope="chapter">按指定章节测</button>
                <button class="chip ${q.scope==='all'?'active':''}" data-qscope="all">全书所有公式</button>
              </div>
            </div>

            ${q.scope === 'module' ? `
              <div class="form-group">
                <span class="form-label">选择模块</span>
                <select class="select-input" id="quizModSel">
                  ${window.MATH_SYLLABUS.modules.map(m => `<option value="${m.id}" ${q.moduleId===m.id?'selected':''}>${m.id} ${m.name} (${m.book})</option>`).join('')}
                </select>
              </div>
            ` : ''}

            ${q.scope === 'chapter' ? `
              <div class="form-group">
                <span class="form-label">选择具体章节</span>
                <select class="select-input" id="quizChSel">
                  ${state.allChapters.map(ch => `<option value="${ch.id}" ${q.chapterId===ch.id?'selected':''}>${ch.book} · ${ch.chapterNum} ${ch.title.split('（')[0]}</option>`).join('')}
                </select>
              </div>
            ` : ''}

            <div class="form-group">
              <span class="form-label">03 · 本轮题量</span>
              <div style="display:flex;gap:8px;flex-wrap:wrap;">
                ${[10, 15, 25, 0].map(n => `
                  <button class="chip ${q.count===n?'active':''}" data-qcount="${n}">${n === 0 ? '全部 (' + previewPool.length + '题)' : n + ' 题'}</button>
                `).join('')}
              </div>
            </div>

            <button class="btn btn-primary" id="btnStartQuiz" style="margin-top:8px;padding:11px;" ${previewPool.length === 0 ? 'disabled' : ''}>
              开始公式掌握度检测（${q.count === 0 ? previewPool.length : Math.min(q.count, previewPool.length)} 题）
            </button>
          </div>
        </div>
      `;
    }

    // 3. Active question runner
    const item = q.items[q.index];
    const f = item.formula;
    const pct = Math.round(((q.index + 1) * 100) / q.items.length);

    let bodyPart = '';
    if (q.mode === 'flashcard') {
      bodyPart = `
        <div class="quiz-prompt-box">
          <div style="font-size:12.5px;color:var(--text-soft);margin-bottom:6px;">请在心中或草稿纸默写完整公式</div>
          <h3 style="font-family:var(--font-serif);font-size:19px;margin-bottom:10px;">${escapeHtml(f.name)}</h3>
          ${f.lhs ? `<div style="font-size:18px;margin-top:8px;">$$${escapeHtml(f.lhs)} \\; \\text{？}$$</div>` : ''}
        </div>
        ${!q.revealed ? `
          <button class="btn btn-primary" id="btnQuizReveal" style="width:100%;padding:11px;">${ico('eye','ico-sm')} 揭示标准公式与解析</button>
        ` : `
          <div class="math-box" style="text-align:center;">
            <div style="font-family:var(--font-mono);font-size:11.5px;font-weight:700;color:var(--green-ink);margin-bottom:6px;">STANDARD FORMULA ${escapeHtml(f.eqNum || '')}</div>
            <div style="font-size:18px;">$$${escapeHtml(f.full)}$$</div>
            ${f.hint ? `<div class="formula-hint" style="margin-top:10px;text-align:left;">注：${renderRichMarkdown(f.hint)}</div>` : ''}
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;">
            <button class="btn btn-success" data-grade="mastered" style="flex:1;padding:10px;">${ico('check','ico-sm')} 秒答熟记</button>
            <button class="btn btn-warn" data-grade="fuzzy" style="flex:1;padding:10px;">有点模糊</button>
            <button class="btn" data-grade="forgot" style="flex:1;padding:10px;border-color:var(--red);color:var(--red-ink);">${ico('x','ico-sm')} 没记住</button>
          </div>
        `}
      `;
    } else if (q.mode === 'mcq_formula') {
      const answered = q.selectedOpt !== null;
      bodyPart = `
        <div class="quiz-prompt-box">
          <div style="font-size:12.5px;color:var(--text-soft);margin-bottom:6px;">请选出与下列名称对应的正确公式</div>
          <h3 style="font-family:var(--font-serif);font-size:19px;">${escapeHtml(f.name)}</h3>
        </div>
        <div class="quiz-options">
          ${item.options.map((opt, idx) => {
            const letter = ['A', 'B', 'C', 'D'][idx];
            let cls = '';
            if (answered) {
              if (opt.id === f.id) cls = 'opt-correct';
              else if (idx === q.selectedOpt) cls = 'opt-wrong';
            }
            return `
              <button class="quiz-opt ${cls}" data-pick-opt="${idx}" ${answered ? 'disabled' : ''}>
                <span class="quiz-opt-letter">${letter}</span>
                <div style="overflow-x:auto;flex:1;">$$${escapeHtml(opt.full)}$$</div>
              </button>
            `;
          }).join('')}
        </div>
        ${answered ? `
          <div class="auth-alert ${item.options[q.selectedOpt].id === f.id ? 'auth-alert-ok' : 'auth-alert-error'}" style="margin-top:14px;">
            ${item.options[q.selectedOpt].id === f.id ? '回答正确，已标记为熟记。' : '回答错误，已自动标记为未掌握以便强化。'}
            ${f.hint ? `<div style="margin-top:6px;">注：${renderRichMarkdown(f.hint)}</div>` : ''}
          </div>
          <button class="btn btn-primary" id="btnQuizNext" style="width:100%;margin-top:12px;padding:11px;">
            ${q.index + 1 < q.items.length ? '下一题 →' : '查看本轮检测报告 →'}
          </button>
        ` : ''}
      `;
    } else {
      // mcq_name
      const answered = q.selectedOpt !== null;
      bodyPart = `
        <div class="quiz-prompt-box">
          <div style="font-size:12.5px;color:var(--text-soft);margin-bottom:8px;">请辨识下方公式对应的定理 / 概念名称</div>
          <div style="font-size:18px;">$$${escapeHtml(f.full)}$$</div>
        </div>
        <div class="quiz-options">
          ${item.options.map((opt, idx) => {
            const letter = ['A', 'B', 'C', 'D'][idx];
            let cls = '';
            if (answered) {
              if (opt.id === f.id) cls = 'opt-correct';
              else if (idx === q.selectedOpt) cls = 'opt-wrong';
            }
            return `
              <button class="quiz-opt ${cls}" data-pick-opt="${idx}" ${answered ? 'disabled' : ''}>
                <span class="quiz-opt-letter">${letter}</span>
                <div>
                  <div style="font-weight:700;font-size:14px;">${escapeHtml(opt.name)}</div>
                  <div style="font-size:11.5px;color:var(--text-soft);">${escapeHtml(opt.secCode)} ${escapeHtml(opt.itemTitle)}</div>
                </div>
              </button>
            `;
          }).join('')}
        </div>
        ${answered ? `
          <div class="auth-alert ${item.options[q.selectedOpt].id === f.id ? 'auth-alert-ok' : 'auth-alert-error'}" style="margin-top:14px;">
            ${item.options[q.selectedOpt].id === f.id ? '辨识正确，已标记为熟记。' : `辨识错误，正确答案是：${escapeHtml(f.name)}`}
            ${f.hint ? `<div style="margin-top:6px;">注：${renderRichMarkdown(f.hint)}</div>` : ''}
          </div>
          <button class="btn btn-primary" id="btnQuizNext" style="width:100%;margin-top:12px;padding:11px;">
            ${q.index + 1 < q.items.length ? '下一题 →' : '查看本轮检测报告 →'}
          </button>
        ` : ''}
      `;
    }

    return `
      <div class="quiz-card">
        <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;margin-bottom:10px;">
          <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
            <span class="badge badge-core">${q.index + 1} / ${q.items.length}</span>
            ${f.eqNum ? `<span class="eq-num-badge">${escapeHtml(f.eqNum)}</span>` : ''}
            ${examStatusBadgeHtml(f.examStatus, f.examNote)}
            <span class="badge badge-source">${escapeHtml(f.book)} · ${escapeHtml(f.chapterTitle)} · ${escapeHtml(f.secCode)}</span>
          </div>
          <button class="btn btn-sm btn-ghost" id="btnExitQuiz">${ico('x','ico-sm')} 结束</button>
        </div>
        <div class="diff-bar-track" style="height:6px;margin-bottom:14px;">
          <div class="diff-bar-fill" style="width:${pct}%;background:var(--primary)"></div>
        </div>
        ${bodyPart}
      </div>
    `;
  }

  function bindFormulaQuizEvents(body) {
    const q = state.quiz;
    body.querySelectorAll('[data-qmode]').forEach(b => {
      b.addEventListener('click', () => { q.mode = b.dataset.qmode; renderFormulasView(); });
    });
    body.querySelectorAll('[data-qscope]').forEach(b => {
      b.addEventListener('click', () => { q.scope = b.dataset.qscope; renderFormulasView(); });
    });
    body.querySelectorAll('[data-qcount]').forEach(b => {
      b.addEventListener('click', () => { q.count = Number(b.dataset.qcount); renderFormulasView(); });
    });
    const modSel = document.getElementById('quizModSel');
    if (modSel) modSel.addEventListener('change', (e) => { q.moduleId = e.target.value; renderFormulasView(); });
    const chSel = document.getElementById('quizChSel');
    if (chSel) chSel.addEventListener('change', (e) => { q.chapterId = e.target.value; renderFormulasView(); });

    const btnStart = document.getElementById('btnStartQuiz');
    if (btnStart) btnStart.addEventListener('click', () => startFormulaQuiz());

    const btnExit = document.getElementById('btnExitQuiz');
    if (btnExit) btnExit.addEventListener('click', () => { q.active = false; q.finished = false; renderFormulasView(); });

    const btnRev = document.getElementById('btnQuizReveal');
    if (btnRev) btnRev.addEventListener('click', () => { q.revealed = true; renderFormulasView(); });

    body.querySelectorAll('[data-grade]').forEach(b => {
      b.addEventListener('click', () => {
        const f = q.items[q.index].formula;
        const lv = b.dataset.grade;
        setFormulaMastery(f.id, lv);
        q.results.push({ id: f.id, level: lv });
        if (q.index + 1 < q.items.length) {
          q.index++;
          q.revealed = false;
        } else {
          q.active = false;
          q.finished = true;
        }
        renderFormulasView();
      });
    });

    body.querySelectorAll('[data-pick-opt]').forEach(b => {
      b.addEventListener('click', () => {
        if (q.selectedOpt !== null) return;
        const idx = Number(b.dataset.pickOpt);
        q.selectedOpt = idx;
        const item = q.items[q.index];
        const isRight = item.options[idx].id === item.formula.id;
        const lv = isRight ? 'mastered' : 'forgot';
        setFormulaMastery(item.formula.id, lv);
        q.results.push({ id: item.formula.id, level: lv });
        renderFormulasView();
      });
    });

    const btnNext = document.getElementById('btnQuizNext');
    if (btnNext) {
      btnNext.addEventListener('click', () => {
        if (q.index + 1 < q.items.length) {
          q.index++;
          q.selectedOpt = null;
        } else {
          q.active = false;
          q.finished = true;
        }
        renderFormulasView();
      });
    }

    const btnRetryWeak = document.getElementById('btnRetryWeak');
    if (btnRetryWeak) {
      btnRetryWeak.addEventListener('click', () => {
        const weakIds = q.results.filter(r => r.level !== 'mastered').map(r => r.id);
        startFormulaQuiz(weakIds);
      });
    }
    const btnRestart = document.getElementById('btnRestartNewQuiz');
    if (btnRestart) btnRestart.addEventListener('click', () => startFormulaQuiz());
    const btnBack = document.getElementById('btnBackToQuizSetup');
    if (btnBack) btnBack.addEventListener('click', () => { q.active = false; q.finished = false; renderFormulasView(); });
  }

  // ---------------- View 4: Review & Bookmarks ----------------
  function renderReviewView() {
    const body = document.getElementById('pageBody');
    const reviewList = state.allProblems.filter(p => state.user.status[p.id] === 'review')
      .sort((a,b)=>(state.user.practice[a.id]?.due||'').localeCompare(state.user.practice[b.id]?.due||''));
    const bmList = state.allProblems.filter(p => !!state.user.bookmarks[p.id]);
    const doneList = state.allProblems.filter(p => state.user.status[p.id] === 'done');

    const dueList = practice.due();
    const activeList = state.reviewTab === 'due' ? dueList : state.reviewTab === 'review' ? reviewList
      : (state.reviewTab === 'bookmarked' ? bmList : doneList);

    body.innerHTML = `
      <div class="tier-tabs" style="margin-top:0;">
        <button class="tier-tab ${state.reviewTab==='due'?'active-all':''}" data-rtab="due">今日到期 (${dueList.length})</button>
        <button class="tier-tab ${state.reviewTab==='review'?'active-all':''}" data-rtab="review">${ico('repeat','ico-sm')} 全部错题 (${reviewList.length})</button>
        <button class="tier-tab ${state.reviewTab==='bookmarked'?'active-standard':''}" data-rtab="bookmarked">${ico('bookmark','ico-sm')} 我的收藏 (${bmList.length})</button>
        <button class="tier-tab ${state.reviewTab==='done'?'active-basic':''}" data-rtab="done">${ico('check','ico-sm')} 已掌握题目 (${doneList.length})</button>
      </div>
      <div class="problem-list">
        ${activeList.length === 0 ? `<div class="card empty-state">该列表暂无题目。在刷题详情页中点击“错题待复习 / 收藏 / 已掌握”即可自动归档到这里。</div>`
          : activeList.map(p => renderProblemCardHtml(p)).join('')}
      </div>
    `;

    state.reviewQueue = activeList;
    practice.overview(body,true);
    body.querySelectorAll('[data-rtab]').forEach(b => {
      b.addEventListener('click', () => { state.reviewTab = b.dataset.rtab; renderReviewView(); });
    });
    bindProblemCardClicks(body);
  }

  // ---------------- Problem Modal Reader ----------------
  function openProblemModal(probId, list, immersive=false) {
    const p = state.problemMap[probId];
    if (!p) return;
    const fromView = state.view === 'review' ? state.reviewQueue : state.view === 'problems' ? state.filteredProblems : state.allProblems;
    practice.begin(p,list || fromView,immersive);
    document.getElementById('modalBody').scrollTop=0;
    state.currentProblemId = probId;
    state.modalShowAns = false;
    renderModalContent();
    document.getElementById('problemModal').classList.add('open');
  }

  function closeProblemModal() {
    practice.close();
    document.getElementById('problemModal').classList.remove('open');
    state.currentProblemId = null;
  }

  function renderModalContent() {
    const p = state.problemMap[state.currentProblemId];
    if (!p) return;
    const st = state.subtopicMap[p.subtopic];
    const diffInfo = window.MATH_SYLLABUS.difficulties[p.difficulty - 1];
    const userSt = state.user.status[p.id] || '';
    const isBm = !!state.user.bookmarks[p.id];
    const userNote = state.user.notes[p.id] || '';

    document.getElementById('modalBadges').innerHTML = `
      <span class="diff-badge diff-${p.difficulty}">${diffInfo.name} ${diffInfo.stars}</span>
      <span class="badge badge-source">${escapeHtml(p.sourceLabel)}</span>
      <span class="badge badge-core">${escapeHtml(st ? `${st.id} ${st.name}` : p.subtopic)}</span>
      <span class="badge badge-skip">${escapeHtml(p.id)}</span>
    `;
    document.getElementById('modalTitle').textContent = p.title;

    const isTextbook = p.source === 'math1' || p.source === 'math2';
    const hasZh = !!(p.qZh && p.qZh.trim());
    const isFormattedTextbook = isTextbook && hasZh;
    const edition = isFormattedTextbook && window.textbookEdition(p,renderRichMarkdown,escapeHtml);
    const renderQuestion = edition ? edition.question : renderRichMarkdown;
    if (edition) {
      const checked = window.TEXTBOOK_REVIEW[p.id].check;
      document.getElementById('modalBadges').insertAdjacentHTML('beforeend',
        '<span class="badge badge-source">'+(checked?'已复核结论':'待独立验算')+'</span>');
    }
    const pdfHrefQ = p.pdf ? `../${encodeURIComponent(p.pdf)}#page=${p.pdfPage}` : '';
    const pdfHrefA = p.pdf && p.ansPdfPage ? `../${encodeURIComponent(p.pdf)}#page=${p.ansPdfPage}` : '';

    let qHtml = '';
    if (isTextbook && !isFormattedTextbook) {
      qHtml = `
        <div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:8px;margin-bottom:10px;">
          <strong style="font-size:14px;">教材原题（PDF 第 ${p.pdfPage} 页）</strong>
          <div style="display:flex;gap:6px;flex-wrap:wrap;">
            <a class="btn btn-sm btn-primary" href="${pdfHrefQ}" target="_blank" rel="noopener">${ico('external','ico-sm')} 原版 PDF 题目页 (P.${p.pdfPage})</a>
            ${p.ansPdfPage ? `<a class="btn btn-sm" href="${pdfHrefA}" target="_blank" rel="noopener">${ico('external','ico-sm')} 原版 PDF 解答页 (P.${p.ansPdfPage})</a>` : ''}
          </div>
        </div>
        <div class="math-box"><div class="textbook-pre">${escapeHtml(p.qJp)}</div></div>
        <div style="font-size:12px;color:var(--text-soft);margin:-8px 0 14px;">注：本节教材题目正在进行出版级 LaTeX 精校重构，暂保留原文提取与原版 PDF 对应页链接。</div>
      `;
    } else {
      qHtml = `
        <div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:8px;margin-bottom:10px;">
          <strong style="font-size:14px;">${isFormattedTextbook ? `教材整理版（PDF 第 ${p.pdfPage} 页）` : '题目描述'}</strong>
          <div style="display:flex;gap:6px;flex-wrap:wrap;align-items:center;">
            ${isFormattedTextbook ? `
              <a class="btn btn-sm" href="${pdfHrefQ}" target="_blank" rel="noopener">${ico('external','ico-sm')} 原版 PDF 题目页 (P.${p.pdfPage})</a>
              ${p.ansPdfPage ? `<a class="btn btn-sm" href="${pdfHrefA}" target="_blank" rel="noopener">${ico('external','ico-sm')} 原版 PDF 解答页 (P.${p.ansPdfPage})</a>` : ''}
            ` : ''}
            ${hasZh ? `
              <div style="display:flex;gap:4px;">
                <button class="chip ${state.modalLang==='both'?'active':''}" data-mlang="both">中日双语</button>
                <button class="chip ${state.modalLang==='zh'?'active':''}" data-mlang="zh">${isFormattedTextbook ? '仅中文译文' : '仅中文梗概'}</button>
                <button class="chip ${state.modalLang==='jp'?'active':''}" data-mlang="jp">仅日文原题</button>
              </div>
            ` : ''}
          </div>
        </div>
        ${(state.modalLang === 'both' || state.modalLang === 'zh') && hasZh ? `
          <div class="math-box">
            <div style="font-size:11.5px;font-weight:700;color:var(--primary);margin-bottom:6px;">${isFormattedTextbook ? '中文译文' : '中文题目概要'}</div>
            ${renderQuestion(p.qZh)}
          </div>
        ` : ''}
        ${(state.modalLang === 'both' || state.modalLang === 'jp' || !hasZh) ? `
          <div class="math-box">
            <div style="font-size:11.5px;font-weight:700;color:var(--text-soft);margin-bottom:6px;">日文原题</div>
            ${renderQuestion(p.qJp)}
          </div>
        ` : ''}
      `;
    }

    const ansHtml = edition ? edition.solution() : p.ans
      ? ((isTextbook && !isFormattedTextbook)
          ? `<div class="math-box"><div class="textbook-pre">${escapeHtml(p.ans)}</div></div>`
          : `<div class="math-box">${renderRichMarkdown(p.ans)}</div>`)
      : `<div class="math-box" style="color:var(--text-soft);">本题解答请点击上方按钮查看原版 PDF 解答页。</div>`;

    const modalBody = document.getElementById('modalBody');
    modalBody.innerHTML = `
      ${qHtml}
      ${edition ? edition.extra : ''}
      <div style="margin:14px 0;">
        <button class="btn ${state.modalShowAns ? '' : 'btn-primary'}" id="btnToggleAns" style="width:100%;">
          ${state.modalShowAns ? `${ico('eyeOff','ico-sm')} 隐藏详细解答` : `${ico('eye','ico-sm')} 展开详细解答（建议先独立思考动笔）`}
        </button>
      </div>
      <div id="modalAnsSection" style="display:${state.modalShowAns ? 'block' : 'none'};">
        ${ansHtml}
      </div>

      <div style="margin-top:16px;">
        <div style="font-size:13px;font-weight:700;margin-bottom:6px;">${ico('note','ico-sm')} 解题笔记 / 易错点记录（自动保存）</div>
        <textarea class="notes-area" id="modalNoteInput" placeholder="记录本题关键思路、卡壳点或容易算错的符号...">${escapeHtml(userNote)}</textarea>
      </div>

      ${p.tags && p.tags.length ? `
        <div class="problem-tags" style="margin-top:12px;">
          ${p.tags.map(t => `<span class="tag-pill"># ${escapeHtml(t)}</span>`).join('')}
        </div>
      ` : ''}
    `;

    // Footer navigation & status actions
    const curList = practice.queue;
    const idxInList = curList.findIndex(x => x.id === p.id);

    document.getElementById('modalFooter').innerHTML = `
      <div style="display:flex;gap:8px;flex-wrap:wrap;">
        <button class="btn btn-sm ${userSt==='done'?'btn-success':''}" id="btnMarkDone">${ico('check','ico-sm')} ${userSt==='done'?'已掌握':'标记已掌握'}</button>
        <button class="btn btn-sm ${userSt==='review'?'btn-warn':''}" id="btnMarkReview">${ico('repeat','ico-sm')} ${userSt==='review'?'已加入错题本':'加入错题复习'}</button>
        <button class="btn btn-sm ${isBm?'btn-primary':''}" id="btnMarkBm">${ico('bookmark','ico-sm')} ${isBm?'已收藏':'收藏'}</button>
      </div>
      <div style="display:flex;gap:8px;">
        <button class="btn btn-sm" id="btnPrevProb" ${idxInList <= 0 ? 'disabled' : ''}>← 上一题</button>
        <button class="btn btn-sm" id="btnNextProb" ${idxInList < 0 || idxInList >= curList.length - 1 ? 'disabled' : ''}>下一题 →</button>
      </div>
    `;

    // Bind modal actions
    modalBody.querySelectorAll('[data-mlang]').forEach(b => {
      b.addEventListener('click', () => { state.modalLang = b.dataset.mlang; renderModalContent(); });
    });
    document.getElementById('btnToggleAns').addEventListener('click', () => {
      state.modalShowAns = !state.modalShowAns;
      const sec = document.getElementById('modalAnsSection');
      sec.style.display = state.modalShowAns ? 'block' : 'none';
      document.getElementById('btnToggleAns').innerHTML = state.modalShowAns
        ? `${ico('eyeOff','ico-sm')} 隐藏详细解答`
        : `${ico('eye','ico-sm')} 展开详细解答（建议先独立思考动笔）`;
      if (state.modalShowAns) triggerKatex(sec);
    });
    const noteEl = document.getElementById('modalNoteInput');
    noteEl.addEventListener('input', () => {
      state.user.notes[p.id] = noteEl.value;
      saveUserData();
      syncProblemToCloud(p.id, 700);
    });

    document.getElementById('btnMarkDone').addEventListener('click', () => {
      practice.cancelSchedule(p);
      state.user.status[p.id] = state.user.status[p.id] === 'done' ? '' : 'done';
      saveUserData();
      syncProblemToCloud(p.id, 0);
      renderModalContent();
      refreshActiveViewQuiet();
    });
    document.getElementById('btnMarkReview').addEventListener('click', () => {
      practice.cancelSchedule(p);
      state.user.status[p.id] = state.user.status[p.id] === 'review' ? '' : 'review';
      saveUserData();
      syncProblemToCloud(p.id, 0);
      renderModalContent();
      refreshActiveViewQuiet();
    });
    document.getElementById('btnMarkBm').addEventListener('click', () => {
      state.user.bookmarks[p.id] = !state.user.bookmarks[p.id];
      saveUserData();
      syncProblemToCloud(p.id, 0);
      renderModalContent();
      refreshActiveViewQuiet();
    });

    const prevP = document.getElementById('btnPrevProb');
    const nextP = document.getElementById('btnNextProb');
    if (prevP && idxInList > 0) prevP.addEventListener('click', () => openProblemModal(curList[idxInList - 1].id,curList,practice.focus));
    if (nextP && idxInList >= 0 && idxInList < curList.length - 1) nextP.addEventListener('click', () => openProblemModal(curList[idxInList + 1].id,curList,practice.focus));

    practice.reader(p,modalBody);
    triggerKatex(modalBody);
  }

  function refreshActiveViewQuiet() {
    if (state.view === 'problems') renderProblemBank();
    else if (state.view === 'review') renderReviewView();
    else if (state.view === 'dashboard') renderDashboard();
  }

  // ---------------- Timer & Utilities ----------------
  function formatTimer(sec) {
    const m = String(Math.floor(sec / 60)).padStart(2, '0');
    const s = String(sec % 60).padStart(2, '0');
    return `${m}:${s}`;
  }

  function toggleTimer() {
    if (state.timerRunning) {
      clearInterval(state.timerHandle);
      state.timerRunning = false;
      document.getElementById('btnTimerToggle').innerHTML = ico('play', 'ico-sm');
    } else {
      state.timerRunning = true;
      document.getElementById('btnTimerToggle').innerHTML = ico('pause', 'ico-sm');
      state.timerHandle = setInterval(() => {
        state.timerSec++;
        document.getElementById('timerDisplay').textContent = formatTimer(state.timerSec);
      }, 1000);
    }
  }

  function resetTimer() {
    if (state.timerSec >= 30 && window.MathSupabase && window.MathSupabase.isSignedIn()) {
      window.MathSupabase.logStudySession(state.currentProblemId || 'general', state.timerSec);
    }
    clearInterval(state.timerHandle);
    state.timerRunning = false;
    state.timerSec = 0;
    document.getElementById('timerDisplay').textContent = '00:00';
    document.getElementById('btnTimerToggle').innerHTML = ico('play', 'ico-sm');
  }

  // ---------------- Supabase Account UI & Cloud Sync Orchestration ----------------
  function updateAccountBox(syncState, syncMsg) {
    const dot = document.getElementById('syncDot');
    const emailEl = document.getElementById('accountEmailText');
    const msgEl = document.getElementById('accountSyncMsg');
    const actionsEl = document.getElementById('accountActions');
    if (!dot || !emailEl || !msgEl || !actionsEl) return;

    const sb = window.MathSupabase;
    const user = sb ? sb.getUser() : null;

    dot.className = 'sync-dot ' + (
      syncState === 'synced' ? 'dot-synced' :
      syncState === 'syncing' ? 'dot-syncing' :
      syncState === 'error' ? 'dot-error' : 'dot-local'
    );

    if (user) {
      emailEl.textContent = user.email || '已登录用户';
      msgEl.textContent = syncMsg || '云端已同步';
      actionsEl.innerHTML = `
        <button class="footer-btn" id="btnQuickSync" title="立即与云端双向同步">${ico('sync','ico-sm')} 同步</button>
        <button class="footer-btn account-primary-btn" id="btnOpenAuthModal">${ico('user','ico-sm')} 账号</button>
      `;
      document.getElementById('btnQuickSync').addEventListener('click', () => syncNowManual());
      document.getElementById('btnOpenAuthModal').addEventListener('click', openAuthModal);
    } else {
      emailEl.textContent = (sb && sb.isConfigured()) ? '未登录（本地模式）' : '本地模式';
      msgEl.textContent = syncMsg || '登录账号开启多端同步';
      actionsEl.innerHTML = `
        <button class="footer-btn account-primary-btn" id="btnOpenAuthModal">${ico('user','ico-sm')} 账号登录</button>
      `;
      document.getElementById('btnOpenAuthModal').addEventListener('click', openAuthModal);
    }
  }

  async function syncNowManual() {
    const sb = window.MathSupabase;
    if (!sb || !sb.isSignedIn()) return;
    try {
      await sb.pushAll(state.user);
      const cloud = await sb.pullAll();
      if (cloud) {
        state.user = mergeCloudAndLocal(cloud, state.user);
        document.documentElement.setAttribute('data-theme', state.user.theme || 'light');
        saveUserData();
        switchView(state.view);
      }
    } catch (e) {
      console.warn('Manual sync failed:', e);
    }
  }

  async function handleAuthSessionChange(event, user) {
    const sb = window.MathSupabase;
    if (user) {
      // Load this specific user's local cache (strictly separated from guest / other users!)
      loadUserData(user.id);
      const userLocal = state.user;
      try {
        const cloud = await sb.pullAll();
        if (cloud) {
          const cloudHasData = hasAnyProgress(cloud);
          // If this user has no cloud data yet, check if guest bucket had offline progress to migrate once
          let baseLocal = userLocal;
          if (!cloudHasData && !hasAnyProgress(userLocal)) {
            const guestRaw = localStorage.getItem(getActiveStorageKey(null)) || localStorage.getItem(STORAGE_KEY_PREFIX);
            if (guestRaw) {
              try {
                const guestObj = JSON.parse(guestRaw);
                if (hasAnyProgress(guestObj)) baseLocal = Object.assign(createEmptyUserState('light'), guestObj);
              } catch (_) {}
            }
          }
          state.user = mergeCloudAndLocal(cloud, baseLocal);
          document.documentElement.setAttribute('data-theme', state.user.theme || 'light');
          saveUserData();
          // Push merged local-only additions back up under this user_id
          if (hasAnyProgress(state.user)) {
            await sb.pushAll(state.user);
          }
        }
      } catch (e) {
        console.warn('Initial cloud pull failed:', e);
      }
      updateAccountBox('synced', '云端已同步（RLS 隔离）');
      switchView(state.view);
    } else {
      // Signed out: immediately switch back to guest namespace so logged-out browser cannot see user's data
      loadUserData(null);
      updateAccountBox('signed_out', '已退出登录（本地模式）');
      switchView(state.view);
    }
    if (document.getElementById('authModal').classList.contains('open')) {
      renderAuthModal();
    }
  }

  function openAuthModal() {
    state.authFeedback = null;
    if (state.authTab !== 'login' && state.authTab !== 'signup') {
      state.authTab = 'login';
    }
    renderAuthModal();
    document.getElementById('authModal').classList.add('open');
  }

  function closeAuthModal() {
    document.getElementById('authModal').classList.remove('open');
    state.authFeedback = null;
  }

  function renderAuthModal() {
    const sb = window.MathSupabase;
    const body = document.getElementById('authModalBody');
    const user = sb ? sb.getUser() : null;
    const configured = sb ? sb.isConfigured() : false;

    const feedbackHtml = state.authFeedback
      ? `<div class="auth-alert auth-alert-${state.authFeedback.type}" style="margin-bottom:14px;">${escapeHtml(state.authFeedback.text)}</div>`
      : '';

    if (user) {
      body.innerHTML = `
        ${feedbackHtml}
        <div class="auth-alert auth-alert-ok" style="margin-bottom:14px;">
          <strong>已登录云端账号</strong><br/>
          所有刷题记录、笔记、知识点与路线图均绑定你的 <code>user_id</code>，受 PostgreSQL RLS 策略强制保护，仅本人可读写。
        </div>
        <div class="auth-form">
          <div class="form-group">
            <span class="form-label">当前登录邮箱</span>
            <div class="uid-box">${escapeHtml(user.email || '')}</div>
          </div>
          <div class="form-group">
            <span class="form-label">用户唯一标识（user_id / auth.uid()）</span>
            <div class="uid-box">${escapeHtml(user.id || '')}</div>
          </div>
          <div style="display:flex;gap:8px;margin-top:6px;flex-wrap:wrap;">
            <button class="btn btn-primary" id="btnAuthSyncNow" style="flex:1;">${ico('sync','ico-sm')} 立即双向同步</button>
            <button class="btn" id="btnAuthSignOut" style="flex:1;">${ico('logout','ico-sm')} 退出登录</button>
          </div>
        </div>
      `;
      document.getElementById('btnAuthSyncNow').addEventListener('click', async () => {
        state.authFeedback = { type: 'info', text: '正在同步云端数据…' };
        renderAuthModal();
        try {
          await syncNowManual();
          state.authFeedback = { type: 'ok', text: '双向同步完成！你的学习记录已安全保存至云端。' };
        } catch (e) {
          state.authFeedback = { type: 'error', text: '同步失败：' + (e.message || '请确认已在 Supabase 执行 supabase/schema.sql') };
        }
        renderAuthModal();
      });
      document.getElementById('btnAuthSignOut').addEventListener('click', async () => {
        try {
          await sb.signOut();
          state.authFeedback = { type: 'info', text: '已安全退出登录，当前切回访客本地模式。' };
          renderAuthModal();
        } catch (e) {
          state.authFeedback = { type: 'error', text: '退出失败：' + e.message };
          renderAuthModal();
        }
      });
      return;
    }

    body.innerHTML = `
      <div class="auth-tabs">
        <button class="chip ${state.authTab==='login'?'active':''}" data-atab="login">账号登录</button>
        <button class="chip ${state.authTab==='signup'?'active':''}" data-atab="signup">注册新账号</button>
      </div>
      ${feedbackHtml}
      ${!configured ? `
        <div class="auth-alert auth-alert-info" style="margin-bottom:14px;">
          云端同步服务未连接，请确认 <code>js/supabase-config.js</code> 中的配置正确且网络畅通。
        </div>
      ` : ''}

      ${state.authTab === 'login' ? `
        <form class="auth-form" id="formLogin">
          <div class="form-group">
            <label class="form-label">邮箱地址</label>
            <input class="form-input" id="loginEmail" type="email" required placeholder="you@example.com" />
          </div>
          <div class="form-group">
            <label class="form-label">密码</label>
            <input class="form-input" id="loginPassword" type="password" required minlength="6" placeholder="请输入至少 6 位密码" />
          </div>
          <button class="btn btn-primary" type="submit" ${!configured ? 'disabled' : ''}>登录并同步个人进度</button>
        </form>
      ` : `
        <form class="auth-form" id="formSignup">
          <div class="form-group">
            <label class="form-label">昵称（可选）</label>
            <input class="form-input" id="signupName" type="text" placeholder="例如：东大精密备考生" />
          </div>
          <div class="form-group">
            <label class="form-label">邮箱地址</label>
            <input class="form-input" id="signupEmail" type="email" required placeholder="you@example.com" />
          </div>
          <div class="form-group">
            <label class="form-label">设置密码（至少 6 位）</label>
            <input class="form-input" id="signupPassword" type="password" required minlength="6" placeholder="至少 6 位字符" />
          </div>
          <button class="btn btn-primary" type="submit" ${!configured ? 'disabled' : ''}>注册账号</button>
        </form>
      `}
    `;

    body.querySelectorAll('[data-atab]').forEach(btn => {
      btn.addEventListener('click', () => {
        state.authTab = btn.dataset.atab;
        state.authFeedback = null;
        renderAuthModal();
      });
    });

    const formLogin = document.getElementById('formLogin');
    if (formLogin) {
      formLogin.addEventListener('submit', async (e) => {
        e.preventDefault();
        const email = document.getElementById('loginEmail').value.trim();
        const password = document.getElementById('loginPassword').value;
        state.authFeedback = { type: 'info', text: '正在登录验证…' };
        renderAuthModal();
        try {
          await sb.signIn(email, password);
          state.authFeedback = { type: 'ok', text: '登录成功！正在同步个人学习记录…' };
          renderAuthModal();
        } catch (err) {
          state.authFeedback = { type: 'error', text: '登录失败：' + (err.message || '邮箱或密码错误') };
          renderAuthModal();
        }
      });
    }

    const formSignup = document.getElementById('formSignup');
    if (formSignup) {
      formSignup.addEventListener('submit', async (e) => {
        e.preventDefault();
        const name = document.getElementById('signupName').value.trim();
        const email = document.getElementById('signupEmail').value.trim();
        const password = document.getElementById('signupPassword').value;
        state.authFeedback = { type: 'info', text: '正在创建账号…' };
        renderAuthModal();
        try {
          const data = await sb.signUp(email, password, name);
          if (data && data.session) {
            state.authFeedback = { type: 'ok', text: '注册并登录成功！已为你开启云端 RLS 权限隔离同步。' };
          } else {
            state.authFeedback = { type: 'ok', text: '注册请求已提交！请前往邮箱查收验证邮件后再登录。' };
            state.authTab = 'login';
          }
          renderAuthModal();
        } catch (err) {
          state.authFeedback = { type: 'error', text: '注册失败：' + (err.message || '请检查邮箱格式或密码长度') };
          renderAuthModal();
        }
      });
    }
  }

  function openMobileSidebar() {
    document.getElementById('sidebar').classList.add('open');
    const bd = document.getElementById('sidebarBackdrop');
    if (bd) bd.classList.add('open');
  }

  function closeMobileSidebar() {
    document.getElementById('sidebar').classList.remove('open');
    const bd = document.getElementById('sidebarBackdrop');
    if (bd) bd.classList.remove('open');
  }

  function toggleTheme() {
    state.user.theme = state.user.theme === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', state.user.theme);
    saveUserData();
    if (window.MathSupabase && window.MathSupabase.isSignedIn()) {
      window.MathSupabase.syncProfile(state.user.theme);
    }
  }

  // ---------------- Wire Global Events ----------------
  function bindGlobalEvents() {
    document.querySelectorAll('.nav-item[data-view], .mobile-tab[data-view]').forEach(btn => {
      btn.addEventListener('click', () => {
        switchView(btn.dataset.view);
        closeMobileSidebar();
      });
    });

    document.getElementById('btnMobileMenu').addEventListener('click', () => {
      if (document.getElementById('sidebar').classList.contains('open')) closeMobileSidebar();
      else openMobileSidebar();
    });
    const btnCloseSb = document.getElementById('btnCloseSidebar');
    if (btnCloseSb) btnCloseSb.addEventListener('click', closeMobileSidebar);
    const sbBackdrop = document.getElementById('sidebarBackdrop');
    if (sbBackdrop) sbBackdrop.addEventListener('click', closeMobileSidebar);

    document.getElementById('btnCloseModal').addEventListener('click', closeProblemModal);
    document.getElementById('problemModal').addEventListener('click', (e) => {
      if (e.target.id === 'problemModal') closeProblemModal();
    });
    document.getElementById('btnCloseAuthModal').addEventListener('click', closeAuthModal);
    document.getElementById('authModal').addEventListener('click', (e) => {
      if (e.target.id === 'authModal') closeAuthModal();
    });
    document.addEventListener('keydown', (e) => {
      if (practice.focus && !e.altKey && !e.ctrlKey && !e.metaKey &&
          !e.target.closest('input, textarea, select, [contenteditable]')) {
        const action = {ArrowLeft:'btnPrevProb', ArrowRight:'btnNextProb'}[e.key];
        if (action) {
          e.preventDefault();
          document.getElementById(action).click();
        }
      }
      if (e.key === 'Escape') {
        if (state.currentProblemId) closeProblemModal();
        if (document.getElementById('authModal').classList.contains('open')) closeAuthModal();
      }
    });

    document.getElementById('btnTimerToggle').addEventListener('click', toggleTimer);
    document.getElementById('btnTimerReset').addEventListener('click', resetTimer);

    document.getElementById('btnRandomProblem').addEventListener('click', () => {
      const pool = (state.view === 'problems' && state.filteredProblems.length > 0)
        ? state.filteredProblems
        : state.allProblems.filter(p => ['M1', 'M2', 'M3', 'M4', 'M5'].includes(p.module));
      if (!pool.length) return;
      const pick = pool[Math.floor(Math.random() * pool.length)];
      openProblemModal(pick.id,pool);
    });

    document.getElementById('btnToggleTheme').addEventListener('click', toggleTheme);
    const btnTopTheme = document.getElementById('btnTopTheme');
    if (btnTopTheme) btnTopTheme.addEventListener('click', toggleTheme);

    document.getElementById('btnExportData').addEventListener('click', () => {
      const blob = new Blob([JSON.stringify(state.user, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `math_study_backup_${new Date().toISOString().slice(0, 10)}.json`;
      a.click();
      URL.revokeObjectURL(url);
    });

    const importInput = document.getElementById('importFileInput');
    document.getElementById('btnImportData').addEventListener('click', () => importInput.click());
    importInput.addEventListener('change', (e) => {
      const file = e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        try {
          const parsed = JSON.parse(reader.result);
          state.user = Object.assign(createEmptyUserState('light'), parsed);
          document.documentElement.setAttribute('data-theme', state.user.theme || 'light');
          saveUserData();
          if (window.MathSupabase && window.MathSupabase.isSignedIn()) {
            window.MathSupabase.pushAll(state.user).catch(() => {});
          }
          switchView(state.view);
          alert('学习进度已成功恢复！');
        } catch (err) {
          alert('备份文件格式无效：' + err.message);
        }
      };
      reader.readAsText(file);
      importInput.value = '';
    });
  }

  // ---------------- Boot ----------------
  document.addEventListener('DOMContentLoaded', () => {
    loadUserData(null);
    initData();
    renderSidebarModules();
    updateSidebarStats();
    bindGlobalEvents();
    updateAccountBox('unconfigured', '未配置 Supabase（本地模式）');
    switchView('dashboard');

    if (window.MathSupabase) {
      window.MathSupabase.onStatus(({ state: s, message }) => updateAccountBox(s, message));
      window.MathSupabase.onAuthChange((event, user) => handleAuthSessionChange(event, user));
      if (window.MathSupabase.init()) {
        window.MathSupabase.restoreSession();
      }
    }
  });
})();

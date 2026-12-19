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
      roadmap: {}
    };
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
      tier: 'all' // all | basic | standard | advanced
    },
    // Review view tab
    reviewTab: 'review', // review | bookmarked | done
    // Modal state
    currentProblemId: null,
    modalLang: 'both', // both | zh | jp
    modalShowAns: false,
    // Timer
    timerSec: 0,
    timerRunning: false,
    timerHandle: null,
    // Auth modal tab
    authTab: 'login', // login | signup | config
    authFeedback: null, // { type: 'error'|'ok'|'info', text: string }
    // Persisted user progress (isolated per user_id!)
    activeUserId: null,
    user: createEmptyUserState('light')
  };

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
    return Object.keys(u.status || {}).some(k => u.status[k]) ||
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
      mathTokens.push(match);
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
    let inList = false;

    for (let i = 0; i < lines.length; i++) {
      const line = lines[i].trimEnd();
      if (/^#{1,4}\s+/.test(line)) {
        if (inList) { out.push('</ul>'); inList = false; }
        const text = line.replace(/^#{1,4}\s+/, '');
        out.push(`<h4>${inlineFmt(text)}</h4>`);
      } else if (/^[-*]\s+/.test(line.trim())) {
        if (!inList) { out.push('<ul>'); inList = true; }
        const text = line.trim().replace(/^[-*]\s+/, '');
        out.push(`<li>${inlineFmt(text)}</li>`);
      } else if (line.trim() === '') {
        if (inList) { out.push('</ul>'); inList = false; }
      } else {
        if (inList) { out.push('</ul>'); inList = false; }
        out.push(`<p>${inlineFmt(line)}</p>`);
      }
    }
    if (inList) out.push('</ul>');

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
        <span class="mod-dot" style="background:${m.color}"></span>
        <span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${m.id} ${m.name}</span>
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
    document.getElementById('navReviewCount').textContent = reviewCount + bmCount;
    document.getElementById('sidebarProgressText').textContent = `${doneCount} / ${total}`;
    const pct = total ? Math.round((doneCount / total) * 100) : 0;
    document.getElementById('sidebarProgressBar').style.width = `${pct}%`;
  }

  function switchView(view) {
    state.view = view;
    document.querySelectorAll('.nav-item[data-view]').forEach(b => {
      b.classList.toggle('active', b.dataset.view === view);
    });
    const titles = {
      dashboard: ['考纲总览与路线图', '东京大学（精密工学）× 东北大学（ロボティクス）全考点对齐'],
      problems: ['考点题库 · 5 级难度刷题', '完整整合 my_study_bank 真题与《数学 I・II》例題/問題研究'],
      knowledge: ['数学 I & II 章节知识点学习', '每章分为 基础 / 标准 / 进阶 三梯度，每条知识点均配小例题与解析'],
      review: ['错题本与收藏夹', '集中复盘待复习错题、收藏好题与个人笔记']
    };
    document.getElementById('topbarTitle').textContent = titles[view][0];
    document.getElementById('topbarSub').textContent = titles[view][1];

    if (view === 'dashboard') renderDashboard();
    else if (view === 'problems') renderProblemBank();
    else if (view === 'knowledge') renderKnowledgeView();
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
    const kpMastered = Object.keys(state.user.kpDone).filter(k => state.user.kpDone[k]).length;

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
          <div class="stat-value" style="color:var(--primary)">${total}</div>
          <div class="stat-note">真题库 ${sbCount} · 数学I ${m1Count} · 数学II ${m2Count}</div>
        </div>
        <div class="stat-card">
          <div class="stat-label">已掌握题目</div>
          <div class="stat-value" style="color:#10b981">${doneCount}</div>
          <div class="stat-note">完成率 ${total ? (doneCount * 100 / total).toFixed(1) : 0}% · 错题待复习 ${reviewCount} 道</div>
        </div>
        <div class="stat-card">
          <div class="stat-label">知识点精讲（含小例题）</div>
          <div class="stat-value" style="color:#0284c7">${kpMastered} / ${totalKp}</div>
          <div class="stat-note">覆盖数学I &amp; II 全部 ${state.allChapters.length} 个章节单元</div>
        </div>
        <div class="stat-card">
          <div class="stat-label">核心战略覆盖</div>
          <div class="stat-value" style="color:#7c3aed">M1–M4</div>
          <div class="stat-note">吃透 4 大重合模块 = 东北大100% + 东大6选3握4题</div>
        </div>
      </div>

      <div class="grid-2">
        <div class="card">
          <div class="section-heading">🏫 两校考情对比与战略定位</div>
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
                <td><strong>数学A</strong>：微积分、线代、向量解析<br/><strong>数学B</strong>：常/偏微分方程、傅里叶、拉普拉斯<br/>❌ 不考复变与概统</td>
              </tr>
              <tr>
                <td><strong>风格对策</strong></td>
                <td>综合深、偶有抽象证明 → 攻克 Lv.4–Lv.5</td>
                <td>题型经典、时间极紧 → 训练 Lv.2–Lv.4 稳准快</td>
              </tr>
            </tbody>
          </table>
        </div>

        <div class="card">
          <div class="section-heading">
            <span>📈 5 级难度分布（点击直达刷题）</span>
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
                <span style="min-width:74px;text-align:right;font-weight:700;">${c} 题 (${pct}%)</span>
              </div>
              <div style="font-size:11.5px;color:var(--text-soft);margin:-6px 0 10px 106px;">${d.desc}</div>
            `;
          }).join('')}
        </div>
      </div>

      <div class="section-heading" style="margin-top:8px;">
        <span>🗺️ 全考点地图（按考纲 6 大模块分类）</span>
        <button class="btn btn-sm" id="btnGoKnowledgeFromDash">📚 进入章节知识点学习 →</button>
      </div>
      <div class="grid-3">
        ${syl.modules.map(m => {
          const cnt = modCounts[m.id] || 0;
          const dn = modDone[m.id] || 0;
          const pct = cnt ? Math.round((dn / cnt) * 100) : 0;
          const badgeCls = m.priority === 'core' ? 'badge-core' : (m.priority === 'optional' ? 'badge-optional' : 'badge-skip');
          return `
            <div class="module-card">
              <div class="module-card-header">
                <div>
                  <div class="module-card-title" style="color:${m.color}">${m.id} ${m.name}</div>
                  <div class="module-card-meta">${m.book} · 共 ${cnt} 题（已掌握 ${dn}）</div>
                </div>
                <span class="badge ${badgeCls}">${m.priorityLabel}</span>
              </div>
              <div style="font-size:12px;color:var(--text-muted);">
                <div><strong>东大</strong>：${m.todai}</div>
                <div><strong>东北大</strong>：${m.tohoku}</div>
              </div>
              <div class="diff-bar-track" style="height:6px;">
                <div class="diff-bar-fill" style="width:${pct}%;background:${m.color}"></div>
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
          <div class="section-heading">🚀 四阶段推进路线图（可勾选保存）</div>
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
          <div class="section-heading">✂️ 精准取舍与战略跳过清单（省 30%–40% 时间）</div>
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
    `;

    // Bind Dashboard actions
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
        <div class="filter-row">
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
            <option value="done" ${f.status==='done'?'selected':''}>✅ 已掌握</option>
            <option value="review" ${f.status==='review'?'selected':''}>🔁 错题待复习</option>
            <option value="bookmarked" ${f.status==='bookmarked'?'selected':''}>⭐ 已收藏</option>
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
    const snippetSource = p.qZh || p.qJp || '';
    const snippet = snippetSource.replace(/\s+/g, ' ').slice(0, 180);

    return `
      <div class="problem-item ${userSt==='done'?'status-done':(userSt==='review'?'status-review':'')}" data-open-prob="${escapeHtml(p.id)}">
        <div class="problem-head">
          <span class="diff-badge diff-${p.difficulty}">Lv.${p.difficulty} ${diffInfo.stars}</span>
          <span class="badge badge-source">${escapeHtml(p.sourceLabel)}</span>
          <span class="badge badge-core">${escapeHtml(st ? `${st.id} ${st.name.replace(/（.*?）/g,'')}` : p.subtopic)}</span>
          <span class="problem-id">${escapeHtml(p.id)}</span>
          ${p.pdfPage ? `<span class="badge badge-skip">PDF P.${p.pdfPage}</span>` : ''}
          <span style="margin-left:auto;display:flex;gap:6px;font-size:12px;">
            ${userSt==='done' ? '<span style="color:#10b981;font-weight:700;">✅ 已掌握</span>' : ''}
            ${userSt==='review' ? '<span style="color:#f59e0b;font-weight:700;">🔁 待复习</span>' : ''}
            ${isBm ? '<span>⭐</span>' : ''}
            ${hasNote ? '<span>📝</span>' : ''}
          </span>
        </div>
        <div class="problem-title">${escapeHtml(p.title)}</div>
        <div class="problem-snippet">${escapeHtml(snippet)}</div>
        <div class="problem-tags">
          ${(p.tags || []).slice(0, 6).map(t => `<span class="tag-pill">${escapeHtml(t)}</span>`).join('')}
        </div>
      </div>
    `;
  }

  function bindProblemCardClicks(container) {
    container.querySelectorAll('[data-open-prob]').forEach(card => {
      card.addEventListener('click', () => openProblemModal(card.dataset.openProb));
    });
  }

  // ---------------- View 3: Knowledge Learning ----------------
  function renderKnowledgeView() {
    const body = document.getElementById('pageBody');
    const kState = state.knowledge;
    const filteredChapters = state.allChapters.filter(ch =>
      kState.bookFilter === 'ALL' || ch.book === kState.bookFilter
    );
    let currentCh = filteredChapters.find(c => c.id === kState.chapterId) || filteredChapters[0];
    if (currentCh) kState.chapterId = currentCh.id;

    // Group chapters by book
    const m1Chs = filteredChapters.filter(c => c.book === '数学I');
    const m2Chs = filteredChapters.filter(c => c.book === '数学II');

    // Count linked problems
    const linkedProbs = currentCh
      ? state.allProblems.filter(p => currentCh.linkedSubtopics.includes(p.subtopic) || (p.allSubtopics && p.allSubtopics.some(s => currentCh.linkedSubtopics.includes(s))))
      : [];

    const tiersToShow = kState.tier === 'all' ? ['basic', 'standard', 'advanced'] : [kState.tier];
    const tierMeta = {
      basic: { label: '基础 · Basic', pillCls: 'pill-basic', cardCls: 'tier-basic', desc: '核心定义、必背公式与基本运算规律' },
      standard: { label: '标准 · Standard', pillCls: 'pill-standard', cardCls: 'tier-standard', desc: '两校高频主力题型、标准计算方法与定理应用' },
      advanced: { label: '进阶 · Advanced', pillCls: 'pill-advanced', cardCls: 'tier-advanced', desc: '东大区分度证明、跨模块综合与高阶技巧' }
    };

    const renderChBtn = (ch) => {
      const totalK = ch.levels.basic.length + ch.levels.standard.length + ch.levels.advanced.length;
      let doneK = 0;
      ['basic', 'standard', 'advanced'].forEach(t => {
        ch.levels[t].forEach((_, i) => {
          if (state.user.kpDone[`${ch.id}:${t}:${i}`]) doneK++;
        });
      });
      return `
        <button class="chapter-btn ${ch.id === currentCh.id ? 'active' : ''}" data-select-ch="${ch.id}">
          <span>${ch.chapterNum} · ${ch.title.split('（')[0]}</span>
          <span class="chapter-btn-sub">已掌握 ${doneK}/${totalK} · ${ch.priority === 'core' ? '核心必拿' : (ch.priority === 'optional' ? '东大保险' : '战略跳过')}</span>
        </button>
      `;
    };

    body.innerHTML = `
      <div class="knowledge-layout">
        <aside class="chapter-nav">
          <div style="display:flex;gap:5px;margin-bottom:8px;">
            <button class="chip ${kState.bookFilter==='ALL'?'active':''}" data-kbook="ALL" style="flex:1;text-align:center;">全部</button>
            <button class="chip ${kState.bookFilter==='数学I'?'active':''}" data-kbook="数学I" style="flex:1;text-align:center;">数学 I</button>
            <button class="chip ${kState.bookFilter==='数学II'?'active':''}" data-kbook="数学II" style="flex:1;text-align:center;">数学 II</button>
          </div>
          ${m1Chs.length ? `<div class="chapter-group-label">📘 《数学 I》（1–3 編）</div>${m1Chs.map(renderChBtn).join('')}` : ''}
          ${m2Chs.length ? `<div class="chapter-group-label">📗 《数学 II》（4–6 編）</div>${m2Chs.map(renderChBtn).join('')}` : ''}
        </aside>

        <section id="knowledgeMain">
          ${currentCh ? `
            <div class="card" style="margin-bottom:16px;">
              <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;margin-bottom:8px;">
                <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
                  <span class="badge ${currentCh.priority==='core'?'badge-core':(currentCh.priority==='optional'?'badge-optional':'badge-skip')}">${currentCh.book} · ${currentCh.chapterNum}</span>
                  <span class="badge badge-source">${currentCh.examBadge}</span>
                </div>
                <button class="btn btn-primary btn-sm" id="btnJumpChapterProbs">🎯 刷本章对应题库（${linkedProbs.length} 题）</button>
              </div>
              <h2 style="font-size:21px;margin-bottom:6px;">${currentCh.title}</h2>
              <div style="font-size:12.5px;color:var(--text-soft);margin-bottom:8px;">对应教材节次：${currentCh.sections}</div>
              <p style="font-size:14px;color:var(--text-muted);">${currentCh.overview}</p>
            </div>

            <div class="tier-tabs">
              <button class="tier-tab ${kState.tier==='all'?'active-all':''}" data-ktier="all">
                全部层级 (${currentCh.levels.basic.length + currentCh.levels.standard.length + currentCh.levels.advanced.length})
              </button>
              <button class="tier-tab ${kState.tier==='basic'?'active-basic':''}" data-ktier="basic">
                🟢 基础 (${currentCh.levels.basic.length})
              </button>
              <button class="tier-tab ${kState.tier==='standard'?'active-standard':''}" data-ktier="standard">
                🔵 标准 (${currentCh.levels.standard.length})
              </button>
              <button class="tier-tab ${kState.tier==='advanced'?'active-advanced':''}" data-ktier="advanced">
                🟣 进阶 (${currentCh.levels.advanced.length})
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
                        ${mastered ? '✅ 已掌握' : '☐ 标记掌握'}
                      </button>
                    </div>
                    <div class="kp-body">${renderRichMarkdown(kp.summary)}</div>
                    ${kp.examTip ? `<div class="exam-tip"><strong>💡 考场要点：</strong>${renderRichMarkdown(kp.examTip)}</div>` : ''}
                    <div class="mini-example">
                      <div class="mini-example-label">
                        <span>✏️ 配套小例题（深化理解）</span>
                        <button class="btn btn-sm" data-toggle-ex="${kpKey}">展开分步解答 ▾</button>
                      </div>
                      <div class="kp-body" style="margin-bottom:0;">${renderRichMarkdown(kp.example.q)}</div>
                      <div class="mini-answer" id="ex-ans-${kpKey.replace(/:/g,'-')}" style="display:none;">
                        <div style="font-size:12px;font-weight:700;color:#10b981;margin-bottom:6px;">【参考分步解答】</div>
                        ${renderRichMarkdown(kp.example.a)}
                      </div>
                    </div>
                  </article>
                `;
              }).join('');
            }).join('')}
          ` : ''}
        </section>
      </div>
    `;

    // Bind knowledge interactions
    body.querySelectorAll('[data-kbook]').forEach(b => {
      b.addEventListener('click', () => {
        state.knowledge.bookFilter = b.dataset.kbook;
        renderKnowledgeView();
      });
    });
    body.querySelectorAll('[data-select-ch]').forEach(b => {
      b.addEventListener('click', () => {
        state.knowledge.chapterId = b.dataset.selectCh;
        renderKnowledgeView();
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    });
    body.querySelectorAll('[data-ktier]').forEach(b => {
      b.addEventListener('click', () => {
        state.knowledge.tier = b.dataset.ktier;
        renderKnowledgeView();
      });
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

    triggerKatex(document.getElementById('knowledgeMain'));
  }

  // ---------------- View 4: Review & Bookmarks ----------------
  function renderReviewView() {
    const body = document.getElementById('pageBody');
    const reviewList = state.allProblems.filter(p => state.user.status[p.id] === 'review');
    const bmList = state.allProblems.filter(p => !!state.user.bookmarks[p.id]);
    const doneList = state.allProblems.filter(p => state.user.status[p.id] === 'done');

    const activeList = state.reviewTab === 'review' ? reviewList
      : (state.reviewTab === 'bookmarked' ? bmList : doneList);

    body.innerHTML = `
      <div class="tier-tabs" style="margin-top:0;">
        <button class="tier-tab ${state.reviewTab==='review'?'active-all':''}" data-rtab="review">🔁 错题待复习 (${reviewList.length})</button>
        <button class="tier-tab ${state.reviewTab==='bookmarked'?'active-standard':''}" data-rtab="bookmarked">⭐ 我的收藏 (${bmList.length})</button>
        <button class="tier-tab ${state.reviewTab==='done'?'active-basic':''}" data-rtab="done">✅ 已掌握题目 (${doneList.length})</button>
      </div>
      <div class="problem-list">
        ${activeList.length === 0 ? `<div class="card empty-state">该列表暂无题目。在刷题详情页中点击“错题待复习 / 收藏 / 已掌握”即可自动归档到这里。</div>`
          : activeList.map(p => renderProblemCardHtml(p)).join('')}
      </div>
    `;

    body.querySelectorAll('[data-rtab]').forEach(b => {
      b.addEventListener('click', () => { state.reviewTab = b.dataset.rtab; renderReviewView(); });
    });
    bindProblemCardClicks(body);
  }

  // ---------------- Problem Modal Reader ----------------
  function openProblemModal(probId) {
    const p = state.problemMap[probId];
    if (!p) return;
    state.currentProblemId = probId;
    state.modalShowAns = false;
    renderModalContent();
    document.getElementById('problemModal').classList.add('open');
  }

  function closeProblemModal() {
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
    const pdfHrefQ = p.pdf ? `../${encodeURIComponent(p.pdf)}#page=${p.pdfPage}` : '';
    const pdfHrefA = p.pdf && p.ansPdfPage ? `../${encodeURIComponent(p.pdf)}#page=${p.ansPdfPage}` : '';

    let qHtml = '';
    if (isTextbook) {
      qHtml = `
        <div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:8px;margin-bottom:10px;">
          <strong style="font-size:14px;">📄 教材原题（PDF 第 ${p.pdfPage} 页）</strong>
          <div style="display:flex;gap:6px;">
            <a class="btn btn-sm btn-primary" href="${pdfHrefQ}" target="_blank" rel="noopener">📖 打开原版 PDF 题目页 (P.${p.pdfPage})</a>
            ${p.ansPdfPage ? `<a class="btn btn-sm" href="${pdfHrefA}" target="_blank" rel="noopener">📑 打开原版 PDF 解答页 (P.${p.ansPdfPage})</a>` : ''}
          </div>
        </div>
        <div class="math-box"><div class="textbook-pre">${escapeHtml(p.qJp)}</div></div>
        <div style="font-size:12px;color:var(--text-soft);margin:-10px 0 14px;">注：教材 PDF 含复杂二维矩阵与分式排版，如文本提取出现换行错位，建议点击上方按钮直接打开原版 PDF 对应页对照阅读。</div>
      `;
    } else {
      const hasZh = !!(p.qZh && p.qZh.trim());
      qHtml = `
        <div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:8px;margin-bottom:10px;">
          <strong style="font-size:14px;">📝 题目描述</strong>
          ${hasZh ? `
            <div style="display:flex;gap:4px;">
              <button class="chip ${state.modalLang==='both'?'active':''}" data-mlang="both">中日双语</button>
              <button class="chip ${state.modalLang==='zh'?'active':''}" data-mlang="zh">仅中文梗概</button>
              <button class="chip ${state.modalLang==='jp'?'active':''}" data-mlang="jp">仅日文原题</button>
            </div>
          ` : ''}
        </div>
        ${(state.modalLang === 'both' || state.modalLang === 'zh') && hasZh ? `
          <div class="math-box">
            <div style="font-size:11.5px;font-weight:700;color:var(--primary);margin-bottom:6px;">中文题目概要</div>
            ${renderRichMarkdown(p.qZh)}
          </div>
        ` : ''}
        ${(state.modalLang === 'both' || state.modalLang === 'jp' || !hasZh) ? `
          <div class="math-box">
            <div style="font-size:11.5px;font-weight:700;color:var(--text-soft);margin-bottom:6px;">日文原题</div>
            ${renderRichMarkdown(p.qJp)}
          </div>
        ` : ''}
      `;
    }

    const ansHtml = p.ans
      ? (isTextbook
          ? `<div class="math-box"><div class="textbook-pre">${escapeHtml(p.ans)}</div></div>`
          : `<div class="math-box">${renderRichMarkdown(p.ans)}</div>`)
      : `<div class="math-box" style="color:var(--text-soft);">本题解答请点击上方按钮查看原版 PDF 解答页。</div>`;

    const modalBody = document.getElementById('modalBody');
    modalBody.innerHTML = `
      ${qHtml}
      <div style="margin:14px 0;">
        <button class="btn ${state.modalShowAns ? '' : 'btn-primary'}" id="btnToggleAns" style="width:100%;">
          ${state.modalShowAns ? '🙈 隐藏详细解答' : '👁️ 展开详细解答（建议先独立思考动笔）'}
        </button>
      </div>
      <div id="modalAnsSection" style="display:${state.modalShowAns ? 'block' : 'none'};">
        ${ansHtml}
      </div>

      <div style="margin-top:16px;">
        <div style="font-size:13px;font-weight:700;margin-bottom:6px;">📝 我的解题笔记 / 易错点记录（自动保存）</div>
        <textarea class="notes-area" id="modalNoteInput" placeholder="记录本题关键思路、卡壳点或容易算错的符号...">${escapeHtml(userNote)}</textarea>
      </div>

      ${p.tags && p.tags.length ? `
        <div class="problem-tags" style="margin-top:12px;">
          ${p.tags.map(t => `<span class="tag-pill"># ${escapeHtml(t)}</span>`).join('')}
        </div>
      ` : ''}
    `;

    // Footer navigation & status actions
    const curList = state.view === 'problems' ? state.filteredProblems : state.allProblems;
    const idxInList = curList.findIndex(x => x.id === p.id);

    document.getElementById('modalFooter').innerHTML = `
      <div style="display:flex;gap:8px;flex-wrap:wrap;">
        <button class="btn btn-sm ${userSt==='done'?'btn-success':''}" id="btnMarkDone">${userSt==='done'?'✅ 已掌握':'☑️ 标记已掌握'}</button>
        <button class="btn btn-sm ${userSt==='review'?'btn-warn':''}" id="btnMarkReview">${userSt==='review'?'🔁 已加入错题本':'🔁 加入错题待复习'}</button>
        <button class="btn btn-sm ${isBm?'btn-primary':''}" id="btnMarkBm">${isBm?'⭐ 已收藏':'☆ 收藏好题'}</button>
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
      document.getElementById('btnToggleAns').textContent = state.modalShowAns ? '🙈 隐藏详细解答' : '👁️ 展开详细解答（建议先独立思考动笔）';
      if (state.modalShowAns) triggerKatex(sec);
    });
    const noteEl = document.getElementById('modalNoteInput');
    noteEl.addEventListener('input', () => {
      state.user.notes[p.id] = noteEl.value;
      saveUserData();
      syncProblemToCloud(p.id, 700);
    });

    document.getElementById('btnMarkDone').addEventListener('click', () => {
      state.user.status[p.id] = state.user.status[p.id] === 'done' ? '' : 'done';
      saveUserData();
      syncProblemToCloud(p.id, 0);
      renderModalContent();
      refreshActiveViewQuiet();
    });
    document.getElementById('btnMarkReview').addEventListener('click', () => {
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
    if (prevP && idxInList > 0) prevP.addEventListener('click', () => openProblemModal(curList[idxInList - 1].id));
    if (nextP && idxInList >= 0 && idxInList < curList.length - 1) nextP.addEventListener('click', () => openProblemModal(curList[idxInList + 1].id));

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
      document.getElementById('btnTimerToggle').textContent = '▶';
    } else {
      state.timerRunning = true;
      document.getElementById('btnTimerToggle').textContent = '⏸';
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
    document.getElementById('btnTimerToggle').textContent = '▶';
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
      msgEl.textContent = syncMsg || '云端已同步（RLS 隔离）';
      actionsEl.innerHTML = `
        <button class="footer-btn" id="btnQuickSync" title="立即与云端双向同步">🔄 同步</button>
        <button class="footer-btn account-primary-btn" id="btnOpenAuthModal">👤 账号</button>
      `;
      document.getElementById('btnQuickSync').addEventListener('click', () => syncNowManual());
      document.getElementById('btnOpenAuthModal').addEventListener('click', openAuthModal);
    } else {
      emailEl.textContent = (sb && sb.isConfigured()) ? '未登录（本地模式）' : '本地模式（未连接云端）';
      msgEl.textContent = syncMsg || '登录 Supabase 开启多端同步与 RLS 隔离';
      actionsEl.innerHTML = `
        <button class="footer-btn account-primary-btn" id="btnOpenAuthModal">🔐 账号登录 / 云同步</button>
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
    const sb = window.MathSupabase;
    state.authFeedback = null;
    if (sb && !sb.isConfigured()) state.authTab = 'config';
    else if (state.authTab === 'config' && sb && sb.isConfigured()) state.authTab = 'login';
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
    const cfg = sb ? sb.getConfig() : { url: '', anonKey: '' };
    const configured = sb ? sb.isConfigured() : false;

    const feedbackHtml = state.authFeedback
      ? `<div class="auth-alert auth-alert-${state.authFeedback.type}" style="margin-bottom:14px;">${escapeHtml(state.authFeedback.text)}</div>`
      : '';

    if (user) {
      body.innerHTML = `
        ${feedbackHtml}
        <div class="auth-alert auth-alert-ok" style="margin-bottom:14px;">
          <strong>✅ 已登录云端账号</strong><br/>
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
            <button class="btn btn-primary" id="btnAuthSyncNow" style="flex:1;">🔄 立即双向同步</button>
            <button class="btn" id="btnAuthSignOut" style="flex:1;">🚪 退出登录</button>
          </div>
          <div style="border-top:1px solid var(--border);padding-top:12px;margin-top:6px;font-size:12px;color:var(--text-soft);">
            当前 Supabase 项目：<code>${escapeHtml(cfg.url)}</code>
            <button class="btn btn-sm btn-ghost" id="btnEditCfgSignedIn" style="margin-left:6px;">修改配置</button>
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
      document.getElementById('btnEditCfgSignedIn').addEventListener('click', async () => {
        await sb.signOut();
        state.authTab = 'config';
        renderAuthModal();
      });
      return;
    }

    body.innerHTML = `
      <div class="auth-tabs">
        <button class="chip ${state.authTab==='login'?'active':''}" data-atab="login">账号登录</button>
        <button class="chip ${state.authTab==='signup'?'active':''}" data-atab="signup">注册新账号</button>
        <button class="chip ${state.authTab==='config'?'active':''}" data-atab="config">⚙️ Supabase 配置 ${configured ? '✓' : '(!)'}</button>
      </div>
      ${feedbackHtml}
      ${!configured && state.authTab !== 'config' ? `
        <div class="auth-alert auth-alert-info" style="margin-bottom:14px;">
          尚未填写 Supabase Project URL 和 Anon Key。请先切换到 <strong>「⚙️ Supabase 配置」</strong> 粘贴连接信息（或直接编辑 <code>js/supabase-config.js</code>）。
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
          <button class="btn btn-primary" type="submit" ${!configured ? 'disabled' : ''}>🔐 登录并同步个人进度</button>
        </form>
      ` : state.authTab === 'signup' ? `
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
          <button class="btn btn-primary" type="submit" ${!configured ? 'disabled' : ''}>✨ 注册账号</button>
        </form>
      ` : `
        <form class="auth-form" id="formSbConfig">
          <div class="auth-alert auth-alert-info">
            1. 在 Supabase SQL Editor 中执行 <code>supabase/schema.sql</code> 创建带 <code>user_id</code> 和 RLS 隔离的 5 张表。<br/>
            2. 在 Supabase <strong>Project Settings → API</strong> 复制 URL 与 <code>anon / public</code> Key 填到下方。
          </div>
          <div class="form-group">
            <label class="form-label">Supabase Project URL</label>
            <input class="form-input" id="cfgUrl" type="url" required value="${escapeHtml(cfg.url)}" placeholder="https://xxxxxxxxxxxx.supabase.co" />
          </div>
          <div class="form-group">
            <label class="form-label">Supabase Anon (Public) Key</label>
            <input class="form-input" id="cfgAnonKey" type="text" required value="${escapeHtml(cfg.anonKey)}" placeholder="eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..." />
          </div>
          <div style="display:flex;gap:8px;">
            <button class="btn btn-primary" type="submit" style="flex:1;">💾 保存连接配置</button>
            <button class="btn" type="button" id="btnClearCfg">清除本地配置</button>
          </div>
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
            state.authFeedback = { type: 'ok', text: '注册请求已提交！请前往邮箱查收验证邮件后再登录（或在 Supabase 后台关闭 Confirm email）。' };
            state.authTab = 'login';
          }
          renderAuthModal();
        } catch (err) {
          state.authFeedback = { type: 'error', text: '注册失败：' + (err.message || '请检查邮箱格式或密码长度') };
          renderAuthModal();
        }
      });
    }

    const formCfg = document.getElementById('formSbConfig');
    if (formCfg) {
      formCfg.addEventListener('submit', (e) => {
        e.preventDefault();
        const url = document.getElementById('cfgUrl').value.trim();
        const key = document.getElementById('cfgAnonKey').value.trim();
        const ok = sb.saveConfig(url, key);
        if (ok) {
          state.authTab = 'login';
          state.authFeedback = { type: 'ok', text: 'Supabase 配置已保存！现在可以登录或注册你的账号。' };
          updateAccountBox('signed_out', '已连接 Supabase，请登录');
        } else {
          state.authFeedback = { type: 'error', text: '配置保存失败：请确认网络可加载 Supabase SDK 且 URL 格式正确。' };
        }
        renderAuthModal();
      });
      document.getElementById('btnClearCfg').addEventListener('click', () => {
        sb.clearSavedConfig();
        state.authFeedback = { type: 'info', text: '已清除浏览器中保存的 Supabase 配置。' };
        updateAccountBox('unconfigured', '未配置 Supabase（本地模式）');
        renderAuthModal();
      });
    }
  }

  function closeMobileSidebar() {
    document.getElementById('sidebar').classList.remove('open');
  }

  // ---------------- Wire Global Events ----------------
  function bindGlobalEvents() {
    document.querySelectorAll('.nav-item[data-view]').forEach(btn => {
      btn.addEventListener('click', () => {
        switchView(btn.dataset.view);
        closeMobileSidebar();
      });
    });

    document.getElementById('btnMobileMenu').addEventListener('click', () => {
      document.getElementById('sidebar').classList.toggle('open');
    });

    document.getElementById('btnCloseModal').addEventListener('click', closeProblemModal);
    document.getElementById('problemModal').addEventListener('click', (e) => {
      if (e.target.id === 'problemModal') closeProblemModal();
    });
    document.getElementById('btnCloseAuthModal').addEventListener('click', closeAuthModal);
    document.getElementById('authModal').addEventListener('click', (e) => {
      if (e.target.id === 'authModal') closeAuthModal();
    });
    document.addEventListener('keydown', (e) => {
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
      openProblemModal(pick.id);
    });

    document.getElementById('btnToggleTheme').addEventListener('click', () => {
      state.user.theme = state.user.theme === 'dark' ? 'light' : 'dark';
      document.documentElement.setAttribute('data-theme', state.user.theme);
      saveUserData();
      if (window.MathSupabase && window.MathSupabase.isSignedIn()) {
        window.MathSupabase.syncProfile(state.user.theme);
      }
    });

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

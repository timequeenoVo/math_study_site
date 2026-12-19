(function () {
  'use strict';

  const CFG_STORAGE_KEY = 'todai_tohoku_supabase_cfg_v1';

  let client = null;
  let currentUser = null;
  let authListenerSub = null;
  let statusCallback = null;
  let authChangeCallback = null;
  const noteTimers = {};

  function readSavedConfig() {
    let saved = { url: '', anonKey: '' };
    try {
      const raw = localStorage.getItem(CFG_STORAGE_KEY);
      if (raw) saved = Object.assign(saved, JSON.parse(raw));
    } catch (e) {
      console.warn('Failed to read saved Supabase config:', e);
    }
    const fileCfg = window.SUPABASE_CONFIG || {};
    return {
      url: (saved.url || fileCfg.url || '').trim().replace(/\/+$/, ''),
      anonKey: (saved.anonKey || fileCfg.anonKey || '').trim()
    };
  }

  function saveConfig(url, anonKey) {
    const clean = {
      url: String(url || '').trim().replace(/\/+$/, ''),
      anonKey: String(anonKey || '').trim()
    };
    localStorage.setItem(CFG_STORAGE_KEY, JSON.stringify(clean));
    return initClient();
  }

  function clearSavedConfig() {
    localStorage.removeItem(CFG_STORAGE_KEY);
    return initClient();
  }

  function emitStatus(state, message) {
    if (typeof statusCallback === 'function') {
      statusCallback({ state, message });
    }
  }

  function isSdkAvailable() {
    return !!(window.supabase && typeof window.supabase.createClient === 'function');
  }

  function initClient() {
    if (authListenerSub && authListenerSub.unsubscribe) {
      try { authListenerSub.unsubscribe(); } catch (_) {}
      authListenerSub = null;
    }
    client = null;
    currentUser = null;

    const cfg = readSavedConfig();
    if (!cfg.url || !cfg.anonKey) {
      emitStatus('unconfigured', '未配置 Supabase（本地模式）');
      return false;
    }
    if (!isSdkAvailable()) {
      emitStatus('error', 'Supabase SDK 未加载（请检查网络）');
      return false;
    }

    try {
      client = window.supabase.createClient(cfg.url, cfg.anonKey, {
        auth: {
          persistSession: true,
          autoRefreshToken: true,
          detectSessionInUrl: true
        }
      });

      const { data } = client.auth.onAuthStateChange((event, session) => {
        const nextUser = session && session.user ? session.user : null;
        const prevId = currentUser ? currentUser.id : null;
        const nextId = nextUser ? nextUser.id : null;
        currentUser = nextUser;
        if (nextUser) {
          emitStatus('synced', `已登录：${nextUser.email}`);
        } else {
          emitStatus('signed_out', '未登录（本地模式）');
        }
        if (typeof authChangeCallback === 'function' && (event === 'SIGNED_IN' || event === 'SIGNED_OUT' || event === 'INITIAL_SESSION' || prevId !== nextId)) {
          authChangeCallback(event, nextUser);
        }
      });
      authListenerSub = data && data.subscription ? data.subscription : null;
      return true;
    } catch (e) {
      console.error('Supabase init error:', e);
      emitStatus('error', 'Supabase 初始化失败：' + e.message);
      return false;
    }
  }

  async function restoreSession() {
    if (!client) return null;
    try {
      const { data, error } = await client.auth.getSession();
      if (error) throw error;
      currentUser = data && data.session ? data.session.user : null;
      if (currentUser) {
        emitStatus('synced', `已登录：${currentUser.email}`);
      } else {
        emitStatus('signed_out', '未登录（本地模式）');
      }
      return currentUser;
    } catch (e) {
      emitStatus('error', '恢复登录状态失败');
      return null;
    }
  }

  async function signIn(email, password) {
    if (!client) throw new Error('请先配置 Supabase Project URL 与 Anon Key');
    const { data, error } = await client.auth.signInWithPassword({ email, password });
    if (error) throw error;
    currentUser = data.user;
    return data;
  }

  async function signUp(email, password, displayName) {
    if (!client) throw new Error('请先配置 Supabase Project URL 与 Anon Key');
    const { data, error } = await client.auth.signUp({
      email,
      password,
      options: {
        data: { display_name: displayName || email.split('@')[0] }
      }
    });
    if (error) throw error;
    if (data && data.session && data.user) {
      currentUser = data.user;
    }
    return data;
  }

  async function signOut() {
    if (!client) return;
    const { error } = await client.auth.signOut();
    if (error) throw error;
    currentUser = null;
    emitStatus('signed_out', '已退出登录（本地模式）');
  }

  // ---------------- Cloud Data Pull (Strictly user_id scoped + RLS enforced) ----------------
  async function pullAll() {
    if (!client || !currentUser) return null;
    const uid = currentUser.id;
    emitStatus('syncing', '正在从云端拉取个人数据…');

    try {
      const [profRes, probRes, kpRes, roadRes] = await Promise.all([
        client.from('user_profiles').select('theme, display_name, target_exam').eq('user_id', uid).maybeSingle(),
        client.from('problem_records').select('problem_id, status, bookmarked, note, updated_at').eq('user_id', uid),
        client.from('knowledge_progress').select('kp_key, mastered').eq('user_id', uid),
        client.from('roadmap_progress').select('roadmap_item_id, completed').eq('user_id', uid)
      ]);

      if (profRes.error) throw profRes.error;
      if (probRes.error) throw probRes.error;
      if (kpRes.error) throw kpRes.error;
      if (roadRes.error) throw roadRes.error;

      const cloudState = {
        theme: (profRes.data && profRes.data.theme) ? profRes.data.theme : null,
        status: {},
        bookmarks: {},
        notes: {},
        kpDone: {},
        roadmap: {}
      };

      (probRes.data || []).forEach(r => {
        if (r.status) cloudState.status[r.problem_id] = r.status;
        if (r.bookmarked) cloudState.bookmarks[r.problem_id] = true;
        if (r.note) cloudState.notes[r.problem_id] = r.note;
      });
      (kpRes.data || []).forEach(r => {
        if (r.mastered) cloudState.kpDone[r.kp_key] = true;
      });
      (roadRes.data || []).forEach(r => {
        if (r.completed) cloudState.roadmap[r.roadmap_item_id] = true;
      });

      emitStatus('synced', '云端已同步（RLS 隔离）');
      return cloudState;
    } catch (e) {
      console.error('Supabase pullAll error:', e);
      emitStatus('error', '云端同步失败：' + (e.message || '请确认已执行 schema.sql'));
      throw e;
    }
  }

  // ---------------- Bulk Upsert (Used on first merge or manual sync) ----------------
  async function pushAll(userState) {
    if (!client || !currentUser || !userState) return;
    const uid = currentUser.id;
    emitStatus('syncing', '正在上传学习进度至云端…');

    try {
      // 1. Profile
      const profUpsert = client.from('user_profiles').upsert({
        user_id: uid,
        theme: userState.theme === 'dark' ? 'dark' : 'light'
      }, { onConflict: 'user_id' });

      // 2. Problem records
      const probIds = new Set([
        ...Object.keys(userState.status || {}),
        ...Object.keys(userState.bookmarks || {}),
        ...Object.keys(userState.notes || {})
      ]);
      const probRows = [];
      probIds.forEach(pid => {
        const st = (userState.status && userState.status[pid]) || '';
        const bm = !!(userState.bookmarks && userState.bookmarks[pid]);
        const note = (userState.notes && userState.notes[pid]) || '';
        if (st || bm || note) {
          probRows.push({
            user_id: uid,
            problem_id: pid,
            status: st === 'done' || st === 'review' ? st : '',
            bookmarked: bm,
            note: note
          });
        }
      });

      // 3. Knowledge progress
      const kpRows = Object.keys(userState.kpDone || {}).map(k => ({
        user_id: uid,
        kp_key: k,
        mastered: !!userState.kpDone[k]
      }));

      // 4. Roadmap progress
      const roadRows = Object.keys(userState.roadmap || {}).map(k => ({
        user_id: uid,
        roadmap_item_id: k,
        completed: !!userState.roadmap[k]
      }));

      const tasks = [profUpsert];
      if (probRows.length) {
        tasks.push(client.from('problem_records').upsert(probRows, { onConflict: 'user_id,problem_id' }));
      }
      if (kpRows.length) {
        tasks.push(client.from('knowledge_progress').upsert(kpRows, { onConflict: 'user_id,kp_key' }));
      }
      if (roadRows.length) {
        tasks.push(client.from('roadmap_progress').upsert(roadRows, { onConflict: 'user_id,roadmap_item_id' }));
      }

      const results = await Promise.all(tasks);
      for (const r of results) {
        if (r && r.error) throw r.error;
      }
      emitStatus('synced', '云端已同步（RLS 隔离）');
    } catch (e) {
      console.error('Supabase pushAll error:', e);
      emitStatus('error', '云端上传失败：' + (e.message || '未知错误'));
      throw e;
    }
  }

  // ---------------- Fine-grained Incremental Upserts ----------------
  async function syncProfile(theme) {
    if (!client || !currentUser) return;
    emitStatus('syncing', '正在同步设置…');
    const { error } = await client.from('user_profiles').upsert({
      user_id: currentUser.id,
      theme: theme === 'dark' ? 'dark' : 'light'
    }, { onConflict: 'user_id' });
    if (error) { emitStatus('error', '设置同步失败'); console.error(error); }
    else emitStatus('synced', '云端已同步（RLS 隔离）');
  }

  function syncProblemRecord(problemId, record, debounceMs) {
    if (!client || !currentUser) return;
    const doSave = async () => {
      emitStatus('syncing', '正在同步做题记录…');
      const payload = {
        user_id: currentUser.id,
        problem_id: problemId,
        status: (record.status === 'done' || record.status === 'review') ? record.status : '',
        bookmarked: !!record.bookmarked,
        note: String(record.note || '')
      };
      const { error } = await client.from('problem_records').upsert(payload, { onConflict: 'user_id,problem_id' });
      if (error) { emitStatus('error', '记录同步失败'); console.error(error); }
      else emitStatus('synced', '云端已同步（RLS 隔离）');
    };

    if (debounceMs && debounceMs > 0) {
      clearTimeout(noteTimers[problemId]);
      noteTimers[problemId] = setTimeout(doSave, debounceMs);
    } else {
      clearTimeout(noteTimers[problemId]);
      doSave();
    }
  }

  async function syncKnowledgePoint(kpKey, mastered) {
    if (!client || !currentUser) return;
    emitStatus('syncing', '正在同步知识点进度…');
    const { error } = await client.from('knowledge_progress').upsert({
      user_id: currentUser.id,
      kp_key: kpKey,
      mastered: !!mastered
    }, { onConflict: 'user_id,kp_key' });
    if (error) { emitStatus('error', '知识点同步失败'); console.error(error); }
    else emitStatus('synced', '云端已同步（RLS 隔离）');
  }

  async function syncRoadmapItem(roadmapItemId, completed) {
    if (!client || !currentUser) return;
    emitStatus('syncing', '正在同步路线图…');
    const { error } = await client.from('roadmap_progress').upsert({
      user_id: currentUser.id,
      roadmap_item_id: roadmapItemId,
      completed: !!completed
    }, { onConflict: 'user_id,roadmap_item_id' });
    if (error) { emitStatus('error', '路线图同步失败'); console.error(error); }
    else emitStatus('synced', '云端已同步（RLS 隔离）');
  }

  async function logStudySession(problemId, durationSeconds) {
    if (!client || !currentUser || !durationSeconds || durationSeconds < 10) return;
    const { error } = await client.from('study_sessions').insert({
      user_id: currentUser.id,
      problem_id: String(problemId || ''),
      duration_seconds: Math.round(durationSeconds)
    });
    if (error) console.warn('study_sessions insert error:', error);
  }

  window.MathSupabase = {
    getConfig: readSavedConfig,
    saveConfig,
    clearSavedConfig,
    init: initClient,
    restoreSession,
    signIn,
    signUp,
    signOut,
    pullAll,
    pushAll,
    syncProfile,
    syncProblemRecord,
    syncKnowledgePoint,
    syncRoadmapItem,
    logStudySession,
    getUser: () => currentUser,
    isConfigured: () => { const c = readSavedConfig(); return !!(c.url && c.anonKey); },
    isSignedIn: () => !!currentUser,
    onStatus: (cb) => { statusCallback = cb; },
    onAuthChange: (cb) => { authChangeCallback = cb; }
  };
})();

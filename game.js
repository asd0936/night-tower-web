(() => {
  const stage = document.getElementById('stage');
  const ctx = stage.getContext('2d');

  const courageBar = document.getElementById('courageBar');
  const courageText = document.getElementById('courageText');
  const timeText = document.getElementById('timeText');
  const bestText = document.getElementById('bestText');
  const progressText = document.getElementById('progressText');
  const speedText = document.getElementById('speedText');
  const boostState = document.getElementById('boostState');
  const cdCover = document.getElementById('cdCover');
  const cdSoothe = document.getElementById('cdSoothe');
  const hintText = document.getElementById('hintText');
  const statusTicker = document.getElementById('statusTicker');
  const helpPanel = document.getElementById('helpPanel');
  const appTitleText = document.getElementById('appTitleText');
  const appSubtitleText = document.getElementById('appSubtitleText');
  const labelPlayerText = document.getElementById('labelPlayerText');
  const playerNameText = document.getElementById('playerNameText');
  const renameBtn = document.getElementById('renameBtn');
  const labelCurrentText = document.getElementById('labelCurrentText');
  const labelBestText = document.getElementById('labelBestText');
  const labelCourageText = document.getElementById('labelCourageText');
  const labelProgressText = document.getElementById('labelProgressText');
  const labelSpeedText = document.getElementById('labelSpeedText');
  const helpTitleText = document.getElementById('helpTitleText');
  const helpLine1 = document.getElementById('helpLine1');
  const helpLine2 = document.getElementById('helpLine2');
  const helpLine3 = document.getElementById('helpLine3');
  const helpLine4 = document.getElementById('helpLine4');
  const leaderTitleText = document.getElementById('leaderTitleText');
  const leaderboardPanel = document.getElementById('leaderboardPanel');
  const leaderCloseBtn = document.getElementById('leaderCloseBtn');
  const leaderScopeAllBtn = document.getElementById('leaderScopeAllBtn');
  const leaderScopeDailyBtn = document.getElementById('leaderScopeDailyBtn');
  const leaderRefreshBtn = document.getElementById('leaderRefreshBtn');
  const leaderMetaText = document.getElementById('leaderMetaText');
  const leaderList = document.getElementById('leaderList');
  const btnBoostText = document.getElementById('btnBoostText');
  const btnCoverText = document.getElementById('btnCoverText');
  const btnSootheText = document.getElementById('btnSootheText');

  const btnLeft = document.getElementById('btnLeft');
  const btnRight = document.getElementById('btnRight');
  const btnBoost = document.getElementById('btnBoost');
  const btnCover = document.getElementById('btnCover');
  const btnSoothe = document.getElementById('btnSoothe');
  const startBtn = document.getElementById('startBtn');
  const restartBtn = document.getElementById('restartBtn');
  const endBtn = document.getElementById('endBtn');
  const helpBtn = document.getElementById('helpBtn');
  const helpCloseBtn = document.getElementById('helpCloseBtn');
  const subtitleToggleBtn = document.getElementById('subtitleToggleBtn');
  const langToggleBtn = document.getElementById('langToggleBtn');
  const leaderboardBtn = document.getElementById('leaderboardBtn');
  const btnMusicToggle = document.getElementById('btnMusicToggle');
  const musicVolume = document.getElementById('musicVolume');
  const bgmAudio = document.getElementById('bgmAudio');

  const BEST_KEY = 'gold_tower_best_time_v3';
  const MUSIC_PREF_KEY = 'gold_tower_music_pref_v1';
  const HELP_SEEN_KEY = 'gold_tower_help_seen_v1';
  const TICKER_PREF_KEY = 'gold_tower_ticker_pref_v1';
  const LANG_PREF_KEY = 'gold_tower_lang_v1';
  const ANON_ID_KEY = 'gold_tower_anon_id_v1';
  const NICKNAME_KEY = 'gold_tower_nickname_v1';
  const API_BASE_KEY = 'gold_tower_api_base_v1';
  const API_PREFIX_DEFAULT = '/api/v1';
  const API_PREFIX_FALLBACKS = [
    'https://night-tower-rank.xjing-gu.workers.dev/api/v1'
  ];
  const START_TIMEOUT_MS = 6500;
  const ONLINE_START_RETRY_MS = 4000;
  const LEADERBOARD_POST_FINISH_SYNC_MS = 1200;
  const I18N = {
    zh: {
      pageTitle: '夜访金光塔',
      appTitle: '夜访金光塔',
      appSubtitle: '3 分钟守护冲刺',
      labelPlayer: '登录名',
      labelCurrent: '当前',
      labelBest: '最佳',
      labelCourage: '勇气',
      labelProgress: '进度',
      labelSpeed: '速度',
      btnStart: '开始',
      btnRestart: '重来',
      btnEnd: '结束',
      btnHelp: '新手说明',
      btnHelpClose: '收起',
      btnLeaderboard: '排行榜',
      btnSubtitleOn: '字幕 开',
      btnSubtitleOff: '字幕 关',
      btnMusicOn: '音乐 开',
      btnMusicOff: '音乐 关',
      btnRename: '改名',
      btnLangSwitch: 'EN',
      controlLeft: '左移',
      controlRight: '右移',
      controlBoost: '加速',
      controlCover: '遮眼',
      controlSoothe: '安抚',
      boostHold: '按住',
      boostActive: '加速中',
      speedCruise: '巡航',
      speedBoost: '加速',
      ready: '可用',
      activeFor: '生效 {sec}s',
      hintDefault: '坟头用遮眼，野猫用安抚，守住勇气冲到金光塔。',
      tickerDefault: '守住呼吸，盯紧前方。',
      helpTitle: '新手说明',
      helpLine1: '1. 目标：3 分钟内稳住勇气，冲到金光塔。',
      helpLine2: '2. 操作：按住左右移动，按住加速冲刺。',
      helpLine3: '3. 技能：坟头用遮眼，野猫用安抚；冷却中只能走位减伤。',
      helpLine4: '4. 评分：登顶时间越短越好，登顶会触发勇气回满动画。',
      ariaMusic: '音乐开关',
      ariaVolume: '音乐音量',
      ariaHelp: '新手说明',
      ariaSubtitle: '字幕开关',
      ariaLang: '语言切换',
      ariaRename: '修改登录名',
      ariaLeaderboard: '排行榜',
      ariaLeaderboardClose: '关闭排行榜',
      ariaCloseHelp: '关闭说明',
      ariaLeft: '左移',
      ariaRight: '右移',
      ariaBoost: '加速',
      ariaCover: '遮眼',
      ariaSoothe: '安抚',
      narrationBoost: '咬牙冲刺，别回头，塔光就在前面。',
      narrationCooldown: '双技能冷却中，靠走位硬顶这一段。',
      narrationGraveSoon: '坟影逼近，准备遮眼！',
      narrationCatSoon: '野猫要出现了，准备安抚！',
      narrationWind: '前方风声不对，稳住节奏。',
      narrationPool1: '夜路越黑，心要更稳。',
      narrationPool2: '别怕，继续走，光就在山顶。',
      narrationPool3: '一步一步，恐惧会被甩在身后。',
      msgSprintStart: '冲刺开始。坟头用遮眼，野猫用安抚。',
      msgNotRunning: '当前不在进行中。',
      msgRunEnded: '本局已结束。用时 {time}。',
      msgCoverCd: '遮眼冷却中，只能左右走位减伤。',
      msgCoverOn: '遮眼生效，坟头伤害大幅降低。',
      msgSootheCd: '安抚冷却中，只能左右走位减伤。',
      msgSootheOn: '安抚生效，野猫冲击伤害大幅降低。',
      msgGraveAppear: '路边坟头突然出现！',
      msgCatAppear: '侧边野猫怪叫！',
      msgDodge: '惊险躲过！',
      msgCoverOk: '遮眼成功，稳住了。',
      msgSootheOk: '安抚成功，稳住了。',
      msgGraveHit: '坟头惊吓命中！',
      msgCatHit: '野猫冲击命中！',
      msgVictoryBest: '登顶成功！勇气回满至 100。新纪录 {time}。',
      msgVictoryTime: '登顶成功！勇气回满至 100。用时 {time}。',
      msgFailed: '勇气耗尽，守护失败。点击重开。',
      msgSkillHint: '保持左右走位，关键时机放技能。',
      overlayCatCry: '喵!',
      overlayWinTitle: '登顶成功',
      overlayEpic: '史诗登顶!',
      overlayRunTime: '本局时间 {time}',
      overlayCourageLeft: '剩余勇气 {value}',
      overlayCourageFill: '勇气回满 {pct}%',
      overlayRunEnded: '本局结束',
      overlayGuardFailed: '守护失败',
      leaderTitle: '全网排行榜',
      leaderScopeAll: '总榜',
      leaderScopeDaily: '今日',
      leaderRefresh: '刷新',
      leaderLoading: '加载中...',
      leaderEmpty: '暂无成绩，快去登顶上榜。',
      leaderOffline: '当前离线，无法加载排行榜。',
      leaderApiMissing: '未配置排行榜服务。',
      leaderApiError: '排行榜服务暂时不可用。',
      leaderMetaAll: '总榜 Top {count}',
      leaderMetaDaily: '今日榜 Top {count}',
      leaderLine: '{rank}. {name}  {time}',
      leaderTime: '{time}s',
      msgRankAccepted: '成绩已上传：总榜 #{all} / 今日 #{daily}',
      msgRankUploadFail: '本局离线或服务异常，成绩未上传。',
      msgRankUploadFailDetail: '本局成绩未上传：{reason}',
      msgApiBound: '已绑定排行榜服务。',
      msgApiInvalid: '排行榜服务地址无效。',
      msgNameAssigned: '已分配登录名 {name}，可点击“改名”。',
      msgNameChanged: '登录名已更新为 {name}。',
      msgNameInvalid: '登录名需为 1-20 个字符。',
      promptRename: '输入新的登录名（1-20 字符）',
      nicknamePrefix: '夜行者'
    },
    en: {
      pageTitle: 'Night Visit: Golden Tower',
      appTitle: 'Night Visit: Golden Tower',
      appSubtitle: '3-Minute Courage Sprint',
      labelPlayer: 'Name',
      labelCurrent: 'Now',
      labelBest: 'Best',
      labelCourage: 'Courage',
      labelProgress: 'Progress',
      labelSpeed: 'Speed',
      btnStart: 'Start',
      btnRestart: 'Retry',
      btnEnd: 'End',
      btnHelp: 'How to Play',
      btnHelpClose: 'Close',
      btnLeaderboard: 'Leaderboard',
      btnSubtitleOn: 'Subtitles On',
      btnSubtitleOff: 'Subtitles Off',
      btnMusicOn: 'Music On',
      btnMusicOff: 'Music Off',
      btnRename: 'Rename',
      btnLangSwitch: '中文',
      controlLeft: 'Left',
      controlRight: 'Right',
      controlBoost: 'Boost',
      controlCover: 'Cover Eyes',
      controlSoothe: 'Soothe',
      boostHold: 'Hold',
      boostActive: 'Boosting',
      speedCruise: 'Cruise',
      speedBoost: 'Boost',
      ready: 'Ready',
      activeFor: 'Active {sec}s',
      hintDefault: 'Use Cover Eyes for graves, Soothe for wild cats. Hold courage and reach the tower.',
      tickerDefault: 'Steady your breath. Eyes ahead.',
      helpTitle: 'How to Play',
      helpLine1: '1. Goal: Hold courage for 3 minutes and reach the Golden Tower.',
      helpLine2: '2. Controls: Hold left/right to dodge. Hold boost to sprint.',
      helpLine3: '3. Skills: Use Cover Eyes for graves and Soothe for wild cats; dodge during cooldown.',
      helpLine4: '4. Score: Faster summit time ranks higher. Reaching the top refills courage.',
      ariaMusic: 'Music toggle',
      ariaVolume: 'Music volume',
      ariaHelp: 'How to play',
      ariaSubtitle: 'Subtitle toggle',
      ariaLang: 'Language switch',
      ariaRename: 'Rename profile',
      ariaLeaderboard: 'Leaderboard',
      ariaLeaderboardClose: 'Close leaderboard',
      ariaCloseHelp: 'Close help',
      ariaLeft: 'Move left',
      ariaRight: 'Move right',
      ariaBoost: 'Boost',
      ariaCover: 'Cover eyes',
      ariaSoothe: 'Soothe',
      narrationBoost: 'Keep sprinting. Don\'t look back. The tower light is ahead.',
      narrationCooldown: 'Both skills are cooling down. Survive with movement.',
      narrationGraveSoon: 'Grave ahead, ready to cover eyes!',
      narrationCatSoon: 'Wild cat incoming, ready to soothe!',
      narrationWind: 'The wind sounds wrong ahead. Stay steady.',
      narrationPool1: 'The darker the road, the steadier your mind.',
      narrationPool2: 'Keep moving. The light is on the summit.',
      narrationPool3: 'Step by step. Leave fear behind.',
      msgSprintStart: 'Sprint started. Use Cover Eyes for graves and Soothe for wild cats.',
      msgNotRunning: 'No active run right now.',
      msgRunEnded: 'Run ended. Time {time}.',
      msgCoverCd: 'Cover Eyes is cooling down. Dodge left/right for less damage.',
      msgCoverOn: 'Cover Eyes active. Grave damage is heavily reduced.',
      msgSootheCd: 'Soothe is cooling down. Dodge left/right for less damage.',
      msgSootheOn: 'Soothe active. Wild cat damage is heavily reduced.',
      msgGraveAppear: 'A grave suddenly appears by the road!',
      msgCatAppear: 'A wild cat screeches nearby!',
      msgDodge: 'Narrow escape!',
      msgCoverOk: 'Cover Eyes successful. You held it.',
      msgSootheOk: 'Soothe successful. You held it.',
      msgGraveHit: 'Grave scare hit!',
      msgCatHit: 'Wild cat shock hit!',
      msgVictoryBest: 'Summit reached! Courage refilled to 100. New record {time}.',
      msgVictoryTime: 'Summit reached! Courage refilled to 100. Time {time}.',
      msgFailed: 'Courage depleted. Guard failed. Tap retry.',
      msgSkillHint: 'Keep dodging and use skills at the right moment.',
      overlayCatCry: 'Meow!',
      overlayWinTitle: 'Summit Reached',
      overlayEpic: 'EPIC SUMMIT!',
      overlayRunTime: 'Run Time {time}',
      overlayCourageLeft: 'Courage Left {value}',
      overlayCourageFill: 'Courage Refill {pct}%',
      overlayRunEnded: 'Run Ended',
      overlayGuardFailed: 'Guard Failed',
      leaderTitle: 'Global Leaderboard',
      leaderScopeAll: 'All-Time',
      leaderScopeDaily: 'Daily',
      leaderRefresh: 'Refresh',
      leaderLoading: 'Loading...',
      leaderEmpty: 'No records yet. Be the first to summit.',
      leaderOffline: 'You are offline. Leaderboard unavailable.',
      leaderApiMissing: 'Leaderboard API is not configured.',
      leaderApiError: 'Leaderboard service is unavailable.',
      leaderMetaAll: 'All-Time Top {count}',
      leaderMetaDaily: 'Daily Top {count}',
      leaderLine: '{rank}. {name}  {time}',
      leaderTime: '{time}s',
      msgRankAccepted: 'Score uploaded: All-Time #{all} / Daily #{daily}',
      msgRankUploadFail: 'Run finished, but score upload failed.',
      msgRankUploadFailDetail: 'Score upload failed: {reason}',
      msgApiBound: 'Leaderboard API connected.',
      msgApiInvalid: 'Invalid leaderboard API URL.',
      msgNameAssigned: 'Assigned name: {name}. Tap "Rename" to change it.',
      msgNameChanged: 'Name updated to {name}.',
      msgNameInvalid: 'Name must be 1-20 characters.',
      promptRename: 'Enter a new name (1-20 chars)',
      nicknamePrefix: 'Walker'
    }
  };
  const GAME = {
    totalDistance: 1120,
    baseSpeed: 5.2,
    boostBonus: 2.5,
    lateralSpeed: 1.9,
    passiveDrain: 0.18,
    boostDrain: 0.48,
    collapseThresholdSec: 1.8,
    viewRange: 248,
    coverDuration: 1.9,
    coverCD: 15,
    sootheDuration: 1.8,
    sootheCD: 12,
    spawnAheadMargin: 120
  };

  const state = {
    running: false,
    finished: false,
    success: false,
    endedByUser: false,
    runSeed: 1,
    elapsed: 0,
    finishAnim: 0,
    victoryGlowTime: 0,
    victoryGlowDuration: 2.8,
    victoryFillTime: 0,
    victoryFillDuration: 1.35,
    victoryFillFrom: 100,
    victoryFillActive: false,
    distance: 0,
    courage: 100,
    collapseTimer: 0,

    playerX: 0,
    moveSpeed: 0,

    input: {
      left: false,
      right: false,
      boost: false
    },

    skills: {
      coverCD: 0,
      coverActive: 0,
      sootheCD: 0,
      sootheActive: 0
    },

    events: [],
    randomFn: null,
    spawnCursor: 0,
    audio: {
      enabled: true,
      volume: 0.7,
      watchdog: 0
    },

    hint: {
      text: '',
      className: '',
      ttl: 999
    },
    ui: {
      tickerEnabled: true,
      tickerHeight: 0,
      lang: 'en'
    },
    player: {
      anonId: '',
      nickname: '',
      autoNamed: false
    },
    online: {
      apiBase: API_PREFIX_DEFAULT,
      enabled: true,
      runId: '',
      runToken: '',
      startIssuedAt: 0,
      lastStartTryAt: 0,
      startInflight: false,
      submitInflight: false
    },
    leaderboard: {
      scope: 'all',
      loading: false,
      items: [],
      metaText: ''
    },

    narrationCooldown: 1.8,

    fx: {
      shakeTime: 0,
      shakePower: 0,
      impacts: []
    }
  };

  const music = {
    usingTrack: false,
    unlocked: false,
    unlockInFlight: false,
    ctx: null,
    gain: null,
    timer: null,
    step: 0
  };

  let lastTs = 0;
  let rafId = 0;

  function clamp(v, min, max) {
    return Math.max(min, Math.min(max, v));
  }

  function lerp(a, b, t) {
    return a + (b - a) * t;
  }

  function wait(ms) {
    return new Promise((resolve) => {
      setTimeout(resolve, ms);
    });
  }

  function fmtTime(sec) {
    const m = Math.floor(sec / 60);
    const s = sec - m * 60;
    const whole = Math.floor(s);
    const d = Math.floor((s - whole) * 10);
    return `${String(m).padStart(2, '0')}:${String(whole).padStart(2, '0')}.${d}`;
  }

  function detectSystemLang() {
    const lang = ((navigator.languages && navigator.languages[0]) || navigator.language || 'zh').toLowerCase();
    return lang.startsWith('zh') ? 'zh' : 'en';
  }

  function loadLangPref() {
    const raw = localStorage.getItem(LANG_PREF_KEY);
    if (raw === 'zh' || raw === 'en') {
      state.ui.lang = raw;
      return;
    }
    state.ui.lang = 'en';
  }

  function saveLangPref() {
    localStorage.setItem(LANG_PREF_KEY, state.ui.lang);
  }

  function t(key, params = {}) {
    const langDict = I18N[state.ui.lang] || I18N.zh;
    const fallbackDict = state.ui.lang === 'zh' ? I18N.en : I18N.zh;
    const tpl = langDict[key] ?? fallbackDict[key] ?? key;
    return String(tpl).replace(/\{(\w+)\}/g, (_, name) => (
      Object.prototype.hasOwnProperty.call(params, name) ? String(params[name]) : `{${name}}`
    ));
  }

  function fmtMsToSec(ms) {
    return (Number(ms) / 1000).toFixed(1);
  }

  function randomHex(bytes = 16) {
    const arr = new Uint8Array(bytes);
    crypto.getRandomValues(arr);
    return Array.from(arr).map((b) => b.toString(16).padStart(2, '0')).join('');
  }

  function validAnonId(v) {
    return typeof v === 'string' && /^nt_[a-z0-9]{10,64}$/.test(v);
  }

  function shortAnon(anonId) {
    if (!anonId) return 'anon';
    return `${anonId.slice(0, 6)}...${anonId.slice(-4)}`;
  }

  function normalizeNickname(raw) {
    if (typeof raw !== 'string') return '';
    return raw
      .replace(/[\u0000-\u001f\u007f]/g, ' ')
      .replace(/\s+/g, ' ')
      .trim()
      .slice(0, 20);
  }

  function sanitizeApiBase(url) {
    if (!url || typeof url !== 'string') return '';
    const raw = url.trim();
    if (!raw) return '';
    try {
      const abs = raw.startsWith('http://') || raw.startsWith('https://')
        ? new URL(raw)
        : new URL(raw, window.location.origin);
      abs.pathname = abs.pathname.replace(/\/+$/, '');
      return abs.origin + abs.pathname;
    } catch (_) {
      return '';
    }
  }

  function defaultApiBase() {
    const list = defaultApiBases();
    return list.length > 0 ? list[0] : '';
  }

  function defaultApiBases() {
    const result = [];
    const rawList = [API_PREFIX_DEFAULT, ...API_PREFIX_FALLBACKS];
    for (const raw of rawList) {
      const v = sanitizeApiBase(raw);
      if (!v) continue;
      if (result.includes(v)) continue;
      result.push(v);
    }
    return result;
  }

  function readApiBaseFromUrl() {
    const params = new URLSearchParams(window.location.search);
    const api = params.get('api');
    if (!api) return '';
    return sanitizeApiBase(api);
  }

  function loadApiBase() {
    const fromUrl = readApiBaseFromUrl();
    if (fromUrl) {
      localStorage.setItem(API_BASE_KEY, fromUrl);
      state.online.apiBase = fromUrl;
      setHint(t('msgApiBound'), 'good', 2.2);
      return;
    }

    const stored = sanitizeApiBase(localStorage.getItem(API_BASE_KEY) || '');
    if (stored) {
      state.online.apiBase = stored;
      return;
    }

    state.online.apiBase = defaultApiBase();
  }

  function saveApiBase(url) {
    const v = sanitizeApiBase(url);
    if (!v) {
      setHint(t('msgApiInvalid'), 'bad', 2.2);
      return false;
    }
    localStorage.setItem(API_BASE_KEY, v);
    state.online.apiBase = v;
    setHint(t('msgApiBound'), 'good', 2.2);
    return true;
  }

  function ensureAnonId() {
    const stored = localStorage.getItem(ANON_ID_KEY) || '';
    if (validAnonId(stored)) return stored;
    const newId = `nt_${randomHex(16)}`;
    localStorage.setItem(ANON_ID_KEY, newId);
    return newId;
  }

  function ensureNickname(anonId) {
    const raw = localStorage.getItem(NICKNAME_KEY) || '';
    const stored = normalizeNickname(raw);
    if (stored) {
      if (stored !== raw) localStorage.setItem(NICKNAME_KEY, stored);
      return { nickname: stored, autoNamed: false };
    }
    const nick = normalizeNickname(`${t('nicknamePrefix')}-${anonId.slice(-4)}`);
    localStorage.setItem(NICKNAME_KEY, nick);
    return { nickname: nick, autoNamed: true };
  }

  function loadPlayerIdentity() {
    const anonId = ensureAnonId();
    const nickInfo = ensureNickname(anonId);
    state.player.anonId = anonId;
    state.player.nickname = nickInfo.nickname;
    state.player.autoNamed = nickInfo.autoNamed;
  }

  function updatePlayerIdentityUI() {
    if (labelPlayerText) labelPlayerText.textContent = t('labelPlayer');
    if (playerNameText) {
      playerNameText.textContent = state.player.nickname || shortAnon(state.player.anonId);
      playerNameText.title = state.player.nickname || shortAnon(state.player.anonId);
    }
    if (renameBtn) renameBtn.textContent = t('btnRename');
  }

  function renamePlayerNickname() {
    const raw = window.prompt(t('promptRename'), state.player.nickname || '');
    if (raw == null) return;
    const next = normalizeNickname(raw);
    if (!next) {
      setHint(t('msgNameInvalid'), 'bad', 2.4);
      return;
    }
    state.player.nickname = next;
    state.player.autoNamed = false;
    localStorage.setItem(NICKNAME_KEY, next);
    updatePlayerIdentityUI();
    setHint(t('msgNameChanged', { name: next }), 'good', 2.8);
  }

  async function fetchWithTimeout(url, init = {}, timeoutMs = START_TIMEOUT_MS) {
    const ac = new AbortController();
    const tId = setTimeout(() => ac.abort(), timeoutMs);
    try {
      return await fetch(url, { ...init, signal: ac.signal });
    } finally {
      clearTimeout(tId);
    }
  }

  async function apiCall(path, init = {}, timeoutMs = START_TIMEOUT_MS) {
    if (!state.online.enabled) return { ok: false, error: 'disabled' };
    const preferred = sanitizeApiBase(state.online.apiBase || API_PREFIX_DEFAULT);
    const defaults = defaultApiBases();
    const baseList = [];
    if (preferred) baseList.push(preferred);
    for (const base of defaults) {
      if (!base || base === preferred) continue;
      baseList.push(base);
    }
    if (baseList.length === 0) return { ok: false, error: 'api_missing' };

    let lastErr = { ok: false, error: 'network' };
    for (const base of baseList) {
      const url = `${base}${path.startsWith('/') ? path : `/${path}`}`;
      try {
        const resp = await fetchWithTimeout(url, init, timeoutMs);
        const raw = await resp.text();
        let data = null;
        try {
          data = raw ? JSON.parse(raw) : null;
        } catch (_) {
          data = null;
        }
        if (resp.ok && data && data.ok === true) {
          if (base !== state.online.apiBase) {
            state.online.apiBase = base;
            localStorage.setItem(API_BASE_KEY, base);
          }
          return { ok: true, data };
        }
        lastErr = { ok: false, status: resp.status, data };
      } catch (_) {
        lastErr = { ok: false, error: 'network' };
      }
    }
    return lastErr;
  }

  function setLeaderboardMeta(text) {
    state.leaderboard.metaText = text;
    if (leaderMetaText) leaderMetaText.textContent = text;
  }

  function setLeaderboardScope(scope) {
    state.leaderboard.scope = scope === 'daily' ? 'daily' : 'all';
    if (leaderScopeAllBtn) leaderScopeAllBtn.classList.toggle('active', state.leaderboard.scope === 'all');
    if (leaderScopeDailyBtn) leaderScopeDailyBtn.classList.toggle('active', state.leaderboard.scope === 'daily');
  }

  function renderLeaderboard() {
    if (!leaderList) return;
    setLeaderboardScope(state.leaderboard.scope);

    leaderList.innerHTML = '';
    const items = state.leaderboard.items || [];
    if (items.length === 0) {
      if (!state.leaderboard.loading && !state.leaderboard.metaText) {
        setLeaderboardMeta(t('leaderEmpty'));
      }
      return;
    }

    for (const item of items) {
      const li = document.createElement('li');
      const name = document.createElement('span');
      const time = document.createElement('strong');
      const extra = document.createElement('em');

      name.textContent = item.nickname || shortAnon(item.anon_id);
      name.title = item.nickname || shortAnon(item.anon_id);
      time.textContent = t('leaderTime', { time: fmtMsToSec(item.time_ms) });
      extra.textContent = shortAnon(item.anon_id);

      li.appendChild(name);
      li.appendChild(time);
      li.appendChild(extra);
      leaderList.appendChild(li);
    }
  }

  async function refreshLeaderboard() {
    if (state.leaderboard.loading) return;
    state.leaderboard.loading = true;

    if (!navigator.onLine) {
      setLeaderboardMeta(t('leaderOffline'));
      state.leaderboard.loading = false;
      renderLeaderboard();
      return;
    }

    const base = sanitizeApiBase(state.online.apiBase || '');
    if (!base) {
      setLeaderboardMeta(t('leaderApiMissing'));
      state.leaderboard.loading = false;
      renderLeaderboard();
      return;
    }

    setLeaderboardMeta(t('leaderLoading'));
    renderLeaderboard();
    const scope = state.leaderboard.scope;
    const res = await apiCall(`/leaderboard?scope=${scope}&limit=20`, {
      method: 'GET'
    }, 7000);

    state.leaderboard.loading = false;
    if (!res.ok || !res.data) {
      setLeaderboardMeta(t('leaderApiError'));
      renderLeaderboard();
      return;
    }

    state.leaderboard.items = Array.isArray(res.data.items) ? res.data.items : [];
    if (state.leaderboard.items.length === 0) {
      setLeaderboardMeta(t('leaderEmpty'));
      renderLeaderboard();
      return;
    }

    setLeaderboardMeta(
      scope === 'daily'
        ? t('leaderMetaDaily', { count: state.leaderboard.items.length })
        : t('leaderMetaAll', { count: state.leaderboard.items.length })
    );
    renderLeaderboard();
  }

  function toggleLeaderboardPanel(forceOpen = null) {
    if (!leaderboardPanel) return;
    const shouldOpen = forceOpen == null
      ? leaderboardPanel.classList.contains('hidden')
      : forceOpen;
    leaderboardPanel.classList.toggle('hidden', !shouldOpen);
    if (shouldOpen) {
      refreshLeaderboard();
    }
  }

  function describeApiError(res) {
    if (!res) return 'unknown';
    const dataErr = res.data && typeof res.data.error === 'string' ? res.data.error : '';
    if (dataErr) return dataErr;
    if (typeof res.error === 'string' && res.error) return res.error;
    if (typeof res.status === 'number' && Number.isFinite(res.status)) return `http_${res.status}`;
    return 'unknown';
  }

  async function beginOnlineRun(seed) {
    state.online.runId = '';
    state.online.runToken = '';
    state.online.startIssuedAt = 0;
    state.online.lastStartTryAt = Date.now();

    if (!navigator.onLine || state.online.startInflight) return false;
    const base = sanitizeApiBase(state.online.apiBase || '');
    if (!base) return false;

    state.online.startInflight = true;
    const res = await apiCall('/run/start', {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({
        anon_id: state.player.anonId,
        nickname: state.player.nickname,
        client_seed: seed
      })
    }, 6000);
    state.online.startInflight = false;

    if (!res.ok || !res.data) return false;
    state.online.runId = res.data.run_id || '';
    state.online.runToken = res.data.run_token || '';
    state.online.startIssuedAt = Date.now();
    return Boolean(state.online.runId && state.online.runToken);
  }

  function maybeEnsureOnlineRunSession() {
    if (!state.running || state.finished) return;
    if (state.online.runId && state.online.runToken) return;
    if (!navigator.onLine || state.online.startInflight) return;
    const now = Date.now();
    if (now - state.online.lastStartTryAt < ONLINE_START_RETRY_MS) return;
    beginOnlineRun(state.runSeed || (Date.now() & 0xffffffff));
  }

  async function submitOnlineScore() {
    if (state.online.submitInflight) return;
    const base = sanitizeApiBase(state.online.apiBase || '');
    if (!base) {
      setHint(t('msgRankUploadFailDetail', { reason: 'api_missing' }), 'bad', 3.2);
      return;
    }
    if (!navigator.onLine) {
      setHint(t('msgRankUploadFail'), 'bad', 2.6);
      return;
    }
    if (!state.online.runId || !state.online.runToken) {
      setHint(t('msgRankUploadFailDetail', { reason: 'no_run_session' }), 'bad', 3.2);
      return;
    }

    state.online.submitInflight = true;
    const payload = {
      anon_id: state.player.anonId,
      nickname: state.player.nickname,
      run_id: state.online.runId,
      run_token: state.online.runToken,
      time_ms: Math.round(state.elapsed * 1000),
      courage_left: Math.round(state.courage)
    };
    let res = null;
    for (let attempt = 0; attempt < 3; attempt += 1) {
      res = await apiCall('/run/finish', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify(payload)
      }, 7000);
      if (res.ok && res.data) break;
      if (attempt < 2) await wait(420 * (attempt + 1));
    }
    state.online.submitInflight = false;

    if (!res.ok || !res.data) {
      setHint(t('msgRankUploadFailDetail', { reason: describeApiError(res) }), 'bad', 3.2);
      return;
    }

    state.online.runId = '';
    state.online.runToken = '';
    const rankAll = Number(res.data.rank_all || 0);
    const rankDaily = Number(res.data.rank_daily || 0);
    if (rankAll > 0 && rankDaily > 0) {
      setHint(t('msgRankAccepted', { all: rankAll, daily: rankDaily }), 'good', 4.2);
    }

    refreshLeaderboard();
    setTimeout(() => {
      refreshLeaderboard();
    }, LEADERBOARD_POST_FINISH_SYNC_MS);
  }

  function applyLanguageUI() {
    document.documentElement.lang = state.ui.lang === 'zh' ? 'zh-CN' : 'en';
    document.title = t('pageTitle');

    if (appTitleText) appTitleText.textContent = t('appTitle');
    if (appSubtitleText) appSubtitleText.textContent = t('appSubtitle');
    if (labelPlayerText) labelPlayerText.textContent = t('labelPlayer');
    if (labelCurrentText) labelCurrentText.textContent = t('labelCurrent');
    if (labelBestText) labelBestText.textContent = t('labelBest');
    if (labelCourageText) labelCourageText.textContent = t('labelCourage');
    if (labelProgressText) labelProgressText.textContent = t('labelProgress');
    if (labelSpeedText) labelSpeedText.textContent = t('labelSpeed');
    if (startBtn) startBtn.textContent = t('btnStart');
    if (restartBtn) restartBtn.textContent = t('btnRestart');
    if (endBtn) endBtn.textContent = t('btnEnd');
    if (helpBtn) helpBtn.textContent = t('btnHelp');
    if (helpCloseBtn) helpCloseBtn.textContent = t('btnHelpClose');
    if (langToggleBtn) langToggleBtn.textContent = t('btnLangSwitch');
    if (renameBtn) renameBtn.textContent = t('btnRename');
    if (leaderboardBtn) leaderboardBtn.textContent = t('btnLeaderboard');
    if (leaderTitleText) leaderTitleText.textContent = t('leaderTitle');
    if (leaderCloseBtn) leaderCloseBtn.textContent = t('btnHelpClose');
    if (leaderScopeAllBtn) leaderScopeAllBtn.textContent = t('leaderScopeAll');
    if (leaderScopeDailyBtn) leaderScopeDailyBtn.textContent = t('leaderScopeDaily');
    if (leaderRefreshBtn) leaderRefreshBtn.textContent = t('leaderRefresh');
    if (btnLeft) btnLeft.textContent = t('controlLeft');
    if (btnRight) btnRight.textContent = t('controlRight');
    if (btnBoostText) btnBoostText.textContent = t('controlBoost');
    if (btnCoverText) btnCoverText.textContent = t('controlCover');
    if (btnSootheText) btnSootheText.textContent = t('controlSoothe');
    if (helpTitleText) helpTitleText.textContent = t('helpTitle');
    if (helpLine1) helpLine1.textContent = t('helpLine1');
    if (helpLine2) helpLine2.textContent = t('helpLine2');
    if (helpLine3) helpLine3.textContent = t('helpLine3');
    if (helpLine4) helpLine4.textContent = t('helpLine4');

    if (btnMusicToggle) btnMusicToggle.setAttribute('aria-label', t('ariaMusic'));
    if (musicVolume) musicVolume.setAttribute('aria-label', t('ariaVolume'));
    if (helpBtn) helpBtn.setAttribute('aria-label', t('ariaHelp'));
    if (subtitleToggleBtn) subtitleToggleBtn.setAttribute('aria-label', t('ariaSubtitle'));
    if (langToggleBtn) langToggleBtn.setAttribute('aria-label', t('ariaLang'));
    if (renameBtn) renameBtn.setAttribute('aria-label', t('ariaRename'));
    if (leaderboardBtn) leaderboardBtn.setAttribute('aria-label', t('ariaLeaderboard'));
    if (helpCloseBtn) helpCloseBtn.setAttribute('aria-label', t('ariaCloseHelp'));
    if (leaderCloseBtn) leaderCloseBtn.setAttribute('aria-label', t('ariaLeaderboardClose'));
    if (btnLeft) btnLeft.setAttribute('aria-label', t('ariaLeft'));
    if (btnRight) btnRight.setAttribute('aria-label', t('ariaRight'));
    if (btnBoost) btnBoost.setAttribute('aria-label', t('ariaBoost'));
    if (btnCover) btnCover.setAttribute('aria-label', t('ariaCover'));
    if (btnSoothe) btnSoothe.setAttribute('aria-label', t('ariaSoothe'));
    updatePlayerIdentityUI();
    renderLeaderboard();
  }

  function setLanguage(lang, persist = true) {
    if (lang !== 'zh' && lang !== 'en') return;
    state.ui.lang = lang;
    if (persist) saveLangPref();
    applyLanguageUI();
    applyTickerSetting();
    updateMusicUI();
    if (state.hint.ttl >= 999 || !state.hint.text) {
      setHint(t('hintDefault'), '', 999);
    } else {
      setTicker(state.hint.text, state.hint.className);
    }
    updateHUD();
    render();
  }

  function toggleLanguage() {
    const next = state.ui.lang === 'zh' ? 'en' : 'zh';
    setLanguage(next, true);
  }

  function cooldownLabel(sec) {
    if (sec <= 0) return t('ready');
    return `${sec.toFixed(1)}s`;
  }

  function rng(seed) {
    let n = seed >>> 0;
    return () => {
      n = (n * 1664525 + 1013904223) >>> 0;
      return n / 4294967296;
    };
  }

  function loadBest() {
    const raw = localStorage.getItem(BEST_KEY);
    if (!raw) return NaN;
    const v = Number(raw);
    return Number.isFinite(v) ? v : NaN;
  }

  function toggleHelpPanel(forceOpen = null) {
    if (!helpPanel) return;
    const shouldOpen = forceOpen == null
      ? helpPanel.classList.contains('hidden')
      : forceOpen;
    helpPanel.classList.toggle('hidden', !shouldOpen);
    if (!helpPanel.classList.contains('hidden')) {
      localStorage.setItem(HELP_SEEN_KEY, '1');
    }
  }

  function loadTickerPref() {
    const raw = localStorage.getItem(TICKER_PREF_KEY);
    if (raw === '0' || raw === '1') {
      state.ui.tickerEnabled = raw === '1';
    }
  }

  function saveTickerPref() {
    localStorage.setItem(TICKER_PREF_KEY, state.ui.tickerEnabled ? '1' : '0');
  }

  function refreshTickerLayout() {
    if (!statusTicker) {
      state.ui.tickerHeight = 0;
      return;
    }
    if (state.ui.tickerEnabled && !statusTicker.classList.contains('hidden')) {
      state.ui.tickerHeight = Math.max(0, statusTicker.offsetHeight || 0);
      return;
    }
    state.ui.tickerHeight = 0;
  }

  function applyTickerSetting() {
    if (!statusTicker) return;
    statusTicker.classList.toggle('hidden', !state.ui.tickerEnabled);
    if (subtitleToggleBtn) {
      subtitleToggleBtn.textContent = state.ui.tickerEnabled ? t('btnSubtitleOn') : t('btnSubtitleOff');
    }
    refreshTickerLayout();
  }

  function toggleTickerEnabled() {
    state.ui.tickerEnabled = !state.ui.tickerEnabled;
    applyTickerSetting();
    saveTickerPref();
    if (state.ui.tickerEnabled) {
      setTicker(state.hint.text || t('tickerDefault'));
    }
  }

  function trySaveBest(sec) {
    const best = loadBest();
    if (!Number.isFinite(best) || sec < best) {
      localStorage.setItem(BEST_KEY, String(sec));
      return true;
    }
    return false;
  }

  function setHint(text, className = '', ttl = 2.6) {
    state.hint.text = text;
    state.hint.className = className;
    state.hint.ttl = ttl;
    setTicker(text, className);
  }

  function setTicker(text, className = '') {
    if (!statusTicker || !text) return;
    statusTicker.textContent = text;
    if (!state.ui.tickerEnabled) {
      refreshTickerLayout();
      return;
    }
    statusTicker.className = `status-ticker ${className}`.trim();
    statusTicker.classList.remove('flash');
    void statusTicker.offsetWidth;
    statusTicker.classList.add('flash');
    refreshTickerLayout();
  }

  function updateNarration(dt) {
    if (!state.running || state.finished) return;
    state.narrationCooldown -= dt;
    if (state.narrationCooldown > 0) return;

    state.narrationCooldown = 2.2 + Math.random() * 2;
    let line = '';
    let lineClass = '';

    if (state.input.boost) {
      line = t('narrationBoost');
      lineClass = 'good';
    } else if (state.skills.coverCD > 0 && state.skills.sootheCD > 0) {
      line = t('narrationCooldown');
      lineClass = 'bad';
    } else {
      const nextEvt = state.events.find((evt) => !evt.resolved && evt.pos >= state.distance);
      if (nextEvt) {
        const d = nextEvt.pos - state.distance;
        if (d < 20) {
          line = nextEvt.type === 'grave' ? t('narrationGraveSoon') : t('narrationCatSoon');
          lineClass = 'bad';
        } else if (d < 45) {
          line = t('narrationWind');
        }
      }
    }

    if (!line) {
      const pool = [
        t('narrationPool1'),
        t('narrationPool2'),
        t('narrationPool3')
      ];
      line = pool[Math.floor(Math.random() * pool.length)];
    }

    setTicker(line, lineClass);
  }

  function triggerShake(power = 1, duration = 0.3) {
    state.fx.shakePower = Math.max(state.fx.shakePower, power);
    state.fx.shakeTime = Math.max(state.fx.shakeTime, duration);
  }

  function triggerImpactEffect(type, power, sideX) {
    const duration = type === 'grave' ? 0.58 : 0.5;
    state.fx.impacts.push({
      type,
      power: clamp(power, 0.35, 2.1),
      sideX: clamp(sideX, -1, 1),
      t: 0,
      duration,
      seed: Math.random() * 1000
    });
    if (state.fx.impacts.length > 10) state.fx.impacts.shift();
  }

  function saveMusicPref() {
    localStorage.setItem(MUSIC_PREF_KEY, JSON.stringify(state.audio));
  }

  function loadMusicPref() {
    const raw = localStorage.getItem(MUSIC_PREF_KEY);
    if (!raw) return;
    try {
      const parsed = JSON.parse(raw);
      if (typeof parsed.enabled === 'boolean') state.audio.enabled = parsed.enabled;
      if (typeof parsed.volume === 'number') state.audio.volume = clamp(parsed.volume, 0, 1);
    } catch (_) {
      // Ignore invalid local preference
    }
  }

  function updateMusicUI() {
    btnMusicToggle.textContent = state.audio.enabled ? t('btnMusicOn') : t('btnMusicOff');
    musicVolume.value = String(Math.round(state.audio.volume * 100));
  }

  function applyAudioSettings() {
    bgmAudio.volume = state.audio.volume;
    bgmAudio.muted = !state.audio.enabled;
    if (music.gain) music.gain.gain.value = 0.1 * state.audio.volume;
    updateMusicUI();
    saveMusicPref();
  }

  function midiToFreq(midi) {
    return 440 * (2 ** ((midi - 69) / 12));
  }

  function ensureMusic() {
    if (music.ctx) return;
    const Ctx = window.AudioContext || window.webkitAudioContext;
    if (!Ctx) return;
    music.ctx = new Ctx();
    music.gain = music.ctx.createGain();
    music.gain.gain.value = 0.06;
    music.gain.connect(music.ctx.destination);
  }

  function resumeMusicContext() {
    if (!music.ctx) return;
    if (music.ctx.state === 'suspended') {
      music.ctx.resume().catch(() => {});
    }
  }

  function unlockAudioFromGesture() {
    if (music.unlocked || music.unlockInFlight) return;
    music.unlockInFlight = true;

    ensureMusic();
    resumeMusicContext();

    const prevMuted = bgmAudio.muted;
    const prevVolume = bgmAudio.volume;
    bgmAudio.muted = true;
    bgmAudio.volume = 0;

    const completeUnlock = () => {
      try {
        bgmAudio.pause();
        bgmAudio.currentTime = 0;
      } catch (_) {
        // Ignore no-op failures from paused media.
      }
      bgmAudio.muted = prevMuted;
      bgmAudio.volume = prevVolume;
      music.unlocked = true;
      music.unlockInFlight = false;
      applyAudioSettings();
    };

    const tryUnlock = bgmAudio.play();
    if (tryUnlock && typeof tryUnlock.then === 'function') {
      tryUnlock.then(completeUnlock).catch(() => {
        bgmAudio.muted = prevMuted;
        bgmAudio.volume = prevVolume;
        music.unlockInFlight = false;
      });
      return;
    }
    completeUnlock();
  }

  function playTone(freq, duration, type, gain, when) {
    if (!music.ctx || !music.gain) return;
    const osc = music.ctx.createOscillator();
    const amp = music.ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, when);
    amp.gain.setValueAtTime(0.0001, when);
    amp.gain.exponentialRampToValueAtTime(gain, when + 0.02);
    amp.gain.exponentialRampToValueAtTime(0.0001, when + duration);
    osc.connect(amp);
    amp.connect(music.gain);
    osc.start(when);
    osc.stop(when + duration + 0.03);
  }

  function musicStep() {
    if (!music.ctx) return;
    const now = music.ctx.currentTime + 0.03;
    const motif = [50, 53, 57, 58, 57, 53, 50, 49];
    const m = motif[music.step % motif.length];

    playTone(midiToFreq(m), 0.28, 'triangle', 0.026, now);
    playTone(midiToFreq(m - 12), 0.24, 'sine', 0.022, now);

    if (music.step % 2 === 0) {
      playTone(120 - (music.step % 8) * 3, 0.16, 'sine', 0.032, now);
    }
    if (music.step % 4 === 2) {
      playTone(6200, 0.06, 'square', 0.01, now + 0.02);
    }
    music.step += 1;
  }

  function playVictoryFanfare() {
    if (!state.audio.enabled) return;
    ensureMusic();
    if (!music.ctx || !music.gain) return;
    resumeMusicContext();

    const now = music.ctx.currentTime + 0.04;
    const melody = [72, 76, 79, 84, 88, 91];
    for (let i = 0; i < melody.length; i += 1) {
      const t0 = now + i * 0.11;
      const len = i < 3 ? 0.16 : 0.23;
      playTone(midiToFreq(melody[i]), len, 'triangle', 0.05, t0);
      playTone(midiToFreq(melody[i] - 12), len * 0.8, 'sine', 0.034, t0 + 0.01);
    }

    const hitAt = now + 0.72;
    playTone(midiToFreq(67), 0.42, 'sawtooth', 0.055, hitAt);
    playTone(midiToFreq(74), 0.42, 'triangle', 0.05, hitAt);
    playTone(midiToFreq(79), 0.52, 'sine', 0.04, hitAt + 0.02);
  }

  function startSynthFallback() {
    ensureMusic();
    if (!music.ctx) return;
    resumeMusicContext();
    if (!music.timer) music.timer = setInterval(musicStep, 320);
  }

  function stopSynthFallback() {
    if (music.timer) {
      clearInterval(music.timer);
      music.timer = null;
    }
  }

  function switchToSynthFallback() {
    music.usingTrack = false;
    startSynthFallback();
  }

  function recoverTrackPlayback() {
    if (!state.audio.enabled) return;
    const tryTrack = bgmAudio.play();
    if (tryTrack && typeof tryTrack.then === 'function') {
      tryTrack.then(() => {
        music.usingTrack = true;
        stopSynthFallback();
      }).catch(() => {
        switchToSynthFallback();
      });
      return;
    }

    music.usingTrack = !bgmAudio.paused;
    if (music.usingTrack) {
      stopSynthFallback();
      return;
    }
    switchToSynthFallback();
  }

  function audioWatchdog() {
    if (!state.audio.enabled) return;
    resumeMusicContext();

    if (music.usingTrack) {
      const duration = Number(bgmAudio.duration);
      if (Number.isFinite(duration) && duration > 1 && duration - bgmAudio.currentTime < 0.12) {
        try {
          bgmAudio.currentTime = 0;
        } catch (_) {
          // Safari can throw if seek is temporarily unavailable.
        }
      }
      if (bgmAudio.paused && !document.hidden) {
        recoverTrackPlayback();
      }
      return;
    }

    if (!document.hidden) {
      startSynthFallback();
    }
  }

  function bindAudioResilience() {
    bgmAudio.addEventListener('ended', () => {
      if (!state.audio.enabled) return;
      try {
        bgmAudio.currentTime = 0;
      } catch (_) {
        // Ignore seek failures during media state transitions.
      }
      recoverTrackPlayback();
    });

    const fallbackEvents = ['stalled', 'emptied', 'error', 'abort'];
    for (const ev of fallbackEvents) {
      bgmAudio.addEventListener(ev, () => {
        if (!state.audio.enabled) return;
        switchToSynthFallback();
      });
    }

    document.addEventListener('visibilitychange', () => {
      if (document.hidden || !state.audio.enabled) return;
      audioWatchdog();
    });
  }

  function startMusic() {
    applyAudioSettings();
    if (!state.audio.enabled) return;
    state.audio.watchdog = 0;
    ensureMusic();
    resumeMusicContext();
    stopSynthFallback();
    bgmAudio.loop = true;
    bgmAudio.preload = 'auto';

    // Primary path: play local BGM track.
    recoverTrackPlayback();
  }

  function stopMusic() {
    if (!bgmAudio.paused) bgmAudio.pause();
    state.audio.watchdog = 0;
    music.usingTrack = false;
    stopSynthFallback();
  }

  function toggleMusicEnabled() {
    state.audio.enabled = !state.audio.enabled;
    applyAudioSettings();
    if (state.audio.enabled) startMusic();
    else stopMusic();
  }

  function setMusicVolume(rawValue) {
    state.audio.volume = clamp(rawValue / 100, 0, 1);
    applyAudioSettings();
  }

  function createEvent(random, pos, forceType = '') {
    const type = forceType || (random() < 0.55 ? 'grave' : 'cat');
    const side = random() < 0.5 ? -1 : 1;
    const evt = {
      id: 0,
      type,
      pos,
      x: 0,
      revealDistance: 50,
      baseDamage: 24,
      radius: 1,
      sizeScale: 1,
      revealed: false,
      revealAt: -1,
      triggered: false,
      resolved: false
    };

    if (type === 'grave') {
      evt.sizeScale = 0.65 + random() * 1.1; // small to large graves
      evt.x = side * (0.68 + random() * 0.24);
      evt.revealDistance = 13.5 + random() * 8.5;
      evt.baseDamage = (24 + 10 * evt.sizeScale);
      evt.radius = 0.78 + evt.sizeScale * 0.46;
    } else {
      evt.sizeScale = 0.58 + random() * 0.92; // small to large cats
      evt.x = side * (0.44 + random() * 0.42);
      evt.revealDistance = 14.5 + random() * 9.5; // sudden but readable
      evt.baseDamage = 18 + evt.sizeScale * 8.2;
      evt.radius = 0.92 + evt.sizeScale * 0.42;
    }
    return evt;
  }

  function createEvents(seed) {
    const random = rng(seed);
    const events = [];
    let pos = 80;
    while (pos < GAME.totalDistance - 120) {
      pos += 30 + random() * 36;
      if (pos >= GAME.totalDistance - 60) break;
      events.push(createEvent(random, pos));
    }

    for (let i = 0; i < events.length; i += 1) events[i].id = i + 1;
    return events;
  }

  function resetRun(seed) {
    state.runSeed = seed;
    state.running = true;
    state.finished = false;
    state.success = false;
    state.endedByUser = false;
    state.elapsed = 0;
    state.finishAnim = 0;
    state.victoryGlowTime = 0;
    state.victoryFillTime = 0;
    state.victoryFillFrom = 100;
    state.victoryFillActive = false;
    state.distance = 0;
    state.courage = 100;
    state.collapseTimer = 0;

    state.playerX = 0;
    state.moveSpeed = GAME.baseSpeed;

    state.input.left = false;
    state.input.right = false;
    state.input.boost = false;

    state.skills.coverCD = 0;
    state.skills.coverActive = 0;
    state.skills.sootheCD = 0;
    state.skills.sootheActive = 0;

    state.events = createEvents(seed);
    state.randomFn = rng(seed ^ 0x9e3779b9);
    state.spawnCursor = (state.events.length > 0 ? state.events[state.events.length - 1].pos : 70) + 44;

    state.fx.shakeTime = 0;
    state.fx.shakePower = 0;
    state.fx.impacts = [];
    state.narrationCooldown = 1.3;
    state.online.runId = '';
    state.online.runToken = '';
    state.online.lastStartTryAt = 0;

    startMusic();
    setHint(t('msgSprintStart'), '', 4.2);
    beginOnlineRun(seed);
  }

  function endRunManually() {
    if (!state.running || state.finished) {
      setHint(t('msgNotRunning'), '', 1.2);
      return;
    }
    state.running = false;
    state.finished = true;
    state.success = false;
    state.endedByUser = true;
    state.victoryFillActive = false;
    state.online.runId = '';
    state.online.runToken = '';
    stopMusic();
    setHint(t('msgRunEnded', { time: fmtTime(state.elapsed) }), 'bad', 999);
  }

  function updateVictoryFill(dt) {
    if (!state.victoryFillActive) return;
    state.victoryFillTime += dt;
    const p = clamp(state.victoryFillTime / state.victoryFillDuration, 0, 1);
    const eased = 1 - ((1 - p) ** 3);
    state.courage = lerp(state.victoryFillFrom, 100, eased);
    if (p >= 1) {
      state.courage = 100;
      state.victoryFillActive = false;
    }
  }

  function useCover() {
    if (!state.running || state.finished) return;
    if (state.skills.coverCD > 0 || state.skills.coverActive > 0) {
      setHint(t('msgCoverCd'), 'bad', 1.2);
      return;
    }

    state.skills.coverActive = GAME.coverDuration;
    state.skills.coverCD = GAME.coverCD;
    setHint(t('msgCoverOn'), 'good', 1.7);
  }

  function useSoothe() {
    if (!state.running || state.finished) return;
    if (state.skills.sootheCD > 0 || state.skills.sootheActive > 0) {
      setHint(t('msgSootheCd'), 'bad', 1.2);
      return;
    }

    state.skills.sootheActive = GAME.sootheDuration;
    state.skills.sootheCD = GAME.sootheCD;
    setHint(t('msgSootheOn'), 'good', 1.7);
  }

  function processEvents() {
    for (const evt of state.events) {
      if (evt.resolved) continue;
      const ahead = evt.pos - state.distance;

      if (!evt.revealed && ahead <= evt.revealDistance) {
        evt.revealed = true;
        evt.revealAt = state.elapsed;
        if (ahead > 0) {
          if (evt.type === 'grave') setHint(t('msgGraveAppear'), 'bad', 1.2);
          if (evt.type === 'cat') setHint(t('msgCatAppear'), 'bad', 1.2);
        }
      }

      if (!evt.triggered && ahead <= 0) {
        evt.triggered = true;
        evt.resolved = true;

        const lateralDist = Math.abs(state.playerX - evt.x);
        const proximity = clamp(1 - lateralDist / evt.radius, 0, 1);

        if (proximity <= 0.03) {
          state.courage = clamp(state.courage + 1.4, 0, 100);
          setHint(t('msgDodge'), 'good', 1.1);
          continue;
        }

        let damage = evt.baseDamage * proximity;
        let guarded = false;

        if (evt.type === 'grave' && state.skills.coverActive > 0) {
          damage *= 0.22;
          guarded = true;
        }

        if (evt.type === 'cat' && state.skills.sootheActive > 0) {
          damage *= 0.28;
          guarded = true;
        }

        state.courage = clamp(state.courage - damage, 0, 100);

        if (guarded) {
          setHint(evt.type === 'grave' ? t('msgCoverOk') : t('msgSootheOk'), 'good', 1.4);
        } else {
          setHint(evt.type === 'grave' ? t('msgGraveHit') : t('msgCatHit'), 'bad', 1.4);
          const power = clamp(damage / 18, 0.45, 1.9);
          triggerShake(power, 0.24 + damage * 0.012);
          triggerImpactEffect(evt.type, power, evt.x);
        }
      }
    }
  }

  function maybeSpawnEvents() {
    if (!state.randomFn) return;
    if (state.spawnCursor >= GAME.totalDistance - 32) return;

    const cooldownPressure = (state.skills.coverCD > 0 ? 1 : 0) + (state.skills.sootheCD > 0 ? 1 : 0);
    const minSpacing = cooldownPressure === 2 ? 18 : cooldownPressure === 1 ? 23 : 30;
    const maxSpacing = cooldownPressure === 2 ? 34 : cooldownPressure === 1 ? 44 : 52;
    const spawnHorizon = state.distance + GAME.viewRange + GAME.spawnAheadMargin;

    while (state.spawnCursor < spawnHorizon && state.spawnCursor < GAME.totalDistance - 32) {
      const forcedType = cooldownPressure === 2
        ? (state.randomFn() < 0.5 ? 'grave' : 'cat')
        : '';
      const evt = createEvent(state.randomFn, state.spawnCursor, forcedType);
      evt.id = state.events.length + 1;
      state.events.push(evt);
      state.spawnCursor += minSpacing + state.randomFn() * (maxSpacing - minSpacing);
    }
  }

  function updateSkills(dt) {
    state.skills.coverCD = Math.max(0, state.skills.coverCD - dt);
    state.skills.coverActive = Math.max(0, state.skills.coverActive - dt);
    state.skills.sootheCD = Math.max(0, state.skills.sootheCD - dt);
    state.skills.sootheActive = Math.max(0, state.skills.sootheActive - dt);
  }

  function updateMovement(dt) {
    const horizontal = (state.input.right ? 1 : 0) - (state.input.left ? 1 : 0);
    state.playerX = clamp(state.playerX + horizontal * GAME.lateralSpeed * dt, -1, 1);

    let speed = GAME.baseSpeed + (state.input.boost ? GAME.boostBonus : 0);
    if (state.skills.coverActive > 0) speed *= 0.96;
    if (state.skills.sootheActive > 0) speed *= 0.9;

    state.moveSpeed = speed;
    state.distance = clamp(state.distance + speed * dt, 0, GAME.totalDistance);

    let drain = GAME.passiveDrain;
    if (state.input.boost) drain += GAME.boostDrain;
    if (state.skills.coverActive > 0) drain += 0.06;
    if (state.skills.sootheActive > 0) drain += 0.08;

    state.courage = clamp(state.courage - drain * dt, 0, 100);
  }

  function maybeFinishRun(dt) {
    if (state.distance >= GAME.totalDistance) {
      state.running = false;
      state.finished = true;
      state.success = true;
      state.endedByUser = false;
      state.victoryGlowTime = 0;
      state.victoryFillDuration = 1.45;
      state.victoryFillFrom = Math.min(state.courage, 72);
      state.courage = state.victoryFillFrom;
      state.victoryFillTime = 0;
      state.victoryFillActive = true;
      triggerShake(2.9, 1.0);
      playVictoryFanfare();
      const isBest = trySaveBest(state.elapsed);
      setHint(
        isBest
          ? t('msgVictoryBest', { time: fmtTime(state.elapsed) })
          : t('msgVictoryTime', { time: fmtTime(state.elapsed) }),
        'good',
        999
      );
      submitOnlineScore();
      return;
    }

    if (state.courage <= 0) {
      state.collapseTimer += dt;
      if (state.collapseTimer >= GAME.collapseThresholdSec) {
        state.running = false;
        state.finished = true;
        state.success = false;
        state.victoryFillActive = false;
        state.online.runId = '';
        state.online.runToken = '';
        setHint(t('msgFailed'), 'bad', 999);
      }
    } else {
      state.collapseTimer = 0;
    }
  }

  function updateHUD() {
    courageBar.value = state.courage;
    courageText.textContent = state.courage.toFixed(0);
    timeText.textContent = fmtTime(state.elapsed);

    const best = loadBest();
    bestText.textContent = Number.isFinite(best) ? fmtTime(best) : '--:--.-';

    const progress = clamp((state.distance / GAME.totalDistance) * 100, 0, 100);
    progressText.textContent = `${progress.toFixed(1)}%`;

    speedText.textContent = state.input.boost ? t('speedBoost') : t('speedCruise');
    boostState.textContent = state.input.boost ? t('boostActive') : t('boostHold');

    cdCover.textContent = state.skills.coverActive > 0
      ? t('activeFor', { sec: state.skills.coverActive.toFixed(1) })
      : cooldownLabel(state.skills.coverCD);

    cdSoothe.textContent = state.skills.sootheActive > 0
      ? t('activeFor', { sec: state.skills.sootheActive.toFixed(1) })
      : cooldownLabel(state.skills.sootheCD);

    btnCover.disabled = !state.running || state.skills.coverCD > 0 || state.skills.coverActive > 0;
    btnSoothe.disabled = !state.running || state.skills.sootheCD > 0 || state.skills.sootheActive > 0;
    endBtn.disabled = !state.running || state.finished;

    hintText.textContent = state.hint.text;
    hintText.className = `hint ${state.hint.className}`;
  }

  function roadModel(w, h) {
    const yBottom = h * 0.95;
    const yTop = h * 0.34;
    const speedRatio = clamp(state.moveSpeed / (GAME.baseSpeed + GAME.boostBonus), 0.55, 1.25);
    const phase = state.distance * 0.0105 + state.elapsed * (0.24 + speedRatio * 0.26);

    function centerAt(t) {
      const depth = Math.pow(t, 0.9);
      const c1 = Math.sin((t * 2.2 + phase * 0.95) * Math.PI) * w * (0.07 + depth * 0.17);
      const c2 = Math.sin(t * 8.8 + 1.42 + phase * 1.85) * w * (0.022 + depth * 0.078);
      const c3 = Math.sin(t * 15.3 + phase * 2.55) * w * (0.01 + depth * 0.03);
      return w * 0.5 + c1 + c2 + c3;
    }

    function widthAt(t) {
      return lerp(w * 0.66, w * 0.09, Math.pow(t, 0.78));
    }

    function yAt(t) {
      return lerp(yBottom, yTop, t);
    }

    function pointFromAhead(ahead, laneX = 0) {
      const t = clamp(ahead / GAME.viewRange, 0, 1);
      const y = yAt(t);
      const x = centerAt(t) + laneX * widthAt(t) * 0.35;
      return { x, y, t };
    }

    return { yBottom, yTop, centerAt, widthAt, yAt, pointFromAhead };
  }

  function drawSky(w, h) {
    const sky = ctx.createLinearGradient(0, 0, 0, h);
    sky.addColorStop(0, '#474d52');
    sky.addColorStop(0.36, '#222830');
    sky.addColorStop(1, '#0c1116');
    ctx.fillStyle = sky;
    ctx.fillRect(0, 0, w, h);

    const fog = ctx.createRadialGradient(w * 0.5, h * 0.2, 20, w * 0.5, h * 0.2, h * 0.55);
    fog.addColorStop(0, 'rgba(223, 216, 194, 0.12)');
    fog.addColorStop(1, 'rgba(15, 20, 27, 0)');
    ctx.fillStyle = fog;
    ctx.fillRect(0, 0, w, h);

    ctx.fillStyle = '#0f151b';
    ctx.beginPath();
    ctx.moveTo(0, h * 0.63);
    ctx.lineTo(w * 0.15, h * 0.53);
    ctx.lineTo(w * 0.34, h * 0.58);
    ctx.lineTo(w * 0.49, h * 0.52);
    ctx.lineTo(w * 0.66, h * 0.57);
    ctx.lineTo(w * 0.82, h * 0.5);
    ctx.lineTo(w, h * 0.64);
    ctx.lineTo(w, h);
    ctx.lineTo(0, h);
    ctx.closePath();
    ctx.fill();
  }

  function drawTower(w, h, road) {
    const roadFocus = road.centerAt(1);
    const x = clamp(lerp(w * 0.5, roadFocus, 0.45), w * 0.24, w * 0.76);
    const y = h * 0.19;
    const progress = state.distance / GAME.totalDistance;
    const glowStrength = 0.54 + 0.52 * progress;
    const beamTime = state.elapsed * 0.9;

    ctx.save();
    ctx.globalAlpha = 0.9;

    for (let i = 0; i < 5; i += 1) {
      const spread = -0.26 + i * 0.13;
      const sway = Math.sin(beamTime + i * 1.2) * 0.08;
      const angle = spread + sway;
      const beamLen = h * (0.36 + i * 0.04);
      const beamW = 12 + i * 3;
      const alphaTop = 0.20 + (0.08 * i) * glowStrength;

      ctx.save();
      ctx.translate(x, y + 12);
      ctx.rotate(angle);
      const g = ctx.createLinearGradient(0, 0, 0, -beamLen);
      g.addColorStop(0, `rgba(255, 232, 171, ${alphaTop})`);
      g.addColorStop(0.45, `rgba(255, 232, 171, ${alphaTop * 0.42})`);
      g.addColorStop(1, 'rgba(255, 232, 171, 0)');
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.moveTo(-beamW, 0);
      ctx.lineTo(beamW, 0);
      ctx.lineTo(beamW * 0.45, -beamLen);
      ctx.lineTo(-beamW * 0.45, -beamLen);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    }

    for (let i = 0; i < 4; i += 1) {
      const fy = y - 40 + i * 45 + Math.sin(beamTime * 1.2 + i * 1.7) * 11;
      const fx = x + Math.sin(beamTime * 0.7 + i * 2.3) * 18;
      const fog = ctx.createRadialGradient(fx, fy, 8, fx, fy, 90 + i * 18);
      fog.addColorStop(0, 'rgba(180, 188, 196, 0.13)');
      fog.addColorStop(1, 'rgba(160, 168, 178, 0)');
      ctx.fillStyle = fog;
      ctx.beginPath();
      ctx.ellipse(fx, fy, 95 + i * 16, 30 + i * 6, 0, 0, Math.PI * 2);
      ctx.fill();
    }

    const aura = ctx.createRadialGradient(x, y + 22, 16, x, y + 22, 170);
    aura.addColorStop(0, `rgba(255, 226, 154, ${0.8 * glowStrength})`);
    aura.addColorStop(0.6, `rgba(255, 226, 154, ${0.25 * glowStrength})`);
    aura.addColorStop(1, 'rgba(255, 226, 154, 0)');
    ctx.fillStyle = aura;
    ctx.fillRect(x - 200, y - 80, 400, 290);

    ctx.fillStyle = '#f1cf89';
    ctx.fillRect(x - 12, y + 20, 24, 64);
    ctx.fillStyle = '#dfb86a';
    ctx.fillRect(x - 46, y + 40, 92, 12);
    ctx.fillRect(x - 38, y + 28, 76, 11);
    ctx.fillRect(x - 30, y + 16, 60, 10);
    ctx.fillStyle = '#ffe6b4';
    ctx.beginPath();
    ctx.moveTo(x, y - 8);
    ctx.lineTo(x + 9, y + 14);
    ctx.lineTo(x - 9, y + 14);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  function drawRoad(w, road) {
    const left = [];
    const right = [];

    for (let i = 0; i <= 58; i += 1) {
      const t = i / 58;
      const x = road.centerAt(t);
      const width = road.widthAt(t);
      const y = road.yAt(t);
      left.push({ x: x - width / 2, y });
      right.push({ x: x + width / 2, y });
    }

    const fillGrad = ctx.createLinearGradient(0, road.yTop, 0, road.yBottom);
    fillGrad.addColorStop(0, '#1a1f25');
    fillGrad.addColorStop(0.7, '#262d34');
    fillGrad.addColorStop(1, '#2e353c');

    ctx.fillStyle = fillGrad;
    ctx.beginPath();
    ctx.moveTo(left[0].x, left[0].y);
    for (let i = 1; i < left.length; i += 1) ctx.lineTo(left[i].x, left[i].y);
    for (let i = right.length - 1; i >= 0; i -= 1) ctx.lineTo(right[i].x, right[i].y);
    ctx.closePath();
    ctx.fill();

    ctx.strokeStyle = 'rgba(230, 213, 173, 0.62)';
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.moveTo(left[0].x, left[0].y);
    for (let i = 1; i < left.length; i += 1) ctx.lineTo(left[i].x, left[i].y);
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(right[0].x, right[0].y);
    for (let i = 1; i < right.length; i += 1) ctx.lineTo(right[i].x, right[i].y);
    ctx.stroke();

    const speedRatio = clamp(state.moveSpeed / (GAME.baseSpeed + GAME.boostBonus), 0.55, 1.3);
    const flowSpeed = 0.7 + speedRatio * 1.9 + (state.input.boost ? 0.9 : 0);
    const markerSpacing = 18.5;
    const markerFlow = (state.distance * 7.6 + state.elapsed * (7.8 + flowSpeed * 3.1)) % markerSpacing;

    for (let i = 0; i < 18; i += 1) {
      const ahead = i * markerSpacing + markerSpacing - markerFlow;
      if (ahead <= 5 || ahead >= GAME.viewRange - 4) continue;
      const pNear = road.pointFromAhead(ahead, 0);
      const pFar = road.pointFromAhead(Math.min(GAME.viewRange, ahead + 10 + speedRatio * 3), 0);
      const alpha = clamp(0.78 - pNear.t * 0.64, 0.14, 0.66);
      ctx.strokeStyle = `rgba(250, 239, 191, ${alpha})`;
      ctx.lineWidth = 1.1 + (1 - pNear.t) * 2.1;
      ctx.beginPath();
      ctx.moveTo(pNear.x, pNear.y);
      ctx.lineTo(pFar.x, pFar.y);
      ctx.stroke();
    }

    const edgeFlow = (markerFlow * 1.38 + 6) % 17;
    for (let i = 0; i < 22; i += 1) {
      const ahead = i * 17 + 10 - edgeFlow;
      if (ahead <= 4 || ahead >= GAME.viewRange - 3) continue;
      const l1 = road.pointFromAhead(ahead, -0.92);
      const l2 = road.pointFromAhead(Math.min(GAME.viewRange, ahead + 5.6), -0.92);
      const r1 = road.pointFromAhead(ahead + 2.4, 0.92);
      const r2 = road.pointFromAhead(Math.min(GAME.viewRange, ahead + 7.6), 0.92);
      const alpha = clamp(0.2 + (1 - l1.t) * 0.32, 0.16, 0.46);
      ctx.strokeStyle = `rgba(231, 214, 172, ${alpha})`;
      ctx.lineWidth = 1 + (1 - l1.t) * 0.9;
      ctx.beginPath();
      ctx.moveTo(l1.x, l1.y);
      ctx.lineTo(l2.x, l2.y);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(r1.x, r1.y);
      ctx.lineTo(r2.x, r2.y);
      ctx.stroke();
    }

    const phase = state.distance * 0.016 + state.elapsed * (0.38 + flowSpeed * 0.1);
    for (let i = 0; i < 6; i += 1) {
      const t = 0.16 + i * 0.13 + Math.sin(i * 2.2 + phase) * 0.03;
      const y = road.yAt(clamp(t, 0.08, 0.95));
      const x = road.centerAt(clamp(t, 0.08, 0.95));
      const width = road.widthAt(clamp(t, 0.08, 0.95));
      const fog = ctx.createRadialGradient(x, y, width * 0.1, x, y, width * 0.85);
      fog.addColorStop(0, 'rgba(140, 145, 155, 0.04)');
      fog.addColorStop(1, 'rgba(45, 52, 60, 0.36)');
      ctx.fillStyle = fog;
      ctx.fillRect(x - width, y - width * 0.55, width * 2, width * 1.1);
    }

    const veil = ctx.createLinearGradient(0, road.yTop - 44, 0, road.yTop + 120);
    veil.addColorStop(0, 'rgba(12, 17, 24, 0.82)');
    veil.addColorStop(0.5, 'rgba(18, 24, 31, 0.42)');
    veil.addColorStop(1, 'rgba(18, 24, 31, 0)');
    ctx.fillStyle = veil;
    ctx.fillRect(0, road.yTop - 56, w, 210);
  }

  function drawTrees(w, h) {
    const horizon = h * 0.54;
    const drift = state.distance * 0.013 + state.elapsed * 0.9;

    for (let side = 0; side < 2; side += 1) {
      const dir = side === 0 ? 1 : -1;
      for (let i = 0; i < 30; i += 1) {
        const d = i / 29;
        const jitter = Math.sin(i * 1.37 + drift * 0.22) * 0.06;
        const canopyW = lerp(w * 0.22, w * 0.56, d);
        const canopyH = lerp(h * 0.045, h * 0.19, d);
        const x = side === 0
          ? canopyW * (0.3 + d * 0.42 + jitter * 0.2)
          : w - canopyW * (0.3 + d * 0.42 + jitter * 0.2);
        const y = lerp(horizon - 14, h * 1.01, Math.pow(d, 1.08));
        ctx.fillStyle = `rgba(12, 18, 22, ${0.22 + d * 0.63})`;
        ctx.beginPath();
        ctx.ellipse(x, y, canopyW, canopyH, 0, 0, Math.PI * 2);
        ctx.fill();
      }

      for (let i = 0; i < 76; i += 1) {
        const depth = (i % 38) / 37;
        const xBase = side === 0
          ? lerp(4, w * 0.28, depth) + (i % 4) * 2.4
          : w - lerp(4, w * 0.28, depth) - (i % 4) * 2.4;
        const yBase = lerp(h * 0.58, h * 1.01, depth);
        const hTrunk = lerp(58, 176, 1 - depth);

        ctx.strokeStyle = `rgba(17, 23, 28, ${0.48 + (1 - depth) * 0.42})`;
        ctx.lineWidth = 1.2 + (1 - depth) * 2.2;
        ctx.beginPath();
        ctx.moveTo(xBase, yBase);
        ctx.lineTo(xBase + dir * (6 + (i % 4) * 2), yBase - hTrunk);
        ctx.stroke();
      }

      for (let i = 0; i < 78; i += 1) {
        const depth = i / 77;
        const near = Math.pow(depth, 0.7);
        const x = side === 0
          ? lerp(w * 0.08, w * 0.36, near) + Math.sin(i * 1.6 + drift * 0.6) * 4
          : w - lerp(w * 0.08, w * 0.36, near) - Math.sin(i * 1.6 + drift * 0.6) * 4;
        const y = lerp(h * 0.64, h * 1.02, depth);
        const rw = lerp(10, 42, near);
        const rh = lerp(5, 20, near);
        ctx.fillStyle = `rgba(16, 24, 25, ${0.24 + near * 0.54})`;
        ctx.beginPath();
        ctx.ellipse(x, y, rw, rh, 0, 0, Math.PI * 2);
        ctx.fill();
      }

      for (let i = 0; i < 42; i += 1) {
        const depth = i / 41;
        const x = side === 0
          ? lerp(w * 0.18, w * 0.42, depth)
          : w - lerp(w * 0.18, w * 0.42, depth);
        const y = lerp(h * 0.67, h * 0.98, depth);
        const len = lerp(16, 42, 1 - depth);
        ctx.strokeStyle = `rgba(20, 30, 32, ${0.16 + depth * 0.28})`;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(x, y);
        ctx.lineTo(x + dir * (4 + depth * 9), y - len);
        ctx.stroke();
      }
    }
  }

  function drawGraveIcon(x, y, size) {
    ctx.save();
    ctx.fillStyle = '#d5d3d8';
    ctx.beginPath();
    ctx.moveTo(x - size * 0.34, y + size * 0.4);
    ctx.lineTo(x - size * 0.34, y - size * 0.1);
    ctx.quadraticCurveTo(x - size * 0.34, y - size * 0.5, x, y - size * 0.5);
    ctx.quadraticCurveTo(x + size * 0.34, y - size * 0.5, x + size * 0.34, y - size * 0.1);
    ctx.lineTo(x + size * 0.34, y + size * 0.4);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = '#a7a6ad';
    ctx.fillRect(x - size * 0.1, y - size * 0.32, size * 0.2, size * 0.34);
    ctx.fillRect(x - size * 0.22, y - size * 0.18, size * 0.44, size * 0.12);
    ctx.restore();
  }

  function drawCatIcon(x, y, size) {
    ctx.save();
    ctx.fillStyle = '#2b3035';
    ctx.beginPath();
    ctx.moveTo(x - size * 0.38, y + size * 0.24);
    ctx.lineTo(x - size * 0.28, y - size * 0.34);
    ctx.lineTo(x - size * 0.08, y - size * 0.08);
    ctx.lineTo(x + size * 0.08, y - size * 0.08);
    ctx.lineTo(x + size * 0.28, y - size * 0.34);
    ctx.lineTo(x + size * 0.38, y + size * 0.24);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = '#f4d37c';
    ctx.beginPath();
    ctx.ellipse(x - size * 0.12, y + size * 0.03, size * 0.08, size * 0.06, 0, 0, Math.PI * 2);
    ctx.ellipse(x + size * 0.12, y + size * 0.03, size * 0.08, size * 0.06, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  function drawEvents(road) {
    for (const evt of state.events) {
      if (evt.resolved) continue;
      if (!evt.revealed) continue;

      const ahead = evt.pos - state.distance;
      if (ahead < -16 || ahead > GAME.viewRange) continue;

      const p = road.pointFromAhead(Math.max(0, ahead), evt.x);
      const size = (10 + (1 - clamp(ahead / GAME.viewRange, 0, 1)) * 20) * evt.sizeScale;
      const pulse = evt.revealAt >= 0 ? Math.max(0, 1 - (state.elapsed - evt.revealAt) * 4.6) : 0;

      if (pulse > 0) {
        ctx.strokeStyle = `rgba(235, 214, 168, ${0.5 * pulse})`;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(p.x, p.y, size * (0.9 + pulse * 0.6), 0, Math.PI * 2);
        ctx.stroke();
      }

      if (evt.type === 'grave') {
        const edgeOffset = Math.sign(evt.x || 1) * road.widthAt(p.t) * 0.08;
        drawGraveIcon(p.x + edgeOffset, p.y, size * (0.95 + pulse * 0.2));
      } else {
        drawCatIcon(p.x, p.y, size * (0.95 + pulse * 0.16));
      }
    }
  }

  function drawImpactEffects(w, h, road) {
    for (const impact of state.fx.impacts) {
      const k = clamp(impact.t / impact.duration, 0, 1);
      const fade = 1 - k;
      const src = road.pointFromAhead(18, impact.sideX);

      if (impact.type === 'grave') {
        const r = 54 + 90 * impact.power * (0.4 + k);
        const burst = ctx.createRadialGradient(src.x, src.y, 4, src.x, src.y, r);
        burst.addColorStop(0, `rgba(226, 218, 238, ${0.38 * fade})`);
        burst.addColorStop(1, 'rgba(226, 218, 238, 0)');
        ctx.fillStyle = burst;
        ctx.fillRect(src.x - r, src.y - r, r * 2, r * 2);

        ctx.fillStyle = `rgba(62, 47, 57, ${0.22 * fade * impact.power})`;
        ctx.fillRect(0, 0, w, h);

        ctx.strokeStyle = `rgba(217, 210, 228, ${0.3 * fade})`;
        ctx.lineWidth = 1.2 + impact.power * 0.4;
        for (let i = 0; i < 7; i += 1) {
          const a = (impact.seed * 0.01 + i * 0.8) % (Math.PI * 2);
          const len = 16 + i * 10 + impact.power * 8;
          ctx.beginPath();
          ctx.moveTo(src.x, src.y);
          ctx.lineTo(src.x + Math.cos(a) * len, src.y + Math.sin(a) * len);
          ctx.stroke();
        }
      } else {
        ctx.strokeStyle = `rgba(149, 214, 248, ${0.58 * fade})`;
        ctx.lineWidth = 2.2;
        for (let i = 0; i < 3; i += 1) {
          const rr = (k + i * 0.24) * (56 + impact.power * 55);
          ctx.beginPath();
          ctx.arc(src.x, src.y, rr, 0, Math.PI * 2);
          ctx.stroke();
        }

        for (let i = 0; i < 5; i += 1) {
          const y = h * (0.18 + i * 0.15) + Math.sin(impact.seed + k * 14 + i) * 9;
          ctx.fillStyle = `rgba(154, 214, 242, ${0.07 * fade})`;
          ctx.fillRect(0, y, w, 4 + i);
        }

        ctx.fillStyle = `rgba(180, 230, 255, ${0.55 * fade})`;
        ctx.font = `${Math.round(18 + impact.power * 5)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.fillText(t('overlayCatCry'), src.x, src.y - 10 - 22 * k);
      }
    }
  }

  function drawBoy(road) {
    const p = road.pointFromAhead(8, state.playerX);
    const x = p.x;
    const y = road.yBottom - 70;

    const walkEnergy = clamp(Math.abs(state.moveSpeed) / (GAME.baseSpeed + GAME.boostBonus), 0, 1.2);
    const boostMul = state.input.boost ? 1.45 : 1;
    const cadence = (7.6 + walkEnergy * 7.2) * boostMul;
    const legAmp = 4.6 + walkEnergy * 8.8 + (state.input.boost ? 3.8 : 0);
    const legPhase = Math.sin(state.elapsed * cadence);
    const headBob = Math.sin(state.elapsed * (cadence * 0.92)) * (1.4 + walkEnergy * 0.9);

    ctx.save();

    if (state.input.boost) {
      ctx.translate(0, 2);
      ctx.rotate(-0.04);
    }

    // Back-view cartoon child with thick hair (no hat).
    ctx.fillStyle = '#f0d1b8';
    ctx.beginPath();
    ctx.ellipse(x, y + headBob + 5, 10.8, 10.6, 0, 0, Math.PI * 2);
    ctx.fill();

    // Dense hair mass on the back of the head.
    ctx.fillStyle = '#1f2229';
    ctx.beginPath();
    ctx.ellipse(x, y + headBob - 2.2, 12.8, 10.8, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.ellipse(x - 8.8, y + headBob - 4.6, 4.8, 4.5, 0.2, 0, Math.PI * 2);
    ctx.ellipse(x - 3.8, y + headBob - 7.3, 5.2, 4.8, 0, 0, Math.PI * 2);
    ctx.ellipse(x + 2.1, y + headBob - 7.5, 5.3, 4.9, 0, 0, Math.PI * 2);
    ctx.ellipse(x + 7.6, y + headBob - 5.2, 4.9, 4.5, -0.2, 0, Math.PI * 2);
    ctx.fill();

    // Small hair strands at neck.
    ctx.strokeStyle = '#1a1d24';
    ctx.lineWidth = 2;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(x - 5.6, y + headBob + 5.8);
    ctx.lineTo(x - 4.8, y + headBob + 9.6);
    ctx.moveTo(x - 0.8, y + headBob + 6.4);
    ctx.lineTo(x, y + headBob + 10.1);
    ctx.moveTo(x + 4.4, y + headBob + 5.9);
    ctx.lineTo(x + 5.2, y + headBob + 9.5);
    ctx.stroke();

    ctx.fillStyle = '#d8b84d';
    ctx.beginPath();
    ctx.ellipse(x, y + 37, 16, 24, 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#b9962c';
    ctx.beginPath();
    ctx.ellipse(x + 6, y + 36, 6, 11, 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#e6cb75';
    ctx.fillRect(x - 10, y + 17, 20, 5);

    ctx.strokeStyle = '#f0d1b8';
    ctx.lineWidth = 4.2;
    ctx.lineCap = 'round';
    const armSwing = legPhase * 4;
    ctx.beginPath();
    ctx.moveTo(x - 12, y + 30);
    ctx.lineTo(x - 17, y + 40 + armSwing);
    ctx.moveTo(x + 12, y + 30);
    ctx.lineTo(x + 17, y + 40 - armSwing);
    ctx.stroke();

    ctx.strokeStyle = '#111827';
    ctx.lineWidth = 5.6;
    ctx.lineCap = 'round';
    const hipY = y + 56;
    const kneeLiftA = legPhase * legAmp;
    const kneeLiftB = -legPhase * legAmp;
    ctx.beginPath();
    ctx.moveTo(x - 4, hipY);
    ctx.lineTo(x - 8, hipY + 16 + kneeLiftA * 0.5);
    ctx.lineTo(x - 6, hipY + 34 + kneeLiftA);
    ctx.moveTo(x + 4, hipY);
    ctx.lineTo(x + 8, hipY + 16 + kneeLiftB * 0.5);
    ctx.lineTo(x + 6, hipY + 34 + kneeLiftB);
    ctx.stroke();

    ctx.strokeStyle = '#e7dfcb';
    ctx.lineWidth = 3.2;
    ctx.beginPath();
    ctx.moveTo(x - 10, hipY + 35 + kneeLiftA);
    ctx.lineTo(x - 2, hipY + 35 + kneeLiftA);
    ctx.moveTo(x + 2, hipY + 35 + kneeLiftB);
    ctx.lineTo(x + 10, hipY + 35 + kneeLiftB);
    ctx.stroke();

    if (state.input.boost) {
      ctx.strokeStyle = 'rgba(245, 222, 161, 0.36)';
      ctx.lineWidth = 1.4;
      for (let i = 0; i < 4; i += 1) {
        const ty = hipY + 20 + i * 8 + Math.sin(state.elapsed * 16 + i) * 1.8;
        ctx.beginPath();
        ctx.moveTo(x - 26 - i * 3, ty);
        ctx.lineTo(x - 13, ty - 0.6);
        ctx.stroke();

        ctx.beginPath();
        ctx.moveTo(x + 13, ty + 0.2);
        ctx.lineTo(x + 26 + i * 3, ty - 0.4);
        ctx.stroke();
      }
    }

    if (state.skills.coverActive > 0) {
      ctx.fillStyle = 'rgba(243, 236, 216, 0.86)';
      ctx.fillRect(x - 16, y + 1, 32, 9);
    }

    if (state.skills.sootheActive > 0) {
      ctx.fillStyle = 'rgba(180, 216, 180, 0.8)';
      ctx.beginPath();
      ctx.ellipse(x + 26, y - 2, 9, 6, 0, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.restore();
  }

  function drawProgressBar(w, h) {
    const ratio = state.distance / GAME.totalDistance;
    const x = 14;
    const tickerOffset = state.ui.tickerEnabled ? (state.ui.tickerHeight + 10) : 0;
    const y = Math.min(12 + tickerOffset, Math.max(12, h * 0.2));
    const width = w - 28;
    const height = 8;

    ctx.fillStyle = 'rgba(15, 18, 23, 0.75)';
    ctx.fillRect(x, y, width, height);

    const grad = ctx.createLinearGradient(x, 0, x + width, 0);
    grad.addColorStop(0, '#8ba6b8');
    grad.addColorStop(1, '#e2c16f');
    ctx.fillStyle = grad;
    ctx.fillRect(x, y, width * ratio, height);

    ctx.strokeStyle = 'rgba(224, 205, 156, 0.45)';
    ctx.strokeRect(x, y, width, height);
  }

  function drawEndOverlay(w, h) {
    if (!state.finished) return;

    if (state.success) {
      const t = state.finishAnim;
      const pulse = 0.86 + 0.22 * Math.sin(t * 6.4);
      const fillP = clamp(state.victoryFillTime / state.victoryFillDuration, 0, 1);
      const glowP = clamp(state.victoryGlowTime / state.victoryGlowDuration, 0, 1);
      const burst = Math.sin((1 - glowP) * Math.PI) ** 2;
      const epicPulse = 0.5 + 0.5 * Math.sin(t * 10.2);
      const cx = w * 0.5;
      const cy = h * 0.38;

      ctx.fillStyle = `rgba(8, 10, 14, ${0.22 + 0.18 * burst})`;
      ctx.fillRect(0, 0, w, h);

      const screenFlash = ctx.createRadialGradient(cx, cy + 28, 14, cx, cy + 28, Math.max(w, h) * 0.88);
      screenFlash.addColorStop(0, `rgba(255, 233, 170, ${0.34 + 0.34 * burst})`);
      screenFlash.addColorStop(0.5, `rgba(255, 233, 170, ${0.12 + 0.24 * burst})`);
      screenFlash.addColorStop(1, 'rgba(255, 233, 170, 0)');
      ctx.fillStyle = screenFlash;
      ctx.fillRect(0, 0, w, h);

      const glow = ctx.createRadialGradient(cx, cy + 24, 24, cx, cy + 24, 260);
      glow.addColorStop(0, `rgba(255, 233, 168, ${0.82 * pulse})`);
      glow.addColorStop(0.55, `rgba(255, 233, 168, ${0.33 * pulse})`);
      glow.addColorStop(1, 'rgba(255, 233, 168, 0)');
      ctx.fillStyle = glow;
      ctx.fillRect(cx - 300, cy - 180, 600, 520);

      // Golden shockwaves for epic summit feedback.
      for (let i = 0; i < 4; i += 1) {
        const rp = (t * 0.72 + i * 0.21) % 1;
        const rr = 46 + rp * Math.max(w, h) * 0.5;
        const alpha = (1 - rp) * (0.35 + 0.2 * burst);
        ctx.strokeStyle = `rgba(255, 223, 145, ${alpha})`;
        ctx.lineWidth = 2.2 + (1 - rp) * 3.2;
        ctx.beginPath();
        ctx.arc(cx, cy + 30, rr, 0, Math.PI * 2);
        ctx.stroke();
      }

      // Rising sparkles around tower glow.
      for (let i = 0; i < 44; i += 1) {
        const phase = i * 0.73 + t * 2.8;
        const px = cx + Math.sin(phase * 1.2) * (56 + (i % 8) * 17);
        const py = cy + 136 - ((t * 64 + i * 10) % 252);
        const pr = 1.2 + (i % 4) * 0.9;
        const pa = 0.25 + 0.55 * (1 - (py - (cy - 90)) / 230);
        ctx.fillStyle = `rgba(255, 234, 176, ${clamp(pa, 0.08, 0.78)})`;
        ctx.beginPath();
        ctx.arc(px, py, pr, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.save();
      ctx.translate(cx, cy + 14);
      ctx.rotate(t * 0.36);
      for (let i = 0; i < 22; i += 1) {
        ctx.rotate((Math.PI * 2) / 22);
        const g = ctx.createLinearGradient(0, 0, 0, -228);
        g.addColorStop(0, `rgba(255, 227, 149, ${0.24 * pulse + 0.12 * epicPulse})`);
        g.addColorStop(1, 'rgba(255, 227, 149, 0)');
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.moveTo(-5, 0);
        ctx.lineTo(5, 0);
        ctx.lineTo(2.2, -228);
        ctx.lineTo(-2.2, -228);
        ctx.closePath();
        ctx.fill();
      }
      ctx.restore();

      const towerScale = 1.16 + 0.08 * Math.sin(t * 4.8);
      ctx.save();
      ctx.translate(cx, cy);
      ctx.scale(towerScale, towerScale);
      ctx.fillStyle = '#f4cf84';
      ctx.fillRect(-15, 18, 30, 88);
      ctx.fillStyle = '#e0b667';
      ctx.fillRect(-58, 44, 116, 14);
      ctx.fillRect(-48, 30, 96, 13);
      ctx.fillRect(-38, 17, 76, 12);
      ctx.fillStyle = '#ffe8ba';
      ctx.beginPath();
      ctx.moveTo(0, -12);
      ctx.lineTo(11, 16);
      ctx.lineTo(-11, 16);
      ctx.closePath();
      ctx.fill();
      ctx.restore();

      // Epic back-view yellow outfit.
      const boyX = cx;
      const boyY = h * 0.77;
      ctx.fillStyle = '#f0d1b8';
      ctx.beginPath();
      ctx.ellipse(boyX, boyY - 24, 11.5, 11.2, 0, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = '#1f232a';
      ctx.beginPath();
      ctx.arc(boyX, boyY - 28.5, 13.8, Math.PI * 0.03, Math.PI * 0.97);
      ctx.fill();

      ctx.fillStyle = '#d8b84d';
      ctx.beginPath();
      ctx.ellipse(boyX, boyY + 9, 20, 27.5, 0, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = '#b9962c';
      ctx.beginPath();
      ctx.ellipse(boyX + 7.2, boyY + 9, 6.4, 12.2, 0, 0, Math.PI * 2);
      ctx.fill();

      ctx.strokeStyle = '#141920';
      ctx.lineWidth = 6;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(boyX - 4.2, boyY + 31);
      ctx.lineTo(boyX - 7.2, boyY + 53);
      ctx.moveTo(boyX + 4.2, boyY + 31);
      ctx.lineTo(boyX + 7.2, boyY + 53);
      ctx.stroke();

      ctx.strokeStyle = '#ece4cf';
      ctx.lineWidth = 3.4;
      ctx.beginPath();
      ctx.moveTo(boyX - 11.5, boyY + 54);
      ctx.lineTo(boyX - 3.1, boyY + 54);
      ctx.moveTo(boyX + 3.1, boyY + 54);
      ctx.lineTo(boyX + 11.5, boyY + 54);
      ctx.stroke();

      ctx.fillStyle = '#f3ecda';
      ctx.textAlign = 'center';
      const titleSize = clamp(Math.round(h * 0.052), 30, 40);
      const infoSize = clamp(Math.round(h * 0.031), 18, 23);
      const lineGap = Math.max(26, Math.round(infoSize * 1.45));
      const textY = h * 0.17;

      ctx.fillStyle = `rgba(255, 228, 148, ${0.46 + 0.42 * epicPulse})`;
      ctx.font = `bold ${clamp(Math.round(h * 0.034), 19, 26)}px sans-serif`;
      ctx.fillText(t('overlayEpic'), w * 0.5, textY - lineGap * 0.6);

      ctx.fillStyle = '#f3ecda';
      ctx.font = `bold ${titleSize}px sans-serif`;
      ctx.fillText(t('overlayWinTitle'), w * 0.5, textY);
      ctx.font = `${infoSize}px sans-serif`;
      ctx.fillText(t('overlayRunTime', { time: fmtTime(state.elapsed) }), w * 0.5, textY + lineGap * 1.2);
      ctx.fillText(t('overlayCourageLeft', { value: state.courage.toFixed(0) }), w * 0.5, textY + lineGap * 2.2);

      const cheerAlpha = 0.3 + 0.7 * Math.sin(t * 7.4) ** 2;
      const bubbleR = 24 + (1 - fillP) * 14 + Math.sin(t * 10.2) * 1.8;
      ctx.fillStyle = `rgba(255, 231, 165, ${0.32 * (1 - fillP) + 0.12})`;
      ctx.beginPath();
      ctx.arc(w * 0.5, h * 0.305, bubbleR, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = `rgba(255, 239, 195, ${cheerAlpha})`;
      ctx.font = `bold ${clamp(Math.round(h * 0.028), 17, 21)}px sans-serif`;
      ctx.fillText(t('overlayCourageFill', { pct: Math.round(fillP * 100) }), w * 0.5, textY + lineGap * 3.3);
      return;
    }

    ctx.fillStyle = 'rgba(8, 10, 14, 0.55)';
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#f3ecda';
    ctx.textAlign = 'center';
    const failTitleSize = clamp(Math.round(h * 0.05), 28, 38);
    const failInfoSize = clamp(Math.round(h * 0.031), 18, 23);
    const failLineGap = Math.max(28, Math.round(failInfoSize * 1.5));
    const failY = h * 0.43;

    ctx.font = `bold ${failTitleSize}px sans-serif`;
    ctx.fillText(state.endedByUser ? t('overlayRunEnded') : t('overlayGuardFailed'), w * 0.5, failY);
    ctx.font = `${failInfoSize}px sans-serif`;
    ctx.fillText(t('overlayRunTime', { time: fmtTime(state.elapsed) }), w * 0.5, failY + failLineGap * 1.15);
    ctx.fillText(t('overlayCourageLeft', { value: state.courage.toFixed(0) }), w * 0.5, failY + failLineGap * 2.15);
  }

  function render() {
    const w = stage.clientWidth;
    const h = stage.clientHeight;

    let shakeX = 0;
    let shakeY = 0;
    if (state.fx.shakeTime > 0 && state.fx.shakePower > 0) {
      const amp = state.fx.shakePower * (2.6 + 2.2 * state.fx.shakeTime);
      shakeX = Math.sin(state.elapsed * 96) * amp + (Math.random() - 0.5) * amp * 0.6;
      shakeY = Math.cos(state.elapsed * 110) * amp * 0.7 + (Math.random() - 0.5) * amp * 0.6;
    }

    ctx.save();
    let camZoom = 1;
    let camShiftX = 0;
    let camShiftY = 0;
    if (state.finished && state.success) {
      const t = clamp(state.finishAnim / 2.4, 0, 1);
      const burst = Math.exp(-state.finishAnim * 2.4);
      camZoom = 1 + 0.34 * t;
      camShiftY = -h * 0.24 * t;
      camShiftX = Math.sin(state.finishAnim * 13.2) * 10 * burst + Math.sin(state.finishAnim * 1.25) * 5 * t;
    }

    ctx.translate(shakeX, shakeY);
    ctx.translate(w * 0.5, h * 0.5);
    ctx.scale(camZoom, camZoom);
    ctx.translate(-w * 0.5 + camShiftX, -h * 0.5 + camShiftY);

    drawSky(w, h);
    drawTrees(w, h);

    const road = roadModel(w, h);
    drawTower(w, h, road);
    drawRoad(w, road);
    drawEvents(road);
    drawBoy(road);
    drawImpactEffects(w, h, road);

    ctx.restore();

    drawProgressBar(w, h);
    drawEndOverlay(w, h);
  }

  function tick(ts) {
    const dt = clamp((ts - lastTs) / 1000, 0.001, 0.05);
    lastTs = ts;

    if (state.running) {
      state.elapsed += dt;

      maybeEnsureOnlineRunSession();
      updateSkills(dt);
      updateMovement(dt);
      maybeSpawnEvents();
      processEvents();
      maybeFinishRun(dt);
      updateNarration(dt);

      if (state.hint.ttl < 999) {
        state.hint.ttl -= dt;
        if (state.hint.ttl <= 0) {
          setHint(t('msgSkillHint'), '', 999);
        }
      }
    } else if (state.finished && state.success) {
      state.finishAnim += dt;
      state.victoryGlowTime = Math.min(state.victoryGlowDuration, state.victoryGlowTime + dt);
      updateVictoryFill(dt);
    }

    if (state.fx.shakeTime > 0) {
      state.fx.shakeTime = Math.max(0, state.fx.shakeTime - dt);
      state.fx.shakePower = Math.max(0, state.fx.shakePower - dt * 2.35);
    }
    if (state.fx.impacts.length > 0) {
      for (const impact of state.fx.impacts) impact.t += dt;
      state.fx.impacts = state.fx.impacts.filter((impact) => impact.t < impact.duration);
    }

    state.audio.watchdog += dt;
    if (state.audio.watchdog >= 1) {
      state.audio.watchdog = 0;
      audioWatchdog();
    }

    updateHUD();
    render();
    rafId = requestAnimationFrame(tick);
  }

  function resizeCanvas() {
    const dpr = Math.max(1, Math.min(2, window.devicePixelRatio || 1));
    const rect = stage.getBoundingClientRect();
    const width = Math.max(1, Math.floor(rect.width));
    const height = Math.max(1, Math.floor(rect.height));

    stage.width = Math.floor(width * dpr);
    stage.height = Math.floor(height * dpr);

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function syncViewportHeight() {
    const vh = (window.innerHeight || document.documentElement.clientHeight || 0) * 0.01;
    if (vh > 0) {
      document.documentElement.style.setProperty('--app-vh', `${vh}px`);
    }
    refreshTickerLayout();
  }

  function bindHold(button, onStart, onEnd) {
    if (!button) return;
    const start = (e) => {
      e.preventDefault();
      unlockAudioFromGesture();
      onStart();
    };
    const end = (e) => {
      e.preventDefault();
      onEnd();
    };

    button.addEventListener('pointerdown', start);
    button.addEventListener('pointerup', end);
    button.addEventListener('pointercancel', end);
    button.addEventListener('pointerleave', end);
  }

  function bindTap(button, fn) {
    if (!button) return;
    button.addEventListener('pointerdown', (e) => {
      e.preventDefault();
      unlockAudioFromGesture();
      fn();
    });
  }

  function onKeyDown(e) {
    if (e.code === 'ArrowLeft' || e.code === 'KeyA') state.input.left = true;
    if (e.code === 'ArrowRight' || e.code === 'KeyD') state.input.right = true;
    if (e.code === 'ShiftLeft' || e.code === 'ShiftRight' || e.code === 'KeyW') state.input.boost = true;

    if (e.code === 'KeyE') useCover();
    if (e.code === 'KeyF') useSoothe();
  }

  function onKeyUp(e) {
    if (e.code === 'ArrowLeft' || e.code === 'KeyA') state.input.left = false;
    if (e.code === 'ArrowRight' || e.code === 'KeyD') state.input.right = false;
    if (e.code === 'ShiftLeft' || e.code === 'ShiftRight' || e.code === 'KeyW') state.input.boost = false;
  }

  function initControls() {
    bindHold(btnLeft, () => { state.input.left = true; }, () => { state.input.left = false; });
    bindHold(btnRight, () => { state.input.right = true; }, () => { state.input.right = false; });
    bindHold(btnBoost, () => { state.input.boost = true; }, () => { state.input.boost = false; });

    bindTap(btnCover, useCover);
    bindTap(btnSoothe, useSoothe);
    bindTap(endBtn, endRunManually);
    bindTap(helpBtn, () => toggleHelpPanel());
    bindTap(helpCloseBtn, () => toggleHelpPanel(false));
    bindTap(leaderboardBtn, () => toggleLeaderboardPanel());
    bindTap(leaderCloseBtn, () => toggleLeaderboardPanel(false));
    bindTap(leaderScopeAllBtn, () => {
      setLeaderboardScope('all');
      refreshLeaderboard();
    });
    bindTap(leaderScopeDailyBtn, () => {
      setLeaderboardScope('daily');
      refreshLeaderboard();
    });
    bindTap(leaderRefreshBtn, refreshLeaderboard);
    bindTap(subtitleToggleBtn, toggleTickerEnabled);
    bindTap(langToggleBtn, toggleLanguage);
    bindTap(renameBtn, renamePlayerNickname);
    bindTap(btnMusicToggle, toggleMusicEnabled);
    musicVolume.addEventListener('input', (e) => {
      setMusicVolume(Number(e.target.value));
    });

    bindTap(startBtn, () => resetRun(Date.now() & 0xffffffff));
    bindTap(restartBtn, () => resetRun(state.runSeed || (Date.now() & 0xffffffff)));

    const onViewportResize = () => {
      syncViewportHeight();
      resizeCanvas();
    };

    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('keyup', onKeyUp);
    window.addEventListener('resize', onViewportResize);
    window.addEventListener('orientationchange', onViewportResize);
    if (window.visualViewport) {
      window.visualViewport.addEventListener('resize', onViewportResize);
    }

    document.addEventListener('contextmenu', (e) => {
      e.preventDefault();
    });
    document.addEventListener('selectstart', (e) => {
      e.preventDefault();
    });
  }

  function init() {
    syncViewportHeight();
    loadLangPref();
    loadPlayerIdentity();
    loadApiBase();
    setLeaderboardScope('all');
    setLeaderboardMeta('');
    applyLanguageUI();
    loadTickerPref();
    applyTickerSetting();
    if (localStorage.getItem(HELP_SEEN_KEY) !== '1') {
      toggleHelpPanel(true);
    }
    setHint(t('hintDefault'), '', 999);
    setTicker(t('tickerDefault'));
    if (state.player.autoNamed) {
      setHint(t('msgNameAssigned', { name: state.player.nickname }), '', 4.4);
    }
    bindAudioResilience();
    loadMusicPref();
    applyAudioSettings();
    window.addEventListener('pointerdown', unlockAudioFromGesture, { once: true, passive: true });
    window.addEventListener('touchstart', unlockAudioFromGesture, { once: true, passive: true });
    initControls();
    resizeCanvas();
    updateHUD();
    render();

    lastTs = performance.now();
    cancelAnimationFrame(rafId);
    rafId = requestAnimationFrame(tick);
  }

  init();
})();

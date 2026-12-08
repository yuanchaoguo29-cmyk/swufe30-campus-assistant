/* ============================================================
   SWUFE 落地 30 天 — 应用引擎
   纯原生 JS, 无依赖, 可直接 file:// 打开
   ============================================================ */
(function () {
'use strict';

var D = window.DATA;
var API = window.API || null;

var GUIDES = [];   // 图文办事指引（后端 /guides）
var TOPQ = [];     // 动态高频问题（后端 /ask/top）
var KEY = 'swufe30-v2-public';
var LOGO_SVG = '<svg viewBox="0 0 48 48" width="56" height="56" aria-hidden="true">' +
  '<rect width="48" height="48" rx="13" fill="#0c3522"/>' +
  '<text x="24" y="31" font-size="19" font-weight="800" text-anchor="middle" fill="#ffffff" font-family="-apple-system,BlinkMacSystemFont,sans-serif">30</text>' +
  '<path d="M11 35 q5 -6 13 -2 t13 -14" stroke="#f0a63a" stroke-width="2.4" fill="none" stroke-linecap="round"/>' +
  '<circle cx="37" cy="19" r="2.8" fill="#2fbf71"/>' +
  '</svg>';
var STOP = ['the','a','an','to','of','in','on','for','is','are','do','does','i','my','how','where','what','when','can','and','at','it','this','that','with','be','you','we','me','from','get','got','need','should','there','here','about','which','will','if','not','have','has','was','were','but','or','so','as','by','up','out','all','any','just','than','then','them','they','their','its','it\'s','am','been','being'];

/* ---------------- state ---------------- */
function defaults() {
  return {
    lang: null,
    nickname: '',
    landing: '',
    regDate: '2026-09-01',
    onboarded: false,
    guided: false,
    guideStep: 0,
    portal: null,
    view: 'tasks',
    mapProvider: 'amap',
    mapCampus: 'liulin',
    openGroups: {},
    showLocked: false,
    showDone: false,
    done: {},
    custom: [],
    notes: {},
    chat: [],
    contentVersion: D.version
  };
}
var S = defaults();

function load() {
  try {
    var raw = localStorage.getItem(KEY);
    if (raw) {
      var o = JSON.parse(raw);
      for (var k in defaults()) if (o[k] !== undefined) S[k] = o[k];
    }
  } catch (e) { /* storage blocked */ }
}
function save() {
  try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {}
}

/* ---------------- tiny helpers ---------------- */
function $(sel, root) { return (root || document).querySelector(sel); }
function esc(s) {
  return String(s == null ? '' : s)
    .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
}
function tr(bi) {
  if (bi == null) return '';
  if (typeof bi === 'string') return bi;
  return bi[S.lang === 'zh' ? 'zh' : 'en'] || bi.en || bi.zh || '';
}
function t(key, vars) {
  var dict = D.i18n[S.lang] || D.i18n.en;
  var s = dict[key];
  if (s == null) s = D.i18n.en[key];
  if (s == null) return key;
  if (vars) {
    for (var k in vars) s = s.split('{' + k + '}').join(vars[k]);
  }
  return s;
}
function taskById(id) {
  for (var i = 0; i < D.tasks.length; i++) if (D.tasks[i].id === id) return D.tasks[i];
  for (var j = 0; j < S.custom.length; j++) if (S.custom[j].id === id) return S.custom[j];
  return null;
}
function placeById(id) {
  for (var i = 0; i < D.places.length; i++) if (D.places[i].id === id) return D.places[i];
  return null;
}
function kbById(id) {
  for (var i = 0; i < D.kb.length; i++) if (D.kb[i].id === id) return D.kb[i];
  return null;
}
function isCustom(task) { return !!task.custom; }

/* ---------------- 中文标点归一 ---------------- */
function zhPunct(s) {
  return String(s)
    .replace(/([一-龥])\s*,\s*/g, '$1，')
    .replace(/([一-龥])\s*\?/g, '$1？')
    .replace(/([一-龥])\s*!/g, '$1！')
    .replace(/([一-龥])\s*:\s*/g, '$1：')
    .replace(/([一-龥])\s*;/g, '$1；')
    .replace(/\(\s*([一-龥])/g, '（$1')
    .replace(/([一-龥])\s*\)/g, '$1）');
}
function normalizeZh(node) {
  if (!node || typeof node !== 'object') return;
  if (Array.isArray(node)) { node.forEach(normalizeZh); return; }
  for (var k in node) {
    if (k === 'zh' && typeof node[k] === 'string') node[k] = zhPunct(node[k]);
    else if (node[k] && typeof node[k] === 'object') normalizeZh(node[k]);
  }
}

/* ---------------- dates ---------------- */
function parseDate(s) {
  if (!s) return null;
  var p = String(s).split('-');
  if (p.length !== 3) return null;
  var d = new Date(+p[0], +p[1] - 1, +p[2]);
  return isNaN(d.getTime()) ? null : d;
}
function isoDate(d) {
  var m = d.getMonth() + 1, day = d.getDate();
  return d.getFullYear() + '-' + (m < 10 ? '0' : '') + m + '-' + (day < 10 ? '0' : '') + day;
}
function addDays(d, n) {
  var x = new Date(d.getFullYear(), d.getMonth(), d.getDate());
  x.setDate(x.getDate() + n);
  return x;
}
function today() {
  var n = new Date();
  return new Date(n.getFullYear(), n.getMonth(), n.getDate());
}
function dayOfStay() {
  var land = landingDate();
  var n = daysBetween(land, today()) + 1;
  if (n < 1) n = 1;
  if (n > 30) n = 30;
  return n;
}
function daysBetween(a, b) {
  return Math.round((b - a) / 86400000);
}
function fmtDate(d) {
  if (!d) return '—';
  if (S.lang === 'zh') return (d.getMonth() + 1) + ' 月 ' + d.getDate() + ' 日';
  var m = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
  return m[d.getMonth()] + ' ' + d.getDate();
}
function fmtDateLong(d) {
  if (!d) return '—';
  if (S.lang === 'zh') return d.getFullYear() + ' 年 ' + (d.getMonth() + 1) + ' 月 ' + d.getDate() + ' 日';
  return fmtDate(d) + ', ' + d.getFullYear();
}

/* 落地日：没填就按今天起算，否则整块清单会显示成“已逾期”。 */
function landingDate() {
  return parseDate(S.landing) || today();
}

/* 报到日：官方 9 月 1 日对晚到/补录的学生已经过去，
   这时按落地日顺延到第 4 天，避免整块清单全红。 */
function effectiveRegDate() {
  var land = landingDate();
  var reg = parseDate(S.regDate);
  if (!reg || reg < land) return addDays(land, 4);
  return reg;
}

function deadlineOf(task) {
  if (!task) return null;
  if (task.fixedDate) return parseDate(task.fixedDate);
  if (!task.deadline) return null;
  var base = null;
  if (task.deadline.from === 'registration') base = effectiveRegDate();
  else base = landingDate();
  if (!base) return null;
  return addDays(base, task.deadline.days || 0);
}
function daysLeft(task) {
  var dl = deadlineOf(task);
  if (!dl) return null;
  return daysBetween(today(), dl);
}

/* ---------------- derived status ---------------- */
function statusOf(id) {
  if (S.done[id]) return 'done';
  var task = taskById(id);
  if (!task) return 'available';
  var req = task.requires || [];
  for (var i = 0; i < req.length; i++) if (!S.done[req[i]]) return 'locked';
  return 'available';
}
function doneCount() {
  var n = 0;
  for (var id in S.done) if (S.done[id]) n++;
  return n;
}
function totalCount() { return D.tasks.length + S.custom.length; }

function scoreOf(task) {
  if (statusOf(task.id) !== 'available') return -999;
  var s = 3 * (task.urgency || 0) + 2 * (task.importance || 0);
  s += 2 * ((task.requires || []).length);
  var d = daysLeft(task);
  if (d !== null) {
    if (d < 0) s += 14;
    else if (d === 0) s += 10;
    else if (d <= 1) s += 8;
    else if (d <= 3) s += 5;
    else if (d <= 7) s += 2;
  }
  if (task.guard) s -= 1;
  return s;
}

/* ---------------- due chip ---------------- */
function dueChip(task) {
  var d = daysLeft(task);
  if (d === null) return { cls: 'pill--muted', text: t('tasks.noDue') };
  if (d < 0) return { cls: 'pill--danger', text: t('tasks.overdue', { n: Math.abs(d) }) };
  if (d === 0) return { cls: 'pill--danger', text: t('tasks.dueToday') };
  if (d === 1) return { cls: 'pill--warn', text: t('tasks.dueTomorrow') };
  if (d <= 5) return { cls: 'pill--warn', text: t('tasks.dueIn', { n: d }) };
  return { cls: 'pill--muted', text: fmtDate(deadlineOf(task)) };
}

function phaseLabel(task) {
  if (isCustom(task)) return { zh: '自建', en: 'Custom' };
  var map = {
    pre: { zh: '到校前', en: 'Before' },
    day1: { zh: '第 1 天', en: 'Day 1' },
    week1: { zh: '第 1 周', en: 'Week 1' },
    month1: { zh: '30 天内', en: 'Within 30 days' },
    asneeded: { zh: '按需', en: 'As needed' }
  };
  return map[task.phase] || { zh: '', en: '' };
}

/* ---------------- svg icons ---------------- */
var ICON = {
  check: '<svg class="icon" viewBox="0 0 24 24"><path d="M4 12.5l5 5L20 6.5"/></svg>',
  lock: '<svg class="icon icon--sm" viewBox="0 0 24 24"><rect x="4.5" y="10.5" width="15" height="10" rx="2.5"/><path d="M8 10.5V7.5a4 4 0 018 0v3"/></svg>',
  pin: '<svg class="icon icon--sm" viewBox="0 0 24 24"><path d="M12 21s7-6.1 7-11a7 7 0 10-14 0c0 4.9 7 11 7 11z"/><circle cx="12" cy="10" r="2.6"/></svg>',
  arrow: '<svg class="icon icon--sm" viewBox="0 0 24 24"><path d="M5 12h13"/><path d="M13 6l6 6-6 6"/></svg>',
  back: '<svg class="icon" viewBox="0 0 24 24"><path d="M15 5l-7 7 7 7"/></svg>',
  close: '<svg class="icon" viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18"/></svg>',
  alert: '<svg class="icon" viewBox="0 0 24 24"><path d="M12 3l9.5 17h-19L12 3z"/><path d="M12 9v5"/><path d="M12 17.2v.1"/></svg>',
  lang: '<svg class="icon icon--sm" viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M3.5 12h17"/><path d="M12 3a15 15 0 010 18a15 15 0 010-18z"/></svg>',
  search: '<svg class="icon" viewBox="0 0 24 24"><circle cx="11" cy="11" r="6.5"/><path d="M16 16l4.5 4.5"/></svg>',
  send: '<svg class="icon icon--sm" viewBox="0 0 24 24"><path d="M4 12l16-7-6 16-3-6-7-3z"/></svg>',
  phone: '<svg class="icon icon--sm" viewBox="0 0 24 24"><path d="M6 3.5h3l1.5 4-2 1.5a12 12 0 006.5 6.5l1.5-2 4 1.5v3a2 2 0 01-2.2 2A17 17 0 014 5.7 2 2 0 016 3.5z"/></svg>',
  clock: '<svg class="icon icon--sm" viewBox="0 0 24 24"><circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/></svg>',
  speaker: '<svg class="icon" viewBox="0 0 24 24"><path d="M4 9.5h3l4-3.5v12l-4-3.5H4z"/><path d="M15 9a4 4 0 010 6"/><path d="M17.5 6.5a8 8 0 010 11"/></svg>',
  card: '<svg class="icon icon--sm" viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="14" rx="2.5"/><path d="M3 9.5h18"/><path d="M7 14.5h4"/></svg>',
  list: '<svg class="icon" viewBox="0 0 24 24"><path d="M5 7h14M5 12h14M5 17h9"/></svg>',
  map: '<svg class="icon" viewBox="0 0 24 24"><path d="M9 4L3.5 6v14L9 18l6 2 5.5-2V4L15 6 9 4z"/><path d="M9 4v14M15 6v14"/></svg>',
  chat: '<svg class="icon" viewBox="0 0 24 24"><path d="M20 12a7.5 7.5 0 01-11 6.7L4 20l1.3-4.5A7.5 7.5 0 1120 12z"/></svg>',
  user: '<svg class="icon" viewBox="0 0 24 24"><circle cx="12" cy="8.5" r="3.6"/><path d="M4.5 20a7.5 7.5 0 0115 0"/></svg>',
  plus: '<svg class="icon" viewBox="0 0 24 24"><path d="M12 5v14M5 12h14"/></svg>',
  chevright: '<svg class="icon icon--sm" viewBox="0 0 24 24"><path d="M9 6l6 6-6 6"/></svg>',
  chevdown: '<svg class="icon icon--sm" viewBox="0 0 24 24"><path d="M6 9l6 6 6-6"/></svg>',
  help: '<svg class="icon icon--sm" viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M9.6 9.2a2.5 2.5 0 014.9.6c0 1.7-2.5 1.9-2.5 3.6"/><path d="M12 17.4v.1"/></svg>'
};

/* ---------------- screens ---------------- */
var ROOT = null;

var BOOTED = false;
function boot() {
  if (BOOTED) return;
  BOOTED = true;
  ROOT = document.getElementById('screen-root');
  document.addEventListener('click', onClick);
  document.addEventListener('submit', function (e) {
    if (e.target && e.target.getAttribute('data-act') === 'askform') {
      e.preventDefault();
      var inp = document.getElementById('ask-in');
      if (inp) ask(inp.value);
    }
  });
  window.addEventListener('online', render);
  window.addEventListener('offline', render);
  bootAsync();
}


async function bootAsync() {
  load();
  if (S.view === 'submit') S.view = 'tasks';
  try { S.lang = localStorage.getItem('swufe30-lang') || S.lang; } catch (e) {}
  normalizeZh(D);
  await loadContent();
  await loadGuidesAndTop();
  render();
}


async function loadGuidesAndTop() {
  if (!API) return;
  try { var g = await API.get('/guides'); GUIDES = (g && g.guides) || []; } catch (e) {}
  try { var t = await API.get('/ask/top?limit=20&lang=' + (S.lang || 'zh')); TOPQ = (t && t.items) || []; } catch (e) {}
}

async function loadContent() {
  if (!API) return;
  try {
    var results = await Promise.all([
      API.get('/tasks'),
      API.get('/places'),
      API.get('/phrases'),
      API.get('/guard/meta')
    ]);
    if (results[0] && results[0].tasks && results[0].tasks.length) D.tasks = results[0].tasks;
    if (results[1] && results[1].places && results[1].places.length) D.places = results[1].places;
    if (results[2] && results[2].phrases && results[2].phrases.length) D.phrases = results[2].phrases;
    if (results[3] && results[3].contacts) {
      D.guard = D.guard || {};
      D.guard.contacts = results[3].contacts;
      D.guard.links = results[3].links || {};
    }
    normalizeZh(D);
  } catch (e) {
    /* 离线/后端未就绪：沿用 data.js 内置内容兜底 */
  }
}


function render() {
  if (!S.lang) return renderLang();
  if (S.portal === 'student') return renderApp();
  renderPortal();
}


/* ---------- language ---------- */
function renderLang() {
  var html =
    '<div class="screen"><div class="splash">' +
      '<div class="splash__logo">' + LOGO_SVG + '</div>' +
      '<div class="splash__title">SWUFE<br>Landing 30</div>' +
      '<div class="splash__sub">' +
        '<b>柳林 / 光华校区 · 留学生落地 30 天自助服务包</b><br>' +
        '<span style="color:var(--faint)">Self-service kit for your first 30 days at Liulin &amp; Guanghua campuses</span>' +
      '</div>' +
      '<div class="langgrid">' +
        '<button class="langbtn" data-act="setlang" data-id="en">' +
          '<div style="width:42px;height:42px;border-radius:13px;background:var(--accent);display:grid;place-items:center;font-weight:800;color:var(--primary)">EN</div>' +
          '<div><div class="langbtn__native">English</div><div class="langbtn__sub">Continue in English</div></div>' +
        '</button>' +
        '<button class="langbtn" data-act="setlang" data-id="zh">' +
          '<div style="width:42px;height:42px;border-radius:13px;background:var(--warning);display:grid;place-items:center;font-weight:800;">中</div>' +
          '<div><div class="langbtn__native">中文</div><div class="langbtn__sub">继续使用中文</div></div>' +
        '</button>' +
      '</div>' +
      '<div class="mt24 tiny faint center">Students enter directly · Counselor sign-in<br>学生直接使用 · 辅导员登录上传资料</div>' +
    '</div></div>';
  ROOT.innerHTML = html;
}

/* ---------- login ---------- */


/* ---------- portal 首页 ---------- */
function renderPortal() {
  var zh = S.lang === 'zh';
  var cards = [
    { action: 'portalstudent', kind: 'student', icon: ICON.list,
      title: zh ? '学生端' : 'Student',
      sub: zh ? '30 天清单 · 校园地图 · 问答 · 中文卡' : '30-day checklist · Map · Q&A · Phrase cards' },
    { action: 'portalreview', kind: 'counselor', icon: ICON.card,
      title: zh ? '辅导员' : 'Counselor',
      sub: zh ? '登录后上传资料' : 'Sign in to upload materials' }
  ];
  var cardHtml = cards.map(function (c) {
    return '<button class="rolecard" data-act="' + c.action + '">' +
      '<span class="rolecard__ic rolecard__ic--' + c.kind + '">' + c.icon + '</span>' +
      '<span class="grow"><span class="rolecard__t">' + esc(c.title) + '</span>' +
      '<span class="rolecard__s">' + esc(c.sub) + '</span></span>' +
      '<span class="rolecard__go">' + ICON.arrow + '</span>' +
    '</button>';
  }).join('');

  var track = '';
  for (var i = 1; i <= 30; i++) track += '<i class="' + (i <= 10 ? 'on' : '') + '"></i>';

  var html =
    '<div class="screen"><div class="portal">' +
      '<div class="portal__hero">' +
        '<div class="portal__wm" aria-hidden="true">30</div>' +
        '<div class="portal__bar">' +
          '<div class="portal__logo">' + LOGO_SVG + '</div>' +
          '<div class="seg seg--dark">' +
            '<button data-act="setlang" data-id="en" class="' + (S.lang === 'en' ? 'on' : '') + '">EN</button>' +
            '<button data-act="setlang" data-id="zh" class="' + (S.lang === 'zh' ? 'on' : '') + '">中</button>' +
          '</div>' +
        '</div>' +
        '<h1 class="portal__title">' + (zh ? '落地 · SWUFE30' : 'Landing · SWUFE30') + '</h1>' +
        '<p class="portal__slogan">' + (zh ? '第一个 30 天，不再等人回微信' : 'Your first 30 days, answered.') + '</p>' +
        '<div class="portal__track" aria-hidden="true">' + track + '</div>' +
        '<div class="portal__meta">' + (zh ? '19 项待办 · 17 个地点 · 20 个高频问答' : '19 tasks · 17 places · 20 top answers') + '</div>' +
      '</div>' +
      '<div class="portal__body">' +
        '<div class="portal__hint">' + (zh ? '选择你的入口' : 'Choose your entry') + '</div>' +
        cardHtml +
        '<div class="tiny faint center" style="margin-top:18px">SWUFE30 v2.0 · ' + (zh ? '入学自助服务' : 'Student self-service') + '</div>' +
      '</div>' +
    '</div></div>';
  ROOT.innerHTML = html;
}

/* ---------- auth (login / register) ---------- */

async function doLogout() {
  S.portal = null;
  save();
  render();
}


/* ---------- app shell ---------- */
function renderApp() {
  var tabs = [
    { id: 'tasks', label: t('nav.tasks'), icon: ICON.list },
    { id: 'map', label: t('nav.map'), icon: ICON.map },
    { id: 'assistant', label: t('nav.ask'), icon: ICON.chat },
    { id: 'me', label: t('nav.me'), icon: ICON.user }
  ];

  var tabbar = tabs.map(function (x) {
    return '<button data-act="tab" data-id="' + x.id + '" class="' + (S.view === x.id ? 'on' : '') + '">' +
      x.icon + '<span>' + esc(x.label) + '</span></button>';
  }).join('');

  ROOT.innerHTML =
    '<div class="screen screen--app">' +
      '<div class="appbar">' +
        '<div class="appbar__row">' +
          '<div class="appbar__title" id="app-title"></div>' +
          '<div class="row gap8">' +
            '<div class="seg">' +
              '<button data-act="lang" data-id="en" class="' + (S.lang === 'en' ? 'on' : '') + '">EN</button>' +
              '<button data-act="lang" data-id="zh" class="' + (S.lang === 'zh' ? 'on' : '') + '">中</button>' +
            '</div>' +
            '<button class="iconbtn" data-act="help" aria-label="' + (S.lang === 'zh' ? '使用帮助' : 'Help') + '">' + ICON.help + '</button>' +
          '</div>' +
        '</div>' +
      '</div>' +
      (navigator.onLine === false ? '<div class="offline-bar">' + (S.lang === 'zh' ? '当前离线，上传资料暂不可查询' : 'Offline — uploaded materials are unavailable') + '</div>' : '') +
      '<div class="tabwrap" id="tabwrap"></div>' +
      '<nav class="tabbar">' + tabbar + '</nav>' +
    '</div>';

  renderTab();
}

function renderTab() {
  var wrap = $('#tabwrap');
  if (!wrap) return;
  var titles = {
    tasks: t('tasks.title'),
    map: t('map.title'),
    assistant: t('ask.title'),
    me: t('me.title'),
    submit: (S.lang === 'zh' ? '我的提交' : 'My submissions')
  };
  if (S.view === 'map') {
    var gs = S.mapCampus === 'guanghua';
    $('#app-title').textContent = S.lang === 'zh'
      ? (gs ? '光华校区' : '柳林校区')
      : (gs ? 'Guanghua Campus' : 'Liulin Campus');
  } else {
    $('#app-title').textContent = titles[S.view];
  }

  var html = '';
  if (S.view === 'tasks') html = viewTasks();
  else if (S.view === 'map') html = viewMap();
  else if (S.view === 'assistant') html = viewAssistant();

  else html = viewMe();

  wrap.innerHTML = '<div class="tabview">' + html + '</div>';
  if (S.view === 'assistant') {
    // 只有对话存在时才滚到底；空白页应停在顶部的办事指引
    wrap.scrollTop = S.chat.length ? wrap.scrollHeight : 0;
  } else {
    wrap.scrollTop = SCROLL[S.view] || 0;
  }

}
var SCROLL = {};
function rememberScroll() {
  var w = $('#tabwrap');
  if (w) SCROLL[S.view] = w.scrollTop;
}

/* ---------------- view: tasks ---------------- */
function viewTasks() {
  var all = D.tasks.concat(S.custom);
  var avail = [], locked = [], done = [];

  all.forEach(function (task) {
    var st = statusOf(task.id);
    if (st === 'done') done.push(task);
    else if (st === 'locked') locked.push(task);
    else avail.push(task);
  });

  avail.sort(function (a, b) { return scoreOf(b) - scoreOf(a); });
  done.sort(function (a, b) {
    var da = (S.done[a.id] && S.done[a.id].doneAt) || '';
    var db = (S.done[b.id] && S.done[b.id].doneAt) || '';
    return da < db ? 1 : -1;
  });

  var hero = avail[0];
  var out = '';

  /* hero */
  if (hero) {
    var chip = dueChip(hero);
    var dayN = dayOfStay();
    var track = '';
    var daynum = '';
    if (dayN !== null) {
      var cells = [];
      for (var di = 1; di <= 30; di++) cells.push('<i class="' + (di <= dayN ? 'on' : '') + '"></i>');
      track = '<div class="hero__track">' + cells.join('') + '</div>';
      daynum = '<div class="hero__daynum">' + (S.lang === 'zh' ? '第 ' + dayN + ' 天' : 'Day ' + dayN) + '<span>/ 30</span></div>';
    }
    out +=
      '<div class="hero">' +
        track +
        '<div class="hero__top"><div class="hero__eyebrow">' + esc(t('tasks.today')) + '</div>' + daynum + '</div>' +
        '<div class="hero__title">' + esc(tr(hero.title)) + '</div>' +
        '<div class="hero__meta">' + esc(tr(hero.summary)) + '</div>' +
        '<div class="row gap8 mt12" style="position:relative">' +
          '<span class="pill" style="background:rgba(255,255,255,.18);color:#fff">' + esc(chip.text) + '</span>' +
          (hero.placeIds && hero.placeIds.length ? '<span class="pill" style="background:rgba(255,255,255,.18);color:#fff">' + ICON.pin + ' ' + esc(tr(placeById(hero.placeIds[0]).name)) + '</span>' : '') +
        '</div>' +
        '<div class="hero__actions">' +
          '<button class="btn" data-act="task" data-id="' + hero.id + '">' + esc(t('tasks.open')) + ' ' + ICON.arrow + '</button>' +
          '<button class="btn btn--ghost" data-act="complete" data-id="' + hero.id + '">' + esc(t('tasks.markDone')) + '</button>' +
        '</div>' +
      '</div>';
  } else {
    out +=
      '<div class="card center" style="padding:26px 20px">' +
        '<div style="font-size:34px;margin-bottom:6px">✓</div>' +
        '<div class="bold">' + esc(t('tasks.emptyAll')) + '</div>' +
      '</div>';
  }

  /* counters */
  var nextDays = null;
  all.forEach(function (task) {
    if (statusOf(task.id) === 'done') return;
    var d = daysLeft(task);
    if (d !== null && d >= 0 && (nextDays === null || d < nextDays)) nextDays = d;
  });
  var overdue = 0;
  all.forEach(function (task) {
    if (statusOf(task.id) === 'done') return;
    var d = daysLeft(task);
    if (d !== null && d < 0) overdue++;
  });
  out +=
    '<div class="counters">' +
      '<div class="counter"><div class="counter__n">' + doneCount() + '<span style="font-size:12px;color:var(--faint)">/' + totalCount() + '</span></div><div class="counter__l">' + (S.lang === 'zh' ? '已完成' : 'Done') + '</div></div>' +
      '<div class="counter"><div class="counter__n ' + (overdue ? 'red' : '') + '">' + overdue + '</div><div class="counter__l">' + (S.lang === 'zh' ? '已逾期' : 'Overdue') + '</div></div>' +
      '<div class="counter"><div class="counter__n amber">' + (nextDays === null ? '—' : nextDays) + '</div><div class="counter__l">' + (S.lang === 'zh' ? '最近截止' : 'Next due in') + '</div></div>' +
    '</div>';

  /* progress */
  var pct = totalCount() ? Math.round(doneCount() / totalCount() * 100) : 0;
  out += '<div class="mt16"><div class="row" style="justify-content:space-between"><span class="small muted">' + esc(t('tasks.progress', { done: doneCount(), total: totalCount() })) + '</span><span class="small bold">' + pct + '%</span></div><div class="progressbar"><i style="width:' + pct + '%"></i></div></div>';

  /* 可用任务：按阶段分组，每阶段默认只显示 2 条，可展开 */
  var PHASES = [
    { id: 'pre', zh: '落地前', en: 'Before arrival' },
    { id: 'day1', zh: '第 1 天', en: 'Day 1' },
    { id: 'week1', zh: '第 1 周', en: 'Week 1' },
    { id: 'month1', zh: '30 天内', en: 'Within 30 days' },
    { id: 'asneeded', zh: '随时可办', en: 'Anytime' }
  ];
  var byPhase = {};
  avail.forEach(function (t) {
    var ph = t.phase || 'asneeded';
    (byPhase[ph] = byPhase[ph] || []).push(t);
  });

  PHASES.forEach(function (ph) {
    var list = byPhase[ph.id];
    if (!list || !list.length) return;
    var open = !!(S.openGroups && S.openGroups[ph.id]);
    var shown = open ? list : list.slice(0, 2);
    out += '<div class="sec"><div class="sec__head"><span class="sec__title">' +
      esc(S.lang === 'zh' ? ph.zh : ph.en) + '</span><span class="sec__count">' + list.length + '</span></div>';
    shown.forEach(function (task) { out += taskCard(task, 'available'); });
    if (list.length > 2) {
      out += '<button class="morebtn" data-act="phase" data-id="' + ph.id + '">' +
        (open
          ? (S.lang === 'zh' ? '收起' : 'Collapse')
          : (S.lang === 'zh' ? '展开其余 ' + (list.length - 2) + ' 项' : 'Show ' + (list.length - 2) + ' more')) +
        '</button>';
    }
    out += '</div>';
  });

  /* add custom */
  out += '<button class="btn btn--ghost btn--block mt8" data-act="addcustom" style="min-height:44px">+ ' + esc(t('tasks.custom')) + '</button>';

  /* 未解锁：折叠成一行 */
  if (locked.length) {
    out += '<div class="sec">' +
      '<button class="collapserow" data-act="togglelocked">' +
        '<span class="grow">' + esc(t('tasks.secLocked')) + ' · ' + locked.length + '</span>' +
        '<span class="tiny faint">' + (S.showLocked ? (S.lang === 'zh' ? '收起' : 'Hide') : (S.lang === 'zh' ? '展开' : 'Show')) + '</span>' +
        (S.showLocked ? ICON.chevdown : ICON.chevright) +
      '</button>';
    if (S.showLocked) locked.forEach(function (task) { out += taskCard(task, 'locked'); });
    out += '</div>';
  }

  /* 已完成：折叠成一行 */
  if (done.length) {
    out += '<div class="sec">' +
      '<button class="collapserow" data-act="toggledone">' +
        '<span class="grow">' + esc(t('tasks.secDone')) + ' · ' + done.length + '</span>' +
        '<span class="tiny faint">' + (S.showDone ? (S.lang === 'zh' ? '收起' : 'Hide') : (S.lang === 'zh' ? '展开' : 'Show')) + '</span>' +
        (S.showDone ? ICON.chevdown : ICON.chevright) +
      '</button>';
    if (S.showDone) done.forEach(function (task) { out += taskCard(task, 'done'); });
    out += '</div>';
  }

  return out;
}

function taskCard(task, st) {
  var chip = dueChip(task);
  var doneInfo = S.done[task.id];
  var stepsTotal = isCustom(task) ? 0 : (task.steps || []).length;
  var stepsDone = doneInfo && doneInfo.steps ? doneInfo.steps.length : 0;

  var cls = 'taskcard';
  if (st === 'locked') cls += ' taskcard--locked';
  if (st === 'done') cls += ' taskcard--done';
  if (st === 'available' && chip.cls === 'pill--danger') cls += ' taskcard--urgent';

  var why = '';
  if (st === 'locked') {
    var names = (task.requires || []).map(function (r) {
      var x = taskById(r);
      return x ? tr(x.title) : r;
    }).join(S.lang === 'zh' ? '、' : ', ');
    why = '<div class="taskcard__why">' + esc(t('tasks.lockedBy', { list: names })) + '</div>';
  }

  var meta = '';
  if (st !== 'done') meta += '<span class="pill ' + chip.cls + '">' + esc(chip.text) + '</span>';
  var ph = phaseLabel(task);
  if (ph[ S.lang === 'zh' ? 'zh' : 'en' ]) meta += '<span class="pill pill--muted">' + esc(ph[S.lang === 'zh' ? 'zh' : 'en']) + '</span>';
  if (stepsTotal) meta += '<span class="pill pill--line">' + esc(t('tasks.steps', { done: stepsDone, total: stepsTotal })) + '</span>';
  if (task.guard) meta += '<span class="pill pill--danger">' + (S.lang === 'zh' ? '官方渠道' : 'Official only') + '</span>';

  var box = st === 'done' ? ICON.check : (st === 'locked' ? ICON.lock : '');

  return '<button class="' + cls + '" data-act="task" data-id="' + esc(task.id) + '">' +
      '<span class="taskcard__box">' + box + '</span>' +
      '<span class="grow">' +
        '<span class="taskcard__title" style="display:block">' + esc(tr(task.title)) + '</span>' +
        (meta ? '<span class="taskcard__meta">' + meta + '</span>' : '') +
        why +
      '</span>' +
    '</button>';
}

/* ---------------- task detail ---------------- */
function openTask(id) {
  var task = taskById(id);
  if (!task) return;
  var st = statusOf(id);
  var doneInfo = S.done[id] || { steps: [] };
  var stepsDone = doneInfo.steps || [];
  var chip = dueChip(task);

  var places = (task.placeIds || []).map(function (pid) {
    var p = placeById(pid);
    return p ? '<button class="chip" data-act="place" data-id="' + pid + '">' + ICON.pin + esc(tr(p.name)) + '</button>' : '';
  }).join('');

  var html = '';

  if (task.guard) html += guardBlock(task.guard, true);

  if (st === 'locked') {
    var names = (task.requires || []).map(function (r) {
      var x = taskById(r); return x ? tr(x.title) : r;
    }).join(S.lang === 'zh' ? '、' : ', ');
    html += '<div class="notice notice--warn mt12">' + ICON.lock + '<div>' + esc(t('detail.locked', { list: names })) + '</div></div>';
  }

  html += '<div class="card mt12" style="padding:14px 16px">' +
      '<div class="row gap8" style="flex-wrap:wrap">' +
        '<span class="pill ' + chip.cls + '">' + esc(chip.text) + '</span>' +
        (task.appliesTo ? '<span class="pill pill--line">' + esc(t('detail.applies')) + ': ' + esc(tr(task.appliesTo)) + '</span>' : '') +
      '</div>' +
    '</div>';

  /* steps */
  if (task.steps && task.steps.length) {
    html += '<div class="sec"><div class="sec__head"><span class="sec__title">' + esc(t('detail.steps')) + '</span><span class="sec__count">' + stepsDone.length + '/' + task.steps.length + '</span></div>';
    html += '<div class="card" style="padding:4px 16px">';
    task.steps.forEach(function (step, i) {
      var isDone = stepsDone.indexOf(i) >= 0;
      html += '<div class="step ' + (isDone ? 'step--done' : '') + '">' +
        '<button class="step__n" data-act="step" data-id="' + id + '" data-val="' + i + '" style="border:0">' + (isDone ? '✓' : (i + 1)) + '</button>' +
        '<div class="grow">' +
          '<div class="step__t" data-act="step" data-id="' + id + '" data-val="' + i + '">' + esc(tr(step.text)) + '</div>' +
          '<div class="step__sub">' +
            (step.where ? '<div class="step__kv"><b>' + esc(t('detail.where')) + '</b><span>' + esc(tr(step.where)) + '</span></div>' : '') +
            (step.bring ? '<div class="step__kv"><b>' + esc(t('detail.bring')) + '</b><span>' + esc(tr(step.bring)) + '</span></div>' : '') +
          '</div>' +
          (step.confirm ? '<div class="step__confirm">✓ ' + esc(t('detail.confirm')) + ': ' + esc(tr(step.confirm)) + '</div>' : '') +
          (step.placeId ? '<div class="mt8"><button class="chip" data-act="place" data-id="' + step.placeId + '">' + ICON.pin + esc(tr(placeById(step.placeId).name)) + '</button></div>' : '') +
          (step.cardId ? '<div class="mt8"><button class="chip" data-act="card" data-id="' + step.cardId + '">' + ICON.card + esc(t('detail.card')) + '</button></div>' : '') +
        '</div>' +
      '</div>';
    });
    html += '</div><div class="tiny faint mt8" style="text-align:center">' + esc(t('detail.markStep')) + '</div></div>';
  }

  /* tips */
  if (task.tips && task.tips.length) {
    html += '<div class="sec"><div class="sec__head"><span class="sec__title">' + (S.lang === 'zh' ? '提示' : 'Good to know') + '</span></div>';
    task.tips.forEach(function (tip) {
      html += '<div class="notice notice--info" style="margin-bottom:8px">' + ICON.alert + '<div>' + esc(tr(tip)) + '</div></div>';
    });
    html += '</div>';
  }

  /* places */
  if (places) {
    html += '<div class="sec"><div class="sec__head"><span class="sec__title">' + esc(t('detail.where')) + '</span></div><div class="chips">' + places + '</div></div>';
  }

  /* discrepancy */
  var dis = (D.discrepancies || []).filter(function (x) { return x.taskId === id; });
  if (dis.length) {
    html += '<div class="sec"><div class="sec__head"><span class="sec__title">' + esc(t('detail.discrepancy')) + '</span></div>';
    dis.forEach(function (d) {
      html += '<div class="card card--flat" style="margin-bottom:8px">' +
        '<div class="small bold">' + esc(tr(d.field)) + '</div>' +
        '<div class="mt8 stack gap6">' +
          d.values.map(function (v) {
            return '<div class="row gap8"><span class="pill pill--muted">' + esc(v.source.doc) + (v.source.page ? ' p.' + v.source.page : '') + '</span><span class="small">' + esc(tr(v.text)) + '</span></div>';
          }).join('') +
        '</div>' +
        '<div class="small mt8" style="color:var(--primary)">→ ' + esc(tr(d.advice)) + '</div>' +
      '</div>';
    });
    html += '<div class="tiny faint">' + esc(t('detail.discrepancySub')) + '</div></div>';
  }

  /* source */
  if (task.source) {
    html += '<div class="source">' + esc(t('detail.source')) + ': ' + esc(task.source.doc) +
      (task.source.page ? ' · p.' + task.source.page : '') +
      (task.source.verifiedAt ? ' · ' + esc(t('detail.updated', { date: task.source.verifiedAt })) : '') +
      '</div>';
  }

  var phraseId = phraseForTask(id);
  var foot =
    '<button class="btn btn--ghost" data-act="card" data-id="' + (phraseId || '') + '" data-place="' + ((task.placeIds && task.placeIds[0]) || '') + '">' + ICON.card + ' ' + esc(t('detail.card')) + '</button>' +
    (isCustom(task) || !task.guard
      ? '<button class="btn grow" data-act="complete" data-id="' + id + '">' + (st === 'done' ? esc(t('tasks.reopen')) : esc(t('tasks.markDone'))) + '</button>'
      : '<button class="btn grow" data-act="place" data-id="' + ((task.placeIds && task.placeIds[0]) || 'office206') + '">' + esc(t('detail.contact')) + ' ' + ICON.arrow + '</button>');

  var panel = document.createElement('div');
  panel.className = 'detail';
  panel.id = 'detail-panel';
  panel.innerHTML =
    '<div class="topbar" style="background:var(--bg)">' +
      '<button class="iconbtn" data-act="closedetail">' + ICON.back + '</button>' +
      '<div class="grow"></div>' +
    '</div>' +
    '<div class="detail__body">' +
      '<div class="small muted">' + esc(phaseLabel(task)[S.lang === 'zh' ? 'zh' : 'en']) + '</div>' +
      '<h1>' + esc(tr(task.title)) + '</h1>' +
      '<p class="muted" style="margin:0 0 4px;font-size:14px">' + esc(tr(task.summary)) + '</p>' +
      html +
    '</div>' +
    '<div class="detail__foot">' + foot + '</div>';

  var old = document.getElementById('detail-panel');
  if (old) old.remove();
  document.body.appendChild(panel);
}

function closeDetail() {
  var p = document.getElementById('detail-panel');
  if (p) p.remove();
}

/* ---------------- view: map ---------------- */
var MAP_IMAGES = { liulin: 'map.png', guanghua: 'map-guanghua.webp' };

function viewMap() {
  var cur = (S.mapCampus === 'guanghua') ? 'guanghua' : 'liulin';
  var out = '';
  out += '<p class="small muted" style="margin:0 0 12px">' + esc(t('map.sub')) + '</p>';

  /* campus switcher */
  out += '<div class="campusseg">' +
    '<button data-act="mapcampus" data-id="liulin" class="' + (cur === 'liulin' ? 'on' : '') + '">' +
      (S.lang === 'zh' ? '柳林校区' : 'Liulin') + '</button>' +
    '<button data-act="mapcampus" data-id="guanghua" class="' + (cur === 'guanghua' ? 'on' : '') + '">' +
      (S.lang === 'zh' ? '光华校区' : 'Guanghua') + '</button>' +
  '</div>';

  var onMap = D.places.filter(function (p) { return p.campus === cur && p.coords; });

  out += '<div class="mapbox" id="mapbox">' +
    '<img id="mapimg" src="' + MAP_IMAGES[cur] + '" alt="' + (cur === 'guanghua' ? 'Guanghua Campus map' : 'Liulin Campus map') + '">' +
    onMap.map(function (p) { return hotspot(p); }).join('') +
  '</div>';

  out += '<div class="maplegend">' +
    '<span><i class="dot" style="background:var(--primary)"></i>' + esc(t('map.legendTask')) + '</span>' +
    '<span><i class="dot" style="background:#b7791f"></i>' + esc(t('map.legendSensitive')) + '</span>' +
    '<span><i class="dot" style="background:#8fae9b"></i>' + esc(t('map.legendDone')) + '</span>' +
    '<span><i class="dot" style="background:#fff;box-shadow:0 0 0 1px var(--line)"></i>' + esc(t('map.legendPlace')) + '</span>' +
  '</div>';

  /* 未画在当前地图上的地点：另一个校区 + 校外（无内嵌图，可外部导航） */
  var off = D.places.filter(function (p) { return !(p.campus === cur && p.coords); });
  out += '<div class="sec"><div class="sec__head"><span class="sec__title">' + (S.lang === 'zh' ? '其他地点' : 'Other locations') + '</span><span class="sec__count">' + off.length + '</span></div>' +
    '<p class="small faint" style="margin:0 0 10px">' + (S.lang === 'zh' ? '点开地点后可「在地图打开」导航。' : 'Open a place to navigate via an external map.') + '</p>';
  off.forEach(function (p) {
    out += '<button class="taskcard" data-act="place" data-id="' + p.id + '" style="margin-bottom:8px">' +
      '<span class="taskcard__box" style="border:0;background:var(--accent);color:var(--primary)">' + ICON.pin + '</span>' +
      '<span class="grow"><span class="taskcard__title" style="display:block">' + esc(tr(p.name)) + '</span>' +
      '<span class="taskcard__meta"><span class="pill pill--muted">' + (p.campus === 'guanghua' ? (S.lang === 'zh' ? '光华校区' : 'Guanghua Campus') : p.campus === 'liulin' ? (S.lang === 'zh' ? '柳林校区' : 'Liulin Campus') : (S.lang === 'zh' ? '校外' : 'Off campus')) + '</span>' +
      (p.taskIds && p.taskIds.length ? '<span class="pill pill--line">' + p.taskIds.length + ' ' + (S.lang === 'zh' ? '项任务' : 'tasks') + '</span>' : '') +
      '</span></span></button>';
  });
  out += '</div>';

  /* task pins list */
  var withTasks = D.places.filter(function (p) {
    return (p.taskIds || []).some(function (id) {
      return statusOf(id) !== 'done';
    });
  });
  out += '<div class="sec"><div class="sec__head"><span class="sec__title">' + (S.lang === 'zh' ? '按地点看任务' : 'Tasks by place') + '</span></div>';
  withTasks.forEach(function (p) {
    var ids = (p.taskIds || []).filter(function (id) { return statusOf(id) !== 'done'; });
    out += '<button class="taskcard" data-act="place" data-id="' + p.id + '" style="margin-bottom:8px">' +
      '<span class="taskcard__box" style="border:0;background:' + (p.campus === 'liulin' ? 'var(--primary)' : '#b7791f') + ';color:#fff">' + ICON.pin + '</span>' +
      '<span class="grow"><span class="taskcard__title" style="display:block">' + esc(tr(p.name)) + '</span>' +
      '<span class="taskcard__meta">' + ids.map(function (id) {
        var task = taskById(id);
        return '<span class="pill pill--line">' + esc(tr(task.title)) + '</span>';
      }).join('') + '</span></span></button>';
  });
  if (!withTasks.length) out += '<div class="empty">' + esc(t('tasks.emptyAll')) + '</div>';
  out += '</div>';

  setTimeout(bindMapImage, 0);
  return out;
}

function hotspot(p) {
  var ids = p.taskIds || [];
  var hasDone = ids.some(function (id) { return statusOf(id) === 'done'; });
  var hasOpen = ids.some(function (id) { return statusOf(id) === 'available'; });
  var hasGuard = ids.some(function (id) { var x = taskById(id); return x && x.guard; });
  var cls = 'hotspot';
  if (!ids.length) cls += ' hotspot--dot';
  else if (hasGuard) cls += ' hotspot--sensitive';
  else if (hasDone && !hasOpen) cls += ' hotspot--done';
  else cls += ' hotspot--task';
  var icon = ids.length ? (hasGuard ? '!' : (hasDone && !hasOpen ? '✓' : String(ids.length))) : '';
  return '<button class="' + cls + '" style="left:' + p.coords.x + '%;top:' + p.coords.y + '%" data-act="place" data-id="' + p.id + '" title="' + esc(tr(p.name)) + '">' +
    (hasOpen && !hasGuard ? '<span class="hotspot__ring"></span>' : '') +
    '<span style="position:relative">' + icon + '</span></button>';
}

function bindMapImage() {
  var img = document.getElementById('mapimg');
  if (!img) return;
  img.addEventListener('error', function () {
    var box = document.getElementById('mapbox');
    if (box) {
      box.innerHTML = '<div class="empty" style="background:#fff">' + esc(t('map.imageFail')) + '</div>';
    }
  });
}

/* ---------------- place sheet ---------------- */
function taskCountLabel(n) {
  if (S.lang === 'zh') return '此地有 ' + n + ' 项任务';
  return n + (n === 1 ? ' task here' : ' tasks here');
}
function openPlace(id) {
  var p = placeById(id);
  if (!p) return;
  closeSheet();

  var tasks = (p.taskIds || []).map(taskById).filter(Boolean);
  var phrase = phraseForPlace(id);

  var notes = (D.notes || []).filter(function (n) { return n.placeId === id; })
    .concat((S.notes[id] || []).map(function (n) { return { author: n.author, text: { zh: n.text, en: n.text }, mine: true }; }));

  var html = '';
  html += '<div class="row gap8" style="flex-wrap:wrap">' +
    '<span class="pill ' + (p.campus === 'liulin' ? '' : 'pill--warn') + '">' +
      (S.lang === 'zh'
        ? (p.campus === 'liulin' ? '柳林校区' : p.campus === 'guanghua' ? '光华校区' : '校外')
        : (p.campus === 'liulin' ? 'Liulin Campus' : p.campus === 'guanghua' ? 'Guanghua Campus' : 'Off campus')) +
    '</span>' +
    (p.taskIds && p.taskIds.length ? '<span class="pill pill--line">' + esc(taskCountLabel(p.taskIds.length)) + '</span>' : '') +
  '</div>';

  html += '<h2 style="font-size:22px;margin:10px 0 8px;letter-spacing:-.02em">' + esc(tr(p.name)) + '</h2>';

  if (p.hours) html += '<div class="row gap8 small muted" style="margin-bottom:4px">' + ICON.clock + esc(tr(p.hours)) + '</div>';
  if (p.phone) html += '<a class="row gap8 small" href="tel:' + esc(p.phone.replace(/\s/g, '')) + '" style="margin-bottom:4px;text-decoration:none">' + ICON.phone + esc(p.phone) + '</a>';

  if (p.tips && p.tips.length) {
    html += '<div class="mt12">';
    p.tips.forEach(function (tip) {
      html += '<div class="notice notice--info" style="margin-bottom:8px">' + ICON.alert + '<div>' + esc(tr(tip)) + '</div></div>';
    });
    html += '</div>';
  }

  if (tasks.length) {
    html += '<div class="sec"><div class="sec__head"><span class="sec__title">' + esc(t('map.tasks')) + '</span></div>';
    tasks.forEach(function (task) {
      var st = statusOf(task.id);
      html += '<button class="taskcard" data-act="task" data-id="' + task.id + '" style="margin-bottom:8px">' +
        '<span class="taskcard__box">' + (st === 'done' ? ICON.check : '') + '</span>' +
        '<span class="grow"><span class="taskcard__title" style="display:block">' + esc(tr(task.title)) + '</span>' +
        '<span class="taskcard__meta"><span class="pill ' + dueChip(task).cls + '">' + esc(dueChip(task).text) + '</span></span></span></button>';
    });
    html += '</div>';
  }

  /* notes wall */
  html += '<div class="sec"><div class="sec__head"><span class="sec__title">' + esc(t('map.wall')) + '</span><span class="sec__count">' + notes.length + '</span></div>';
  if (!notes.length) html += '<div class="small faint" style="padding:6px 2px">' + esc(t('map.wallEmpty')) + '</div>';
  notes.forEach(function (n) {
    html += '<div class="card card--flat" style="margin-bottom:8px;padding:12px 14px">' +
      '<div class="small">' + esc(tr(n.text)) + '</div>' +
      '<div class="tiny faint mt4">— ' + esc(n.author || (S.lang === 'zh' ? '同学' : 'A student')) + (n.mine ? ' · ' + (S.lang === 'zh' ? '本机' : 'this phone') : '') + '</div>' +
    '</div>';
  });
  html += '<div class="row gap8 mt8"><input class="field" id="note-in" maxlength="120" placeholder="' + esc(t('map.notePh')) + '" style="min-height:42px;font-size:14px">' +
    '<button class="btn btn--sm" data-act="postnote" data-id="' + id + '">' + esc(t('map.post')) + '</button></div>';
  html += '<div class="tiny faint mt4">' + esc(t('map.wallNote')) + '</div></div>';

  html += '<div class="row gap8 mt16">' +
    '<button class="btn btn--ghost grow" data-act="card" data-id="' + (phrase ? phrase.id : '') + '" data-place="' + id + '">' + ICON.card + ' ' + esc(t('map.card')) + '</button>' +
    '<a class="btn grow" id="nav-link" data-place-id="' + id + '" href="' + mapUrl(p) + '" target="_blank" rel="noopener">' + ICON.pin + ' ' + esc(t('map.nav')) + '</a>' +
  '</div>' +
  '<div class="row gap8 mt8" style="justify-content:flex-end">' +
    '<span class="tiny faint">' + (S.lang === 'zh' ? '地图服务：' : 'Map: ') + '</span>' + mapProviderSeg() +
  '</div>';

  var root = document.getElementById('sheet-root');
  root.innerHTML = '<div class="sheet-mask" data-act="closesheet"><div class="sheet" data-stop="1"><div class="sheet__grip"></div>' + html + '</div></div>';
}

function cleanPlaceName(p) {
  var name = (p.name && (p.name.zh || p.name.en)) || '';
  // 去掉我们自己的说明性后缀：「校车点（往返柳林）」→「校车点」
  return String(name)
    .replace(/（[^）]*）/g, '')
    .replace(/\([^)]*\)/g, '')
    .replace(/[·・]\s*.*$/, '')
    .trim();
}
function mapQuery(p) {
  // 优先用后端给的策展搜索词（真实可解析的地名）
  if (p.mapQuery) return p.mapQuery;
  var short = p.campus === 'guanghua' ? '光华校区'
    : p.campus === 'liulin' ? '柳林校区' : '';
  var campus = short ? '西南财经大学' + short : '';
  var name = cleanPlaceName(p);
  // 避免「西南财经大学光华校区 光华校区」这种重复
  if (short && name.indexOf(short) === 0) name = name.slice(short.length).trim();
  if (!name) return campus;
  if (campus && name.indexOf('西南财经大学') !== 0) return campus + ' ' + name;
  return name;
}
function mapUrl(p) {
  var q = mapQuery(p);
  var enc = encodeURIComponent(q);
  var prov = S.mapProvider || 'amap';
  if (prov === 'baidu') return 'https://map.baidu.com/search?querytype=s&wd=' + enc;
  if (prov === 'apple') return 'https://maps.apple.com/?q=' + enc;
  return 'https://uri.amap.com/search?keyword=' + enc + '&city=' + encodeURIComponent('成都');
}
function mapProviderSeg() {
  var provs = [
    { id: 'amap', zh: '高德', en: 'Amap' },
    { id: 'apple', zh: '苹果', en: 'Apple' },
    { id: 'baidu', zh: '百度', en: 'Baidu' }
  ];
  return '<div class="seg">' + provs.map(function (p) {
    return '<button data-act="mapprov" data-id="' + p.id + '" class="' + ((S.mapProvider || 'amap') === p.id ? 'on' : '') + '">' + (S.lang === 'zh' ? p.zh : p.en) + '</button>';
  }).join('') + '</div>';
}

function closeSheet() {
  var root = document.getElementById('sheet-root');
  if (root) root.innerHTML = '';
}

/* ---------------- phrase helpers ---------------- */
function phraseForPlace(placeId) {
  for (var i = 0; i < D.phrases.length; i++) if (D.phrases[i].placeId === placeId) return D.phrases[i];
  return null;
}
function phraseForTask(taskId) {
  for (var i = 0; i < D.phrases.length; i++) if (D.phrases[i].taskId === taskId) return D.phrases[i];
  return null;
}
function genericPhrase(placeId) {
  var p = placeId ? placeById(placeId) : null;
  if (!p) {
    return { zh: '你好,我是西南财经大学的新生,需要帮助。请问可以帮我一下吗?', pinyin: 'Nǐ hǎo, wǒ shì Xīnán Cáijīng Dàxué de xīnshēng, xūyào bāngzhù. Qǐngwèn kěyǐ bāng wǒ yíxià ma?', en: 'Hello, I am a new SWUFE student and I need help. Could you help me?' };
  }
  return {
    zh: '你好,请问' + p.name.zh + '怎么走?',
    pinyin: 'Nǐ hǎo, qǐngwèn ' + p.name.zh + ' zěnme zǒu?',
    en: 'Hello, how do I get to the ' + p.name.en + '?'
  };
}

function openCard(phraseId, placeId) {
  var ph = phraseId ? D.phrases.filter(function (x) { return x.id === phraseId; })[0] : null;
  if (!ph) ph = phraseForPlace(placeId) || genericPhrase(placeId);

  var root = document.getElementById('card-root');
  root.innerHTML =
    '<div class="cardscreen">' +
      '<div class="cardscreen__bar">' +
        '<div class="tiny" style="color:rgba(255,255,255,.55);letter-spacing:.12em;text-transform:uppercase">' + esc(t('card.title')) + '</div>' +
        '<button class="cardscreen__close" data-act="closecard">' + ICON.close + '</button>' +
      '</div>' +
      '<div class="zhbig">' + esc(ph.zh) + '</div>' +
      '<div>' +
        '<div class="pinyin">' + esc(ph.pinyin) + '</div>' +
        '<div class="gloss">' + esc(ph.en) + '</div>' +
      '</div>' +
      '<div class="tiny" style="color:rgba(255,255,255,.35);margin:18px 0 14px">' + esc(t('card.hint')) + '</div>' +
      '<div class="cardscreen__foot">' +
        '<button class="btn" data-act="speak" data-id="' + esc(ph.zh) + '">' + ICON.speaker + ' ' + esc(t('card.speak')) + '</button>' +
        '<button class="btn btn--solid" data-act="closecard">' + esc(t('card.close')) + '</button>' +
      '</div>' +
    '</div>';
}

function closeCard() {
  var root = document.getElementById('card-root');
  if (root) root.innerHTML = '';
}
function speak(text) {
  try {
    if (!window.speechSynthesis) return toast(S.lang === 'zh' ? '此设备不支持朗读' : 'Speech is not available here');
    window.speechSynthesis.cancel();
    var u = new SpeechSynthesisUtterance(text);
    u.lang = 'zh-CN';
    u.rate = 0.85;
    var voices = window.speechSynthesis.getVoices();
    for (var i = 0; i < voices.length; i++) {
      if (/zh|Chinese/i.test(voices[i].lang) || /Chinese/i.test(voices[i].name)) { u.voice = voices[i]; break; }
    }
    window.speechSynthesis.speak(u);
  } catch (e) {}
}

/* ---------------- guard ---------------- */
function guardScan(query) {
  var rules = D.guard.intentRules;
  for (var i = 0; i < rules.length; i++) {
    for (var j = 0; j < rules[i].re.length; j++) {
      if (rules[i].re[j].test(query)) return rules[i].cat;
    }
  }
  return null;
}

function guardBlock(cat, compact) {
  var c = D.guard.categories[cat];
  if (!c) return '';
  var links = D.guard.links[cat] || [];
  var contacts = D.guard.contacts[cat] || [];

  var html = '<div class="guardcard">' +
    '<div class="guardcard__head">' + ICON.alert +
      '<div><div class="bold small">' + esc(c.label[S.lang === 'zh' ? 'zh' : 'en']) + '</div>' +
      '<div class="tiny" style="opacity:.8">' + esc(t('ask.guard')) + '</div></div>' +
    '</div>' +
    '<div class="guardcard__body">' +
      '<p>' + esc(c.intro[S.lang === 'zh' ? 'zh' : 'en']) + '</p>';

  if (links.length) {
    html += '<div class="tiny bold muted" style="margin:2px 0 6px">' + esc(t('detail.official')) + '</div>';
    links.forEach(function (l) {
      html += '<a class="linkrow" href="' + esc(l.href) + '" target="_blank" rel="noopener">' +
        '<span class="linkrow__ic">' + ICON.arrow + '</span>' +
        '<span class="grow small">' + esc(tr(l.label)) + '<div class="tiny faint">' + esc(l.href.replace(/^https?:\/\//, '')) + '</div></span></a>';
    });
    html += '<div class="tiny faint" style="margin-bottom:10px">' + esc(t('detail.officialNote')) + '</div>';
  }

  html += '<div class="tiny bold muted" style="margin:2px 0 6px">' + esc(t('detail.contact')) + '</div>';
  contacts.forEach(function (p, idx) {
    if (p.phone) {
      html += '<a class="linkrow" href="tel:' + esc(p.phone.replace(/\s/g, '')) + '">' +
        '<span class="linkrow__ic">' + ICON.phone + '</span>' +
        '<span class="grow small">' + esc(tr(p.name)) + '</span>' +
        '<span class="small bold" style="color:var(--primary)">' + esc(p.phone) + '</span></a>';
    } else {
      html += '<div class="linkrow" style="opacity:.8">' +
        '<span class="linkrow__ic" style="background:#f1f3f0;color:var(--faint)">' + ICON.user + '</span>' +
        '<span class="grow small">' + esc(tr(p.name)) + '<div class="tiny faint">' + esc(t('detail.pending')) + '</div></span></div>';
    }
  });

  html += '</div></div>';
  return html;
}

/* ---------------- search ---------------- */
function norm(s) {
  return String(s || '').toLowerCase().replace(/[\s,，。！？?!、.;:：'"“”‘’()（）\-_/\\]+/g, '');
}
function tokenize(s) {
  return String(s || '').toLowerCase().split(/[^a-z0-9]+/).filter(function (w) {
    return w.length > 1 && STOP.indexOf(w) < 0;
  });
}
function bigrams(s) {
  var cjk = String(s || '').replace(/[^一-龥]/g, '');
  var out = [];
  for (var i = 0; i < cjk.length - 1; i++) out.push(cjk.slice(i, i + 2));
  return out;
}

function searchKb(query) {
  var qn = norm(query);
  var qTokens = tokenize(query);
  var qBi = bigrams(query);
  var qBiSet = {};
  qBi.forEach(function (b) { qBiSet[b] = 1; });

  var scored = D.kb.map(function (entry) {
    var s = 0;
    var zhText = [entry.q.zh, entry.a.zh].concat(entry.aliases || [], entry.keywords || []).join(' ');
    var enText = [entry.q.en, entry.a.en].concat(entry.aliases || [], entry.keywords || []).join(' ').toLowerCase();
    var zhNorm = norm(zhText);
    var enNorm = norm(enText);

    /* alias exact-ish */
    (entry.aliases || []).forEach(function (a) {
      var an = norm(a);
      if (!an) return;
      if (qn === an) s = Math.max(s, 18);
      else if (qn.indexOf(an) >= 0 || an.indexOf(qn) >= 0 && qn.length >= 2) s = Math.max(s, 13);
    });

    /* title substring */
    if (qn.length >= 2 && zhNorm.indexOf(qn) >= 0) s = Math.max(s, 11);
    if (qn.length >= 3 && enNorm.indexOf(qn) >= 0) s = Math.max(s, 10);

    /* english token overlap */
    var hits = 0;
    qTokens.forEach(function (w) {
      if (enNorm.indexOf(w) >= 0) hits++;
    });
    s += Math.min(12, hits * 3);

    /* chinese bigram overlap */
    var bHits = 0;
    qBi.forEach(function (b) {
      if (zhNorm.indexOf(b) >= 0) bHits++;
    });
    s += Math.min(14, bHits * 2);

    return { entry: entry, score: s };
  });

  scored.sort(function (a, b) { return b.score - a.score; });
  return scored;
}

function answerCanvas(query) {
  /* layer 1 — intent */
  var cat = guardScan(query);
  if (cat) return { type: 'guard', cat: cat };

  var res = searchKb(query);
  var best = res[0];

  /* layer 2 — output check */
  if (!best || best.score < 9) {
    return { type: 'nomatch', alts: res.slice(0, 3).filter(function (x) { return x.score >= 5; }) };
  }
  if (best.entry.guard) return { type: 'guard', cat: best.entry.guard, entry: best.entry };
  if (!best.entry.source) return { type: 'guard', cat: 'safety' };

  return { type: 'answer', entry: best.entry, related: res.slice(1, 4).filter(function (x) { return x.score >= 7 && !x.entry.guard; }) };
}

/* ---------------- view: assistant ---------------- */
function viewAssistant() {
  var out = '';
  out += '<div class="ask"><form class="ask__box" data-act="askform">' +
    ICON.search +
    '<input id="ask-in" placeholder="' + esc(t('ask.ph')) + '" autocomplete="off">' +
    '<button type="submit">' + ICON.send + '</button>' +
    '</form><div class="tiny faint mt4" style="margin-left:4px">' + esc(t('ask.local')) + '</div></div>';

  if (!S.chat.length) {
    /* 图文办事指引（来自学校官方 PDF） */
    if (GUIDES.length) {
      out += '<div class="sec"><div class="sec__head"><span class="sec__title">' +
        (S.lang === 'zh' ? '图文办事指引' : 'Step-by-step guides') +
        '</span><span class="sec__count">' + GUIDES.length + '</span></div>' +
        '<div class="guidegrid">' + GUIDES.map(guideCard).join('') + '</div></div>';
    }

    /* 动态高频问题 Top 20 */
    if (TOPQ.length) {
      out += '<div class="sec"><div class="sec__head"><span class="sec__title">' +
        (S.lang === 'zh' ? '高频问题 Top ' + TOPQ.length : 'Top ' + TOPQ.length + ' questions') +
        '</span><span class="sec__count">' + (S.lang === 'zh' ? '常见办事问题' : 'Common procedures') + '</span></div>' +
        '<div class="toplist">' + TOPQ.map(function (it, i) { return topItem(it, i); }).join('') + '</div></div>';
    } else {
      out += '<div class="mt16"><div class="small muted" style="margin-bottom:8px">' + esc(t('ask.suggest')) + '</div>' +
        '<div class="sugg">' +
        suggestList().map(function (q) { return '<button data-act="quickask" data-id="' + esc(q.id) + '">' + esc(tr(q.q)) + '</button>'; }).join('') +
        '</div></div>';
    }
  } else {
    out += '<div class="row mt8" style="justify-content:flex-end">' +
      '<button class="pill pill--line" data-act="clearchat">' + (S.lang === 'zh' ? '‹ 返回指引与高频问题' : '‹ Back to guides') + '</button></div>';
  }

  S.chat.forEach(function (m) { out += renderMsg(m); });

  return out;
}

function guideCard(g) {
  return '<button class="guidecard" data-act="guide" data-id="' + esc(g.id) + '">' +
    (g.cover
      ? '<span class="guidecard__img" style="background-image:url(' + esc(g.cover) + ')"></span>'
      : '<span class="guidecard__img guidecard__img--ph">' + ICON.list + '</span>') +
    '<span class="guidecard__body">' +
      '<span class="guidecard__t">' + esc(tr(g.title)) + '</span>' +
      '<span class="guidecard__s">' + esc(tr(g.summary)) + '</span>' +
    '</span></button>';
}

function topItem(it, i) {
  return '<button class="topitem" data-act="askq" data-q="' + esc(it.query) + '">' +
    '<span class="topitem__n">' + (i + 1) + '</span>' +
    '<span class="grow ellipsis">' + esc(it.query) + '</span>' +
    (it.count ? '<span class="pill pill--muted">' + it.count + '</span>' : '') +
    '</button>';
}

function openGuide(id) {
  var g = null;
  for (var i = 0; i < GUIDES.length; i++) if (GUIDES[i].id === id) g = GUIDES[i];
  if (!g) return;
  var steps = (g.steps || []).map(function (s, i) {
    return '<div class="gstep">' +
      '<div class="gstep__n">' + (i + 1) + '</div>' +
      '<div class="gstep__b">' +
        '<div class="gstep__t">' + esc(tr(s.title)) + '</div>' +
        (s.body ? '<div class="gstep__d">' + esc(tr(s.body)) + '</div>' : '') +
        (s.image ? '<img class="gstep__img" src="' + esc(s.image) + '" alt="" loading="lazy">' : '') +
        (s.link ? '<a class="btn btn--ghost btn--sm mt8" href="' + esc(s.link) + '" target="_blank" rel="noopener">' + esc(tr(s.link_label || {})) + '</a>' : '') +
      '</div></div>';
  }).join('');

  var back = document.createElement('div');
  back.className = 'panel-back';
  back.id = 'guide-back';
  back.setAttribute('data-act', 'closeguide');
  document.body.appendChild(back);

  var panel = document.createElement('div');
  panel.className = 'detail';
  panel.id = 'guide-panel';
  panel.innerHTML =
    '<div class="topbar" style="background:var(--bg)">' +
      '<button class="iconbtn" data-act="closeguide">' + ICON.back + '</button>' +
      '<div class="grow"></div>' +
      '<span class="pill pill--muted">' + esc(S.lang === 'zh' ? '办事指引' : 'Guide') + '</span>' +
    '</div>' +
    '<div class="detail__body">' +
      '<h1>' + esc(tr(g.title)) + '</h1>' +
      '<p class="muted" style="margin:0 0 10px;font-size:14px">' + esc(tr(g.summary)) + '</p>' +
      steps +
      '<div class="source">' + esc(tr(g.source || {})) + '</div>' +
    '</div>';
  document.body.appendChild(panel);
}

function closeGuide() {
  var p = document.getElementById('guide-panel');
  if (p) p.remove();
  var b = document.getElementById('guide-back');
  if (b) b.remove();
}

function openHelp() {
  var zh = S.lang === 'zh';
  var items = [
    { icon: ICON.list, t: zh ? '清单' : 'Checklist',
      d: zh ? '按阶段分组，默认每组只显示前两项，点「展开」看全部。前置没办完的会显示为「未解锁」，收起在列表底部。首页大卡片永远是今天最该办的那一件。'
           : 'Grouped by phase; each group shows the first two items. Locked tasks are collapsed at the bottom. The hero card is always today\'s priority.' },
    { icon: ICON.map, t: zh ? '地图' : 'Map',
      d: zh ? '柳林 / 光华两张校区图。点标记看营业时间、同学留言和中文卡；点「在地图打开」可跳转高德、苹果或百度地图导航。'
           : 'Liulin and Guanghua maps. Tap a pin for hours, notes and phrase cards; open it in Amap, Apple Maps or Baidu Maps.' },
    { icon: ICON.chat, t: zh ? '问答' : 'Q&A',
      d: zh ? '先看「图文办事指引」和「高频问题」，也可以直接输入问题。答不上来时会给你辅导员联系方式。'
           : 'Start with the illustrated guides and top questions, or type your question. If we cannot answer, you get your counselor\'s contact.' },
    { icon: ICON.user, t: zh ? '我的' : 'Me',
      d: zh ? '修改落地日期、切换中英文、查看隐私说明、返回入口。' : 'Set your landing date, switch language, read the privacy note, return to entry.' }
  ];
  var rows = items.map(function (it) {
    return '<div class="helprow"><span class="helprow__ic">' + it.icon + '</span>' +
      '<span class="grow"><span class="helprow__t">' + esc(it.t) + '</span>' +
      '<span class="helprow__d">' + esc(it.d) + '</span></span></div>';
  }).join('');

  var root = document.getElementById('sheet-root');
  root.innerHTML =
    '<div class="sheet-mask" id="help-sheet" data-act="closehelp"><div class="sheet" data-stop="1">' +
      '<div class="sheet__grip"></div>' +
      '<div class="row" style="margin-bottom:6px">' +
        '<div class="bold grow" style="font-size:17px">' + (zh ? '使用帮助' : 'How to use') + '</div>' +
        '<button class="iconbtn" data-act="helpclose">' + ICON.close + '</button>' +
      '</div>' +
      rows +
      '<div class="notice notice--info mt12">' + ICON.alert +
        '<div>' + (zh
          ? '签证、居留、体检结论、心理和安全问题，系统只提供官方链接和该找谁，不会替你下判断。'
          : 'For visa, residence, medical results, mental health and safety, we only give official links and contacts — never a verdict of our own.') + '</div>' +
      '</div>' +
      '<div class="note mt12">' + ICON.lock +
        '<div>' + (zh
          ? '办理进度、日期和聊天保存在当前浏览器中。更换浏览器后需要重新设置。'
          : 'Progress, dates and chat are saved in this browser.') + '</div>' +
      '</div>' +
      '<button class="btn btn--block mt16" data-act="helpclose">' + (zh ? '知道了' : 'Got it') + '</button>' +
    '</div></div>';
}

function suggestList() {
  var ids = ['kb-sim','kb-registration','kb-clinic','kb-leave','kb-parcel','kb-payment','kb-medical','kb-residence'];
  return ids.map(kbById).filter(Boolean);
}

function renderMsg(m) {
  if (m.role === 'unknown') return '<div class="bubble bubble--bot">' + esc(m.answer) + '</div>';
  if (m.role === 'material') {
    var media = (m.images || []).map(function (im, i) {
      return '<a href="' + esc(im.url) + '" target="_blank" rel="noopener"><img src="' + esc(im.url) +
        '" alt="' + esc(m.source + ' ' + im.label + ' ' + (i+1)) + '" loading="lazy" style="width:100%;height:auto;border-radius:8px;margin:8px 0"></a>';
    }).join('');
    return '<div class="bubble bubble--bot"><p>' + esc(m.answer) + '</p>' + media +
      '<div class="src">' + esc(m.source) + '</div><a href="' + esc(m.download) +
      '" target="_blank" rel="noopener">' + (S.lang === 'zh' ? '打开原始资料' : 'Open source document') + '</a></div>';
  }
  if (m.role === 'user') {
    return '<div class="bubble bubble--user">' + esc(m.text) + '</div>';
  }
  if (m.role === 'guard') {
    return guardBlock(m.cat, false);
  }
  if (m.role === 'llm') {
    var llmRef = (m.pages || []).length ? m.pages.join(', ') : (m.sources || []).join(', ');
    return '<div class="bubble bubble--bot">' +
      '<p>' + esc(m.answer) + '</p>' +
      (llmRef ? '<div class="src">' + esc(t('ask.source')) + ': ' + esc(llmRef) + '</div>' : '') +
    '</div>';
  }
  if (m.role === 'reference') {
    return '<div class="bubble bubble--bot" style="border:1px solid var(--warning)">' +
      '<div class="pill pill--warn" style="margin-bottom:8px">' + (S.lang === 'zh' ? '仅供参考 · 未经官方核实' : 'For reference · not officially verified') + '</div>' +
      '<p>' + esc(m.answer) + '</p>' +
      ((m.sources && m.sources.length)
        ? m.sources.map(function (s, i) {
            return '<div class="src"><a href="' + esc(s.url) + '" target="_blank" rel="noopener">[' + (i + 1) + '] ' + esc(s.title || s.url) + '</a></div>';
          }).join('')
        : (m.source_url ? '<div class="src"><a href="' + esc(m.source_url) + '" target="_blank" rel="noopener">' + esc(m.source_url) + '</a></div>' : '')) +
      (m.fetched_at ? '<div class="tiny faint">' + (S.lang === 'zh' ? '抓取时间' : 'Fetched') + ': ' + esc(m.fetched_at) + '</div>' : '') +
    '</div>';
  }
  if (m.role === 'nomatch') {
    var alt = (m.alts || []).map(function (x) {
      return '<button class="chip" data-act="quicksearch" data-id="' + esc(x.entry.id) + '" style="margin:4px 0">' + esc(tr(x.entry.q)) + '</button>';
    }).join(' ');
    return '<div class="bubble bubble--bot">' +
      '<h4>' + esc(t('ask.noMatch')) + '</h4>' +
      '<p class="muted small" style="margin-bottom:4px">' + esc(t('ask.noMatchSub')) + '</p>' +
      (alt ? '<div class="chips mt8">' + alt + '</div>' : '') +
      '<div class="src">' + esc(t('detail.contact')) + ': ' + (S.lang === 'zh' ? '辅导员 / 国际学生办公室 206 · 028-8735 3263' : 'Your counselor / Office 206 · 028-8735 3263') + '</div>' +
    '</div>';
  }
  /* answer */
  var e = m.entry;
  var unverified = (e.source && e.source.verifiedBy === '待核实');
  var rel = (m.related || []).map(function (x) {
    return '<button class="chip" data-act="quicksearch" data-id="' + esc(x.entry.id) + '">' + esc(tr(x.entry.q)) + '</button>';
  }).join(' ');
  return '<div class="bubble bubble--bot">' +
    '<h4>' + esc(tr(e.q)) + '</h4>' +
    (unverified ? '<div class="pill pill--warn" style="margin:6px 0 8px">' + (S.lang === 'zh' ? '朋辈口述 · 待官方核实' : 'Peer note · to be verified') + '</div>' : '') +
    '<p>' + esc(tr(e.a)) + '</p>' +
    (rel ? '<div class="tiny muted" style="margin:8px 0 4px">' + esc(t('ask.more')) + '</div><div class="chips">' + rel + '</div>' : '') +
    '<div class="src">' + esc(t('ask.source')) + ': ' + esc(e.source.doc) + (e.source.page ? ' · p.' + e.source.page : '') + (e.source.verifiedAt ? ' · ' + esc(e.source.verifiedAt) : '') + '</div>' +
  '</div>';
}

async function ask(q) {
  q = String(q || '').trim();
  if (!q) return;
  S.chat.push({ role: 'user', text: q });
  renderTab();

  var handled = false;
  if (API) {
    try {
      var res = await API.post('/ask', { query: q, lang: S.lang });
      handled = applyAskResult(res);
    } catch (e) { handled = false; }
  }
  if (!handled) {
    S.chat.push({ role: 'unknown', answer: S.lang === 'zh' ? '不知道，暂时无法查询资料。' : "I don't know. Materials are temporarily unavailable." });
  }

  save();
  renderTab();
  setTimeout(function () {
    var w = $('#tabwrap');
    if (w) w.scrollTop = w.scrollHeight;
    var i = $('#ask-in');
    if (i) i.value = '';
  }, 0);
}

function applyAskResult(res) {
  /* 后端 /ask 返回结构（与 backend-ai 约定）：
     {type:'guard', cat, contacts, links}
     {type:'answer', entry, related}
     {type:'answer_llm', answer, pages, sources}
     {type:'reference', referenceOnly, answer, source_url, fetched_at}
     {type:'no_match', suggestions, counselor_contact}
  */
  if (!res || !res.type) return false;
  if (res.type === 'material' || res.type === 'unknown') { S.chat.push(Object.assign({role: res.type}, res)); return true; }
  if (res.type === 'guard') { S.chat.push({ role: 'guard', cat: res.cat, meta: res }); return true; }
  if (res.type === 'answer') {
    if (res.entry) { S.chat.push({ role: 'answer', entry: res.entry, related: res.related || [] }); return true; }
    return false;
  }
  if (res.type === 'answer_llm') {
    S.chat.push({ role: 'llm', answer: res.answer, pages: res.pages || [], sources: res.sources || [] });
    return true;
  }
  if (res.type === 'reference') {
    S.chat.push({ role: 'reference', answer: res.answer, source_url: res.source_url, sources: res.sources || [], fetched_at: res.fetched_at });
    return true;
  }
  if (res.type === 'no_match') {
    S.chat.push({ role: 'nomatch', alts: res.suggestions || [], counselor: res.counselor_contact });
    return true;
  }
  return false;
}

function viewMe() {
  var out = '';
  out += '<div class="card">' +
    '<div class="row gap12">' +
      '<div style="width:52px;height:52px;border-radius:16px;background:var(--accent);color:var(--primary);display:grid;place-items:center;font-weight:800;font-size:20px">' +
        esc((S.nickname || (S.lang === 'zh' ? '新' : 'N'))[0].toUpperCase()) +
      '</div>' +
      '<div class="grow"><div class="bold" style="font-size:17px">' + esc(S.nickname || (S.lang === 'zh' ? '同学' : 'Student')) + '</div>' +
      '<div class="small muted">SWUFE 2026 · ' + (S.lang === 'zh' ? '柳林校区' : 'Liulin Campus') + '</div></div>' +
    '</div>' +
    '<div class="mt16"><div class="row" style="justify-content:space-between"><span class="small muted">' + esc(t('tasks.progress', { done: doneCount(), total: totalCount() })) + '</span><span class="small bold">' + Math.round(doneCount() / Math.max(1, totalCount()) * 100) + '%</span></div>' +
    '<div class="progressbar"><i style="width:' + Math.round(doneCount() / Math.max(1, totalCount()) * 100) + '%"></i></div></div>' +
  '</div>';

  out += '<div class="card mt12" style="padding:4px 16px">' +
    kv(t('me.landing'), S.landing ? fmtDateLong(parseDate(S.landing)) : t('me.notSet'), 'editlanding') +
    kv(t('me.reg'), fmtDateLong(effectiveRegDate()), 'editreg') +
    kv(t('me.lang'), S.lang === 'zh' ? '中文' : 'English', 'togglelang') +
  '</div>';

  out += '<div class="sec"><div class="sec__head"><span class="sec__title">' + esc(t('me.about')) + '</span></div>' +
    '<div class="card"><div class="small" style="line-height:1.65">' + esc(t('me.aboutText')) + '</div>' +
    '<div class="note mt12">' + ICON.lock + '<div>' + esc(t('me.notCollect')) + '</div></div>' +
    '</div></div>';

  out += '<div class="card mt12" style="padding:4px 16px">' +
    kv(S.lang === 'zh' ? '使用帮助' : 'How to use', S.lang === 'zh' ? '功能说明与操作指引' : 'Feature guide', 'help') +
    kv(t('me.version'), D.version) +
    kv(t('me.updated'), '2026-12-05') +
  '</div>';

  out += '<button class="btn btn--block mt16" data-act="logout">' + (S.lang === 'zh' ? '返回入口' : 'Back to entry') + '</button>';
  out += '<button class="btn btn--ghost btn--block mt8" data-act="reset" style="color:var(--muted)">' + esc(t('me.reset')) + '</button>';

  out += '<div class="tiny faint center mt16" style="padding-bottom:8px">SWUFE Landing 30 · demo build</div>';
  return out;
}

function kv(k, v, act) {
  return '<div class="kv"><span class="kv__k">' + esc(k) + '</span>' +
    (act ? '<button class="kv__v" data-act="' + act + '" style="color:var(--primary);font-weight:600">' + esc(v) + ' ›</button>' : '<span class="kv__v">' + esc(v) + '</span>') +
    '</div>';
}

function toast(msg) {
  var r = document.getElementById('toast-root');
  r.innerHTML = '<div class="toast">' + esc(msg) + '</div>';
  clearTimeout(toast._t);
  toast._t = setTimeout(function () { r.innerHTML = ''; }, 2200);
}


/* ---------------- events ---------------- */
function onClick(e) {
  var target = e.target;
  var stop = target.closest('[data-stop]');
  var el = target.closest('[data-act]');
  if (!el) return;

  var act = el.getAttribute('data-act');
  var id = el.getAttribute('data-id');
  var val = el.getAttribute('data-val');

  /* sheet mask: only close when clicking the mask itself */
  if (act === 'closesheet') {
    if (target.closest('.sheet')) return;
    closeSheet();
    return;
  }
  if (act === 'closehelp') {
    if (target.closest('.sheet')) return;
    var hsw = document.getElementById('help-sheet');
    if (hsw) hsw.remove();
    return;
  }

  switch (act) {
    case 'setlang':
      S.lang = id;
      try { localStorage.setItem('swufe30-lang', id); } catch (e) {}
      save(); render(); break;
    case 'backtoportal':
      S.portal = null; render(); break;
    case 'portalstudent':
      S.portal = 'student'; S.onboarded = true;
      S.landing = S.landing || isoDate(today());
      save(); render(); break;
    case 'portalreview':
      location.href = '/review/'; break;
    case 'guide':
      openGuide(id); break;
    case 'closeguide':
      closeGuide(); break;
    case 'askq':
      closeGuide();
      ask(el.getAttribute('data-q') || ''); break;
    case 'clearchat':
      S.chat = []; save(); renderTab(); break;
    case 'phase':
      S.openGroups = S.openGroups || {};
      S.openGroups[id] = !S.openGroups[id];
      save(); renderTab(); break;
    case 'togglelocked':
      S.showLocked = !S.showLocked; save(); renderTab(); break;
    case 'toggledone':
      S.showDone = !S.showDone; save(); renderTab(); break;
    case 'help':
      openHelp(); break;
    case 'helpclose':
      var hs = document.getElementById('help-sheet');
      if (hs) hs.remove();
      break;
    case 'mapcampus':
      S.mapCampus = (id === 'guanghua') ? 'guanghua' : 'liulin';
      save();
      renderTab();
      break;
    case 'mapprov':
      S.mapProvider = id; save();
      var nl = document.getElementById('nav-link');
      var pid = nl ? nl.getAttribute('data-place-id') : null;
      if (nl && pid) { var pp = placeById(pid); if (pp) nl.setAttribute('href', mapUrl(pp)); }
      document.querySelectorAll('[data-act="mapprov"]').forEach(function (b) {
        b.classList.toggle('on', b.getAttribute('data-id') === id);
      });
      break;
    case 'logout':
      doLogout(); break;
    case 'guidenext':
      if (S.guideStep < 2) { S.guideStep++; render(); } else { finishGuide(); }
      break;
    case 'guideskip':
      finishGuide(); break;
    case 'backlang':
      S.lang = S.lang === 'zh' ? 'en' : 'zh'; save(); render(); break;
    case 'start':
      var nk = document.getElementById('in-nick');
      var ld = document.getElementById('in-landing');
      S.nickname = nk ? nk.value.trim() : '';
      S.landing = ld && ld.value ? ld.value : isoDate(today());
      /* 若官方报到日已经过去(补录/晚到),按落地日顺延到第 4 天,避免整块清单全红 */
      var land = parseDate(S.landing);
      var reg = parseDate(S.regDate);
      if (land && (!reg || reg < land)) S.regDate = isoDate(addDays(land, 4));
      S.onboarded = true;
      save();
      render();
      toast(S.lang === 'zh' ? '你的 30 天路线已生成' : 'Your 30-day route is ready');
      break;
    case 'guest':
      S.onboarded = true; save(); render(); break;
    case 'lang':
      S.lang = id; save(); render(); break;
    case 'tab':
      rememberScroll();
      S.view = id; save(); render(); break;
    case 'task':
      openTask(id); break;
    case 'closedetail':
      closeDetail(); break;
    case 'step':
      toggleStep(id, +val); break;
    case 'complete':
      toggleDone(id); break;
    case 'place':
      closeDetail();
      openPlace(id); break;
    case 'card':
      openCard(id || null, el.getAttribute('data-place')); break;
    case 'closecard':
      closeCard(); break;
    case 'speak':
      speak(id); break;
    case 'postnote':
      postNote(id); break;
    case 'ask':
      var inp = document.getElementById('ask-in');
      if (inp) ask(inp.value);
      break;
    case 'quickask':
      var k = kbById(id);
      if (k) ask(tr(k.q));
      break;
    case 'quicksearch':
      var k2 = kbById(id);
      if (k2) ask(tr(k2.q));
      break;
    case 'addcustom':
      addCustom(); break;
    case 'reset':
      if (window.confirm(t('me.resetConfirm'))) {
        try { localStorage.removeItem(KEY); } catch (er) {}
        S = defaults();
        render();
      }
      break;
    case 'editlanding':
      var v = window.prompt(t('me.landing') + ' (YYYY-MM-DD)', S.landing || '');
      if (v && parseDate(v)) { S.landing = v; save(); renderTab(); }
      break;
    case 'editreg':
      var v2 = window.prompt(t('me.reg') + ' (YYYY-MM-DD)', isoDate(effectiveRegDate() || today()));
      if (v2 && parseDate(v2)) { S.regDate = v2; save(); renderTab(); }
      break;
    case 'togglelang':
      S.lang = S.lang === 'zh' ? 'en' : 'zh'; save(); render(); break;
  }

  if (act === 'tab' || act === 'lang' || act === 'togglelang') { /* handled */ }
}

function syncStep() { /* Progress is stored by save() in this browser. */ }

function toggleStep(taskId, idx) {
  var task = taskById(taskId);
  if (!task || isCustom(task)) return;
  if (statusOf(taskId) === 'locked') {
    toast(S.lang === 'zh' ? '先完成前面的事项' : 'Finish the prerequisites first');
    return;
  }
  if (!S.done[taskId]) S.done[taskId] = { steps: [], doneAt: null };
  var arr = S.done[taskId].steps || [];
  var p = arr.indexOf(idx);
  if (p >= 0) { arr.splice(p, 1); syncStep(taskId, idx, 'todo'); }
  else { arr.push(idx); syncStep(taskId, idx, 'done'); }
  S.done[taskId].steps = arr;

  var total = (task.steps || []).length;
  if (arr.length === total) {
    S.done[taskId].doneAt = isoDate(today());
    toast(S.lang === 'zh' ? '全部步骤完成,已标记为办成' : 'All steps done — marked complete');
    closeDetail();
  } else if (arr.length === 0) {
    delete S.done[taskId];
  }
  save();
  renderTab();
  var openDetail = document.getElementById('detail-panel');
  if (openDetail) openTask(taskId);
}

function toggleDone(id) {
  var task = taskById(id);
  if (!task) return;
  if (statusOf(id) === 'locked') {
    toast(S.lang === 'zh' ? '先完成前置事项' : 'Finish the prerequisites first');
    return;
  }
  if (S.done[id]) {
    delete S.done[id];
    if (!isCustom(task) && task.steps) for (var j = 0; j < task.steps.length; j++) syncStep(id, j, 'todo');
    toast(S.lang === 'zh' ? '已撤销' : 'Reopened');
  } else {
    var steps = [];
    if (!isCustom(task) && task.steps) for (var i = 0; i < task.steps.length; i++) { steps.push(i); syncStep(id, i, 'done'); }
    S.done[id] = { steps: steps, doneAt: isoDate(today()) };
    toast(S.lang === 'zh' ? '已标记完成' : 'Marked complete');
  }
  save();
  closeDetail();
  render();
}

function postNote(placeId) {
  var input = document.getElementById('note-in');
  if (!input) return;
  var text = input.value.trim();
  if (!text) return;
  if (!S.notes[placeId]) S.notes[placeId] = [];
  S.notes[placeId].push({
    author: S.nickname || (S.lang === 'zh' ? '我' : 'Me'),
    text: text,
    ts: Date.now()
  });
  save();
  openPlace(placeId);
  toast(S.lang === 'zh' ? '已留言(仅本机可见)' : 'Posted (this phone only)');
}

function addCustom() {
  var v = window.prompt(t('tasks.customPh'), '');
  if (!v || !v.trim()) return;
  S.custom.push({
    id: 'c' + Date.now(),
    custom: true,
    title: { zh: v.trim(), en: v.trim() },
    summary: { zh: '', en: '' },
    requires: [], placeIds: [], steps: [],
    importance: 1, urgency: 1,
    deadline: null
  });
  save();
  renderTab();
  toast(S.lang === 'zh' ? '已加入清单' : 'Added to your list');
}

/* ---------------- app hooks ---------------- */
window.SWUFE30 = {
  data: D,
  state: function () { return S; },
  search: searchKb,
  answer: answerCanvas,
  guardScan: guardScan,
  openTask: openTask,
  openPlace: openPlace,
  openCard: openCard,
  ask: ask,
  status: statusOf,
  deadline: function (id) { return deadlineOf(taskById(id)); },
  daysLeft: function (id) { return daysLeft(taskById(id)); },
  score: function (id) { return scoreOf(taskById(id)); },
  reset: function () { try { localStorage.removeItem(KEY); } catch (e) {} S = defaults(); render(); }
};

document.addEventListener('DOMContentLoaded', boot);
if (document.readyState !== 'loading') boot();

})();

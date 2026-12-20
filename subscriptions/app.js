'use strict';
(() => {
  const $ = (s) => document.querySelector(s);
  const L = {
    owner: { liran: 'לירן', yael: 'יעל', shared: 'משותף' },
    scope: { home: 'הבית', business: 'העסק · סקויה' },
    cat: { subscription: 'מנוי', insurance: 'ביטוח', pension: 'פנסיה', study_fund: 'קרן השתלמות', savings: 'חיסכון', bank: 'חשבון בנק', loan: 'הלוואה', other: 'אחר' },
    status: { active: 'פעיל', trial: 'ניסיון', uncertain: 'לא ודאי', cancelled: 'בוטל' },
    cycle: { weekly: 'שבועי', monthly: 'חודשי', quarterly: 'רבעוני', semiannual: 'חצי-שנתי', yearly: 'שנתי' },
    by: { lia: 'ליה (העוזרת של לירן)', muse: 'מיוז (העוזרת של יעל)', 'liran-web': 'לירן (דשבורד)', 'yael-web': 'יעל (דשבורד)' },
  };
  const MONTHLY = { weekly: 52 / 12, monthly: 1, quarterly: 1 / 3, semiannual: 1 / 6, yearly: 1 / 12 };
  const SAVINGS = ['pension', 'study_fund', 'savings'];
  const EX_NUM = ['balance','employer_deposit','employee_deposit','fee_deposit_pct','fee_balance_pct','coverage'], EX_TXT = ['provider', 'track', 'account_ref'], EX_DATE = ['balance_date', 'liquidity_date'];
  const initScope = () => { if (location.hash === '#business') return 'business'; if (location.hash === '#home') return 'home'; try { return localStorage.getItem('subsScope') === 'business' ? 'business' : 'home'; } catch { return 'home'; } };
  const state = { scope: initScope(), cat: '', all: [], subs: [], me: null, q: '', owner: '', status: '', cycle: '', sort: 'service', editing: null };

  // ---------- עזרים ----------
  function h(tag, attrs, ...kids) {
    const e = document.createElement(tag);
    for (const [k, v] of Object.entries(attrs || {})) {
      if (v === false || v == null) continue;
      if (k === 'class') e.className = v; else if (k.startsWith('on')) e.addEventListener(k.slice(2), v); else e.setAttribute(k, v === true ? '' : v);
    }
    for (const c of kids.flat()) if (c != null) e.append(c.nodeType ? c : document.createTextNode(c));
    return e;
  }
  const unknown = () => h('span', { class: 'unknown' }, 'לא ידוע');
  const orUnknown = (v) => (v == null || v === '' ? unknown() : document.createTextNode(v));
  const todayStr = () => new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Jerusalem' }).format(new Date());
  const dayNum = (s) => Math.round(Date.parse(s + 'T00:00:00Z') / 864e5);
  const fmtDate = (s) => { const [y, m, d] = s.split('-'); return `${d}/${m}/${y}`; };
  function money(v, cur) {
    if (v == null) return null;
    try { return new Intl.NumberFormat('he-IL', { style: 'currency', currency: cur, maximumFractionDigits: 2 }).format(v); }
    catch { return v.toLocaleString('he-IL', { maximumFractionDigits: 2 }) + (cur ? ' ' + cur : ''); }
  }
  const plain = (v, cur) => { try { return new Intl.NumberFormat('he-IL', { style: 'currency', currency: cur, maximumFractionDigits: 0 }).format(v); } catch { return Math.round(v) + ' ' + cur; } };
  const monthlyOf = (s) => (s.price != null && s.cycle && MONTHLY[s.cycle] ? s.price * MONTHLY[s.cycle] : null);
  function rel(iso) {
    const t = Date.parse(iso); if (!t) return '';
    const m = Math.round((Date.now() - t) / 60000);
    if (m < 1) return 'הרגע'; if (m < 60) return `לפני ${m} דקות`;
    const hr = Math.round(m / 60); if (hr < 24) return hr === 1 ? 'לפני שעה' : `לפני ${hr} שעות`;
    const d = Math.round(hr / 24); if (d < 30) return d === 1 ? 'אתמול' : `לפני ${d} ימים`;
    return new Date(t).toLocaleDateString('he-IL', { timeZone: 'Asia/Jerusalem' });
  }
  const fullTime = (iso) => new Date(iso).toLocaleString('he-IL', { timeZone: 'Asia/Jerusalem', dateStyle: 'medium', timeStyle: 'short' });
  let toastT;
  function toast(msg) { const t = $('#toast'); t.textContent = msg; t.classList.add('show'); clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove('show'), 2600); }

  const TOKEN_KEY = 'subsToken';
  const getToken = () => { try { return localStorage.getItem(TOKEN_KEY); } catch { return null; } };
  const setToken = (t) => { try { t ? localStorage.setItem(TOKEN_KEY, t) : localStorage.removeItem(TOKEN_KEY); } catch { /* ללא אחסון */ } };

  // כל הבקשות: POST של JSON כטקסט רגיל לסקריפט של גוגל (בלי בקשת בדיקה מקדימה)
  async function api(body) {
    const url = window.SUBS_API_URL;
    if (!url || url.indexOf('PUT_') === 0) throw new Error('כתובת השרת עדיין לא הוגדרה בקובץ config.js');
    const payload = body.action === 'login' ? body : { ...body, token: getToken() };
    let data;
    try {
      const r = await fetch(url, { method: 'POST', redirect: 'follow', headers: { 'content-type': 'text/plain;charset=utf-8' }, body: JSON.stringify(payload) });
      data = await r.json();
    } catch { throw new Error('אין חיבור לשרת. נסו שוב בעוד רגע'); }
    if (data.status === 401 && body.action !== 'login') { setToken(null); showLogin(); throw new Error('נדרשת כניסה'); }
    if (!data.ok) { const e = new Error(data.error || 'שגיאה'); e.details = data.details; throw e; }
    return data;
  }

  // ---------- כניסה ----------
  function showLogin() { $('#app').classList.add('hidden'); $('#login').classList.remove('hidden'); $('#loginPass').focus(); }
  $('#loginForm').addEventListener('submit', async (ev) => {
    ev.preventDefault(); $('#loginErr').textContent = '';
    try {
      const res = await api({ action: 'login', person: $('#loginPerson').value, password: $('#loginPass').value });
      setToken(res.token);
      $('#loginPass').value = ''; await start();
    } catch (e) { $('#loginErr').textContent = e.message; }
  });
  $('#logoutBtn').addEventListener('click', () => { setToken(null); state.me = null; state.subs = []; showLogin(); });

  // ---------- סיכומים ----------
  function renderSummary() {
    const subs = state.subs, today = todayStr(), tn = dayNum(today);
    const active = subs.filter((s) => s.status === 'active');
    const totals = {}, saves = {}; let noPrice = 0, noCur = 0;
    for (const s of active) {
      const m = monthlyOf(s);
      if (m == null) { noPrice++; continue; }
      if (!s.currency) { noCur++; continue; }
      const bucket = SAVINGS.includes(s.category) ? saves : totals;
      bucket[s.currency] = (bucket[s.currency] || 0) + m;
    }
    const sb = $('#savingsTotals'); sb.replaceChildren();
    const sc = Object.keys(saves).sort();
    if (!sc.length) sb.append(h('span', { class: 'unknown' }, 'אין'));
    for (const c of sc) sb.append(h('div', { class: 'total' }, plain(saves[c], c), h('small', null, c)));
    const bal = {}; let balN = 0;
    for (const s of subs) if (SAVINGS.includes(s.category) && s.status !== 'cancelled' && s.balance != null && s.currency) { bal[s.currency] = (bal[s.currency] || 0) + s.balance; balN++; }
    $('#balanceLine').textContent = balN ? 'יתרה צבורה: ' + Object.entries(bal).map(([c, v]) => plain(v, c)).join(' + ') : '';
    const sumBy = (cat) => { const o = {}; let n = 0; for (const s of subs) if (s.category === cat && s.status !== 'cancelled' && s.balance != null) { const c = s.currency || 'ILS'; o[c] = (o[c] || 0) + s.balance; n++; } return n ? Object.entries(o).map(([c, v]) => plain(v, c)).join(' + ') : ''; };
    const bk = sumBy('bank'), db = sumBy('loan');
    $('#bankLine').textContent = bk ? 'בחשבונות הבנק: ' + bk : '';
    $('#debtLine').textContent = db ? 'יתרת חובות: ' + db : '';
    const box = $('#monthlyTotals'); box.replaceChildren();
    const cur = Object.keys(totals).sort();
    if (!cur.length) box.append(h('span', { class: 'unknown' }, 'אין עדיין נתונים'));
    for (const c of cur) box.append(h('div', { class: 'total' }, plain(totals[c], c), h('small', null, c)));
    const notes = [];
    if (noPrice) notes.push(`${noPrice} פעילים ללא מחיר או מחזור לא נכללו`);
    if (noCur) notes.push(`${noCur} ללא מטבע לא נכללו`);
    $('#monthlyNote').textContent = notes.join(' · ') || (active.length ? 'מנויים, ביטוחים ואחר; פעילים בלבד, ממוצע לחודש' : '');
    $('#activeCount').textContent = active.length;
    const cnt = (st) => subs.filter((s) => s.status === st).length;
    $('#otherCounts').textContent = `${cnt('trial')} בניסיון · ${cnt('uncertain')} לא ודאיים · ${cnt('cancelled')} בוטלו`;

    const upcoming = subs.filter((s) => (s.status === 'active' || s.status === 'trial') && s.next_renewal && dayNum(s.next_renewal) >= tn && dayNum(s.next_renewal) <= tn + 30)
      .sort((a, b) => a.next_renewal.localeCompare(b.next_renewal) || a.service.localeCompare(b.service, 'he'));
    $('#renewCount').textContent = upcoming.length;
    const rs = {}; for (const s of upcoming) if (s.price != null && s.currency) rs[s.currency] = (rs[s.currency] || 0) + s.price;
    $('#renewSum').textContent = Object.keys(rs).length ? 'בסך הכול ' + Object.entries(rs).map(([c, v]) => plain(v, c)).join(' + ') : '';

    const list = $('#renewList'); list.replaceChildren();
    if (!upcoming.length) list.append(h('li', { class: 'empty-note' }, 'אין חידושים ב-30 הימים הקרובים.'));
    for (const s of upcoming) {
      const d = dayNum(s.next_renewal) - tn;
      const txt = d === 0 ? 'היום' : d === 1 ? 'מחר' : `בעוד ${d} ימים`;
      list.append(h('li', { tabindex: '0', onclick: () => openEdit(s), onkeydown: (e) => e.key === 'Enter' && openEdit(s) },
        h('span', { class: 'when' + (d <= 3 ? ' soon' : '') }, fmtDate(s.next_renewal), h('small', null, txt)),
        h('span', null, h('strong', null, s.service), s.plan ? ' · ' + s.plan : ''),
        h('span', { class: 'own-col own' }, h('i', { class: 'dot ' + s.owner }), L.owner[s.owner]),
        h('span', null, s.price != null ? money(s.price, s.currency) : unknown())));
    }
    const over = subs.filter((s) => s.status === 'active' && s.next_renewal && dayNum(s.next_renewal) < tn).sort((a, b) => a.next_renewal.localeCompare(b.next_renewal));
    $('#overdueBox').classList.toggle('hidden', !over.length);
    const ul = $('#overdueList'); ul.replaceChildren();
    for (const s of over) ul.append(h('li', { onclick: () => openEdit(s) }, `${s.service} — ${fmtDate(s.next_renewal)}`));
  }

  // ---------- מסננים וטבלה ----------
  function buildFilters() {
    const seg = (el, key, opts) => {
      el.replaceChildren(...opts.map(([v, t]) => h('button', { type: 'button', 'aria-pressed': String(state[key] === v), onclick: () => { state[key] = v; buildFilters(); renderTable(); } }, t)));
    };
    seg($('#catSeg'), 'cat', [['', 'כל הסוגים'], ...Object.entries(L.cat)]);
    seg($('#ownerSeg'), 'owner', [['', 'כולם'], ['liran', 'לירן'], ['yael', 'יעל'], ['shared', 'משותף']]);
    seg($('#statusSeg'), 'status', [['', 'כל הסטטוסים'], ['active', 'פעיל'], ['trial', 'ניסיון'], ['uncertain', 'לא ודאי'], ['cancelled', 'בוטל']]);
    const cs = $('#cycleSel'); cs.replaceChildren(h('option', { value: '' }, 'כל המחזורים'), ...Object.entries(L.cycle).map(([v, t]) => h('option', { value: v }, t)), h('option', { value: '_none' }, 'מחזור לא ידוע'));
    cs.value = state.cycle;
  }
  function filtered() {
    const q = state.q.trim().toLowerCase();
    let a = state.subs.filter((s) =>
      (!state.cat || s.category === state.cat) && (!state.owner || s.owner === state.owner) && (!state.status || s.status === state.status) &&
      (!state.cycle || (state.cycle === '_none' ? !s.cycle : s.cycle === state.cycle)) &&
      (!q || [s.service, s.plan, s.notes, s.provider, s.track, s.account_ref, L.owner[s.owner], L.status[s.status], L.cat[s.category]].some((x) => x && x.toLowerCase().includes(q))));
    const cmp = {
      service: (x, y) => x.service.localeCompare(y.service, 'he'),
      renewal: (x, y) => (x.next_renewal || '9999').localeCompare(y.next_renewal || '9999'),
      monthly: (x, y) => (monthlyOf(y) ?? -1) - (monthlyOf(x) ?? -1),
      updated: (x, y) => y.updated_at.localeCompare(x.updated_at),
    }[state.sort];
    return a.sort(cmp);
  }
  function renderTable() {
    const rows = $('#rows'); rows.replaceChildren();
    const list = filtered();
    const empty = $('#empty');
    empty.classList.toggle('hidden', list.length > 0);
    $('#tbl').classList.toggle('hidden', list.length === 0);
    if (!list.length) empty.textContent = state.subs.length ? 'לא נמצאו פריטים שמתאימים לסינון.' : (state.scope === 'business' ? 'עדיין אין פריטים של העסק.' : 'עדיין אין פריטים של הבית.') + ' העוזרות ימלאו דרך הסנכרון, ואפשר גם להוסיף ידנית.';
    const tn = dayNum(todayStr());
    for (const s of list) {
      const ren = s.next_renewal ? h('span', null, fmtDate(s.next_renewal), dayNum(s.next_renewal) < tn && s.status === 'active' ? h('small', { class: 'unknown' }, ' (עבר)') : null) : unknown();
      rows.append(h('tr', { class: 'row', tabindex: '0', onclick: () => openEdit(s), onkeydown: (e) => e.key === 'Enter' && openEdit(s) },
        h('td', { class: 'svc', 'data-label': 'שירות' }, s.service, s.provider ? h('span', { class: 'sub-line' }, s.provider + (s.track ? ' · ' + s.track : '')) : null, s.account_ref ? h('span', { class: 'sub-line', dir: 'ltr' }, '№ ' + s.account_ref) : null),
        h('td', { 'data-label': 'סוג' }, h('span', { class: 'cat ' + s.category }, L.cat[s.category] || 'מנוי')),
        h('td', { 'data-label': 'בעלים' }, h('span', { class: 'own' }, h('i', { class: 'dot ' + s.owner }), L.owner[s.owner])),
        h('td', { 'data-label': 'תוכנית' }, orUnknown(s.plan)),
        h('td', { 'data-label': 'סכום' }, s.price != null ? money(s.price, s.currency) : unknown(),
          s.balance != null ? h('span', { class: 'sub-line' }, (s.category === 'loan' ? 'יתרת חוב ' : 'יתרה ') + money(s.balance, s.currency || 'ILS') + (s.balance_date ? ' (' + fmtDate(s.balance_date) + ')' : '')) : null,
          s.coverage != null ? h('span', { class: 'sub-line' }, 'כיסוי ' + money(s.coverage, s.currency || 'ILS')) : null),
        h('td', { 'data-label': 'מחזור' }, s.cycle ? L.cycle[s.cycle] : unknown()),
        h('td', { 'data-label': 'חידוש הבא' }, ren),
        h('td', { 'data-label': 'סטטוס' }, h('span', { class: 'pill ' + s.status }, L.status[s.status])),
        h('td', { class: 'notes', 'data-label': 'הערות' }, s.notes || h('span', { class: 'unknown' }, '—')),
        h('td', { 'data-label': 'עודכן', title: fullTime(s.updated_at) }, rel(s.updated_at), h('br'), h('small', { class: 'muted' }, L.by[s.updated_by] || s.updated_by))));
    }
    $('#foot').textContent = `${L.scope[state.scope]}: מוצגים ${list.length} מתוך ${state.subs.length} · הסיכומים למעלה מחושבים על כל הפריטים של ${L.scope[state.scope]}`;
  }
  $('#q').addEventListener('input', (e) => { state.q = e.target.value; renderTable(); });
  $('#cycleSel').addEventListener('change', (e) => { state.cycle = e.target.value; renderTable(); });
  $('#sortSel').addEventListener('change', (e) => { state.sort = e.target.value; renderTable(); });

  // ---------- עריכה ----------
  const dlg = $('#dlg'), form = $('#editForm');
  function fillCurrency(sel, val) {
    const opts = [['', 'לא ידוע'], ['ILS', '₪ שקל'], ['USD', '$ דולר'], ['EUR', '€ יורו'], ['GBP', '£ לירה שטרלינג']];
    if (val && !opts.some((o) => o[0] === val)) opts.push([val, val]);
    sel.replaceChildren(...opts.map(([v, t]) => h('option', { value: v }, t))); sel.value = val || '';
  }
  function openEdit(s) {
    state.editing = s || null; $('#dlgErr').textContent = ''; $('#delBtn').dataset.armed = ''; $('#delBtn').textContent = 'מחיקה';
    $('#dlgTitle').textContent = s ? 'עריכה' : 'פריט חדש';
    $('#delBtn').classList.toggle('hidden', !s);
    const v = s || { owner: state.me.person, status: 'uncertain', scope: state.scope, category: state.cat || 'subscription' };
    form.service.value = v.service || ''; form.owner.value = v.owner; form.scope.value = v.scope || 'home'; form.category.value = v.category || 'subscription'; form.status.value = v.status;
    form.plan.value = v.plan || ''; form.price.value = v.price ?? ''; fillCurrency(form.currency, v.currency);
    form.cycle.value = v.cycle || ''; form.next_renewal.value = v.next_renewal || ''; form.notes.value = v.notes || '';
    for (const k of [...EX_NUM, ...EX_TXT, ...EX_DATE]) form[k].value = v[k] ?? '';
    syncDialog();
    dlg.showModal();
  }
  function extras() {
    const o = {};
    for (const k of EX_NUM) o[k] = form[k].value === '' ? null : Number(form[k].value);
    for (const k of EX_TXT) o[k] = form[k].value.trim() || null;
    for (const k of EX_DATE) o[k] = form[k].value || null;
    return o;
  }
  function syncDialog() {
    const cat = form.category.value; let any = false;
    $('#balanceText').textContent = cat === 'loan' ? 'יתרת חוב' : cat === 'bank' ? 'יתרה בחשבון' : 'יתרה צבורה';
    form.balance.min = cat === 'bank' ? '' : '0';
    for (const lb of document.querySelectorAll('#extraBox [data-for]')) { const on = lb.dataset.for.split(' ').includes(cat); lb.classList.toggle('hidden', !on); any = any || on; }
    $('#extraBox').classList.toggle('hidden', !any);
    const biz = form.scope.value === 'business';
    $('#ownerLabel').classList.toggle('hidden', biz); if (biz) form.owner.value = 'shared';
  }
  form.category.addEventListener('change', syncDialog);
  form.scope.addEventListener('change', syncDialog);
  $('#addBtn').addEventListener('click', () => openEdit(null));
  $('#cancelBtn').addEventListener('click', () => dlg.close());
  form.addEventListener('submit', async (ev) => {
    ev.preventDefault(); $('#dlgErr').textContent = '';
    const body = {
      ...extras(),
      service: form.service.value, owner: form.owner.value, status: form.status.value, scope: form.scope.value, category: form.category.value,
      plan: form.plan.value.trim() || null, price: form.price.value === '' ? null : Number(form.price.value),
      currency: form.currency.value || null, cycle: form.cycle.value || null,
      next_renewal: form.next_renewal.value || null, notes: form.notes.value.trim() || null,
    };
    try {
      if (state.editing) await api({ action: 'update', id: state.editing.id, changes: body });
      else await api({ action: 'create', subscription: body });
      dlg.close(); toast('נשמר'); await load();
    } catch (e) { $('#dlgErr').textContent = [e.message, ...(e.details || [])].join(' — '); }
  });
  $('#delBtn').addEventListener('click', async () => {
    if (!state.editing) return;
    const b = $('#delBtn');
    if (b.dataset.armed !== '1') { b.dataset.armed = '1'; b.textContent = 'ללחוץ שוב למחיקה סופית'; return; }
    try { await api({ action: 'delete', id: state.editing.id }); dlg.close(); toast('נמחק'); await load(); }
    catch (e) { $('#dlgErr').textContent = e.message; }
  });

  // ---------- טעינה ----------
  function applyScope() {
    state.subs = state.all.filter((s) => (s.scope || 'home') === state.scope);
    document.body.classList.toggle('biz', state.scope === 'business');
    $('#ownerSeg').classList.toggle('hidden', state.scope === 'business');
    for (const b of document.querySelectorAll('.scope-switch button')) b.setAttribute('aria-selected', String(b.dataset.scope === state.scope));
    $('#subtitle').textContent = state.me ? `שלום ${L.owner[state.me.person]} · ${state.scope === 'business' ? 'כל מה שהעסק משלם: מנויים, ביטוחים וחיסכון' : 'כל מה שהבית משלם: מנויים, ביטוחים, פנסיה וקרנות'}` : '';
    document.title = `המנויים שלנו · ${L.scope[state.scope]}`;
    renderSummary(); renderTable();
  }
  function setScope(sc) {
    state.scope = sc; state.cat = ''; state.owner = '';
    try { localStorage.setItem('subsScope', sc); } catch { /* ללא אחסון */ }
    history.replaceState(null, '', '#' + sc);
    buildFilters(); applyScope(); window.scrollTo({ top: 0, behavior: 'smooth' });
  }
  for (const b of document.querySelectorAll('.scope-switch button')) b.addEventListener('click', () => setScope(b.dataset.scope));
  window.addEventListener('hashchange', () => { const sc = location.hash === '#business' ? 'business' : 'home'; if (sc !== state.scope) setScope(sc); });
  async function load() { state.all = (await api({ action: 'list' })).subscriptions; applyScope(); }
  async function start() {
    if (!getToken()) throw new Error('נדרשת כניסה');
    const me = await api({ action: 'me' });
    if (me.kind !== 'web') throw new Error('נדרשת כניסה');
    state.me = me;
    $('#login').classList.add('hidden'); $('#app').classList.remove('hidden');
    buildFilters(); await load();
  }
  // ---------- התקנה כאפליקציה ----------
  if ('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js').catch(() => {});
  let installEvt = null;
  window.addEventListener('beforeinstallprompt', (e) => { e.preventDefault(); installEvt = e; $('#installBtn').classList.remove('hidden'); });
  window.addEventListener('appinstalled', () => { $('#installBtn').classList.add('hidden'); toast('הותקן כאפליקציה'); });
  $('#installBtn').addEventListener('click', async () => { if (!installEvt) return; installEvt.prompt(); await installEvt.userChoice.catch(() => {}); installEvt = null; $('#installBtn').classList.add('hidden'); });

  setInterval(() => { if (state.me && !document.hidden && !dlg.open) load().catch(() => {}); }, 60000);
  start().catch(showLogin);
})();

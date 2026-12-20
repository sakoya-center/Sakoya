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

  // ---------- קבוצות משמעות ----------
  const GROUPS = [
    { key: 'out', title: 'יוצא כל חודש', cats: ['subscription', 'insurance', 'other'] },
    { key: 'save', title: 'חיסכון ופנסיה', cats: ['pension', 'study_fund', 'savings'] },
    { key: 'bank', title: 'חשבונות בנק', cats: ['bank'] },
    { key: 'debt', title: 'הלוואות וחובות', cats: ['loan'] },
  ];
  const groupOf = (c) => (GROUPS.find((g) => g.cats.includes(c)) || GROUPS[0]).key;
  const live = (s) => s.status !== 'cancelled';
  const sumCur = (list, val) => { const o = {}; for (const s of list) { const v = val(s); if (v == null) continue; const c = s.currency || 'ILS'; o[c] = (o[c] || 0) + v; } return o; };
  const fmtSum = (o) => { const e = Object.entries(o); return e.length ? e.map(([c, v]) => plain(v, c)).join(' + ') : '—'; };
  const daysTo = (d) => dayNum(d) - dayNum(todayStr());

  // ---------- אריחי מצב ----------
  function renderSummary() {
    const subs = state.subs.filter(live);
    const out = subs.filter((s) => groupOf(s.category) === 'out' || s.category === 'loan');
    $('#tOut').textContent = fmtSum(sumCur(out.filter((s) => s.status === 'active'), monthlyOf));
    const outMissing = out.filter((s) => s.status === 'active' && monthlyOf(s) == null).length;
    $('#tOutSub').textContent = 'לחודש, כולל החזרי הלוואות' + (outMissing ? ` · ${outMissing} בלי סכום` : '');
    const sv = subs.filter((s) => groupOf(s.category) === 'save');
    $('#tSave').textContent = fmtSum(sumCur(sv, (s) => s.balance));
    const dep = fmtSum(sumCur(sv.filter((s) => s.status === 'active'), monthlyOf));
    $('#tSaveSub').textContent = sv.length ? 'צבור · מפקידים ' + dep + ' לחודש' : 'אין חסכונות';
    const bk = subs.filter((s) => s.category === 'bank');
    $('#tBank').textContent = bk.length ? `${bk.length} חשבונות` : '—';
    $('#tBankSub').textContent = bk.length ? [...new Set(bk.map((s) => s.provider).filter(Boolean))].join(' · ') : 'אין חשבונות';
    const db = subs.filter((s) => s.category === 'loan');
    $('#tDebt').textContent = fmtSum(sumCur(db, (s) => s.balance));
    const dbMissing = db.filter((s) => s.balance == null).length;
    $('#tDebtSub').textContent = db.length ? `${db.length} הלוואות` + (dbMissing ? ` · ${dbMissing} בלי יתרה` : '') : 'אין חובות';

    // דורש תשומת לב
    const items = [];
    for (const s of state.subs) {
      if (s.status === 'cancelled') continue;
      if (s.next_renewal) {
        const d = daysTo(s.next_renewal);
        if (d < 0 && s.status === 'active') items.push({ s, kind: 'late', text: 'תאריך החידוש עבר', sort: d });
        else if (d >= 0 && d <= 30) items.push({ s, kind: 'soon', text: d === 0 ? 'מתחדש היום' : d === 1 ? 'מתחדש מחר' : `מתחדש בעוד ${d} ימים`, sort: d });
      }
      if (s.status === 'trial') items.push({ s, kind: 'trial', text: 'בתקופת ניסיון', sort: 50 });
    }
    items.sort((x, y) => x.sort - y.sort);
    const al = $('#attnList'); al.replaceChildren();
    for (const it of items.slice(0, 12)) {
      al.append(h('button', { type: 'button', class: 'attn-item ' + it.kind, onclick: () => openEdit(it.s) },
        h('span', { class: 'attn-name' }, it.s.service), h('span', { class: 'attn-why' }, it.text)));
    }
    if (items.length > 12) al.append(h('span', { class: 'muted small' }, `ועוד ${items.length - 12}`));
    const unc = state.subs.filter((s) => s.status === 'uncertain').length;
    if (unc) al.append(h('button', { type: 'button', class: 'attn-item check', onclick: () => { state.status = 'uncertain'; buildFilters(); renderTable(); document.getElementById('sections').scrollIntoView({ behavior: 'smooth' }); } },
      h('span', { class: 'attn-name' }, `${unc} פריטים לא ודאיים`), h('span', { class: 'attn-why' }, 'להציג אותם')));
    $('#attn').classList.toggle('hidden', !items.length && !unc);
  }

  // ---------- מסננים ----------
  function buildFilters() {
    const seg = (el, key, opts) => {
      el.replaceChildren(...opts.map(([v, t]) => h('button', { type: 'button', 'aria-pressed': String(state[key] === v), onclick: () => { state[key] = v; buildFilters(); renderTable(); } }, t)));
    };
    seg($('#ownerSeg'), 'owner', [['', 'כולם'], ['liran', 'לירן'], ['yael', 'יעל'], ['shared', 'משותף']]);
    seg($('#statusSeg'), 'status', [['', 'הכול'], ['active', 'פעיל'], ['uncertain', 'לא ודאי'], ['cancelled', 'בוטל']]);
  }
  function filtered() {
    const q = state.q.trim().toLowerCase();
    return state.subs.filter((s) =>
      (!state.owner || s.owner === state.owner) && (!state.status || s.status === state.status) &&
      (state.status === 'cancelled' || state.status || s.status !== 'cancelled' || state.showCancelled) &&
      (!q || [s.service, s.plan, s.notes, s.provider, s.track, s.account_ref, L.owner[s.owner], L.status[s.status], L.cat[s.category]].some((x) => x && String(x).toLowerCase().includes(q))));
  }

  // ---------- שורות לפי קבוצות ----------
  function rowFor(s) {
    const m = monthlyOf(s);
    const g = groupOf(s.category);
    let main, mainSub = null;
    if (g === 'bank') {
      main = s.account_ref ? h('span', { dir: 'ltr' }, s.account_ref) : null;
      mainSub = s.plan || null;
    } else if (g === 'debt' || g === 'save') {
      main = s.balance != null ? money(s.balance, s.currency || 'ILS') : null;
      mainSub = g === 'debt' ? (s.price != null ? 'החזר ' + money(s.price, s.currency || 'ILS') + (s.cycle ? ' ' + L.cycle[s.cycle] : '') : null)
        : g === 'save' ? (s.price ? 'הפקדה ' + money(s.price, s.currency || 'ILS') + (s.cycle ? ' ' + L.cycle[s.cycle] : '') : 'בלי הפקדות') : null;
    } else {
      main = s.price != null ? money(s.price, s.currency) : null;
      mainSub = s.cycle ? L.cycle[s.cycle] + (m != null && s.cycle !== 'monthly' ? ' · ' + money(m, s.currency) + ' לחודש' : '') : null;
    }
    const chips = [];
    if (s.next_renewal && s.status !== 'cancelled') {
      const d = daysTo(s.next_renewal);
      if (d < 0 && s.status === 'active') chips.push(h('b', { class: 'chip late' }, 'עבר ' + fmtDate(s.next_renewal)));
      else if (d <= 30 && d >= 0) chips.push(h('b', { class: 'chip warn' }, d === 0 ? 'היום' : `בעוד ${d} ימים`));
      else chips.push(h('b', { class: 'chip date' }, fmtDate(s.next_renewal)));
    }
    if (s.status === 'trial') chips.push(h('b', { class: 'chip trial' }, 'ניסיון'));
    if (main == null) chips.push(h('b', { class: 'chip miss' }, g === 'out' ? 'חסר סכום' : g === 'bank' ? 'חסר מספר חשבון' : 'חסרה יתרה'));
    const meta = [s.provider, L.cat[s.category], state.scope === 'home' ? L.owner[s.owner] : null].filter(Boolean).join(' · ');
    return h('button', { type: 'button', class: 'item ' + s.status, onclick: () => openEdit(s), title: s.notes || '' },
      h('i', { class: 'st ' + s.status, title: L.status[s.status] }),
      h('span', { class: 'i-main' }, h('span', { class: 'i-name' }, s.service), h('span', { class: 'i-meta' }, meta)),
      h('span', { class: 'i-chips' }, chips),
      h('span', { class: 'i-amt' + (g === 'debt' ? ' debt' : '') + (s.balance != null && s.balance < 0 ? ' neg' : '') }, main != null ? main : h('span', { class: 'unknown' }, 'לא ידוע'), mainSub ? h('small', null, mainSub) : null));
  }
  function renderTable() {
    const box = $('#sections'); box.replaceChildren();
    const list = filtered();
    const empty = $('#empty');
    empty.classList.toggle('hidden', list.length > 0);
    if (!list.length) empty.textContent = state.subs.length ? 'אין פריטים שמתאימים לסינון.' : (state.scope === 'business' ? 'עדיין אין פריטים של העסק.' : 'עדיין אין פריטים של הבית.');
    const cancelledHidden = !state.status && !state.showCancelled ? state.subs.filter((s) => s.status === 'cancelled').length : 0;
    for (const g of GROUPS) {
      const rows = list.filter((s) => groupOf(s.category) === g.key)
        .sort((a, b) => (a.status === 'cancelled') - (b.status === 'cancelled') || g.cats.indexOf(a.category) - g.cats.indexOf(b.category) || a.service.localeCompare(b.service, 'he'));
      if (!rows.length) continue;
      let total;
      if (g.key === 'out') total = fmtSum(sumCur(rows.filter((s) => s.status === 'active'), monthlyOf)) + ' לחודש';
      else if (g.key === 'bank') total = `${rows.filter(live).length} חשבונות`;
      else total = fmtSum(sumCur(rows.filter(live), (s) => s.balance));
      box.append(h('section', { class: 'grp g-' + g.key },
        h('div', { class: 'grp-head' }, h('h2', null, g.title), h('span', { class: 'grp-count' }, rows.length), h('span', { class: 'grow' }), h('span', { class: 'grp-total' }, total)),
        h('div', { class: 'grp-body' }, rows.map(rowFor))));
    }
    const foot = h('p', { class: 'muted small foot' }, `${list.length} פריטים`);
    if (cancelledHidden) foot.append(' · ', h('button', { type: 'button', class: 'linkbtn', onclick: () => { state.showCancelled = true; renderTable(); } }, `להציג גם ${cancelledHidden} שבוטלו`));
    box.append(foot);
  }
  $('#q').addEventListener('input', (e) => { state.q = e.target.value; renderTable(); });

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
    $('#balanceText').textContent = cat === 'loan' ? 'יתרת חוב' : 'יתרה צבורה';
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
    $('#subtitle').textContent = state.me ? `שלום ${L.owner[state.me.person]} · אתם ב${state.scope === 'business' ? 'עסק, סקויה' : 'בית'}` : '';
    document.title = `המנויים שלנו · ${L.scope[state.scope]}`;
    renderSummary(); renderTable();
  }
  function setScope(sc) {
    state.scope = sc; state.cat = ''; state.owner = ''; state.showCancelled = false;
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

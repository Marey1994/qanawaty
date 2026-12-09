/* Support widget — button + contact form that emails the site owner.
   Self-contained: injects its own styles, markup and handlers. */
(function () {
  var SITE = 'قنواتي';
  var FORM_ACTION = 'https://docs.google.com/forms/d/e/1FAIpQLScn3W6xn-iPnz4gJ8tai6O1V_uEbugE8fWxU9iN4P8BYD3a7w/formResponse';
  var F = { site: 'entry.1805845946', name: 'entry.257176153', contact: 'entry.426184861', message: 'entry.1531566147' };
  var MAIL = 'marey7705@gmail.com';

  if (document.getElementById('spFab')) return;

  var css = `
#spFab{position:fixed;inset-inline-start:14px;bottom:calc(16px + env(safe-area-inset-bottom));z-index:2147483000;
  display:inline-flex;align-items:center;gap:7px;font:inherit;font-size:13.5px;font-weight:800;
  color:#10161d;background:linear-gradient(180deg,#ffd166,var(--gold,#f6b93b));border:0;border-radius:999px;
  padding:10px 16px;cursor:pointer;box-shadow:0 8px 22px rgba(0,0,0,.45);line-height:1}
#spFab svg{width:17px;height:17px;flex:0 0 auto}
#spFab:active{transform:translateY(1px)}
#spFab[hidden]{display:none}
.sp-wrap{position:fixed;inset:0;z-index:2147483001;display:grid;place-items:center;padding:14px}
.sp-wrap[hidden]{display:none}
.sp-bd{position:absolute;inset:0;background:rgba(3,6,10,.72);backdrop-filter:blur(3px)}
.sp-card{position:relative;width:100%;max-width:440px;max-height:88vh;overflow:auto;
  background:var(--card,#121a24);border:1px solid var(--line,#202b38);border-radius:18px;
  padding:16px 16px 14px;color:var(--ink,#eef3f9);box-shadow:0 24px 60px rgba(0,0,0,.6);
  font-family:inherit;text-align:start}
.sp-head{display:flex;align-items:center;gap:10px;margin-bottom:6px}
.sp-title{font-size:17px;font-weight:800;flex:1}
.sp-x{font:inherit;font-size:15px;line-height:1;color:var(--dim,#8b9bad);background:transparent;
  border:1px solid var(--line,#202b38);border-radius:10px;width:32px;height:32px;cursor:pointer}
.sp-sub{margin:0 0 12px;font-size:12.5px;color:var(--dim,#8b9bad);line-height:1.7}
.sp-lbl{display:block;font-size:12.5px;font-weight:700;margin:10px 0 5px;color:var(--ink,#eef3f9)}
.sp-in{width:100%;font:inherit;font-size:13.5px;color:var(--ink,#eef3f9);background:var(--card2,#18222e);
  border:1px solid var(--line,#202b38);border-radius:12px;padding:11px 12px;outline:none}
.sp-in:focus{border-color:var(--gold,#f6b93b);box-shadow:0 0 0 3px rgba(246,185,59,.16)}
.sp-ta{resize:vertical;min-height:96px;line-height:1.6}
.sp-send{width:100%;margin-top:14px;font:inherit;font-size:14px;font-weight:800;color:#10161d;
  background:linear-gradient(180deg,#ffd166,var(--gold,#f6b93b));border:0;border-radius:12px;padding:12px;cursor:pointer}
.sp-send[disabled]{opacity:.6;cursor:default}
.sp-err{margin-top:10px;font-size:12.5px;color:#ff8f88;background:rgba(232,69,60,.12);
  border:1px solid rgba(232,69,60,.35);border-radius:10px;padding:9px 11px;line-height:1.6}
.sp-ok{margin-top:10px;font-size:13px;color:var(--live,#37d99a);background:rgba(55,217,154,.1);
  border:1px solid rgba(55,217,154,.3);border-radius:10px;padding:10px 11px;line-height:1.7}
.sp-foot{margin-top:11px;font-size:11.5px;color:var(--dim,#8b9bad);text-align:center;line-height:1.6}
.sp-foot a{color:var(--gold,#f6b93b);text-decoration:none}`;

  var html = `
<button id="spFab" type="button" aria-haspopup="dialog" aria-controls="spModal">
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/></svg>
  الدعم
</button>
<div class="sp-wrap" id="spModal" hidden>
  <div class="sp-bd" data-sp-close="1"></div>
  <div class="sp-card" role="dialog" aria-modal="true" aria-labelledby="spTitle">
    <div class="sp-head">
      <div class="sp-title" id="spTitle">الدعم والمساعدة</div>
      <button class="sp-x" type="button" data-sp-close="1" aria-label="اقفل">&#10005;</button>
    </div>
    <p class="sp-sub">عندك مشكلة أو اقتراح في <b>${SITE}</b>؟ اكتبها هنا وسيب إيميلك أو رقمك لو تحب نرد عليك.</p>
    <form id="spForm" method="POST" target="spSink" novalidate>
      <label class="sp-lbl" for="spName">الاسم</label>
      <input class="sp-in" id="spName" type="text" autocomplete="name" maxlength="80" placeholder="اسمك">
      <label class="sp-lbl" for="spContact">إيميل أو رقم للرد</label>
      <input class="sp-in" id="spContact" type="text" autocomplete="email" maxlength="120" placeholder="you@mail.com أو 01xxxxxxxxx">
      <label class="sp-lbl" for="spMsg">المشكلة</label>
      <textarea class="sp-in sp-ta" id="spMsg" rows="5" maxlength="2000" placeholder="اكتب التفاصيل هنا..."></textarea>
      <div class="sp-err" id="spErr" hidden></div>
      <button class="sp-send" id="spSend" type="submit">ابعت الرسالة</button>
      <div class="sp-ok" id="spOk" hidden>وصلت رسالتك، شكرًا. هنرد عليك في أقرب وقت.</div>
      <div class="sp-foot">أو ابعت على <a href="mailto:${MAIL}">${MAIL}</a></div>
    </form>
  </div>
</div>
<iframe name="spSink" id="spSink" style="display:none" title="support-sink"></iframe>`;

  var st = document.createElement('style');
  st.textContent = css;
  document.head.appendChild(st);
  document.body.insertAdjacentHTML('beforeend', html);

  var fab = document.getElementById('spFab');
  var modal = document.getElementById('spModal');
  var form = document.getElementById('spForm');
  var nameEl = document.getElementById('spName');
  var contactEl = document.getElementById('spContact');
  var msgEl = document.getElementById('spMsg');
  var errEl = document.getElementById('spErr');
  var okEl = document.getElementById('spOk');
  var sendEl = document.getElementById('spSend');
  var sink = document.getElementById('spSink');
  var waiting = false, timer = null, lastFocus = null;
  // hidden google-form fields
  var hiddenMap = { F: F };
  Object.keys(F).forEach(function (k) {
    var i = document.createElement('input');
    i.type = 'hidden';
    i.name = F[k];
    i.value = (k === 'site') ? SITE : '';
    i.setAttribute('data-sp-h', k);
    form.appendChild(i);
  });


  function open() {
    lastFocus = document.activeElement;
    modal.hidden = false;
    document.documentElement.style.overflow = 'hidden';
    setTimeout(function () { try { nameEl.focus(); } catch (e) {} }, 40);
  }
  function close() {
    modal.hidden = true;
    document.documentElement.style.overflow = '';
    if (lastFocus && lastFocus.focus) { try { lastFocus.focus(); } catch (e) {} }
  }
  function showErr(t) { errEl.textContent = t; errEl.hidden = false; }
  function clearErr() { errEl.hidden = true; errEl.textContent = ''; }
  function done() {
    if (!waiting) return;
    waiting = false;
    if (timer) { clearTimeout(timer); timer = null; }
    sendEl.disabled = false;
    sendEl.textContent = 'ابعت الرسالة';
    okEl.hidden = false;
    form.reset();
    setTimeout(function () { okEl.hidden = true; close(); }, 4000);
  }

  fab.addEventListener('click', open);
  modal.addEventListener('click', function (e) {
    if (e.target && e.target.getAttribute && e.target.getAttribute('data-sp-close')) close();
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && !modal.hidden) close();
  });

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    if (waiting) return;
    clearErr();
    var n = nameEl.value.trim(), c = contactEl.value.trim(), m = msgEl.value.trim();
    if (n.length < 2) { showErr('اكتب اسمك الأول.'); nameEl.focus(); return; }
    if (c.length < 5) { showErr('اكتب إيميل أو رقم نقدر نرد عليه.'); contactEl.focus(); return; }
    if (m.length < 5) { showErr('اكتب المشكلة بتفصيل أكتر شوية.'); msgEl.focus(); return; }
    waiting = true;
    sendEl.disabled = true;
    sendEl.textContent = 'بيتبعت...';
    var hs = form.querySelectorAll('[data-sp-h]');
    for (var i = 0; i < hs.length; i++) { var k = hs[i].getAttribute('data-sp-h'); hs[i].value = (k === 'site') ? SITE : (k === 'name' ? n : k === 'contact' ? c : m); }
    form.action = FORM_ACTION;
    form.submit();
    timer = setTimeout(function () {
      if (!waiting) return;
      waiting = false;
      sendEl.disabled = false;
      sendEl.textContent = 'ابعت الرسالة';
      showErr('مقدرناش نتأكد إن الرسالة وصلت. جرّب تاني، أو ابعت على ' + MAIL + '.');
    }, 15000);
  });

  sink.addEventListener('load', function () { if (waiting) done(); });

  var player = document.getElementById('player');
  if (player && window.MutationObserver) {
    var sync = function () { fab.hidden = !player.hidden; };
    new MutationObserver(sync).observe(player, { attributes: true, attributeFilter: ['hidden'] });
    sync();
  }
})();

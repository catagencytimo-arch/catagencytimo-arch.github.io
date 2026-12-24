/* CAT Agency, English support chat for the partner pages.
   Put <div id="cat-chat"></div> where the chat should appear, then
   <script src="./chat-embed.js" defer></script>
   The visitor's own session stays in this browser, and the messages go to the
   same CAT chat endpoint the Arabic pages use. No token, no third-party account. */
(function () {
  var API = 'https://cat-guide-vercel.vercel.app/api/chat';
  var KEY = 'catvisitor';
  var lastN = 0, busy = false, started = false;

  function clean(t) {
    return String(t == null ? '' : t).replace(/^\[[^\]]{1,24}\]\s*/, '');
  }

  function style() {
    if (document.getElementById('cat-chat-style')) return;
    var st = document.createElement('style');
    st.id = 'cat-chat-style';
    st.textContent =
      '#cat-chat{margin:16px 0 6px;font-family:Manrope,system-ui,sans-serif;color:#141a24;line-height:1.6}' +
      '#cat-chat *{box-sizing:border-box}' +
      '#cat-chat .cc-card{background:#fffdf8;border:1px solid #e3dac7;border-radius:18px;overflow:hidden;box-shadow:0 10px 26px rgba(18,33,47,.07)}' +
      '#cat-chat .cc-hd{display:flex;align-items:center;gap:8px;background:#12212f;color:#fff;padding:12px 15px;font-weight:800;font-size:13.5px;border-bottom:1px solid #1b3044}' +
      '#cat-chat .cc-hd small{font-weight:600;color:#a9bccd;font-size:11px;margin-left:auto}' +
      '#cat-chat .cc-dot{width:9px;height:9px;border-radius:50%;background:#25D366;flex:0 0 auto}' +
      '#cat-chat .cc-msgs{max-height:330px;overflow-y:auto;padding:14px;display:flex;flex-direction:column;gap:9px;background:#f7f3ea}' +
      '#cat-chat .cc-m{max-width:86%;padding:10px 13px;border-radius:14px;font-size:13.5px;line-height:1.6;white-space:pre-wrap;word-break:break-word}' +
      '#cat-chat .cc-m.o{align-self:flex-start;background:#fff;border:1px solid #e3dac7;border-bottom-left-radius:4px}' +
      '#cat-chat .cc-m.v{align-self:flex-end;background:#12212f;color:#fff;border-bottom-right-radius:4px}' +
      '#cat-chat .cc-bd{display:flex;gap:8px;padding:11px;border-top:1px solid #e3dac7;background:#fffdf8}' +
      '#cat-chat textarea{flex:1;min-width:0;resize:none;border-radius:12px;border:1px solid #e3dac7;background:#f7f3ea;color:#141a24;padding:11px;font:inherit;font-size:13.5px}' +
      '#cat-chat button{background:linear-gradient(180deg,#eec96f,#c99a2e);color:#231a05;border:0;border-radius:12px;padding:0 18px;font-weight:800;font-size:13.5px;cursor:pointer;font-family:inherit}' +
      '#cat-chat button[disabled]{opacity:.6}' +
      '#cat-chat .cc-m a{color:#8a6512;font-weight:800}' +
      '#cat-chat .cc-note{font-size:11.5px;color:#8b8375;text-align:center;margin:8px 0 0}';
    document.head.appendChild(st);
  }

  function ck() { try { return localStorage.getItem(KEY) || ''; } catch (e) { return ''; } }
  function setCk(v) { try { if (v) localStorage.setItem(KEY, v); } catch (e) {} }

  function mount() {
    if (started) return;
    var host = document.getElementById('cat-chat');
    if (!host) return;
    started = true;
    style();

    host.innerHTML =
      '<div class="cc-card">' +
        '<div class="cc-hd"><span class="cc-dot"></span> CAT Agency, support<small>a person answers</small></div>' +
        '<div class="cc-msgs" aria-live="polite"><div class="cc-m o">Hello. Write your question here in English and the agency team will answer you.</div></div>' +
        '<div class="cc-bd"><textarea rows="2" placeholder="Your message" aria-label="Your message"></textarea>' +
        '<button type="button">Send</button></div>' +
      '</div>' +
      '<p class="cc-note">Never send a wallet number, a verification code or your withdrawal password here. The agency never asks for them.</p>';

    var msgs = host.querySelector('.cc-msgs');
    var inp = host.querySelector('textarea');
    var btn = host.querySelector('button');

    function add(t, who) {
      var d = document.createElement('div');
      d.className = 'cc-m ' + who;
      d.textContent = clean(t);
      msgs.appendChild(d);
      msgs.scrollTop = msgs.scrollHeight;
      return d;
    }
    function render(list) {
      (list || []).forEach(function (m) {
        if (!m || typeof m.n !== 'number' || m.n <= lastN) return;
        lastN = m.n;
        add(m.t, m.r === 'v' ? 'v' : 'o');
      });
    }
    var off = false;
    function offline() {
      if (off) return;
      off = true;
      var d = document.createElement('div');
      d.className = 'cc-m o';
      d.innerHTML = 'The live chat cannot open from this page. Write to the same team on WhatsApp and they will answer you:' +
        '<br><a href="https://wa.me/201067978859" target="_blank" rel="noopener noreferrer">WhatsApp the agent</a>' +
        ' &#183; <a href="https://wa.me/201558065566" target="_blank" rel="noopener noreferrer">WhatsApp the female agent</a>';
      msgs.appendChild(d);
      msgs.scrollTop = msgs.scrollHeight;
      inp.disabled = true; btn.disabled = true;
      inp.placeholder = 'Use WhatsApp for now';
    }
    function poll() {
      if (busy) return;
      fetch(API + '?since=' + lastN, { headers: { 'x-visitor': ck() }, cache: 'no-store' })
        .then(function (r) { return r.json(); })
        .then(function (j) { if (j && j.ok) render(j.msgs); })
        .catch(function () {});
    }
    function send() {
      var v = (inp.value || '').trim();
      if (!v || busy) return;
      busy = true; btn.disabled = true; inp.value = '';
      var tmp = add(v, 'v');
      tmp.style.opacity = '.65';
      fetch(API, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'x-visitor': ck() },
        body: JSON.stringify({ t: v })
      })
        .then(function (r) { return r.json(); })
        .then(function (j) {
          busy = false; btn.disabled = false;
          if (tmp.parentNode) tmp.parentNode.removeChild(tmp);
          if (j && j.ok) { if (j.visitor) setCk(j.visitor); render(j.msgs); }
          else { if (!inp.value) inp.value = v; offline(); }
        })
        .catch(function () {
          busy = false; btn.disabled = false;
          if (tmp.parentNode) tmp.parentNode.removeChild(tmp);
          if (!inp.value) inp.value = v;
          offline();
        });
    }

    btn.onclick = send;
    inp.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); send(); }
    });

    poll();
    setInterval(poll, 6000);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mount);
  else mount();
})();

/* second agent WhatsApp button (added 24 Dec 2026) */
(function(){try{var L="https://wa.me/201559107281";var as=document.querySelectorAll('a[href*="wa.me/201558065566"]');for(var i=0;i<as.length;i++){var a=as[i];if(a.getAttribute('data-a2')){continue;}var b=a.cloneNode(true);b.setAttribute('href',L);b.setAttribute('data-a2','1');var t=(a.textContent||'').trim();b.textContent=t+' (2)';a.parentNode.insertBefore(b,a.nextSibling);}}catch(e){}})();

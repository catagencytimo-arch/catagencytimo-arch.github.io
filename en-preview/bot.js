/* CAT Agency, English site helper assistant.
   Rule based, answers only from the facts published on this site. */
(function () {
  var JOIN = 'https://catagency-apply.com/join';
  var WA_HER = 'https://wa.me/201558065566';
  var WA_HIM = 'https://wa.me/201067978859';

  var CSS =
    '#cb-btn{position:fixed;right:14px;bottom:16px;z-index:9998;width:56px;height:56px;border-radius:50%;border:0;cursor:pointer;background:linear-gradient(180deg,#eec96f,#c99a2e);color:#231a05;box-shadow:0 8px 24px rgba(18,33,47,.3);display:flex;align-items:center;justify-content:center}' +
    '#cb-btn svg{width:26px;height:26px}' +
    '#cb-btn::after{content:"";position:absolute;inset:0;border-radius:50%;box-shadow:0 0 0 0 rgba(201,154,46,.5);animation:cbr 2.4s infinite}' +
    '@keyframes cbr{0%{box-shadow:0 0 0 0 rgba(201,154,46,.45)}70%{box-shadow:0 0 0 16px rgba(201,154,46,0)}100%{box-shadow:0 0 0 0 rgba(201,154,46,0)}}' +
    '#cb{position:fixed;right:12px;bottom:80px;z-index:9999;width:min(360px,calc(100vw - 24px));height:min(540px,calc(100vh - 110px));display:none;flex-direction:column;background:#fffdf8;border:1px solid #e3dac7;border-radius:18px;overflow:hidden;box-shadow:0 18px 48px rgba(18,33,47,.28);font-family:Manrope,system-ui,sans-serif;color:#141a24}' +
    '#cb.o{display:flex}' +
    '#cb-h{background:#12212f;padding:11px 14px;display:flex;justify-content:space-between;align-items:center;gap:8px}' +
    '#cb-h b{color:#fff;font-size:14px;font-weight:800}#cb-h small{display:block;color:#a9bccd;font-size:11px;font-weight:600}' +
    '#cb-x{background:none;border:0;color:#fff;font-size:22px;cursor:pointer;line-height:1}' +
    '#cb-m{flex:1;overflow-y:auto;padding:12px;display:flex;flex-direction:column;gap:8px;background:#f7f3ea}' +
    '.cm{max-width:88%;padding:9px 12px;border-radius:14px;font-size:13.5px;line-height:1.6;white-space:pre-line}' +
    '.cm.b{background:#fff;border:1px solid #e3dac7;align-self:flex-start;border-bottom-left-radius:4px}' +
    '.cm.u{background:#12212f;color:#fff;align-self:flex-end;border-bottom-right-radius:4px}' +
    '.cm a{color:#8a6512;font-weight:800}' +
    '.cq{display:flex;flex-wrap:wrap;gap:6px;padding:0 12px 9px;background:#f7f3ea}' +
    '.cq button{background:#fff;color:#12212f;border:1px solid #d8cdb5;border-radius:999px;padding:6px 11px;font:700 12px Manrope,sans-serif;cursor:pointer}' +
    '.cq button:hover{border-color:#c99a2e}' +
    '#cb-f{display:flex;gap:6px;padding:9px;border-top:1px solid #e3dac7;background:#fffdf8}' +
    '#cb-i{flex:1;min-width:0;background:#f7f3ea;border:1px solid #e3dac7;border-radius:999px;padding:9px 13px;color:#141a24;font:13.5px Manrope,sans-serif}' +
    '#cb-s{background:linear-gradient(180deg,#eec96f,#c99a2e);border:0;border-radius:999px;color:#231a05;font:800 13px Manrope,sans-serif;padding:0 16px;cursor:pointer}';

  var TOPICS = [
    { k: ['sign up', 'signup', 'register', 'registration', 'start', 'join', 'how do i begin', 'apply'],
      a: 'Sign-up is free. Install Timo Club, register, and type the invite code RWBDUY in the code box on the sign-up screen. Then do the verification inside the app, fill your profile, and start answering messages.\n\nRegister here: ' + JOIN },
    { k: ['code', 'invite', 'rwbduy'],
      a: 'RWBDUY is the invite code. You type it in the code box on the app sign-up screen. It is what links your account to the agency, and it is what gets you the training, the profile pictures and the follow-up.' },
    { k: ['fee', 'fees', 'pay to', 'cost', 'price', 'deposit', 'money to start', 'charge'],
      a: 'Nothing to pay. No sign-up fee, no deposit, and the training is free. Anyone who asks you for money to join is not from the agency.' },
    { k: ['experience', 'no experience', 'training', 'learn'],
      a: 'No previous experience is needed. The training happens inside the app and you start with text messages.' },
    { k: ['age', 'old', 'years', '18'],
      a: 'The work is for women aged 18 and above.' },
    { k: ['hours', 'time', 'shift', 'target', 'schedule', 'night'],
      a: 'There are no shifts, no timetable and no target number of messages. You answer when you can and stop when you want. Working at night is fine.' },
    { k: ['call', 'voice', 'video', 'camera'],
      a: 'Voice and video calls are optional. If you want to work on text messages only, you work on text messages only.' },
    { k: ['how much', 'pay', 'paid', 'diamond', 'rate', 'worth', 'earn', 'salary', 'income'],
      a: 'A message is paid between 140 and 340 diamonds, and every 20,000 diamonds is one US dollar. The smallest withdrawal is 20,000 diamonds. The price per message rises from level 16 inside the app.\n\nEarnings differ from one woman to another depending on activity. There is no guaranteed income.' },
    { k: ['withdraw', 'withdrawal', 'cash out', 'cashout', 'payout'],
      a: 'From inside the app: account page, then earnings, then withdraw. Choose the amount from the tiers on the screen, choose the method shown, type your details, read the confirmation, and confirm. You can follow the status in the records section.' },
    { k: ['method', 'bank', 'usdt', 'wallet', 'paypal'],
      a: 'The methods are a bank account, a bank wallet, or USDT. What appears on your own withdrawal screen is what is available for your account, so check that screen before you count on a method.' },
    { k: ['scam', 'real', 'trust', 'fake', 'legit'],
      a: 'We do not promise earnings, so check us yourself: look at the real withdrawal screenshots, try the practice chat on the home page, and ask the team anything.\n\nThe agency never asks for money, never asks for your withdrawal password, never asks for a card photo, and never asks for a code sent to you.' },
    { k: ['country', 'bangladesh', 'turkey', 'india', 'pakistan', 'abroad', 'outside'],
      a: 'If you can install Timo Club and pass the verification inside it, you can register from wherever you are. Check your own withdrawal screen for the methods available to your account.' },
    { k: ['arabic', 'language', 'english'],
      a: 'The chats inside the app are mostly in Arabic. If you do not read Arabic, ask the team on WhatsApp before you start whether it works for you.' },
    { k: ['safe', 'safety', 'password', 'card', 'personal'],
      a: 'Keep the chat inside the app. Never share your number, your social accounts, your card details, your withdrawal password, or a code sent to you. Nobody from the agency needs any of them.' },
    { k: ['whatsapp', 'contact', 'human', 'support', 'agent', 'team'],
      a: 'The agent and the female agent are both on WhatsApp. The agent: ' + WA_HIM + '\nThe female agent: ' + WA_HER },
    { k: ['timo', 'app', 'what is'],
      a: 'Timo Club is a chat app. People write to you inside it, you answer, and every message you answer is counted in diamonds. Diamonds turn into money and you withdraw from inside the app.' },
    { k: ['agency', 'cat'],
      a: 'CAT Agency is an official approved agency inside the Timo Club app. We are not the app administration and not its support team.' }
  ];

  var CHIPS = ['How do I start?', 'What does it pay?', 'Is it free?', 'How do I withdraw?', 'Am I old enough?', 'Is it real?'];

  function el(tag, cls, txt) {
    var d = document.createElement(tag);
    if (cls) d.className = cls;
    if (txt != null) d.textContent = txt;
    return d;
  }

  function mount() {
    if (document.getElementById('cb-btn')) return;
    var st = document.createElement('style');
    st.textContent = CSS;
    document.head.appendChild(st);

    var btn = document.createElement('button');
    btn.id = 'cb-btn';
    btn.type = 'button';
    btn.setAttribute('aria-label', 'Open the helper assistant');
    btn.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M21 11.5a8.5 8.5 0 0 1-8.5 8.5H7l-4 3v-6.2A8.5 8.5 0 0 1 12.5 3 8.5 8.5 0 0 1 21 11.5z"/><path d="M8.5 11h.01M12 11h.01M15.5 11h.01"/></svg>';
    document.body.appendChild(btn);

    var box = el('div');
    box.id = 'cb';
    box.setAttribute('role', 'dialog');
    box.setAttribute('aria-label', 'Helper assistant');
    box.innerHTML =
      '<div id="cb-h"><div><b>CAT helper</b><small>Answers from this page, not a person</small></div><button id="cb-x" type="button" aria-label="Close">&times;</button></div>' +
      '<div id="cb-m"></div><div class="cq"></div>' +
      '<form id="cb-f"><input id="cb-i" type="text" placeholder="Ask about the work, pay, or the code" aria-label="Your question"><button id="cb-s" type="submit">Send</button></form>';
    document.body.appendChild(box);

    var msgs = box.querySelector('#cb-m'), chips = box.querySelector('.cq'), form = box.querySelector('#cb-f'), inp = box.querySelector('#cb-i');

    function add(text, who) {
      var d = el('div', 'cm ' + who);
      d.textContent = text;
      msgs.appendChild(d);
      msgs.scrollTop = msgs.scrollHeight;
      return d;
    }
    function answer(q) {
      var low = ' ' + q.toLowerCase() + ' ';
      var best = null, bestScore = 0;
      TOPICS.forEach(function (t) {
        var score = 0;
        t.k.forEach(function (kw) { if (low.indexOf(kw) > -1) score += kw.length; });
        if (score > bestScore) { bestScore = score; best = t; }
      });
      if (!best) {
        return 'I answer from this page only, so I may not have that one. Two good places: the FAQ page, and the team on WhatsApp at ' + WA_HIM + '.\n\nWhat I can answer: sign-up, the code RWBDUY, fees, age, hours, calls, pay, withdrawal, safety.';
      }
      return best.a;
    }
    function ask(q) {
      if (!q) return;
      add(q, 'u');
      var a = el('div', 'cm b', '...');
      msgs.appendChild(a);
      msgs.scrollTop = msgs.scrollHeight;
      setTimeout(function () { a.textContent = answer(q); msgs.scrollTop = msgs.scrollHeight; }, 420);
    }
    CHIPS.forEach(function (c) {
      var b = el('button', '', c);
      b.type = 'button';
      b.onclick = function () { ask(c); };
      chips.appendChild(b);
    });
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var v = (inp.value || '').trim();
      inp.value = '';
      ask(v);
    });
    btn.onclick = function () {
      box.classList.toggle('o');
      if (box.classList.contains('o') && !msgs.children.length) {
        add('Hello. I answer from this page: the work, the pay, the invite code, the withdrawal and the safety rules. What would you like to know?', 'b');
      }
    };
    box.querySelector('#cb-x').onclick = function () { box.classList.remove('o'); };
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mount);
  else mount();
})();

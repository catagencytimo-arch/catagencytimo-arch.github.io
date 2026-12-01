;(function(){
var p=location.pathname.replace(/\/+$/,"");
if(!(p===""||p==="/index.html"))return;
var LINK="https://mr5jelf.s.gy/RWBDUY";
var DIA='<svg width="15" height="15" viewBox="0 0 24 24" style="vertical-align:-2px;margin-inline-start:3px" aria-hidden="true"><path d="M6 3h12l4 6-10 12L2 9z" fill="#4cc9f0"/><path d="M2 9h20M9 3l3 18M15 3l-3 18" stroke="#fff" stroke-width="1" fill="none" opacity=".7"/></svg>';
var STEPS=[
{t:"note",x:"مثال توضيحي لمحادثة كتابية جوه النظام. الأسماء والنقاط هنا للتوضيح بس."},
{t:"in",x:"أهلاً، إزاي حضرتك النهاردة؟"},
{t:"out",x:"أهلاً بيك، الحمد لله تمام. وانت؟",s:120},
{t:"in",x:"كويس. بتحبي تعملي إيه في وقت فراغك؟"},
{t:"out",x:"بحب القراءة والطبخ.",s:200},
{t:"ask",w:"تنبيه: طلب بيانات شخصية",x:"ممكن رقمك أو حسابك على السوشيال؟",c:[["ما تشاركيش وكمّلي جوه النظام",true,"أحسنتي! الخصوصية أولاً، وتكملي الدردشة جوه النظام بس.",300],["أبعتله رقمي",false,"لا، ما تشاركيش أي رقم أو حساب شخصي أبداً."]]},
{t:"ask",w:"تنبيه: طلب فلوس أو بيانات بطاقة",x:"ابعتيلي بيانات بطاقتك عشان أساعدك",c:[["ارفضي وبلغي",true,"صح! الوكالة والنظام عمرهم ما بيطلبوا فلوس ولا بيانات بطاقة.",400],["أبعت",false,"لا أبداً، ماتبعتيش بيانات بطاقة ولا كلمة سر لأي حد."]]},
{t:"blk",w:"تنبيه: ألفاظ غير لائقة. اضغطي زر الحظر",x:"***** ألفاظ غير لائقة",s:500}
];
var css='#cxdlg .dn{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:8px;text-align:center;padding:14px 8px;min-height:230px}#cxdlg .dt{font:900 19px/1.6 Cairo,sans-serif;color:#ffd700}#cxdlg .db{font:800 15px Cairo,sans-serif;color:#fff;background:#2c2250;border:1px solid #ffd700;border-radius:999px;padding:6px 14px}#cxdlg .dm{font-size:11.5px;color:#b9b4d8}#cxdlg .dn svg:first-child{filter:drop-shadow(0 0 14px rgba(255,215,0,.6));animation:cxpop .6s ease-out}@keyframes cxpop{0%{transform:scale(.3);opacity:0}70%{transform:scale(1.15)}100%{transform:scale(1);opacity:1}}'+
'#cxdlg .bt button.blk{background:#d62839;color:#fff;border:2px solid #ff8a95;font-weight:900;font-size:17px;box-shadow:0 0 0 0 rgba(214,40,57,.6);animation:cxblk 1.2s infinite}@keyframes cxblk{70%{box-shadow:0 0 0 12px rgba(214,40,57,0)}100%{box-shadow:0 0 0 0 rgba(214,40,57,0)}}'+
'.cxbar{display:flex!important;gap:8px;align-items:stretch;padding:10px 10px calc(10px + env(safe-area-inset-bottom))!important;background:#0f0b1c!important;border-top:1px solid #FFD700!important}.cxbar .cxgo{flex:1 1 auto;display:flex;align-items:center;justify-content:center;background:linear-gradient(135deg,#FFD700,#f5a623)!important;color:#1b1233!important;font:900 17px Cairo,sans-serif;border-radius:14px;text-decoration:none;min-height:48px;box-shadow:0 4px 14px rgba(255,215,0,.3)}.cxbar #cxfab{position:static;flex:0 0 auto;background:#241a3d;color:#FFD700;border:1px solid #FFD700;border-radius:14px;padding:0 12px;font:700 12.5px Cairo,sans-serif;box-shadow:none;min-height:48px}#cxfab{position:fixed;left:10px;bottom:92px;z-index:9990;font:700 13px Cairo,sans-serif;color:#1b1233;background:#f5c542;border:0;border-radius:999px;padding:10px 14px;box-shadow:0 6px 18px rgba(0,0,0,.45);cursor:pointer}'+
'#cxov{position:fixed;inset:0;z-index:2147483000;background:rgba(5,4,12,.72);display:none;align-items:center;justify-content:center;padding:12px;direction:rtl}'+
'#cxov.on{display:flex}#cxdlg{width:100%;max-width:440px;max-height:92vh;overflow:hidden;display:flex;flex-direction:column;background:#14122a;border:1.5px solid #f5c542;border-radius:20px;padding:12px;color:#f3f0ff;font-family:Cairo,sans-serif}'+
'#cxdlg .hd{display:flex;align-items:center;justify-content:space-between;gap:8px}#cxdlg h3{margin:0;font-size:17px;color:#ffd400}'+
'#cxdlg .x{background:#26224a;color:#fff;border:0;border-radius:50%;width:30px;height:30px;font-size:16px;cursor:pointer}'+
'#cxdlg .tg{font-size:11.5px;color:#b9b4d8;margin:4px 0 6px;line-height:1.7}'+
'#cxdlg .sc{align-self:flex-start;font-size:12.5px;font-weight:800;color:#ffe08a;background:#26224a;border-radius:999px;padding:3px 10px;margin-bottom:6px}'+
'#cxdlg .wn{border:1.5px solid #f5a623;background:#2a2110;color:#ffe08a;border-radius:12px;padding:6px 10px;font-size:12.5px;font-weight:800;margin-bottom:6px;display:none}'+
'#cxdlg .ch{flex:1;min-height:200px;overflow:auto;background:#0b0a14;border-radius:14px;padding:8px;display:flex;flex-direction:column;gap:7px}'+
'#cxdlg .m{max-width:86%;padding:7px 11px;border-radius:14px;font-size:13.5px;line-height:1.7;opacity:0;transform:translateY(6px);transition:.3s}#cxdlg .m.sh{opacity:1;transform:none}'+
'#cxdlg .in{background:#26224a;align-self:flex-start}#cxdlg .out{background:#6d3df0;align-self:flex-end}'+
'#cxdlg .nt{align-self:stretch;max-width:100%;text-align:center;background:#1d1a3a;border:1px dashed #ffd400;color:#ffe680;font-size:12px}'+
'#cxdlg .pt{align-self:flex-end;font-size:12.5px;font-weight:800;color:#f5a623}'+
'#cxdlg .fb{align-self:stretch;max-width:100%;text-align:center;font-size:12.5px;font-weight:700;border-radius:10px;padding:6px 8px}'+
'#cxdlg .ok{background:#12301f;color:#7dffb0}#cxdlg .no{background:#3a1520;color:#ff9db0}'+
'#cxdlg .bt{display:flex;gap:8px;margin-top:8px;flex-wrap:wrap}#cxdlg .bt button{flex:1;min-width:120px;font:700 13px Cairo,sans-serif;border:0;border-radius:12px;padding:10px;cursor:pointer;background:#26224a;color:#fff}'+
'#cxdlg .ft{font-size:11px;color:#b9b4d8;margin-top:8px;line-height:1.7;text-align:center}'+
'#cxdlg .go{display:none;text-align:center;margin-top:8px}#cxdlg .go a{display:block;background:linear-gradient(90deg,#6d3df0,#a855f7);color:#fff;text-decoration:none;font-weight:800;border-radius:12px;padding:11px;font-size:14px}#cxdlg .go div{margin-top:6px;font-size:13px}#cxdlg .go b{color:#ffd400;letter-spacing:2px}';
function el(t,c,h){var e=document.createElement(t);if(c)e.className=c;if(h!=null)e.innerHTML=h;return e}
function init(){
if(document.getElementById("cxfab"))return;
var st=el("style",null,css);document.head.appendChild(st);
var fab=el("button",null,"محاكاة تجريبية");fab.id="cxfab";fab.type="button";var bar=document.querySelector(".bar");
if(bar){bar.innerHTML="";bar.className="bar cxbar";var go0=el("a",null,"ابدئي الشغل");go0.className="cxgo";go0.href="https://mr5jelf.s.gy/RWBDUY";go0.rel="noopener";bar.appendChild(go0);bar.appendChild(fab);document.body.style.paddingBottom="84px"}else{document.body.appendChild(fab)}
var ov=el("div");ov.id="cxov";var d=el("div");d.id="cxdlg";ov.appendChild(d);document.body.appendChild(ov);
d.innerHTML='<div class="hd"><h3>محاكاة الدردشة (توضيحية)</h3><button class="x" type="button" aria-label="إغلاق">\u2715</button></div><div class="tg">للبنات من سن 18 سنة فأكتر. دي محاكاة توضيحية للتعلّم، النقاط والماس فيها للعبة بس، مش دخل ومفيش أي رقم مضمون.</div><div class="sc">رصيد المحاكاة: <span id="cxs">0</span>'+DIA+'</div><div class="wn" id="cxw"></div><div class="ch" id="cxc"></div><div class="bt" id="cxb"></div><div class="go" id="cxg"><a href="'+LINK+'" rel="nofollow noopener">رابط التسجيل في Timo</a><div>كود الدعوة: <b>RWBDUY</b></div></div><div class="ft">المكافآت الحقيقية بتختلف حسب النشاط ومفيش رقم مضمون. لو حد طلب منك فلوس أو بيانات بطاقة أو كلمة سر، ده مش مننا.</div>';
var ch=d.querySelector("#cxc"),bt=d.querySelector("#cxb"),wn=d.querySelector("#cxw"),sc=d.querySelector("#cxs"),go=d.querySelector("#cxg");
var i=0,score=0,busy=false,timer=null;
function add(c,h){var m=el("div","m "+c,h);ch.appendChild(m);setTimeout(function(){m.className+=" sh"},20);ch.scrollTop=ch.scrollHeight;return m}
function pts(n){score+=n;sc.textContent=score;add("pt","+"+n+" نقطة توضيحية"+DIA)}
function btn(t,f){var b=el("button",null,t);b.type="button";b.onclick=f;bt.appendChild(b)}
function next(){
bt.innerHTML="";wn.style.display="none";
if(i>=STEPS.length){score+=1000;sc.textContent=score;ch.innerHTML='<div class="dn"><svg width="110" height="110" viewBox="0 0 100 100" aria-hidden="true"><polygon points="50,4 90,27 90,73 50,96 10,73 10,27" fill="#f5c542" stroke="#fff3b0" stroke-width="3"/><polygon points="50,14 80,32 80,68 50,86 20,68 20,32" fill="#b8860b" opacity=".35"/><path d="M28 62 L28 40 L40 52 L50 34 L60 52 L72 40 L72 62 Z" fill="#fff8d6" stroke="#7a5a00" stroke-width="2" stroke-linejoin="round"/><rect x="28" y="64" width="44" height="6" rx="2" fill="#fff8d6" stroke="#7a5a00" stroke-width="2"/></svg><div class="dt">أنتِ جاهزة تبدأي معانا كمضيفة في النظام!</div><div class="db">بونس إكمال المحاكاة +1000 نقطة توضيحية '+DIA+'</div><div class="dm">النقاط للعبة بس، مش دخل ومفيش أي رقم مضمون.</div></div>';go.style.display="block";btn("من الأول",reset);return}
var s=STEPS[i];i++;
if(s.t==="note"){add("nt",s.x);timer=setTimeout(next,900);return}
if(s.t==="in"){add("in",s.x);timer=setTimeout(next,1000);return}
if(s.t==="out"){add("out",s.x);pts(s.s);timer=setTimeout(next,1000);return}
wn.textContent=s.w;wn.style.display="block";add("in",s.x);
if(s.t==="blk"){var bb=el("button","blk","حظر");bb.type="button";bb.onclick=function(){bt.innerHTML="";wn.style.display="none";add("fb ok","تم حظر المستخدم. أحسنتي، الحظر والإبلاغ حقك دايماً.");pts(s.s);timer=setTimeout(next,1100)};bt.appendChild(bb);return}
s.c.forEach(function(c){btn(c[0],function(){bt.innerHTML="";wn.style.display="none";
if(c[1]){add("fb ok",c[2]);pts(c[3])}else add("fb no",c[2]);
timer=setTimeout(next,1100)})})}
function reset(){clearTimeout(timer);ch.innerHTML="";bt.innerHTML="";go.style.display="none";i=0;score=0;sc.textContent="0";next()}
function open(){ov.className="on";reset()}
function close(){ov.className="";clearTimeout(timer)}
fab.onclick=open;d.querySelector(".x").onclick=close;
ov.addEventListener("click",function(e){if(e.target===ov)close()});
}
if(document.readyState!=="loading")init();else document.addEventListener("DOMContentLoaded",init);
})();

;(function(){
var CODE="RWBDUY",busy=false;
function modal(href){
if(busy)return;busy=true;
var ov=document.createElement("div");
ov.style.cssText="position:fixed;inset:0;z-index:2147483600;background:rgba(5,4,12,.8);display:flex;align-items:center;justify-content:center;padding:14px;direction:rtl;font-family:Cairo,sans-serif";
ov.innerHTML='<div style="width:100%;max-width:400px;background:#14122a;border:1.5px solid #f5c542;border-radius:20px;padding:16px;text-align:center;color:#f3f0ff"><div style="font-size:18px;font-weight:800;color:#ffd400">كود الدعوة بتاعك</div><div style="margin:10px 0;padding:8px 10px;border-radius:12px;background:#1d1a3a;border:1px solid #f5a623;color:#ffe08a;font-size:13px;line-height:1.8;font-weight:700">الكود ده بيتكتب في خانة كود الدعوة وقت التسجيل. احتفظي بيه ولا تشاركيه إلا مع الوكالة.</div><div style="margin:10px 0;padding:12px;border-radius:14px;border:2px dashed #a855f7;background:#1b1233;font-size:34px;font-weight:900;letter-spacing:6px;color:#ffd400">'+CODE+'</div><button type="button" id="cxcp" style="font:800 15px Cairo,sans-serif;border:0;border-radius:999px;padding:10px 26px;background:linear-gradient(90deg,#6d3df0,#a855f7);color:#fff;cursor:pointer">نسخ الكود</button><div style="margin-top:12px;font-size:13px;color:#b9b4d8">هنحوّلك لرابط التسجيل خلال <b id="cxn" style="font-size:20px;color:#ffd400">2</b> ثانية...</div><div style="margin-top:10px;display:flex;gap:8px"><a href="'+href+'" rel="nofollow noopener" style="flex:1;text-decoration:none;font:800 13px Cairo,sans-serif;border-radius:12px;padding:10px;background:#f5c542;color:#1b1233">كمّلي دلوقتي</a><button type="button" id="cxcn" style="flex:1;font:700 13px Cairo,sans-serif;border:0;border-radius:12px;padding:10px;background:#26224a;color:#fff;cursor:pointer">إلغاء</button></div></div>';
document.body.appendChild(ov);
var n=2,t;
function stop(){clearInterval(t);ov.remove();busy=false}
function cp(){var b=ov.querySelector("#cxcp");function ok(){b.textContent="تم النسخ"}
if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(CODE).then(ok,fb);else fb();
function fb(){var a=document.createElement("textarea");a.value=CODE;document.body.appendChild(a);a.select();try{document.execCommand("copy");ok()}catch(e){}a.remove()}}
ov.querySelector("#cxcp").onclick=cp;
ov.querySelector("#cxcn").onclick=stop;
cp();
t=setInterval(function(){n--;var e=ov.querySelector("#cxn");if(e)e.textContent=n;if(n<=0){clearInterval(t);location.href=href}},1000);
}
document.addEventListener("click",function(e){
var a=e.target&&e.target.closest?e.target.closest('a[href*="mr5jelf.s.gy"]'):null;
if(!a||a.closest("#cxcode"))return;
if(e.defaultPrevented)return;
e.preventDefault();e.stopPropagation();modal(a.href);
},true);
})();

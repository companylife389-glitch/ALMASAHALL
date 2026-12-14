/* قاعة الماسية: الاتصال بـ Supabase، الحجز، التقويم، الآراء، ولوحة التحكم */
(function(){
"use strict";
var SB="https://jtemnxxxgdnjnbcgyybc.supabase.co",SK="eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imp0ZW1ueHh4Z2Ruam5iY2d5eWJjIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTcyMzUyODEsImV4cCI6MjExMjgxMTI4MX0.AxDUN3Jo65NbO7wUg-e8lLSET8Qq3YALJhyQYiT2WV4";
var $=function(i){return document.getElementById(i)},hero=document.querySelector(".hero"),C={},R=[],S=[],PIN="",HIST=[],cur="o",CM=new Date();
CM=new Date(CM.getFullYear(),CM.getMonth(),1);
try{PIN=sessionStorage.getItem("ap")||""}catch(e){}

/* ===== أدوات عامة ===== */
function E(t,c,x){var e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e}
function ic(d){return'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="'+d+'"/></svg>'}
function api(p,o){o=o||{};var h={apikey:SK,Authorization:"Bearer "+SK,"Content-Type":"application/json"};if(o.min)h.Prefer="return=minimal";
return fetch(SB+"/rest/v1/"+p,{method:o.m||"GET",headers:h,body:o.b?JSON.stringify(o.b):undefined}).then(function(r){return r.text().then(function(t){if(!r.ok)throw{status:r.status,msg:t};return t?JSON.parse(t):null})})}
function rpc(f,a){return api("rpc/"+f,{m:"POST",b:a})}
function toast(m){var t=E("div","toast",m);t.setAttribute("role","status");document.body.appendChild(t);setTimeout(function(){t.remove()},3600)}
function pad(n){return(n<10?"0":"")+n}function iso(d){return d.getFullYear()+"-"+pad(d.getMonth()+1)+"-"+pad(d.getDate())}
var fd=function(d){return new Date(d+"T00:00").toLocaleDateString("ar-EG",{weekday:"long",day:"numeric",month:"long",year:"numeric"})};
var ft=function(t){return new Date(t).toLocaleTimeString("ar-EG",{hour:"numeric",minute:"2-digit",hour12:true})};
function jp(s,d){try{var j=JSON.parse(s);if(Array.isArray(j))return j}catch(e){}return d}
function jo(s){try{var j=JSON.parse(s);if(j&&typeof j==="object"&&!Array.isArray(j))return j}catch(e){}return{}}
function cp(o){return Object.assign({},o)}
/* تنظيف الروابط والصور: لا يُقبل إلا الآمن */
function su(u,web){u=String(u||"").trim();return(web?/^https?:\/\//i:/^(https?:\/\/|tel:|mailto:|#)/i).test(u)&&!/[\s"'<>`]/.test(u)?u:""}
function si(u){if(typeof u!=="string"||!u)return"";if(/^data:image\/(png|jpe?g|webp|gif);base64,[A-Za-z0-9+\/=]+$/.test(u))return u;if(/^https?:\/\/[^\s"'()<>`\\]+$/i.test(u)||/^[\w.\-]+\.(jpe?g|png|webp|gif|svg)$/i.test(u))return u;return""}
function shrink(f,mx,png,cb){if(!/^image\//.test(f.type)){toast("اختر ملف صورة");return}var r=new FileReader();r.onload=function(){var im=new Image();im.onload=function(){var k=Math.min(1,mx/Math.max(im.width,im.height)),c=document.createElement("canvas");c.width=Math.round(im.width*k);c.height=Math.round(im.height*k);c.getContext("2d").drawImage(im,0,0,c.width,c.height);cb(png?c.toDataURL("image/png"):c.toDataURL("image/jpeg",.8))};im.onerror=function(){toast("تعذر قراءة الصورة")};im.src=r.result};r.readAsDataURL(f)}
var io=null;if("IntersectionObserver"in window&&!matchMedia("(prefers-reduced-motion: reduce)").matches)io=new IntersectionObserver(function(es){es.forEach(function(x){if(x.isIntersecting){x.target.classList.add("in");io.unobserve(x.target)}})},{threshold:.1});
function watch(e,i){if(!io)return;e.classList.add("rz");e.style.setProperty("--i",i||0);io.observe(e)}

/* ===== القيم الافتراضية (تُقرأ من الصفحة نفسها) ===== */
var bf=$("bf"),fe=bf.elements;
var ED=[],L0=document.querySelector(".hlogo").src,H0="hero-bg.jpg";
[].forEach.call(document.querySelectorAll('nav a,.hero h1,.hero-copy p,.hero-copy .btn,section h2,.lead,.bside h3,.bside li,.mapinfo h3,.mapinfo p,.cbtn:not([href^="tel:"]) span,.sched h3,.sched>p,.ex legend,#bf label>span,#rf label>span,#bf button,#rf button,#bn,footer'),function(e){if(!e.children.length&&e.textContent.trim()){e.dataset.d=e.textContent;ED.push(e)}});
var DH=[].map.call(document.querySelectorAll(".halls .hall"),function(e){return{h:e.querySelector("h3").textContent,p:e.querySelector("p").textContent,b:e.querySelector("b").textContent}});
var DP=[].map.call(document.querySelectorAll(".pk .pkg"),function(e){var t=e.querySelector(".tag");return{n:e.querySelector("h3").textContent,tag:t?t.textContent:"",f:[].map.call(e.querySelectorAll("li"),function(l){return l.textContent})}});
var DX=["ألعاب نارية","زفة بالمزمار والطبول","دي جي وفرقة موسيقية","تصوير فيديو","تصوير بالدرون","مصور فوتوغرافي","دخان وثلج جاف","إضاءة ليزر","تنسيق ورد إضافي","كيك وحلويات","سيارة الزفاف","شاشات LED"];
var DT=[].map.call(fe.t.options,function(o){return o.textContent});
var M0=$("mf").getAttribute("src"),ML0=$("mlink").getAttribute("href"),TT0=document.title,MD0=(document.querySelector('meta[name="description"]')||{}).content||"";
document.querySelector(".halls")._s=JSON.stringify(DH);document.querySelector(".pk")._s=JSON.stringify(DP);fe.t._s=JSON.stringify(DT);bf._s="{}";
var SEC=[["halls","القاعات"],["about","نص وصورة"],["packages","الباقات"],["book","الحجز والتقويم"],["gallery","المعرض"],["reviews","الآراء"],["studio","استوديو بطاقات الدعوة"],["contact","الموقع والتواصل"]];
var TV={gold:"--gold",gold2:"--gold2",champ:"--champ",navy:"--navy",deep:"--deep",ivory:"--ivory"};
var PRE=[["ذهبي ملكي (الأصلي)",{}],["وردي ذهبي",{gold:"#D98BA0",gold2:"#B0566F",champ:"#F3D9DE",navy:"#2A1A24",deep:"#170E14",ivory:"#FDF6F7"}],["زمردي",{gold:"#D9B26B",gold2:"#B98A3E",champ:"#F0D9A8",navy:"#0F3D3E",deep:"#0A2A2B",ivory:"#F6FBF8"}],["عنابي",{gold:"#E0B56A",gold2:"#B8873C",champ:"#F3DFB5",navy:"#4A1220",deep:"#2A0A12",ivory:"#FBF4F1"}],["أزرق ملكي",{gold:"#C9A24B",gold2:"#9A7A2E",champ:"#E8D49E",navy:"#14284B",deep:"#0A1630",ivory:"#F4F6FB"}]];

/* ===== المعرض ===== */
var D=window.GAL.map(function(x){return{c:x[0],t:x[1],u:x[2]}});
var G=D.map(function(x,i){return{c:x.c,t:x.t,u:"@"+i}});
function ru(u){return u&&u[0]==="@"?(D[+u.slice(1)]||{}).u:u}
function drawG(){var gr=$("grid"),ch=$("chips"),sg=JSON.stringify(G);if(gr._s===sg)return;gr._s=sg;gr.textContent="";ch.textContent="";
G.forEach(function(it){var d=E("div","tile"),im=E("img");d.dataset.c=it.c;im.src=si(ru(it.u));im.alt=it.t;im.loading="lazy";im.decoding="async";d.append(im,E("span",null,it.t));gr.appendChild(d)});
["الكل"].concat(G.map(function(x){return x.c}).filter(function(c,i,a){return c&&a.indexOf(c)===i})).forEach(function(c,i){var b=E("button","chip",c);b.type="button";b.setAttribute("aria-pressed",i==0);b.onclick=function(){[].forEach.call(ch.children,function(x){x.setAttribute("aria-pressed",x===b)});[].forEach.call(gr.children,function(t){t.hidden=!(i==0||t.dataset.c==c)})};ch.appendChild(b)})}

/* ===== أرقام التواصل ===== */
var NUMS0=[{n:"201095947043",l:"الرقم الرئيسي"}];
function nums(){var a=jp(C.nums,null);if(a){a=a.filter(function(x){return x&&x.n});if(a.length)return a}return NUMS0}
function loc(n){return n.indexOf("20")==0?"0"+n.slice(2):n}
function norm(v){v=String(v).replace(/[^\d]/g,"");return v.length==11&&v[0]=="0"?"20"+v.slice(1):v}
function applyNums(){var n=nums()[0].n;document.querySelectorAll('a[href^="tel:"]').forEach(function(a){a.href="tel:+"+n;var s=a.querySelector("span");if(s)s.textContent="اتصل بنا "+loc(n);else if(a.classList.contains("btn"))a.textContent="اتصل "+loc(n)});document.querySelectorAll('a[href^="https://wa.me/"]:not(.xw)').forEach(function(a){a.href="https://wa.me/"+n})}

/* ===== رسم المحتوى القابل للتعديل ===== */
function drawAb(){var sec=$("about"),box=$("ab"),a=jo(C.about),sg=C.about||"";
if(!a.i||!a.i.length){sec.hidden=true;box._s=null;return}sec.hidden=false;if(box._s===sg)return;box._s=sg;
$("abh").textContent=a.t||"من نحن";box.textContent="";
a.i.forEach(function(b){var im0=si(b.u),r=E("div","ab"+(im0?"":" nm")+(b.s==="l"?" fl":"")),t=E("div");t.append(E("h3",null,b.h||""),E("p",null,b.x||""));
var bl=su(b.bl);if(b.bt&&bl){var ab=E("a","btn",b.bt);ab.href=bl;if(/^https?:/i.test(bl)){ab.target="_blank";ab.rel="noopener"}ab.style.marginTop="14px";t.appendChild(ab)}
if(im0){var w=E("div","abi"),im=E("img");im.src=im0;im.alt=b.h||"";im.loading="lazy";w.appendChild(im);r.appendChild(w)}r.appendChild(t);box.appendChild(r);watch(r)})}
function drawHalls(){var h=jp(C.halls,DH),b=document.querySelector(".halls"),sg=JSON.stringify(h);if(b._s===sg)return;b._s=sg;b.textContent="";
h.forEach(function(x,i){var d=E("div","hall");d.append(E("h3",null,x.h||""),E("p",null,x.p||""),E("b",null,x.b||""));b.appendChild(d);watch(d,i%3)})}
function drawPk(){var p=jp(C.pkgs,DP),b=document.querySelector(".pk"),sg=JSON.stringify(p);if(b._s===sg)return;b._s=sg;b.textContent="";
p.forEach(function(x,i){var d=E("div","pkg"+(x.tag?" top":""));if(x.tag)d.appendChild(E("span","tag",x.tag));d.appendChild(E("h3",null,x.n||""));var u=E("ul");(x.f||[]).forEach(function(f){u.appendChild(E("li",null,f))});d.appendChild(u);b.appendChild(d);watch(d,i%3)});
var s=fe.k,old=s.value;s.textContent="";p.forEach(function(x){var o=E("option",null,x.n);o.value=x.n;if(x.tag)o.selected=true;s.appendChild(o)});if(old&&[].some.call(s.options,function(o){return o.value===old}))s.value=old}
function drawEx(){var a=jp(C.extras,DX),b=$("ex"),sg=JSON.stringify(a);if(b._s===sg)return;b._s=sg;
var on=[].map.call(b.querySelectorAll("input:checked"),function(i){return i.value});b.textContent="";
a.forEach(function(x){var l=E("label"),c=E("input"),t=E("span",null,x);c.type="checkbox";c.value=x;c.checked=on.indexOf(x)>-1;l.append(c,t);b.appendChild(l)});b.parentNode.hidden=!a.length}
function drawTypes(){var a=jp(C.etypes,DT),s=fe.t,sg=JSON.stringify(a);if(s._s===sg)return;s._s=sg;var v=s.value;s.textContent="";a.forEach(function(x){var o=E("option",null,x);o.value=x;s.appendChild(o)});if(a.indexOf(v)>-1)s.value=v}
function drawSoc(){var b=$("soc"),a=jp(C.soc,[]),sg=JSON.stringify(a);if(b._s===sg)return;b._s=sg;b.textContent="";
a.forEach(function(x){var u=su(x.u,true);if(!u||!x.l)return;var l=E("a","cbtn");l.href=u;l.target="_blank";l.rel="noopener";l.innerHTML=ic("M3.9 12a5 5 0 015-5h4v2h-4a3 3 0 000 6h4v2h-4a5 5 0 01-5-5zm5 1h6v-2h-6v2zm7-6h4a5 5 0 010 10h-4v-2h4a3 3 0 000-6h-4V7z");l.appendChild(E("span",null,x.l));b.appendChild(l)})}
function lay(L){L=L||jo(C.layout);var o=(Array.isArray(L.o)?L.o:[]).filter(function(id){return SEC.some(function(s){return s[0]===id})});SEC.forEach(function(s){if(o.indexOf(s[0])<0)o.push(s[0])});return{o:o,h:Array.isArray(L.h)?L.h:[]}}
function applyLay(L){L=lay(L);L.o.forEach(function(id,i){var s=$(id);if(s)s.style.order=i+1;var a=document.querySelector('nav a[href="#'+id+'"]');if(a)a.style.order=i});
SEC.forEach(function(x){var off=L.h.indexOf(x[0])>-1;$(x[0]).classList.toggle("off",off);var a=document.querySelector('nav a[href="#'+x[0]+'"]');if(a)a.hidden=off})}
function applyTheme(t){t=t||jo(C.theme);var r=document.documentElement.style;Object.keys(TV).forEach(function(k){if(/^#[0-9a-f]{6}$/i.test(t[k]||""))r.setProperty(TV[k],t[k]);else r.removeProperty(TV[k])});
var m=document.querySelector('meta[name="theme-color"]');if(m)m.content=/^#[0-9a-f]{6}$/i.test(t.deep||"")?t.deep:"#0B101D"}
function applyMap(){var f=$("mf"),s=mapSrc(C.map)||M0;if(f.getAttribute("src")!==s)f.src=s;$("mlink").href=su(C.maplink,true)||ML0}
function mapSrc(v){v=String(v||"");var m=v.match(/src=["']([^"']+)["']/);if(m)v=m[1];v=v.trim().replace(/&amp;/g,"&");return/^https:\/\/www\.google\.com\/maps\/embed\?[^\s"'<>]+$/.test(v)?v:""}
function applyMeta(){var m=jo(C.meta);document.title=m.t||TT0;var d=document.querySelector('meta[name="description"]');if(d)d.content=m.d||MD0}
function applyBook(){var b=jo(C.bset),sg=JSON.stringify(b);if(bf._s===sg)return;bf._s=sg;var n=function(v,d){v=parseInt(v,10);return v>0?v:d},g=fe.g;g.min=n(b.gmin,20);g.max=n(b.gmax,600);g.value=Math.min(+g.max,Math.max(+g.min,n(b.gdef,200)));
if(/^\d\d:\d\d$/.test(b.ts||""))fe.ts.value=b.ts;if(/^\d\d:\d\d$/.test(b.te||""))fe.te.value=b.te}
function applyC(){ED.forEach(function(e,i){var v=C["u"+i];e.textContent=v!=null?v:e.dataset.d});
var lg=si(C.logo)||L0;document.querySelectorAll(".hlogo,.hero-logo,.bl,.gl,.dl").forEach(function(i){i.src=lg});
var hg=si(C.hero);if(hg&&!/["'()\\\s]/.test(hg))hero.style.setProperty("--hero",'url("'+hg+'")');else hero.style.removeProperty("--hero");
G=jp(C.gallery,null)||D.map(function(x,i){return{c:x.c,t:x.t,u:"@"+i}});
drawHalls();drawPk();drawEx();drawTypes();drawG();drawAb();drawSoc();applyNums();applyLay();applyTheme();applyMap();applyMeta();applyBook()}
drawG();applyNums();
api("site_content?select=key,value").then(function(rows){rows.forEach(function(r){C[r.key]=r.value});applyC()}).catch(function(){});

/* ===== الآراء ===== */
function drawR(){var rv=$("rv");rv.textContent="";if(!R.length){rv.appendChild(E("p","empty","لا توجد آراء منشورة بعد. كن أول من يشاركنا تجربته."));return}
R.forEach(function(r,i){var n=Math.max(1,Math.min(5,+r.stars||5)),d=E("div","rev");d.append(E("div","stars","★".repeat(n)+"☆".repeat(5-n)),E("p",null,r.body),E("small",null,r.name));rv.appendChild(d);watch(d,i%4)})}
function loadR(){api("reviews?select=id,name,stars,body&approved=eq.true&order=id.desc&limit=60").then(function(r){R=r||[];drawR()}).catch(function(){drawR()})}
$("rf").addEventListener("submit",function(e){e.preventDefault();var f=new FormData(e.target),b=e.target.querySelector("button");b.disabled=true;
api("reviews",{m:"POST",min:1,b:{name:f.get("n").trim(),stars:+f.get("s"),body:f.get("t").trim(),approved:false}}).then(function(){e.target.reset();toast("وصل رأيك، وسيظهر بعد مراجعة الإدارة")}).catch(function(){toast("اكتب اسمك ورأيك (10 أحرف على الأقل) ثم حاول مرة أخرى")}).then(function(){b.disabled=false})});

/* ===== الحجز والتقويم ===== */
fe.d.min=iso(new Date());
function rng(){if(!fe.d.value||!fe.ts.value||!fe.te.value)return null;var s=new Date(fe.d.value+"T"+fe.ts.value),e=new Date(fe.d.value+"T"+fe.te.value);if(e<=s)e=new Date(e.getTime()+864e5);return[s,e]}
function hit(){var r=rng();return r?S.filter(function(x){return new Date(x.start_at)<r[1]&&new Date(x.end_at)>r[0]}):[]}
function upd(){var a=$("av"),d=fe.d.value;a.className="avail";a.textContent="";if(!d)return;var m=S.filter(function(x){return x.event_date===d}),h=hit().length;
if(!m.length&&!h){a.className="avail ok";a.textContent="هذا اليوم متاح للحجز.";return}
a.className="avail no";a.textContent=(m.length?"هذا اليوم فيه حجز: "+m.map(function(x){return"محجوز من "+ft(x.start_at)+" إلى "+ft(x.end_at)}).join("، و")+". ":"")+(h?"الوقت الذي اخترته يتعارض مع حجز مؤكد.":"يمكنك الحجز في وقت آخر من نفس اليوم.")}
var AR=["س","ح","ن","ث","ر","خ","ج"],MN=[];for(var q=0;q<12;q++)MN.push(new Date(2000,q,1).toLocaleDateString("ar-EG",{month:"long"}));
function day(d,td,by){var key=iso(d),m=by[key]||[],b=E("button","dy",d.getDate().toLocaleString("ar-EG"));b.type="button";
if(key<td)b.classList.add("pt");if(key===td)b.classList.add("td");if(m.length)b.classList.add("bkd");
var msg=fd(key)+": "+(m.length?m.map(function(x){return"محجوز من "+ft(x.start_at)+" إلى "+ft(x.end_at)}).join("، و"):"متاح للحجز");b.setAttribute("aria-label",msg);
var sh=function(){$("cinfo").textContent=msg};b.onmouseenter=sh;b.onfocus=sh;
b.onclick=function(){sh();if(!m.length&&key>=td){fe.d.value=key;upd();toast("تم اختيار "+fd(key)+" في نموذج الحجز");bf.scrollIntoView({behavior:"smooth",block:"center"})}};return b}
function goM(y,m){var now=new Date(),t=new Date(y,m,1),n0=new Date(now.getFullYear(),now.getMonth(),1);if(t<n0)t=n0;CM=t;drawCal()}
function drawCal(){var c=$("cal"),now=new Date(),td=iso(now),by={},y=CM.getFullYear(),m=CM.getMonth(),cy=now.getFullYear(),atMin=y*12+m<=cy*12+now.getMonth();
S.forEach(function(x){(by[x.event_date]=by[x.event_date]||[]).push(x)});c.textContent="";
var nav=E("div","cnav"),pv=E("button","cb","→"),nx=E("button","cb","←"),ms=E("select"),ys=E("select"),tb=E("button","cb tdy","اليوم");
pv.type=nx.type=tb.type="button";pv.setAttribute("aria-label","الشهر السابق");nx.setAttribute("aria-label","الشهر التالي");pv.disabled=atMin;
MN.forEach(function(n,i){var o=E("option",null,n);o.value=i;ms.appendChild(o)});ms.value=m;ms.setAttribute("aria-label","الشهر");
for(var k=Math.min(cy,y);k<=Math.max(cy+6,y);k++){var o=E("option",null,k.toLocaleString("ar-EG",{useGrouping:false}));o.value=k;ys.appendChild(o)}ys.value=y;ys.setAttribute("aria-label","السنة");
pv.onclick=function(){goM(y,m-1)};nx.onclick=function(){goM(y,m+1)};ms.onchange=function(){goM(+ys.value,+ms.value)};ys.onchange=function(){goM(+ys.value,+ms.value)};tb.onclick=function(){goM(cy,now.getMonth())};
nav.append(pv,ms,ys,nx,tb);
var d0=new Date(y,m,1),n=new Date(y,m+1,0).getDate(),mo=E("div","mo"),g=E("div","mg");
AR.forEach(function(w){g.appendChild(E("span","wd",w))});
for(var s=0;s<(d0.getDay()+1)%7;s++)g.appendChild(E("span","dy spc"));
for(var i=1;i<=n;i++)g.appendChild(day(new Date(y,m,i),td,by));mo.appendChild(g);
var pre=y+"-"+pad(m+1),cnt=Object.keys(by).filter(function(k){return k.slice(0,7)===pre}).length;
c.append(nav,mo,E("p","mcount",cnt?"عدد الأيام المحجوزة في هذا الشهر: "+cnt.toLocaleString("ar-EG"):"لا توجد حجوزات مؤكدة في هذا الشهر."))}
function loadS(){return rpc("public_slots",{}).then(function(r){S=r||[];drawCal();upd()}).catch(function(){drawCal()})}
["d","ts","te"].forEach(function(k){fe[k].addEventListener("input",upd)});
function wtext(f,ex){return["*طلب حجز جديد - قاعة الماسية*","━━━━━━━━━━━━","*الاسم:* "+f.get("n"),"*الهاتف:* "+f.get("p"),"*تاريخ المناسبة:* "+fd(f.get("d")),"*الوقت:* من "+f.get("ts")+" إلى "+f.get("te"),"*نوع المناسبة:* "+f.get("t"),"*عدد المدعوين:* "+f.get("g"),"*الباقة:* "+f.get("k"),"*الإضافات:* "+(ex||"بدون"),"━━━━━━━━━━━━","برجاء تأكيد توافر الموعد. شكرا لكم."].join("\n")}
bf.addEventListener("submit",function(e){e.preventDefault();var f=new FormData(bf),b=bf.querySelector("button[type=submit]");
if(hit().length){upd();toast("هذا الوقت محجوز، اختر وقتا آخر");return}
var ex=[].map.call(document.querySelectorAll("#ex input:checked"),function(i){return i.value}).join("، "),w=null;try{w=window.open("about:blank","_blank")}catch(x){}b.disabled=true;
rpc("submit_booking",{p_name:f.get("n"),p_phone:f.get("p"),p_date:f.get("d"),p_start:f.get("ts"),p_end:f.get("te"),p_type:f.get("t"),p_guests:+f.get("g"),p_pkg:f.get("k"),p_extras:ex}).then(function(r){
if(r!=="ok"){if(w)w.close();if(r==="conflict"){loadS();toast("عذرا، هذا الوقت محجوز")}else toast("راجع بيانات الطلب");return}
var t=encodeURIComponent(wtext(f,ex)),ns=nums(),n=$("bn");n.textContent="سجلنا طلبك. أرسله الآن على واتساب لنؤكد الموعد: ";
ns.forEach(function(x){var a=E("a","btn xw",ns.length>1?"أرسل إلى "+x.l:"أرسل على واتساب");a.href="https://wa.me/"+x.n+"?text="+t;a.target="_blank";a.rel="noopener";a.style.margin="6px 6px 0 0";n.appendChild(a)});
if(w)w.location.href="https://wa.me/"+ns[0].n+"?text="+t;else n.firstChild.textContent="سجلنا طلبك. اضغط للإرسال على واتساب: ";
bf.reset();fe.d.min=iso(new Date());upd();loadS()
}).catch(function(){if(w)w.close();toast("تعذر إرسال الطلب، تأكد من الاتصال وحاول مرة أخرى")}).then(function(){b.disabled=false})});

/* ===== لوحة التحكم: الدخول والتنقل ===== */
var dash=$("dash"),gate=$("gate"),back=$("dback");
function lock(v){document.body.style.overflow=v?"hidden":""}
$("adm").onclick=function(){if(PIN){rpc("admin_bookings",{p:PIN}).then(openD).catch(function(){PIN="";openG()});return}openG()};
function openG(){gate.hidden=false;$("pin").value="";$("ge").textContent="";setTimeout(function(){$("pin").focus()},50)}
$("gx").onclick=function(){gate.hidden=true};$("pv").onclick=function(){var p=$("pin"),h=p.type==="password";p.type=h?"text":"password";this.textContent=h?"إخفاء":"إظهار"};addEventListener("keydown",function(e){if(e.key==="Escape")gate.hidden=true});
$("gf").addEventListener("submit",function(e){e.preventDefault();var p=$("pin").value.trim(),b=e.target.querySelector("button[type=submit]");b.disabled=true;$("ge").textContent="";
rpc("admin_bookings",{p:p}).then(function(){PIN=p;try{sessionStorage.setItem("ap",p)}catch(x){}openD()}).catch(function(x){var gb=$("gf");gb.classList.remove("shake");void gb.offsetWidth;gb.classList.add("shake");$("ge").textContent=x&&x.msg&&x.msg.indexOf("denied")>-1?"الرقم غير صحيح":"تعذر الاتصال بالخادم"+(x&&x.status?" ("+x.status+")":"، تأكد من الإنترنت")}).then(function(){b.disabled=false})});
var I={o:"M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z",b:"M19 4h-1V2h-2v2H8V2H6v2H5a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2V6a2 2 0 00-2-2zm0 16H5V10h14v10z",t:"M5 4v3h5.5v12h3V7H19V4z",c:"M3 13h2v-2H3v2zm0 4h2v-2H3v2zm0-8h2V7H3v2zm4 4h14v-2H7v2zm0 4h14v-2H7v2zM7 7v2h14V7H7z",i:"M21 19V5a2 2 0 00-2-2H5a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2zM8.5 13.5l2.5 3 3.5-4.5 4.5 6H5l3.5-4.5z",a:"M19 3H5a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2V5a2 2 0 00-2-2zm-5 14H7v-2h7v2zm3-4H7v-2h10v2zm0-4H7V7h10v2z",l:"M3 3h8v8H3V3zm10 0h8v5h-8V3zM3 13h8v8H3v-8zm10-3h8v11h-8V10z",r:"M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z",s:"M19.14 12.94a7.07 7.07 0 000-1.88l2.03-1.58-2-3.46-2.39.96a7 7 0 00-1.63-.94L14.8 3h-4l-.36 2.54a7 7 0 00-1.63.94l-2.39-.96-2 3.46 2.03 1.58a7.07 7.07 0 000 1.88L4.42 14.5l2 3.46 2.39-.96c.5.38 1.05.7 1.63.94L10.8 21h4l.36-2.54c.58-.24 1.13-.56 1.63-.94l2.39.96 2-3.46zM12.8 15.5a3.5 3.5 0 110-7 3.5 3.5 0 010 7z"};
var TB=[["o","نظرة عامة"],["b","الحجوزات"],["t","النصوص"],["c","القاعات والباقات"],["i","الصور"],["a","نص وصورة"],["l","الأقسام والمظهر"],["r","الآراء"],["s","الإعدادات"]];
function openD(){gate.hidden=true;dash.hidden=false;back.hidden=true;lock(1);var t=$("dtabs");t.textContent="";
TB.forEach(function(x){var b=E("button","dt");b.type="button";b.dataset.k=x[0];b.innerHTML=ic(I[x[0]])+"<span>"+x[1]+"</span>";b.onclick=function(){show(x[0])};t.appendChild(b)});show("o");badges();upBtn()}
function show(k){cur=k;[].forEach.call($("dtabs").children,function(b){b.setAttribute("aria-pressed",b.dataset.k===k);if(b.dataset.k===k)$("dtitle").textContent=b.querySelector("span").textContent});var B=$("dbody");B.textContent="";B.scrollTop=0;$("dbody").parentNode.scrollTop=0;({o:pO,b:pB,t:pT,c:pC,i:pI,a:pA,l:pL,r:pR,s:pS})[k](B)}
function add(B){[].slice.call(arguments,1).forEach(function(e){e.style.setProperty("--i",B.children.length);B.appendChild(e)})}
function card(t,d){var c=E("div","dc");if(t)c.appendChild(E("h4",null,t));if(d)c.appendChild(E("p",null,d));return c}
function fl(t,i){var l=E("label");l.append(E("span",null,t),i);return l}
function btn(t,cl,f){var b=E("button",cl||"sm",t);b.type="button";if(f)b.onclick=f;return b}
function inp(v,ph,type){var i=E("input");i.type=type||"text";i.value=v==null?"":v;if(ph)i.placeholder=ph;return i}
function badges(){Promise.all([rpc("admin_bookings",{p:PIN}),rpc("admin_reviews",{p:PIN})]).then(function(r){var m={b:r[0].filter(function(x){return x.status==="pending"}).length,r:r[1].filter(function(x){return!x.approved}).length};[].forEach.call($("dtabs").children,function(b){var o=b.querySelector(".nb");if(o)o.remove();if(m[b.dataset.k]){var n=E("em","nb",m[b.dataset.k]);n.style.fontStyle="normal";b.appendChild(n)}})}).catch(function(){})}
function upBtn(){$("dundo").style.opacity=HIST.length?1:.45}
function closeD(){dash.hidden=true;lock(0)}
$("dout").onclick=function(){closeD();back.hidden=true;PIN="";HIST=[];try{sessionStorage.removeItem("ap")}catch(e){}applyC()};
$("dprev").onclick=function(){closeD();back.hidden=false};
back.onclick=function(){back.hidden=true;dash.hidden=false;lock(1)};
function save(o,nohist){var prev={};Object.keys(o).forEach(function(k){prev[k]=C[k]||""});
return rpc("admin_set_content",{p:PIN,items:o}).then(function(){if(!nohist)HIST.push(prev);Object.keys(o).forEach(function(k){if(o[k])C[k]=o[k];else delete C[k]});applyC();toast("تم الحفظ ونُشرت التعديلات");upBtn()}).catch(function(){toast("فشل الحفظ، حاول مرة أخرى")})}
$("dundo").onclick=function(){var p=HIST.pop();if(!p){toast("لا يوجد ما يمكن الرجوع عنه");return}save(p,true).then(function(){show(cur);upBtn()})};
var armT=0;$("drst").onclick=function(){var b=this;if(!b.classList.contains("arm")){b.classList.add("arm");b.textContent="اضغط للتأكيد: استعادة كل شيء";armT=setTimeout(function(){b.classList.remove("arm");b.textContent="استعادة الكل"},4000);return}
clearTimeout(armT);b.classList.remove("arm");b.textContent="استعادة الكل";var snap=Object.assign({},C);
rpc("admin_reset_content",{p:PIN}).then(function(){HIST.push(snap);C={};applyC();show(cur);upBtn();toast("تمت استعادة الموقع للتصميم الأصلي، ويمكنك الرجوع بزر رجوع")}).catch(function(){toast("فشلت الاستعادة")})};
function count(el,n){var i=0,s=Math.max(1,Math.ceil(n/20));var t=setInterval(function(){i=Math.min(n,i+s);el.textContent=i.toLocaleString("ar-EG");if(i>=n)clearInterval(t)},30)}
var STL={pending:"بانتظار التأكيد",confirmed:"محجوز",rejected:"مرفوض"};
/* محرر قوائم عام: صفوف قابلة للإضافة والحذف والترتيب */
function LE(box,arr,spec,mk,lbl){function dr(){box.textContent="";
arr.forEach(function(it,i){var r=E("div","le"),f=E("div","lf"),ac=E("div","la");
spec.forEach(function(s){var el=E(s.a?"textarea":"input");el.placeholder=s.p;el.setAttribute("aria-label",s.p);el.value=it[s.k]||"";if(s.a)el.rows=s.a;el.oninput=function(){it[s.k]=el.value};f.appendChild(el)});
[["▲",-1],["▼",1]].forEach(function(m){var b=btn(m[0],"sm g",function(){var t=arr[i];arr[i]=arr[i+m[1]];arr[i+m[1]]=t;dr()});b.setAttribute("aria-label",m[1]<0?"تحريك لأعلى":"تحريك لأسفل");b.disabled=i+m[1]<0||i+m[1]>=arr.length;ac.appendChild(b)});
ac.appendChild(btn("حذف","sm r",function(){arr.splice(i,1);dr()}));r.append(f,ac);box.appendChild(r)});
if(!arr.length)box.appendChild(E("p","empty","لا توجد عناصر. أضف عنصرا جديدا."))}
dr();return btn("+ "+lbl,"sm",function(){arr.push(mk());dr()})}

/* ===== نظرة عامة ===== */
function pO(B){var st=E("div","stats");B.appendChild(st);
if(PIN==="000000"){var w=card("⚠ الرقم السري الافتراضي","ما زلت تستخدم الرقم السري الابتدائي، وأي شخص يعرفه يستطيع دخول اللوحة. غيّره الآن إلى رقم طويل (8 إلى 12 رقما).");w.classList.add("warn");w.appendChild(btn("تغيير الرقم السري الآن","sm",function(){show("s")}));add(B,w)}
var qa=card("اختصارات سريعة"),qr=E("div","row");
[["+ حجز جديد","b"],["تعديل النصوص","t"],["القاعات والباقات","c"],["الصور","i"],["الألوان والأقسام","l"]].forEach(function(x){qr.appendChild(btn(x[0],"sm",function(){show(x[1])}))});
qr.appendChild(btn("معاينة الموقع ↗","sm g",function(){$("dprev").click()}));qa.appendChild(qr);add(B,qa);
var lc=card("الحجوزات المؤكدة القادمة"),lc2=card("أحدث طلبات الحجز");
Promise.all([rpc("admin_bookings",{p:PIN}),rpc("admin_reviews",{p:PIN})]).then(function(r){var bk=r[0],rv=r[1],td=iso(new Date()),mo=td.slice(0,7);
[["طلبات حجز جديدة",bk.filter(function(x){return x.status==="pending"}).length,"b"],["حجوزات مؤكدة قادمة",bk.filter(function(x){return x.status==="confirmed"&&x.event_date>=td}).length,"b"],["حجوزات مؤكدة هذا الشهر",bk.filter(function(x){return x.status==="confirmed"&&x.event_date.slice(0,7)===mo}).length,"b"],["آراء بانتظار الموافقة",rv.filter(function(x){return!x.approved}).length,"r"],["آراء منشورة",rv.filter(function(x){return x.approved}).length,"r"]].forEach(function(x,i){var c=E("div","stat"),b=E("b",null,"٠");c.append(b,E("span",null,x[0]));c.style.setProperty("--i",i);c.onclick=function(){show(x[2])};st.appendChild(c);count(b,x[1])});
function rows(box,l,empty){if(!l.length)box.appendChild(E("p",null,empty));l.forEach(function(x){var row=E("div","rr"),m=E("div");m.append(E("b",null,x.name+" · "+fd(x.event_date)),E("p",null,ft(x.start_at)+" - "+ft(x.end_at)+(x.event_type?" · "+x.event_type:"")));row.append(m,E("span","pill "+x.status,STL[x.status]));box.appendChild(row)})}
rows(lc,bk.filter(function(x){return x.status==="confirmed"&&x.event_date>=td}).sort(function(a,b){return a.start_at<b.start_at?-1:1}).slice(0,5),"لا توجد حجوزات مؤكدة قادمة.");
rows(lc2,bk.slice().sort(function(a,b){return a.created_at<b.created_at?1:-1}).slice(0,5),"لا توجد طلبات بعد.");add(B,lc,lc2)}).catch(function(){B.appendChild(E("p",null,"تعذر تحميل البيانات"))})}

/* ===== الحجوزات ===== */
function csvq(v){v=String(v==null?"":v);if(/^[=+\-@\t\r]/.test(v))v="'"+v;return'"'+v.replace(/"/g,'""')+'"'}
function exportCsv(rows){var h=["التاريخ","من","إلى","الاسم","الهاتف","نوع المناسبة","عدد المدعوين","الباقة","الإضافات","الحالة"],l=[h.map(csvq).join(",")];
rows.forEach(function(r){l.push([r.event_date,ft(r.start_at),ft(r.end_at),r.name,r.phone,r.event_type,r.guests,r.package,r.extras,STL[r.status]].map(csvq).join(","))});
var a=E("a");a.href=URL.createObjectURL(new Blob(["\ufeff"+l.join("\n")],{type:"text/csv;charset=utf-8"}));a.download="bookings.csv";document.body.appendChild(a);a.click();a.remove()}
function pB(B){var c=card("إضافة حجز مؤكد يدويا","للمواعيد التي تحجزها بنفسك بالهاتف أو الحضور، فتظهر محجوزة في التقويم فورا."),g=E("form","dg"),ts=E("select"),ps=E("select");
jp(C.etypes,DT).forEach(function(x){ts.appendChild(E("option",null,x))});jp(C.pkgs,DP).forEach(function(x){ps.appendChild(E("option",null,x.n))});
g.append(fl("الاسم",Object.assign(inp("","","text"),{name:"n",required:true})),fl("الهاتف",Object.assign(inp("","","tel"),{name:"p",required:true})),fl("التاريخ",Object.assign(inp("","","date"),{name:"d",required:true})),fl("من",Object.assign(inp("18:00","","time"),{name:"a",required:true})),fl("إلى",Object.assign(inp("23:00","","time"),{name:"b",required:true})),fl("نوع المناسبة",ts),fl("الباقة",ps),fl("عدد المدعوين",Object.assign(inp("","","number"),{name:"g",min:0})));
var sb=E("button","btn","تأكيد الحجز");sb.type="submit";g.appendChild(sb);
g.onsubmit=function(e){e.preventDefault();var f=g.elements;rpc("submit_booking",{p_name:f.n.value,p_phone:f.p.value,p_date:f.d.value,p_start:f.a.value,p_end:f.b.value,p_type:ts.value,p_guests:+f.g.value||0,p_pkg:ps.value,p_extras:"",p_pin:PIN,p_status:"confirmed"}).then(function(r){toast(r==="ok"?"تم تأكيد الحجز":r==="conflict"?"يوجد حجز مؤكد في نفس الوقت":"بيانات غير صحيحة");if(r==="ok"){loadS();show("b");badges()}})};
c.appendChild(g);
var w=E("div","dc tw"),tl=E("div","tools"),q=inp("","ابحث بالاسم أو الهاتف…","search"),fs="all",chips=E("div","row");q.setAttribute("aria-label","بحث في الحجوزات");q.className="dq";
w.appendChild(E("h4",null,"طلبات الحجز"));add(B,c,w);
rpc("admin_bookings",{p:PIN}).then(function(rows){var tw=E("div","tw"),ex=btn("تصدير Excel (CSV)","sm g",function(){exportCsv(rows)});
[["all","الكل"],["pending","بانتظار التأكيد"],["confirmed","محجوز"],["rejected","مرفوض"]].forEach(function(x){var b=btn(x[1]+" ("+(x[0]==="all"?rows.length:rows.filter(function(r){return r.status===x[0]}).length)+")","chip",function(){fs=x[0];[].forEach.call(chips.children,function(y){y.setAttribute("aria-pressed",y===b)});rd()});b.setAttribute("aria-pressed",x[0]==="all");chips.appendChild(b)});
tl.append(q,ex);w.append(tl,chips,tw);
function rd(){tw.textContent="";var v=q.value.trim(),l=rows.filter(function(r){return(fs==="all"||r.status===fs)&&(!v||r.name.indexOf(v)>-1||r.phone.indexOf(v)>-1)});
if(!l.length){tw.appendChild(E("p",null,rows.length?"لا توجد نتائج مطابقة.":"لا توجد طلبات بعد"));return}
var t=E("table"),h=E("tr");["التاريخ","الوقت","الاسم","الهاتف","التفاصيل","الحالة","إجراء"].forEach(function(x){h.appendChild(E("th",null,x))});t.appendChild(h);
l.forEach(function(r){var tr=E("tr"),tp=E("td"),a=E("a",null,r.phone),wa=E("a","wl","واتساب"),st=E("td"),ac=E("td");a.href="tel:"+r.phone.replace(/[^\d+]/g,"");wa.href="https://wa.me/"+norm(r.phone);wa.target="_blank";wa.rel="noopener";tp.append(a,document.createElement("br"),wa);
st.appendChild(E("span","pill "+r.status,STL[r.status]));
[["confirmed","تأكيد",""],["rejected","رفض","r"],["delete","حذف","r"]].forEach(function(x){if(x[0]===r.status)return;var b=btn(x[1],"sm "+x[2],function(){if(x[0]==="delete"&&!b.dataset.s){b.dataset.s=1;b.textContent="تأكيد الحذف؟";setTimeout(function(){b.dataset.s="";b.textContent="حذف"},3000);return}
rpc("admin_set_booking",{p:PIN,bid:r.id,st:x[0]}).then(function(z){if(z==="conflict")toast("يتعارض مع حجز مؤكد آخر");else{loadS();show("b");badges()}})});ac.appendChild(b)});
tr.append(E("td",null,fd(r.event_date)),E("td",null,ft(r.start_at)+" - "+ft(r.end_at)),E("td",null,r.name),tp,E("td",null,[r.event_type,r.package,r.guests?r.guests+" مدعو":"",r.extras].filter(Boolean).join(" · ")),st,ac);t.appendChild(tr)});tw.appendChild(t)}
q.oninput=rd;rd()}).catch(function(){w.appendChild(E("p",null,"تعذر تحميل الحجوزات"))})}

/* ===== النصوص ===== */
function sec(e){var s=e.closest("header,footer,.hero,section");if(!s)return"عام";if(s.tagName=="HEADER")return"القائمة العلوية";if(s.tagName=="FOOTER")return"أسفل الصفحة";if(s.classList.contains("hero"))return"الواجهة الرئيسية";var h=s.querySelector("h2");return h?(h.dataset.d||h.textContent):"قسم"}
var LBL=[[".hero h1","العنوان الرئيسي"],[".hero-copy p","النص الترحيبي"],[".hero-copy .btn","زر في الواجهة"],["nav a","رابط في القائمة"],["h2","عنوان القسم"],[".lead","وصف القسم"],[".bside h3","عنوان جانبي"],[".bside li","خطوة"],[".mapinfo h3","اسم القاعة"],[".mapinfo p","العنوان"],[".cbtn span","نص زر التواصل"],[".sched h3","عنوان التقويم"],[".sched>p","شرح التقويم"],[".ex legend","عنوان الإضافات"],["#bf label>span","عنوان حقل في نموذج الحجز"],["#rf label>span","عنوان حقل في نموذج الرأي"],["#bf button,#rf button","نص زر"],["#bn","ملاحظة تحت زر الحجز"],["footer","نص أسفل الصفحة"]];
function lab(e){for(var i=0;i<LBL.length;i++)if(e.matches(LBL[i][0]))return LBL[i][1];return"نص"}
function pT(B){var q=E("input","dq"),tool=E("div","dc dtool"),rows=[],grps=[],g=null,gn=0,gc=null,last="",st=ED.map(function(e){return e.textContent});
q.type="search";q.placeholder="ابحث في النصوص…";q.setAttribute("aria-label","بحث في النصوص");
tool.append(q,E("p",null,"عدّل أي نص وسيظهر فورا في الصفحة خلف اللوحة، ثم اضغط «حفظ التعديلات». زر ↺ يرجع النص الأصلي. القاعات والباقات والإضافات لها تبويب مستقل."));add(B,tool);
var bar=E("div","savebar"),cnt=E("span",null,"لا توجد تعديلات"),sv=E("button","btn","حفظ التعديلات");sv.type="button";bar.append(cnt,sv);
function upd(){var n=ED.filter(function(e,i){return e.textContent!==st[i]}).length;cnt.textContent=n?n+" تعديل غير محفوظ":"لا توجد تعديلات"}
ED.forEach(function(e,i){var s=sec(e);if(s!==last){g=document.createElement("details");g.className="dc grp";g.open=true;gc=E("span","gc","0");gn=0;var sm=E("summary");sm.append(E("h4",null,s),gc);g.appendChild(sm);grps.push(g);add(B,g);last=s}
gn++;gc.textContent=gn;
var r=E("div","fr"),l=E("label"),t=E("textarea"),x=E("button","sm g","↺"),m=E("span","mk","معدّل");
t.rows=e.dataset.d.length>70?3:1;t.value=e.textContent;l.append(E("span",null,lab(e)),t);x.type="button";x.title="استرجاع النص الأصلي";
function mark(){r.classList.toggle("ch",e.textContent!==e.dataset.d);upd()}
t.oninput=function(){e.textContent=t.value;mark()};x.onclick=function(){t.value=e.dataset.d;e.textContent=e.dataset.d;mark()};
r.append(l,x,m);r._t=t;g.appendChild(r);rows.push(r);r.classList.toggle("ch",e.textContent!==e.dataset.d)});
q.oninput=function(){var v=q.value.trim();grps.forEach(function(g){var any=false;[].forEach.call(g.querySelectorAll(".fr"),function(r){var ok=!v||r._t.value.indexOf(v)>-1||r.textContent.indexOf(v)>-1;r.hidden=!ok;if(ok)any=true});g.hidden=!any;if(v&&any)g.open=true})};
sv.onclick=function(){var o={};ED.forEach(function(e,i){o["u"+i]=e.textContent===e.dataset.d?"":e.textContent});save(o).then(function(){st=ED.map(function(e){return e.textContent});upd()})};
B.appendChild(bar)}

/* ===== القاعات والباقات والإضافات ===== */
function pC(B){var H=jp(C.halls,DH).map(cp),P=jp(C.pkgs,DP).map(function(x){return{n:x.n,tag:x.tag||"",f:(x.f||[]).join("\n")}}),X=jp(C.extras,DX).map(function(v){return{v:v}}),T=jp(C.etypes,DT).map(function(v){return{v:v}}),SO=jp(C.soc,[]).map(cp);
var c1=card("القاعات","كل قاعة تظهر كبطاقة في قسم «قاعاتنا». رتّبها بالأسهم."),l1=E("div");c1.append(l1,LE(l1,H,[{k:"h",p:"اسم القاعة"},{k:"p",p:"الوصف",a:2},{k:"b",p:"السعة (مثال: تتسع حتى 600 مدعو)"}],function(){return{h:"قاعة جديدة",p:"",b:""}},"إضافة قاعة"));
var c2=card("الباقات","اكتب كل ميزة في سطر. إذا كتبت «شارة» (مثل: الأكثر طلبا) تصبح الباقة مميزة. هذه الباقات تظهر أيضا في نموذج الحجز."),l2=E("div");c2.append(l2,LE(l2,P,[{k:"n",p:"اسم الباقة"},{k:"tag",p:"شارة (اختياري)"},{k:"f",p:"المزايا: ميزة في كل سطر",a:5}],function(){return{n:"باقة جديدة",tag:"",f:""}},"إضافة باقة"));
var c3=card("إضافات الحفل","الأزرار التي يختار منها العميل في نموذج الحجز. احذف أي زر أو أضف زرا جديدا."),l3=E("div");c3.append(l3,LE(l3,X,[{k:"v",p:"اسم الإضافة"}],function(){return{v:""}},"إضافة"));
var c4=card("أنواع المناسبات","الخيارات في قائمة «نوع المناسبة» بنموذج الحجز."),l4=E("div");c4.append(l4,LE(l4,T,[{k:"v",p:"نوع المناسبة"}],function(){return{v:""}},"إضافة نوع"));
var c5=card("روابط التواصل الاجتماعي","فيسبوك، إنستجرام، تيك توك وغيرها. تظهر أزرارا في قسم الموقع والتواصل. الرابط يبدأ بـ https://"),l5=E("div");c5.append(l5,LE(l5,SO,[{k:"l",p:"الاسم (مثال: إنستجرام)"},{k:"u",p:"الرابط https://…"}],function(){return{l:"",u:"https://"}},"إضافة رابط"));
var sv=E("button","btn","حفظ كل التغييرات");sv.type="button";
sv.onclick=function(){var tt=T.map(function(x){return x.v.trim()}).filter(Boolean);if(!tt.length){toast("أضف نوع مناسبة واحدا على الأقل");return}
var bad=SO.some(function(x){return(x.l||x.u&&x.u!=="https://")&&!(x.l&&su(x.u,true))});if(bad){toast("راجع روابط التواصل: لكل رابط اسم وعنوان يبدأ بـ https://");return}
save({halls:JSON.stringify(H.filter(function(x){return(x.h||"").trim()||(x.p||"").trim()}).map(function(x){return{h:x.h.trim(),p:(x.p||"").trim(),b:(x.b||"").trim()}})),
pkgs:JSON.stringify(P.filter(function(x){return x.n.trim()}).map(function(x){return{n:x.n.trim(),tag:x.tag.trim(),f:x.f.split("\n").map(function(s){return s.trim()}).filter(Boolean)}})),
extras:JSON.stringify(X.map(function(x){return x.v.trim()}).filter(Boolean)),etypes:JSON.stringify(tt),
soc:JSON.stringify(SO.filter(function(x){return x.l&&su(x.u,true)}).map(function(x){return{l:x.l.trim(),u:x.u.trim()}}))})};
add(B,c1,c2,c3,c4,c5,sv)}

/* ===== الصور ===== */
function one(c,title,get,def,set,mx,png){var r=E("div","gi"),im=E("img","th"),m=E("div"),f=E("input"),x=E("button","sm r","استرجاع الأصلية");im.alt="";im.src=si(get())||def;f.type="file";f.accept="image/*";f.onchange=function(){if(f.files[0])shrink(f.files[0],mx,png,function(u){set(u);im.src=u})};x.type="button";x.onclick=function(){set("");im.src=def};m.append(E("b",null,title),document.createElement("br"),f,x);r.append(im,m);c.appendChild(r)}
function pI(B){var lg=C.logo||"",hg=C.hero||"",GG=G.map(cp),c1=E("div","dc"),c2=E("div","dc"),ls=E("div");
c1.appendChild(E("h4",null,"الشعار وصورة الواجهة الرئيسية"));one(c1,"شعار الموقع",function(){return lg},L0,function(v){lg=v},600,1);one(c1,"صورة الواجهة الرئيسية (الخلفية)",function(){return hg},H0,function(v){hg=v},1600,0);
c2.append(E("h4",null,"معرض الصور"),E("p",null,"غيّر الوصف والتصنيف، ارفع صورة بديلة، رتّب بالأسهم، أو احذف. التصنيفات تصبح أزرار تصفية في الموقع."),ls);
function dr(){ls.textContent="";GG.forEach(function(x,i){var r=E("div","gi"),im=E("img","th"),m=E("div","dg"),t=E("input"),c=E("input"),f=E("input"),ac=E("div","la");im.alt="";im.src=si(ru(x.u))||"";t.value=x.t;t.placeholder="الوصف";t.oninput=function(){x.t=t.value};c.value=x.c;c.placeholder="التصنيف";c.oninput=function(){x.c=c.value};f.type="file";f.accept="image/*";f.onchange=function(){if(f.files[0])shrink(f.files[0],1400,0,function(u){x.u=u;im.src=u})};
[["▲",-1],["▼",1]].forEach(function(mv){var b=btn(mv[0],"sm g",function(){var tt=GG[i];GG[i]=GG[i+mv[1]];GG[i+mv[1]]=tt;dr()});b.disabled=i+mv[1]<0||i+mv[1]>=GG.length;ac.appendChild(b)});
ac.appendChild(btn("حذف","sm r",function(){GG.splice(i,1);dr()}));m.append(t,c,f);r.append(im,m,ac);ls.appendChild(r)})}
dr();c2.appendChild(btn("+ إضافة صورة","sm",function(){GG.push({c:"القاعة",t:"صورة جديدة",u:""});dr()}));
var sv=btn("حفظ الصور","btn",function(){G=GG.filter(function(x){return x.u}).map(function(x){return{c:x.c,t:x.t,u:ru(x.u)}});save({logo:lg,hero:hg,gallery:JSON.stringify(G)})});add(B,c1,c2,sv)}

/* ===== نص وصورة ===== */
function pA(B){var a=jo(C.about);if(!Array.isArray(a.i))a.i=[];a.t=a.t||"من نحن";var c=card("قسم نص وصورة","أضف فقرات بنص وصورة بجانبه، ويمكن إضافة زر برابط لكل فقرة. يظهر القسم في الموقع، وتغيّر مكانه من تبويب «الأقسام والمظهر». اتركه بلا فقرات لإخفائه."),ti=E("input"),ls=E("div");ti.value=a.t;ti.setAttribute("aria-label","عنوان القسم");c.append(ti,ls);
function dr(){ls.textContent="";a.i.forEach(function(b,i){var r=E("div","dc"),h=E("input"),x=E("textarea"),s=E("select"),f=E("input"),im=E("img","th"),bt=E("input"),bl=E("input");
h.value=b.h||"";h.placeholder="العنوان";h.oninput=function(){b.h=h.value};x.rows=4;x.value=b.x||"";x.placeholder="النص";x.oninput=function(){b.x=x.value};
s.innerHTML='<option value="r">الصورة على اليمين</option><option value="l">الصورة على اليسار</option>';s.value=b.s||"r";s.onchange=function(){b.s=s.value};
bt.value=b.bt||"";bt.placeholder="نص الزر (اختياري)";bt.oninput=function(){b.bt=bt.value};bl.value=b.bl||"";bl.placeholder="رابط الزر: https://… أو tel:+20…";bl.oninput=function(){b.bl=bl.value};
im.alt="";im.src=si(b.u)||"";f.type="file";f.accept="image/*";f.onchange=function(){if(f.files[0])shrink(f.files[0],1200,0,function(u){b.u=u;im.src=u})};
var rw=E("div","gi"),ac=E("div","la");[["▲",-1],["▼",1]].forEach(function(mv){var mb=btn(mv[0],"sm g",function(){var t=a.i[i];a.i[i]=a.i[i+mv[1]];a.i[i+mv[1]]=t;dr()});mb.disabled=i+mv[1]<0||i+mv[1]>=a.i.length;ac.appendChild(mb)});ac.appendChild(btn("حذف الفقرة","sm r",function(){a.i.splice(i,1);dr()}));
rw.append(im,f,ac);r.append(h,x,s,bt,bl,rw);[h,x,s,bt,bl].forEach(function(e){e.style.marginBottom="10px"});ls.appendChild(r)})}
dr();c.appendChild(btn("+ إضافة فقرة","sm",function(){a.i.push({h:"",x:"",u:"",s:"r",bt:"",bl:""});dr()}));
var sv=btn("حفظ القسم","btn",function(){a.t=ti.value;a.i=a.i.filter(function(b){return b.h||b.x||b.u});save({about:a.i.length?JSON.stringify({t:a.t,i:a.i}):""}).then(function(){show("a")})});add(B,c,sv)}

/* ===== الأقسام والمظهر ===== */
function pL(B){var L=lay(),th=cp(jo(C.theme)),c1=card("ترتيب الأقسام وإظهارها","غيّر ترتيب الأقسام في الصفحة وروابط القائمة، أو أخفِ أي قسم. التغيير يظهر فورا في الموقع خلف اللوحة."),ls=E("div");
function nm(id){return SEC.filter(function(s){return s[0]===id})[0][1]}
function dr(){ls.textContent="";L.o.forEach(function(id,i){var r=E("div","le"),f=E("div","lf"),ac=E("div","la"),ck=E("input"),lb=E("label","tg");ck.type="checkbox";ck.checked=L.h.indexOf(id)<0;ck.onchange=function(){L.h=L.h.filter(function(x){return x!==id});if(!ck.checked)L.h.push(id);applyLay(L)};lb.append(ck,E("span",null,"ظاهر"));f.append(E("b",null,nm(id)),lb);
[["▲",-1],["▼",1]].forEach(function(mv){var b=btn(mv[0],"sm g",function(){var t=L.o[i];L.o[i]=L.o[i+mv[1]];L.o[i+mv[1]]=t;applyLay(L);dr()});b.disabled=i+mv[1]<0||i+mv[1]>=L.o.length;ac.appendChild(b)});r.append(f,ac);ls.appendChild(r)})}
dr();c1.appendChild(ls);
var c2=card("الألوان","اختر نمطا جاهزا أو عدّل كل لون بنفسك. التغيير يظهر فورا للمعاينة، ولا يُنشر إلا بعد الحفظ."),pr=E("div","row"),pk=E("div","dg");
function paint(){pk.textContent="";[["gold","الذهبي الأساسي"],["gold2","الذهبي الغامق"],["champ","الذهبي الفاتح"],["navy","الخلفية الداكنة"],["deep","الخلفية الأغمق"],["ivory","الخلفية الفاتحة"]].forEach(function(x){var i=inp(/^#[0-9a-f]{6}$/i.test(th[x[0]]||"")?th[x[0]]:getComputedStyle(document.documentElement).getPropertyValue(TV[x[0]]).trim()||"#000000","","color");i.oninput=function(){th[x[0]]=i.value;applyTheme(th)};pk.appendChild(fl(x[1],i))})}
PRE.forEach(function(p){var b=btn(p[0],"chip",function(){th=cp(p[1]);applyTheme(th);paint()});pr.appendChild(b)});
paint();c2.append(pr,pk);
var sv=btn("حفظ الأقسام والألوان","btn",function(){var t={};Object.keys(TV).forEach(function(k){if(/^#[0-9a-f]{6}$/i.test(th[k]||""))t[k]=th[k]});save({layout:JSON.stringify({o:L.o,h:L.h}),theme:Object.keys(t).length?JSON.stringify(t):""})});add(B,c1,c2,sv)}

/* ===== الآراء ===== */
function pR(B){rpc("admin_reviews",{p:PIN}).then(function(rs){var c=card("الآراء ("+rs.length+")","الآراء الجديدة لا تظهر في الموقع إلا بعد موافقتك.");
if(!rs.length)c.appendChild(E("p",null,"لا توجد آراء بعد."));
rs.forEach(function(r){var row=E("div","rr"),m=E("div"),ac=E("div"),ok=btn(r.approved?"إخفاء":"موافقة ونشر","sm",function(){rpc("admin_set_review",{p:PIN,rid:r.id,ok:!r.approved}).then(function(){loadR();show("r");badges()})}),d=btn("حذف","sm r",function(){if(!d.dataset.s){d.dataset.s=1;d.textContent="تأكيد الحذف؟";setTimeout(function(){d.dataset.s="";d.textContent="حذف"},3000);return}rpc("admin_del_review",{p:PIN,rid:r.id}).then(function(){loadR();show("r");badges()})});
var n=Math.max(1,Math.min(5,+r.stars||5));m.append(E("b",null,r.name+" · "+"★".repeat(n)+"  "),E("span","pill "+(r.approved?"ok":"wait"),r.approved?"منشور":"بانتظار الموافقة"),E("p",null,r.body));
ac.append(ok,d);row.append(m,ac);c.appendChild(row)});add(B,c)}).catch(function(){B.appendChild(E("p",null,"تعذر تحميل الآراء"))})}

/* ===== الإعدادات ===== */
function pS(B){var NS=nums().map(function(x){return{n:x.n,l:x.l}}),c=card("أرقام التواصل والحجز","الرقم الأول هو الأساسي: تُفتح عليه رسالة الحجز على واتساب ويظهر في الموقع. الأرقام الأخرى بدائل تظهر كأزرار إرسال إضافية بعد الحجز. اكتب الرقم المصري هكذا: 01095947043."),ls=E("div");c.appendChild(ls);
function dr(){ls.textContent="";NS.forEach(function(x,i){var r=E("div","dg"),l=inp(x.l,i?"اسم الرقم (بديل)":"اسم الرقم (أساسي)"),n=inp(loc(x.n),"01095947043"),d=btn("حذف","sm r",function(){NS.splice(i,1);dr()});r.style.marginBottom="10px";l.oninput=function(){x.l=l.value};n.inputMode="tel";n.oninput=function(){x.n=norm(n.value)};d.disabled=NS.length<2;r.append(l,n,d);ls.appendChild(r)})}
dr();var sv=btn("حفظ الأرقام","btn",function(){if(NS.some(function(x){return x.n.length<10})){toast("تأكد أن كل رقم صحيح");return}save({nums:JSON.stringify(NS)})});sv.style.marginInlineStart="10px";c.append(btn("+ إضافة رقم بديل","sm",function(){NS.push({n:"",l:"رقم بديل"});dr()}),sv);
var b0=jo(C.bset),c2=card("إعدادات نموذج الحجز","الحد الأدنى والأقصى لعدد المدعوين، والقيم الافتتاحية للعدد والوقت."),gm=inp(b0.gmin||20,"","number"),gx=inp(b0.gmax||600,"","number"),gd=inp(b0.gdef||200,"","number"),t1=inp(b0.ts||"18:00","","time"),t2=inp(b0.te||"23:00","","time"),g2=E("div","dg");
g2.append(fl("أقل عدد مدعوين",gm),fl("أكثر عدد مدعوين",gx),fl("العدد الافتتاحي",gd),fl("وقت البداية الافتتاحي",t1),fl("وقت النهاية الافتتاحي",t2));
c2.append(g2,btn("حفظ إعدادات الحجز","btn",function(){var a=+gm.value,b=+gx.value;if(!(a>0&&b>=a)){toast("راجع الحد الأدنى والأقصى");return}save({bset:JSON.stringify({gmin:a,gmax:b,gdef:+gd.value||a,ts:t1.value,te:t2.value})})}));
var c3=card("الخريطة","الصق رابط التضمين من خرائط جوجل (مشاركة ثم تضمين خريطة)، ويمكنك لصق كود iframe كاملا. يُقبل فقط ما يبدأ بـ google.com/maps/embed."),mp=inp(C.map||"","رابط أو كود التضمين"),ml=inp(C.maplink||"","رابط زر «افتح في خرائط جوجل» (اختياري)");
c3.append(fl("تضمين الخريطة",mp),fl("رابط الفتح في خرائط جوجل",ml),btn("حفظ الخريطة","btn",function(){var m=mp.value.trim();if(m&&!mapSrc(m)){toast("رابط التضمين غير صالح");return}if(ml.value.trim()&&!su(ml.value,true)){toast("رابط الفتح غير صالح");return}save({map:m?mapSrc(m):"",maplink:ml.value.trim()})}));
var m0=jo(C.meta),c4=card("عنوان الموقع ووصفه في محركات البحث","يظهر عنوان الصفحة في تبويب المتصفح ونتائج البحث."),mt=inp(m0.t||document.title,"عنوان الصفحة"),md=E("textarea");md.rows=3;md.value=m0.d||(document.querySelector('meta[name="description"]')||{}).content||"";
c4.append(fl("العنوان",mt),fl("الوصف",md),btn("حفظ","btn",function(){save({meta:JSON.stringify({t:mt.value.trim(),d:md.value.trim()})})}));
var pn=inp("","رقم سري جديد (8 إلى 12 رقما)","password"),pn2=inp("","أعد كتابة الرقم الجديد","password");pn.inputMode=pn2.inputMode="numeric";pn.autocomplete=pn2.autocomplete="new-password";
var c5=card("الرقم السري للوحة التحكم","اختر رقما طويلا لا يعرفه غيرك. سيُطلب في الدخول القادم."),pb=btn("تغيير الرقم السري","btn",function(){var v=pn.value.trim();if(!/^\d{8,12}$/.test(v)){toast("الرقم السري يجب أن يكون من 8 إلى 12 رقما");return}if(v!==pn2.value.trim()){toast("الرقمان غير متطابقين");return}
rpc("admin_set_pin",{p:PIN,np:v}).then(function(r){if(r!=="ok"){toast("الرقم السري يجب أن يكون من 8 إلى 12 رقما");return}PIN=v;try{sessionStorage.setItem("ap",PIN)}catch(e){}pn.value=pn2.value="";toast("تم تغيير الرقم السري")}).catch(function(){toast("تعذر تغيير الرقم")})});
pb.style.marginTop="12px";c5.append(pn,pn2,pb);add(B,c,c2,c3,c4,c5)}

document.querySelectorAll(".hall,.pkg,.bside,.fcard,.mapcard,.sched").forEach(function(e,i){watch(e,i%3)});
var hd=document.querySelector("header");addEventListener("scroll",function(){hd.classList.toggle("sc",scrollY>40)},{passive:true});
loadR();loadS();
})();

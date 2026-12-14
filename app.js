/* قاعة الماسة: الاتصال بـ Supabase، الحجز، التقويم، الآراء، ولوحة التحكم */
(function(){
"use strict";
var SB="https://jtemnxxxgdnjnbcgyybc.supabase.co",SK="eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imp0ZW1ueHh4Z2Ruam5iY2d5eWJjIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTcyMzUyODEsImV4cCI6MjExMjgxMTI4MX0.AxDUN3Jo65NbO7wUg-e8lLSET8Qq3YALJhyQYiT2WV4";
var $=function(i){return document.getElementById(i)},hero=document.querySelector(".hero"),C={},R=[],S=[],PIN="",HIST=[],cur="o";
try{PIN=sessionStorage.getItem("ap")||""}catch(e){}
function E(t,c,x){var e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e}
function ic(d){return'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="'+d+'"/></svg>'}
function api(p,o){o=o||{};var h={apikey:SK,Authorization:"Bearer "+SK,"Content-Type":"application/json"};if(o.min)h.Prefer="return=minimal";
return fetch(SB+"/rest/v1/"+p,{method:o.m||"GET",headers:h,body:o.b?JSON.stringify(o.b):undefined}).then(function(r){return r.text().then(function(t){if(!r.ok)throw{status:r.status,msg:t};return t?JSON.parse(t):null})})}
function rpc(f,a){return api("rpc/"+f,{m:"POST",b:a})}
function toast(m){var t=E("div","toast",m);t.setAttribute("role","status");document.body.appendChild(t);setTimeout(function(){t.remove()},3600)}
function pad(n){return(n<10?"0":"")+n}function iso(d){return d.getFullYear()+"-"+pad(d.getMonth()+1)+"-"+pad(d.getDate())}
var fd=function(d){return new Date(d+"T00:00").toLocaleDateString("ar-EG",{weekday:"long",day:"numeric",month:"long",year:"numeric"})};
var ft=function(t){return new Date(t).toLocaleTimeString("ar-EG",{hour:"numeric",minute:"2-digit",hour12:true})};
function shrink(f,mx,png,cb){var r=new FileReader();r.onload=function(){var im=new Image();im.onload=function(){var k=Math.min(1,mx/Math.max(im.width,im.height)),c=document.createElement("canvas");c.width=Math.round(im.width*k);c.height=Math.round(im.height*k);c.getContext("2d").drawImage(im,0,0,c.width,c.height);cb(png?c.toDataURL("image/png"):c.toDataURL("image/jpeg",.78))};im.src=r.result};r.readAsDataURL(f)}
var io=null;if("IntersectionObserver"in window&&!matchMedia("(prefers-reduced-motion: reduce)").matches)io=new IntersectionObserver(function(es){es.forEach(function(x){if(x.isIntersecting){x.target.classList.add("in");io.unobserve(x.target)}})},{threshold:.1});
function watch(e,i){if(!io)return;e.classList.add("rz");e.style.setProperty("--i",i||0);io.observe(e)}
/* ===== المحتوى القابل للتعديل ===== */
var ED=[],L0=document.querySelector(".hlogo").src,H0="assets/hero-bg.jpg";
[].forEach.call(document.querySelectorAll('nav a,.hero h1,.hero-copy p,.hero-copy .btn,section h2,.lead,.hall h3,.hall p,.hall b,.pkg h3,.pkg li,.tag,.bside h3,.bside li,.mapinfo h3,.mapinfo p,.cbtn:not([href^="tel:"]) span,.sched h3,.sched>p,footer'),function(e){if(!e.children.length&&e.textContent.trim()){e.dataset.d=e.textContent;ED.push(e)}});
var D=window.GAL.map(function(x){return{c:x[0],t:x[1],u:x[2]}});
var G=D.map(function(x,i){return{c:x.c,t:x.t,u:"@"+i}});
function ru(u){return u&&u[0]==="@"?(D[+u.slice(1)]||{}).u:u}
function drawG(){var gr=$("grid"),ch=$("chips");gr.textContent="";ch.textContent="";
G.forEach(function(it){var d=E("div","tile"),im=E("img");d.dataset.c=it.c;im.src=ru(it.u);im.alt=it.t;im.loading="lazy";im.decoding="async";d.append(im,E("span",null,it.t));gr.appendChild(d)});
["الكل"].concat(G.map(function(x){return x.c}).filter(function(c,i,a){return c&&a.indexOf(c)===i})).forEach(function(c,i){var b=E("button","chip",c);b.type="button";b.setAttribute("aria-pressed",i==0);b.onclick=function(){[].forEach.call(ch.children,function(x){x.setAttribute("aria-pressed",x===b)});[].forEach.call(gr.children,function(t){t.hidden=!(i==0||t.dataset.c==c)})};ch.appendChild(b)})}
var NUMS0=[{n:"201095947043",l:"الرقم الرئيسي"}];
function nums(){try{var a=JSON.parse(C.nums);if(a&&a.length){a=a.filter(function(x){return x.n&&x.n!=="201000108520"});if(a.length)return a}}catch(e){}return NUMS0}
function loc(n){return n.indexOf("20")==0?"0"+n.slice(2):n}
function norm(v){v=String(v).replace(/[^\d]/g,"");return v.length==11&&v[0]=="0"?"20"+v.slice(1):v}
function applyNums(){var n=nums()[0].n;document.querySelectorAll('a[href^="tel:"]').forEach(function(a){a.href="tel:+"+n;var s=a.querySelector("span");if(s)s.textContent="اتصل بنا "+loc(n);else if(a.classList.contains("btn"))a.textContent="اتصل "+loc(n)});document.querySelectorAll('a[href^="https://wa.me/"]:not(.xw)').forEach(function(a){a.href="https://wa.me/"+n})}
function drawAb(){var sec=$("about"),box=$("ab"),a=null;try{a=JSON.parse(C.about)}catch(e){}
if(!a||!a.i||!a.i.length){sec.hidden=true;return}sec.hidden=false;$("abh").textContent=a.t||"من نحن";box.textContent="";
a.i.forEach(function(b){var r=E("div","ab"+(b.u?"":" nm")+(b.s==="l"?" fl":"")),t=E("div");t.append(E("h3",null,b.h||""),E("p",null,b.x||""));
if(b.u){var w=E("div","abi"),im=E("img");im.src=b.u;im.alt=b.h||"";im.loading="lazy";w.appendChild(im);r.appendChild(w)}r.appendChild(t);box.appendChild(r);watch(r)})}
function applyC(){ED.forEach(function(e,i){var v=C["t"+i];e.textContent=v!=null?v:e.dataset.d});
document.querySelectorAll(".hlogo,.hero-logo,.bl,.gl,.dl").forEach(function(i){i.src=C.logo||L0});
if(C.hero)hero.style.setProperty("--hero",'url("'+C.hero+'")');else hero.style.removeProperty("--hero");
if(C.gallery){try{G=JSON.parse(C.gallery)}catch(e){}}else G=D.map(function(x,i){return{c:x.c,t:x.t,u:"@"+i}});
drawG();drawAb();applyNums()}
drawG();applyNums();
api("site_content?select=key,value").then(function(rows){rows.forEach(function(r){C[r.key]=r.value});applyC()}).catch(function(){});
/* ===== الآراء ===== */
function drawR(){var rv=$("rv");rv.textContent="";if(!R.length){rv.appendChild(E("p","empty","لا توجد آراء منشورة بعد. كن أول من يشاركنا تجربته."));return}
R.forEach(function(r,i){var d=E("div","rev");d.append(E("div","stars","★".repeat(r.stars)),E("p",null,r.body),E("small",null,r.name));rv.appendChild(d);watch(d,i%4)})}
function loadR(){api("reviews?select=id,name,stars,body&approved=eq.true&order=id.desc&limit=60").then(function(r){R=r||[];drawR()}).catch(function(){drawR()})}
$("rf").addEventListener("submit",function(e){e.preventDefault();var f=new FormData(e.target),b=e.target.querySelector("button");b.disabled=true;
api("reviews",{m:"POST",min:1,b:{name:f.get("n").trim(),stars:+f.get("s"),body:f.get("t").trim(),approved:false}}).then(function(){e.target.reset();toast("وصل رأيك، وسيظهر بعد مراجعة الإدارة")}).catch(function(){toast("اكتب اسمك ورأيك (10 أحرف على الأقل) ثم حاول مرة أخرى")}).then(function(){b.disabled=false})});
/* ===== الحجز والتقويم ===== */
var bf=$("bf"),fe=bf.elements;fe.d.min=iso(new Date());
function rng(){if(!fe.d.value||!fe.ts.value||!fe.te.value)return null;var s=new Date(fe.d.value+"T"+fe.ts.value),e=new Date(fe.d.value+"T"+fe.te.value);if(e<=s)e=new Date(e.getTime()+864e5);return[s,e]}
function hit(){var r=rng();return r?S.filter(function(x){return new Date(x.start_at)<r[1]&&new Date(x.end_at)>r[0]}):[]}
function upd(){var a=$("av"),d=fe.d.value;a.className="avail";a.textContent="";if(!d)return;var m=S.filter(function(x){return x.event_date===d}),h=hit().length;
if(!m.length&&!h){a.className="avail ok";a.textContent="هذا اليوم متاح للحجز.";return}
a.className="avail no";a.textContent=(m.length?"هذا اليوم فيه حجز: "+m.map(function(x){return"محجوز من "+ft(x.start_at)+" إلى "+ft(x.end_at)}).join("، و")+". ":"")+(h?"الوقت الذي اخترته يتعارض مع حجز مؤكد.":"يمكنك الحجز في وقت آخر من نفس اليوم.")}
var AR=["س","ح","ن","ث","ر","خ","ج"];
function day(d,td,by){var key=iso(d),m=by[key]||[],b=E("button","dy",d.getDate().toLocaleString("ar-EG"));b.type="button";
if(key<td)b.classList.add("pt");if(key===td)b.classList.add("td");if(m.length)b.classList.add("bkd");
var msg=fd(key)+": "+(m.length?m.map(function(x){return"محجوز من "+ft(x.start_at)+" إلى "+ft(x.end_at)}).join("، و"):"متاح للحجز");b.setAttribute("aria-label",msg);
var sh=function(){$("cinfo").textContent=msg};b.onmouseenter=sh;b.onfocus=sh;
b.onclick=function(){sh();if(!m.length&&key>=td){fe.d.value=key;upd();toast("تم اختيار "+fd(key)+" في نموذج الحجز");bf.scrollIntoView({behavior:"smooth",block:"center"})}};return b}
function drawCal(){var c=$("cal");c.textContent="";var now=new Date(),td=iso(now),by={};S.forEach(function(x){(by[x.event_date]=by[x.event_date]||[]).push(x)});
for(var k=0;k<12;k++){var d0=new Date(now.getFullYear(),now.getMonth()+k,1),n=new Date(d0.getFullYear(),d0.getMonth()+1,0).getDate(),mo=E("div","mo"),g=E("div","mg");
mo.appendChild(E("h4",null,d0.toLocaleDateString("ar-EG",{month:"long",year:"numeric"})));AR.forEach(function(w){g.appendChild(E("span","wd",w))});
for(var s=0;s<(d0.getDay()+1)%7;s++)g.appendChild(E("span","dy spc"));
for(var i=1;i<=n;i++)g.appendChild(day(new Date(d0.getFullYear(),d0.getMonth(),i),td,by));mo.appendChild(g);c.appendChild(mo);watch(mo,k%3)}}
function loadS(){return rpc("public_slots",{}).then(function(r){S=r||[];drawCal();upd()}).catch(function(){drawCal()})}
["d","ts","te"].forEach(function(k){fe[k].addEventListener("input",upd)});
function wtext(f,ex){return["*طلب حجز جديد - قاعة الماسة*","━━━━━━━━━━━━","*الاسم:* "+f.get("n"),"*الهاتف:* "+f.get("p"),"*تاريخ المناسبة:* "+fd(f.get("d")),"*الوقت:* من "+f.get("ts")+" إلى "+f.get("te"),"*نوع المناسبة:* "+f.get("t"),"*عدد المدعوين:* "+f.get("g"),"*الباقة:* "+f.get("k"),"*الإضافات:* "+(ex||"بدون"),"━━━━━━━━━━━━","برجاء تأكيد توافر الموعد. شكرا لكم."].join("\n")}
bf.addEventListener("submit",function(e){e.preventDefault();var f=new FormData(bf),b=bf.querySelector("button[type=submit]");
if(hit().length){upd();toast("هذا الوقت محجوز، اختر وقتا آخر");return}
var ex=[].map.call(document.querySelectorAll("#ex input:checked"),function(i){return i.value}).join("، "),w=null;try{w=window.open("about:blank","_blank")}catch(x){}b.disabled=true;
rpc("submit_booking",{p_name:f.get("n"),p_phone:f.get("p"),p_date:f.get("d"),p_start:f.get("ts"),p_end:f.get("te"),p_type:f.get("t"),p_guests:+f.get("g"),p_pkg:f.get("k"),p_extras:ex}).then(function(r){
if(r!=="ok"){if(w)w.close();if(r==="conflict"){loadS();toast("عذرا، هذا الوقت محجوز")}else toast("راجع بيانات الطلب");return}
var t=encodeURIComponent(wtext(f,ex)),ns=nums(),n=$("bn");n.textContent="سجلنا طلبك. أرسله الآن على واتساب لنؤكد الموعد: ";
ns.forEach(function(x,i){var a=E("a","btn xw",ns.length>1?"أرسل إلى "+x.l:"أرسل على واتساب");a.href="https://wa.me/"+x.n+"?text="+t;a.target="_blank";a.rel="noopener";a.style.margin="6px 6px 0 0";n.appendChild(a)});
if(w)w.location.href="https://wa.me/"+ns[0].n+"?text="+t;else n.firstChild.textContent="سجلنا طلبك. اضغط للإرسال على واتساب: ";
bf.reset();fe.d.min=iso(new Date());upd();loadS()
}).catch(function(){if(w)w.close();toast("تعذر إرسال الطلب، تأكد من الاتصال وحاول مرة أخرى")}).then(function(){b.disabled=false})});
/* ===== لوحة التحكم ===== */
var dash=$("dash"),gate=$("gate");
function lock(v){document.body.style.overflow=v?"hidden":""}
$("adm").onclick=function(){if(PIN){rpc("admin_bookings",{p:PIN}).then(openD).catch(function(){PIN="";openG()});return}openG()};
function openG(){gate.hidden=false;$("pin").value="";$("ge").textContent="";setTimeout(function(){$("pin").focus()},50)}
$("gx").onclick=function(){gate.hidden=true};$("pv").onclick=function(){var p=$("pin"),h=p.type==="password";p.type=h?"text":"password";this.textContent=h?"إخفاء":"إظهار"};addEventListener("keydown",function(e){if(e.key==="Escape")gate.hidden=true});
$("gf").addEventListener("submit",function(e){e.preventDefault();var p=$("pin").value.trim(),b=e.target.querySelector("button[type=submit]");b.disabled=true;$("ge").textContent="";
rpc("admin_bookings",{p:p}).then(function(){PIN=p;try{sessionStorage.setItem("ap",p)}catch(x){}openD()}).catch(function(x){var gb=$("gf");gb.classList.remove("shake");void gb.offsetWidth;gb.classList.add("shake");$("ge").textContent=x&&x.msg&&x.msg.indexOf("denied")>-1?"الرقم غير صحيح":"تعذر الاتصال بالخادم"+(x&&x.status?" ("+x.status+")":"، تأكد من الإنترنت")}).then(function(){b.disabled=false})});
var TB=[["o","نظرة عامة","M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z"],["b","الحجوزات","M19 4h-1V2h-2v2H8V2H6v2H5a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2V6a2 2 0 00-2-2zm0 16H5V10h14v10z"],["t","النصوص","M5 4v3h5.5v12h3V7H19V4z"],["i","الصور","M21 19V5a2 2 0 00-2-2H5a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2zM8.5 13.5l2.5 3 3.5-4.5 4.5 6H5l3.5-4.5z"],["a","نص وصورة","M3 3h8v8H3zm10 0h8v8h-8zM3 13h8v8H3zm10 0h8v8h-8z"],["r","الآراء","M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"],["s","الإعدادات","M19.14 12.94a7.07 7.07 0 000-1.88l2.03-1.58-2-3.46-2.39.96a7 7 0 00-1.63-.94L14.8 3h-4l-.36 2.54a7 7 0 00-1.63.94l-2.39-.96-2 3.46 2.03 1.58a7.07 7.07 0 000 1.88L4.42 14.5l2 3.46 2.39-.96c.5.38 1.05.7 1.63.94L10.8 21h4l.36-2.54c.58-.24 1.13-.56 1.63-.94l2.39.96 2-3.46zM12.8 15.5a3.5 3.5 0 110-7 3.5 3.5 0 010 7z"]];
function openD(){gate.hidden=true;dash.hidden=false;lock(1);var t=$("dtabs");t.textContent="";
TB.forEach(function(x){var b=E("button","dt");b.type="button";b.dataset.k=x[0];b.innerHTML=ic(x[2])+"<span>"+x[1]+"</span>";b.onclick=function(){show(x[0])};t.appendChild(b)});show("o");badges();upBtn()}
function show(k){cur=k;[].forEach.call($("dtabs").children,function(b){b.setAttribute("aria-pressed",b.dataset.k===k);if(b.dataset.k===k)$("dtitle").textContent=b.textContent.replace(/\d+$/,"")});var B=$("dbody");B.textContent="";B.scrollTop=0;({o:pO,b:pB,t:pT,i:pI,a:pA,r:pR,s:pS})[k](B)}
function add(B){[].slice.call(arguments,1).forEach(function(e){e.style.setProperty("--i",B.children.length);B.appendChild(e)})}
function badges(){Promise.all([rpc("admin_bookings",{p:PIN}),rpc("admin_reviews",{p:PIN})]).then(function(r){var m={b:r[0].filter(function(x){return x.status==="pending"}).length,r:r[1].filter(function(x){return!x.approved}).length};[].forEach.call($("dtabs").children,function(b){var o=b.querySelector(".nb");if(o)o.remove();if(m[b.dataset.k]){var n=E("em","nb",m[b.dataset.k]);n.style.fontStyle="normal";b.appendChild(n)}})}).catch(function(){})}
function upBtn(){$("dundo").style.opacity=HIST.length?1:.45}
$("dout").onclick=function(){dash.hidden=true;lock(0);PIN="";HIST=[];try{sessionStorage.removeItem("ap")}catch(e){}applyC()};
function save(o,nohist){var prev={};Object.keys(o).forEach(function(k){prev[k]=C[k]||""});
return rpc("admin_set_content",{p:PIN,items:o}).then(function(){if(!nohist)HIST.push(prev);Object.keys(o).forEach(function(k){if(o[k])C[k]=o[k];else delete C[k]});applyC();toast("تم الحفظ ونُشرت التعديلات");upBtn()}).catch(function(){toast("فشل الحفظ، حاول مرة أخرى")})}
$("dundo").onclick=function(){var p=HIST.pop();if(!p){toast("لا يوجد ما يمكن الرجوع عنه");return}save(p,true).then(function(){show(cur);upBtn()})};
var armT=0;$("drst").onclick=function(){var b=this;if(!b.classList.contains("arm")){b.classList.add("arm");b.textContent="اضغط للتأكيد: استعادة كل شيء";armT=setTimeout(function(){b.classList.remove("arm");b.textContent="استعادة الكل"},4000);return}
clearTimeout(armT);b.classList.remove("arm");b.textContent="استعادة الكل";var snap=Object.assign({},C);
rpc("admin_reset_content",{p:PIN}).then(function(){HIST.push(snap);C={};applyC();show(cur);upBtn();toast("تمت استعادة الموقع للتصميم الأصلي، ويمكنك الرجوع بزر رجوع")}).catch(function(){toast("فشلت الاستعادة")})};
function count(el,n){var i=0,s=Math.max(1,Math.ceil(n/20));var t=setInterval(function(){i=Math.min(n,i+s);el.textContent=i.toLocaleString("ar-EG");if(i>=n)clearInterval(t)},30)}
function pO(B){var st=E("div","stats"),lc=E("div","dc");B.appendChild(st);
Promise.all([rpc("admin_bookings",{p:PIN}),rpc("admin_reviews",{p:PIN})]).then(function(r){var bk=r[0],rv=r[1],td=iso(new Date());
[["طلبات حجز جديدة",bk.filter(function(x){return x.status==="pending"}).length,"b"],["حجوزات مؤكدة قادمة",bk.filter(function(x){return x.status==="confirmed"&&x.event_date>=td}).length,"b"],["آراء بانتظار الموافقة",rv.filter(function(x){return!x.approved}).length,"r"],["آراء منشورة",rv.filter(function(x){return x.approved}).length,"r"]].forEach(function(x,i){var c=E("div","stat"),b=E("b",null,"٠");c.append(b,E("span",null,x[0]));c.style.setProperty("--i",i);c.onclick=function(){show(x[2])};st.appendChild(c);count(b,x[1])});
lc.appendChild(E("h4",null,"أحدث طلبات الحجز"));var l=bk.slice(0,5);if(!l.length)lc.appendChild(E("p",null,"لا توجد طلبات بعد."));
l.forEach(function(x){var row=E("div","rr"),m=E("div");m.append(E("b",null,x.name+" · "+fd(x.event_date)),E("p",null,ft(x.start_at)+" - "+ft(x.end_at)));row.append(m,E("span","pill "+x.status,{pending:"بانتظار التأكيد",confirmed:"محجوز",rejected:"مرفوض"}[x.status]));lc.appendChild(row)});add(B,lc)}).catch(function(){B.appendChild(E("p",null,"تعذر تحميل البيانات"))})}
function pB(B){var c=E("div","dc"),g=E("form","dg");c.appendChild(E("h4",null,"إضافة حجز مؤكد يدويا"));
g.innerHTML='<label>الاسم<input name="n" required></label><label>الهاتف<input name="p" required></label><label>التاريخ<input name="d" type="date" required></label><label>من<input name="a" type="time" value="18:00" required></label><label>إلى<input name="b" type="time" value="23:00" required></label><button class="btn" type="submit">تأكيد الحجز</button>';
g.onsubmit=function(e){e.preventDefault();var f=g.elements;rpc("submit_booking",{p_name:f.n.value,p_phone:f.p.value,p_date:f.d.value,p_start:f.a.value,p_end:f.b.value,p_type:"",p_guests:0,p_pkg:"",p_extras:"",p_pin:PIN,p_status:"confirmed"}).then(function(r){toast(r==="ok"?"تم تأكيد الحجز":r==="conflict"?"يوجد حجز مؤكد في نفس الوقت":"بيانات غير صحيحة");if(r==="ok"){loadS();show("b")}})};
c.appendChild(g);var w=E("div","dc tw");w.appendChild(E("h4",null,"طلبات الحجز"));add(B,c,w);
rpc("admin_bookings",{p:PIN}).then(function(rows){var t=E("table"),h=E("tr");["التاريخ","الوقت","الاسم","الهاتف","التفاصيل","الحالة","إجراء"].forEach(function(x){h.appendChild(E("th",null,x))});t.appendChild(h);
rows.forEach(function(r){var tr=E("tr"),tp=E("td"),a=E("a",null,r.phone),st=E("td"),ac=E("td");a.href="tel:"+r.phone.replace(/[^\d+]/g,"");tp.appendChild(a);
st.appendChild(E("span","pill "+r.status,{pending:"بانتظار التأكيد",confirmed:"محجوز",rejected:"مرفوض"}[r.status]));
[["confirmed","تأكيد",""],["rejected","رفض","r"],["delete","حذف","r"]].forEach(function(x){if(x[0]===r.status)return;var b=E("button","sm "+x[2],x[1]);b.type="button";b.onclick=function(){rpc("admin_set_booking",{p:PIN,bid:r.id,st:x[0]}).then(function(q){if(q==="conflict")toast("يتعارض مع حجز مؤكد آخر");else{loadS();show("b");badges()}})};ac.appendChild(b)});
tr.append(E("td",null,fd(r.event_date)),E("td",null,ft(r.start_at)+" - "+ft(r.end_at)),E("td",null,r.name),tp,E("td",null,[r.event_type,r.package,r.guests?r.guests+" مدعو":"",r.extras].filter(Boolean).join(" · ")),st,ac);t.appendChild(tr)});
w.appendChild(rows.length?t:E("p",null,"لا توجد طلبات بعد"))})}
function sec(e){var s=e.closest("header,footer,.hero,section");if(!s)return"عام";if(s.tagName=="HEADER")return"القائمة العلوية";if(s.tagName=="FOOTER")return"أسفل الصفحة";if(s.classList.contains("hero"))return"الواجهة الرئيسية";var h=s.querySelector("h2");return h?(h.dataset.d||h.textContent):"قسم"}
var LBL=[[".hero h1","العنوان الرئيسي"],[".hero-copy p","النص الترحيبي"],[".hero-copy .btn","زر في الواجهة"],["nav a","رابط في القائمة"],["h2","عنوان القسم"],[".lead","وصف القسم"],[".hall h3","اسم القاعة"],[".hall p","وصف القاعة"],[".hall b","السعة"],[".pkg h3","اسم الباقة"],[".pkg li","ميزة في الباقة"],[".tag","شارة"],[".bside h3","عنوان جانبي"],[".bside li","خطوة"],[".mapinfo h3","اسم القاعة"],[".mapinfo p","العنوان"],[".cbtn span","نص زر التواصل"],[".sched h3","عنوان التقويم"],[".sched>p","شرح التقويم"],["footer","نص أسفل الصفحة"]];
function lab(e){for(var i=0;i<LBL.length;i++)if(e.matches(LBL[i][0]))return LBL[i][1];return"نص"}
function pT(B){var q=E("input","dq"),tool=E("div","dc dtool"),rows=[],grps=[],g=null,gn=0,gc=null,last="",st=ED.map(function(e){return e.textContent});
q.type="search";q.placeholder="ابحث في النصوص…";q.setAttribute("aria-label","بحث في النصوص");
tool.append(q,E("p",null,"عدّل أي نص وسيظهر فورا في الصفحة خلف اللوحة، ثم اضغط «حفظ التعديلات». زر ↺ يرجع النص الأصلي."));add(B,tool);
var bar=E("div","savebar"),cnt=E("span",null,"لا توجد تعديلات"),sv=E("button","btn","حفظ التعديلات");sv.type="button";bar.append(cnt,sv);
function upd(){var n=ED.filter(function(e,i){return e.textContent!==st[i]}).length;cnt.textContent=n?n+" تعديل غير محفوظ":"لا توجد تعديلات"}
ED.forEach(function(e,i){var s=sec(e);if(s!==last){g=document.createElement("details");g.className="dc grp";g.open=true;gc=E("span","gc","0");gn=0;var sm=E("summary");sm.append(E("h4",null,s),gc);g.appendChild(sm);grps.push(g);add(B,g);last=s}
gn++;gc.textContent=gn;
var r=E("div","fr"),l=E("label"),t=E("textarea"),x=E("button","sm g","↺"),m=E("span","mk","معدّل");
t.rows=e.dataset.d.length>70?3:1;t.value=e.textContent;l.append(E("span",null,lab(e)),t);x.type="button";x.title="استرجاع النص الأصلي";
function mark(){r.classList.toggle("ch",e.textContent!==e.dataset.d);upd()}
t.oninput=function(){e.textContent=t.value;mark()};x.onclick=function(){t.value=e.dataset.d;e.textContent=e.dataset.d;mark()};
r.append(l,x,m);r._g=g;r._t=t;g.appendChild(r);rows.push(r);r.classList.toggle("ch",e.textContent!==e.dataset.d)});
q.oninput=function(){var v=q.value.trim();grps.forEach(function(g){var any=false;[].forEach.call(g.querySelectorAll(".fr"),function(r){var ok=!v||r._t.value.indexOf(v)>-1||r.textContent.indexOf(v)>-1;r.hidden=!ok;if(ok)any=true});g.hidden=!any;if(v&&any)g.open=true})};
sv.onclick=function(){var o={};ED.forEach(function(e,i){o["t"+i]=e.textContent===e.dataset.d?"":e.textContent});save(o).then(function(){st=ED.map(function(e){return e.textContent});upd()})};
B.appendChild(bar)}
function one(c,title,get,def,set,mx,png){var r=E("div","gi"),im=E("img","th"),m=E("div"),f=E("input"),x=E("button","sm r","استرجاع الأصلية");im.alt="";im.src=get()||def;f.type="file";f.accept="image/*";f.onchange=function(){if(f.files[0])shrink(f.files[0],mx,png,function(u){set(u);im.src=u})};x.type="button";x.onclick=function(){set("");im.src=def};m.append(E("b",null,title),document.createElement("br"),f,x);r.append(im,m);c.appendChild(r)}
function pI(B){var lg=C.logo||"",hg=C.hero||"",GG=G.map(function(x){return Object.assign({},x)}),c1=E("div","dc"),c2=E("div","dc"),ls=E("div");
c1.appendChild(E("h4",null,"الشعار وصورة الواجهة الرئيسية"));one(c1,"شعار الموقع",function(){return lg},L0,function(v){lg=v},600,1);one(c1,"صورة الواجهة الرئيسية (الخلفية)",function(){return hg},H0,function(v){hg=v},1600,0);
c2.append(E("h4",null,"معرض الصور"),ls);
function dr(){ls.textContent="";GG.forEach(function(x,i){var r=E("div","gi"),im=E("img","th"),m=E("div","dg"),t=E("input"),c=E("input"),f=E("input"),d=E("button","sm r","حذف");im.alt="";im.src=ru(x.u)||"";t.value=x.t;t.placeholder="الوصف";t.oninput=function(){x.t=t.value};c.value=x.c;c.placeholder="التصنيف";c.oninput=function(){x.c=c.value};f.type="file";f.accept="image/*";f.onchange=function(){if(f.files[0])shrink(f.files[0],1400,0,function(u){x.u=u;im.src=u})};d.type="button";d.onclick=function(){GG.splice(i,1);dr()};m.append(t,c,f);r.append(im,m,d);ls.appendChild(r)})}
dr();var ad=E("button","sm","+ إضافة صورة");ad.type="button";ad.onclick=function(){GG.push({c:"القاعة",t:"صورة جديدة",u:""});dr()};c2.appendChild(ad);
var sv=E("button","btn","حفظ الصور");sv.type="button";sv.onclick=function(){G=GG.filter(function(x){return x.u}).map(function(x){return{c:x.c,t:x.t,u:x.u}});save({logo:lg,hero:hg,gallery:JSON.stringify(G)})};add(B,c1,c2,sv)}
function pA(B){var a={t:"من نحن",i:[]};try{a=JSON.parse(C.about)||a}catch(e){}var c=E("div","dc"),ti=E("input"),ls=E("div");ti.value=a.t||"من نحن";ti.setAttribute("aria-label","عنوان القسم");
c.append(E("h4",null,"قسم نص وصورة"),E("p",null,"أضف فقرات بنص وصورة بجانبه، وتظهر في الموقع قسما جديدا بعد قسم القاعات. اتركه فارغا لإخفاء القسم."),ti,ls);
function dr(){ls.textContent="";a.i.forEach(function(b,i){var r=E("div","dc"),h=E("input"),x=E("textarea"),s=E("select"),f=E("input"),im=E("img","th"),d=E("button","sm r","حذف الفقرة");
h.value=b.h||"";h.placeholder="العنوان";h.oninput=function(){b.h=h.value};x.rows=4;x.value=b.x||"";x.placeholder="النص";x.oninput=function(){b.x=x.value};
s.innerHTML='<option value="r">الصورة على اليمين</option><option value="l">الصورة على اليسار</option>';s.value=b.s||"r";s.onchange=function(){b.s=s.value};
im.alt="";im.src=b.u||"";f.type="file";f.accept="image/*";f.onchange=function(){if(f.files[0])shrink(f.files[0],1200,0,function(u){b.u=u;im.src=u})};d.type="button";d.onclick=function(){a.i.splice(i,1);dr()};
var rw=E("div","gi");rw.append(im,f,d);r.append(h,x,s,rw);[h,x,s].forEach(function(e){e.style.marginBottom="10px"});ls.appendChild(r)})}
dr();var ad=E("button","sm","+ إضافة فقرة");ad.type="button";ad.onclick=function(){a.i.push({h:"",x:"",u:"",s:"r"});dr()};c.appendChild(ad);
var sv=E("button","btn","حفظ القسم");sv.type="button";sv.onclick=function(){a.t=ti.value;a.i=a.i.filter(function(b){return b.h||b.x||b.u});save({about:a.i.length?JSON.stringify(a):""}).then(function(){show("a")})};add(B,c,sv)}
function pR(B){rpc("admin_reviews",{p:PIN}).then(function(rs){var c=E("div","dc");c.appendChild(E("h4",null,"آراء العرسان ("+rs.length+")"));c.appendChild(E("p",null,"الآراء الجديدة لا تظهر في الموقع إلا بعد موافقتك."));
if(!rs.length)c.appendChild(E("p",null,"لا توجد آراء بعد."));
rs.forEach(function(r){var row=E("div","rr"),m=E("div"),ac=E("div"),ok=E("button","sm",r.approved?"إخفاء":"موافقة ونشر"),d=E("button","sm r","حذف");m.append(E("b",null,r.name+" · "+"★".repeat(r.stars)+"  "),E("span","pill "+(r.approved?"ok":"wait"),r.approved?"منشور":"بانتظار الموافقة"),E("p",null,r.body));
ok.type=d.type="button";ok.onclick=function(){rpc("admin_set_review",{p:PIN,rid:r.id,ok:!r.approved}).then(function(){loadR();show("r");badges()})};d.onclick=function(){rpc("admin_del_review",{p:PIN,rid:r.id}).then(function(){loadR();show("r");badges()})};ac.append(ok,d);row.append(m,ac);c.appendChild(row)});add(B,c)}).catch(function(){B.appendChild(E("p",null,"تعذر تحميل الآراء"))})}
function pS(B){var NS=nums().map(function(x){return{n:x.n,l:x.l}}),c=E("div","dc"),ls=E("div"),c2=E("div","dc");
c.append(E("h4",null,"أرقام التواصل والحجز"),E("p",null,"الرقم الأول هو الأساسي: تُفتح عليه رسالة الحجز على واتساب تلقائيا ويظهر في الموقع. الأرقام الأخرى بدائل تظهر كأزرار إرسال إضافية بعد الحجز. اكتب الرقم المصري هكذا: 01095947043."),ls);
function dr(){ls.textContent="";NS.forEach(function(x,i){var r=E("div","dg"),l=E("input"),n=E("input"),d=E("button","sm r","حذف");r.style.marginBottom="10px";l.value=x.l;l.placeholder=i?"اسم الرقم (بديل)":"اسم الرقم (أساسي)";l.oninput=function(){x.l=l.value};n.value=loc(x.n);n.placeholder="01095947043";n.inputMode="tel";n.oninput=function(){x.n=norm(n.value)};d.type="button";d.disabled=NS.length<2;d.onclick=function(){NS.splice(i,1);dr()};r.append(l,n,d);ls.appendChild(r)})}
dr();var ad=E("button","sm","+ إضافة رقم بديل");ad.type="button";ad.onclick=function(){NS.push({n:"",l:"رقم بديل"});dr()};
var sv=E("button","btn","حفظ الأرقام");sv.type="button";sv.style.marginInlineStart="10px";sv.onclick=function(){if(NS.some(function(x){return x.n.length<10})){toast("تأكد أن كل رقم صحيح");return}save({nums:JSON.stringify(NS)})};c.append(ad,sv);
var pn=E("input");pn.type="password";pn.inputMode="numeric";pn.placeholder="رقم سري جديد (6 إلى 12 رقما)";var pb=E("button","btn","تغيير الرقم السري");pb.type="button";pb.style.marginTop="12px";
pb.onclick=function(){rpc("admin_set_pin",{p:PIN,np:pn.value.trim()}).then(function(r){if(r!=="ok"){toast("الرقم السري يجب أن يكون من 6 إلى 12 رقما");return}PIN=pn.value.trim();try{sessionStorage.setItem("ap",PIN)}catch(e){}pn.value="";toast("تم تغيير الرقم السري")}).catch(function(){toast("تعذر تغيير الرقم")})};
c2.append(E("h4",null,"الرقم السري للوحة التحكم"),E("p",null,"غيّره إلى رقم لا يعرفه غيرك، وسيُطلب في الدخول القادم."),pn,pb);add(B,c,c2)}
/* تمرير وتقدم */
var pg=$("pg"),hd=document.querySelector("header");addEventListener("scroll",function(){var h=document.documentElement,m=h.scrollHeight-innerHeight;pg.style.transform="scaleX("+(m>0?scrollY/m:0)+")";hd.classList.toggle("sc",scrollY>40)},{passive:true});
document.querySelectorAll(".hall,.pkg,.bside,.fcard,.mapcard,.sched").forEach(function(e,i){watch(e,i%3)});
loadR();loadS();
})();

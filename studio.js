(function(){
var $=function(i){return document.getElementById(i)};
document.querySelectorAll(".bl").forEach(function(i){i.src=document.querySelector(".hero-logo").src});
var W=1080,H=1350,GOLD="#D9B26B",FONTS=["IBM Plex Sans Arabic","El Messiri","Amiri","Cairo","Readex Pro","Aref Ruqaa"];
var hero=document.querySelector(".hero");
for(var i=0;i<16;i++){var sp=document.createElement("i");sp.className="spk";sp.style.cssText="left:"+Math.random()*100+"%;top:"+Math.random()*100+"%;animation-delay:"+Math.random()*4+"s";hero.appendChild(sp)}
var EX=["ألعاب نارية","زفة بالمزمار والطبول","دي جي وفرقة موسيقية","تصوير فيديو","تصوير بالدرون","مصور فوتوغرافي","دخان وثلج جاف","إضاءة ليزر","تنسيق ورد إضافي","كيك وحلويات","سيارة الزفاف","شاشات LED"];
EX.forEach(function(x){var l=document.createElement("label"),c=document.createElement("input"),t=document.createElement("span");c.type="checkbox";c.value=x;t.textContent=x;l.append(c,t);$("ex").appendChild(l)});
var started=false;
function lz(src){return new Promise(function(ok,no){var t=document.createElement("script");t.src=src;t.onload=ok;t.onerror=no;document.head.appendChild(t)})}
function boot(){if(started)return;started=true;
var f=document.createElement("link");f.rel="stylesheet";f.href="https://fonts.googleapis.com/css2?family=Readex+Pro:wght@400;600&family=Aref+Ruqaa:wght@700&display=swap";document.head.appendChild(f);
lz("https://cdnjs.cloudflare.com/ajax/libs/fabric.js/5.3.1/fabric.min.js").then(function(){return lz("https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js")}).then(init).catch(function(){$("studio").hidden=true})}
function init(){
var cv=new fabric.Canvas("cd",{width:W,height:H,preserveObjectStacking:true,backgroundColor:"#131B2E"});
var wrap=$("cvw"),hist=[],hi=-1,lock=false;
function fit(){var w=Math.min(wrap.clientWidth-32,520);if(w<120)w=Math.max(120,Math.min(300,document.documentElement.clientWidth-64));cv.setDimensions({width:w+"px",height:(w*H/W)+"px"},{cssOnly:true})}
addEventListener("resize",fit);fit();if(window.ResizeObserver)new ResizeObserver(fit).observe(wrap);
function snap(){if(lock)return;hist=hist.slice(0,hi+1);hist.push(JSON.stringify(cv.toJSON(["direction"])));if(hist.length>25)hist.shift();hi=hist.length-1}
function go(n){if(n<0||n>=hist.length)return;lock=true;hi=n;cv.loadFromJSON(hist[n],function(){cv.requestRenderAll();lock=false})}
function T(t,o){return new fabric.Textbox(t,Object.assign({fontFamily:"El Messiri",fontWeight:"700",fontSize:60,fill:GOLD,textAlign:"center",direction:"rtl",originX:"center",originY:"center",left:W/2,top:H/2,width:820},o||{}))}
function Gm(o){return new fabric.Polygon([{x:20,y:0},{x:80,y:0},{x:100,y:35},{x:50,y:100},{x:0,y:35}],Object.assign({fill:GOLD,left:W/2,top:H/2,originX:"center",originY:"center",scaleX:2,scaleY:2},o||{}))}
function put(o){cv.add(o);cv.setActiveObject(o);cv.requestRenderAll();snap()}
function bgc(c){cv.setBackgroundColor(c,function(){cv.requestRenderAll()})}
function mk(p){lock=true;cv.clear();
if(!p){bgc("#FFFFFF");lock=false;snap();return}
bgc(p.bg);var fr={fill:"rgba(0,0,0,0)",stroke:p.fr,originX:"left",originY:"top"};
cv.add(new fabric.Rect(Object.assign({left:60,top:60,width:960,height:1230,strokeWidth:3},fr)),new fabric.Rect(Object.assign({left:86,top:86,width:908,height:1178,strokeWidth:1},fr)));
if(p.gems)for(var i=0;i<9;i++)cv.add(Gm({left:120+Math.random()*840,top:140+Math.random()*1070,scaleX:.35,scaleY:.35,opacity:.25}));
[["◆",170,46,p.main,"Amiri"],["بسم الله الرحمن الرحيم",260,36,p.sub,"Amiri"],["تتشرف أسرتا",420,40,p.sub,"Amiri"],["أحمد & سارة",560,120,p.main,p.nf],["بدعوتكم لحضور حفل زفافهما",720,44,p.sub,"Amiri"],["الجمعة ٢٠ يونيو ٢٠٢٧",860,58,p.main,p.font],["الساعة السابعة مساء",960,38,p.sub,"Amiri"],["قاعة الماسة",1090,78,p.main,p.font],["ونتشرف بحضوركم",1190,36,p.sub,"Amiri"]].forEach(function(r){cv.add(T(r[0],{top:r[1],fontSize:r[2],fill:r[3],fontFamily:r[4],fontWeight:r[2]>100?"700":"400"}))});
lock=false;cv.requestRenderAll();snap()}
var TP=[["ذهبي ملكي",{bg:"#131B2E",main:"#D9B26B",sub:"#FFFFFF",fr:"#D9B26B",font:"El Messiri",nf:"Aref Ruqaa"}],["عاجي أنيق",{bg:"#FBF6F2",main:"#B98A3E",sub:"#2C2F36",fr:"#D9B26B",font:"Amiri",nf:"Amiri"}],["ليلي ماسي",{bg:"#0B101D",main:"#F0D9A8",sub:"#FFFFFF",fr:"#D9B26B",font:"El Messiri",nf:"Aref Ruqaa",gems:1}],["وردي رومانسي",{bg:"#F7E8E4",main:"#8B1A2B",sub:"#2C2F36",fr:"#C9748A",font:"Amiri",nf:"Aref Ruqaa"}],["زمردي ملكي",{bg:"#0F3D3E",main:"#F0D9A8",sub:"#FFFFFF",fr:"#D9B26B",font:"El Messiri",nf:"Aref Ruqaa",gems:1}],["فارغ",null]];
TP.forEach(function(t){var b=document.createElement("button");b.type="button";b.className="chip";b.textContent=t[0];b.onclick=function(){mk(t[1])};$("tpl").appendChild(b)});
FONTS.forEach(function(f){var o=document.createElement("option");o.value=o.textContent=f;$("ff").appendChild(o)});
var AD={title:function(){put(T("العنوان هنا",{fontSize:96}))},body:function(){put(T("اكتب نصك هنا",{fontSize:44,fontWeight:"400",fontFamily:"IBM Plex Sans Arabic",fill:"#FFFFFF"}))},
rect:function(){put(new fabric.Rect({left:W/2,top:H/2,originX:"center",originY:"center",width:700,height:900,fill:"rgba(0,0,0,0)",stroke:GOLD,strokeWidth:4}))},
circle:function(){put(new fabric.Circle({left:W/2,top:H/2,originX:"center",originY:"center",radius:120,fill:GOLD}))},
gem:function(){put(Gm())},line:function(){put(new fabric.Rect({left:W/2,top:H/2,originX:"center",originY:"center",width:560,height:3,fill:GOLD}))},
logo:function(){fabric.Image.fromURL(document.querySelector(".hero-logo").src,function(im){im.scaleToWidth(420);im.set({left:W/2,top:H/2,originX:"center",originY:"center"});put(im)})}};
$("tp").addEventListener("click",function(e){var b=e.target.closest("[data-a]");if(b)AD[b.dataset.a]()});
function poly(p,o){return new fabric.Polygon(p,Object.assign({fill:GOLD,left:W/2,top:H/2,originX:"center",originY:"center"},o||{}))}
function reg(n,r,a){var p=[];for(var i=0;i<n;i++){var t=(a+i*360/n)*Math.PI/180;p.push({x:r*Math.cos(t),y:r*Math.sin(t)})}return p}
function star(n,R,r,a){var p=[];for(var i=0;i<n*2;i++){var t=(a+i*180/n)*Math.PI/180,q=i%2?r:R;p.push({x:q*Math.cos(t),y:q*Math.sin(t)})}return p}
var C0={left:W/2,top:H/2,originX:"center",originY:"center"};
var SH=[["مثلث",function(){return poly(reg(3,120,-90))}],["معين",function(){return poly([{x:0,y:-130},{x:85,y:0},{x:0,y:130},{x:-85,y:0}])}],["سداسي",function(){return poly(reg(6,120,0))}],["ثماني",function(){return poly(reg(8,120,22.5))}],["نجمة",function(){return poly(star(5,130,54,-90))}],["نجمة ثمانية",function(){return poly(star(8,130,76,-90))}],["شعاع",function(){return poly(star(18,140,108,-90))}],["سهم",function(){return poly([{x:-120,y:-32},{x:30,y:-32},{x:30,y:-85},{x:130,y:0},{x:30,y:85},{x:30,y:32},{x:-120,y:32}])}],
["قلب",function(){return new fabric.Path("M 50 90 C 10 60 0 35 0 25 C 0 8 12 0 25 0 C 38 0 47 8 50 18 C 53 8 62 0 75 0 C 88 0 100 8 100 25 C 100 35 90 60 50 90 Z",Object.assign({fill:GOLD,scaleX:2.4,scaleY:2.4},C0))}],
["نصف دائرة",function(){return new fabric.Circle(Object.assign({radius:130,startAngle:Math.PI,endAngle:2*Math.PI,fill:GOLD},C0))}],
["مستطيل",function(){return new fabric.Rect(Object.assign({width:640,height:420,fill:GOLD},C0))}],
["مستطيل مدور",function(){return new fabric.Rect(Object.assign({width:640,height:420,rx:50,ry:50,fill:GOLD},C0))}],
["إطار معين",function(){return poly([{x:0,y:-260},{x:170,y:0},{x:0,y:260},{x:-170,y:0}],{fill:"rgba(0,0,0,0)",stroke:GOLD,strokeWidth:5})}],
["خط منقط",function(){return new fabric.Line([-300,0,300,0],Object.assign({stroke:GOLD,strokeWidth:5,strokeDashArray:[4,16]},C0))}]];
function chip(t,f,box){var b=document.createElement("button");b.type="button";b.className="chip";b.textContent=t;b.onclick=f;$(box).appendChild(b);return b}
SH.forEach(function(x){chip(x[0],function(){put(x[1]())},"shapes")});
["◆","❖","✦","★","❀","✿","❤","﷽","❝","❞","✧","☽"].forEach(function(g){chip(g,function(){put(T(g,{fontSize:g==="﷽"?200:130,fontFamily:"Amiri"}))},"glyphs").setAttribute("aria-label","رمز "+g)});
var tgt="fill";
[["تعبئة","fill"],["إطار","stroke"],["خلفية","bg"]].forEach(function(t,i){var b=chip(t[0],function(){tgt=t[1];[].forEach.call($("tg").children,function(x){x.setAttribute("aria-pressed",x===b)})},"tg");b.setAttribute("aria-pressed",i==0)});
["#D9B26B","#F0D9A8","#B98A3E","#FFFFFF","#FBF6F2","#2C2F36","#000000","#131B2E","#0B101D","#8B1A2B","#C9748A","#E9B7B0","#C46A2E","#2E6F5E","#0F3D3E","#3B5BA5","#7A4B94"].forEach(function(c){var b=document.createElement("button");b.type="button";b.className="cs";b.style.background=c;b.setAttribute("aria-label","لون "+c);b.onclick=function(){if(tgt==="bg")bgc(c);else set(tgt,c);snap()};$("sws").appendChild(b)});
$("img").onchange=function(){var f=this.files[0];if(!f)return;var r=new FileReader();r.onload=function(){fabric.Image.fromURL(r.result,function(im){im.scaleToWidth(Math.min(700,im.width));im.set({left:W/2,top:H/2,originX:"center",originY:"center"});put(im)})};r.readAsDataURL(f);this.value=""};
$("bg").oninput=function(){bgc(this.value)};$("bg").onchange=snap;
[["#1d2a47","#0B101D"],["#FBF6F2","#EAD9A8"],["#F0D9A8","#B98A3E"],["#8B1A2B","#2a0a12"],["#0F3D3E","#0B101D"],["#F7E8E4","#E9B7B0"]].forEach(function(g){var b=document.createElement("button");b.type="button";b.className="sw";b.style.background="linear-gradient("+g[0]+","+g[1]+")";b.setAttribute("aria-label","خلفية متدرجة");
b.onclick=function(){cv.setBackgroundColor(new fabric.Gradient({type:"linear",coords:{x1:0,y1:0,x2:0,y2:H},colorStops:[{offset:0,color:g[0]},{offset:1,color:g[1]}]}),function(){cv.requestRenderAll();snap()})};$("grads").appendChild(b)});
function A(){return cv.getActiveObject()}
function set(k,v){var o=A();if(!o)return;(o.type==="activeSelection"?o.getObjects():[o]).forEach(function(x){x.set(k,v)});cv.requestRenderAll()}
$("fc").oninput=function(){set("fill",this.value)};$("sc").oninput=function(){set("stroke",this.value)};
$("fs").oninput=function(){set("fontSize",+this.value)};$("op").oninput=function(){set("opacity",+this.value)};
["fc","sc","fs","op"].forEach(function(i){$(i).onchange=snap});
$("ff").onchange=function(){var f=this.value;document.fonts.load('700 40px "'+f+'"',"أحمد").then(function(){set("fontFamily",f);snap()})};
function del(){var o=A();if(!o)return;if(o.type==="activeSelection"){o.getObjects().slice().forEach(function(x){cv.remove(x)});cv.discardActiveObject()}else cv.remove(o);cv.requestRenderAll();snap()}
$("bar").onclick=function(e){var b=e.target.closest("[data-b]");if(!b)return;var o=A(),k=b.dataset.b;
if(k==="un")return go(hi-1);if(k==="re")return go(hi+1);if(!o)return;
if(k==="b")set("fontWeight",o.fontWeight=="700"?"400":"700");
else if(k==="i")set("fontStyle",o.fontStyle=="italic"?"normal":"italic");
else if(k==="al")set("textAlign",b.dataset.v);
else if(k==="up")cv.bringToFront(o);else if(k==="dn")cv.sendToBack(o);
else if(k==="dup"){o.clone(function(c){c.set({left:o.left+40,top:o.top+40});cv.add(c);cv.setActiveObject(c);snap()});return}
else if(k==="del")return del();
cv.requestRenderAll();snap()};
addEventListener("keydown",function(e){if(e.key==="Delete"&&A()&&!A().isEditing&&!/INPUT|SELECT|TEXTAREA/.test(document.activeElement.tagName))del()});
function sync(){var o=A();if(!o)return;var h=/^#[0-9a-f]{6}$/i;if(h.test(o.fill))$("fc").value=o.fill;if(h.test(o.stroke||""))$("sc").value=o.stroke;if(o.fontFamily)$("ff").value=o.fontFamily;if(o.fontSize)$("fs").value=Math.round(o.fontSize);$("op").value=o.opacity==null?1:o.opacity}
cv.on("selection:created",sync);cv.on("selection:updated",sync);cv.on("object:modified",snap);cv.on("text:editing:exited",snap);
function raw(u){var b=atob(u.split(",")[1]),a=new Uint8Array(b.length);for(var i=0;i<b.length;i++)a[i]=b.charCodeAt(i);return a}
async function exp(kind){cv.discardActiveObject();cv.requestRenderAll();
var url=cv.toDataURL({format:"png",multiplier:2}),name="almasa-card."+kind,blob;
if(kind==="pdf"){var d=new window.jspdf.jsPDF({unit:"px",format:[W,H],orientation:"portrait"});d.addImage(url,"PNG",0,0,W,H);blob=d.output("blob")}
else blob=new Blob([raw(url)],{type:"image/png"});
var o=$("out");o.hidden=false;o.querySelector("img").src=url;var a=o.querySelector("a");a.href=URL.createObjectURL(blob);a.download=name}
$("xp").onclick=function(){exp("png")};$("xf").onclick=function(){exp("pdf")};$("oc").onclick=function(){$("out").hidden=true};
function start(){fit();mk(TP[0][1])}
if(document.fonts&&document.fonts.load)Promise.all(FONTS.map(function(f){return document.fonts.load('700 40px "'+f+'"',"أحمد")})).catch(function(){}).then(start);else start();
}
var stEl=$("studio");if("IntersectionObserver" in window){new IntersectionObserver(function(es,o){if(es[0].isIntersecting){o.disconnect();boot()}},{rootMargin:"900px"}).observe(stEl)}else boot();
document.querySelectorAll('a[href="#studio"]').forEach(function(a){a.addEventListener("click",boot)});
})();

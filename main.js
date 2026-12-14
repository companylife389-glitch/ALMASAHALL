(function(){
var calm=matchMedia("(prefers-reduced-motion: reduce)").matches;
var WA="201000108520";
/* ألماسة ثلاثية الأبعاد */
var stage=document.getElementById("stage"),dia=null;
try{
var R=new THREE.WebGLRenderer({antialias:true,alpha:true});R.setPixelRatio(Math.min(devicePixelRatio,2));stage.appendChild(R.domElement);
var S=new THREE.Scene(),C=new THREE.PerspectiveCamera(40,1,.1,50);C.position.set(0,.2,6.2);
var pts=[[.001,-1.3],[1.15,0],[1.15,.09],[.66,.62],[.001,.62]].map(function(p){return new THREE.Vector2(p[0],p[1])});
var geo=new THREE.LatheGeometry(pts,8);
dia=new THREE.Group();
dia.add(new THREE.Mesh(geo,new THREE.MeshPhysicalMaterial({color:0xE8C97A,metalness:.55,roughness:.1,clearcoat:1,flatShading:true})));
dia.add(new THREE.LineSegments(new THREE.EdgesGeometry(geo),new THREE.LineBasicMaterial({color:0xFFF1C1})));
dia.rotation.x=.25;S.add(dia);
S.add(new THREE.AmbientLight(0x4a5a85,.9));
var L1=new THREE.PointLight(0xD4AF37,2.4,30);L1.position.set(4,3,5);S.add(L1);
var L2=new THREE.PointLight(0xffffff,1.6,30);L2.position.set(-4,-1,4);S.add(L2);
var L3=new THREE.PointLight(0x6f8cff,1.2,30);L3.position.set(0,-4,-2);S.add(L3);
var mx=0,my=0;
addEventListener("pointermove",function(e){mx=e.clientX/innerWidth-.5;my=e.clientY/innerHeight-.5});
function fit(){var w=stage.clientWidth,h=stage.clientHeight;R.setSize(w,h);C.aspect=w/h;C.updateProjectionMatrix();dia.scale.setScalar(w<700?1.15:1.5)}
addEventListener("resize",fit);fit();
var spin=0;
(function loop(){requestAnimationFrame(loop);if(!calm)spin+=.006;
dia.rotation.y=spin+mx*1.2+(dia.userData.s||0);dia.rotation.x=.25+my*.5;
L1.position.x=4+mx*6;R.render(S,C)})();
}catch(e){stage.style.display="none"}
/* حركة التمرير */
if(!calm){
try{gsap.registerPlugin(ScrollTrigger);
if(dia){dia.userData={s:0};
gsap.to(dia.userData,{s:Math.PI*2,ease:"none",scrollTrigger:{trigger:".hero",start:"top top",end:"bottom top",scrub:true}});
gsap.to(stage,{opacity:.15,scale:.8,ease:"none",scrollTrigger:{trigger:".hero",start:"top top",end:"bottom top",scrub:true}})}
gsap.from(".hero-copy>*",{y:40,opacity:0,duration:1.1,stagger:.18,ease:"power3.out"});
}catch(e){}}
/* الحجز عبر واتساب */
function enc(v){return encodeURIComponent(v)}
/* المعرض */
var items=[["القاعة", "القاعة الرئيسية", "assets/gallery-1.jpg"], ["المدخل", "المدخل الرئيسي", "assets/gallery-2.jpg"], ["الإضاءة", "سقف الإضاءة الذهبية", "assets/gallery-3.jpg"], ["الإضاءة", "ثريات الكريستال", "assets/gallery-4.jpg"], ["المدخل", "لافتة الماسة والورد", "assets/gallery-5.jpg"], ["الحفلات", "ليلة حفل", "assets/gallery-6.jpg"], ["الحفلات", "زفة وحضور", "assets/gallery-7.jpg"], ["القاعة", "جدار الشاشة", "assets/gallery-8.jpg"]];
var cats=["الكل","القاعة","المدخل","الإضاءة","الحفلات"];
var chips=document.getElementById("chips"),grid=document.getElementById("grid");
items.forEach(function(it){var d=document.createElement("div");d.className="tile";d.dataset.c=it[0];d.style.backgroundImage="url("+it[2]+")";var sp=document.createElement("span");sp.textContent=it[1];d.appendChild(sp);grid.appendChild(d)});
cats.forEach(function(c,i){var b=document.createElement("button");b.className="chip";b.type="button";b.textContent=c;b.setAttribute("aria-pressed",i==0);
b.onclick=function(){[].forEach.call(chips.children,function(x){x.setAttribute("aria-pressed",x===b)});
[].forEach.call(grid.children,function(t){t.hidden=!(i==0||t.dataset.c==c)})};chips.appendChild(b)});
})();

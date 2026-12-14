/* قاعة الماسة: بيانات المعرض الافتراضية وعارض الصور */
window.GAL=[
["الكوشة","كوشة الماسة بالورد والفوانيس","assets/gallery-1.jpg"],
["القاعة","ممشى العروسين بالسجاد الأحمر","assets/gallery-2.jpg"],
["التنسيق","تنسيق الطاولات بالورد والكريستال","assets/gallery-3.jpg"],
["التجهيزات","غرفة العروسين","assets/gallery-4.jpg"],
["الحفلات","ليلة حفل","assets/gallery-5.jpg"],
["الإضاءة","إضاءة الحفلات","assets/gallery-6.jpg"]];
(function(){
var lb=document.createElement("div");lb.id="lb";lb.hidden=true;
lb.innerHTML='<button type="button" aria-label="إغلاق">×</button><img alt=""><p></p>';document.body.appendChild(lb);
function close(){lb.hidden=true}
lb.onclick=close;addEventListener("keydown",function(e){if(e.key==="Escape")close()});
document.addEventListener("click",function(e){var t=e.target.closest&&e.target.closest("#grid .tile");if(!t)return;
var im=t.querySelector("img");if(!im)return;lb.querySelector("img").src=im.src;lb.querySelector("p").textContent=t.textContent;lb.hidden=false});
})();

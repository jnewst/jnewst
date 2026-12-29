/* หน้าภาพนิ่ง: Exhibition Grid + Lightbox — อ่าน albums จาก site.js (โหลดหลัง site.js)
   ต่ออัลบั้ม: t = ชื่อ, c = หมวด, y = ปี (ไม่ใส่ก็ได้) */
(function(){
 var G=document.getElementById("ex-grid");if(!G||typeof albums==="undefined")return;
 var $=function(id){return document.getElementById(id)};
 var data=albums.filter(function(a){return a.imgs&&a.imgs.length});
 function el(tag,cls,text){var e=document.createElement(tag);if(cls)e.className=cls;if(text)e.textContent=text;return e}
 function src(p){return typeof p==="string"?p:p.src}
 function cover(a){if(!a.cover)return src(a.imgs[0]);return a.cover.indexOf("/")<0&&a.dir!==undefined?"images/"+(a.dir?encodeURIComponent(a.dir)+"/":"")+encodeURIComponent(a.cover):a.cover}

 var cards=data.map(function(a,i){
  var b=el("button","ex-card"),f=el("span","ex-frame"),im=el("img");b.type="button";
  im.alt="";if(i>2)im.loading="lazy";im.src=cover(a);f.appendChild(im);b.appendChild(f);
  b.appendChild(el("b","",a.t));
  b.appendChild(el("small","",[a.imgs.length+" ภาพ",a.c,a.y].filter(Boolean).join(" · ")));
  b.onclick=function(){open(a)};G.appendChild(b);return b});

 var F=$("ex-filters"),cats=["ทั้งหมด"];
 data.forEach(function(a){if(a.c&&cats.indexOf(a.c)<0)cats.push(a.c)});
 cats.forEach(function(c,i){
  var b=el("button","",c);b.type="button";b.setAttribute("aria-pressed",i===0);
  b.onclick=function(){
   [].forEach.call(F.children,function(x){x.setAttribute("aria-pressed",x===b)});
   cards.forEach(function(card,k){card.hidden=i>0&&data[k].c!==c})};
  F.appendChild(b)});

 var L=$("lb"),I=$("lb-img"),S=$("lb-strip"),cur,n=0;
 function show(i){
  var len=cur.imgs.length;n=(i+len)%len;
  I.src=src(cur.imgs[n]);I.alt=cur.t+" ภาพที่ "+(n+1);$("lb-count").textContent=(n+1)+" / "+len;
  [].forEach.call(S.children,function(t,k){t.setAttribute("aria-current",k===n)});
  var t=S.children[n];S.scrollLeft=t.offsetLeft-(S.clientWidth-t.offsetWidth)/2;
  new Image().src=src(cur.imgs[(n+1)%len])}
 function open(a){
  cur=a;$("lb-title").textContent=a.t;S.innerHTML="";
  a.imgs.forEach(function(p,k){
   var b=el("button"),im=el("img");b.type="button";b.setAttribute("aria-label","ภาพที่ "+(k+1));
   im.loading="lazy";im.decoding="async";im.alt="";im.src=src(p);b.appendChild(im);b.onclick=function(){show(k)};S.appendChild(b)});
  L.showModal();document.documentElement.style.overflow="hidden";show(0)}
 L.addEventListener("close",function(){document.documentElement.style.overflow=""});
 $("lb-x").onclick=function(){L.close()};
 $("lb-prev").onclick=function(){show(n-1)};$("lb-next").onclick=function(){show(n+1)};
 L.addEventListener("keydown",function(e){if(e.key==="ArrowLeft"){e.preventDefault();show(n-1)}if(e.key==="ArrowRight"){e.preventDefault();show(n+1)}});
 var st=$("lb-stage"),x=null,y=0;
 st.addEventListener("touchstart",function(e){if(e.touches.length>1){x=null;return}x=e.touches[0].clientX;y=e.touches[0].clientY},{passive:true});
 st.addEventListener("touchend",function(e){if(x===null)return;var dx=e.changedTouches[0].clientX-x,dy=e.changedTouches[0].clientY-y;x=null;
  if(Math.abs(dx)>40&&Math.abs(dx)>Math.abs(dy))show(n+(dx<0?1:-1))},{passive:true});
})();

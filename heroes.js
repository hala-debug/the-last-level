// heroes.js — يرسم سبرايتات Hala و Siham (4 اتجاهات × 4 إطارات) بدل الشخصيات القديمة
(()=>{
const IM={};['hala','siham'].forEach(k=>{const i=new Image();i.src=CHARS[k].sprite;IM[k]=i});
let D=0; // 0 أسفل، 1 أعلى، 2 يسار، 3 يمين
window.drawHeroSprite=(x,y,p,t,mv)=>{
 const im=IM[p===PAL[0]?'hala':'siham'];if(!im.complete||!im.naturalWidth)return false;
 const dx=(keys.arrowright||keys.d?1:0)-(keys.arrowleft||keys.a?1:0),dy=(keys.arrowdown||keys.s?1:0)-(keys.arrowup||keys.w?1:0);
 if(dx&&!dy)D=dx>0?3:2;else if(dy&&!dx)D=dy>0?0:1;
 const f=mv?((t*1.5)|0)%4:0,up=mv?Math.abs(Math.sin(t*3))*2:Math.sin(t*.8)*.7;
 g.fillStyle='rgba(0,0,0,.3)';g.beginPath();g.ellipse(x+16,y+31,11,3.5,0,0,Math.PI*2);g.fill();
 g.imageSmoothingEnabled=false;g.drawImage(im,f*64,D*64,64,64,x-8,y-14.5-up,48,48);return true};
})();
// ---- ضمان توقف الحركة فور رفع اليد عن المفاتيح (يعمل أيضاً مع لوحة المفاتيح العربية) ----
(()=>{
const M={ArrowUp:'arrowup',ArrowDown:'arrowdown',ArrowLeft:'arrowleft',ArrowRight:'arrowright',KeyW:'w',KeyA:'a',KeyS:'s',KeyD:'d'};
const stop=()=>{for(const k in keys)keys[k]=0};
addEventListener('keydown',e=>{if(M[e.code])keys[M[e.code]]=1},true);
addEventListener('keyup',e=>{if(M[e.code])keys[M[e.code]]=0},true);
addEventListener('blur',stop);document.addEventListener('visibilitychange',stop);
})();
// عدّاد الإطارات: اضغطي F3 لإظهاره/إخفائه
(()=>{let n=0,last=performance.now();const s=document.createElement('span');s.id='fps';s.hidden=true;$('hud').append(s);
(function tick(){n++;const t=performance.now();if(t-last>=1000){s.textContent=n+' FPS';n=0;last=t}requestAnimationFrame(tick)})();
addEventListener('keydown',e=>{if(e.key=='F3'){e.preventDefault();s.hidden=!s.hidden}})})();

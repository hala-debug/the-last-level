// touch.js — أزرار اللمس للهاتف: عصا حركة + زر تفاعل. لا تظهر على الكمبيوتر.
(()=>{
if(!matchMedia('(pointer:coarse)').matches)return;
document.body.classList.add('touch');
const t=document.createElement('div');t.id='touch';
t.innerHTML='<div id="pad"><i id="knob"></i></div><button id="act" type="button">تفاعل</button>';
$('box').after(t);
const rot=document.createElement('div');rot.id='rot';rot.innerHTML='<p>🔄<br>دوّري هاتفك بشكل أفقي للعب</p>';document.body.append(rot);
const pad=$('pad'),knob=$('knob');
const set=(l,r,u,d)=>{keys.arrowleft=l;keys.arrowright=r;keys.arrowup=u;keys.arrowdown=d};
function move(e){const b=pad.getBoundingClientRect(),dx=e.clientX-(b.left+b.width/2),dy=e.clientY-(b.top+b.height/2),len=Math.hypot(dx,dy),R=b.width/2,k=Math.min(1,R*.45/(len||1));
 knob.style.transform='translate('+dx*k+'px,'+dy*k+'px)';
 if(len<R*.2)return set(0,0,0,0);
 set(dx<-len*.38?1:0,dx>len*.38?1:0,dy<-len*.38?1:0,dy>len*.38?1:0)}
pad.addEventListener('pointerdown',e=>{pad.setPointerCapture(e.pointerId);move(e)});
pad.addEventListener('pointermove',e=>{if(pad.hasPointerCapture(e.pointerId))move(e)});
const end=()=>{set(0,0,0,0);knob.style.transform=''};
pad.addEventListener('pointerup',end);pad.addEventListener('pointercancel',end);
$('act').addEventListener('pointerdown',e=>{e.preventDefault();if(!next())act()});
const _s=show;show=function(){_s();if(hn.textContent)hn.textContent='المسي للمتابعة ▶'};
})();

// screens.js — شاشة البداية (مشهد بكسل + قائمة) وشاشة النهاية YOU WIN!
(()=>{
const mk=s=>()=>(s=s*16807%2147483647)/2147483647;
function scene(cv,day){
 const c=cv.getContext('2d'),W=cv.width,H=cv.height,r=mk(day?5:9);
 const R=(x,y,w,h,f)=>{c.fillStyle=f;c.fillRect(Math.round(x),Math.round(y),Math.round(w),Math.round(h))};
 const gh=Math.round(H*.7);
 const bands=day?['#3f9fe6','#52b0ec','#6cc0f1','#8ad0f5','#a9defa','#cdecfd']:['#150f3a','#1d1650','#2b2368','#43359a','#6a4fc4','#9b7fe0','#d5a8e8','#f6c7de'];
 const bh=gh/bands.length;bands.forEach((f,i)=>R(0,i*bh,W,bh+1,f));
 if(!day)for(let i=0;i<80;i++)R(r()*W,r()*H*.55,1,1,r()<.3?'#fff':'#cdbfff');
 [[40,26],[250,18],[150,36],[292,58],[96,56]].forEach(([x,y])=>{const f=day?'#fff':'#ffe9a3';R(x,y-2,1,5,f);R(x-2,y,5,1,f)});
 const cloud=(x,y,s)=>{[[0,4,24,6],[4,1,10,6],[11,0,10,7],[16,3,10,6]].forEach(a=>R(x+a[0]*s,y+a[1]*s,a[2]*s,a[3]*s,day?'#fff':'#e6dbfb'));R(x,y+9*s,26*s,s,day?'#c6e4f8':'#a592e4')};
 cloud(18,30,1);cloud(210,16,1.3);cloud(120,60,.8);cloud(262,64,.9);
 const crystal=(x,y,col)=>{for(let i=-7;i<=7;i++){const w=7-Math.abs(i);R(x-w*.6,y+i,w*1.2+1,1,col)}R(x-1,y-4,1,4,'#fff9');R(x-2,y-1,1,2,'#fff6')};
 [[60,40,'#4fc3f7'],[100,24,'#f472b6'],[222,44,'#a3e635'],[262,30,'#fb923c'],[190,22,'#c084fc']].forEach(([x,y,col])=>{if(!day)R(x-10,y-10,21,21,col+'22');crystal(x,y,col)});
 const hill=(base,amp,fr,ph,col)=>{for(let x=0;x<W;x++){const y=Math.round(base+Math.sin(x*fr+ph)*amp);R(x,y,1,gh-y+4,col)}};
 hill(gh-22,9,.035,1,day?'#79c79a':'#33307a');hill(gh-10,6,.05,3,day?'#4fb25c':'#244e66');
 R(0,gh,W,H-gh,day?'#3f9b4e':'#21603f');
 for(let i=0;i<260;i++){const x=r()*W,y=gh+r()*(H-gh);R(x,y,1,2,day?(r()<.5?'#2f7f3e':'#62c05c'):(r()<.5?'#184d34':'#2d7c52'))}
 for(let i=0;i<34;i++){const x=r()*W,y=gh+4+r()*(H-gh-6);R(x,y,2,2,['#fff','#ff9ecb','#ffd23f','#b9a2ff'][r()*4|0])}
 const tree=(x,y)=>{R(x-1,y-7,3,7,'#5a3a1e');const L=day?['#2d8a3c','#48ad4b','#7cd160']:['#15402f','#1f6a48','#2f8f63'];
  [[9,0,0],[7,-1,-2],[4,-3,-4]].forEach(([rad,dx,dy],k)=>{for(let j=-rad;j<=rad;j++){const w=Math.round(Math.sqrt(rad*rad-j*j));R(x+dx-w,y-15+dy+j,2*w+1,1,L[k])}})};
 [[8,gh+8],[32,gh+22],[300,gh+10],[276,gh+24],[56,gh+4],[250,gh+2]].sort((a,b)=>a[1]-b[1]).forEach(t=>tree(t[0],t[1]));
 if(day){const x=W/2,y=gh+22;c.save();c.globalAlpha=.22;c.fillStyle='#fff2a8';[[-22,-70],[-8,-80],[8,-80],[22,-70]].forEach(([a,b])=>{c.beginPath();c.moveTo(x,y-20);c.lineTo(x+a-6,y+b);c.lineTo(x+a+6,y+b);c.fill()});c.restore();
  R(x-15,y-30,30,9,'#8a4a15');R(x-15,y-31,30,2,'#d98a2b');R(x-15,y-14,30,14,'#b5651d');R(x-15,y-14,30,3,'#d98a2b');
  R(x-13,y-18,26,5,'#ffd23f');R(x-9,y-20,5,3,'#fff1a0');R(x+2,y-21,6,3,'#ffe27a');R(x-3,y-22,3,3,'#fff');
  R(x-14,y-14,3,14,'#7a3d12');R(x+11,y-14,3,14,'#7a3d12');R(x-3,y-9,6,6,'#ffd23f');R(x-1,y-7,2,3,'#7a3d12');R(x-16,y,32,2,'#00000033')}
}
// ---- شاشة البداية ----
scene($('tbg'),0);
const items=[...document.querySelectorAll('#menu button')];
items.forEach(b=>b.addEventListener('mouseenter',()=>b.focus()));
$('fs').onclick=()=>document.documentElement.requestFullscreen?.();
$('go').focus();
addEventListener('keydown',e=>{const t=$('title');if(started||t.style.display=='none')return;
 const i=items.indexOf(document.activeElement);
 if(e.key=='ArrowDown'||e.key=='ArrowUp'){e.preventDefault();items[(i+(e.key=='ArrowDown'?1:items.length-1)+items.length)%items.length].focus()}});
// ---- شاشة النهاية ----
finale=function(){
 const w=document.createElement('div');w.id='win';
 w.innerHTML='<canvas id="wbg" width="320" height="180"></canvas><div class="wh"><span class="hearts">♥♥♥</span><span class="score">CRYSTALS <b>5/5</b><small>'+$('tm').textContent+'</small></span></div>'
 +'<h1>YOU WIN!</h1><h2>شكراً لكم! 🎮</h2><p>الأسئلة والنقاش</p><i class="sp h"></i><i class="sp s"></i><button id="again" type="button">العب مرة أخرى ↺</button>';
 $('wrap').append(w);scene($('wbg'),1);$('again').onclick=()=>location.reload();$('again').focus();jingle()};
})();

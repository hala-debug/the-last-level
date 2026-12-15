// art.js — أضيفيه في index.html بعد game.js:  <script src="art.js"></script>
// يعيد رسم العالم والشخصيات والمؤثرات بتفاصيل Pixel Art (بدون صور خارجية). لا يغيّر منطق اللعبة.
(()=>{
const PI2=Math.PI*2;let sd=11;
const rnd=()=>(sd=sd*16807%2147483647)/2147483647,ri=(a,b)=>a+(rnd()*(b-a+1)|0),pick=a=>a[rnd()*a.length|0];
const rr=(c,x,y,w,h,f)=>{c.fillStyle=f;c.fillRect(x,y,w,h)};
const ci=(c,x,y,r,f)=>{c.fillStyle=f;c.beginPath();c.arc(x,y,r,0,PI2);c.fill()};
const el=(c,x,y,rx,ry,f)=>{c.fillStyle=f;c.beginPath();c.ellipse(x,y,rx,ry,0,0,PI2);c.fill()};
const sh=(c,x,y,rx,ry,a=.28)=>el(c,x,y,rx,ry,'rgba(0,0,0,'+a+')');
const rd=(c,x,y,w,h,r,f,s)=>{c.beginPath();c.moveTo(x+r,y);c.arcTo(x+w,y,x+w,y+h,r);c.arcTo(x+w,y+h,x,y+h,r);c.arcTo(x,y+h,x,y,r);c.arcTo(x,y,x+w,y,r);c.closePath();if(f){c.fillStyle=f;c.fill()}if(s){c.strokeStyle=s;c.lineWidth=1.5;c.stroke()}};
const poly=(c,p,f,s)=>{c.beginPath();p.forEach((q,i)=>i?c.lineTo(q[0],q[1]):c.moveTo(q[0],q[1]));c.closePath();if(f){c.fillStyle=f;c.fill()}if(s){c.strokeStyle=s;c.lineWidth=1.5;c.stroke()}};
const EF='"Segoe UI Emoji","Apple Color Emoji","Noto Color Emoji",sans-serif';

// ---------- التخطيط ----------
const BL=Z.map(z=>z.y<8?{x:(z.x-1)*T,y:.9*T,w:3*T,h:2.8*T}:{x:(z.x+(z.x<15?2:-4))*T,y:9.6*T,w:3*T,h:2.9*T});
const PD={x:4.5*T,y:12*T,rx:2.4*T,ry:1.3*T},FD={x:25*T,y:9.5*T,w:3.5*T,h:4*T};
const ST=[
{roof:'#3b73b9',roofL:'#5c94d8',roofD:'#244a7c',wall:'#f3e8cc',trim:'#7a4a22',sign:'📚'},
{roof:'#c43d7e',roofL:'#e1609d',roofD:'#85244f',wall:'#f7e6ef',trim:'#7a4a22',sign:'🎨'},
{roof:'#b8452c',roofL:'#d96845',roofD:'#7d2a19',wall:'#f3e8cc',trim:'#7a4a22',sign:'🤝'},
{roof:'#6a7380',roofL:'#8c96a3',roofD:'#444b55',wall:'#d5dbe2',trim:'#5a636e',sign:'⚙️',chim:1}];
let SM={x:0,y:0};
const free=(x,y)=>{if(P.has(x+','+y))return 0;const X=x*T,Y=y*T;
 if(BL.some(b=>X>b.x-T&&X<b.x+b.w+T&&Y>b.y-T&&Y<b.y+b.h+T))return 0;
 if(X>PD.x-PD.rx-T&&X<PD.x+PD.rx+T&&Y>PD.y-PD.ry-T&&Y<PD.y+PD.ry+T)return 0;
 if(X>FD.x-T&&X<FD.x+FD.w+T&&Y>FD.y-T&&Y<FD.y+FD.h+T)return 0;
 if(Z.some(z=>Math.abs(x-z.x)<=2&&y>=z.y-1&&y<=z.y+2))return 0;
 return !(x>=13&&x<=17&&y<=3)};

// ---------- عناصر الديكور ----------
const TP=[['#16452a','#2c8a3c','#47aa4b','#78d160'],['#3a5a16','#76a62a','#99c43a','#c6e062'],['#14493a','#25846a','#3ba584','#74d6ac']];
function tree(c,x,y,s,k){const p=TP[k];sh(c,x,y,17*s,6*s);rr(c,x-3*s,y-15*s,6*s,15*s,'#4e3219');rr(c,x-3*s,y-15*s,2*s,15*s,'#7a5230');
 const B=[[0,-33,15],[-12,-25,11],[12,-25,11],[-7,-42,10],[8,-40,10],[0,-22,12]];
 B.forEach(b=>ci(c,x+b[0]*s,y+b[1]*s,(b[2]+2.5)*s,p[0]));
 B.forEach(b=>ci(c,x+b[0]*s,y+b[1]*s,b[2]*s,p[1]));
 B.forEach(b=>ci(c,x+(b[0]-3)*s,y+(b[1]-4)*s,b[2]*.62*s,p[2]));
 B.forEach(b=>ci(c,x+(b[0]-5)*s,y+(b[1]-7)*s,b[2]*.28*s,p[3]));
 for(let i=0;i<7;i++)rr(c,x+ri(-14,14)*s,y+ri(-40,-18)*s,2,2,p[0])}
function bush(c,x,y,s=1){sh(c,x,y,15*s,5*s);const B=[[-8,-6,8],[8,-6,8],[0,-11,9]];
 B.forEach(b=>ci(c,x+b[0]*s,y+b[1]*s,(b[2]+2)*s,'#17492a'));B.forEach(b=>ci(c,x+b[0]*s,y+b[1]*s,b[2]*s,'#2f8f3f'));
 B.forEach(b=>ci(c,x+(b[0]-2)*s,y+(b[1]-3)*s,b[2]*.55*s,'#52b04f'));
 for(let i=0;i<4;i++)ci(c,x+ri(-10,10)*s,y+ri(-14,-3)*s,1.8,pick(['#ff5d73','#ffd23f','#fff']))}
function flowers(c,x,y,n){for(let i=0;i<n;i++){const a=x+ri(-14,14),b=y+ri(-5,5);rr(c,a,b,1,5,'#2f7a22');ci(c,a,b,2.4,pick(['#ff6b8b','#ffd23f','#ffffff','#b9a2ff','#ff9ecb']));ci(c,a,b,.9,'#ffe45e')}}
function fenceH(c,x,y,n){rr(c,x,y+4,n*16,3,'#8a5a2b');rr(c,x,y+11,n*16,3,'#8a5a2b');for(let i=0;i<=n;i++){rr(c,x+i*16-2,y,4,18,'#6b4423');rr(c,x+i*16-2,y,2,18,'#a06c37')}}
function fenceV(c,x,y,n){rr(c,x-1,y,3,n*16,'#8a5a2b');for(let i=0;i<=n;i++){rr(c,x-3,y+i*16,6,6,'#6b4423');rr(c,x-3,y+i*16,3,6,'#a06c37')}}
function pond(c,x,y,rx,ry){el(c,x,y+3,rx+10,ry+10,'#4b9231');el(c,x,y,rx+6,ry+6,'#a98d57');el(c,x,y,rx+3,ry+3,'#c9b27a');
 el(c,x,y,rx,ry,'#2f86c9');el(c,x-4,y-3,rx*.86,ry*.8,'#58b0e6');el(c,x-12,y-7,rx*.5,ry*.42,'#8fd3f5');
 [[-34,6],[26,-8],[52,12],[-64,-6]].forEach(l=>{ci(c,x+l[0],y+l[1],8,'#2f8f45');ci(c,x+l[0]-1,y+l[1]-1,6,'#4fb85a');if(l[0]>0)ci(c,x+l[0],y+l[1]-1,2.6,'#ff7eb3')});
 for(let i=0;i<16;i++){const a=i/16*PI2,ex=x+Math.cos(a)*(rx+8),ey=y+Math.sin(a)*(ry+8);el(c,ex,ey,7,4.5,'#868b94');el(c,ex-1,ey-1.5,4.5,2.5,'#aab0ba')}
 for(let i=0;i<3;i++){const a=x+rx*.7+i*7,b=y+ry*.4;rr(c,a,b-18,2,18,'#3f7a2a');rr(c,a-1,b-24,4,8,'#6b4423')}}
function field(c,x,y,w,h){rr(c,x,y,w,h,'#7a5230');rr(c,x,y,w,4,'#8f6339');
 for(let ry=y+14;ry<y+h-8;ry+=22){rr(c,x+4,ry,w-8,6,'#5a3a1e');for(let cx=x+12;cx<x+w-8;cx+=17){const k=ri(0,2);
  if(k==1){ci(c,cx,ry-1,6,'#c9661a');ci(c,cx-1,ry-2,5,'#f08a24');rr(c,cx-1,ry-9,2,4,'#3d9a3a')}
  else if(k==2){rr(c,cx-1,ry-14,3,16,'#3d9a3a');ci(c,cx,ry-14,3,'#ffd84a');poly(c,[[cx,ry-6],[cx-9,ry-12],[cx-6,ry-4]],'#4fb85a')}
  else{ci(c,cx-3,ry-3,4,'#3d9a3a');ci(c,cx+3,ry-4,4,'#52b04f');ci(c,cx,ry-7,3.5,'#78d160')}}}
 const n=Math.ceil((w+12)/16);fenceH(c,x-6,y-14,n);fenceH(c,x-6,y+h-2,n);fenceV(c,x-6,y-8,Math.ceil((h+8)/16));fenceV(c,x+w+6,y-8,Math.ceil((h+8)/16))}

// ---------- المباني ----------
function house(c,x,y,w,h,o){const rh=h*.52,wy=y+rh-3,wh=h-rh+3,ey=y+h;
 sh(c,x+w/2,ey+2,w/2+6,8,.32);
 if(o.chim){const cx=x+w*.7;rr(c,cx,y-10,12,26,'#7b7f86');rr(c,cx,y-10,4,26,'#9aa0a8');rr(c,cx-2,y-13,16,5,'#4a4d52');SM={x:cx+6,y:y-14}}
 rr(c,x+6,wy,w-12,wh,o.wall);rr(c,x+6,ey-8,w-12,8,'#8d8470');
 for(let i=0;i<6;i++)rr(c,x+8+i*14,ey-8,1,8,'#6f6753');
 rr(c,x+6,wy,4,wh,o.trim);rr(c,x+w-10,wy,4,wh,o.trim);
 c.strokeStyle='#3d2a18';c.lineWidth=2;c.strokeRect(x+6,wy,w-12,wh);
 const win=a=>{rr(c,a-2,wy+8,24,24,'#3d2a18');rr(c,a,wy+10,20,20,'#8fd3f0');rr(c,a,wy+10,20,7,'#d6f3ff');rr(c,a+9,wy+10,2,20,'#3d2a18');rr(c,a,wy+19,20,2,'#3d2a18');rr(c,a-3,wy+30,26,6,'#7a4a22');for(let i=0;i<5;i++)ci(c,a+i*5,wy+30,2.2,pick(['#ff6b8b','#ffd23f','#ff9ecb','#fff']))};
 win(x+15);win(x+w-35);
 const dx=x+w/2-9,dy=ey-32;rr(c,dx-2,dy-2,22,34,'#3d2a18');rr(c,dx,dy,18,32,'#8a5a2b');rr(c,dx,dy,18,5,'#a6713a');
 for(let i=1;i<4;i++)rr(c,dx+i*4.5,dy,1,32,'#6b4423');rr(c,dx+3,dy+8,12,10,'#6b4423');ci(c,dx+14,dy+20,1.8,'#ffd23f');rr(c,dx-4,ey-2,26,4,'#b9ad92');
 const rp=()=>{c.beginPath();c.moveTo(x-4,y+rh);c.lineTo(x+14,y);c.lineTo(x+w-14,y);c.lineTo(x+w+4,y+rh);c.closePath()};
 rp();c.fillStyle=o.roof;c.fill();c.save();rp();c.clip();
 for(let r=0,ry=y;ry<y+rh;ry+=8,r++)for(let tx=x-12+(r%2)*6;tx<x+w+8;tx+=12)rd(c,tx,ry,12,10,4,r%3?o.roof:o.roofL,o.roofD);
 rr(c,x,y,w,4,o.roofL);c.restore();
 rp();c.strokeStyle='#2e1510';c.lineWidth=2.5;c.stroke();rr(c,x-4,y+rh-3,w+8,4,o.roofD);rr(c,x+6,y+rh+1,w-12,5,'rgba(0,0,0,.25)');
 rd(c,x+w/2-14,y+rh*.3,28,24,5,'#fff3d6','#3d2a18');c.font='16px '+EF;c.textAlign='center';c.fillStyle='#000';c.fillText(o.sign,x+w/2,y+rh*.3+18);
 bush(c,x+4,ey+3,.9);bush(c,x+w-4,ey+3,.9);flowers(c,x+w/2-26,ey+8,4);flowers(c,x+w/2+26,ey+8,4)}
function cave(c,x,y,w,h){const cx=x+w/2,ey=y+h;sh(c,cx,ey+2,w/2+10,8,.32);
 const mp=()=>{c.beginPath();c.moveTo(x-8,ey);c.bezierCurveTo(x-2,y-8,x+w+2,y-8,x+w+8,ey);c.closePath()};
 mp();c.fillStyle='#7a7388';c.fill();c.save();mp();c.clip();
 for(let i=0;i<34;i++)el(c,x+ri(0,w),y+ri(8,h),ri(5,12),ri(3,7),pick(['#8d869c','#665f77','#9a94aa']));c.restore();
 mp();c.strokeStyle='#2c2438';c.lineWidth=3;c.stroke();
 c.fillStyle='#120b1e';c.beginPath();c.moveTo(cx-20,ey);c.lineTo(cx-20,ey-30);c.arc(cx,ey-30,20,Math.PI,0);c.lineTo(cx+20,ey);c.fill();
 const gr=c.createRadialGradient(cx,ey-16,2,cx,ey-16,26);gr.addColorStop(0,'rgba(192,132,252,.9)');gr.addColorStop(1,'rgba(124,58,237,0)');c.fillStyle=gr;c.fillRect(cx-22,ey-48,44,48);
 [[-46,0,16],[-34,2,24],[-60,4,12],[40,2,20],[52,0,26],[66,4,13]].forEach(k=>{const bx=cx+k[0],by=ey+k[1];poly(c,[[bx-6,by],[bx,by-k[2]],[bx+6,by]],'#c084fc','#4c1d95');poly(c,[[bx,by-k[2]],[bx+6,by],[bx+1,by]],'#9b5de5');rr(c,bx-3,by-k[2]*.5,1.5,k[2]*.3,'#f3e8ff')});
 c.font='20px '+EF;c.textAlign='center';c.fillStyle='#000';c.fillText('🌙',cx,y+34);bush(c,x+4,ey+3,.8);bush(c,x+w+4,ey+3,.8)}

// ---------- بناء العالم الثابت ----------
function build(){const c=w;c.clearRect(0,0,W*T,H*T);
 for(let y=0;y<H;y++)for(let x=0;x<W;x++){const X=x*T,Y=y*T;rr(c,X,Y,T,T,pick(['#5aa538','#5fab3c','#57a136']));
  for(let i=0;i<3;i++){const a=X+ri(2,26),b=Y+ri(4,24);rr(c,a,b,2,5,'#3f8c2b');rr(c,a+3,b+1,2,4,'#3f8c2b');rr(c,a+1,b-1,1,3,'#8ad45e')}
  if(rnd()<.06){const a=X+ri(6,22),b=Y+ri(6,22);rr(c,a,b+3,1,4,'#2f7a22');ci(c,a,b+2,2.2,pick(['#fff','#ffb3d1','#ffe45e','#b9a2ff']))}}
 const PT=[...P].map(s=>s.split(',').map(Number));
 [[6,'#4b9231'],[4,'#a98d57'],[1,'#d3bd8e']].forEach(([e,f])=>PT.forEach(([x,y])=>rd(c,x*T-e,y*T-e,T+2*e,T+2*e,e>1?7:3,f)));
 PT.forEach(([x,y])=>{for(let i=0;i<2;i++)for(let j=0;j<2;j++)rd(c,x*T+i*15+ri(1,3),y*T+j*15+ri(1,3),ri(9,12),ri(8,11),3,pick(['#e6d6ab','#c3aa78','#dccb9d','#bda470']),'#a58b57')});
 pond(c,PD.x,PD.y,PD.rx,PD.ry);field(c,FD.x,FD.y,FD.w,FD.h);
 const trees=[];
 for(let x=0;x<W;x++)for(let y=0;y<H;y++)if(x==0||y==0||x==W-1||y==H-1)trees.push([x*T+16+ri(-3,3),y*T+30,1.15,ri(0,2)]);
 const inner=[];for(let n=0;n<160&&inner.length<44;n++){const x=ri(1,W-2),y=ri(1,H-2);
  if(free(x,y)&&!inner.some(t=>Math.hypot(t[0]-x,t[1]-y)<2.4))inner.push([x,y])}
 inner.forEach(([x,y])=>trees.push([x*T+16,y*T+30,1,ri(0,2)]));
 for(let n=0;n<26;n++){const x=ri(1,W-2),y=ri(1,H-2);if(free(x,y)){if(rnd()<.5)bush(c,x*T+16,y*T+26,.9);else flowers(c,x*T+16,y*T+18,6)}}
 trees.sort((a,b)=>a[1]-b[1]).forEach(t=>tree(c,...t));
 BL.forEach((b,i)=>i<4?house(c,b.x,b.y,b.w,b.h,ST[i]):cave(c,b.x,b.y,b.w,b.h))}
build();

// ---------- الحركة والتصادم ----------
const SO=[...BL,{x:FD.x-8,y:FD.y-14,w:FD.w+16,h:FD.h+16}];
const hit=(x,y)=>{const a=x+9,b=y+20,c=x+23,d=y+31;
 if((((a+c)/2-PD.x)/(PD.rx*.95))**2+(((b+d)/2-PD.y)/(PD.ry*.85))**2<1)return 1;
 return SO.some(r=>a<r.x+r.w&&c>r.x&&b<r.y+r.h&&d>r.y)};

// ---------- الشخصيات ----------
function hero(x,y,p,t,mv,f){if(window.drawHeroSprite&&drawHeroSprite(x,y,p,t,mv))return;
 const sw=mv?Math.sin(t*3):0,up=mv?Math.abs(Math.sin(t*3))*2:Math.sin(t*.8)*.7;sh(g,x+16,y+31,10,3,.3);y-=up;
 rr(g,x+10+(sw>0?0:1),y+25,5,6,'#2d3a6b');rr(g,x+17-(sw>0?1:0),y+25,5,6,'#2d3a6b');
 rr(g,x+9+(sw>0?0:1),y+29-(sw>0?0:1),7,3,'#3a2415');rr(g,x+17-(sw>0?1:0),y+29-(sw>0?1:0),7,3,'#3a2415');
 rd(g,x+9,y+17,14,10,3,p.c);rr(g,x+9,y+17,14,2,'rgba(255,255,255,.35)');rr(g,x+15,y+19,2,7,'rgba(0,0,0,.18)');
 rr(g,x+6,y+18+sw*1.5,3,7,p.c);rr(g,x+23,y+18-sw*1.5,3,7,p.c);rr(g,x+6,y+25+sw*1.5,3,2,p.s);rr(g,x+23,y+25-sw*1.5,3,2,p.s);
 rd(g,x+7,y+2,18,15,7,p.h);rr(g,x+9,y+8,14,10,p.s);rr(g,x+8,y+9,3,9,p.h);rr(g,x+21,y+9,3,9,p.h);
 rd(g,x+9,y+3,14,6,3,p.h);rr(g,x+11,y+4,5,2,'rgba(255,255,255,.35)');
 rr(g,x+12+f,y+12,2,3,'#222');rr(g,x+18+f,y+12,2,3,'#222');rr(g,x+11,y+16,3,1,'#f4a6a0');rr(g,x+19,y+16,3,1,'#f4a6a0');
 g.strokeStyle='#222';g.lineWidth=2;g.beginPath();g.arc(x+16,y+9,10,Math.PI*1.05,Math.PI*1.95);g.stroke();
 rd(g,x+4,y+9,5,8,2,'#222');rd(g,x+23,y+9,5,8,2,'#222');rr(g,x+5,y+11,3,4,p.c);rr(g,x+24,y+11,3,4,p.c)}

// ---------- مؤثرات ----------
const FS=(()=>{const o=document.createElement('canvas');o.width=o.height=18;const c=o.getContext('2d'),r=c.createRadialGradient(9,9,0,9,9,9);r.addColorStop(0,'rgba(255,240,150,1)');r.addColorStop(1,'rgba(255,240,150,0)');c.fillStyle=r;c.fillRect(0,0,18,18);return o})();
const ps=[],ff=Array.from({length:16},()=>({x:rnd()*960,y:40+rnd()*440,p:rnd()*9,s:.2+rnd()*.4}));
let prev=Z.map(()=>0),mv=0,face=1;
const burst=z=>{for(let i=0;i<36;i++){const a=rnd()*PI2,v=1+rnd()*3;ps.push({x:z.x*T+16,y:z.y*T+10,vx:Math.cos(a)*v,vy:Math.sin(a)*v-1,l:40+rnd()*30,m:70,c:pick([z.c,'#fff','#ffe27a'])})}};
const GL={};function glow(col,d){const k=col+d;if(!GL[k]){const o=document.createElement('canvas');o.width=o.height=100;const c=o.getContext('2d'),gr=c.createRadialGradient(50,50,2,50,50,d?46:30);gr.addColorStop(0,col+(d?'cc':'66'));gr.addColorStop(1,col+'00');c.fillStyle=gr;c.fillRect(0,0,100,100);GL[k]=o}return GL[k]}
function crystal(z,t){const cx=z.x*T+16,by=z.y*T+10,cy=by+Math.sin(t+z.x)*3,d=z.d;
 sh(g,cx,by+18,15,5,.3);el(g,cx,by+20,16,6,'#8d8ba0');el(g,cx,by+18,14,5,'#b3b1c6');
 g.drawImage(glow(z.c,d),cx-50,cy-50);
 const A=[cx,cy-17],B=[cx+11,cy-6],C=[cx+11,cy+6],D=[cx,cy+17],E=[cx-11,cy+6],F=[cx-11,cy-6];
 poly(g,[A,B,C,D,E,F],d?z.c:'#cfd8dc','#1b1030');poly(g,[A,B,C,D],'rgba(0,0,0,.22)');poly(g,[A,F,E,D],'rgba(255,255,255,.28)');
 poly(g,[A,B,[cx,cy-3],F],'rgba(255,255,255,.35)');g.fillStyle='#fff';g.fillRect(cx-6,cy-9,3,7);
 rd(g,cx-52,z.y*T+34,104,18,5,'rgba(27,16,48,.85)','#ffcf4a');g.font='bold 13px Tahoma';g.textAlign='center';g.fillStyle='#fff';g.fillText(z.n,cx,z.y*T+47);
 if(d&&rnd()<.05)ps.push({x:cx+ri(-12,12),y:cy+ri(-14,10),vx:0,vy:-.5,l:30,m:30,c:'#fff'})}
function gate(t,open){const x=14*T,y=T,W3=3*T,h=2*T,cx=x+W3/2;sh(g,cx,y+h,W3/2,6);
 const dp=()=>{g.beginPath();g.moveTo(cx-24,y+h);g.lineTo(cx-24,y+30);g.arc(cx,y+30,24,Math.PI,0);g.lineTo(cx+24,y+h);g.closePath()};
 dp();g.fillStyle=open?'#ffe27a':'#1d1a2b';g.fill();
 if(open){const r=g.createRadialGradient(cx,y+44,2,cx,y+44,34);r.addColorStop(0,'#fffbe0');r.addColorStop(1,'rgba(255,207,74,0)');g.fillStyle=r;g.fillRect(cx-40,y,80,h);
  for(let i=0;i<5;i++){const a=t*.2+i*1.26;g.fillStyle='rgba(255,255,255,.7)';g.fillRect(cx+Math.cos(a)*18,y+40+Math.sin(a*1.4)*12,3,3)}}
 else{g.fillStyle='#4a4a58';for(let i=-18;i<=18;i+=9)g.fillRect(cx+i-1,y+8,3,h-8);g.fillRect(cx-24,y+34,48,3);g.fillRect(cx-24,y+h-16,48,3)}
 g.lineWidth=10;g.strokeStyle=open?'#d9b24a':'#9aa0a8';dp();g.stroke();g.lineWidth=2;g.strokeStyle='#2c2a33';dp();g.stroke();
 [x+2,x+W3-20].forEach(px=>{rr(g,px,y+22,18,h-22,open?'#d9b24a':'#8c929a');rr(g,px,y+22,5,h-22,'rgba(255,255,255,.3)');for(let j=0;j<4;j++)rr(g,px,y+30+j*10,18,1,'rgba(0,0,0,.3)');ci(g,px+9,y+20,8,open?'#f2cf6a':'#a9afb7');ci(g,px+7,y+18,3,'rgba(255,255,255,.5)')});
 if(!open){g.font='20px '+EF;g.textAlign='center';g.fillStyle='#000';g.fillText('🔒',cx,y+h-6)}
 g.font='bold 14px Tahoma';g.textAlign='center';g.fillStyle='#fff';g.fillText(open?'✨ البوابة':'🔒 البوابة',cx,T-8)}

// ---------- الحلقة الجديدة ----------
loop=function(){const t=performance.now()/200;g.drawImage(world,0,0);
 if(started&&!sc){const dx=(keys.arrowright||keys.d?1:0)-(keys.arrowleft||keys.a?1:0),dy=(keys.arrowdown||keys.s?1:0)-(keys.arrowup||keys.w?1:0);mv=dx||dy;
  if(mv){if(dx)face=dx;const nx=Math.max(T,Math.min((W-2)*T,px+dx*3));if(!hit(nx,py))px=nx;const ny=Math.max(T,Math.min((H-2)*T,py+dy*3));if(!hit(px,ny))py=ny;hist.push([px,py]);if(hist.length>40)hist.shift()}}else mv=0;
 for(let i=0;i<6;i++){const a=t*.4+i*1.7;g.fillStyle='rgba(255,255,255,'+(.35+.3*Math.sin(a*2))+')';g.fillRect(PD.x+Math.cos(a)*PD.rx*.6,PD.y+Math.sin(a*1.3)*PD.ry*.5,7,2)}
 const gt=count>=5;gate(t,gt);
 Z.forEach((z,i)=>{if(z.d&&!prev[i])burst(z);prev[i]=!!z.d;crystal(z,t)});
 const n=Z.find(z=>!z.d),ax=n?n.x*T+16:15.5*T,ay=(n?n.y*T-26:T+4)-Math.abs(Math.sin(t*.8))*7;
 if(started&&!sc&&!fin)poly(g,[[ax,ay+10],[ax-9,ay-4],[ax+9,ay-4]],'#ffcf4a','#1b1030');
 for(let i=0;i<5;i++){const k=(t*.12+i/5)%1;ci(g,SM.x+Math.sin(k*6+i)*6,SM.y-k*40,4+k*9,'rgba(235,235,235,'+.5*(1-k)+')')}
 const[a,b]=hist.length>14?hist[hist.length-14]:[px-12,py];
 [[b==py&&a==px?px-30:a,b,PAL[1]],[px,py,PAL[0]]].sort((u,v)=>u[1]-v[1]).forEach(h=>hero(h[0],h[1],h[2],t,mv,face));
 for(let i=ps.length-1;i>=0;i--){const p=ps[i];p.x+=p.vx;p.y+=p.vy;p.vy+=.05;if(--p.l<=0){ps.splice(i,1);continue}g.globalAlpha=p.l/p.m;rr(g,p.x,p.y,3,3,p.c)}g.globalAlpha=1;
 ff.forEach(f=>{const x=f.x+Math.sin(t*f.s+f.p)*25,y=f.y+Math.cos(t*f.s*1.3+f.p)*18;g.globalAlpha=.35+.35*Math.sin(t*1.5+f.p);g.drawImage(FS,x-9,y-9)});g.globalAlpha=1;
 if(started&&!sc){const o=near();if(o&&!(o.z&&o.z.d)){rd(g,px-62,py-40,156,24,6,'rgba(0,0,0,.8)','#ffcf4a');g.font='bold 14px Tahoma';g.textAlign='center';g.fillStyle='#ffcf4a';g.fillText('اضغط E للتفاعل',px+16,py-23)}}
 if(started&&!fin){const s=(Date.now()-t0)/1000|0;$('tm').textContent=String(s/60|0).padStart(2,'0')+':'+String(s%60).padStart(2,'0')}
 requestAnimationFrame(loop)};
})();

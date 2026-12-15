// dialogue.js — حوار بصري: بورتريه المتحدثة + اسمها + تعابير، وواجهة الفريق وصفحات الشخصيات
// أسماء البطلتين في نص المقدمة (بدون تعديل game.js)
INTRO[1]=INTRO[1].split(NAMES[0]).join('HALA').split(NAMES[1]).join('SIHAM');
(()=>{
const box=$('box'),nm=$('nm'),tx=$('tx'),op=$('op'),hn=$('hn'),hud=$('hud'),wrap=$('wrap');
const pt=document.createElement('div');pt.id='pt';pt.innerHTML='<img id="pi" alt=""><span id="em"></span>';
const dl=document.createElement('div');dl.id='dlg';const loc=document.createElement('i');loc.id='loc';
while(box.firstChild)dl.appendChild(box.firstChild);dl.insertBefore(loc,tx);box.append(pt,dl);
const pi=$('pi'),em=$('em'),BADGE={happy:'✦',surprised:'!',think:'?',serious:'…',sad:'·',calm:''};
let cur=null;
const turn=()=>ph=='l'?li:ph=='q'?sc.lines.length:sc.lines.length+1;
const speaker=()=>/الراوي/.test(sc.name)?'narr':(sc.lines.length==1&&/🔒/.test(sc.name))?'siham':(turn()%2?'siham':'hala');
function expr(){const s=ph=='l'?sc.lines[li]:'';if(ph=='q')return'think';if(ph=='f')return'happy';
 if(/الإفراط|قلة|اضطراب|عزلة|مغلقة/.test(s))return'serious';if(/انطفأت|الرمادي/.test(s))return'sad';if(/!/.test(s))return'happy';return'calm'}
function setEx(ex){pt.dataset.ex=ex;em.textContent=BADGE[ex]||'';em.hidden=!BADGE[ex]}
function setSpeaker(who,ex){box.dataset.who=who;pt.hidden=who=='narr';
 if(who!='narr'){const src=CHARS[who].portrait;if(!pi.src.endsWith(src))pi.src=src;pi.alt=CHARS[who].name;
  if(who!=cur){pt.classList.remove('in');void pt.offsetWidth;pt.classList.add('in')}}
 cur=who;setEx(ex)}
show=function(){const was=box.hidden;box.hidden=false;if(was)cur=null;op.innerHTML='';hn.textContent='';
 const who=speaker();nm.textContent=CHARS[who].name;
 if(ph=='l'){loc.textContent=who=='narr'?'':sc.name;tx.textContent=sc.lines[li];hn.textContent='اضغط Space للمتابعة ▶'}
 else if(ph=='q'){loc.textContent='❓ تحدّي';tx.textContent=sc.q.t;
  sc.q.o.forEach((o,i)=>{const e=document.createElement('button');e.textContent=(i+1)+'. '+o;e.onclick=()=>ans(i,e);op.appendChild(e)})}
 else{loc.textContent='✅';tx.textContent=sc.q.e;hn.textContent='اضغط Space للمتابعة ▶'}
 tx.classList.remove('a');void tx.offsetWidth;tx.classList.add('a');setSpeaker(who,expr())};
const _ans=ans;ans=function(i,e){const was=ph;_ans(i,e);if(was=='q'&&sc&&i!=sc.q.a)setEx('surprised')};
// ---- واجهة الفريق ----
const party=document.createElement('div');party.id='party';
party.innerHTML=['hala','siham'].map(k=>{const c=CHARS[k];return`<button class="mem" data-who="${k}" title="${c.name}"><img src="${c.portrait}" alt=""><span><b>${c.name}</b><small>Lv.<u>1</u></small></span></button>`}).join('');
hud.append(party);
const lv=()=>party.querySelectorAll('u').forEach(u=>u.textContent=1+count);
const _upd=upd;upd=function(){_upd();lv()};lv();
// ---- صفحات الشخصيات ----
const card=c=>`<article class="pc" data-who="${c.id}"><div class="pp"><img src="${c.portrait}" alt="${c.name}"><span>${c.name}</span></div><div class="pn"><h3>${c.name}</h3><em>${c.role}</em><p>${c.desc}</p><ul>${c.skills.map(s=>`<li>${s}</li>`).join('')}</ul><dl>${c.stats.map(([k,v])=>`<dt>${k}</dt><dd><b style="width:${v}%"></b></dd>`).join('')}</dl></div></article>`;
const prof=document.createElement('div');prof.id='prof';prof.hidden=true;
prof.innerHTML=`<div class="sheet"><button id="px" aria-label="إغلاق">✕</button><div class="cards">${card(CHARS.hala)+card(CHARS.siham)}</div></div>`;wrap.append(prof);
const open=b=>{if(sc)return;prof.hidden=!b};
party.onclick=()=>open(1);$('px').onclick=()=>open(0);prof.onclick=e=>{if(e.target===prof)open(0)};
if($('pf'))$('pf').onclick=()=>open(1);
addEventListener('keydown',e=>{const k=e.key.toLowerCase();
 if(!prof.hidden){e.stopImmediatePropagation();e.preventDefault();if(k=='escape'||k=='p')open(0);return}
 if(k=='p'&&started)open(1)},true);
})();

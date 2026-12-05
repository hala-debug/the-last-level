// THE LAST LEVEL — كل الرسومات تُرسم بالكود (لا صور خارجية) والأصوات عبر WebAudio
const NAMES=["اللاعبة 1","اللاعبة 2"]; // ✏️ عدّلي الأسماء هنا
const T=32,W=30,H=16,$=id=>document.getElementById(id),cv=$('c'),g=cv.getContext('2d');
const Z=[
{n:"قرية التعلّم",c:"#4fc3f7",x:4,y:4,lines:[
"القوة الأولى: التعلّم بالتجربة. الألعاب تعلّمنا بالمحاولة والخطأ: نفشل، نحلّل، ثم نحاول من جديد.",
"تشير دراسات إلى أن بعض الألعاب تحسّن الانتباه وسرعة القرار وحل المشكلات، وتُستخدم ألعاب مثل Minecraft Education داخل المدارس.",
"الألعاب تقدّم تغذية راجعة فورية وأهدافاً واضحة، وهذا ما يجعل التعلّم ممتعاً ومحفّزاً."],
q:{t:"سؤال للجمهور: ماذا يتعلّم اللاعب من الخسارة المتكررة في اللعبة؟",o:["الاستسلام بسرعة","تحليل الخطأ وتجربة حل جديد","تجنّب أي تحدٍّ صعب"],a:1,e:"صحيح! الفشل في الألعاب خطوة نحو التحسّن، وهذه عقلية النمو (Growth Mindset)."}},
{n:"مدينة الإبداع",c:"#f472b6",x:10,y:12,lines:[
"القوة الثانية: الإبداع. هنا يصنع اللاعبون عوالمهم بأنفسهم.",
"في Minecraft و Roblox يبني اللاعبون مدناً ويصمّمون مراحل ويكتبون أكواداً صغيرة، وتُعرف التعديلات التي يصنعها اللاعبون باسم Mods.",
"تطوير الألعاب يجمع الفن والموسيقى والقصة والبرمجة، وكثير من المطوّرين المستقلين (Indie) بدؤوا كلاعبين."],
q:{t:"سؤال للجمهور: أي مجال يجمع الفن والقصة والبرمجة معاً؟",o:["تصميم وتطوير الألعاب (Game Development)","كتابة التقارير فقط","لا شيء مما سبق"],a:0,e:"أحسنتم! الألعاب مجال إبداعي متعدد التخصصات."}},
{n:"ساحة الفريق",c:"#a3e635",x:18,y:4,lines:[
"القوة الثالثة: العمل الجماعي. لا يمكن الفوز هنا وحدك!",
"الألعاب الجماعية مثل Among Us و Overwatch تتطلب تواصلاً وتوزيع أدوار وثقة وقيادة.",
"وهذه هي مهارات فرق هندسة البرمجيات: Agile و Git و Code Review. نحن نمارسها اليوم كزميلتين في هذا العرض!"],
q:{t:"سؤال للجمهور: ما الذي يزيد فرص فوز الفريق أكثر؟",o:["كل لاعب يلعب بمفرده","التواصل وتوزيع الأدوار","تجاهل خطة الفريق"],a:1,e:"صحيح! التواصل الجيد هو سرّ الفريق الناجح، في اللعبة وفي المشاريع."}},
{n:"مصنع التقنية",c:"#fb923c",x:22,y:12,lines:[
"القوة الرابعة: التقنية. خلف كل لعبة هندسة متقدمة.",
"الألعاب دفعت تطوير بطاقات الرسوميات (GPU)، وأصبحت اليوم أساسية في الذكاء الاصطناعي.",
"محركات مثل Unity و Unreal Engine، والواقع الافتراضي VR، وذكاء الشخصيات AI... كلها مجالات عمل لمهندس الحاسوب."],
q:{t:"سؤال للجمهور: أي مكوّن تطوّر بفضل الألعاب وأصبح مهماً للذكاء الاصطناعي؟",o:["GPU - معالج الرسوميات","الطابعة","لوحة المفاتيح"],a:0,e:"صحيح! ألعابنا المفضلة ساهمت في ثورة الذكاء الاصطناعي."}},
{n:"كهف التوازن",c:"#c084fc",x:27,y:4,lines:[
"القوة الأخيرة هي الوعي. لكل قوة ظلّ: الإفراط في اللعب قد يسبب قلة النوم وقلة الحركة وتراجع الدراسة والعزلة.",
"صنّفت منظمة الصحة العالمية «اضطراب الألعاب» ضمن التصنيف الدولي للأمراض (ICD-11)، لكنه يخص نسبة قليلة من اللاعبين. الحل ليس المنع بل التوازن.",
"نصيحة: قاعدة 20-20-20: كل 20 دقيقة انظر لمسافة 20 قدماً لمدة 20 ثانية."],
q:{t:"قرار الفريق (صوّتوا!): ما أفضل خطة لحماية توازننا؟",o:["اللعب طوال الليل لإنهاء المرحلة","وقت محدد + استراحات + نوم كافٍ + أنشطة أخرى","ترك الألعاب نهائياً"],a:1,e:"قرار حكيم! التوازن يجعل الألعاب قوة إيجابية."}}];
const INTRO=["في عالم رقمي بعيد... انطفأت الطاقة، وتحوّلت ألوان العالم إلى الرمادي!",
"أنتما "+NAMES[0]+" و"+NAMES[1]+"، البطلتان الأخيرتان. مهمتكما: جمع 5 بلورات طاقة تخفي القوى الحقيقية لألعاب الفيديو.",
"الجمهور هو فريق الدعم: سيجيب عن الأسئلة ويتخذ القرارات. هيا بنا!"];
const FIN=["اكتملت الطاقة وعادت الألوان للعالم!",
"الخلاصة: ألعاب الفيديو تعلّم، وتُبدع، وتجمع الفرق، وتدفع التقنية للأمام... بشرط أن نلعب بوعي وتوازن.",
"شكراً لكم على مشاركتكم. هل لديكم أسئلة؟"];
// ---------- العالم ----------
let s=7;const R=()=>(s=s*16807%2147483647)/2147483647;
const world=document.createElement('canvas');world.width=W*T;world.height=H*T;const w=world.getContext('2d');
const P=new Set();const ap=(a,b,c,d)=>{for(let x=a;x<=c;x++)for(let y=b;y<=d;y++)P.add(x+','+y)};
ap(2,8,27,8);Z.forEach(z=>ap(z.x,Math.min(z.y,8),z.x,Math.max(z.y,8)));ap(15,2,15,8);
for(let y=0;y<H;y++)for(let x=0;x<W;x++){const p=P.has(x+','+y),X=x*T,Y=y*T;
 w.fillStyle=p?'#d9b26f':'#3f9b4e';w.fillRect(X,Y,T,T);
 for(let i=0;i<7;i++){w.fillStyle=p?'#c39a55':'#2f7f3e';w.fillRect(X+R()*28|0,Y+R()*28|0,4,4)}
 if(!p&&R()<.06){w.fillStyle=['#fff','#f9a8d4','#fde047'][R()*3|0];w.fillRect(X+10,Y+12,4,4);w.fillRect(X+14,Y+8,4,4)}
 if(x==0||y==0||x==W-1||y==H-1||(!p&&R()<.03&&y>1&&y<H-1)){w.fillStyle='#6b3f1d';w.fillRect(X+12,Y+18,8,12);w.fillStyle='#1f6b34';w.fillRect(X+2,Y+2,28,22);w.fillStyle='#2f9a4c';w.fillRect(X+6,Y+4,12,8);}}
// ---------- الشخصيات ----------
const SP=["..hhhh..",".hhhhhh.",".hssssh.","..sksk..","..ssss..",".cccccc.",".c.cc.c.","..k..k.."];
const PAL=[{h:'#7c3aed',s:'#fcd9b6',c:'#06b6d4',k:'#222'},{h:'#ea580c',s:'#f1c27d',c:'#e11d48',k:'#222'}];
function drawChar(x,y,p,t){g.fillStyle='#0004';g.fillRect(x+4,y+28,24,4);y+=Math.sin(t)*2;
 SP.forEach((r,j)=>[...r].forEach((ch,i)=>{if(ch!='.'){g.fillStyle=p[ch];g.fillRect(x+i*4,y+j*4,4,4)}}))}
let px=15*T,py=8*T,hist=[],keys={},count=0,started=false,sc=null,li=0,ph='',t0=0,mute=false,fin=false;
// ---------- صوت ----------
let ac;function beep(f,d=.1){if(mute)return;ac=ac||new(window.AudioContext||webkitAudioContext)();const o=ac.createOscillator(),v=ac.createGain();o.type='square';o.frequency.value=f;v.gain.value=.04;o.connect(v);v.connect(ac.destination);o.start();o.stop(ac.currentTime+d)}
const jingle=()=>[523,659,784,1047].forEach((f,i)=>setTimeout(()=>beep(f,.16),i*130));
// ---------- الحوار ----------
function say(name,lines,q,done){sc={name,lines,q,done};li=0;ph='l';show()}
function show(){const b=$('box');b.hidden=false;$('op').innerHTML='';$('hn').textContent='';
 if(ph=='l'){$('nm').textContent=sc.name;$('tx').textContent=sc.lines[li];$('hn').textContent='اضغط Space للمتابعة ▶'}
 else if(ph=='q'){$('nm').textContent='❓ تحدّي';$('tx').textContent=sc.q.t;
  sc.q.o.forEach((o,i)=>{const e=document.createElement('button');e.textContent=(i+1)+'. '+o;e.onclick=()=>ans(i,e);$('op').appendChild(e)})}
 else{$('nm').textContent='✅';$('tx').textContent=sc.q.e;$('hn').textContent='اضغط Space للمتابعة ▶'}}
function ans(i,e){if(ph!='q')return;if(i==sc.q.a){beep(784);jingle();ph='f';show()}else{beep(150,.25);e.classList.add('bad');e.textContent+='  ✗ حاولوا مرة أخرى'}}
function next(){if(!sc)return false;if(ph=='q')return true;
 if(ph=='l'&&++li<sc.lines.length){beep(440,.05);show()}
 else if(ph=='l'&&sc.q){ph='q';show()}
 else{$('box').hidden=true;const d=sc.done;sc=null;d&&d()}return true}
function upd(){$('bar').innerHTML=Z.map((z,i)=>`<i class="${z.d?'on':''}"></i>`).join('');
 cv.style.filter=`grayscale(${.9*(1-count/5)}) brightness(${.75+count*.05})`;
 const n=Z.find(z=>!z.d);$('obj').textContent=n?'الوجهة: '+n.n+'  ('+count+'/5)':'اتجها نحو البوابة الذهبية ✨'}
// ---------- التفاعل ----------
const objs=()=>Z.map(z=>({x:z.x*T,y:z.y*T,z})).concat([{x:15*T,y:2*T,gate:1}]);
function near(){return objs().find(o=>Math.hypot(o.x-px,o.y-py)<52)}
function act(){if(!started||sc||fin)return;const o=near();if(!o)return;
 if(o.gate){if(count<5)say('🔒 البوابة',['البوابة مغلقة! اجمعا بلورات الطاقة الخمس أولاً.'],0);else{fin=1;say('🏆 البوابة الذهبية',FIN,0,finale)}}
 else if(!o.z.d)say(o.z.n,o.z.lines,o.z.q,()=>{o.z.d=1;count++;jingle();upd()})}
function finale(){const t=$('title');t.innerHTML='<h1>MISSION COMPLETE</h1><h2>شكراً لكم! 🎮</h2><p>الأسئلة والنقاش</p>';t.style.display='flex';jingle()}
addEventListener('keydown',e=>{const k=e.key.toLowerCase();
 if(['arrowup','arrowdown','arrowleft','arrowright',' '].includes(k))e.preventDefault();
 keys[k]=1;
 if(k=='m')mute=!mute;if(k=='f')document.documentElement.requestFullscreen?.();
 if(k==' '||k=='e'||k=='enter'){if(!next())act()}
 if(sc&&ph=='q'&&'123'.includes(k)&&k)ans(+k-1,$('op').children[+k-1]||{classList:{add(){}},textContent:''})});
addEventListener('keyup',e=>keys[e.key.toLowerCase()]=0);
$('box').addEventListener('click',e=>{if(e.target.tagName!='BUTTON')next()});
cv.addEventListener('click',act);
$('go').onclick=()=>{$('title').style.display='none';started=true;t0=Date.now();beep(523);upd();say('📖 الراوي',INTRO,0)};
// ---------- الحلقة ----------
function loop(){const t=performance.now()/200;g.drawImage(world,0,0);
 if(started&&!sc){let dx=(keys.arrowright||keys.d?1:0)-(keys.arrowleft||keys.a?1:0),dy=(keys.arrowdown||keys.s?1:0)-(keys.arrowup||keys.w?1:0);
  if(dx||dy){px=Math.max(T,Math.min((W-2)*T,px+dx*3));py=Math.max(T,Math.min((H-2)*T,py+dy*3));hist.push([px,py]);if(hist.length>40)hist.shift()}}
 const gt=count>=5;g.fillStyle=gt?'#ffcf4a':'#555';g.fillRect(14*T,T,3*T,2*T);g.fillStyle=gt?'#fff3b0':'#222';g.fillRect(14.5*T,1.4*T,2*T,1.6*T);
 g.font='bold 14px Tahoma';g.textAlign='center';g.fillStyle='#fff';g.fillText(gt?'✨ البوابة':'🔒 البوابة',15.5*T,T-6);
 Z.forEach(z=>{const cx=z.x*T+16,cy=z.y*T+12+Math.sin(t+z.x)*3;g.shadowColor=z.c;g.shadowBlur=z.d?24:8;
  g.fillStyle=z.d?z.c:'#cfd8dc';g.beginPath();g.moveTo(cx,cy-16);g.lineTo(cx+12,cy);g.lineTo(cx,cy+16);g.lineTo(cx-12,cy);g.fill();
  g.shadowBlur=0;g.fillStyle='#fff8';g.fillRect(cx-3,cy-9,4,8);
  g.fillStyle='#000a';g.fillRect(cx-52,cy+22,104,18);g.fillStyle='#fff';g.fillText(z.n,cx,cy+36)});
 const [a,b]=hist.length>14?hist[hist.length-14]:[px-12,py];drawChar(b==py&&a==px?px-30:a,b,PAL[1],t);drawChar(px,py,PAL[0],t);
 if(started&&!sc){const o=near();if(o&&!(o.z&&o.z.d)){g.fillStyle='#000c';g.fillRect(px-70,py-34,140,22);g.fillStyle='#ffcf4a';g.fillText('اضغط E للتفاعل',px+16,py-18)}}
 if(started&&!fin){const s=(Date.now()-t0)/1000|0;$('tm').textContent=String(s/60|0).padStart(2,'0')+':'+String(s%60).padStart(2,'0')}
 requestAnimationFrame(loop)}
upd();loop();

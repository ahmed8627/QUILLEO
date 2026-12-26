(()=>{const L=(a,e)=>document.documentElement.lang==='en'?e:a,$=id=>document.getElementById(id);
const el=(t,x,p,c)=>{const n=document.createElement(t);if(x)n.textContent=x;if(c)n.className=c;p&&p.append(n);return n};
const get=(k,d)=>{try{return JSON.parse(localStorage.getItem(k))??d}catch(e){return d}},set=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}};
const onLang=f=>{f();new MutationObserver(f).observe(document.documentElement,{attributeFilter:['lang']})};

const nav=document.querySelector('.nav'),av=document.querySelector('.avatar');
const price=el('a','',nav);price.href='pricing.html';price.dataset.own='1';if(location.pathname.endsWith('pricing.html'))price.setAttribute('aria-current','page');
let menu;if(av){av.style.cursor='pointer';av.tabIndex=0;av.setAttribute('role','button');menu=el('div','',document.body);menu.dataset.own='1';menu.hidden=true;
menu.style.cssText='position:absolute;z-index:20;background:var(--paper,#fff);border:1px solid #8884;border-radius:14px;padding:10px;box-shadow:0 12px 28px #0003;min-width:160px';
av.onclick=e=>{e.stopPropagation();const r=av.getBoundingClientRect();menu.style.top=r.bottom+scrollY+8+'px';menu.style.left=Math.max(8,Math.min(r.left,innerWidth-190))+'px';menu.hidden=!menu.hidden;draw()};
av.onkeydown=e=>{if(e.key==='Enter')av.click()};document.addEventListener('click',e=>{if(!menu.contains(e.target))menu.hidden=true})}
function draw(){price.textContent=L('الأسعار','Pricing');if(!menu)return;menu.textContent='';const u=get('quillio-user',null);
if(u){el('p',u.name,menu);const b=el('button',L('تسجيل خروج','Log out'),menu);b.onclick=()=>{localStorage.removeItem('quillio-user');location.href='login.html'}}
else{const a=el('a',L('تسجيل دخول','Log in'),menu);a.href='login.html'}}
onLang(draw)})();
(()=>{
const en=()=>document.documentElement.lang==='en',L=(a,e)=>en()?e:a;
let name='';try{name=JSON.parse(localStorage.getItem('quillio-user'))?.name||''}catch(e){}
function apply(){
  // greeting with the logged-in name
  const box=document.querySelector('.user');
  if(box){const w=document.createTreeWalker(box,NodeFilter.SHOW_TEXT);let n;while(n=w.nextNode())if(/^\s*(أهلًا|Hi\b|Welcome)/.test(n.nodeValue))n.nodeValue=name?L('أهلًا، ','Hi, ')+name:L('أهلًا بيك','Welcome')}
  const h=document.querySelector('.intro h1');
  if(h){const hr=new Date().getHours();h.textContent=(hr<12?L('صباح الإنجاز','Good morning'):L('مساء الإنجاز','Good evening'))+(name?L(' يا ',', ')+name:'')+' 👋'}
  // note under the estimated score
  const p=document.getElementById('progress');
  if(p){let t=document.getElementById('scoreNote');if(!t){t=document.createElement('p');t.id='scoreNote';t.style.cssText='font-size:13px;opacity:.7';p.append(t)}t.textContent=L('درجة تقديرية من 6 من متوسط تدريباتك في القراءة والكتابة، ومش درجة رسمية.','An estimate out of 6 from your reading and writing practice, not an official score.')}
}
apply();new MutationObserver(()=>setTimeout(apply,0)).observe(document.documentElement,{attributeFilter:['lang']});
})();

(()=>{
function apply(){
  const d=document.querySelector('.intro > div:nth-of-type(2)');if(!d)return;
  const en=document.documentElement.lang==='en';let plan=null;try{plan=JSON.parse(localStorage.getItem('quillio-plan'))}catch(e){}
  const date=plan?.date?new Date(plan.date+'T00:00'):null;
  d.dataset.own='1';d.style.cursor='pointer';d.onclick=()=>location.href='plan.html';
  d.textContent=date?'🎯 '+(en?'Test date: ':'موعد الامتحان: ')+date.toLocaleDateString(en?'en-US':'ar-EG',{day:'numeric',month:'long',year:'numeric'}):'🎯 '+(en?'Set your test date':'حدد موعد امتحانك');
}
apply();new MutationObserver(()=>setTimeout(apply,0)).observe(document.documentElement,{attributeFilter:['lang']});
})();

(()=>{
// today's card follows the weekly plan (Sat..Fri); Friday is the rest day
const week=['reading','writing','writing','reading','reading','writing',null];
function apply(){
  const c=document.querySelector('#home main > div > section');if(!c)return;
  const en=document.documentElement.lang==='en',L=(a,e)=>en?e:a;
  const today=week[(new Date().getDay()+1)%7],kind=today||'reading';
  const h=c.querySelector('h1,h2,h3'),p=h&&c.querySelector('h1~p,h2~p,h3~p'),link=c.querySelector('a');if(!h||!link)return;
  c.dataset.own='1';
  const w=document.createTreeWalker(c,NodeFilter.SHOW_TEXT);let n,tag;
  while(n=w.nextNode()){if(/خطة النهارده|TODAY|Today/i.test(n.nodeValue))tag=n;else if(/✍️|📖/.test(n.nodeValue))n.nodeValue=kind==='reading'?'📖':'✍️'}
  if(tag)tag.nodeValue=today?L('خطة النهارده · ١٠ دقايق',"Today's plan · 10 min"):L('النهارده راحة · تدريب اختياري','Rest day · optional practice');
  h.textContent=kind==='reading'?L('ابدأ تدريب القراءة دلوقتي','Start your reading practice now'):L('ابدأ تدريب الكتابة دلوقتي','Start your writing practice now');
  if(p)p.textContent=kind==='reading'?L('كمّل الكلمات الناقصة في فقرة قصيرة، وكل إجابة صح تقرّبك خطوة.','Complete the missing words in a short passage. Each correct answer moves you forward.'):L('تمرين ترتيب جملة بسيط يعرّفك على الكتابة في التويفل.','A simple sentence exercise introduces TOEFL writing.');
  link.href=kind+'.html';link.textContent=L('ابدأ التدريب ←','Start practice →');
}
apply();new MutationObserver(()=>setTimeout(apply,0)).observe(document.documentElement,{attributeFilter:['lang']});
})();

(()=>{
const page=location.pathname.split('/').pop()||'index.html',hide=e=>{if(e)e.style.display='none'};
function apply(){
  const en=document.documentElement.lang==='en',L=(a,e)=>en?e:a;
  if(page==='index.html')document.querySelectorAll('#home div, #home li').forEach(x=>{if(x.children.length<4&&x.textContent.length<90&&/Campus conversation|محادثة في الحرم/.test(x.textContent))hide(x)});
  if(page==='index.html')document.querySelectorAll('#home main > div > section:nth-of-type(2) > article').forEach(a=>{if(/🎧|🎙/.test(a.textContent))hide(a)});
  if(page==='progress.html'||page==='study-plan.html')document.querySelectorAll('article p, article div').forEach(x=>{if(x.children.length<3&&/^\s*(Listening|Speaking|الاستماع|التحدث)(\s*·.*)?\s*$/.test(x.textContent))hide(x)});
  if(page==='training.html'){
    const all=[...document.querySelectorAll('article')];hide(all[2]);const a=all[1];if(!a)return;
    a.dataset.own='1';a.textContent='';
    const add=(t,x,p)=>{const n=document.createElement(t);n.textContent=x;p.append(n);return n};
    add('h2','🧠 '+L('الحفظ','Memorize'),a);add('p',L('الكلمات والتعبيرات والقواعد.','Words, idioms and grammar.'),a);
    [['vocabulary','الكلمات','Vocabulary'],['idioms','التعبيرات','Idioms'],['grammar','القواعد','Grammar']].forEach(([f,ar,e])=>{const d=add('div','',a);d.className='tile';add('b',L(ar,e),d);add('p','',d);const l=add('a',L('ابدأ','Start'),d);l.className='btn';l.href=f+'.html'});
  }
}
apply();setTimeout(apply,300);new MutationObserver(()=>setTimeout(apply,0)).observe(document.documentElement,{attributeFilter:['lang']});
})();

(()=>{
const file=location.pathname.split('/').pop()||'index.html';
const page=['progress','study-plan','reading','vocabulary'].find(n=>file===n+'.html');
const css=document.createElement('style');css.textContent=`
[data-listening],[data-speaking],[data-listening]+.bar,[data-speaking]+.bar{display:none!important}
.pg input.blank{width:6.5ch;font:inherit;line-height:1.3;height:auto;padding:0 3px;margin:0 1px;border:0;border-bottom:2px solid var(--teal);border-radius:4px 4px 0 0;background:#8882}`;
if(page==='vocabulary')css.textContent+=`
#pg h2{font-size:2.1rem;margin:10px 0}#pg .box{padding:26px}
#pg .box h2~p{font-size:1.2rem;line-height:1.9;max-width:36em;margin:16px 0;padding:14px 18px;background:#8881;border-radius:12px}
#pg .box h2~p:last-of-type{border-left:4px solid var(--teal);font-style:normal!important}`;
document.head.append(css);
if(page!=='study-plan')return;
function apply(){
  const en=document.documentElement.lang==='en',L=(a,e)=>en?e:a,cards=document.querySelectorAll('article');
  const tile=cards[0]?.querySelectorAll('.tile')[1];
  if(tile){tile.dataset.own='1';tile.innerHTML='<b></b><p></p>';tile.children[0].textContent='▶ '+L('تمرين قراءة','Reading exercise');tile.children[1].textContent=L('قراءة · ١٥ دقيقة','Reading · 15 min')}
  const c=cards[2];if(!c)return;c.dataset.own='1';c.textContent='';
  const h=document.createElement('h2');h.textContent=L('تقسيم وقتك المقترح','Suggested time breakdown');c.append(h);
  [['القراءة','Reading',30],['الكتابة','Writing',30],['الكلمات','Vocabulary',20],['التعبيرات','Idioms',10],['القواعد','Grammar',10]].forEach(([a,e,v])=>{const d=document.createElement('div');d.className='tile';d.textContent=L(a,e)+' · '+v+L('٪','%');d.insertAdjacentHTML('beforeend','<div class="bar"><i style="width:'+v+'%"></i></div>');c.append(d)});
}
apply();new MutationObserver(()=>setTimeout(apply,0)).observe(document.documentElement,{attributeFilter:['lang']});
})();

(()=>{
const file=location.pathname.split('/').pop()||'index.html';
const css=document.createElement('style');css.textContent='.pg .plans .box,.calc{transition:transform .2s,box-shadow .2s,border-color .2s}.pg .plans .box:hover,.calc:hover{transform:translateY(-4px);box-shadow:0 12px 28px #087f782e;border-color:var(--teal)!important}.calc{align-self:start}.calc .ch{display:flex;justify-content:space-between}.calc .pill{border-radius:99px;padding:6px 16px;font-weight:800}.calc .dark{background:#14244a;color:#fff}.calc .lime{background:#b5da00;color:#14244a}.calc .cb{display:flex;flex-wrap:wrap;align-items:center;justify-content:center;gap:24px;margin-top:28px}.calc .ring{width:170px;height:170px;border-radius:50%;display:grid;place-items:center}.calc .ring>div{width:136px;height:136px;border-radius:50%;background:var(--paper);display:flex;flex-direction:column;align-items:center;justify-content:center}.calc .ring b{font-size:3.2rem;line-height:1.1}.calc .rows{flex:1;min-width:250px}.calc label{display:grid;grid-template-columns:6em 1fr 2em;align-items:center;gap:10px;margin:14px 0;font-weight:700}.calc label b{text-align:right}.calc input[type=range]{appearance:none;width:100%;height:14px;border-radius:99px;margin:0;cursor:pointer}.calc input[type=range]::-webkit-slider-thumb{appearance:none;width:18px;height:18px;border-radius:50%;background:#fff;border:3px solid #14244a}.calc input[type=range]::-moz-range-thumb{width:12px;height:12px;border-radius:50%;background:#fff;border:3px solid #14244a}';document.head.append(css);
if(file!=='training.html')return;
const vals={};
function apply(){
  const en=document.documentElement.lang==='en',L=(a,e)=>en?e:a,A=document.querySelectorAll('article:not(.calc)');
  document.querySelectorAll('.strat,.calc').forEach(x=>x.remove());
  [[A[0],'reading'],[A[3],'writing']].forEach(([c,k])=>{if(!c)return;const d=document.createElement('div');d.className='tile strat';d.dataset.own='1';d.innerHTML='<b></b><p></p><a class="btn"></a>';d.children[0].textContent=k==='reading'?L('استراتيجيات القراءة','Reading strategies'):L('استراتيجيات الكتابة','Writing strategies');d.children[2].textContent=L('ذاكر','Study');d.children[2].href='strategies.html#'+k;c.append(d)});
  if(!A[0])return;const c=document.createElement('article');c.className='card calc';c.dataset.own='1';c.dir='ltr';
  const S=[['القراءة','Reading','#2f6bff'],['الاستماع','Listening','#2a4be8'],['الكتابة','Writing','#6437ea'],['التحدث','Speaking','#b5da00']];
  c.innerHTML='<div class="ch"><span class="pill dark">TOEFL iBT 2026</span><span class="pill lime"></span></div><div class="cb"><div class="ring"><div><b></b><small></small></div></div><div class="rows"></div></div>';
  const $=q=>c.querySelector(q);
  const calc=()=>{const v=S.map((x,i)=>vals[i]??4),o=Math.round(v.reduce((a,b)=>a+b)/4*2)/2;$('.ring b').textContent=o;$('.ring small').textContent=L('من 6','out of 6');$('.ring').style.background='conic-gradient(#2f6bff '+o/6*360+'deg,#e8eefc 0)';$('.lime').textContent='CEFR '+(o>=6?'C2':o>=5?'C1':o>=4?'B2':o>=3?'B1':o>=2?'A2':'A1')};
  S.forEach(([a,e,col],i)=>{const l=document.createElement('label');l.innerHTML='<span></span><input type="range" min="1" max="6" step="0.5"><b></b>';const[n,r,val]=l.children;n.textContent=L(a,e);n.dir='auto';r.value=vals[i]??4;const paint=()=>{val.textContent=r.value;r.style.background='linear-gradient(90deg,'+col+' '+r.value/6*100+'%,#e8eefc 0)'};r.oninput=()=>{vals[i]=+r.value;paint();calc()};paint();$('.rows').append(l)});
  calc();A[0].parentElement.append(c);
}
apply();new MutationObserver(()=>setTimeout(apply,10)).observe(document.documentElement,{attributeFilter:['lang']});
})();

(()=>{
// English mode: no Arabic characters left in the header or percentages
function apply(){
  if(document.documentElement.lang!=='en')return;
  const w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);let n;
  while(n=w.nextNode()){if(n.parentElement.closest('script,style'))continue;if(n.nodeValue.trim()==='عربي')n.nodeValue='AR';else if(n.nodeValue.includes('٪'))n.nodeValue=n.nodeValue.replace(/٪/g,'%')}
}
apply();setTimeout(apply,400);new MutationObserver(()=>setTimeout(apply,20)).observe(document.documentElement,{attributeFilter:['lang']});
})();

(()=>{
// home: vocabulary + idioms card, and a grammar card
function apply(){
  const box=document.querySelector('#home main > div > section.skills');if(!box)return;
  const en=document.documentElement.lang==='en',L=(a,e)=>en?e:a;
  box.querySelectorAll('.memo').forEach(x=>x.remove());
  const n=k=>{try{return Object.keys(JSON.parse(localStorage.getItem(k))||{}).length}catch(e){return 0}};
  [['🧠','الكلمات والتعبيرات','Vocabulary & idioms',[['vocabulary','الكلمات','Vocabulary',n('quillio-words'),400],['idioms','التعبيرات','Idioms',n('quillio-idioms'),170]]],['📐','القواعد','Grammar',[['grammar','القواعد','Grammar',n('quillio-grammar'),250]]]].forEach(([icon,ar,e,rows])=>{
    const a=document.createElement('article');a.className='skill memo';a.dataset.own='1';a.style.cursor='pointer';a.onclick=ev=>{if(!ev.target.closest('a'))location.href=rows[0][0]+'.html'};
    a.innerHTML='<div class="skilltop"><span class="ico write"></span><span class="muted"></span></div><h3></h3><small></small>';
    a.querySelector('.ico').textContent=icon;a.querySelector('.muted').textContent=rows.reduce((t,r)=>t+r[3],0)+L(' تدريب',' practices');a.querySelector('h3').textContent=L(ar,e);if(rows.length>1)a.querySelector('small').remove();else a.querySelector('small').textContent=e;
    rows.forEach(([f,x,y,done,total])=>{const pct=Math.round(done/total*100),d=document.createElement('a');d.href=f+'.html';d.style.cssText='display:block;color:inherit;text-decoration:none';d.innerHTML='<strong style="display:block;margin-top:10px;font-size:13px"></strong><div class="bar"><i></i></div><div class="skillfoot"><span></span><b></b></div>';d.querySelector('i').style.width=pct+'%';d.querySelector('strong').textContent=L(x,y);if(rows.length<2)d.querySelector('strong').remove();d.querySelector('span').textContent=L('تقدمك','Progress');d.querySelector('b').textContent=pct+L('٪','%');a.append(d)});
    box.append(a);
  });
}
apply();new MutationObserver(()=>setTimeout(apply,0)).observe(document.documentElement,{attributeFilter:['lang']});
})();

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

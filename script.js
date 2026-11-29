const root=document.documentElement,btn=document.getElementById('theme');
try{const t=localStorage.getItem('theme');if(t)root.dataset.theme=t}catch(e){}
const dark=()=>root.dataset.theme==='dark'||(root.dataset.theme!=='light'&&matchMedia('(prefers-color-scheme:dark)').matches);
const pres=[...document.querySelectorAll('pre.mermaid')];pres.forEach(p=>p.dataset.src=p.textContent);
async function draw(){
  btn.textContent=dark()?'☀️':'🌙';
  if(!window.mermaid)return;
  mermaid.initialize({startOnLoad:false,theme:dark()?'dark':'default',securityLevel:'loose',fontFamily:'inherit'});
  pres.forEach(p=>{p.removeAttribute('data-processed');p.textContent=p.dataset.src});
  try{await mermaid.run({nodes:pres})}catch(e){console.error(e)}
}
btn.onclick=()=>{const n=dark()?'light':'dark';root.dataset.theme=n;try{localStorage.setItem('theme',n)}catch(e){}draw()};
draw();
const bar=document.getElementById('bar');
addEventListener('scroll',()=>{const h=root.scrollHeight-innerHeight;bar.style.width=(h>0?scrollY/h*100:0)+'%'},{passive:true});
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)e.target.classList.add('in')}),{threshold:.06});
document.querySelectorAll('.rv').forEach(e=>io.observe(e));
const links=[...document.querySelectorAll('.links a')];
const so=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)links.forEach(a=>a.classList.toggle('on',a.hash==='#'+e.target.id))}),{rootMargin:'-40% 0px -55% 0px'});
document.querySelectorAll('main section').forEach(s=>so.observe(s));

const $=(s,e=document)=>e.querySelector(s),$$=(s,e=document)=>[...e.querySelectorAll(s)];
const reduce=matchMedia('(prefers-reduced-motion:reduce)').matches;
// reveal on scroll
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.12,rootMargin:'0px 0px -6% 0px'});
$$('.reveal').forEach(el=>io.observe(el));
// nav
const nav=$('#nav');const onS=()=>nav.classList.toggle('s',scrollY>40);addEventListener('scroll',onS,{passive:true});onS();
// gentle pointer tilt + soft scroll float on game visuals (no scroll rotation)
const ph=$$('.game-ph').map(el=>({el,imgs:[...el.children],y:0,px:0,py:0,tx:0,ty:0}));
addEventListener('pointermove',e=>{const x=e.clientX/innerWidth-.5,y=e.clientY/innerHeight-.5;ph.forEach(p=>{p.tx=x;p.ty=y})},{passive:true});
function tick(){ph.forEach(p=>{const r=p.el.getBoundingClientRect();if(r.bottom<-100||r.top>innerHeight+100)return;
const t=(r.top+r.height/2-innerHeight/2)/innerHeight;p.y+=(t-p.y)*.09;p.px+=(p.tx-p.px)*.07;p.py+=(p.ty-p.py)*.07;
p.el.style.transform=`rotateY(${p.px*7}deg) rotateX(${-p.py*5}deg)`;
p.imgs.forEach((im,i)=>{im.style.transform=`translateY(${(i%2?-1:1)*p.y*22}px)`})});requestAnimationFrame(tick)}
if(!reduce)tick();
// hero mascot tilt
const m=$('#mascot');if(m&&!reduce&&matchMedia('(hover:hover)').matches){addEventListener('pointermove',e=>{const x=e.clientX/innerWidth-.5,y=e.clientY/innerHeight-.5;m.style.transform=`rotateY(${x*5}deg) rotateX(${-y*4}deg)`})}
// video
const v=$('#vid');new IntersectionObserver(([e])=>{e.isIntersecting?v.play().catch(()=>{}):v.pause()},{threshold:.4}).observe(v);
$('#snd').onclick=()=>{v.muted=!v.muted;$('#snd').textContent=v.muted?'Sound off':'Sound on'};

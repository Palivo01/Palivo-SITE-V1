const WA='5571996754698';
const ANAMNESE='https://forms.zohopublic.com/Roteirizze/form/Anamnese/formperma/wH5jOCuFPOMempETkKO8yI7azF52WTNBIakCX9_cHEc';

document.querySelectorAll('[data-anamnese]').forEach(a=>{a.href=ANAMNESE;a.target='_blank';a.rel='noopener'});
const toggle=document.querySelector('.mobile-toggle'),menu=document.querySelector('.menu');toggle?.addEventListener('click',()=>menu.classList.toggle('open'));
menu?.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>menu.classList.remove('open')));

const fadeEls=[...document.querySelectorAll('.fade-up')];
fadeEls.forEach(el=>el.classList.add('reveal-ready'));
const reveal=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)e.target.classList.add('visible')}),{threshold:.12});
fadeEls.forEach(el=>reveal.observe(el));

const scroller=document.querySelector('.portfolio-scroller');
if(scroller){
  const originals=[...scroller.querySelectorAll('.portfolio-card')];
  for(let i=originals.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[originals[i],originals[j]]=[originals[j],originals[i]]}
  const track=document.createElement('div');track.className='portfolio-track';
  originals.forEach(card=>track.appendChild(card));
  // A segunda sequência mantém a passagem entre a última e a primeira sem corte.
  const copies=originals.map(card=>{
    const copy=card.cloneNode(true);copy.setAttribute('aria-hidden','true');
    copy.querySelectorAll('[id]').forEach(el=>el.removeAttribute('id'));
    track.appendChild(copy);return copy;
  });
  scroller.appendChild(track);
  const cards=[...originals,...copies];
  const motion=window.matchMedia('(prefers-reduced-motion: reduce)');
  let offset=0,cycle=0,last=0,activeAt=0;
  const heldPointers=new Map();
  let gesture=null;
  const paint=()=>{track.style.transform=`translate3d(${-offset}px,0,0)`};
  const shift=distance=>{
    if(cycle<=0)return;
    // O módulo positivo mantém as duas direções no mesmo loop, sem área vazia.
    offset=((offset+distance)%cycle+cycle)%cycle;paint();last=0;
  };
  const release=event=>{
    if(!heldPointers.delete(event.pointerId))return;
    gesture=null;
    if(heldPointers.size===1){const [id,p]=heldPointers.entries().next().value;gesture={id,startX:p.x,startY:p.y,lastX:p.x,axis:null}}
    last=0;
  };
  const releaseAll=()=>{heldPointers.clear();gesture=null;last=0};
  scroller.addEventListener('pointerdown',event=>{
    if(event.pointerType==='mouse'&&event.button!==0)return;
    heldPointers.set(event.pointerId,{x:event.clientX,y:event.clientY});last=0;
    gesture=heldPointers.size===1?{id:event.pointerId,startX:event.clientX,startY:event.clientY,lastX:event.clientX,axis:null}:null;
    try{scroller.setPointerCapture(event.pointerId)}catch{}
  });
  window.addEventListener('pointermove',event=>{
    if(!heldPointers.has(event.pointerId))return;
    heldPointers.set(event.pointerId,{x:event.clientX,y:event.clientY});
    if(event.pointerType==='mouse'&&event.buttons===0){release(event);return}
    if(!gesture||gesture.id!==event.pointerId||heldPointers.size!==1)return;
    const dx=event.clientX-gesture.startX,dy=event.clientY-gesture.startY;
    if(!gesture.axis){
      if(Math.max(Math.abs(dx),Math.abs(dy))<6)return;
      gesture.axis=Math.abs(dx)>Math.abs(dy)?'x':'y';
    }
    if(gesture.axis!=='x')return;
    event.preventDefault();shift(gesture.lastX-event.clientX);gesture.lastX=event.clientX;
  },{passive:false});
  window.addEventListener('pointerup',release);
  window.addEventListener('pointercancel',release);
  scroller.addEventListener('lostpointercapture',release);
  window.addEventListener('blur',releaseAll);
  document.addEventListener('visibilitychange',()=>{if(document.hidden)releaseAll()});
  scroller.addEventListener('contextmenu',event=>event.preventDefault());
  scroller.addEventListener('dragstart',event=>event.preventDefault());
  scroller.addEventListener('wheel',event=>{
    if(event.ctrlKey)return;
    const distance=event.shiftKey?event.deltaY:Math.abs(event.deltaX)>Math.abs(event.deltaY)?event.deltaX:0;
    if(!distance||cycle<=0)return;
    event.preventDefault();shift(distance*(event.deltaMode===1?16:event.deltaMode===2?scroller.clientWidth:1));
  },{passive:false});
  scroller.addEventListener('keydown',event=>{
    if(event.target!==scroller||!['ArrowLeft','ArrowRight'].includes(event.key))return;
    event.preventDefault();shift((event.key==='ArrowRight'?1:-1)*(originals[0]?.offsetWidth||scroller.clientWidth*.8));
  });
  const measure=()=>{
    cycle=originals.length&&copies.length?copies[0].offsetLeft-originals[0].offsetLeft:0;
    if(cycle>0){offset=((offset%cycle)+cycle)%cycle;paint()}
  };
  const setActive=()=>{
    const center=scroller.getBoundingClientRect().left+scroller.clientWidth/2;
    let best=null,dist=Infinity;
    cards.forEach(card=>{const r=card.getBoundingClientRect(),d=Math.abs(r.left+r.width/2-center);if(d<dist){dist=d;best=card}});
    cards.forEach(card=>card.classList.toggle('is-active',card===best));
  };
  measure();setActive();window.addEventListener('resize',measure);
  const animate=now=>{
    const elapsed=last?Math.min(now-last,64):0;last=now;
    if(!motion.matches&&!heldPointers.size&&cycle>0){offset=(offset+elapsed*.065)%cycle;paint()}
    if(now-activeAt>=150){activeAt=now;setActive()}
    requestAnimationFrame(animate);
  };
  // Segurar pausa, arrastar escolhe o trabalho e soltar retoma dali, sem salto.
  requestAnimationFrame(animate);
}

const form=document.querySelector('#projectForm');
if(form){
 const steps=[...form.querySelectorAll('.step')],progress=form.querySelector('.progress i');let current=0;const areas=[];const promo=new URLSearchParams(location.search).get('promo')||'';
 const show=n=>{steps.forEach((s,i)=>s.classList.toggle('active',i===n));progress.style.width=`${((n+1)/steps.length)*100}%`;window.scrollTo({top:Math.max(0,form.offsetTop-92),behavior:'smooth'})};
 const value=n=>form.elements[n]?.value?.trim()||'';
 form.querySelectorAll('[data-next]').forEach(b=>b.onclick=()=>{
   const req=[...steps[current].querySelectorAll('[required]')];
   const miss=req.find(x=>!x.value.trim());
   if(miss){
     if(miss.name==='areas'){
       const choices=steps[current].querySelector('.choices');
       choices?.classList.add('required-alert');
       setTimeout(()=>choices?.classList.remove('required-alert'),900);
       choices?.scrollIntoView({behavior:'smooth',block:'center'});
     }else{miss.focus()}
     return
   }
   current++;
   if(current===steps.length-1)review();
   show(current)
 });
 form.querySelectorAll('[data-prev]').forEach(b=>b.onclick=()=>{current=Math.max(0,current-1);show(current)});
 form.querySelectorAll('.choice').forEach(b=>b.onclick=()=>{const a=b.dataset.area;b.classList.toggle('active');const i=areas.indexOf(a);i>=0?areas.splice(i,1):areas.push(a);form.elements.areas.value=areas.join(', ')});
 function review(){document.querySelector('#review').innerHTML=`${promo?`<p><strong>Projeto:</strong> ${promo}</p>`:''}<p><strong>Nome:</strong> ${value('nome')}</p><p><strong>Celular:</strong> ${value('celular')}</p><p><strong>Cidade:</strong> ${value('cidade')}</p><p><strong>Tamanho:</strong> ${value('tamanho')}</p><p><strong>Estilo:</strong> ${value('estilo')}</p><p><strong>Região:</strong> ${value('areas')||'Não informada'}</p><p><strong>Ideia:</strong> ${value('ideia')}</p>`}
 form.addEventListener('submit',e=>{e.preventDefault();
 const allRequired=[...form.querySelectorAll('[required]')];
 const missing=allRequired.find(x=>!x.value.trim());
 if(missing){
   if(missing.name==='areas'){current=1;show(current);const choices=form.querySelector('.choices');choices?.classList.add('required-alert');setTimeout(()=>choices?.classList.remove('required-alert'),900)}
   else {const stepIndex=steps.findIndex(s=>s.contains(missing));if(stepIndex>=0){current=stepIndex;show(current);setTimeout(()=>missing.focus(),350)}}
   return
 }
 const msg=`Olá, Palivo! Quero solicitar um orçamento pelo site.\n\n${promo?`*Projeto:* ${promo}\n`:''}*Nome:* ${value('nome')}\n*Celular:* ${value('celular')}\n*Cidade:* ${value('cidade')}\n*Tamanho aproximado:* ${value('tamanho')}\n*Estilo:* ${value('estilo')}\n*Região do corpo:* ${value('areas')||'Não informada'}\n*Ideia / referência:* ${value('ideia')}\n\nVou enviar as imagens de referência nesta conversa.`;gtag('event','lead_whatsapp');location.href=`https://wa.me/${WA}?text=${encodeURIComponent(msg)}`});
}

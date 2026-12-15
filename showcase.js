function initShowcase(el,projects,art){
 const section=document.querySelector('.show'),pin=section.querySelector('.pin'),tabs=el('tabs'),visual=el('visual')
 const reduced=matchMedia('(prefers-reduced-motion: reduce)')
 const facts=[[[3,'Lesson formats'],[2,'Onboarding flows']],[[3,'Staff roles mapped'],[4,'Core interfaces']],[[8,'Core wireframes'],[10,'Usability tasks planned']]]
 const buttons=[...tabs.children]
 const covers=art.map((html,i)=>{
  const layer=document.createElement('span')
  layer.className='cover'
  layer.innerHTML=html
  layer.setAttribute('aria-hidden','true')
  visual.append(layer)
  return layer
 })
 let active=-1,frame,scrollFrame,span=0,origin=0
 function mark(){
  const b=buttons[active]
  tabs.style.setProperty('--offset',b.offsetTop+'px')
  tabs.style.setProperty('--length',b.offsetHeight+'px')
 }
 function render(i){
  if(i===active)return
  const direction=i>active?1:-1,first=active===-1
  active=i
  covers.forEach((layer,j)=>{
   layer.classList.toggle('visible',j===i)
   buttons[j].setAttribute('aria-pressed',j===i)
  })
  mark()
  const [id,name,category,desc]=projects[i]
  el('count').innerHTML='0'+(i+1)+' <small>/ 03</small>'
  el('copy').innerHTML='<small>'+category+'</small><h2>'+name+'</h2><p>'+desc+'</p><a href="'+id+'.html">View case study</a>'
  el('stat').innerHTML='<div class="figures">'+facts[i].map(([n,label])=>'<div><strong>'+n+'</strong><span>'+label+'</span></div>').join('')+'</div><a href="work.html" class="pill">View Projects</a>'
  cancelAnimationFrame(frame)
  if(first||reduced.matches)return
  const nums=[...el('stat').querySelectorAll('strong')],start=performance.now()
  function tick(now){
   const progress=Math.min(1,Math.max(0,(now-start)/850))
   nums.forEach((node,j)=>node.textContent=Math.round(facts[i][j][0]*(1-(1-progress)**2)))
   if(progress<1)frame=requestAnimationFrame(tick)
  }
  tick(start)
  for(const node of [el('copy'),el('count'),el('stat').firstChild]){
   node.getAnimations().forEach(a=>a.cancel())
   node.animate([{opacity:0,transform:'translateY('+direction*14+'px)'},{opacity:1,transform:'translateY(0)'}],{duration:480,easing:'cubic-bezier(.2,.75,.25,1)'})
  }
 }
 function sync(){
  scrollFrame=0
  if(span>0)render(Math.max(0,Math.min(2,Math.floor(3*(scrollY-origin)/span))))
 }
 function measure(){
  origin=section.getBoundingClientRect().top+scrollY
  span=pin.offsetHeight<=innerHeight+1&&getComputedStyle(pin).position==='sticky'?section.offsetHeight-pin.offsetHeight:0
  sync();mark()
 }
 function choose(i){
  if(span>0){
   window.scrollTo({top:origin+span*(i+.5)/3,behavior:'instant'})
  }
  render(i)
 }
 buttons.forEach((b,i)=>b.onclick=()=>choose(i))
 visual.onclick=()=>choose((active+1)%3)
 let x,y,swiped=false
 visual.addEventListener('touchstart',e=>{x=e.touches[0].clientX;y=e.touches[0].clientY;swiped=false},{passive:true})
 visual.addEventListener('touchend',e=>{
  const dx=e.changedTouches[0].clientX-x
  if(Math.abs(dx)>45&&Math.abs(dx)>Math.abs(e.changedTouches[0].clientY-y)){
   swiped=true;choose((active+(dx<0?1:2))%3)
  }
 },{passive:true})
 visual.addEventListener('click',e=>{if(swiped&&e.detail){swiped=false;e.stopImmediatePropagation()}},true)
 render(0);measure()
 addEventListener('scroll',()=>{if(!scrollFrame)scrollFrame=requestAnimationFrame(sync)},{passive:true})
 addEventListener('resize',measure)
 new ResizeObserver(measure).observe(document.body)
 document.fonts.ready.then(measure)
 reduced.addEventListener('change',measure)
}

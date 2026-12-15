(()=>{
 if(matchMedia('(prefers-reduced-motion: reduce)').matches)return
 const observer=new IntersectionObserver(entries=>{
  for(const {target,isIntersecting} of entries){
   if(!isIntersecting)continue
   observer.unobserve(target)
   target.animate([{opacity:0,transform:'translateY(18px)'},{opacity:1,transform:'none'}],{duration:580,easing:'cubic-bezier(.18,.75,.25,1)'})
   if(target.matches('.numbers')){
    for(const number of target.querySelectorAll('strong')){
     const end=Number(number.textContent)
     if(!Number.isFinite(end))continue
     const start=performance.now()
     function count(now){
      const t=Math.min(1,Math.max(0,(now-start)/800))
      number.textContent=Math.round(end*(1-(1-t)**3))
      if(t<1)requestAnimationFrame(count)
     }
     requestAnimationFrame(count)
    }
   }
  }
 },{threshold:.04})
 document.querySelectorAll('.project-facts, .numbers, .mount, .phones, article h2, article figure, .takeaways>div, .follow').forEach(node=>observer.observe(node))
})()

const pass=document.querySelector('#badge'),rope=pass.parentElement
let firstX=null,tilt=0,dragged=false
pass.onpointerdown=e=>{firstX=e.clientX;dragged=false;pass.setPointerCapture(e.pointerId)}
pass.onpointermove=e=>{
 if(firstX===null||Math.abs(e.clientX-firstX)<5&&!dragged)return
 dragged=true
 tilt=Math.max(-19,Math.min(19,(firstX-e.clientX)/5))
 rope.style.rotate=tilt+'deg'
}
pass.onlostpointercapture=()=>{
 firstX=null
 if(!dragged)return
 rope.style.rotate=''
 if(!matchMedia('(prefers-reduced-motion:reduce)').matches)
 rope.animate([tilt,-tilt*.55,tilt*.28,-tilt*.12,0].map(a=>({rotate:a+'deg',easing:'ease-in-out'})),1200)
}
pass.addEventListener('click',e=>{if(e.detail&&dragged)e.stopImmediatePropagation()},true)
const routes={work:'work.html',asha:'asha.html',drug:'drug.html',sprint:'sprint.html'}
function legacy(){const key=location.hash.slice(1);if(Object.hasOwn(routes,key))location.replace(routes[key])}
legacy();addEventListener('hashchange',legacy)

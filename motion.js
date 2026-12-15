(()=>{
const reduced=matchMedia('(prefers-reduced-motion: reduce)')
const cards=document.querySelectorAll('.projects button')
if(cards.length){
 cards.forEach((card,i)=>{
  const art=card.firstElementChild.outerHTML
  const [,name,,description]=projects[i]
  card.innerHTML='<span class="cardIntro"><strong>'+name+'</strong>'+description+'</span><span class="peek" aria-hidden="true">↗</span>'
  for(let j=0;j<10;j++){
   let slat=document.createElement('span')
   slat.className='slat'
   slat.style.setProperty('--i',j)
   slat.setAttribute('aria-hidden','true')
   slat.innerHTML='<span class="reveal">'+art+'<span class="legend"><strong>'+name+'</strong><span>View case study ↗</span></span></span>'
   card.append(slat)
  }
  card.onpointerenter=e=>{if(e.pointerType==='mouse')card.classList.add('open')}
  card.onpointerleave=()=>card.classList.remove('open')
  card.onpointerdown=e=>{if(e.pointerType==='touch')card.classList.add('open')}
  card.onclick=e=>{card.classList.add('open');setTimeout(()=>location.assign(projects[i][0]+'.html'),e.pointerType==='touch'&&!reduced.matches?480:0)}
 })
 return
}
const table=el('table')
const objects=[...table.children]
const note=document.createElement('aside')
note.id='note'
note.setAttribute('aria-live','polite')
table.append(note)
let layer=1
function hint(){
 note.innerHTML='Select an object to learn about it. Drag the pieces to arrange my desk.'
 note.classList.remove('selected')
}
hint()
const positions=[[29,24,12],[43,6,18],[11,16,8],[65,49,8],[32,58,11],[48,58,12]]
const notes=['A little greenery beside my screen, and a reminder to take a break.','I prototype in Figma and Framer, then check the details with developers.','My rubber duck gets the first walkthrough of a tricky design problem.','A matcha break between prototypes and design reviews.','For deep focus when I’m working through an interaction.','I sketch each step, from the first tap to the final decision.']
objects.forEach((b,i)=>{
 const [x,y,w]=positions[i]
 b.style.left=x+'%';b.style.top=y+'%';b.style.width=w+'%'
 b.dataset.initial=b.style.cssText
 const select=()=>{
  note.classList.add('selected')
  note.innerHTML='<button aria-label="Close note">×</button><b>'+b.ariaLabel+'</b>'+notes[i]
  note.firstChild.onclick=hint
  b.style.zIndex=++layer
 }
 let origin
 function move(x,y){
  b.style.left=100*Math.max(0,Math.min(table.clientWidth-b.offsetWidth,x))/table.clientWidth+'%'
  b.style.top=100*Math.max(0,Math.min(table.clientHeight-b.offsetHeight,y))/table.clientHeight+'%'
 }
 b.onpointerdown=e=>{
  b.setPointerCapture(e.pointerId)
  origin=[e.clientX-b.offsetLeft,e.clientY-b.offsetTop]
  select()
 }
 b.onpointermove=e=>{if(origin)move(e.clientX-origin[0],e.clientY-origin[1])}
 b.onlostpointercapture=()=>origin=null
 b.onclick=e=>{if(!e.detail)select()}
 b.onkeydown=e=>{
  const delta={ArrowUp:[0,-10],ArrowDown:[0,10],ArrowLeft:[-10,0],ArrowRight:[10,0]}[e.key]
  if(delta){e.preventDefault();select();move(b.offsetLeft+delta[0],b.offsetTop+delta[1])}
 }
})
el('reset').onclick=()=>{objects.forEach(b=>b.style.cssText=b.dataset.initial);hint()}
const album=document.querySelector('.album')
const memories=[
 ['48 hours at a hackathon','At the Google Girl Hackathon, I turned wireframes into a healthcare prototype in two days.'],
 ['Design on campus','At Kalakriti Club, I worked with the creative team on visual ideas for college events.'],
 ['Learning by doing','Between engineering classes, I explored user experience through the Google UX Design Certificate.'],
 ['From code to design','Studying computer science taught me to trace how a feature works. Now I also ask how it feels to use.']
]
const photo=i=>'<span class="photo p'+i+'" aria-hidden="true"></span>'
function page(i){
 return '<span class="albumPage '+(i%2?'right':'left')+'">'+photo(i)+'<b>'+memories[i][0]+'</b><span>'+memories[i][1]+'</span><small>0'+(i+1)+'</small></span>'
}
let current=0,busy=false
function draw(){
 album.innerHTML=page(current)+page(current+1)
 el('number').textContent=(current/2+1)+' / 2'
 busy=false
}
function turn(dir){
 if(busy)return
 busy=true
 const prev=current
 current=2-current
 if(reduced.matches)return draw()
 const leaf=document.createElement('span')
 leaf.className='leaf'
 leaf.setAttribute('aria-hidden','true')
 leaf.innerHTML=page(dir>0?prev+1:current+1)+page(dir>0?current:prev)
 album.children[dir>0?1:0].outerHTML=page(dir>0?current+1:current)
 album.append(leaf)
 const flip=leaf.animate([{transform:'rotateY(0deg)'},{transform:'rotateY(-180deg)'}],{duration:790,easing:'cubic-bezier(.35,.06,.21,1)',direction:dir>0?'normal':'reverse',fill:'forwards'})
 flip.finished.then(draw,draw)
}
draw()
el('prev').onclick=()=>turn(-1)
el('next').onclick=()=>turn(1)
let start
album.onpointerdown=e=>{start=e.clientX;album.setPointerCapture(e.pointerId)}
album.onpointercancel=()=>start=null
album.onpointerup=e=>{
 if(start==null)return
 const r=album.getBoundingClientRect()
 turn(Math.abs(start-e.clientX)>22?Math.sign(start-e.clientX):e.clientX<r.left+r.width/2?-1:1)
 start=null
}
const prints=document.querySelector('.prints')
prints.innerHTML=[1,3,4,0,2].map((i,k)=>'<button aria-pressed="false" style="--tilt:'+[-5,3,-2,5,-6][k]+'deg;--lift:'+ [14,28,0,22,10][k]+'%" aria-label="'+(i===4?'From computer science to product design':memories[i][0])+'">'+(i===4?'Computer science<br>to product design':photo(i))+'</button>').join('')
for(const b of prints.children)b.onclick=()=>{
 const state=b.ariaPressed==='true'
 for(const other of prints.children)other.ariaPressed='false'
 b.ariaPressed=String(!state)
}
})()

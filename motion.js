export function start({shots,thumb,catalog,show,calm,createPreview}){
const $=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)]
const gs=window.gsap,st=window.ScrollTrigger,animate=gs&&st&&!calm

const products=thumb.map((src,i)=>({src,title:catalog[i][0],kind:catalog[i][1],url:'editor.html?add='+i}))

const previews=['거실','홈 오피스','라운지']
const tabs=all('.plan-tabs button'),board=$('.plan-board')
let active=-1,slide=-1,draw,phase=.5,entry={v:0},lenis,roomTrigger,shelfTrigger
function updateScene(){draw?.(active,phase,entry.v)}
function selectRoom(i){
 if(active===i)return
 const direction=i<active?-1:1
 active=i
 const title=$('.room-title h1'),caption=$('.room-title p')
 title.textContent=['LIVING ROOM','HOME OFFICE','LOUNGE'][i]
 caption.textContent=['함께 쉬는 거실, 소파부터 놓아보세요.','집중이 잘되는 책상 자리를 찾아보세요.','책장을 곁에 두고 나만의 독서 공간을 꾸며보세요.'][i]
 if(animate){
  gs.fromTo(title,{yPercent:direction*72,opacity:0,scale:.88},{yPercent:0,opacity:1,scale:1,duration:.68,ease:'power3.out',overwrite:true})
  gs.fromTo(caption,{opacity:0,y:14},{opacity:1,y:0,duration:.5,delay:.1,overwrite:true})
 }
 tabs.forEach((button,j)=>button.setAttribute('aria-pressed',String(i===j)))
 const image=$('#plan-image');image.src=shots[i];image.alt=previews[i]+' 3D 배치'
 $('.plan-start').href='editor.html?layout='+i
 board.dataset.room=i
 $('#scene-count').textContent='0'+(i+1)+' / 03'
 if(animate){
  gs.killTweensOf(entry);entry.v=0
  gs.to(entry,{v:1,duration:.94,ease:'power1.out',onUpdate:updateScene})
  gs.fromTo('.plan-floor',{opacity:.2,scale:.88},{opacity:1,scale:1,duration:.48,overwrite:true})
  gs.fromTo('.echo div',{scale:1},{scale:j=>1-j%7*.048,stagger:.016,duration:.48,overwrite:true})
 }
}
const featured=[0,6,4,7],shelf=$('#reel')
for(const i of featured){
 const p=products[i],a=document.createElement('a')
 a.dataset.order=String(featured.indexOf(i)+1).padStart(2,'0');a.href=p.url;a.target='_blank';a.rel='noopener'
 a.innerHTML='<img draggable="false" alt="" src="'+p.src+'"><div><b>'+p.title+'</b><span>'+p.kind+' · '+catalog[i].slice(2).join(' × ')+' cm</span><strong>내 방에 놓기 ↗</strong></div>'
 shelf.append(a)
}
const cards=all('#reel a')
function displaySlide(n){
 if(n===slide)return
 slide=n
 $('#showcase').dataset.feature=n
 $('#shelf-count').textContent='0'+(n+1)+' / 04'
 cards.forEach((a,j)=>{
  a.inert=n!==j
  if(animate){
   gs.to(a,{xPercent:110*(j-n),rotate:(j-n)*7,scale:n===j?1:.75,opacity:n===j?1:0,duration:.62,overwrite:true,ease:'power3.out'})
   if(j===n)gs.fromTo(a.querySelector('img'),{scale:.68,y:28},{scale:1,y:0,overwrite:true,duration:.72,ease:'back.out(1.25)'})
  }else a.hidden=n!==j
 })
 $('#shelf-progress').style.transform='scaleX('+((n+1)/4)+')'
}
function jump(trigger,n,count,action){
 if(trigger){
  const y=trigger.start+(trigger.end-trigger.start)*((n+.5)/count)
  if(lenis)lenis.scrollTo(y,{immediate:true});else window.scrollTo({top:y,behavior:'instant'})
  st.update()
 }
 action(n)
}
const go=n=>jump(shelfTrigger,(n+4)%4,4,displaySlide)
tabs.forEach((b,i)=>b.onclick=()=>jump(roomTrigger,i,3,selectRoom))
$('#shelf-left').onclick=()=>go(slide-1)
$('#shelf-right').onclick=()=>go(slide+1)
function swipe(el,fn){
 let start=null,skip=false
 el.addEventListener('pointerdown',e=>{if(e.button||e.target.closest('button'))return;start=[e.clientX,e.clientY];skip=false})
 el.addEventListener('pointermove',e=>{if(start&&Math.abs(e.clientX-start[0])>14){el.setPointerCapture(e.pointerId);skip=true}})
 el.addEventListener('pointercancel',()=>start=null)
 el.addEventListener('pointerup',e=>{
 if(!start)return
 const x=e.clientX-start[0],y=e.clientY-start[1];start=null
 if(Math.abs(x)>36&&Math.abs(x)>Math.abs(y)){skip=true;fn(x<0?1:-1)}
 setTimeout(()=>skip=false,0)
 })
 el.addEventListener('click',e=>{if(skip){e.preventDefault();skip=false}},true)
 el.addEventListener('keydown',e=>{if(['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();fn(e.key==='ArrowRight'?1:-1)}})
}
swipe(shelf,d=>go(slide+d))
swipe(board,d=>tabs[(active+d+3)%3].click())
selectRoom(0);displaySlide(0)
const pointer=$('#pointer')
if(matchMedia('(pointer:fine)').matches&&!calm){
window.addEventListener('pointermove',e=>{
pointer.style.transform='translate3d('+e.clientX+'px,'+e.clientY+'px,0)'
pointer.style.opacity=1
const over=!!e.target.closest('#reel a img')
pointer.classList.toggle('over',over);pointer.textContent=over?'VIEW MORE':''},{passive:true})
document.addEventListener('mouseleave',()=>pointer.style.opacity=0)}
for(let i=0;i<38;i++){const b=document.createElement('b'),s=3+(i*13%21);b.style.cssText='left:'+((i*31)%97)+'%;top:'+((i*43)%95)+'%;width:'+s+'px;height:'+s+'px;animation-delay:-'+i*.7+'s;opacity:'+(i%4?'.4':'1');$('#particles').append(b)}
const menu=$('#menu'),nav=$('#navigation'),mobile=matchMedia('(max-width:900px)')
function toggle(open){
 menu.setAttribute('aria-expanded',String(open))
 menu.setAttribute('aria-label',open?'메뉴 접기':'메뉴 펼치기')
 nav.inert=!open
}
const reset=()=>toggle(!mobile.matches)
reset()
mobile.addEventListener('change',reset)
menu.onclick=()=>toggle(nav.inert)
document.querySelector(".rail").onclick=nav.onclick=()=>{if(mobile.matches)toggle(false)}
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!nav.inert){toggle(false);menu.focus()}})
if(!animate){document.body.classList.add('static');return}
gs.registerPlugin(st)
if(window.Lenis){
lenis=new Lenis({lerp:.115,smoothWheel:true,anchors:true})
lenis.on('scroll',st.update);gs.ticker.add(t=>lenis.raf(t*1000))
}

try{draw=createPreview($('.plan-floor'));updateScene()}catch(e){draw=null}
const offset=()=> 'top '+$('header').offsetHeight
roomTrigger=st.create({trigger:'.plan-run',start:offset,end:'bottom bottom',onUpdate:s=>{
 const raw=s.progress*3,n=Math.min(2,Math.floor(raw))
 phase=raw-n;selectRoom(n)
 if(!gs.isTweening(entry))updateScene()
}})
shelfTrigger=st.create({trigger:'#showcase',start:offset,end:'bottom bottom',onUpdate:s=>displaySlide(Math.min(3,Math.floor(s.progress*4)))})
gs.from('#scene-count,.room-links',{opacity:0,y:26,stagger:.095,duration:.6})
gs.to('.plan-board',{scale:.95,scrollTrigger:{trigger:'.plan-run',start:'bottom 100%',end:'bottom 25%',scrub:true}})
const seq=gs.timeline({scrollTrigger:{trigger:'#words',start:'top top',end:'bottom bottom',scrub:.55}})
all('.word').forEach((el,i)=>{
 const halves=el.querySelectorAll('span'),caption=el.querySelector('p'),sign=i<2?1:-1,pos=i%2?'y':'x',gap=i%2?50:44
 seq.fromTo(el,{[pos]:sign*110+(i%2?'vh':'vw'),opacity:1},{[pos]:0,duration:1,ease:'power3.out'})
 .to(halves[0],{y:-gap,duration:.55},'>').to(halves[1],{y:gap,duration:.55},'<')
 .fromTo(caption,{clipPath:'inset(0 50%)'},{clipPath:'inset(0 0%)',duration:.52},'<')
 .to(el,{[i%2?'x':'y']:-sign*115+(i%2?'vw':'vh'),opacity:0,duration:.9,ease:'power2.in'},'+=.75')
})
gs.from('.flip',{y:100,opacity:0,duration:.85,stagger:.12,scrollTrigger:{trigger:'#blocks',start:'top 78%'}})
gs.from('.intro>*',{y:36,opacity:0,duration:.7,stagger:.08,scrollTrigger:{trigger:'#hero',start:'top 72%'}})
gs.from('#stage',{scale:.78,opacity:0,scrollTrigger:{trigger:'#hero',start:'top 95%',end:'top 25%',scrub:.6}})
gs.from('.card',{y:64,opacity:0,stagger:.08,scrollTrigger:{trigger:'#cards',start:'top 90%'}})
st.create({trigger:'#ideas',start:()=> 'top '+document.querySelector("header").offsetHeight,end:'bottom bottom',onUpdate:s=>show(Math.min(2,Math.floor(s.progress*3)))})
all('details').forEach(d=>{d.ontoggle=()=>st.refresh();gs.from(d,{opacity:0,y:28,scrollTrigger:{trigger:d,start:'top 95%'}})})
document.fonts.ready.then(()=>st.refresh())
}







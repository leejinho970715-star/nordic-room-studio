export function start({shots,thumb,catalog,show,calm}){
const $=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)]
const gs=window.gsap,st=window.ScrollTrigger,animate=gs&&st&&!calm
const colors=['#e6f4ff','#ffda00','#c3e5fb','#fff2bc','#f5f5f5','#a4dcff','#ffe875','#e6f4ff','#ffe991','#dcefff']
const products=thumb.map((src,i)=>({src,title:catalog[i][0],kind:catalog[i][1],url:'editor.html?add='+i}))
const rooms=shots.map((src,i)=>({src,title:['Living room','Home office','Lounge'][i],kind:['함께 쉬는 거실','창가의 홈 오피스','책이 있는 라운지'][i],url:'editor.html?layout='+i}))
const list=[rooms[0],products[0],products[1],products[2],rooms[1],products[6],products[4],products[5],products[3],rooms[2]]
const poster=(p,i,tag)=>{let el=document.createElement(tag);el.className='poster';el.style.setProperty('--base',colors[i]);let img=new Image();img.src=p.src;img.alt=p.kind;el.append(img);if(tag==='a'){el.href=p.url;el.target='_blank';el.rel='noopener';el.setAttribute('aria-label',p.kind+' 편집기에서 보기')}return el}
list.forEach((p,i)=>$('#reel').append(poster(p,i,'a')))
for(let i of [1,4,7,5,0,6,9,2,3])$('#mosaic').append(poster(list[i],i,'div'))
const pointer=$('#pointer')
if(matchMedia('(pointer:fine)').matches&&!calm){
window.addEventListener('pointermove',e=>{
pointer.style.transform='translate3d('+e.clientX+'px,'+e.clientY+'px,0)'
pointer.style.opacity=1
const over=!!e.target.closest('#reel a')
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
const lenis=new Lenis({lerp:.115,smoothWheel:true,anchors:true,prevent:el=>el.id==='cards'})
lenis.on('scroll',st.update);gs.ticker.add(t=>lenis.raf(t*1000))
}
const intro=gs.timeline()
intro.fromTo('.flash',{scaleY:0},{scaleY:.42,duration:.32,ease:'power2.out'})
.to('.flash',{scaleY:0,duration:.35,ease:'power2.in'})
.from('.echo',{y:i=>(i?-.32:.32)*$('.opening').offsetHeight,duration:.62,ease:'power3.inOut'},.23)
.fromTo('.echo div',{scale:1},{scale:i=>1-(i%7)*.048,duration:.48,ease:'power2.out'},.66)
.fromTo('.opening h1',{opacity:0,scaleX:.32},{opacity:1,scaleX:1,duration:.76,ease:'power3.inOut'},.52)
gs.to('.echo div',{y:i=>(i<7?-1:1)*i%7*$('.echo').offsetHeight/11,scrollTrigger:{trigger:'.opening',start:'top '+$('header').offsetHeight,end:'25% top',scrub:true}})
const slides=all('#reel a'),reel=$('#reel'),legend=$('.legend')
let current=-1
function choose(i){
if(i===current)return
const dir=i>current?1:-1;current=i
slides.forEach((a,j)=>{a.style.opacity=j===i?1:.26;a.tabIndex=j===i?0:-1})
$('#kind').textContent=list[i].kind;$('#title').textContent=list[i].title
gs.fromTo(legend.children,{y:dir*28,opacity:0},{y:0,opacity:1,overwrite:true,duration:.32,stagger:.045})
}
const gallery=gs.timeline({scrollTrigger:{trigger:'#showcase',start:'top top',end:'bottom bottom',scrub:.5,invalidateOnRefresh:true}})
gallery.to('#mosaic',{rotation:0,duration:.8,ease:'power2.inOut'})
.to('.pitch',{autoAlpha:0,scale:.75,duration:.5},.52)
.to('#mosaic',{scale:.75,opacity:0,duration:.55},.8)
.fromTo(reel,{autoAlpha:0},{autoAlpha:1,duration:.35},1)
.to(legend,{opacity:1,duration:.25},1.25)
.to(reel,{y:()=>-(slides[1].offsetTop-slides[0].offsetTop)*(slides.length-1),duration:7,ease:'none',onUpdate:()=>{let step=slides[1].offsetTop-slides[0].offsetTop;choose(Math.min(9,Math.max(0,Math.round(-gs.getProperty(reel,'y')/step))))}},1.6)
.to([reel,legend],{autoAlpha:0,duration:.5},9)
choose(0)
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





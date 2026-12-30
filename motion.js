export function start({shots,thumb,catalog,show,calm}){
const $=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)]
const gs=window.gsap,st=window.ScrollTrigger,animate=gs&&st&&!calm
const colors=['#e6f4ff','#ffda00','#c3e5fb','#fff2bc','#f5f5f5','#a4dcff','#ffe875','#e6f4ff','#ffe991','#dcefff']
const products=thumb.map((src,i)=>({src,title:catalog[i][0],kind:catalog[i][1],url:'editor.html?add='+i}))

const previews=['거실','홈 오피스','라운지']
const tabs=all('.plan-tabs button')
tabs.forEach((b,i)=>b.onclick=()=>{
 tabs.forEach((button,j)=>button.setAttribute('aria-pressed',String(i===j)))
 const image=$('#plan-image');image.src=shots[i];image.alt=previews[i]+' 3D 배치'
 $('.plan-start').href='editor.html?layout='+i
 $('.plan-board').dataset.room=i
 if(animate)gs.fromTo(image,{opacity:.25,y:14},{opacity:1,y:0,duration:.42,overwrite:true})
})
for(const i of [0,6,4,7]){
 const p=products[i],a=document.createElement('a')
 a.href=p.url;a.target='_blank';a.rel='noopener'
 a.innerHTML='<img alt="" src="'+p.src+'"><div><b>'+p.title+'</b><span>'+p.kind+' ↗</span></div>'
 $('#reel').append(a)
}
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
const lenis=new Lenis({lerp:.115,smoothWheel:true,anchors:true})
lenis.on('scroll',st.update);gs.ticker.add(t=>lenis.raf(t*1000))
}

gs.from('.plan-copy>*',{opacity:0,y:22,stagger:.085,duration:.55})
gs.from('.plan-floor',{y:38,opacity:0,scale:.89,duration:.85,ease:'power3.out'})
gs.fromTo('.echo div',{scale:1,y:0},{scale:i=>1-i%7*.048,y:i=>(i<7?1:-1)*(i%7)*2,stagger:.025,duration:.65})
gs.to('.plan-floor',{yPercent:-7,scrollTrigger:{trigger:'.opening',start:'top top',end:'bottom top',scrub:true}})
gs.from('#reel a',{y:36,opacity:0,stagger:.12,duration:.6,scrollTrigger:{trigger:'#showcase',start:'top 85%'}})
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







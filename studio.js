import {makePerson} from './person.js'
import {saveView} from './export-view.js?v=2'
import * as T from './three.js?v=r160-full'
const $=s=>document.querySelector(s),G=()=>new T.Group(), urls=["https://www.ikea.com/kr/ko/p/klippan-2-seat-sofa-vissle-grey-s49010615/","https://www.ikea.com/kr/ko/p/poaeng-armchair-black-grann-black-s29625219/","https://www.ikea.com/kr/ko/p/lack-coffee-table-white-70449906/","https://www.ikea.com/kr/ko/p/lack-side-table-white-10449909/","https://www.ikea.com/kr/ko/p/billy-bookcase-white-00522047/","https://www.ikea.com/kr/ko/p/kallax-shelving-unit-white-70351886/","https://www.ikea.com/kr/ko/p/micke-desk-black-brown-00354275/"]
const catalog=[['KLIPPAN','클리판 2인용소파',180,88,66],['POÄNG','포엥 암체어',68,82,100],['LACK','라크 커피테이블',90,55,45],['LACK','라크 보조테이블',55,55,45],['BILLY','빌리 책장',80,28,202],['KALLAX','칼락스 선반유닛',76.5,39,76.5],['MICKE','미케 책상',105,50,75]]
urls.push(...["https://www.ikea.com/kr/ko/p/tarva-bed-frame-pine-20354463/","https://www.ikea.com/kr/ko/p/mammut-childrens-stool-in-outdoor-pink-90581985/","https://www.ikea.com/kr/ko/p/lisabo-table-black-ash-veneer-30382451/","https://www.ikea.com/kr/ko/p/alex-drawer-unit-white-40473549/","https://www.ikea.com/kr/ko/p/kullen-chest-of-2-drawers-white-70355728/","https://www.ikea.com/kr/ko/p/raskog-trolley-white-40586792/","https://www.ikea.com/kr/ko/p/kleppstad-wardrobe-with-2-doors-white-10437237/","https://www.ikea.com/kr/ko/p/nordkisa-bedside-table-bamboo-40447678/"])
catalog.push(['TARVA','타르바 침대',98,209,92],['MAMMUT','맘무트 스툴',35,35,30],['LISABO','리사보 식탁',140,78,74],['ALEX','알렉스 서랍유닛',36,58,70],['KULLEN','쿨렌 2칸 서랍장',35,40,49],['RÅSKOG','로스코그 트롤리',38,28,61],['KLEPPSTAD','클렙스타드 옷장',79,55,176],['NORDKISA','노르드키사 협탁',40,40,67])
const groups=['전체','소파·의자','테이블·책상','책장·선반','수납·옷장','침대·협탁'],categories=[1,1,2,2,3,3,2,5,1,2,4,4,4,4,5]
function extra(k,g,w,d,h){
const pine=0xe1b57f,B=(...a)=>box(g,...a),legs=(color,height,t=4)=>{for(let x of [-1,1])for(let z of [-1,1])B(color,x*(w-t)/2,height/2,z*(d-t)/2,t,height,t)}
if(k===7){
legs(pine,32);B(pine,0,25,0,w,14,d)
for(let x of [-47,47])B(pine,x,60,-102,4,64,5)
for(let y of [55,71,87])B(pine,0,y,-102,92,10,3)
B(white,0,38,0,91,16,200,4);B(0x7babc9,0,46,30,94,10,142,4);B(white,0,50,-72,65,12,38,5);B(blue,0,51,74,94,3,36,1)
}else if(k===8){
for(let i=0;i<3;i++){let a=i*2.094;let m=cyl(g,0xed95ae,12*Math.cos(a),13,12*Math.sin(a),3,27,4);m.rotation.z=.19*Math.cos(a);m.rotation.x=-.19*Math.sin(a)}
cyl(g,0xffadc5,0,28,0,15,4)
}else if(k===9){
B(ink,0,72,0,w,4,d,2);for(let x of [-61,61])for(let z of [-30,30])cyl(g,ink,x,35,z,4,70,2).rotation.z=x*.001
}else if(k===10||k===11){
B(white,0,h/2,-1,w,h,d-2)
let n=k===10?5:2
for(let j=0;j<n;j++){let y=h*(j+.5)/n;B(white,0,y,d/2-1,w-1,h/n-1,2);B(0x645e54,0,y+h/n/2-1.6,d/2,k===10?12:w-2,1.7,.3)}
}else if(k===12){
for(let x of [-16,16])for(let z of [-11,11]){orb(g,ink,x,2,z,2,2,2);cyl(g,white,x,31,z,1,55)}
for(let y of [7,30,53]){B(white,0,y,0,w,2,d);for(let s of [-1,1]){B(white,0,y+4,s*13,w,8,2,1);B(white,s*18,y+4,0,2,8,d,1)}}
}else if(k===13){
B(white,0,88,-1,w,h,d-2);for(let s of [-1,1]){B(white,s*19.75,90,26.5,39,172,2);B(0xb9b5b0,s*3,90,27.5,1,16,1)}
}else{
legs(pine,67,3);for(let y of [10,46,66])B(pine,0,y,0,40,2,40)
B(pine,0,54,0,36,14,38);B(0x96643b,0,60,19,9,2,1)
}}
const presets=[[[0,36,-116,0],[2,40,2,0],[4,-159,-159,0],[1,-153,62,1],[5,176,-53,3]],[[6,-48,-141,0],[10,37,-140,0],[4,117,-157,0],[1,-48,-52,0],[12,-145,-130,0],[5,-184,56,1],[9,88,95,0],[8,100,23,0]],[[0,-165,20,1],[3,-170,-114,0],[4,160,-159,0],[5,65,-153,0],[2,-44,24,1]]]
const CM2_PER_PYEONG=4000000/121
const scene=new T.Scene(),camera=new T.OrthographicCamera(-1,1,1,-1,1,3000),renderer=new T.WebGLRenderer({antialias:true,alpha:true,preserveDrawingBuffer:true})
renderer.shadowMap.enabled=true;renderer.shadowMap.type=T.PCFSoftShadowMap
const canvas=renderer.domElement;$('#world').append(canvas);const editor=document.body.classList.contains('editing')
const light=new T.DirectionalLight(0xfff4de,2.15);light.position.set(180,550,330);light.castShadow=true
Object.assign(light.shadow.camera,{left:-590,right:590,bottom:-590,top:590,near:1,far:1600});light.shadow.mapSize.set(2048,2048);light.shadow.normalBias=.65;light.shadow.bias=-.00012
scene.add(new T.HemisphereLight(0xffffff,0xf6e7df,1.95),light)
let room=G(),models=[],angle=.64,zoom=1,top=false,selected=-1,history=[],future=[],pending=null,view=0,drag,anim=false
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches, tween=window.gsap&&!calm
const cache=new Map(),wood=0xca925d,white=0xfaf8f1,blue=0x155994,ink=0x262328,gold=0xffbc0b
function mesh(g,geo,col,x,y,z){if(!cache.has(col))cache.set(col,new T.MeshStandardMaterial({color:col,roughness:.86}))
let m=new T.Mesh(geo,cache.get(col));m.position.set(x,y,z);m.castShadow=m.receiveShadow=true;g.add(m);return m}
const cube=new T.BoxGeometry(),ball=new T.SphereGeometry(1,18,14)
function box(g,c,x,y,z,w,h,d,r=0){
if(!r){let m=mesh(g,cube,c,x,y,z);m.scale.set(w,h,d);return m}
let key=[w,h,d,r].join();if(!cache.has(key)){let geo=new T.BoxGeometry(w,h,d,8,8,8),p=geo.attributes.position,v=new T.Vector3(),q=v.clone(),a=new T.Vector3(w/2-r,h/2-r,d/2-r)
for(let i=0;i<p.count;i++){v.fromBufferAttribute(p,i);q.copy(v).clamp(a.clone().negate(),a);v.sub(q).normalize().multiplyScalar(r).add(q);p.setXYZ(i,...v.toArray())}geo.computeVertexNormals();cache.set(key,geo)}
return mesh(g,cache.get(key),c,x,y,z)}
function orb(g,c,x,y,z,w,h,d){let m=mesh(g,ball,c,x,y,z);m.scale.set(w,h,d);return m}
function cylinder(r,b,h){const id="c"+[r,b,h].join();if(!cache.has(id))cache.set(id,new T.CylinderGeometry(r,b,h,32));return cache.get(id)}
function cyl(g,c,x,y,z,r,h,b=r){return mesh(g,cylinder(r,b,h),c,x,y,z)}
function plant(g,x,y,z,s){let a=G();a.position.set(x,y,z);a.scale.setScalar(s);g.add(a);cyl(a,0xb75c39,0,13,0,16,26,12);cyl(a,0x584432,0,26,0,15,1)
for(let i=0;i<13;i++){let t=i*2.4,r=12+i%4*3,h=32+i*2.7,m=orb(a,[0x426b39,0x235d41,0x6e9237][i%3],r*Math.cos(t),h,r*Math.sin(t),6,23,8);m.rotation.z=-.88+i*.046;m.rotation.order='YXZ';m.rotation.y=-t;box(a,0x446335,Math.cos(t)*r*.45,h/2+12,Math.sin(t)*r*.45,1,h-18,1)}}
function books(g,x,y,z,n){for(let i=0;i<n;i++){let h=17+i*7%10;box(g,[blue,0xf9c725,0xf2eae1,0xb45635,0x305346][i%5],x+4*i,y+h/2,z,3.9,h,18)}}
function model(k,decor=true){
let g=G(),[,name,w,d,h]=catalog[k],l=w/2,b=d/2
if(k>=7)extra(k,g,w,d,h)
else if(k===0){let c=0x858586
for(let x of [-78,78])for(let z of [-32,32])cyl(g,ink,x,6,z,3,12)
box(g,c,0,20,0,180,23,87,4);box(g,c,0,45,-33,180,42,22,5)
for(let x of [-80,80])box(g,c,x,45,7,20,42,74,5)
box(g,0x979696,0,37,10,140,14,67,5)
if(decor)for(let x of [-52,51]){let m=box(g,x<0?gold:blue,x,61,-4,39,39,15,7);m.rotation.x=-.28;m.rotation.z=x*.004}
}else if(k===1){
for(let x of [-31,31]){
box(g,ink,x,2,1,5,4,72,1);box(g,ink,x,28,26,5,55,5,2).rotation.x=.24;box(g,ink,x,55,4,5,4,54,1);box(g,ink,x,64,-23,5,73,5,1).rotation.x=-.34}
box(g,0x353333,0,37,5,57,12,64,5).rotation.x=-.14;box(g,0x343333,0,66,-24,57,68,13,5).rotation.x=-.34;box(g,ink,0,90,-27,51,19,13,5).rotation.x=-.34
}else if(k<4){box(g,white,0,h-2,0,w,4,d)
for(let x of [3-l,l-3])for(let z of [3-b,b-3])box(g,white,x,20.5,z,5,41,5)
if(k===2)box(g,white,0,16,0,79,2,54)
if(decor){cyl(g,0x946436,5,46,0,18,2);cyl(g,blue,0,52,0,5,10,4);cyl(g,white,14,51,4,4,8)}
}else if(k<6){let t=k===4?2:3.5
for(let x of [-1,1])box(g,white,x*(l-t/2),h/2,0,t,h,d)
if(k===4)box(g,0xe0dace,0,h/2,-b+.6,w-3,h,1)
else box(g,white,0,h/2,0,1.5,h,d)
let n=k===4?6:2
for(let j=0;j<=n;j++){let y=t/2+(h-t)*j/n;box(g,white,0,y,0,w-2*t,t,d)
if(j<n&&decor){books(g,5-l,y+t/2,1,6+j%3);if(j%2)box(g,0xc89962,18,y+10,0,30,18,22);else orb(g,j?gold:blue,18,y+9,0,9,9,9)}}
if(decor)plant(g,0,h,0,.55)
}else{let c=0x3b2924;box(g,c,0,73,0,w,4,d);box(g,c,32,36,0,39,72,d)
for(let y of [32,65])box(g,0x513d36,32,y,25,38,y===32?59:9,1);box(g,c,-19,66,0,64,11,d)
for(let z of [-22,22])box(g,ink,-50,36,z,3,72,3)
box(g,ink,-50,2,0,3,4,46)
if(decor){box(g,0xa1a2a4,-10,76,1,38,2,25);box(g,ink,-10,88,-11,38,24,2);box(g,blue,-10,88,-9,36,21,1);plant(g,34,75,-4,.42)}}
return g}

let state={w:440,d:360,layout:0,list:structuredClone(presets[0])}
let hadRoom=false;try{let saved=JSON.parse(localStorage.nordicRoom);if(saved?.list&&saved.w){state=saved;hadRoom=true}}catch{}
const render=()=>renderer.render(scene,camera)
// All dimensions are in cm. Local +x points right when facing the wall from inside.
function wallLength(s,i){return i%2?s.d:s.w}
function fixtures(s){
 if(s.openings)return s.openings
 const width=Math.round(Math.min(s.d*.53,182)+10)
 return [{type:'window',wall:3,width,height:152,sill:67,offset:Math.floor((s.d-width)/2)}]
}
function wallError(list,s){
 for(const o of list){
  if(![o.offset,o.width,o.height,o.sill].every(Number.isFinite))return '치수를 숫자로 입력하세요.'
  const len=wallLength(s,o.wall)
  if(o.width<30||o.height<30||o.sill<0||o.height+o.sill>246)return '너비와 높이는 최소 30cm이며 윗부분은 벽 높이 246cm 이내여야 해요.'
  if(o.offset<0||o.offset+o.width>len+.0001)return '벽 길이 '+len.toFixed(1)+'cm 안에 들어오도록 위치나 너비를 조절하세요.'
  if(list.some(b=>b!==o&&b.wall===o.wall&&b.offset<o.offset+o.width+2&&o.offset<b.offset+b.width+2))return '같은 벽의 문과 창문 사이를 2cm 이상 띄워 주세요.'
 }
 return ''
}
function buildWalls(parent,s){
 const parts=[]
 parent.userData.walls=parts;parent.userData.openings=s.openings
 const paint=s.layout===1?[0x37645e,0xdde6d5]:s.layout===2?[0xbc704e,0xffe4c1]:[0xf7f3e8,0xadc7d9]
 for(let i=0;i<4;i++){
  const base=G(),wall=G(),plan=G(),length=wallLength(s,i)
  base.rotation.y=-i*Math.PI/2
  base.position.set([0,s.w/2,0,-s.w/2][i],0,[-s.d/2,0,s.d/2,0][i])
  parent.add(base);base.add(wall,plan);parts.push({wall,plan})
  const segment=(a,b,low,high)=>{
   if(b<=a||high<=low)return
   box(wall,paint[i%2],(a+b)/2,(low+high)/2,-4,b-a,high-low,8)
   if(!low)box(wall,white,(a+b)/2,5,0,b-a,10,2)
  }
  let left=-length/2
  for(const o of s.openings.filter(v=>v.wall===i).sort((a,b)=>a.offset-b.offset)){
   const start=o.offset-length/2,end=start+o.width,c=(start+end)/2,h=o.height,w=o.width,y=o.sill
   segment(left,start,0,246);segment(start,end,0,y);segment(start,end,y+h,246)
   left=end
   const trim=o.type==="door"?wood:white
   for(const x of [start+2,end-2])box(wall,trim,x,y+h/2,-3,4,h,12)
   box(wall,trim,c,y+h-2,-3,w,4,12)
   if(o.type==='window'){
    box(wall,0xb6e3fb,c,y+h/2,-4,w-8,h-8,3)
    box(wall,white,c,y+h/2,-1,4,h-5,6)
    box(wall,white,c,y+2,0,w,4,16)
    box(plan,0x0058a3,c,253,-4,w-4,2,9)
    box(plan,white,c,255,-4,w-8,1,4)
   }else{
    const sign=o.right?-1:1,hinge=o.right?end-4:start+4,r=w-8,dir=o.out?-1:1
    const pivot=G();pivot.position.set(hinge,0,o.out?-8:0)
    pivot.rotation.y=-sign*dir*o.angle*Math.PI/180;wall.add(pivot)
    box(pivot,wood,sign*r/2,h/2,0,r,h-5,3.5)
    box(pivot,white,sign*r/2,h*.67,0,r-12,h*.48,4)
    for(const side of [-1,1])orb(pivot,ink,sign*(r-8),h*.48,side*4,7,7,7)
    // Show the door leaf and its full swing above furniture in plan view.
    box(plan,white,c,253,-4,w-6,2,10)
    const leaf=G();leaf.position.copy(pivot.position);leaf.rotation.y=pivot.rotation.y;plan.add(leaf)
    box(leaf,0x0058a3,sign*r/2,256,0,r,2,5)
    for(let k=0;k<=22;k++){
     const t=k*Math.PI/44
     box(plan,0x0058a3,hinge+sign*r*Math.cos(t),254,pivot.position.z+dir*r*Math.sin(t),2,2,2)
    }
    box(plan,0xffda00,hinge,258,pivot.position.z,8,2,8)
   }
  }
  segment(left,length/2,0,246)
 }
}
function faceWall(o){
 const side=o.offset+o.width/2>=wallLength(state,o.wall)/2?1:-1
 angle=-o.wall*Math.PI/2+(o.type==='door'?side*.74:.35)
 zoom=1
}
function wallNotice(o){
 if(!o||o.type!=='door')return ''
 const hinge=o.offset-wallLength(state,o.wall)/2+(o.right?o.width-4:4)
 const blocked=state.list.some(it=>{
  const [x,z,a,b]=rect(it),i=o.wall
  const along=[x,z,-x,-z][i],away=[z,-x,-z,x][i]+wallLength(state,i+1)/2
  return away-(i%2?a:b)<25&&Math.abs(along-hinge-(o.right?-1:1)*(o.width-8)/2)<(o.width-8)/2+(i%2?b:a)
 })
 if(blocked)return '문 앞에 가구가 있어요. 평면도에서 출입 공간을 확인하세요.'
 if(o.out)return ''
 const hit=state.list.some(it=>{
  const [x,z,a,b]=rect(it),i=o.wall
  const along=([x,z,-x,-z][i]-hinge)*(o.right?-1:1),away=[z,-x,-z,x][i]+wallLength(state,i+1)/2
  const u=i%2?b:a,v=i%2?a:b
  return along+u>0&&Math.hypot(Math.max(0,along-u),Math.max(0,away-v))<o.width-8
 })
 return hit?'문을 끝까지 열면 가구에 닿을 수 있어요. 평면도에서 점선을 확인하세요.':''
}
function initOpenings(){
 const panel=$('#openings'),form=$('#opening-fields'),picker=$('#opening-select'),msg=$('#wall-message')
 const field=k=>$('#wall-'+k)
 let current=0
 const get=()=>fixtures(state)[current]
 const title=o=>o.type==='door'?'방문':'창문'
 function refresh(){
  const items=fixtures(state)
  current=Math.max(0,Math.min(current,items.length-1))
  $('#opening-count').textContent=items.length+'개'
  picker.replaceChildren(...items.map((o,i)=>new Option((i+1)+'. '+title(o)+' · '+field('side').options[o.wall].text,i)))
  picker.selectedIndex=current
  const o=get()
  form.hidden=$('#opening-list').hidden=!o
  msg.textContent=wallNotice(o)
  if(!o)return
  field('side').selectedIndex=o.wall
  for(const key of ['width','height','sill','offset'])field(key).value=o[key]
  $('#door-settings').hidden=o.type!=='door'
  $('#window-sill').hidden=o.type==='door'
  field('hinge').selectedIndex=o.right?1:0
  field('swing').selectedIndex=o.out?1:0
  field('angle').value=o.angle??0
  updateLimits()
 }
 function updateLimits(){
  const len=wallLength(state,field('side').selectedIndex)
  field('slide').max=Math.max(0,Math.floor(len-field('width').valueAsNumber)||0)
  field('slide').value=field('offset').value
  field('angle-value').textContent=field('angle').value+'°'
  field('hint').textContent='벽 길이 '+(+len.toFixed(1))+'cm · 방 안에서 벽을 볼 때 왼쪽 기준'
 }
 function addOpening(type){
  const list=structuredClone(fixtures(state)),door=type==='door'
  for(const wall of (door?[0,1,2,3]:[3,0,1,2])){
   const len=wallLength(state,wall),width=door?90:Math.min(140,Math.floor(len*.7))
   const o={type,wall,width,height:door?210:120,sill:door?0:85,offset:0}
   if(door)Object.assign(o,{angle:75,right:false,out:false})
   const offsets=[Math.round((len-width)/2),0,Math.floor(len-width),...list.filter(b=>b.wall===wall).map(b=>b.offset+b.width+2)]
   const candidates=[]
   for(const offset of offsets){
    o.offset=offset
    if(!wallError([...list,o],state))candidates.push({...o})
   }
   const chosen=candidates.find(v=>!wallNotice(v))||candidates[0]
   if(!chosen)continue
   before();current=list.length;state.openings=[...list,chosen];faceWall(chosen);commit();return
  }
  msg.textContent='추가할 벽 공간이 부족해요. 다른 문이나 창문의 크기를 줄여 주세요.'
 }
 $('#new-door').onclick=()=>addOpening('door')
 $('#new-window').onclick=()=>addOpening('window')
 picker.onchange=()=>{current=picker.selectedIndex;faceWall(get());refresh();frame()}
 $('#delete-opening').onclick=()=>{
  before();state.openings=structuredClone(fixtures(state));state.openings.splice(current,1)
  if(state.openings.length)faceWall(state.openings[Math.min(current,state.openings.length-1)])
  commit()
 }
 function read(){
  const o={...get(),wall:field('side').selectedIndex}
  for(const key of ['width','height','sill','offset'])o[key]=field(key).valueAsNumber
  if(o.type==='door')Object.assign(o,{right:!!field('hinge').selectedIndex,out:!!field('swing').selectedIndex,angle:field('angle').valueAsNumber})
  return o
 }
 function apply(preview=false){
  const list=structuredClone(fixtures(state)),o=read()
  list[current]=o
  const issue=wallError(list,state)
  msg.textContent=issue||wallNotice(o)
  if(issue){build();frame();return}
  if(o.wall!==get().wall)faceWall(o)
  if(preview){
   scene.remove(room);({room,models}=createRoom({...state,openings:list}));scene.add(room);frame();return
  }
  if(JSON.stringify(list)!==JSON.stringify(fixtures(state))){before();state.openings=list}
  commit()
 }
 form.onsubmit=e=>{e.preventDefault();apply()}
 form.oninput=e=>{
  if(e.target===field('slide'))field('offset').value=e.target.value
  updateLimits()
  if(e.target.type==='range')apply(true)
 }
 form.onchange=e=>{
  if(e.target===field('side')){
   const max=wallLength(state,e.target.selectedIndex)-field('width').valueAsNumber
   field('offset').value=Math.max(0,Math.min(field('offset').valueAsNumber,Math.floor(max)))
   updateLimits()
  }
  if(e.target.type==='range'||e.target.tagName==='SELECT')apply()
 }
 panel.ontoggle=()=>{if(panel.open&&get()){faceWall(get());frame()}}
 return refresh
}
// The Roomly figures are in metres. Keep furniture indices independent of people.
function personAt(n){return state.people?.[n-state.list.length]}
function personLabel(p){return (p[0]?'여성':'남성')+' · '+p[4]+'cm'}
function personMesh(p){
 const g=G(),woman=!!p[0],sitting=!!p[5]
 function B(x,y,z,a,b,d,c,geo=cube){const m=mesh(g,geo,c,x,y,z);m.scale.set(a,b,d);return m}
 const E=(...args)=>B(...args,ball)
 function cached(key,make){if(!cache.has(key))cache.set(key,make());return cache.get(key)}
 makePerson({B,E,G:g,cached,color:woman?0xffda00:0x0058a3,woman,sitting})
 const scale=p[4]/(1.768*(woman?.93:1))
 if(sitting&&p[6]>=0){
  const seat=state.list[p[6]],level=seat?.[0]===8?30:44
  const hip=.56*(woman?.93:1),delta=level/scale-hip
  for(const part of g.children){
   // Fit the lower legs to the seat while keeping the soles on the floor.
   if(part.position.y===0&&part.position.z===0)part.scale.y*=(hip+delta)/hip
   else part.position.y+=delta*Math.min(1,part.position.y/hip)
  }
 }
 g.scale.setScalar(scale)
 return g
}
function attach(p,list){
 if(p[6]<0)return
 const seat=list[p[6]]
 if(!seat)return
 const [k,x,z,r]=seat,offset=k===0?8:k===1?-5:0
 p[1]=x+Math.sin(r*Math.PI/2)*offset;p[2]=z+Math.cos(r*Math.PI/2)*offset;p[3]=r;p[5]=true
}
function roomPeople(s,room,models){
 for(const p of s.people||[]){
  attach(p,s.list)
  const g=personMesh(p),n=models.length
  g.position.set(p[1],1,p[2]);g.rotation.y=p[3]*Math.PI/2
  g.traverse(o=>o.userData.index=n);room.add(g);models.push(g)
 }
}
function personFootprint(p){
 const scale=p[4]/176.8,dir=p[3]*Math.PI/2
 const shift=(p[5]?27:3)*scale
 const a=31*scale,b=(p[5]?42:26)*scale
 return [p[1]+Math.sin(dir)*shift,p[2]+Math.cos(dir)*shift,p[3]%2?b:a,p[3]%2?a:b]
}
function fitsPerson(p,list){
 const [x,z,a,b]=personFootprint(p)
 const clear=([u,v,w,h])=>Math.abs(x-u)>=a+w||Math.abs(z-v)>=b+h
 return Math.abs(x)+a<=state.w/2&&Math.abs(z)+b<=state.d/2&&
 list.every((it,i)=>i===p[6]||clear(rect(it)))&&
 (state.people||[]).every(other=>other===p||clear(personFootprint(other)))
}
function placeFree(p){
 p[6]=-1
 if(fitsPerson(p,state.list))return true
 const x=p[1],z=p[2]
 for(let radius=10;radius<=Math.max(state.w,state.d);radius+=10){
  for(let j=-radius;j<=radius;j+=10){
   for(const [dx,dz] of [[j,radius],[j,-radius],[radius,j],[-radius,j]]){
    p[1]=x+dx;p[2]=z+dz
    if(fitsPerson(p,state.list))return true
   }
  }
 }
 return false
}
function initPeople(){
 const who=$('#who'),pose=$('#pose'),seat=$('#seat'),height=$('#stature'),panel=$('#people-panel')
 let index=0
 function refresh(){
  const people=state.people||[]
  if(personAt(selected)){index=selected-state.list.length;panel.open=true}
  index=Math.max(0,Math.min(index,people.length-1))
  $('#people-count').textContent=people.length+'명'
  $('#person-editor').hidden=!people.length
  if(!people.length)return
  who.replaceChildren(...people.map((p,i)=>new Option((i+1)+'. '+personLabel(p),i)))
  who.selectedIndex=index
  const p=people[index]
  height.value=p[4];pose.value=p[5]?'sit':'stand'
  $('#seat-field').hidden=!p[5]
  seat.replaceChildren(new Option('직접 배치','-1'))
  state.list.forEach(([k],i)=>{
   if(![0,1,8].includes(k))return
   const opt=new Option((i+1)+'. '+name(k),i)
   opt.disabled=people.some(other=>p!==other&&other[6]===i)
   seat.add(opt)
  })
  seat.value=String(p[6])
  $('#turn-person').disabled=p[6]>=0
  $('#pose-help').textContent=p[6]>=0?'가구를 움직이면 인물도 함께 움직여요.':p[5]?(seat.length>1?'앉을 가구를 선택하거나 인물을 직접 옮기세요.':'소파, 암체어 또는 스툴을 추가하면 앉힐 수 있어요.'):'인물을 끌어 옮기거나 방향을 바꿔 보세요.'
 }
 function addFigure(female){
  const p=[female,0,0,0,female?164:177,false,-1]
  if(!placeFree(p))return notify('인물이 들어갈 공간이 부족해요.')
  before();state.people??=[];state.people.push(p);commit(state.list.length+state.people.length-1)
 }
 $('#add-man').onclick=()=>addFigure(0)
 $('#add-woman').onclick=()=>addFigure(1)
 who.onchange=()=>select(state.list.length+who.selectedIndex)
 function change(fn){
  const p=state.people[index]
  before();fn(p)
  if(p[6]>=0)attach(p,state.list)
  if(p[6]<0&&!placeFree(p)){state=pending;pending=null;notify('인물이 들어갈 공간이 부족해요.')}
  else if(!fitsPerson(p,state.list)){
   state=pending;pending=null;notify('가구 앞에 앉을 공간을 더 확보해 주세요.')
  }
  commit(state.list.length+index)
 }
 height.onchange=()=>change(p=>p[4]=T.MathUtils.clamp(Math.round(height.valueAsNumber||p[4]),120,210))
 pose.onchange=()=>change(p=>{p[5]=pose.value==='sit';p[6]=-1})
 seat.onchange=()=>change(p=>p[6]=Number(seat.value))
 $('#turn-person').onclick=()=>change(p=>p[3]=(p[3]+1)%4)
 $('#drop-person').onclick=()=>{before();state.people.splice(index,1);commit()}
 return refresh
}
function initExport(){
 const modal=$('#export-room'),preview=$('#export-preview'),message=$('#export-message')
 const png=$('#download-png'),pdf=$('#download-pdf'),send=$('#send-room'),copy=$('#copy-room')
 let current=0,file,links=[]
 function snapshot(){
  const old=renderer.getSize(new T.Vector2()),density=renderer.getPixelRatio()
  const view=document.createElement('canvas'),ctx=view.getContext('2d',{willReadFrequently:true})
  const scale=2048/Math.max(old.x,old.y)
  const w=Math.round(old.x*scale),h=Math.round(old.y*scale)
  const unit=Math.min(w,h*1.6)/32
  view.width=w;view.height=h+Math.ceil(unit*3)
  ctx.fillStyle='white';ctx.fillRect(0,0,w,view.height)
  if(outline)outline.visible=false
  try{
   renderer.setDrawingBufferSize(w,h,1);render()
   ctx.drawImage(canvas,0,0,w,h)
  }finally{
   if(outline)outline.visible=true
   renderer.setDrawingBufferSize(old.x,old.y,density);render()
  }
  ctx.fillStyle='#0058a3';ctx.fillRect(0,h,w,view.height-h)
  ctx.fillStyle='#ffda00';ctx.fillRect(0,h,unit*.25,view.height-h)
  ctx.fillStyle='white';ctx.font='bold '+unit*.8+'px Arial';ctx.fillText('IKEA KOREA STUDIO',unit,h+unit*1.28)
  ctx.font=unit*.64+'px sans-serif';ctx.fillText($('#export-mode').textContent+'   ·   '+$('#export-size').textContent,unit,h+unit*2.32,w-unit*2)
  return view
 }
 function releaseSnapshot(){
  current++;file=null;preview.removeAttribute('src')
  for(const a of [png,pdf])a.removeAttribute('href')
  links.forEach(url=>URL.revokeObjectURL(url));links=[]
 }
 modal.onclose=()=>{if(!modal.open)releaseSnapshot()}
 $('#export-close').onclick=()=>modal.close()
 modal.onclick=e=>{if(e.target===modal&&e.target.getBoundingClientRect){const r=modal.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)modal.close()}}
 $('#save').onclick=async()=>{
  if(drag||modal.open)return
  releaseSnapshot()
  const id=++current
  $('#export-mode').textContent=top?'평면도':'3D 배치도'
  $('#export-size').textContent=+(state.w*state.d/CM2_PER_PYEONG).toFixed(2)+'평 · '+(state.w*state.d/10000).toFixed(2)+'㎡ · 가구 '+state.list.length+'개 · 인물 '+(state.people?.length||0)+'명'
  message.textContent='이미지를 준비하고 있어요.'
  copy.hidden=send.hidden=true;send.disabled=copy.disabled=false
  modal.showModal()
  try{
   const view=snapshot()
   const [blob,doc]=await Promise.all([saveView(view,'png'),saveView(view,'pdf').catch(()=>null)])
   if(!modal.open||id!==current)return
   preview.src=png.href=URL.createObjectURL(blob);links.push(png.href)
   file=new File([blob],png.download,{type:'image/png'})
   copy.hidden=!(navigator.clipboard?.write&&window.ClipboardItem)
   send.hidden=!(navigator.share&&navigator.canShare?.({files:[file]}))
   message.textContent=send.hidden?'PNG를 저장해 SNS에 첨부하세요.':'공유할 앱을 선택해 주세요.'
   if(!doc)throw Error('PDF')
   if(!modal.open||id!==current)return
   pdf.href=URL.createObjectURL(doc);links.push(pdf.href)
  }catch{if(current===id)message.textContent=file?'PDF 생성에 실패했어요. PNG로 저장해 주세요.':'화면을 저장하지 못했어요. 닫고 다시 시도해 주세요.'}
 }
 for(const button of [send,copy])button.onclick=async()=>{
  if(!file)return
  const id=current
  send.disabled=copy.disabled=true
  try{
   if(button===send)await navigator.share({files:[file]})
   else await navigator.clipboard.write([new ClipboardItem({'image/png':file})])
   window.labMetrics?.event(button===send?'share':'room_copy',{method:button===send?'native':'clipboard',content_type:'room'});if(id===current)message.textContent=button===send?'이미지를 공유 창으로 전달했어요.':'이미지를 복사했어요. 원하는 앱에 붙여 넣으세요.'
  }catch(e){if(id===current)message.textContent=e.name==='AbortError'?'공유를 취소했어요.':'PNG를 저장한 뒤 SNS에 직접 첨부해 주세요.'}
  finally{if(id===current)send.disabled=copy.disabled=false}
 }
}
function historyStep(back){
 if(drag||$('#export-room').open)return
 const from=back?history:future,to=back?future:history
 if(!from.length)return
 to.push(structuredClone(state));state=from.pop();pending=null
 commit()
}
function onHistoryKey(e){
 if(!editor||drag||e.defaultPrevented||e.isComposing||e.altKey||!(e.ctrlKey||e.metaKey)||$('#export-room').open)return
 if(e.target.isContentEditable||e.target.closest?.('textarea,input:not([type=range])'))return
 if(!['KeyZ','KeyY'].includes(e.code))return
 e.preventDefault()
 historyStep(e.code==='KeyZ'&&!e.shiftKey)
}
function createRoom(state){
const room=G()
let {w,d}=state,x=w/2,z=d/2
const office=state.layout===1, lounge=state.layout===2
const planks=office?[0xb18b70,0xbfa084,0xad866d,0xc09b7a]:lounge?[0xcd9f6a,0xc49361,0xc6905c,0xdca775]:[0xe2ba8c,0xdeb484,0xeac699,0xe6bf90]
box(room,0xb58b63,0,-8,0,w+13,14,d+13)
for(let i=0;i<24;i++)box(room,planks[i%4],0,-1.2,(i+.5)*d/24-z,w,2.4,d/24-.4)
if(editor&&(state.openings||top)){
 buildWalls(room,{...state,openings:fixtures(state)})
 if(!office&&w>170&&d>210){
  const carpet=Math.min(w*.56,255)
  box(room,lounge?0xf0c89c:0xe7d9bd,5,.6,16,carpet,1,165)
  for(let j of [-1,1])for(let q of [0,5,9])box(room,blue,5,1.2,16+j*(76-q),carpet,.3,q?1.4:4)
 }
}else{
box(room,office?0x37645e:lounge?0xbc704e:0xf7f3e8,0,123,-z-4,w+14,246,8)
box(room,office?0xdde6d5:lounge?0xffe4c1:0xadc7d9,-x-4,123,0,8,246,d)
box(room,white,0,5,-z,w,10,3);box(room,white,-x,5,0,3,10,d)
let f=Math.min(d*.53,182);box(room,white,-x+1,143,0,6,152,f+10);box(room,0xb6e3fb,-x+5,143,0,2,142,f)
for(let i of [-1,0,1])box(room,white,-x+8,143,i*f/2,5,146,5)
box(room,white,-x+8,147,0,5,5,f);box(room,white,-x+9,69,0,18,6,f+14)
if(office){
for(let j=0;j<7;j++)box(room,wood,-x+9,218-j*9,0,5,5,f+8)
box(room,wood,-46,169,-z+7,142,73,5)
for(let i=0;i<3;i++){box(room,i===1?gold:white,-88+i*39,164+i%2*8,-z+10,30,36,1);box(room,ink,-88+i*39,179+i%2*8,-z+11,6,3,1)}
for(let j of [-1,1])box(room,0x214d49,-48,1,-40+j*46,120,1,2)
}else{
for(let i of [-1,1])for(let j=0;j<5;j++)cyl(room,j%2?0xf5eadd:0xfffcf1,-x+12+j%2*3,129,i*(f/2+j*5-7),4,195)
for(let j of [-1,1]){
let u=j*36;box(room,wood,u,155,-z+3,58,78,4);box(room,white,u,155,-z+6,53,73,2);box(room,j<0?blue:0xd15b32,u,147,-z+8,40,41,1);orb(room,j<0?gold:0xffc7a5,u,169,-z+9,17,17,1)}
let carpet=Math.min(w*.56,255);box(room,lounge?0xf0c89c:0xe7d9bd,5,.6,16,carpet,1,165)
for(let j of [-1,1])for(let q of [0,5,9])box(room,blue,5,1.2,16+j*(76-q),carpet,.3,q?1.4:4)
 }
if(!state.list.some(it=>{let [u,v,a,b]=rect(it);return u+a>x-65&&v-b<70-z}))plant(room,x-39,0,-z+37,1.45)
if(!state.list.some(it=>{let [u,v,a,b]=rect(it);return u+a>x-48&&v+b>z-63})){let lx=x-27,lz=z-42;cyl(room,ink,lx,2,lz,17,4);cyl(room,ink,lx,74,lz,1.6,144);cyl(room,0xffd363,lx,150,lz,16,28,24)}
}
const models=state.list.map(([k,a,b,r],i)=>{let m=model(k);room.add(m);m.position.set(a,1,b);m.rotation.y=r*Math.PI/2;m.traverse(o=>o.userData.index=i);return m});roomPeople(state,room,models);return {room,models}}
function doorIntersections(s){
 const overlaps=[]
 for(const o of fixtures(s)){
  if(o.type!=='door'||o.out)continue
  const i=o.wall,sign=o.right?-1:1,r=o.width-8
  const hinge=o.offset-wallLength(s,i)/2+(o.right?o.width-4:4)
  s.list.forEach((it,n)=>{
   const [x,z,a,b]=rect(it),u=i%2?b:a,v=i%2?a:b
   const along=([x,z,-x,-z][i]-hinge)*sign,away=[z,-x,-z,x][i]+wallLength(s,i+1)/2
   const start=Math.max(0,along-u),end=Math.min(r,along+u)
   for(let t=start;t<end;t+=2){
    const front=Math.max(0,away-v),back=Math.min(away+v,Math.sqrt(r*r-t*t))
    if(back<=front)continue
    const w=Math.min(2,end-t),l=hinge+sign*(t+w/2),d=(front+back)/2-wallLength(s,i+1)/2
    overlaps.push([n,[l,-d,-l,d][i],[d,l,-d,-l][i],i%2?back-front:w,i%2?w:back-front])
   }
  })
 }
 return overlaps
}
function build(){scene.remove(room);({room,models}=createRoom(state));scene.add(room)
 if(editor){
  const hits=doorIntersections(state)
  for(const [,x,z,w,d] of hits)box(room,0xff4422,x,260,z,w,1,d)
  let notice=document.getElementById('door-conflict')
  if(!notice){
   notice=document.createElement('p');notice.id='door-conflict';notice.setAttribute('role','status')
   $('#chosen').before(notice)
  }
  notice.hidden=!hits.length
  notice.textContent=hits.length?'문 열림 범위와 겹침 · '+[...new Set(hits.map(([n])=>name(state.list[n][0])))].join(', '):''
 }
}
function createPreview(host){
 const display=new T.WebGLRenderer({alpha:true,antialias:true})
 display.setPixelRatio(Math.min(window.devicePixelRatio,1.6))
 const cam=new T.OrthographicCamera(-400,400,300,-300,1,3200),stage=new T.Scene()
 stage.add(new T.HemisphereLight(0xffffff,0xf6e7df,1.95),light.clone())
 const layouts=presets.map((list,layout)=>createRoom({list,layout,w:440,d:360}))
 let current=-1,sweep=.5,progress=0
 let slope=.5
 function draw(){
  if(current<0)return
  const active=layouts[current],amount=(1-progress)
  active.models.forEach((item,n)=>{
   const t=Math.min(1,Math.max(0,progress*1.7-n*.095))
   item.position.y=1+(1-t)**2*(92+n*12)
   item.scale.setScalar(Math.max(.001,1-(1-t)**3))
   item.rotation.y=presets[current][n][3]*Math.PI/2+(1-t)*.42
  })
  const angle=.64+.66*(sweep-.5)-amount*.28
  cam.position.set(1050*Math.sin(angle),1050*slope,1050*Math.cos(angle))
  cam.lookAt(0,114,0)
  display.render(stage,cam)
 }
 function size(){
  const w=host.clientWidth,h=host.clientHeight
  if(!w||!h)return
  // Fit the full rotating room (including base) without stretching furniture.
  slope=Math.max(.34,Math.min(.7,.7-(w/h-1.1)*.4))
  const half=Math.max((138+300*slope)/Math.hypot(1,slope),301*h/w)
  Object.assign(cam,{left:-half*w/h,right:half*w/h,top:half,bottom:-half})
  cam.updateProjectionMatrix()
  display.setSize(w,h,false);draw()
 }
 display.domElement.setAttribute('aria-hidden','true')
 host.prepend(display.domElement)
 new ResizeObserver(size).observe(host);size()
 display.domElement.onwebglcontextlost=()=>host.classList.remove('has-scene')
 return (i,phase,reveal)=>{
  if(i!==current){if(current>=0)stage.remove(layouts[current].room);stage.add(layouts[i].room);current=i}
  progress=reveal;sweep=phase;draw();host.classList.add('has-scene')
 }
}
const stage=$('#world'),size=()=>({width:stage.clientWidth,height:stage.clientHeight})
function frame(){
let {width:w,height:h}=size(),radius=Math.hypot(state.w,state.d),ratio=w/h,editing=document.body.classList.contains('editing')
let half=Math.max((top?radius*.5:(radius*.32+124)),radius*.56/ratio)/zoom
if(room.userData.walls){
 const outside=Math.max(0,...(room.userData.openings||[]).map(o=>o.out?o.width:0))
 half+=outside*.85/Math.min(1,ratio)/zoom
}
Object.assign(camera,{left:-half*ratio,right:half*ratio,top:half,bottom:-half})
const distance=Math.max(1,radius/1200)
camera.far=3000*distance
camera.position.set(top?0:Math.sin(angle)*930*distance,top?1420*distance:119+551*distance,top?.1:Math.cos(angle)*930*distance);camera.lookAt(0,top?0:119,0);camera.updateProjectionMatrix();camera.updateMatrixWorld()

if(room.userData.walls){
 room.userData.walls.forEach(({wall,plan},i)=>{
  wall.visible=top||Math.cos(angle+i*Math.PI/2)>0
  plan.visible=top
 })
}else{
// Back wall, side wall, window and framed prints hide when viewed from behind.
room.children[25].visible=Math.cos(angle)>-.04||top
room.children.slice(26,27).forEach(o=>o.visible=Math.sin(angle)>-.04||top)
room.children.slice(27,28).forEach(o=>o.visible=Math.cos(angle)>-.04||top)
room.children.slice(28,46).forEach(o=>o.visible=Math.sin(angle)>-.04||top)
room.children.slice(46,54).forEach(o=>o.visible=Math.cos(angle)>-.04||top)
}
render()
for(let pin of $('#pins').children){let m=models[+pin.dataset.n],p=m.position.clone();p.y=catalog[state.list[+pin.dataset.n][0]][4]*.86;p.project(camera);pin.style.left=(p.x+1)*50+'%';pin.style.top=(1-p.y)*50+'%'}
}
function resize(){let {width:w,height:h}=size();renderer.setPixelRatio(Math.min(devicePixelRatio,2));renderer.setSize(w,h);frame()}
const dims=k=>catalog[k].slice(2).join(' × ')+' cm',name=k=>catalog[k][0]+' '+catalog[k][1],link=k=>'<a target="_blank" rel="noopener" href="'+urls[k]+'">'+name(k)+' ↗</a>'
const preview=i=>'view'+i+'.webp',thumb=[1,2,3,8,6,7,5,10,11,12,13,14,15,16,17].map(preview),shots=[preview(0),"office.webp","lounge.webp"]
const refreshPeople=editor?initPeople():null
const refreshOpenings=editor?initOpenings():null
build()
if(!editor)$('#cards').innerHTML=catalog.map((v,k)=>'<article class="card"><img src="'+thumb[k]+'" alt="'+name(k)+'">'+link(k)+'<p>'+dims(k)+'</p><button data-add="'+k+'" aria-label="'+name(k)+' 추가">＋</button></article>').join('')
if(editor){
const filters=$('#filters'),picker=$('#picker')
filters.innerHTML=groups.map((label,i)=>'<button data-group="'+i+'" aria-pressed="'+(i===0)+'">'+label+'</button>').join('')
picker.innerHTML=catalog.map((v,k)=>'<button data-add="'+k+'"><img alt="" src="'+thumb[k]+'"><strong>'+v[0]+'</strong>'+v[1]+' ＋<small>'+dims(k)+'</small></button>').join('')
filters.onclick=e=>{
 const choice=e.target.closest('button');if(!choice)return
 const group=Number(choice.dataset.group)
 for(const a of filters.children)a.setAttribute('aria-pressed',String(a===choice))
 let count=0
 for(const a of picker.children){a.hidden=group!==0&&categories[a.dataset.add]!==group;if(!a.hidden)count++}
 $('#count').textContent=count+'개 제품'
}
}
function notify(msg){$('#status').textContent=msg;clearTimeout(notify.t);notify.t=setTimeout(()=>$('#status').textContent='',2100)}
function sync(){
if(editor){
let item=state.list[selected];refreshPeople()
$('#chosen').innerHTML=personAt(selected)?personLabel(personAt(selected))+' · 아래 인물 배치에서 편집하세요.':item?link(item[0])+'<br>'+dims(item[0])+'<br><button id="rotate">90° 회전</button><button id="remove">삭제</button>':'가구를 선택해 옮기거나 회전해 보세요.'
$('#placed').innerHTML=state.list.map(([k],n)=>'<div class="row"><button data-n="'+n+'">'+name(k)+'</button><a href="'+urls[k]+'" target="_blank" rel="noopener">제품 보기 ↗</a></div>').join('')
}
$('#pins').innerHTML=state.list.map(([k],n)=>'<button data-n="'+n+'" aria-label="'+name(k)+' 선택">+</button>').join('')
if(editor){syncFloors();refreshOpenings();$('#width').value=+state.w.toFixed(1);$('#depth').value=+state.d.toFixed(1)
$('#pyeong').value=+(state.w*state.d/CM2_PER_PYEONG).toFixed(2)
$('#square').textContent=(state.w*state.d/10000).toFixed(2)+' ㎡'
$('#area-error').textContent='';$('#area-empty').hidden=true;$('#shape').value=''
$('#undo').disabled=!history.length;$('#redo').disabled=!future.length}
if(editor||hadRoom)try{localStorage.nordicRoom=JSON.stringify(state)}catch{}
frame()}
let outline
function select(n){if(outline){scene.remove(outline);outline.geometry.dispose();outline.material.dispose();outline=null}selected=n;if(n>=0){outline=new T.BoxHelper(models[n],0x0058a3);scene.add(outline)}sync()}
function commit(n=-1){
 if(pending&&JSON.stringify(pending)!==JSON.stringify(state)){
  hadRoom=true;history.push(pending);if(history.length>40)history.shift()
  future.length=0
 }
 pending=null;build();select(n)
}
function venueTemplates(){
 const desk=(x,z)=>[[6,x,z,0],[1,x,z+78,0]]
 const dining=(x,z)=>[[9,x,z,0],[8,x-40,z+68,0],[8,x+40,z+68,0],[8,x-40,z-68,0],[8,x+40,z-68,0]]
 const books=(x,z)=>[[4,x-85,z,0],[4,x,z,0],[4,x+85,z,0]]
 const sofa=(x,z)=>[[0,x,z,0],[2,x,z+100,0]]
 const bed=x=>[[7,x,0,0],[14,x+77,-80,0]]
 return [
 ['거실',440,360,presets[0]],['홈 오피스',440,360,presets[1]],['라운지',440,360,presets[2]],
 ['원룸',360,400,[...bed(-115),...desk(80,-160),[13,100,150,0]]],
 ['아파트',620,440,[...sofa(-155,-145),...dining(150,30),[5,-160,180,0]]],
 ['기숙사',520,450,[...bed(-195),...bed(110),...desk(-36,-185),[13,60,-180,0]]],
 ['호텔 객실',500,470,[...bed(-180),...bed(-25),...desk(160,-160),[13,170,165,0]]],
 ['사무실',540,420,[...desk(-145,-160),...desk(10,-160),...desk(165,-160),[5,170,160,0]]],
 ['공유 오피스',620,540,[-180,0,180].flatMap(x=>[...desk(x,-210),...desk(x,40)])],
 ['회의실',540,400,[...dining(-72,0),...dining(72,0),[12,215,-80,0]]],
 ['카페',600,480,[...sofa(-150,-175),...dining(150,-80),...dining(-120,120),[5,180,180,0]]],
 ['레스토랑',660,600,[-155,155].flatMap(x=>[...dining(x,-140),...dining(x,140)])],
 ['도서관',630,510,[...books(-150,-220),...books(150,-220),...dining(0,40),[1,-220,90,1],[1,220,90,3]]],
 ['서점',520,460,[...books(0,-200),[5,-190,0,1],[5,190,0,3],[6,0,170,2]]],
 ['교실',620,540,[[6,0,-210,2],...[-180,0,180].flatMap(x=>[[6,x,-50,0],[8,x,5,0],[6,x,100,0],[8,x,155,0]])]],
 ['스터디룸',460,360,[...desk(-100,-135),...desk(100,-135),...books(0,145)]],
 ['유치원',540,400,[...[-130,130].flatMap(x=>[[2,x,0,0],[8,x,60,0],[8,x,-60,0]]),[5,0,-160,0]]],
 ['병원 대기실',650,420,[[0,-150,-140,0],[0,150,-140,0],[6,180,130,2],[12,95,130,0],[1,-200,120,1]]],
 ['상담실',420,360,[...sofa(0,-120),[1,0,95,2],[4,155,-140,0]]],
 ['쇼룸',640,480,[...bed(-240),...sofa(0,-160),...desk(210,-155),...dining(140,125),[13,-170,190,0]]]
 ]
}
function floorList(){
 const {below=[],above=[],trash,...current}=state
 return [...below,current,...above]
}
function syncFloors(){
 const floors=floorList(),i=state.below?.length||0
 $('#floorSelect').replaceChildren(...floors.map((f,j)=>new Option((j+1)+'층 · '+(f.kind||['거실','홈 오피스','라운지'][f.layout]||'내 방'),j,false,i===j)))
 for(const id of ['addLevel','newVenue','copyLevel'])$('#'+id).disabled=floors.length>=8
 $('#deleteLevel').disabled=floors.length===1
 $('#restoreLevel').disabled=!state.trash?.length||floors.length>=8
}
if(editor){
 const types=venueTemplates(),picker=$('#venue')
 picker.replaceChildren(...types.map(([name],i)=>new Option(name,i)))
 picker.onchange=()=>{
  const [,w,d,list]=types[picker.value]
  $('#venueInfo').textContent=w+' × '+d+' cm · '+(w*d/CM2_PER_PYEONG).toFixed(1)+'평 · 가구 '+list.length+'개'
 }
 picker.onchange()
 const index=()=>state.below?.length||0
 function openFloor(arr,i,trash=state.trash||[]){
  state={...arr[i],below:arr.slice(0,i),above:arr.slice(i+1),trash}
  zoom=1
  commit()
 }
 function append(f){
  const arr=floorList()
  if(arr.length>=8)return
  before()
  arr.push(f)
  openFloor(arr,arr.length-1)
 }
 $('#floorSelect').onchange=e=>openFloor(floorList(),+e.target.value)
 $('#addLevel').onclick=()=>append({kind:'빈 공간',w:state.w,d:state.d,list:[],layout:0,openings:[]})
 $('#copyLevel').onclick=()=>append(structuredClone(floorList()[index()]))
 $('#deleteLevel').onclick=()=>{
  const arr=floorList(),i=index()
  if(arr.length<2)return
  before()
  const trash=[...(state.trash||[]),{i,f:arr.splice(i,1)[0]}].slice(-8)
  openFloor(arr,Math.min(i,arr.length-1),trash)
  notify((i+1)+'층을 삭제했어요. 복구 버튼으로 되돌릴 수 있어요.')
 }
 $('#restoreLevel').onclick=()=>{
  const arr=floorList(),trash=[...(state.trash||[])]
  if(!trash.length||arr.length>=8)return
  before()
  const {i,f}=trash.pop(),at=Math.min(i,arr.length)
  arr.splice(at,0,f)
  openFloor(arr,at,trash)
 }
 function template(){
  const [kind,w,d,list]=types[picker.value]
  return {kind,w,d,list:structuredClone(list),layout:+picker.value<3?+picker.value:0,openings:[]}
 }
 $('#newVenue').onclick=()=>append(template())
 $('#applyVenue').onclick=()=>{
  if(!confirm('현재 층의 크기와 가구, 문·창문, 인물 배치를 선택한 유형으로 바꿀까요?'))return
  before()
  const arr=floorList()
  arr[index()]=template()
  openFloor(arr,index())
 }
}
function before(){pending=structuredClone(state)}
function rect([k,x,z,r]){let a=catalog[k];return [x,z,a[2+r%2]/2,a[3-r%2]/2]}
function valid(list){
 for(const p of state.people||[])attach(p,list)
 return (state.people||[]).every(p=>fitsPerson(p,list))&&list.every((it,i)=>{let [x,z,a,b]=rect(it);return Math.abs(x)+a<=state.w/2&&Math.abs(z)+b<=state.d/2&&list.slice(0,i).every(other=>{let [u,v,c,d]=rect(other);return Math.abs(x-u)>=a+c||Math.abs(z-v)>=b+d})})}
function openEditor(query){window.labMetrics?.event('editor_click');window.open('editor.html?'+query,'_blank','noopener')}
function add(k){if(!editor)return openEditor('add='+k);let best,score=Infinity;for(let x=-state.w/2+catalog[k][2]/2;x<=state.w/2-catalog[k][2]/2;x+=10)for(let z=-state.d/2+catalog[k][3]/2;z<=state.d/2-catalog[k][3]/2;z+=10){let a=[k,x,z,0];if(x*x+z*z<score&&valid([...state.list,a])){score=x*x+z*z;best=a}}
if(!best)return notify('배치할 공간이 부족해요');before();state.list.push(best);commit(state.list.length-1);window.labMetrics?.event('furniture_place',{method:'add'})}
function check(n){if(!valid(state.list)){state=pending;pending=null;notify('가구가 겹치거나 벽을 벗어났어요')}commit(n)}
document.addEventListener('click',e=>{let b=e.target.closest('button');if(!b)return

if(b.dataset.add!=null)add(+b.dataset.add)
if(b.dataset.n!=null){if(editor)select(+b.dataset.n);else openEditor('select='+b.dataset.n)}
if(b.id==='rotate'){before();state.list[selected][3]=(state.list[selected][3]+1)%4;check(selected)}
if(b.id==='remove'){before();state.list.splice(selected,1)
 for(const p of state.people||[]){
  if(p[6]===selected){p[6]=-1;p[5]=false;if(!placeFree(p)){state=pending;pending=null;commit();notify('인물을 먼저 옮겨 주세요.');return}}
  else if(p[6]>selected)p[6]--
 }
 check(-1)}})
if(editor){
$('#clear').onclick=()=>{before();if(!state.list.length&&!state.people?.length){pending=null;return}state.list=[];state.people=[];commit()}
$('#undo').onclick=()=>historyStep(true)
$('#redo').onclick=()=>historyStep(false)
document.addEventListener('keydown',onHistoryKey)
initExport()
const error=$('#area-error'),empty=$('#area-empty')
function setRoomSize(w,d,clear=false){
 empty.hidden=true
 if(![w,d].every(n=>Number.isFinite(n)&&n>=140&&n<=2500)){
  error.textContent='각 변은 140~2,500cm 범위로 설정하세요. 비율을 바꿔 보세요.';return
 }
 const old=state
 if(old.openings){
  const issue=wallError(old.openings,{w,d})
  if(issue){error.textContent='문·창문 위치를 먼저 조정하세요. '+issue;return}
 }
 state={...old,w,d,people:clear?[]:structuredClone(old.people||[]),list:clear?[]:structuredClone(old.list)}
 for(const item of state.list){
  const [x,z,a,b]=rect(item)
  item[1]=T.MathUtils.clamp(x,a-w/2,w/2-a)
  item[2]=T.MathUtils.clamp(z,b-d/2,d/2-b)
 }
 if(!valid(state.list)){
  state=old
  error.textContent='가구나 인물이 겹치거나 벽을 벗어나 기존 방을 유지했어요. 면적을 늘리거나 빈 방으로 시작하세요.'
  empty.hidden=false;empty.onclick=()=>setRoomSize(w,d,true)
  return
 }
 pending=old
 zoom=1;commit()
}
$('#floor-size').oninput=()=>{empty.hidden=true;error.textContent=''}
$('#floor-size').onsubmit=e=>{
 e.preventDefault()
 const p=$('#pyeong').valueAsNumber
 if(!(p>=1&&p<=100)){error.textContent='1~100평 사이의 숫자를 입력하세요.';return}
 const ratio=Number($('#shape').value)||state.w/state.d
 const area=p*CM2_PER_PYEONG
 setRoomSize(Math.sqrt(area*ratio),Math.sqrt(area/ratio))
}
for(const id of ['width','depth'])$('#'+id).onchange=()=>{
 setRoomSize($('#width').valueAsNumber,$('#depth').valueAsNumber)
}

}
$('#turn').onclick=()=>{angle+=Math.PI/2;frame()}
$('#topview').onclick=()=>{top=!top;if(!state.openings)commit(selected);$('#topview').textContent=top?'3D 보기':'평면도';frame()}
for(let [id,step] of [['plus',.12],['minus',-.12]])$('#'+id).onclick=()=>{zoom=T.MathUtils.clamp(zoom+step,.65,2);frame()}
if(!editor){
const track=$('#cards'),prev=$('#prev'),next=$('#next')
let target=null,held=null,blockClick=false,timer,acc=0,last=0,previous=0
const limit=()=>Math.max(0,track.scrollWidth-track.clientWidth)
const step=()=>track.children[1].offsetLeft-track.children[0].offsetLeft
const centerMode=matchMedia('(hover: none), (pointer: coarse), (any-pointer: coarse) and (max-width: 1366px)')
const counter=$('#catalog-count'),progress=$('#catalog-progress')
const number=n=>String(n).padStart(2,'0')
function updateMeter(){
 const total=track.children.length
 const span=track.children[1].getBoundingClientRect().left-track.children[0].getBoundingClientRect().left
 if(span<=0)return
 const left=Math.max(0,Math.min(track.scrollLeft,limit()))
 const first=Math.min(total,1+Math.round(left/span))
 const last=centerMode.matches?first:Math.min(total,Math.max(first,Math.round((left+track.clientWidth+span-track.children[0].offsetWidth)/span)))
 const label=(first===last?number(first):number(first)+'–'+number(last))+' / '+number(total)
 if(counter.textContent===label)return
 counter.textContent=label
 progress.style.transform='scaleX('+(last/total)+')'
}
let centeredCard=null
function highlightCenter(){
 const index=Math.round(track.scrollLeft/step())
 const card=centerMode.matches?track.children[Math.max(0,Math.min(index,track.children.length-1))]:null
 if(card===centeredCard)return
 centeredCard?.classList.remove('is-center')
 card?.classList.add('is-center')
 centeredCard=card
}
function configureCards(){
 track.classList.toggle('center-mode',centerMode.matches)
 sync()
}
function sync(){
 highlightCenter()
 updateMeter()
 prev.disabled=track.scrollLeft<1
 next.disabled=track.scrollLeft>=limit()-3
 clearTimeout(timer);timer=setTimeout(()=>target=null,180)
}
function move(dir){
 const start=target??track.scrollLeft,span=step()
 target=Math.min(limit(),Math.max(0,(dir>0?Math.floor((start+1)/span)+1:Math.ceil((start-1)/span)-1)*span))
 track.scrollTo({left:target,behavior:calm?'instant':'smooth'})
}
prev.onclick=()=>move(-1);next.onclick=()=>move(1)
centerMode.addEventListener('change',configureCards);configureCards()
track.addEventListener('scroll',sync);new ResizeObserver(sync).observe(track)
track.onkeydown=e=>{if(['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();move(e.key==='ArrowLeft'?-1:1)}}
$('#catalog').addEventListener('wheel',e=>{
 if(e.ctrlKey||e.shiftKey||!e.deltaY||Math.abs(e.deltaX)>Math.abs(e.deltaY))return
 const bounds=track.getBoundingClientRect();if(bounds.top>innerHeight*.55||bounds.bottom<innerHeight*.4)return
 const dir=Math.sign(e.deltaY),pos=track.scrollLeft
 if((dir<0&&pos<3)||(dir>0&&pos>=limit()-3))return
 e.preventDefault();e.stopPropagation()
 const t=performance.now()
 if(t-previous>160||Math.sign(acc)!==dir)acc=0
 previous=t;acc+=e.deltaY*(e.deltaMode?40:1)
 if(Math.abs(acc)>=24&&t-last>115){move(dir);last=t;acc=0}
},{passive:false})
track.onpointerdown=e=>{
 if(e.pointerType!=='mouse'||e.button||e.target.closest('button'))return
 blockClick=false;held={x:e.clientX,start:track.scrollLeft}
}
track.ondragstart=e=>e.preventDefault()
track.onpointermove=e=>{
 if(!held)return
 if(!e.buttons){held=null;return}
 const dx=e.clientX-held.x
 if(!blockClick&&Math.abs(dx)<5)return
 track.setPointerCapture(e.pointerId);blockClick=true;track.classList.add('dragging')
 track.scrollLeft=held.start-dx
}
track.onpointerup=track.onpointercancel=()=>{
 held=null;track.classList.remove('dragging');setTimeout(()=>blockClick=false,0)
}
track.addEventListener('click',e=>{if(blockClick){e.preventDefault();e.stopPropagation()}},true)
}

const ray=new T.Raycaster(),floor=new T.Plane(new T.Vector3(0,1,0),0)
function point(e){let r=stage.getBoundingClientRect();ray.setFromCamera({x:(e.clientX-r.left)*2/r.width-1,y:1-(e.clientY-r.top)*2/r.height},camera);return ray.ray.intersectPlane(floor,new T.Vector3())}
canvas.onpointerdown=e=>{if(drag)return
let start=point(e),hit=ray.intersectObjects(models,true)[0],n=hit?.object.userData.index??-1
canvas.setPointerCapture(e.pointerId);drag={n,id:e.pointerId,start,x:e.clientX,a:angle,prev:(state.list[n]||personAt(n))?.slice()};if(n>=0){select(n);before()}}
canvas.onpointermove=e=>{if(!drag||e.pointerId!==drag.id)return;let {n,prev,start}=drag
if(n<0){angle=drag.a+(e.clientX-drag.x)*.009;frame();return}
let d=point(e).sub(start),item=state.list[n]||personAt(n),m=models[n];if(personAt(n)&&item[6]>=0)return;item[1]=Math.round(prev[1]+d.x);item[2]=Math.round(prev[2]+d.z);m.position.set(item[1],1,item[2]);for(const [i,p] of (state.people||[]).entries()){if(p[6]===n){attach(p,state.list);models[state.list.length+i].position.set(p[1],1,p[2])}}outline.update();outline.material.color.setHex(valid(state.list)?0x0058a3:0xffda00);frame()}
canvas.onpointerup=canvas.onpointercancel=canvas.onlostpointercapture=e=>{if(!drag||drag.id!==e.pointerId)return
let {n,prev}=drag;drag=null;if(n<0)return
if((state.list[n]||personAt(n)).join()===prev.join()){pending=null;if(editor)select(n);else{select(-1);if(e.type==='pointerup')openEditor('select='+n)}}else{const moved=editor&&!personAt(n)&&valid(state.list);check(personAt(n)?n:-1);if(moved)window.labMetrics?.event('furniture_place',{method:'move'})}}
if(!editor){
const looks=[
 ['거실','함께 쉬는 거실','큰 소파부터 놓아보세요. 테이블과 소파 사이에 앉고 일어날 자리를 남겨두세요.',0],
 ['홈 오피스','집중하는 홈 오피스','책상 옆에 서랍을 놓아보세요. 의자를 뒤로 빼도 테이블에 닿지 않게 간격을 맞춰주세요.',6],
 ['라운지','책이 있는 라운지','책장은 벽에 모아보세요. 방 가운데를 비우면 창가 소파까지 걸어가기 편해요.',4]
]
$('#themes').innerHTML=looks.map(([tab])=>'<button>'+tab+'</button>').join('')
function show(i){
 if(view===i&&$('#shots img'))return
 view=i
 const [,title,copy,k]=looks[i],item=$('#look-item')
 $('#ideas').dataset.look=i
 $('#look-name').textContent=title
 $('#look-note').innerHTML=copy.split('. ').join('.<br>')
 $('#look-number').textContent='0'+(i+1)+' / 03'
 $('#shots').innerHTML='<img alt="'+title+' 가구 배치" src="'+shots[i]+'">'
 item.href=urls[k]
 item.innerHTML='<img src="'+thumb[k]+'" alt=""><span><b>'+catalog[k][0]+'</b>'+catalog[k][1]+'</span><i aria-hidden="true">↗</i>'
 item.setAttribute('aria-label',name(k)+' IKEA 제품 보기 (새 탭)')
 ;[...$('#themes').children].forEach((b,j)=>{b.classList.toggle('on',j===i);b.setAttribute('aria-pressed',String(j===i))})
 if(tween)gsap.from('#shots img',{opacity:0,y:15,duration:.4})
}
show(0)
;[...$('#themes').children].forEach((b,i)=>b.onclick=()=>{
 if(!calm){const s=$('#ideas'),bar=$('header').offsetHeight;scrollTo({top:s.offsetTop-bar+(s.offsetHeight-innerHeight+bar)*[.06,.5,.94][i],behavior:'instant'})}
 show(i)
})
$('#apply').onclick=()=>openEditor('layout='+view)

import('./motion.js?v=14').then(({start})=>start({shots,thumb,catalog,show,calm,createPreview}))
}
new ResizeObserver(resize).observe(stage);resize();sync()
if(editor){
 const params=new URLSearchParams(location.search)
 const validParam=(key,n)=>params.has(key)&&/^\d+$/.test(params.get(key))&&+params.get(key)<n
 if(validParam('venue',venueTemplates().length)){
  const picker=$('#venue')
  picker.value=params.get('venue');picker.onchange()
  $('#floorPanel details').open=true
  if(!hadRoom){
   const i=+picker.value,[kind,w,d,list]=venueTemplates()[i]
   before();state={...state,kind,w,d,list:structuredClone(list),layout:i<3?i:0,openings:[]};commit()
  }else notify('기존 배치가 있어요. 현재 층 교체 또는 새 층에 추가를 선택하세요.')
 }else if(validParam('tool',5)){
  const id=['pyeong','openings','floorPanel details','people-panel','save'][+params.get('tool')]
  const el=$('#'+id)
  if(el.tagName==='DETAILS')el.open=true
  requestAnimationFrame(()=>{el.scrollIntoView({block:'center'});(el.querySelector('summary')||el).focus({preventScroll:true})})
 }else if(validParam('layout',3)){before();state={below:state.below,above:state.above,trash:state.trash,w:440,d:360,layout:+params.get('layout'),list:structuredClone(presets[+params.get('layout')])};commit()}
 else if(validParam('add',catalog.length))add(+params.get('add'))
 else if(validParam('select',models.length))select(+params.get('select'))
 if(location.search)window.history.replaceState(null,'',location.pathname)
}
window.addEventListener('storage',e=>{
 if(e.key!=='nordicRoom'||!e.newValue||drag)return
 const next=JSON.parse(e.newValue)
 if(JSON.stringify(state)!==e.newValue){state=next;history=[];future=[];pending=null;commit()}
})

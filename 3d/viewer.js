import * as THREE from 'three';
import {OrbitControls} from 'three/addons/controls/OrbitControls.js';
import {RoomEnvironment} from 'three/addons/environments/RoomEnvironment.js';
import {clip,H,colours,surfaces} from './kit.js';
import {arrived} from './load.js';

const $=s=>document.querySelector(s),stage=$('#stage'),nav=$('nav'),say=$('#say'),wait=$('#wait'),calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
// Swahili, used when the page is opened with ?lang=sw
const sw=new URLSearchParams(location.search).get('lang')==='sw',SW={
'Nailala Homes in 3D':'Nyumba za Nailala Homes kwa 3D','Opening the house…':'Nyumba inafunguliwa…','Drag to turn it. Tap a room to step inside.':'Buruta kuizungusha. Gusa chumba kuingia ndani.','Back':'Rudi',
'Built from the owner’s videos and photos. Room sizes and positions are approximate.':'Imetengenezwa kutokana na video na picha za mmiliki. Ukubwa na mpangilio wa vyumba ni wa makadirio.','Whole house':'Nyumba nzima','Play tour':'Anza ziara','Stop tour':'Simamisha ziara','Rooms':'Vyumba','Choose a house':'Chagua nyumba',
'Mikocheni house':'Nyumba ya Mikocheni','Tegeta garden house':'Nyumba ya Tegeta','Mbezi Beach dome house':'Nyumba ya kuba ya Mbezi Beach','Mbezi garden home':'Nyumba ya Mbezi',
'Garden and dome':'Bustani na kuba','Blue dome, garden seats and a big shade tree.':'Kuba la bluu, viti vya bustanini na mti mkubwa wa kivuli.','Glass doors to the garden, a grey sofa and rattan tables.':'Milango ya kioo ya bustanini, sofa ya kijivu na meza za ukindu.','Open kitchen':'Jiko la wazi','Stone-topped island, gas hob, small fridge and washing machine.':'Meza ya katikati ya jiwe, jiko la gesi, friji ndogo na mashine ya kufulia.','Round bedroom':'Chumba cha mviringo','A double bed under the dome, with seven paintings.':'Kitanda kikubwa chini ya kuba, na michoro saba.','Wardrobe side':'Upande wa kabati','Open wardrobe and garden windows in the round bedroom.':'Kabati la wazi na madirisha ya bustani katika chumba cha mviringo.','Second bedroom':'Chumba cha pili','A double bed, with its own shower room.':'Kitanda kikubwa, na bafu lake.','Shower room':'Chumba cha kuogea','Carved washstand, blue tiles, toilet and shower.':'Meza ya sinki iliyochongwa, vigae vya bluu, choo na shawa.','Bathroom':'Bafu','Walk-in shower with blue patterned tiles.':'Shawa ya wazi yenye vigae vya bluu vyenye nakshi.',
'Front and garden':'Mbele na bustani','The front door and the garden.':'Mlango wa mbele na bustani.','Corner sofa, TV and air conditioning.':'Sofa ya kona, TV na kiyoyozi.','Breakfast table':'Meza ya kifungua kinywa','A small table for two under six paintings.':'Meza ndogo ya watu wawili chini ya michoro sita.','Fridge, gas cooker, pans and shelves.':'Friji, jiko la gesi, sufuria na rafu.','Bedroom 1':'Chumba 1','A double bed, open wardrobe and wall fan.':'Kitanda kikubwa, kabati la wazi na feni ya ukutani.','Bedroom 2':'Chumba 2','Windows on two sides, air conditioning and a wall fan.':'Madirisha pande mbili, kiyoyozi na feni ya ukutani.','Toilet':'Choo','Toilet and small basin.':'Choo na sinki dogo.','Shower':'Bafu la kuogea','Shower with its own window.':'Shawa yenye dirisha lake.',
'Gas cooker with oven, washing machine and fridge.':'Jiko la gesi lenye oveni, mashine ya kufulia na friji.','Screened porch':'Baraza lenye wavu','Red tiles and mesh screens, beside the front door.':'Vigae vyekundu na wavu, kando ya mlango wa mbele.','A double bed with a black iron frame, and a clothes rack.':'Kitanda kikubwa cha chuma cheusi, na rafu ya nguo.','A double bed against a pink wall, and air conditioning.':'Kitanda kikubwa mbele ya ukuta wa waridi, na kiyoyozi.',
'Outside':'Nje','The porch, front door and yard.':'Baraza, mlango wa mbele na uwanja.','Hall and desk':'Ukumbi na meza','A desk with its own corner, just inside the front door.':'Meza ya kufanyia kazi kwenye kona yake, karibu na mlango wa mbele.','Living room':'Sebule','Sofa, armchairs, TV and air conditioning.':'Sofa, viti vya mkono, TV na kiyoyozi.','Dining':'Sehemu ya chakula','A teak table for five and the fridge, next to the kitchen.':'Meza ya mbao ya watu watano na friji, karibu na jikoni.','Kitchen':'Jikoni','Gas cooker, microwave, kettle, pots and dishes.':'Jiko la gesi, maikrowevu, birika, sufuria na vyombo.','Washroom':'Choo cha wageni','A guest basin, with the toilet behind the white door.':'Sinki la wageni, na choo nyuma ya mlango mweupe.','Double bedroom':'Chumba cha kitanda kikubwa','A double bed, open wardrobe and its own bathroom.':'Kitanda kikubwa, kabati la wazi na bafu lake.','Bathroom 1':'Bafu 1','Basin, toilet and shower, off the double bedroom.':'Sinki, choo na shawa, ndani ya chumba cha kitanda kikubwa.','Twin bedroom':'Chumba cha vitanda viwili','Two beds side by side and its own bathroom.':'Vitanda viwili pamoja na bafu lake.','Bathroom 2':'Bafu 2','Basin, toilet and shower, off the twin bedroom.':'Sinki, choo na shawa, ndani ya chumba cha vitanda viwili.',
'Front and driveway':'Mbele na njia ya gari','The front door, off a long driveway lined with palms.':'Mlango wa mbele, kando ya njia ndefu yenye michikichi.','Garden':'Bustani','Lawn, clipped hedge and pink bougainvillea.':'Nyasi, ua wa majani na maua ya bougainvillea ya waridi.','Sofa, green armchairs, TV and air conditioning.':'Sofa, viti vya kijani, TV na kiyoyozi.','A table for six beside the picture wall.':'Meza ya watu sita kando ya ukuta wa picha.','Louvred cupboards, sink, microwave and long worktop.':'Makabati ya mbao, sinki, maikrowevu na meza ndefu ya jikoni.','Laundry corner':'Sehemu ya kufulia','Gas hob, washing machine and fridge.':'Jiko la gesi, mashine ya kufulia na friji.','Room 1':'Chumba 1','A double bed, clothes rack and ironing board.':'Kitanda kikubwa, rafu ya nguo na meza ya kupigia pasi.','Room 2':'Chumba 2','A double bed and air conditioning.':'Kitanda kikubwa na kiyoyozi.','Shared bathroom':'Bafu la pamoja','Basin, with the toilet and shower behind separate doors.':'Sinki, na choo na shawa kila kimoja na mlango wake.','Main bedroom':'Chumba kikuu','The biggest bed, with windows on two sides.':'Kitanda kikubwa zaidi, na madirisha pande mbili.','Dressing room':'Chumba cha kuvalia','Open racks between the main bedroom and its bathroom.':'Rafu za wazi kati ya chumba kikuu na bafu lake.','Main bathroom':'Bafu kuu','Basin, toilet, shower and water heater.':'Sinki, choo, shawa na hita ya maji.'};
const L=t=>{if(sw&&!SW[t])console.warn('No Swahili for',t);return sw?SW[t]??t:t};
if(sw){document.documentElement.lang='sw';document.title=L('Nailala Homes in 3D');for(const e of[wait.querySelector('span'),say,$('footer p'),$('#back')])e.textContent=L(e.textContent.trim());nav.ariaLabel=L('Rooms');$('#homes').ariaLabel=L('Choose a house')}
let R;try{R=new THREE.WebGLRenderer({antialias:true,alpha:true})}catch(e){wait.className='failed';wait.innerHTML='<p></p>';wait.firstChild.textContent=sw?'Simu au kompyuta hii haiwezi kuonyesha 3D.':'This device cannot show 3D.';throw e}
R.setPixelRatio(Math.min(devicePixelRatio,2));R.shadowMap.enabled=true;R.shadowMap.type=THREE.PCFSoftShadowMap;R.localClippingEnabled=true;
R.toneMapping=THREE.ACESFilmicToneMapping;R.toneMappingExposure=1.02;stage.prepend(R.domElement);
const scene=new THREE.Scene(),cam=new THREE.PerspectiveCamera(40,1,.05,160);
const pm=new THREE.PMREMGenerator(R),plain=pm.fromScene(new RoomEnvironment(),.04).texture;scene.environment=plain;scene.environmentIntensity=.62;
const sun=new THREE.DirectionalLight('#fff1dd',2.3);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);sun.shadow.bias=-.0004;sun.shadow.normalBias=.03;sun.shadow.autoUpdate=false;
scene.add(sun,sun.target,new THREE.HemisphereLight('#fffaf2','#b9a996',.75));
const sky=new THREE.Color('#bfe0f2'),haze=new THREE.Color('#eef3f4');

// ---------- houses are built the first time they are opened
const makers={'mbezi-beach':()=>import('./mbezi-beach.js'),mikocheni:()=>import('./mikocheni.js'),mbezi:()=>import('./mbezi.js'),tegeta:()=>import('./tegeta.js')},built={};let wanted,hs=null,rooms=[],labels=[];
// While a house loads: its photo, and how much has arrived.
function cover(key){wait.className='';if(!wait.isConnected)stage.append(wait);wait.style.backgroundImage=`url(../photos/${key}-1-480.webp)`;arrived.tell=p=>{const n=Math.round(p*100);wait.querySelector('b').textContent=n+'%';wait.querySelector('i i').style.width=n+'%'};surfaces.hold=new Promise(f=>surfaces.free=f);arrived.tell(.05)}
const uncover=()=>{if(!wait.isConnected||wait.className)return;requestAnimationFrame(()=>{wait.className='gone';setTimeout(()=>wait.className==='gone'&&wait.remove(),600)})};
async function open(key){stopTour();wanted=key;const made=built[key]??(cover(key),built[key]=await makers[key]().then(m=>(arrived.tell(.25),m.default())));if(wanted!==key)return;uncover();$('#homes').querySelectorAll('button').forEach(b=>{b.setAttribute('aria-pressed',b.dataset.h===key);if(b.dataset.h===key)b.parentNode.scrollLeft=b.offsetLeft-60});
  $('#back').href=`../${sw?'sw/':''}${key}/`;history.replaceState(null,'','#'+key);
  if(hs)for(const n of['house','onWall','caps','inside','roof'])hs[n].visible=false,scene.remove(hs[n]);
  hs=made;rooms=hs.rooms;R.toneMapping=hs.real?THREE.NeutralToneMapping:THREE.ACESFilmicToneMapping;R.toneMappingExposure=hs.real?1.15:1.02;scene.environment=plain;scene.environmentIntensity=.62;
  for(const n of['house','onWall','caps','inside','roof'])scene.add(hs[n]);hs.house.visible=true;
  const[a,b,c,d]=hs.box,r=Math.max(c-a,d-b)*.62+2;sun.target.position.set((a+c)/2,0,(b+d)/2);sun.position.set((a+c)/2+10,15,(b+d)/2+11);Object.assign(sun.shadow.camera,{left:-r,right:r,top:r,bottom:-r,near:1,far:50});sun.shadow.camera.updateProjectionMatrix();
  nav.replaceChildren();btn(L('Whole house'),()=>{stopTour();go(-1)},-1);tb=btn(L('Play tour'),()=>tour?stopTour():(tour=1,tb.textContent=L('Stop tour'),next()));tb.id='tour';rooms.forEach((r,i)=>btn(L(r[0]),()=>{stopTour();go(i)},i));
  $('#labels').replaceChildren();labels=rooms.map((r,i)=>{if(!r[4]||r[5])return;const b=document.createElement('button');b.className='label';b.textContent=L(r[0]);b.onclick=()=>go(i);b.tabIndex=-1;$('#labels').append(b);return[b,new THREE.Vector3(r[4][0],.9,r[4][1])]}).filter(Boolean);
  state='';wide=0;go(-1,true)}
document.querySelectorAll('#homes button').forEach(b=>b.onclick=()=>{if(b.getAttribute('aria-pressed')==='true')return;open(b.dataset.h).catch(fail)});

// ---------- moving around
const orbit=new OrbitControls(cam,R.domElement);orbit.enableDamping=true;orbit.maxPolarAngle=1.32;orbit.minPolarAngle=.12;orbit.minDistance=6;orbit.maxDistance=70;orbit.enablePan=false;
let at=-1,yaw=0,pitch=0,fly=null,tour=0,dirty=true,wide=0,tb,timer,W=1,Hh=1,state='';
const mid=()=>new THREE.Vector3(hs.centre[0],0,hs.centre[1]);
const lookDir=(y,p)=>new THREE.Vector3(-Math.sin(y)*Math.cos(p),Math.sin(p),-Math.cos(y)*Math.cos(p));
// Far enough back that the whole house fits under the title.
function homePos(){const d=new THREE.Vector3(...hs.start).normalize(),c=new THREE.PerspectiveCamera(40,W/Hh,.1,200),[a,b,x,z]=hs.box;
  if(W/Hh<.9)d.set(d.x*.25,d.y,d.z).normalize();const top=W/Hh<.9?.72:.9;
  const fits=r=>{c.position.copy(mid()).addScaledVector(d,r);c.lookAt(mid());c.updateProjectionMatrix();c.updateMatrixWorld(true);return[[a,b],[a,z],[x,b],[x,z]].every(([p,q])=>[0,1.3].every(y=>{const v=new THREE.Vector3(p,y,q).project(c);return Math.abs(v.x)<.97&&v.y>-.95&&v.y<top}))};
  let r=6;while(r<70&&!fits(r))r+=.5;return c.position}
function go(i,quick){at=i;document.body.classList.toggle('in',i>=0);[...nav.children].forEach(b=>b.dataset.i!==undefined&&b.setAttribute('aria-pressed',+b.dataset.i===i));
  const b=nav.querySelector(`[data-i="${i}"]`);b&&nav.scrollTo({left:b.offsetLeft-nav.clientWidth/2+b.offsetWidth/2,behavior:calm?'auto':'smooth'});
  $('h1').textContent=L(i<0?hs.name:rooms[i][0]);say.textContent=L(i<0?'Drag to turn it. Tap a room to step inside.':rooms[i][3]);
  const p=i<0?homePos():new THREE.Vector3(...rooms[i][1]),t=i<0?mid():new THREE.Vector3(...rooms[i][2]);
  reflect(i);orbit.enabled=false;const d=t.clone().sub(p).normalize();
  const q=new THREE.Quaternion().setFromRotationMatrix(new THREE.Matrix4().lookAt(p,t,new THREE.Vector3(0,1,0)));
  yaw=Math.atan2(-d.x,-d.z);pitch=Math.asin(d.y);
  fly={t:quick||calm?1:0,p0:cam.position.clone(),p1:p.clone(),q0:cam.quaternion.clone(),q1:q,c0:clip.constant,c1:i<0?1.35:H+1,f0:cam.fov,f1:i<0?40:cam.aspect<1?78:66}}
// What shiny things in a room reflect: the room itself, captured once from its middle.
const seen=new Map(),eye=new THREE.CubeCamera(.05,60,new THREE.WebGLCubeRenderTarget(256,{type:THREE.HalfFloatType}));
function reflect(i){if(!hs.real||i<0){scene.environment=plain;scene.environmentIntensity=.3;return}const k=hs.name+i;if(!seen.has(k)){const c=clip.constant,v=['caps','onWall','inside','roof'].map(n=>hs[n].visible),b=scene.background;clip.constant=H+1;hs.caps.visible=hs.roof.visible=false;hs.onWall.visible=hs.inside.visible=true;scene.background=haze;scene.environment=plain;const r=rooms[i],m=r[4]??[r[1][0],r[1][2]];eye.position.set((m[0]+r[1][0])/2,1.35,(m[1]+r[1][2])/2);const s=sun.intensity;sun.intensity=0;eye.update(R,scene);sun.intensity=s;seen.set(k,pm.fromCubemap(eye.renderTarget.texture).texture);clip.constant=c;['caps','onWall','inside','roof'].forEach((n,j)=>hs[n].visible=v[j]);scene.background=b}scene.environment=seen.get(k);scene.environmentIntensity=1}
function step(dt){
  if(fly){fly.t=Math.min(1,fly.t+dt/1.25);const k=fly.t*fly.t*(3-2*fly.t);cam.position.lerpVectors(fly.p0,fly.p1,k);cam.quaternion.slerpQuaternions(fly.q0,fly.q1,k);clip.constant=fly.c0+(fly.c1-fly.c0)*k;cam.fov=fly.f0+(fly.f1-fly.f0)*k;cam.updateProjectionMatrix();
    if(fly.t===1){fly=null;if(at<0){orbit.target.copy(mid());orbit.enabled=true;orbit.update()}}dirty=true}
  else if(at<0&&orbit.update())dirty=true;
  const cut=clip.constant<2.6,out=at>=0&&!rooms[at][4]||rooms[at]?.[0]==='Garden';hs.caps.visible=clip.constant<1.5;hs.onWall.visible=!cut;hs.inside.visible=!cut&&!out;hs.roof.visible=!cut&&out;scene.background=cut?null:hs.real&&!out?haze:sky;if(hs.real)sun.intensity=cut?.9:out?2.2:0;else sun.intensity=2.3}
const walk=p=>{fly={t:0,p0:cam.position.clone(),p1:new THREE.Vector3(p.x,Math.max(0,p.y)+1.58,p.z),q0:cam.quaternion.clone(),q1:cam.quaternion.clone(),c0:clip.constant,c1:clip.constant,f0:cam.fov,f1:cam.fov}};
// drag to look, tap the floor to walk, pinch or wheel to zoom
const pts=new Map();let moved=0,pinch=0;const el=R.domElement;
el.addEventListener('pointerdown',ev=>{stopTour();pts.set(ev.pointerId,[ev.clientX,ev.clientY]);moved=0;pinch=0;dirty=true});
addEventListener('pointermove',ev=>{const o=pts.get(ev.pointerId);if(!o)return;const dx=ev.clientX-o[0],dy=ev.clientY-o[1];moved+=Math.abs(dx)+Math.abs(dy);pts.set(ev.pointerId,[ev.clientX,ev.clientY]);dirty=true;if(at<0||fly)return;
  if(pts.size===2){const[a,b]=[...pts.values()],d=Math.hypot(a[0]-b[0],a[1]-b[1]);if(pinch)zoom((pinch-d)*.12);pinch=d;return}
  const s=cam.fov/Hh*Math.PI/180;yaw+=dx*s;pitch=Math.max(-1.2,Math.min(1.1,pitch+dy*s));turn()});
const end=ev=>{if(pts.delete(ev.pointerId)&&ev.type==='pointerup'&&moved<8&&!pts.size)tap(ev)};addEventListener('pointerup',end);addEventListener('pointercancel',end);
el.addEventListener('wheel',ev=>{if(at>=0){ev.preventDefault();zoom(ev.deltaY*.03)}},{passive:false});
const zoom=d=>{cam.fov=Math.max(30,Math.min(85,cam.fov+d));cam.updateProjectionMatrix();dirty=true},turn=()=>{cam.lookAt(cam.position.clone().add(lookDir(yaw,pitch)));dirty=true};
const ray=new THREE.Raycaster();
function tap(ev){const r=el.getBoundingClientRect();ray.setFromCamera(new THREE.Vector2((ev.clientX-r.left)/W*2-1,1-(ev.clientY-r.top)/Hh*2),cam);const hit=ray.intersectObject(hs.house,true).find(h=>!h.object.material.transparent&&(at>=0||h.point.y<1.35));if(!hit)return;if(at<0)go(hs.pick(hit.point));else if(!fly&&hit.object.userData.floor)walk(hit.point)}
addEventListener('keydown',ev=>{if(ev.key==='Escape')return go(-1);if(at<0||fly)return;const k={ArrowLeft:[.09,0],ArrowRight:[-.09,0],ArrowUp:[0,.06],ArrowDown:[0,-.06]}[ev.key];if(k){ev.preventDefault();yaw+=k[0];pitch+=k[1];turn()}});

// ---------- buttons, labels, tour
function btn(t,f,i){const b=document.createElement('button');b.textContent=t;b.onclick=f;if(i!==undefined){b.dataset.i=i;b.setAttribute('aria-pressed','false')}nav.append(b);return b}
function next(){if(!tour)return;if(tour>rooms.length){stopTour();go(-1);return}go(tour-1);tour++;timer=setTimeout(next,4600)}function stopTour(){if(!tour)return;tour=0;clearTimeout(timer);tb.textContent=L('Play tour')}
function place(){if(at>=0)return;const used=[],top=$('header').offsetHeight+10,title=Math.max(say.offsetWidth,$('h1').textContent.length*20)+30;for(const[b,v]of labels){const p=v.clone().project(cam);let x=(p.x+1)/2*W,y=(1-p.y)/2*Hh;const w=b.offsetWidth/2+3;x=Math.max(w,Math.min(W-w,x));const y0=y;let ok=false;for(const o of[0,16,-16,33,-33]){y=y0+o;if(!(y<top&&x-w<title)&&!used.some(u=>Math.abs(u[0]-x)<u[2]+w&&Math.abs(u[1]-y)<33)){ok=true;break}}if(ok)used.push([x,y,w]);b.style.transform=`translate(${x}px,${y}px) translate(-50%,-50%)`;b.style.visibility=!ok||y>Hh-14||y<14?'hidden':''}}
function size(){W=stage.clientWidth;Hh=stage.clientHeight;if(!W||!Hh)return;R.setSize(W,Hh,false);cam.aspect=W/Hh;cam.updateProjectionMatrix();if(hs&&at<0&&!fly){cam.position.copy(homePos());orbit.update()}dirty=true}
function fail(e){console.error(e);delete built[wanted];if(!wait.isConnected)stage.append(wait);wait.className='failed';wait.replaceChildren(Object.assign(document.createElement('p'),{textContent:sw?'Nyumba haikufunguka. Angalia mtandao wako, kisha fungua ukurasa upya.':'The house did not load. Check your connection, then reload the page.'}))}
// Photo surfaces fill in as they arrive.
surfaces.onchange=all=>{if(all&&hs){for(const t of seen.values())t.dispose();seen.clear();reflect(at)}dirty=true};
const watch=new ResizeObserver(size);watch.observe(stage);size();
let last=performance.now();
function frame(now){const dt=Math.min(.05,(now-last)/1000);last=now;if(!hs)return;step(dt);const s=[hs.name,hs.caps.visible,hs.onWall.visible,hs.inside.visible,hs.roof.visible].join();if(s!==state){state=s;sun.shadow.needsUpdate=true;dirty=true}if(!dirty)return;dirty=false;R.render(scene,cam);place()}
setTimeout(()=>{open(makers[location.hash.slice(1)]?location.hash.slice(1):'mikocheni').catch(fail);R.setAnimationLoop(frame)},60);
globalThis.house3d={go,open,info:()=>R.info.render};

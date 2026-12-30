// The Mbezi home. 1 unit = 1 metre. Living room: x 0..3.6, front at z 0. Kitchen, toilet and shower at the far end, bedrooms on the right.
// Built from photos alone: furniture and surfaces are hers, the way the rooms join up is a best guess.
import {rnd,rep,M,T,cl,white,black,steel,porc,sheet,sheer,gold,glow,mirror,leaf,leaf2,house,onWall,inside,roof,begin,add,B,S,C,group,tube,rod,H,wall,win,floor,ceil,XP,XN,ZN,e,plant,shelf,hip} from './kit.js';
import {real,photos,board,pillow,flat,pleats,metalBed,wallFan,aircon,finish} from './real.js';
import * as THREE from 'three';
let pics;
export default async function build(raw){
pics??=await photos([...['tile','brown','rug','weave','throw','throw2','bath','ktile','white','fold','basket','oak','curtain'],...Array.from({length:6},(_,i)=>'art'+i)].map(n=>['mz-'+n]).concat([['mz-cooker'],['tg-hedge'],['tg-lawn'],['tg-drive'],['tg-conifer']]));
const P=pics,paper=M('#eceae5',.92,cl),render=M('#ece4d2',.94,cl),brownF=M('#38231c',.4,cl),weave=real(P.weave,.92,[1,.43]),oak=real(P.oak,.5,[1.2,.4]),curt=T(P.curtain,.9,{side:2}),netC=new THREE.MeshStandardMaterial({color:'#efe3cd',transparent:true,opacity:.62,side:2,roughness:1,depthWrite:false}),door=M('#2e1a14',.35,cl),bathT=(w,h)=>T(rep(P.bath,w/.44,h/.62),.25,cl),linen=M('#fbfafa',.9),print=M('#eceef2',.9);
const parts=begin({wall:paper,out:render,skirt:M('#a59c8b',.5,cl),frame:brownF,curt:null});
const panel=(x1,z1,x2,z2,ry,h=2.1,mat)=>{const w=Math.abs(x2-x1)+Math.abs(z2-z1),o=add(new THREE.PlaneGeometry(w,h),mat??bathT(w,h),(x1+x2)/2,h/2,(z1+z2)/2,undefined,false);o.rotation.y=ry;return o};
// ---------- walls
wall(0,0,8.7,0,[[.75,2.35,.75,2.2],[3.95,4.85,0,2.1],[6.0,7.4,.85,2.15]],'+z');
wall(0,0,0,-7.8,[[1.3,3.1,.75,2.2]],'-x');
wall(0,-5.2,3.6,-5.2);wall(3.6,0,3.6,-7.8,[[.15,1.1,0,2.15],[5.7,6.6,0,2.1]]);
wall(5.1,0,5.1,-7.8,[[2.95,3.75,0,2.08],[4.05,4.85,0,2.08]]);wall(5.1,-3.9,8.7,-3.9);
wall(8.7,0,8.7,-7.8,[[5.1,6.7,.85,2.15]],'+x');wall(5.1,-7.8,8.7,-7.8,[[.7,1.7,.85,2.15]],'-z');
wall(0,-7.8,5.5,-7.8,[[1.2,2.2,1.1,2.1],[3.7,4.28,0,2.05],[4.5,5.08,0,2.05]],'');
wall(3.0,-7.8,3.0,-9.3,[],'-x');wall(4.38,-7.8,4.38,-9.3);wall(5.6,-7.8,5.6,-9.3,[],'+x');wall(3.0,-9.3,5.6,-9.3,[[.2,1.2,1.75,2.35],[1.55,2.45,1.75,2.35]],'-z');
B(.42,H,.8,paper,3.35,0,-4.78);
// ---------- windows: louvre bars, and the patterned grille by the sofa
const bars=(x,z,ry,w,y0,y1)=>{win(x,z,ry,w,y0,y1,false);const g=group(x,0,z,ry);for(let i=1;i<8;i++)rod([-w/2,y0+i*(y1-y0)/8,.075],[w/2,y0+i*(y1-y0)/8,.075],.008,white,g)};
bars(1.55,0,ZN,1.6,.75,2.2);bars(6.7,0,ZN,1.4,.85,2.15);bars(8.7,-5.9,XN,1.6,.85,2.15);bars(6.3,-7.8,0,1,.85,2.15);win(0,-2.2,XP,1.8,.75,2.2,false);
{const g=group(.09,0,-2.2,XP);for(const x of[-.45,0,.45]){for(const s of[-1,1]){board([x+s*.12,.78,0],[x+s*.12,1.15,0],.03,.02,white,g);board([x+s*.12,1.15,0],[x-s*.12,1.45,0],.03,.02,white,g);board([x+s*.12,1.45,0],[x-s*.12,1.75,0],.03,.02,white,g);board([x+s*.12,1.75,0],[x+s*.12,2.17,0],.03,.02,white,g)}}}
bars(1.7,-7.8,0,1,1.1,2.1);
const hang=(x,z,ry,L,list)=>{const d=group(x,0,z,ry,onWall);rod([-L,2.46,.13],[L,2.46,.13],.014,black,d);for(const s of[-1,1])C(.028,.028,.05,black,s*L,2.435,.13,d);for(const[q,w,m]of list)pleats(q,w,m,.13,d,2.5,.12,Math.round(w*7))};
hang(1.45,-e,ZN,1.35,[[-.75,1.15,netC],[.35,1.0,netC],[1.02,.5,curt]]);hang(e,-2.2,XP,1.35,[[-.6,1.2,netC],[.5,1.0,netC],[1.12,.42,curt]]);
hang(6.7,-e,ZN,1.05,[[-.85,.42,curt],[.85,.42,curt]]);hang(8.7-e,-5.9,XN,1.2,[[-.95,.46,curt],[.95,.46,curt]]);hang(6.3,-7.8+e,0,.95,[[-.7,.5,curt],[.7,.5,curt]]);
// ---------- floors and ceilings
const t=(a,b,c,d)=>floor(a,b,c,d,P.tile,1.35),br=floor(5.1,-7.8,8.7,-3.9,P.brown,1.2);t(0,-7.8,5.1,0);t(5.1,-3.9,8.7,0);t(3,-9.3,5.6,-7.8);br.material.roughness=.3;
for(const q of[[0,-7.8,5.1,0],[5.1,-7.8,8.7,0],[3,-9.3,5.6,-7.8]])ceil(...q);
for(const[a,b,c,d]of[[0,0,3.6,-5.2],[5.1,0,8.7,-3.9]]){for(const z of[b-.1,d+.1])B(c-a-.14,.06,.06,white,(a+c)/2,H-.075,z,inside);for(const x of[a+.1,c-.1])B(.06,.06,Math.abs(d-b)-.14,white,x,H-.075,(b+d)/2,inside)}
const down=(x,z)=>add(new THREE.CylinderGeometry(.05,.05,.014,20),new THREE.MeshBasicMaterial({color:'#fffdf6'}),x,H-.025,z,inside,false);down(1.8,-3.6);down(4.3,-3);down(4.3,-6.4);

// ---------- living room: corner sofa, nesting tables, rug
{const g=group(.55,0,-2.55,XP);// long side under the grille window; local x runs towards the front
const seat=(x,z,w,d)=>{S(w-.01,.24,d,weave,x,.13,z,g,.03);S(w-.01,.17,d-.02,weave,x,.34,z,g,.065)},foot=(x,z)=>C(.022,.016,.13,M('#7c3420',.4),x,0,z,g);
for(const x of[1.02,.02,-1.0])seat(-x,.02,1,.9);S(3.05,.62,.18,weave,0,.13,-.42,g,.05);for(const x of[-1,0,1]){const c=pillow(.96,.52,.26,weave,x,.47,-.2,g);c.rotation.x=-.22}S(.14,.52,.92,weave,1.56,.13,0,g,.05);
for(const[x,z]of[[-1.4,.4],[1.45,.4],[-.5,.4],[.5,.4]])foot(x,z)}
{const g=group(.55,0,-.55);S(.94,.24,.9,weave,0,.13,0,g,.03);S(.94,.17,.9,weave,0,.34,0,g,.065);for(const[x,w]of[[.98,1],[1.83,.68]]){S(w-.01,.24,.9,weave,x,.13,0,g,.03);S(w-.01,.17,.9,weave,x,.34,0,g,.065)}S(1.95,.62,.18,weave,.5,.13,.42,g,.05);const b=pillow(.95,.52,.26,weave,.95,.47,.22,g);b.rotation.set(.22,ZN,0);const c=pillow(.6,.52,.24,weave,.05,.47,.2,g);c.rotation.set(.2,ZN,0);C(.022,.016,.13,M('#7c3420',.4),2.1,0,-.38,g);
S(.42,.02,.94,T(P.throw,.95),1.9,.515,0,g,.008);S(.42,.3,.02,T(P.throw,.95),1.9,.22,-.47,g,.008);for(let i=0;i<20;i++)B(.008,.08,.008,M('#e9e2d2',.95),1.71+i*.02,.14,-.475,g,false)}
{const r=B(1.75,.016,2.3,T(P.rug,.98),2.05,.003,-2.55);B(1.78,.012,2.33,M('#efece6',.95),2.05,.002,-2.55)}
{const nest=(x,z,w,h)=>{const g=group(x,0,z);B(w,.035,w*.92,oak,0,h,0,g);for(const a of[-1,1])for(const b of[-1,1])B(.03,h,.03,black,a*(w/2-.02),0,b*(w*.46-.02),g);for(const b of[-1,1]){B(w-.04,.03,.03,black,0,h-.03,b*(w*.46-.02),g);B(w-.04,.025,.025,black,0,0,b*(w*.46-.02),g)}for(const a of[-1,1])B(.025,.025,w*.88,black,a*(w/2-.02),0,0,g)};nest(1.85,-2.45,.58,.5);nest(2.18,-2.62,.46,.42);
const o=add(new THREE.CircleGeometry(.2,48),T(P.basket,.9),1.85,.585,-2.45);o.rotation.x=-XP;const rim=add(new THREE.TorusGeometry(.2,.018,10,48),M('#d9cda6',.9),1.85,.59,-2.45);rim.rotation.x=XP;C(.19,.09,.04,M('#c9bb90',.9),1.85,.535,-2.45,undefined,40)}
// six paintings over the breakfast table
for(let i=0;i<6;i++){const g=group(.95+i*.285,0,-5.2+e,0,onWall);B(.19,1.0,.03,[white,white,white,white,T(P['art'+i],.5),white],0,1.18+(i%2)*.03,.015,g)}
{const g=group(1.75,0,-4.92);B(1.02,.035,.42,oak,0,.88,0,g);for(const a of[-.5,.5]){for(const b of[-.19,.19])B(.03,.9,.03,black,a,0,b,g);B(.03,.03,.4,black,a,0,0,g);B(.025,.2,.4,oak,a,.68,0,g)}B(1,.03,.03,black,0,.02,-.19,g);for(const x of[-.24,.24]){B(.4,.03,.34,oak,x,.52,.12,g);for(const a of[-.18,.18])for(const b of[-.04,.28])B(.025,.52,.025,black,x+a,0,b,g);for(const b of[-.04,.28])B(.36,.025,.025,black,x,0,b,g)}
const v=[[.04,0],[.05,.02],[.035,.07],[.05,.13],[.06,.18]].map(q=>new THREE.Vector2(...q));add(new THREE.LatheGeometry(v,28),new THREE.MeshStandardMaterial({color:'#3f9a63',roughness:.15,transparent:true,opacity:.85,side:2}),.05,.915,0,g)}
plant(.32,-4.8,{h:.85,n:9,m:leaf2,r:.12,ph:.24});plant(3.3,-4.05,{h:.62,n:9,potM:M('#8a7d55',.95),r:.15,ph:.3});
{const g=group(3.6-e,0,-2.35,XN,onWall);B(1.25,.72,.05,black,0,1.0,.03,g);B(1.21,.67,.005,M('#0b0c0f',.07),0,1.025,.057,g);B(.03,.55,.015,white,-.05,.45,.008,g);B(.24,.07,.03,white,-.12,.38,.015,g)}
aircon(e,-4.15,XP,'#d9cfb4');wallFan(3.14,2.05,-4.55,XN);

// ---------- hall and front door
{const g=group(3.98,0,-.05,1.45);B(.84,2.06,.05,door,.42,0,0,g);for(const[y,h]of[[.15,.7],[1.0,.9]])B(.6,h,.065,door,.42,y,0,g);rod([.76,1.02,.06],[.64,1.02,.06],.01,steel,g);for(const s of[-1,1])B(.07,2.14,.18,door,4.4+s*.45,0,0);B(.97,.07,.18,door,4.4,2.1,0,onWall)}
const ribbed=(x,z,ry,w)=>{const g=group(x,0,z,ry);B(w,2.02,.04,door,w/2,0,0,g);for(const f of[-1,1]){for(let i=0;i<14;i++)B(.012,.95,.012,door,w*.2+i*w*.6/13,.95,f*.024,g);B(w*.62,.6,.012,door,w/2,.2,f*.024,g);rod([w*.88,1.0,f*.06],[w*.7,1.0,f*.06],.01,steel,g);B(.035,.18,.008,steel,w*.89,.92,f*.024,g)}};
const jambs=(x,z,alongX,w)=>{for(const s of[-1,1])B(alongX?.06:.18,2.1,alongX?.18:.06,door,x+(alongX?s*w/2:0),0,z+(alongX?0:s*w/2));B(alongX?w+.06:.18,.06,alongX?.18:w+.06,door,x,2.07,z,onWall)};
jambs(5.1,-3.35,false,.8);jambs(5.1,-4.45,false,.8);jambs(3.99,-7.8,true,.58);jambs(4.79,-7.8,true,.58);
ribbed(5.16,-3.73,.05,.74);ribbed(5.16,-4.08,-.06,.74);ribbed(3.72,-7.84,2.3,.52);ribbed(5.06,-7.84,1.0,.52);

// ---------- kitchen
panel(e,-5.2,e,-7.8,XP,1.5,T(rep(P.ktile,2.6/.66,1.5/.98),.3,cl));panel(0,-7.8+e,3.6,-7.8+e,0,1.08,T(rep(P.ktile,3.6/.66,1.08/.98),.3,cl));panel(3.6-e,-6.6,3.6-e,-7.8,XN,1.5,T(rep(P.ktile,1.2/.66,1.5/.98),.3,cl));
{const g=group(.42,0,-5.62,XP);const f=M('#6d7f92',.28,{metalness:.55});S(.6,1.55,.6,f,0,.02,0,g,.02);B(.6,.02,.02,M('#cfd4d8',.3),0,1.02,.3,g);B(.6,.05,.03,M('#dfe3e6',.3),0,1.55,.29,g);B(.2,.03,.02,black,.18,.98,.305,g);C(.05,.05,.15,M('#5a3020',.5),.1,1.6,.1,g);for(let i=0;i<5;i++){const a=i*1.3;rod([.1,1.7,.1],[.1+Math.cos(a)*.08,1.95,.1+Math.sin(a)*.05],.008,oak,g);const b=S(.05,.09,.015,oak,.1+Math.cos(a)*.085,1.93,.1+Math.sin(a)*.05,g,.007);b.rotation.z=-Math.cos(a)*.3}}
{const g=group(.42,0,-6.4,XP);S(.55,.85,.58,M('#2c2d2f',.35),0,.02,0,g,.015);add(new THREE.PlaneGeometry(.55,.62),T(P.cooker,.3),0,.54,.293,g,false);B(.55,.02,.6,steel,0,.87,0,g);for(const x of[-.13,.13])for(const z of[-.13,.13]){C(.045,.05,.02,black,x,.89,z,g);for(const a of[0,XP])B(.2,.012,.012,black,x,.915,z,g).rotation.y=a}}
{const ir=M('#1d1614',.5),d=group(e,0,-6.75,XP,onWall);for(const y of[1.62,2.05]){for(let i=0;i<9;i++)rod([-.75,y,.03+i*.032],[.75,y,.03+i*.032],.005,ir,d);for(const s of[-1,1])add(new THREE.TorusGeometry(.07,.007,6,24),ir,s*.76,y+.07,.29,d);rod([-.75,y,.29],[.75,y,.29],.008,ir,d)}tube([[-.7,2.1,.02],[0,2.45,.02],[.7,2.1,.02]],.008,ir,d);for(const s of[-.6,.6])rod([s,1.5,.02],[s,2.1,.02],.01,ir,d);rod([-.75,1.52,.03],[.75,1.52,.03],.007,ir,d);
for(const[x,r]of[[-.45,.1],[-.2,.11],[.25,.17]]){C(r,r,.12,steel,x,1.63,.17,d,32);C(r*.96,r,.02,steel,x,1.75,.17,d,32);C(.015,.015,.03,steel,x,1.77,.17,d)}B(.34,.06,.2,M('#ece8e2',.6),.1,2.06,.16,d);C(.11,.09,.06,black,-.45,2.06,.16,d);for(const x of[-.12,.12]){const o=B(.17,.32,.016,oak,x,1.16,.03,d)}C(.07,.06,.02,black,-.35,1.25,.03,d).rotation.x=XP;rod([-.35,1.3,.03],[-.35,1.5,.03],.008,black,d)}
{const g=group(1.75,0,-7.5);B(2.4,.82,.54,M('#d8cdb8',.6),0,.04,0,g);for(let i=0;i<5;i++){B(.44,.66,.02,oak,-.96+i*.48,.1,.275,g);B(.02,.12,.02,steel,-.8+i*.48,.6,.292,g)}B(2.44,.04,.6,M('#5a5a5c',.2),0,.86,0,g);B(.75,.01,.42,steel,-.05,.902,0,g);B(.36,.008,.32,M('#83888b',.3,{metalness:.6}),-.2,.91,0,g);tube([[-.05,.9,-.2],[-.05,1.15,-.2],[-.05,1.18,-.08]],.012,steel,g)}

// ---------- bedroom 1, at the front
metalBed(6.18,-1.02,XP,1.5,'rail',linen,print,{throwM:T(P.throw2,.95)});
const step=(x,z,ry)=>{const g=group(x,0,z,ry);B(.42,.035,.4,oak,0,.62,0,g);B(.32,.03,.34,oak,-.04,.44,0,g);for(const y of[.6,0])for(const s of[-1,1]){B(.4,.022,.022,black,0,y,s*.18,g);B(.022,.022,.36,black,s*.19,y,0,g)}for(const[a,b]of[[-.19,.18],[-.19,-.18],[.12,-.18],[.12,.18]])B(.02,.62,.02,black,a,0,b,g)};
step(5.45,-2.12,XP);{const g=group(5.1+e,0,-2.35,XP,onWall);B(1.05,1.02,.04,[brownF,brownF,brownF,brownF,T(P.fold,.8),brownF],0,1.25,.02,g)}wallFan(5.1+e,2.08,-1.45,XP);shelf(7.0,-3.62,0);
// ---------- bedroom 2, at the back
metalBed(6.18,-6.35,XP,1.6,'rail',linen,print,{throwM:T(P.throw,.95)});step(5.5,-7.42,XP);{const g=group(5.1+e,0,-5.25,XP,onWall);B(.8,1.12,.04,[brownF,brownF,brownF,brownF,T(P.white,.7),brownF],0,1.2,.02,g)}aircon(5.1+e,-7.15,XP,'#ece7d8');wallFan(8.4,2.05,-7.8+e,0);

// ---------- toilet and shower, side by side
for(const[a,b]of[[3.0,4.38],[4.38,5.6]]){panel(a+e,-7.8,a+e,-9.3,XP);panel(b-e,-7.8,b-e,-9.3,XN);const o=panel(a,-9.3+e,b,-9.3+e,0,1.74)}
const pane=(x,w)=>{const g=group(x,0,-9.3);B(w,.6,.015,glow,0,1.75,.03,g,false);for(const s of[-1,0,1])B(.05,.66,.12,brownF,s*w/2,1.72,.03,g,false);for(const y of[1.71,2.33])B(w+.05,.05,.12,brownF,0,y,.03,g,false);for(const y of[1.95,2.15])rod([-w/2,y,.06],[w/2,y,.06],.006,white,g)};pane(3.7,1);pane(5.0,.9);
{const g=group(3.8,0,-8.95);S(.2,.36,.44,porc,0,0,.06,g,.07);const b=C(.19,.12,.2,porc,0,.2,.16,g,36);b.scale.z=1.3;const l=C(.195,.195,.03,M('#351014',.25),0,.4,.16,g,36);l.scale.z=1.3;S(.38,.36,.17,porc,0,.4,-.2,g,.05);C(.03,.03,.012,steel,0,.765,-.2,g);tube([[.35,1.5,-.26],[.36,.9,-.24],[.3,.5,-.2],[.2,.42,-.18]],.01,M('#d8cfb8',.6),g);C(.04,.04,.03,steel,.35,1.5,-.27,g).rotation.x=XP;C(.09,.07,.12,M('#b3203a',.5),-.4,0,-.1,g);rod([-.4,.1,-.1],[-.38,.38,-.1],.012,M('#1f6b43',.5),g)
const s=add(new THREE.SphereGeometry(.2,28,14,0,7,XP,XP),M('#fbfbf9',.16,{side:2}),-.62,.86,.5,g);s.scale.y=.7;const r=add(new THREE.TorusGeometry(.195,.015,8,32),porc,-.62,.86,.5,g);r.rotation.x=XP;const q=group(3+e,0,-8.95,XP,onWall);B(.5,.01,.14,new THREE.MeshStandardMaterial({color:'#dff0ee',transparent:true,opacity:.5}),0,1.75,.08,q);[['#e39a3a',.045],['#e8c81e',.03],['#3a9a4a',.03]].forEach(([c,r],i)=>C(r,r,.15,M(c,.5),-.12+i*.11,1.76,.08,q))}
{const g=group(5.0,0,-9.3+e,0,onWall);rod([0,1.05,.05],[0,2.4,.05],.012,steel,g);C(.09,.04,.05,steel,0,2.36,.14,g);for(const s of[-1,1]){C(.035,.035,.05,steel,s*.09,1.05,.02,g).rotation.x=XP;rod([0,1.03,.06],[s*.09,1.03,.06],.013,steel,g)}C(.016,.018,.09,steel,0,.93,.08,g);const d=C(.05,.05,.004,black,5.25,.004,-8.95)}

// ---------- outside: veranda, garden, boundary wall
{const y=floor(-8,-14,15,9,P.drive,3.6,-.1);y.material.roughness=1;y.userData.step=.9;const l=floor(-7.6,1.9,14.6,8.6,P.lawn,3,-.08);l.material.roughness=1;l.userData.step=.6;const l2=floor(8.95,-13.6,14.6,1.9,P.lawn,3,-.08);l2.material.roughness=1;l2.userData.step=.6;const v=floor(-.1,.07,8.8,1.8,P.tile,1.35,-.03);v.userData.step=.4}
const bw=M('#b9b2a4',.95),bal=M('#efece4',.8);for(const[x,z,w,d]of[[3.5,8.7,22,.2],[14.7,-2.5,.2,22]]){B(w,1.15,d,bw,x,-.1,z);B(w,.08,d+.06,bal,x,1.05,z);B(w,.08,d+.06,bal,x,1.55,z);const n=Math.round(Math.max(w,d)/.28);for(let i=0;i<n;i++){const k=(i+.5)/n-.5;C(.045,.06,.42,bal,x+(w>d?k*w:0),1.13,z+(w>d?0:k*d),undefined,8)}}
{const wd=M('#a87c4f',.8);for(const x of[.1,3,5.9,8.7])C(.05,.05,2.6,wd,x,0,1.75,roof);const m=M('#b9bec0',.5,{side:2,metalness:.3});const p=add(new THREE.PlaneGeometry(9.3,2.1),m,4.4,2.75,1.0,roof);p.rotation.x=-XP+.12}
hip(0,-9.3,8.7,0,H+.06,2.0,.5,T(rep(P.brown,1,1),.8,{side:2,color:'#d98a68'}));
// planting
const leaves=(x,y,z,rx,ry,rz,n,ms,s)=>{const sh=new THREE.Shape();sh.moveTo(0,-1);sh.quadraticCurveTo(.7,0,0,1);sh.quadraticCurveTo(-.7,0,0,-1);for(let i=0;i<n;i++){const u=rnd()*2-1,a=rnd()*6.283,r=.9+.2*rnd(),c=Math.sqrt(1-u*u),k=s*(.6+rnd()*.7),o=add(new THREE.ShapeGeometry(sh,2),ms[i%ms.length],x+c*Math.cos(a)*rx*r,y+u*ry*r,z+c*Math.sin(a)*rz*r);o.rotation.set(rnd()*6,rnd()*6,rnd()*6);o.scale.set(k,k,k)}const o=add(new THREE.SphereGeometry(1,20,14),T(rep(P.hedge,2,1),1),x,y,z);o.scale.set(rx*.95,ry*.95,rz*.95)};
const gA=M('#4f7f34',.9,{side:2}),gB=M('#86ab3f',.9,{side:2});for(const[x,z,r]of[[-6.4,7.6,.9],[-3.9,7.9,.8],[.2,7.9,.9],[8.4,7.9,.8],[13.6,7.4,1],[13.8,3.2,.9],[13.8,-1.5,1],[13.8,-6.4,1.1],[13.7,-11,1]])leaves(x,.55,z,r,.8,r,70,[gA,gB],.12);
for(const[x,z]of[[11.2,-5.9],[11.8,-9.6],[-4.6,5.4]]){tube([[x,-.1,z],[x+.1,1.3,z],[x-.1,2.5,z+.1]],.12,M('#8b7d68',.95));leaves(x,3.2,z,1.5,1.0,1.5,200,[gA,gB],.17)}
for(const[x,z]of[[.7,2.2],[2.9,2.3],[6.1,2.2],[8.2,2.3],[9.7,-1],[9.8,-3.8],[9.6,-7]])plant(x,z,{y:-.08,h:.95,n:14,ph:0,m:x%2>1?leaf:leaf2});

const rooms=[
['Front and garden',[2.0,1.7,7.4],[4.6,1.3,0],'The front door and the garden.',null],
['Living room',[3.15,1.6,-3.75],[.5,.75,-.7],'Corner sofa, TV and air conditioning.',[1.7,-2]],
['Breakfast table',[2.9,1.6,-1.15],[1.5,1.0,-5.1],'A small table for two under six paintings.',[1.7,-4.6]],
['Kitchen',[2.95,1.62,-5.75],[.3,1.15,-6.55],'Fridge, gas cooker, pans and shelves.',[1.8,-6.5]],
['Bedroom 1',[8.1,1.6,-.6],[5.5,.85,-2.3],'A double bed, open wardrobe and wall fan.',[7,-1.9]],
['Bedroom 2',[5.6,1.62,-4.4],[7.9,.8,-7.1],'Windows on two sides, air conditioning and a wall fan.',[7,-5.8]],
['Toilet',[4.0,1.62,-7.55],[3.72,.75,-9.2],'Toilet and small basin.',[3.65,-8.5]],
['Shower',[4.78,1.62,-7.55],[5.0,1.05,-9.2],'Shower with its own window.',[5.0,-8.7]]];
const pick=({x,z})=>{if(x<0||x>8.8||z>0||z<-9.4)return 0;if(z<-7.8)return x>=3&&x<4.38?6:x>=4.38&&x<5.6?7:0;if(x>5.1)return z<-3.9?5:4;if(x>3.6)return z<-6?6:1;return z<-5.2?3:z<-3.8?2:1};
const ok=await finish(parts,new Map([[mirror,M('#e8ecec',.03,{metalness:1})]]),'mbezi',raw,{indoor:[[0,-7.8,5.1,0],[5.1,-7.8,8.7,0],[3,-9.3,5.6,-7.8]],lamps:[[4.3,2.7,-3,.5],[4.3,2.7,-6.4,.5],[1.8,2.7,-6.4,.5],[1.8,2.7,-3.6,.25]],day:6.2});if(raw)return ok;
return{...parts,rooms,centre:[4.3,-3.6],box:[-1,-9.8,10,2.2],start:[3.5,14,8.5],name:'Mbezi garden home',pick,real:ok};
}

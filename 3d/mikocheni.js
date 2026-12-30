// The Mikocheni house. 1 unit = 1 metre. Living room: x 0..5, front window at z 0, kitchen at the far end (minus z).
import {rnd,tFloor,tWet,tDark,tYard,tRug,tTeak,tArt,tLeafArt,tMat,tFence,rep,M,T,cream,grey,white,frame,black,steel,porc,sheet,sofaM,teak,doorM,ash,oak,gold,mirror,glow,curt,leaf2,pot,pot2,cush,marble,lime,maroon,house,onWall,inside,roof,skirt,begin,add,B,S,C,group,tube,rod,H,wall,win,floor,ceil,tiled,XP,XN,ZP,ZN,e,door,jamb,plant,sprig,sink,loo,hose,pane,rail,shower,armchair,bed,shelf,stand,hip,bake} from './kit.js';
import * as THREE from 'three';
export default function build(){
const parts=begin({wall:cream,out:grey,skirt:M('#8f918f'),frame,curt});
// ---------- walls (same plan the video walks through)
wall(5.07,0,5.07,-10.5,[[1,2.35,.85,2.15],[4.75,6.05,.85,2.15]],'+x');
wall(0,0,5,0,[[2.35,3.95,.7,2.15]],'+z');
wall(0,0,0,-10.5,[[.9,2.5,0,2.5]],'');
wall(1.45,-7.5,5,-7.5,[[.12,1.02,0,2.08]]);
wall(1.45,-7.5,1.45,-10.5);
wall(0,-9,1.45,-9,[[.14,.88,0,2.05]]);
wall(0,-10.5,5,-10.5,[],'-z');
wall(-6.4,-.9,0,-.9,[[1.2,1.92,0,2.05],[3.38,4.28,0,2.08],[5.3,6.22,0,2.08]]);
wall(-6.6,-2.5,0,-2.5,[[4.9,5.8,0,2.05]]);
wall(-3.2,-.9,-3.2,-2.5);
wall(-6.4,2.6,-6.4,-2.5,[],'-x');
wall(-6.4,2.6,-2,2.6,[[1.35,3.05,.8,2.15]],'+z');
wall(-2,2.6,-2,-.9,[],'');
wall(-4.6,-2.5,-4.6,-6.2,[[1,1.72,0,2.05]]);
wall(-4.6,-6.2,0,-6.2,[[1.4,3,.8,2.15]],'-z');
wall(-6.6,-2.5,-6.6,-4.7,[],'-x');
wall(-6.6,-4.7,-4.6,-4.7,[],'-z');
// grey outside skin of the bedroom wing, up to the porch
{const o=add(new THREE.PlaneGeometry(2.05,H),grey,-2+e,H/2,1.6,undefined,false);o.rotation.y=XP}
win(5.07,-1.675,XN,1.35,.85,2.15);win(5.07,-5.4,XN,1.3,.85,2.15);win(3.15,0,ZN,1.6,.7,2.15);win(-4.2,2.6,ZN,1.7,.8,2.15);win(-2.4,-6.2,ZP,1.6,.8,2.15);
// floors and ceilings
floor(0,-10.5,5.07,0,tFloor);floor(-3.2,-2.5,0,-.9,tFloor);floor(-6.4,-.9,-2,2.6,tFloor);floor(-4.6,-6.2,0,-2.5,tFloor);floor(-6.4,-2.5,-3.2,-.9,tDark);floor(-6.6,-4.7,-4.6,-2.5,tDark);floor(0,-10.5,1.45,-9,tDark,1.2,.004);
ceil(0,-10.5,5.07,0);ceil(-3.2,-2.5,0,-.9);ceil(-6.4,-.9,-2,2.6);ceil(-4.6,-6.2,0,-2.5);ceil(-6.4,-2.5,-3.2,-.9);ceil(-6.6,-4.7,-4.6,-2.5);
{const y=floor(-14,-17,12,13,tYard,3,-.02);y.material.roughness=.95}

// ---------- living room
{const rug=B(2.5,.016,3.3,T(rep(tRug,1.6,2),.98),2.75,.004,-3.35);for(const s of[-1,1])for(let i=0;i<50;i++)B(.012,.008,.09,M('#d8c4a4'),1.52+i*.05,.004,-3.35+s*1.69,undefined,false);
const g=group(4.42,0,-3.5,XN);// sofa, back to the window wall
S(2.35,.2,.95,sofaM,0,.13,0,g);S(1.9,.2,.78,sofaM,0,.31,.1,g,.08);S(2.35,.62,.24,sofaM,0,.2,-.4,g,.1);
for(const s of[-1,1]){S(.24,.6,.95,sofaM,s*1.08,.14,0,g,.11);C(.025,.02,.14,black,s*1,0,.38,g);C(.025,.02,.14,black,s*1,0,-.38,g)}
for(const x of[-.63,0,.63]){const c=S(.62,.4,.2,sofaM,x,.48,-.2,g,.1);c.rotation.x=-.22}
for(const s of[-1,1]){const c=S(.4,.4,.15,cush,s*.82,.49,-.02,g,.07);c.rotation.set(-.35,-s*.45,s*.12)}}
{const g=group(2.95,0,-3.45);S(.68,.035,1.3,marble,0,.42,0,g,.012);for(const x of[-.3,.3])for(const z of[-.6,.6])B(.025,.42,.025,black,x,0,z,g);for(const x of[-.3,.3])B(.025,.025,1.2,black,x,.39,0,g);for(const z of[-.6,.6])B(.6,.025,.025,black,0,.39,z,g);
rod([-.3,.12,-.6],[.3,.12,.6],.012,black,g);rod([.3,.12,-.6],[-.3,.12,.6],.012,black,g);const r=add(new THREE.TorusGeometry(.09,.012,8,30),black,0,.12,0,g);r.rotation.x=XP;
C(.08,.09,.17,new THREE.MeshStandardMaterial({color:'#cfe0e2',transparent:true,opacity:.55,roughness:.1}),.05,.455,.25,g);sprig(.05,.58,.25,.9,g)}
armchair(2.9,-1.35,Math.PI+.35,2);armchair(1.75,-4.7,1.15,0);
C(.21,.21,.025,white,4.6,.45,-1.95);for(let i=0;i<3;i++)rod([4.6+Math.cos(i*2.1)*.07,.45,-1.95+Math.sin(i*2.1)*.07],[4.6+Math.cos(i*2.1)*.17,0,-1.95+Math.sin(i*2.1)*.17],.013,black);
// TV wall
{const g=group(.28,0,-4.2,XP);B(1.5,.03,.4,ash,0,.5,0,g);B(1.5,.03,.4,ash,0,.07,0,g);for(const x of[-.735,0,.735])B(.03,.45,.4,ash,x,.07,0,g);B(1.44,.02,.36,ash,0,.29,0,g);B(1.5,.43,.015,ash,0,.07,-.19,g);for(const x of[-.65,.65])B(.05,.07,.3,black,x,0,0,g);
const t=group(e+.03,0,-4.2,XP,onWall);B(1.15,.67,.05,black,0,1.12,0,t);B(1.11,.63,.01,M('#0c0d10',.12),0,1.14,.03,t)}
plant(.42,-3.05,{h:1.2,n:15});
// painting, air conditioner, wall lights, ceiling fan and lamp
{const a=group(5-.04,0,-3.55,XN,onWall);B(1.05,1.3,.04,[white,white,white,white,T(tArt,.7),white],0,1.12,0,a);
const c=group(5-.1,0,-1.6,XN,onWall);S(.95,.29,.22,porc,0,2.4,.02,c,.05);B(.85,.02,.12,M('#c9cdcf'),0,2.415,.08,c);
for(const[x,z,r]of[[e,-5.6,XP],[5-.03,-6.55,XN]]){const l=group(x,0,z,r,onWall);B(.1,.14,.03,gold,0,1.95,.01,l);for(const s of[-1,1])add(new THREE.SphereGeometry(.05,14,10),new THREE.MeshBasicMaterial({color:'#ffd89a'}),s*.08,2.06,.09,l,false)}
const f=group(2.6,0,-3.8,0,inside);C(.012,.012,.3,white,0,2.42,0,f);C(.1,.12,.1,white,0,2.34,0,f);for(let i=0;i<3;i++){const b=group(0,2.38,0,i*2.094,f);B(.62,.01,.13,white,.42,0,0,b)}
const l=add(new THREE.CylinderGeometry(.09,.09,.02,24),new THREE.MeshBasicMaterial({color:'#fff'}),2.6,2.72,-5.9,inside,false)}

// ---------- dining
{const g=group(3.25,0,-6.35);const top=C(.5,.48,.05,T(rep(tTeak,1,1),.28),0,.72,0,g,48);top.scale.x=1.75;for(const s of[-1,1]){C(.05,.09,.2,teak,s*.45,.52,0,g);C(.1,.05,.22,teak,s*.45,.3,0,g);C(.05,.09,.15,teak,s*.45,.15,0,g);for(const z of[-1,1])tube([[s*.45,.2,0],[s*.45,.14,z*.18],[s*.45,.02,z*.36]],.03,teak,g)}rod([-.45,.24,0],[.45,.24,0],.03,teak,g);
C(.05,.075,.26,pot,-.15,.77,0,g);sprig(-.15,1.0,0,1.3,g);
for(const[x,z,r]of[[-.42,.62,Math.PI],[.42,.62,Math.PI],[-.42,-.62,0],[.42,-.62,0],[-1.12,0,XP]]){const c=group(x,0,z,r,g);S(.42,.05,.42,black,0,.44,0,c,.02);for(const a of[-.18,.18]){rod([a,.45,.18],[a*1.1,0,.2],.013,black,c);rod([a,0,-.22],[a*1.02,.96,-.23],.013,black,c)}rod([-.19,.95,-.23],[.19,.95,-.23],.013,black,c);for(let i=0;i<4;i++){tube([[-.185,.55+i*.1,-.225],[0,.66+i*.085,-.23],[.185,.93-i*.02,-.23]],.007,black,c);tube([[.185,.55+i*.1,-.225],[0,.66+i*.085,-.23],[-.185,.93-i*.02,-.23]],.007,black,c)}}
const f=group(4.62,0,-7.05,XN);S(.62,1.78,.64,M('#8b9298',.35,{metalness:.65}),0,.02,0,f,.02);B(.6,.012,.02,black,0,.68,.32,f);S(.15,.24,.03,black,-.02,1.05,.32,f,.02);for(const y of[.35,1.3])B(.02,.4,.03,steel,-.26,y-.2,.34,f);
const m=group(3.45,0,-7.5+e,0,onWall);B(.52,.78,.05,gold,0,1.3,.02,m);B(.38,.63,.01,mirror,0,1.375,.05,m)}

// ---------- kitchen
jamb(2.02,-7.5,true,.92,teak);
tiled(1.45+e,-7.5,1.45+e,-10.5,XP);tiled(1.45,-10.5+e,5,-10.5+e,ZP);tiled(5-.006,-7.5,5-.006,-10.5,XN,1.55);tiled(2.55,-7.5-e,5,-7.5-e,ZN);
{const g=group(1.95,0,-10.1);S(.56,.86,.6,steel,0,.02,0,g,.02);B(.5,.42,.02,black,0,.22,.31,g);const st=add(new THREE.CircleGeometry(.11,30),M('#f0c93a',.5),0,.44,.325,g);st.scale.x=1.5;const st2=add(new THREE.CircleGeometry(.07,24),M('#c4452c',.5),.02,.45,.328,g);st2.scale.x=1.4;B(.46,.025,.03,steel,0,.66,.33,g);for(let i=0;i<6;i++){const k=C(.022,.022,.03,black,-.21+i*.084,.75,.32,g);k.rotation.x=XP}B(.54,.02,.58,black,0,.88,0,g);for(const x of[-.13,.13])for(const z of[-.13,.13]){C(.045,.05,.02,black,x,.9,z,g);for(const a of[0,XP]){const b=B(.2,.012,.012,black,x,.925,z,g);b.rotation.y=a}}}
B(.95,2.08,.05,doorM,3.0,0,-10.5+e+.02);for(const[y,h]of[[.15,.6],[.95,.95]])B(.66,h,.04,doorM,3.0,y,-10.5+e+.055);for(const s of[-1,1])B(.09,2.15,.08,doorM,3.0+s*.52,0,-10.5+e+.02);
{const g=group(3.2,0,-9.98);B(1.45,.04,.55,M('#1f2422',.18),0,.88,0,g);B(1.45,.03,.53,black,0,.48,0,g);for(let i=0;i<9;i++)B(1.45,.015,.03,black,0,.14,-.24+i*.06,g);for(const x of[-.7,.7])for(const z of[-.25,.25])B(.035,.88,.035,black,x,0,z,g);
S(.46,.27,.36,porc,-.42,.515,.04,g,.015);B(.32,.21,.01,M('#15171a',.15),-.48,.545,.225,g);B(.025,.18,.03,white,-.29,.56,.24,g);for(const y of[.6,.7]){const k=C(.02,.02,.02,M('#ddd'),-.23,y,.23,g);k.rotation.x=XP}
C(.055,.075,.2,steel,-.6,.92,.02,g);C(.02,.05,.03,black,-.6,1.12,.02,g);tube([[-.53,.96,.05],[-.47,1.02,.07],[-.52,1.11,.05]],.012,black,g);
B(.26,.02,.1,M('#e6b7ae'),-.28,.92,.08,g);for(let i=0;i<3;i++){C(.032,.032,.07,new THREE.MeshStandardMaterial({color:'#f4e6df',transparent:true,opacity:.7}),-.36+i*.08,.94,.08,g);C(.034,.034,.015,M('#e6a79c'),-.36+i*.08,1.01,.08,g)}
C(.035,.035,.12,oak,-.07,.92,.03,g);for(let i=0;i<4;i++)rod([-.07,.95,.03],[-.1+i*.02,1.15,.02+i*.01],.006,i%2?oak:steel,g);C(.027,.03,.17,M('#2c3b1e',.2),.06,.92,-.05,g);C(.011,.013,.08,M('#2c3b1e',.2),.06,1.09,-.05,g);
const k=group(.4,.92,-.02,0,g);for(const y of[0,.16,.32,.48]){B(.32,.015,.24,lime,0,y,0,k);for(const z of[-.12,.12]){B(.32,.02,.008,lime,0,y+.06,z,k);B(.32,.012,.008,lime,0,y+.03,z,k)}for(const x of[-.16,.16]){B(.008,.02,.24,lime,x,y+.06,0,k)}}for(const x of[-.15,.15])for(const z of[-.11,.11])C(.01,.01,.56,lime,x,0,z,k,10);
for(let i=0;i<4;i++)C(.12,.09,.012,M('#54575a',.4),.05,.51+i*.013,.05,g);for(let i=0;i<4;i++)C(.038,.033,.09,M('#6b6e70',.35),.28+(i%2)*.1,.51,-.05+(i>>1)*.1,g);for(let i=0;i<3;i++){C(.028,.024,.11,new THREE.MeshStandardMaterial({color:'#e8f0f2',transparent:true,opacity:.45,roughness:.05}),.5+i*.07,.51,.08,g)}
for(const[x,r]of[[-.2,.1],[.1,.12],[.42,.13]]){C(r,r*.92,.12,M('#2b2c2e',.5),x,.155,0,g);C(r*.55,r,.025,M('#3a3b3d',.4),x,.275,0,g);C(.018,.018,.03,black,x,.3,0,g);B(r*2+.08,.015,.03,black,x,.23,0,g)}C(.13,.1,.035,M('#2b2422',.5),-.5,.155,.02,g);rod([-.58,.18,.05],[-.68,.18,.26],.012,black,g)}
{const g=group(4.7,0,-9.1,XN);for(let i=0;i<4;i++){S(.45,.78,.5,maroon,-.69+i*.46,.08,0,g,.01);B(.02,.16,.02,steel,-.55+i*.46,.6,.265,g)}B(1.85,.04,.56,M('#a9606b',.2),0,.86,0,g);S(.55,.02,.4,steel,.25,.9,0,g,.01);B(.4,.02,.28,M('#8b8f92',.3,{metalness:.7}),.2,.905,0,g);tube([[.25,.9,-.2],[.25,1.15,-.2],[.25,1.2,-.1],[.25,1.12,-.05]],.012,steel,g);B(.4,.03,.3,porc,-.4,.9,0,g);for(let i=0;i<6;i++){const p=C(.11,.11,.01,porc,-.54+i*.05,.93,0,g);p.position.y=1.04;p.rotation.z=XP-.2}
const w=group(5-.01,0,-9.1,XN);B(1.1,.85,.02,glow,0,1.2,.01,w,false);for(const s of[-.55,0,.55])B(.05,.85,.04,frame,s,1.2,.03,w,false);for(const y of[1.18,2.02])B(1.15,.05,.04,frame,0,y,.03,w,false);
const p=group(4.05,0,-10.5+e+.01,0,onWall);B(.34,.26,.05,M('#c9cdca',.5),0,2.2,0,p);B(.26,.17,.01,M('#8f9e9a',.3),0,2.25,.03,p)}

// ---------- washroom
{const g=group(1.45-e-.2,0,-8.2,XN);sink(g);const m=group(1.45-e-.01,1.62,-8.2,XN,onWall);const o=add(new THREE.CircleGeometry(.15,40),mirror,0,0,.02,m);const r=add(new THREE.TorusGeometry(.16,.018,8,40),black,0,0,.02,m);r.scale.y=o.scale.y=1.3;for(let i=0;i<16;i++){const a=i*Math.PI/8,c=Math.cos(a),s=Math.sin(a);tube([[c*.17,s*.22,.02],[c*.23+s*.02,s*.28-c*.02,.02],[c*.29-s*.02,s*.35+c*.02,.02]],.007,black,m)}}
{const g=group(.95,1.55,-9+e+.12,0,onWall);C(.07,.05,.13,gold,0,0,0,g);for(let i=0;i<40;i++){const a=rnd()*7,l=.1+rnd()*.14;rod([0,.12,0],[Math.cos(a)*l*.6,.14+l,Math.sin(a)*l*.6],.004,leaf2,g)}}
door(.14,-9+.05,0,.74,white,-1.15,1);jamb(.51,-9,true,.76,white);
tiled(e,-9,e,-10.5,XP,2.1,tWet);tiled(0,-10.5+e,1.45,-10.5+e,ZP);tiled(1.45-e,-9,1.45-e,-10.5,XN);loo(1.05,-10.12,0);hose(e+.02,-9.9,XP);pane(.75,-10.5+e,0,.5);

// ---------- hall with the desk, and the front door
{const g=group(-2.84,0,-1.72,XP);B(1.2,.03,.5,ash,0,.84,0,g);B(1.2,.03,.5,ash,0,.7,0,g);for(const x of[-.585,-.2,.2,.585])B(.03,.14,.5,ash,x,.7,0,g);B(.38,.12,.02,white,0,.71,.25,g);B(1.2,.14,.02,ash,0,.7,-.24,g);for(const x of[-.5,.5])for(const z of[-.2,.2])rod([x*.94,.7,z*.8],[x*1.06,0,z*1.1],.016,white,g);
const c=group(.05,0,.55,Math.PI,g);S(.42,.05,.42,black,0,.44,0,c,.02);for(const a of[-.18,.18]){rod([a,.45,.18],[a*1.1,0,.2],.013,black,c);rod([a,0,-.22],[a*1.02,.96,-.23],.013,black,c)}rod([-.19,.95,-.23],[.19,.95,-.23],.013,black,c);for(let i=0;i<4;i++){tube([[-.185,.55+i*.1,-.225],[0,.66+i*.085,-.23],[.185,.93-i*.02,-.23]],.007,black,c);tube([[.185,.55+i*.1,-.225],[0,.66+i*.085,-.23],[-.185,.93-i*.02,-.23]],.007,black,c)}
C(.12,.1,.26,M('#edbf22',.5),.62,0,-.05,g);C(.125,.125,.03,M('#edbf22',.5),.62,.26,-.05,g);
const p=group(-3.2+e+.02,0,-1.72,XP,onWall);B(.72,1.02,.05,white,0,1.2,0,p);B(.58,.88,.01,T(tLeafArt,.5),0,1.27,.03,p)}
jamb(-.64,-.9,true,.92,teak);door(-.18,-.95,0,.88,doorM,1.25,-1);jamb(-2.57,-.9,true,.9,teak);door(-2.12,-.85,0,.86,doorM,1.4,-1);jamb(-1.25,-2.5,true,.9,teak);door(-.8,-2.55,0,.86,doorM,-1.5,-1);

// ---------- bedrooms
bed(-3.12,1.15,XN,1.55,true);stand(-2.35,.02,XN,white);shelf(-5.75,2.24,ZN);
{const m=group(-6.4+e+.02,0,1.1,XP,onWall);B(.6,1.05,.04,M('#5a2a1c',.45),0,.95,0,m);B(.5,.95,.01,mirror,0,1,.025,m)}
bed(-1.12,-5.4,XN,1.05,false);bed(-1.12,-4.2,XN,1.05,false);{const t=S(.34,.03,1.5,sheet,-1.75,.6,-4.75,undefined,.014)}stand(-.36,-3.3,XN,oak);shelf(-3.9,-2.82,0);
{const m=group(-4.6+e+.02,0,-5.05,XP,onWall);B(.55,.85,.04,M('#cbbf9d',.4,{metalness:.4}),0,1.15,0,m);B(.43,.72,.01,mirror,0,1.215,.025,m);B(.09,.09,.02,white,-.05,1,.0,m)}
{const o=B(.55,.02,.9,T(tMat,.95),-4.12,.004,-3.86);for(const z of[-3.95,-3.83])S(.1,.05,.24,M('#d3245c',.7),-3.98,.02,z,undefined,.03).rotation.y=1.3}
for(const[x,z]of[[-4.2,.9],[-2.4,-4.4]]){const f=group(x,0,z,0,inside);C(.012,.012,.3,white,0,2.42,0,f);C(.1,.12,.1,white,0,2.34,0,f);for(let i=0;i<3;i++){const b=group(0,2.38,0,i*2.094,f);B(.6,.01,.13,white,.4,0,0,b)}}

// ---------- the two bathrooms
jamb(-4.84,-.9,true,.74,white);door(-5.2,-.95,0,.7,white,1.4,1);
tiled(-6.4+e,-.9,-6.4+e,-2.5,XP);tiled(-6.4,-2.5+e,-3.2,-2.5+e,ZP);tiled(-3.2-e,-.9,-3.2-e,-2.5,XN);
{const g=group(-5.6,0,-2.2);sink(g)}loo(-4.75,-2.13,0);pane(-5.2,-2.5+e,0,.7);rail(-3.2-e,-1.75,XN);shower(-3.75,-2.5+e,0);hose(-4.35,-2.5+e,0);
{const s=group(-3.2-e,0,-2.25,XN,onWall);B(.3,.02,.12,steel,0,1.75,.07,s)}
jamb(-4.6,-3.86,false,.74,white);door(-4.65,-3.5,XP,.7,white,-1.75+Math.PI,-1);
tiled(-6.6+e,-2.5,-6.6+e,-4.7,XP);tiled(-6.6,-2.5-e,-4.6,-2.5-e,ZN);tiled(-6.6,-4.7+e,-4.6,-4.7+e,ZP);
loo(-6.22,-4.2,XP);{const g=group(-5.35,0,-4.4);sink(g)}pane(-6.6+e+.01,-3.35,XP,.6);rail(-5.9,-2.5-e,ZN);shower(-5.1,-2.5-e,ZN);hose(-6.6+e,-3.8,XP);

// ---------- outside
B(2,.16,1.45,T(rep(tFloor,1.6,1.2),.4),-1,0,-.1);{const o=floor(-2,-.85,0,.62,tFloor,1.2,.165)}
B(.16,H,.16,grey,-.08,.16,.5);B(2.1,.35,.16,grey,-1.02,2.4,.5);
{const o=add(new THREE.PlaneGeometry(1.45,H),cream,-2+e+.004,H/2+.1,-.12,undefined,false);o.rotation.y=XP;const o2=add(new THREE.PlaneGeometry(1.3,H),cream,-e-.004,H/2,-.15,undefined,false);o2.rotation.y=XN;
const m=group(-2+e+.01,1.55,-.15,XP,onWall);const c=add(new THREE.CircleGeometry(.17,40),mirror,0,0,.02,m);add(new THREE.TorusGeometry(.18,.02,8,40),M('#5b3320',.5),0,0,.02,m);for(let i=0;i<20;i++){const a=i*Math.PI/10,cx=Math.cos(a),s=Math.sin(a);tube([[cx*.19,s*.19,.02],[cx*.26+s*.02,s*.26-cx*.02,.02],[cx*.34-s*.02,s*.34+cx*.02,.02]],.006,M('#5b3320',.5),m)}
const g=group(-.18,.0,-.8,0);for(const x of[0,-.86])B(.04,2.05,.03,white,x,0,0,g);for(const y of[.02,.7,1.25,2.0])B(.88,.04,.03,white,-.43,y,0,g);for(let i=1;i<8;i++)B(.014,2,.014,white,-i*.107,.02,0,g);g.rotation.y=.9;g.position.set(-.16,.17,-.78);
C(.15,.12,.34,black,-1.72,.165,.25);C(.16,.15,.04,black,-1.72,.5,.25);B(.85,.02,.5,M('#3e4043',.95),-1,0,1.15);for(let i=0;i<3;i++){const q=add(new THREE.RingGeometry(.07+i*.06,.09+i*.06,4),M('#6a6d70',.9),-1,.024,1.15,undefined,false);q.rotation.x=-XP;q.scale.x=1.5}}
plant(-1.05,2.3,{h:1.25,potM:pot2,ph:.3,r:.16});plant(1.1,.5,{h:1.1,potM:pot2,ph:.3,r:.16});plant(4.4,.5,{h:1.15,potM:pot2,ph:.3,r:.16});{const g=group(2.2,0,.45);C(.13,.1,.24,pot2,0,0,0,g);sprig(0,.22,0,2,g)}
plant(-5.6,3.2,{h:1,potM:pot2,ph:.3,r:.16});for(let i=0;i<7;i++)plant(-5.6+i*.45,4.2,{h:.7,n:7,ph:0,m:i%2?M('#c9b52c',.8,{side:2}):leaf2,p:inside});
for(const[x,z,ry,l]of[[7,-5,XN,14],[-4,5.2,ZN,9],[-3,-9.2,ZP,7]]){const o=add(new THREE.PlaneGeometry(l,2.4),T(rep(tFence,l/1.6,1),.6),x,1.2,z,inside,false);o.rotation.y=ry}
// green metal roof, shown only from outside
hip(-6.6,-10.5,5.07,0,H+.02,2.2);hip(-6.4,-2.5,-2,2.6,H+.02,1.3);


const rooms=[
['Outside',[1.9,1.6,7.4],[-1.1,1.35,0],'The porch, front door and yard.',null],
['Hall and desk',[-.75,1.58,-1.72],[-3.2,.95,-1.72],'A desk with its own corner, just inside the front door.',[-1.5,-1.7]],
['Living room',[.55,1.55,-.75],[4.6,.95,-4.7],'Sofa, armchairs, TV and air conditioning.',[2.8,-2.9]],
['Dining',[1.75,1.55,-4.1],[3.55,.95,-7.4],'A teak table for five and the fridge, next to the kitchen.',[3.3,-6.2]],
['Kitchen',[2.35,1.58,-7.85],[3.35,.92,-10.4],'Gas cooker, microwave, kettle, pots and dishes.',[3.3,-9.2]],
['Washroom',[.45,1.55,-6.9],[.95,.95,-9.2],'A guest basin, with the toilet behind the white door.',[.72,-8.8]],
['Double bedroom',[-5.95,1.6,-.55],[-3,.75,1.9],'A double bed, open wardrobe and its own bathroom.',[-4.2,1]],
['Bathroom 1',[-3.45,1.62,-1.15],[-5.5,.75,-2.35],'Basin, toilet and shower, off the double bedroom.',[-4.8,-1.7]],
['Twin bedroom',[-3.1,1.64,-2.8],[-1.35,.55,-5.6],'Two beds side by side and its own bathroom.',[-2.4,-4.4]],
['Bathroom 2',[-4.5,1.6,-3.75],[-6.4,.8,-3.95],'Basin, toilet and shower, off the twin bedroom.',[-5.6,-3.6]]];

const pick=p=>{if(p.x>0&&p.z<0)return p.z<-7.5?(p.x<1.45?5:4):p.z<-5.3&&p.x>1?3:2;if(p.x<=0&&p.x>-3.2&&p.z<-.9&&p.z>-2.5)return 1;if(p.x<-2&&p.x>-6.4&&p.z>-.9&&p.z<2.6)return 6;if(p.x<=-3.2&&p.x>-6.4&&p.z>-2.5&&p.z<=-.9)return 7;if(p.x<=0&&p.x>-4.6&&p.z<=-2.5&&p.z>-6.2)return 8;if(p.x<=-4.6&&p.x>-6.6&&p.z<=-2.5&&p.z>-4.7)return 9;return 0};
for(const g of Object.values(parts))bake(g);
return{...parts,rooms,centre:[-.8,-4],box:[-6.7,-10.6,5.2,2.8],start:[5.2,13.2,7.6],name:'Mikocheni house',pick};
}

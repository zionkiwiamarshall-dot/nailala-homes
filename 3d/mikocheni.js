// The Mikocheni house. 1 unit = 1 metre. Living room: x 0..5, front window at z 0, kitchen at the far end (minus z).
import {rnd,tDark,tYard,tTeak,tMat,tFence,rep,M,T,cream,grey,white,frame,black,steel,porc,sheet,sofaM,teak,doorM,ash,oak,gold,mirror,glow,curt,leaf2,pot,pot2,cush,marble,lime,maroon,house,onWall,inside,roof,skirt,begin,add,B,S,C,group,tube,rod,H,wall,win,floor,ceil,tiled,XP,XN,ZP,ZN,e,door,jamb,plant,sprig,sink,loo,hose,pane,rail,shower,armchair,bed,shelf,stand,hip,bake,photo,prepare,shine,stored,cane,sheer,teakC,steel as steelM} from './kit.js';
import * as THREE from 'three';
// White net curtain with the grey honeycomb bands.
function lace(){const c=document.createElement('canvas');c.width=256;c.height=1024;const g=c.getContext('2d');g.fillStyle='rgba(255,255,255,.5)';g.fillRect(0,0,256,1024);for(let x=0;x<256;x+=3){g.fillStyle=`rgba(255,255,255,${.1+.12*Math.sin(x*.4)})`;g.fillRect(x,0,1.5,1024)}
g.strokeStyle='rgba(112,114,122,.75)';g.lineWidth=2.4;const hex=(x,y,r)=>{g.beginPath();for(let i=0;i<=6;i++)g.lineTo(x+r*Math.cos(i*Math.PI/3+.52),y+r*Math.sin(i*Math.PI/3+.52));g.stroke()};for(const[y,n]of[[640,4],[850,9]])for(let j=0;j<n;j++)for(let i=-1;i<13;i++){hex(i*21+(j%2)*10.6,y+j*18,9.5)}const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=8;return t}
// A flat board between two points.
function board(a,b,w,t,m,p){const u=new THREE.Vector3(...a),v=new THREE.Vector3(...b),o=add(new THREE.BoxGeometry(w,t,u.distanceTo(v)),m,0,0,0,p);o.position.copy(u).lerp(v,.5);o.quaternion.setFromRotationMatrix(new THREE.Matrix4().lookAt(u,v,new THREE.Vector3(0,1,0)));return o}
// A soft square cushion.
function pillow(w,h,t,m,x,y,z,p){const g=new THREE.SphereGeometry(1,28,20),a=g.attributes.position,uv=g.attributes.uv;for(let i=0;i<a.count;i++){let X=a.getX(i),Y=a.getY(i),Z=a.getZ(i);const k=Math.max(Math.abs(X),Math.abs(Y),1e-6),r=Math.hypot(X,Y);const f=r/k*(1-.05*r*Math.min(1,Math.abs(Math.abs(X)-Math.abs(Y))/k));X*=f;Y*=f;Z=Math.sign(Z)*Math.pow(Math.abs(Z),.75);a.setXYZ(i,X*w/2,Y*h/2,Z*t/2);uv.setXY(i,X/2+.5,Y/2+.5)}g.computeVertexNormals();return add(g,m,x,y+h/2,z,p)}
const flat=(pts,d,m,p,b=0)=>{const s=new THREE.Shape(pts.map(a=>new THREE.Vector2(...a)));return add(new THREE.ExtrudeGeometry(s,{depth:d,bevelEnabled:b>0,bevelSize:b,bevelThickness:b,bevelOffset:-b,bevelSegments:4,curveSegments:24}),m,0,0,0,p)};
// The dark wood armchair with the woven cane seat.
function caneChair(x,z,ry,cu,m,kit){const g=group(x,0,z,ry);for(const s of[-1,1]){board([s*.33,0,.37],[s*.29,.6,.23],.05,.055,m,g);board([s*.33,0,-.4],[s*.29,.66,-.2],.05,.055,m,g);board([s*.31,.605,.36],[s*.285,.7,-.24],.065,.035,m,g);board([s*.29,.36,.3],[s*.29,.35,-.32],.035,.06,m,g)}
for(const q of[.29,-.31])B(.58,.065,.035,m,0,.325,q,g);B(.55,.022,.58,cane,0,.375,-.01,g);
const o=[],n=[];for(let i=0;i<=20;i++){const t=i/20*2-1,c=1-t*t;o.push([t*.315,.215+c*.15]);n.push([t*.285,.2+c*.13])}const c=flat([...o,...n.reverse()],.1,m,g,.008);c.rotation.x=-XP;c.position.y=.665;
if(cu){const c=pillow(.46,.46,.15,kit,0,.4,-.2,g);c.rotation.x=-.3}return g}
// The surfaces in photos/ are cut from the owner's own photos of this house.
const real=(map,rough,metres,o={})=>{const m=T(map,rough,o);if(metres)m.userData.metres=metres;return m},cutAway=doorM.clippingPlanes;
let pics;
export default async function build(raw){
pics??=Object.fromEntries(await Promise.all([['floor'],['rug',2.27,1.03],['marble',1,1],['art'],['curtain',1,2.2],['linen'],['kitenge'],['cane',1.6,2.4],['teak'],['tabletop'],['ktile'],['door'],['cooker'],['micro'],['print'],['deskwood']].map(async([n,x,y])=>[n,await photo(n,x,y)])));
const P=pics,tFloor=P.floor,tWet=P.ktile,wood=real(P.teak,.38,[1.1,.5]),linen=real(P.linen,.95,[.5,.5]),kit=real(P.kitenge,.95),deskM=real(P.deskwood,.55,[1.2,.4]),chairM=real(P.teak,.34,[1.4,.35],{color:'#8a6a5c'}),marbleM=real(P.marble,.12);
const cream=M('#d6cdc0',.88,{clippingPlanes:cutAway}),
swap=new Map([[teak,wood],[teakC,real(P.teak,.38,[1.1,.5],{clippingPlanes:cutAway})],[doorM,real(P.door,.42,[1.6,.7],{clippingPlanes:cutAway})],[ash,deskM],[sofaM,linen],[marble,marbleM],[cane,real(P.cane,.75)],[curt,real(P.curtain,.95,null,{side:2})],[mirror,M('#e8ecec',.03,{metalness:1})],[sheer,new THREE.MeshStandardMaterial({map:lace(),transparent:true,side:2,roughness:1,depthWrite:false})]]);
const parts=begin({wall:cream,out:grey,skirt:M('#8f918f'),frame,curt});
// ---------- walls (same plan the video walks through)
wall(5.07,0,5.07,-10.5,[[1,2.35,.85,2.15],[4.75,6.05,.85,2.15]],'+x');
wall(0,0,5,0,[[2.35,3.95,.7,2.15]],'+z');
wall(0,0,0,-10.5,[[.9,2.5,0,2.5]],'+z');
wall(1.45,-7.5,5,-7.5,[[.12,1.02,0,2.08]]);
wall(1.45,-7.5,1.45,-10.5);
wall(0,-9,1.45,-9,[[.14,.88,0,2.05]]);
wall(0,-10.5,5,-10.5,[],'-z');
wall(-6.4,-.9,0,-.9,[[1.2,1.92,0,2.05],[3.38,4.28,0,2.08],[5.3,6.22,0,2.08]]);
wall(-6.6,-2.5,0,-2.5,[[4.9,5.8,0,2.05]]);
wall(-3.2,-.9,-3.2,-2.5);
wall(-6.4,2.6,-6.4,-2.5,[],'-x');
wall(-6.4,2.6,-2,2.6,[[1.35,3.05,.8,2.15]],'+z');
wall(-2,2.6,-2,-.9,[],'+z');
wall(-4.6,-2.5,-4.6,-6.2,[[1,1.72,0,2.05]]);
wall(-4.6,-6.2,0,-6.2,[[1.4,3,.8,2.15]],'-z');
wall(-6.6,-2.5,-6.6,-4.7,[],'-x');
wall(-6.6,-4.7,-4.6,-4.7,[],'-z');
// grey outside skin of the bedroom wing, up to the porch
{const o=add(new THREE.PlaneGeometry(2.05,H),grey,-2+e,H/2,1.6,undefined,false);o.rotation.y=XP}
win(5.07,-1.675,XN,1.35,.85,2.15);win(5.07,-5.4,XN,1.3,.85,2.15);win(3.15,0,ZN,1.6,.7,2.15);win(-4.2,2.6,ZN,1.7,.8,2.15);win(-2.4,-6.2,ZP,1.6,.8,2.15);
// floors and ceilings
floor(0,-10.5,5.07,0,tFloor,1.8);floor(-3.2,-2.5,0,-.9,tFloor,1.8);floor(-6.4,-.9,-2,2.6,tFloor,1.8);floor(-4.6,-6.2,0,-2.5,tFloor,1.8);floor(-6.4,-2.5,-3.2,-.9,tDark);floor(-6.6,-4.7,-4.6,-2.5,tDark);floor(0,-10.5,1.45,-9,tDark,1.2,.004);
ceil(0,-10.5,5.07,0);ceil(-3.2,-2.5,0,-.9);ceil(-6.4,-.9,-2,2.6);ceil(-4.6,-6.2,0,-2.5);ceil(-6.4,-2.5,-3.2,-.9);ceil(-6.6,-4.7,-4.6,-2.5);
{const y=floor(-14,-17,12,13,tYard,3,-.02);y.material.roughness=.95;y.userData.step=.9}

// ---------- living room
{const rug=B(2.5,.016,3.3,T(P.rug,.98),2.75,.004,-3.35);for(const s of[-1,1])for(let i=0;i<50;i++)B(.012,.008,.09,M('#d8c4a4'),1.52+i*.05,.004,-3.35+s*1.69,undefined,false);
const g=group(4.42,0,-3.5,XN);// sofa, back to the window wall
const arm=[[-.46,0],[-.46,.7],[-.3,.7]];for(let i=0;i<=14;i++){const t=i/14;arm.push([-.3+.74*t,.7-.24*Math.pow(Math.sin(t*XP),1.7)])}arm.push([.46,.44],[.46,0]);
for(const s of[-1,1]){const o=flat(arm,.2,sofaM,g,.03);o.rotation.y=-XP;o.position.set(s*1.07+.1,.12,0);for(const q of[-.36,.38])C(.018,.014,.13,black,s*1.02,0,q,g)}
S(1.96,.2,.86,sofaM,0,.12,.02,g,.03);S(1.94,.16,.76,sofaM,0,.31,.08,g,.05);{const k=S(1.98,.5,.2,sofaM,0,.32,-.35,g,.06);k.rotation.x=-.08}
for(const s of[-1,1]){const u=pillow(.52,.4,.17,sofaM,s*.68,.46,-.17,g);u.rotation.set(-.3,0,s*.05);const c=pillow(.42,.42,.15,kit,s*.6,.45,-.02,g);c.rotation.set(-.42,-s*.3,s*.14)}}
{const g=group(2.95,0,-3.45);S(.68,.035,1.3,marble,0,.42,0,g,.012);for(const x of[-.3,.3])for(const z of[-.6,.6])B(.025,.42,.025,black,x,0,z,g);for(const x of[-.3,.3])B(.025,.025,1.2,black,x,.39,0,g);for(const z of[-.6,.6])B(.6,.025,.025,black,0,.39,z,g);
rod([-.3,.12,-.6],[.3,.12,.6],.012,black,g);rod([.3,.12,-.6],[-.3,.12,.6],.012,black,g);const r=add(new THREE.TorusGeometry(.09,.012,8,30),black,0,.12,0,g);r.rotation.x=XP;
C(.08,.09,.17,new THREE.MeshStandardMaterial({color:'#cfe0e2',transparent:true,opacity:.55,roughness:.1}),.05,.455,.25,g);sprig(.05,.58,.25,.9,g)}
caneChair(2.9,-1.35,Math.PI+.35,true,chairM,kit);caneChair(1.75,-4.7,1.15,false,chairM,kit);
C(.21,.21,.025,white,4.6,.45,-1.95);for(let i=0;i<3;i++)rod([4.6+Math.cos(i*2.1)*.07,.45,-1.95+Math.sin(i*2.1)*.07],[4.6+Math.cos(i*2.1)*.17,0,-1.95+Math.sin(i*2.1)*.17],.013,black);
// TV wall
{const g=group(.28,0,-4.2,XP);B(1.5,.03,.4,ash,0,.5,0,g);B(1.5,.03,.4,ash,0,.07,0,g);for(const x of[-.735,0,.735])B(.03,.45,.4,ash,x,.07,0,g);B(1.44,.02,.36,ash,0,.29,0,g);B(1.5,.43,.015,ash,0,.07,-.19,g);for(const x of[-.65,.65])B(.05,.07,.3,black,x,0,0,g);
const t=group(e+.03,0,-4.2,XP,onWall);B(1.15,.67,.05,black,0,1.12,0,t);B(1.11,.63,.01,M('#0c0d10',.12),0,1.14,.03,t)}
plant(.42,-3.05,{h:1.2,n:15});
// painting, air conditioner, wall lights, ceiling fan and lamp
{const a=group(5-.04,0,-3.55,XN,onWall);B(1.05,1.3,.04,[white,white,white,white,T(P.art,.6),white],0,1.12,0,a);
const c=group(5-.1,0,-1.6,XN,onWall);S(.95,.29,.22,porc,0,2.4,.02,c,.05);B(.85,.02,.12,M('#c9cdcf'),0,2.415,.08,c);
for(const[x,z,r]of[[e,-5.6,XP],[5-.03,-6.55,XN]]){const l=group(x,0,z,r,onWall);B(.1,.14,.03,gold,0,1.95,.01,l);for(const s of[-1,1])add(new THREE.SphereGeometry(.05,14,10),new THREE.MeshBasicMaterial({color:'#ffd89a'}),s*.08,2.06,.09,l,false)}
const f=group(2.6,0,-3.8,0,inside);C(.012,.012,.3,white,0,2.42,0,f);C(.1,.12,.1,white,0,2.34,0,f);for(let i=0;i<3;i++){const b=group(0,2.38,0,i*2.094,f);B(.62,.01,.13,white,.42,0,0,b)}
const l=add(new THREE.CylinderGeometry(.09,.09,.02,24),new THREE.MeshBasicMaterial({color:'#fff'}),2.6,2.72,-5.9,inside,false)}

// ---------- dining
{const g=group(3.25,0,-6.35);const oval=[];for(let i=0;i<=48;i++){const a=i/48*Math.PI*2-XP;oval.push([(i<=24?1:-1)*.42+Math.cos(a)*.47,Math.sin(a)*.47])}const top=flat(oval,.035,T(P.tabletop,.2),g,.012);top.rotation.x=-XP;top.position.y=.735;{const u=top.geometry.attributes.uv,p=top.geometry.attributes.position;for(let i=0;i<u.count;i++)u.setXY(i,p.getX(i)/1.8+.5,p.getY(i)/.96+.5)}for(const s of[-1,1]){C(.05,.09,.2,teak,s*.45,.52,0,g);C(.1,.05,.22,teak,s*.45,.3,0,g);C(.05,.09,.15,teak,s*.45,.15,0,g);for(const z of[-1,1])tube([[s*.45,.2,0],[s*.45,.14,z*.18],[s*.45,.02,z*.36]],.03,teak,g)}rod([-.45,.24,0],[.45,.24,0],.03,teak,g);
C(.05,.075,.26,pot,-.15,.77,0,g);sprig(-.15,1.0,0,1.3,g);
for(const[x,z,r]of[[-.42,.62,Math.PI],[.42,.62,Math.PI],[-.42,-.62,0],[.42,-.62,0],[-1.12,0,XP]]){const c=group(x,0,z,r,g);S(.42,.05,.42,black,0,.44,0,c,.02);for(const a of[-.18,.18]){rod([a,.45,.18],[a*1.1,0,.2],.013,black,c);rod([a,0,-.22],[a*1.02,.96,-.23],.013,black,c)}rod([-.19,.95,-.23],[.19,.95,-.23],.013,black,c);for(let i=0;i<4;i++){tube([[-.185,.55+i*.1,-.225],[0,.66+i*.085,-.23],[.185,.93-i*.02,-.23]],.007,black,c);tube([[.185,.55+i*.1,-.225],[0,.66+i*.085,-.23],[-.185,.93-i*.02,-.23]],.007,black,c)}}
const f=group(4.62,0,-7.05,XN);S(.62,1.78,.64,M('#6f7376',.3,{metalness:.6}),0,.02,0,f,.02);B(.6,.012,.02,black,0,.68,.32,f);S(.15,.24,.03,black,-.02,1.05,.32,f,.02);for(const y of[.35,1.3])B(.02,.4,.03,steel,-.26,y-.2,.34,f);
const m=group(3.45,0,-7.5+e,0,onWall);B(.52,.78,.05,gold,0,1.3,.02,m);B(.38,.63,.01,mirror,0,1.375,.05,m)}

// ---------- kitchen
jamb(2.02,-7.5,true,.92,teak);
tiled(1.45+e,-7.5,1.45+e,-10.5,XP,2.1,tWet);tiled(1.45,-10.5+e,5,-10.5+e,ZP,2.1,tWet);tiled(5-.006,-7.5,5-.006,-10.5,XN,1.55,tWet);tiled(2.55,-7.5-e,5,-7.5-e,ZN,2.1,tWet);
{const g=group(1.95,0,-10.1);S(.56,.86,.6,steel,0,.02,0,g,.02);add(new THREE.PlaneGeometry(.55,.62),T(P.cooker,.3),0,.55,.302,g,false);B(.46,.02,.03,steelM,0,.665,.33,g);for(let i=0;i<6;i++){const k=C(.02,.022,.03,black,-.215+i*.076,.785,.315,g);k.rotation.x=XP}B(.54,.02,.58,black,0,.88,0,g);for(const x of[-.13,.13])for(const z of[-.13,.13]){C(.045,.05,.02,black,x,.9,z,g);for(const a of[0,XP]){const b=B(.2,.012,.012,black,x,.925,z,g);b.rotation.y=a}}}
B(.95,2.08,.05,doorM,3.0,0,-10.5+e+.02);for(const[y,h]of[[.15,.6],[.95,.95]])B(.66,h,.04,doorM,3.0,y,-10.5+e+.055);for(const s of[-1,1])B(.09,2.15,.08,doorM,3.0+s*.52,0,-10.5+e+.02);B(1.13,.09,.08,doorM,3.0,2.08,-10.5+e+.021);
{const g=group(3.2,0,-9.98);B(1.45,.04,.55,M('#1f2422',.18),0,.88,0,g);B(1.45,.03,.53,black,0,.48,0,g);for(let i=0;i<9;i++)B(1.45,.015,.03,black,0,.14,-.24+i*.06,g);for(const x of[-.7,.7])for(const z of[-.25,.25])B(.035,.88,.035,black,x,0,z,g);
S(.46,.27,.36,porc,-.42,.515,.04,g,.015);add(new THREE.PlaneGeometry(.44,.255),T(P.micro,.3),-.42,.65,.222,g,false);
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
tiled(e,-9,e,-10.5,XP);tiled(0,-10.5+e,1.45,-10.5+e,ZP);tiled(1.45-e,-9,1.45-e,-10.5,XN);loo(1.05,-10.12,0);hose(e+.02,-9.9,XP);pane(.75,-10.5+e,0,.5);

// ---------- hall with the desk, and the front door
{const g=group(-2.84,0,-1.72,XP);B(1.2,.03,.5,ash,0,.84,0,g);B(1.2,.03,.5,ash,0,.7,0,g);for(const x of[-.585,-.2,.2,.585])B(.03,.14,.5,ash,x,.7,0,g);B(.38,.12,.02,white,0,.71,.25,g);B(1.2,.14,.02,ash,0,.7,-.24,g);for(const x of[-.5,.5])for(const z of[-.2,.2])rod([x*.94,.7,z*.8],[x*1.06,0,z*1.1],.016,white,g);
const c=group(.05,0,.55,Math.PI,g);S(.42,.05,.42,black,0,.44,0,c,.02);for(const a of[-.18,.18]){rod([a,.45,.18],[a*1.1,0,.2],.013,black,c);rod([a,0,-.22],[a*1.02,.96,-.23],.013,black,c)}rod([-.19,.95,-.23],[.19,.95,-.23],.013,black,c);for(let i=0;i<4;i++){tube([[-.185,.55+i*.1,-.225],[0,.66+i*.085,-.23],[.185,.93-i*.02,-.23]],.007,black,c);tube([[.185,.55+i*.1,-.225],[0,.66+i*.085,-.23],[-.185,.93-i*.02,-.23]],.007,black,c)}
C(.12,.1,.26,M('#edbf22',.5),.62,0,-.05,g);C(.125,.125,.03,M('#edbf22',.5),.62,.26,-.05,g);
const p=group(-3.2+e+.02,0,-1.72,XP,onWall);B(.72,1.04,.04,[white,white,white,white,T(P.print,.35),white],0,1.2,0,p)}
jamb(-.64,-.9,true,.92,teak);door(-.18,-.95,0,.88,doorM,1.25,-1);jamb(-2.57,-.9,true,.9,teak);door(-2.12,-.85,0,.86,doorM,1.4,-1);jamb(-1.25,-2.5,true,.9,teak);door(-.8,-2.55,0,.86,doorM,-1.5,-1);

// ---------- bedrooms
bed(-3.12,1.15,XN,1.55,true);stand(-2.35,.02,XN,white);shelf(-5.75,2.24,ZN);{const y=M('#a8923f',.98);S(.85,.2,.4,y,-5.75,1.86,2.24,undefined,.09);const c=pillow(.42,.42,.14,M('#c9bd77',.95),-3.78,.68,1.15);c.rotation.set(-.35,XN,0,'YXZ')}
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
B(2,.16,1.45,T(rep(tFloor,1.1,.8),.4),-1,0,-.1);{const o=floor(-2,-.85,0,.62,tFloor,1.8,.165)}
B(.16,H,.16,grey,-.08,.16,.5);B(2.1,.35,.16,grey,-1.02,2.4,.5);
{const o=add(new THREE.PlaneGeometry(1.45,H),cream,-2+e+.004,H/2+.1,-.12,undefined,false);o.rotation.y=XP;const o2=add(new THREE.PlaneGeometry(1.3,H),cream,-e-.004,H/2,-.15,undefined,false);o2.rotation.y=XN;
const m=group(-2+e+.01,1.55,-.15,XP,onWall);const c=add(new THREE.CircleGeometry(.17,40),mirror,0,0,.02,m);add(new THREE.TorusGeometry(.18,.02,8,40),M('#5b3320',.5),0,0,.02,m);for(let i=0;i<20;i++){const a=i*Math.PI/10,cx=Math.cos(a),s=Math.sin(a);tube([[cx*.19,s*.19,.02],[cx*.26+s*.02,s*.26-cx*.02,.02],[cx*.34-s*.02,s*.34+cx*.02,.02]],.006,M('#5b3320',.5),m)}
const g=group(-.18,.0,-.8,0);for(const x of[0,-.86])B(.04,2.05,.03,white,x,0,0,g);for(const y of[.02,.7,1.25,2.0])B(.88,.04,.03,white,-.43,y,0,g);for(let i=1;i<8;i++)B(.014,2,.014,white,-i*.107,.02,0,g);g.rotation.y=.9;g.position.set(-.16,.17,-.78);
C(.15,.12,.34,black,-1.72,.165,.25);C(.16,.15,.04,black,-1.72,.5,.25);B(.85,.02,.5,M('#3e4043',.95),-1,0,1.15);for(let i=0;i<3;i++){const q=add(new THREE.RingGeometry(.07+i*.06,.09+i*.06,4),M('#6a6d70',.9),-1,.024,1.15,undefined,false);q.rotation.x=-XP;q.scale.x=1.5}}
plant(-1.05,2.3,{h:1.25,potM:pot2,ph:.3,r:.16});plant(1.1,.5,{h:1.1,potM:pot2,ph:.3,r:.16});plant(4.4,.5,{h:1.15,potM:pot2,ph:.3,r:.16});{const g=group(2.2,0,.45);C(.13,.1,.24,pot2,0,0,0,g);sprig(0,.22,0,2,g)}
plant(-5.6,3.2,{h:1,potM:pot2,ph:.3,r:.16});for(let i=0;i<7;i++)plant(-5.6+i*.45,4.2,{h:.7,n:7,ph:0,m:i%2?M('#c9b52c',.8,{side:2}):leaf2,p:inside});
for(const[x,z,ry,l]of[[7,-5,XN,14],[-4,5.2,ZN,9],[-3,-9.2,ZP,7]]){const o=add(new THREE.PlaneGeometry(l,2.4),new THREE.MeshBasicMaterial({map:rep(tFence,l/1.6,1),color:'#fbf8f0'}),x,1.2,z,inside,false);o.rotation.y=ry}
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
const all=prepare(parts,swap);if(raw)return all;
const bytes=await stored('./light.webp').catch(()=>null),real3d=shine(all,bytes);
for(const g of Object.values(parts))bake(g);
return{...parts,rooms,centre:[-.8,-4],box:[-6.7,-10.6,5.2,2.8],start:[5.2,13.2,7.6],name:'Mikocheni house',pick,real:real3d};
}

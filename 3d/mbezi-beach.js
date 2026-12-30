// The Mbezi Beach dome house. 1 unit = 1 metre. Living room: x -6..0, glass wall on the garden at z 0, kitchen at the far end.
// The round bedroom stands under the dome. Rooms behind it are placed from photos alone, so their positions are a best guess.
import {rnd,rep,M,T,cl,white,black,steel,porc,sheet,gold,glass,leaf,leaf2,cane,house,onWall,inside,roof,begin,add,B,S,C,group,tube,rod,H,wall,win,floor,ceil,XP,XN,ZN,e,plant,sprig,shelf,hip,mirror as mirrorM} from './kit.js';
import {real,photos,board,pillow,flat,pleats,braid,duvet,perch,roundWall,finish} from './real.js';
import * as THREE from 'three';
let pics;
export default async function build(raw){
pics??=await photos(['stone','pine','pinefront','washer','floor','tile','splash','cush','teak','concrete','poster','drawer','gold','roof','pave','grass','velvet','rattan','carved','forest','jute','dome','disc','disc-big',...Array.from({length:7},(_,i)=>'art'+i)].map(n=>['mb-'+n]));
const P=pics,paper=M('#ebe8e2',.92,cl),render=M('#efe4bf',.93,cl),plum=M('#5e3143',.8,cl),frameW=M('#f3f4f2',.35,cl),teak=real(P.teak,.4,[1,.24]),pine=real(P.pine,.6,[1.5,.45]),pineTop=real(P.pine,.6,[.8,.4]),stone=real(P.stone,.16,[1.1,1.5]),velvet=real(P.velvet,.85,[1,.5]),cush=T(P.cush,.95),lat=M('#f5f5f2',.6),tealM=M('#1f4f58',.9),slate=M('#3f5c60',.9),blackDoor=M('#15161a',.35,cl),glassTop=new THREE.MeshStandardMaterial({color:'#cfe6e0',transparent:true,opacity:.3,roughness:.03}),netM=new THREE.MeshStandardMaterial({color:'#f2f2ee',transparent:true,opacity:.5,side:2,roughness:1,depthWrite:false}),goldC=T(P.gold,.7,{side:2}),distress=M('#d9cfc2',.85),tileM=(w,h)=>T(rep(P.tile,w/2.1,h/1.7),.25,cl);
const parts=begin({wall:paper,out:render,skirt:M('#e4e2dc',.7,cl),frame:frameW,curt:null});
const flr=(a,b,c,d,y)=>floor(a,b,c,d,P.floor,2,y),con=(a,b,c,d,y)=>{const o=floor(a,b,c,d,P.concrete,3.2,y);o.material.roughness=.45;return o};
const panel=(x1,z1,x2,z2,ry,h=H,y=0,mat)=>{const w=Math.abs(x2-x1)+Math.abs(z2-z1),o=add(new THREE.PlaneGeometry(w,h),mat??tileM(w,h),(x1+x2)/2,y+h/2,(z1+z2)/2,undefined,false);o.rotation.y=ry;return o};
// ---------- walls
wall(-6,0,-6,-7.6,[],'-x');wall(-6,-7.6,2.2,-7.6,[],'-z');
wall(-6,0,.36,0,[[.12,5.62,.06,2.42],[5.78,6.2,.85,2.2]],'+z');
wall(0,-1.25,0,-7.6,[[2.3,3.35,0,2.35]]);
wall(0,-3.5,3.8,-3.5,[[1.85,2.75,0,2.08]]);wall(3.8,-3.5,3.8,-4.7,[],'+x');
wall(0,-4.7,6.4,-4.7,[[.9,1.72,0,2.08],[2.62,3.5,0,2.08]]);
wall(2.2,-4.7,2.2,-8.6);wall(2.2,-8.6,6.4,-8.6,[[1.1,2.7,.85,2.2]],'-z');
wall(6.4,-4.7,6.4,-8.6,[[.28,2.05,0,2.2]]);wall(6.4,-4.7,8.2,-4.7,[],'+z');wall(8.2,-4.7,8.2,-6.9,[],'+x');wall(6.4,-6.9,8.2,-6.9,[],'-z');
// round bedroom: white inside, cream outside
const cx=2.3,cz=-1.2,win3=[24,58,92],holes=win3.map(a=>[a-12.5,a+12.5,.85,2.2]).concat([[258,282,0,2.08]]);
const sector=roundWall(cx,cz,2.2,.07,paper,holes);roundWall(cx,cz,2.272,.07,render,win3.map(a=>[a-12.5,a+12.5,.85,2.2]),-92,150);roundWall(cx,cz,2.272,.07,paper,[],150,256);
roundWall(cx,cz,2.33,.02,plum,[],-60,148,.28);
for(const a of win3){const q=a*Math.PI/180,g=[cx+Math.cos(q)*2.27,cz+Math.sin(q)*2.27];win(g[0],g[1],Math.atan2(-Math.cos(q),-Math.sin(q)),.98,.85,2.2,false)}
// ---------- floors and ceilings
flr(-6,-7.6,0,0);flr(0,-1.25,.5,0);flr(0,-4.7,3.8,-3.5);flr(0,-7.6,2.2,-4.7);con(2.2,-8.6,6.4,-4.7);con(6.4,-6.9,8.2,-4.7);
{const g=new THREE.CircleGeometry(2.24,64),u=g.attributes.uv,p=g.attributes.position;for(let i=0;i<u.count;i++)u.setXY(i,p.getX(i)/3.2,p.getY(i)/3.2);const o=add(g,T(P.concrete,.45),cx,.006,cz,undefined,false);o.rotation.x=-XP;o.userData.floor=true;const c=new THREE.Mesh(new THREE.CircleGeometry(2.26,48),M('#efeeea',1));c.rotation.x=XP;c.position.set(cx,H-.012,cz);inside.add(c)}
for(const q of[[-6,-7.6,0,0],[0,-4.7,3.8,-3.5],[0,-7.6,2.2,-4.7],[2.2,-8.6,6.4,-4.7],[6.4,-6.9,8.2,-4.7]])ceil(...q);
B(6,.3,.34,paper,-3,H-.3,-4.45,inside);{const o=new THREE.Mesh(new THREE.PlaneGeometry(6,3),M('#e9e7e1',1));o.rotation.x=XP;o.position.set(-3,H-.2,-6.1);inside.add(o)}
const down=(x,z,y=H-.025)=>{const o=add(new THREE.CylinderGeometry(.055,.055,.014,20),new THREE.MeshBasicMaterial({color:'#fffdf6'}),x,y,z,inside,false)};
for(const x of[-4.8,-3,-1.2]){down(x,-1);down(x,-3.2)}for(const x of[-4.7,-3,-1.2])down(x,-6,H-.215);down(1.8,-4.1);down(1.1,-6);down(4.6,-6.5);down(7.4,-5.8);

// ---------- glass doors, net curtains
{const g=group(-3.13,0,0);for(let i=0;i<4;i++){const x=-2.06+i*1.375;B(1.375,2.36,.01,glass,x,.06,0,g,false);for(const s of[-1,1])B(.055,2.36,.07,frameW,x+s*.66,.06,(i%2)*.05,g,false);for(const y of[.06,2.37])B(1.375,.055,.07,frameW,x,y,(i%2)*.05,g,false)}
B(5.6,.05,.03,black,0,2.5,-.13,group(-3.13,0,0,0,onWall));const d=group(-3.13,0,0,0,onWall);for(const[x,w,k]of[[-2.35,.95,7],[2.3,1.05,7],[1.2,1.0,4],[-1.35,.8,4]])pleats(x,w,netM,-.15,d,2.5,.04,k);
win(.21,0,ZN,.36,.85,2.2,false)}

// ---------- living room
const rug=group(-3.05,.004,-2.35);{const mats=[T(P.jute,.98)];C(1.42,1.42,.014,M('#a8905f',.95),0,0,0,rug,72);braid(1.4,mats[0],.0155,rug)}
// sofa along the wall, facing the round bedroom
{const g=group(-5.4,0,-2.35,XP);S(2.45,.3,.95,velvet,0,.09,0,g,.03);for(const s of[-1,1]){S(.24,.56,.98,velvet,s*1.13,.08,0,g,.04);S(1.0,.17,.76,velvet,s*.505,.37,.08,g,.06);const b=S(1.0,.5,.2,velvet,s*.505,.47,-.3,g,.08);b.rotation.x=-.17;for(const q of[-.36,.38])B(.07,.08,.07,M('#c9ccce',.4),s*1.08,0,q,g);
 [[cush,.46,.86,.05],[tealM,.4,.62,.13],[slate,.36,.4,.2]].forEach(([m,w,x,z],i)=>{const c=pillow(w,w,.15,m,s*x,.53,z-.06,g);c.rotation.set(-.38,-s*.35,s*.12)})}S(2.4,.62,.2,velvet,0,.1,-.4,g,.05)}
// baskets on the wall
{const g=group(-6+e,1.78,-2.35,XP,onWall);for(const s of[-1,1]){const o=add(new THREE.CircleGeometry(.31,48),T(P.disc,.95,{side:2}),s*.62,-.02,.03,g);o.scale.x=-s}const o=add(new THREE.PlaneGeometry(1.12,1.12),T(P['disc-big'],.95,{alphaTest:.5}),0,.02,.06,g)}
// three rattan tables with glass tops
const cone=T(rep(P.rattan,3,1),.75);for(const[x,z,h,r]of[[-3.3,-2.05,.5,.36],[-2.75,-2.2,.44,.34],[-3.0,-2.65,.36,.32]]){C(.13,.24,h,cone,x,.018,z,undefined,40);C(r,r,.012,glassTop,x,h+.02,z,undefined,48)}
{const g=group(-2.75,.473,-2.2,.3);B(.3,.045,.24,M('#f4f3ef',.5),0,0,0,g);B(.302,.03,.242,M('#43302f',.5),0,.007,0,g);
 const f=group(-3.32,.533,-2.05,.5);const bl=M('#141213',.35),go=T(rep(P.gold,1,1),.35);const s=add(new THREE.CapsuleGeometry(.045,.2,6,14),M('#3a3020',.45,{metalness:.3}),.07,.05,0,f);s.rotation.z=XP-.12;const t=add(new THREE.CapsuleGeometry(.03,.08,6,12),bl,-.1,.12,0,f);t.rotation.z=.2;add(new THREE.SphereGeometry(.026,14,12),bl,-.11,.215,0,f);add(new THREE.SphereGeometry(.018,10,8),bl,-.115,.25,0,f);add(new THREE.TorusGeometry(.027,.006,6,20),gold,-.11,.232,0,f).rotation.x=XP;rod([-.11,.15,.03],[-.02,.05,.04],.01,bl,f);C(.03,.02,.01,go,.2,.03,0,f)}
// low teak chairs with cane seat and back
const low=(x,z,ry)=>{const g=group(x,0,z,ry);for(const s of[-1,1]){board([s*.27,0,.34],[s*.27,.4,.24],.035,.05,teak,g);board([s*.27,.4,.3],[s*.27,.3,-.34],.035,.05,teak,g);board([s*.27,.3,-.3],[s*.27,.06,-.1],.035,.05,teak,g);board([s*.27,.06,-.1],[s*.27,.06,.3],.035,.04,teak,g);board([s*.27,.27,-.2],[s*.27,.78,-.42],.035,.05,teak,g)}const t=B(.52,.02,.56,teak,0,.33,.02,g);t.rotation.x=-.13;const b=B(.46,.36,.012,cane,0,.4,-.32,g);b.rotation.x=-.4;for(const[y,z]of[[.38,-.255],[.76,-.415]]){const o=B(.52,.05,.03,teak,0,y,z,g);o.rotation.x=-.4}};
low(-3.75,-.72,ZN-.25);low(-1.95,-.85,ZN+.35);
// floating console and TV on the wall beside the round bedroom
{const g=group(-e,0,-2.5,XN);B(1.25,.2,.32,M('#b3aca0',.6),0,.62,.17,g);B(.01,.15,.005,black,0,.645,.332,g);const t=group(-e,0,-2.5,XN,onWall);B(1.12,.65,.045,black,0,1.08,.03,t);B(1.08,.61,.005,M('#0b0c0f',.08),0,1.1,.055,t);S(.2,.03,.1,M('#e8a21f',.4),.1,.82,.17,g,.012)}
// brass lantern on a stool
{const g=group(-5.45,0,-4.02);C(.2,.2,.04,teak,0,.44,0,g,36);for(let i=0;i<4;i++){const a=i*XP+.78;rod([Math.cos(a)*.1,.45,Math.sin(a)*.1],[Math.cos(a)*.18,0,Math.sin(a)*.18],.016,teak,g)}const br=M('#b0904e',.35,{metalness:.7});for(let i=0;i<18;i++){const a=i*Math.PI/9,c=Math.cos(a),s=Math.sin(a);tube([[c*.07,.5,s*.07],[c*.14,.6,s*.14],[c*.14,.72,s*.14],[c*.08,.86,s*.08]],.006,br,g)}for(const y of[.5,.86]){const o=add(new THREE.TorusGeometry(y>.6?.08:.07,.008,6,24),br,0,y,0,g);o.rotation.x=XP}C(.03,.03,.14,M('#f4efe2'),0,.5,0,g)}

// ---------- kitchen
{const g=group(-2.85,0,-7.26);const unit=(x,w,n)=>{B(w,.05,.62,stone,x,.86,.02,g);B(w,.2,.03,T(rep(P.pinefront,n/2,1),.6),x,.66,.3,g);B(w,.2,.5,pine,x,.66,.02,g);for(let i=0;i<=n;i++)B(.06,.68,.56,pine,x-w/2+.03+i*(w-.06)/n,0,.01,g);for(const y of[.06,.36])B(w-.06,.03,.52,pine,x,y,0,g)};
unit(-2.0,1.65,2);unit(1.08,2.35,3);B(.66,.05,.62,stone,2.6,.86,.02,g);B(.72,.86,.03,pine,2.6,0,-.24,g);
S(.6,.83,.54,M('#8b9095',.35,{metalness:.4}),2.6,.01,.02,g,.012);add(new THREE.PlaneGeometry(.6,.82),T(P.washer,.35),2.6,.425,.295,g,false);
for(const[x,w]of[[-2,1.65],[1.42,2.95]])B(w,.5,.012,T(rep(P.stone,w/1.1,.35),.15),x,.91,-.255,g);B(.85,.5,.012,T(rep(P.stone,.77,.35),.15),-.72,.91,-.255,g);
B(1.75,.05,.26,pine,-1.95,1.42,-.14,g);B(3.0,.05,.26,pine,1.42,1.42,-.14,g);
// on the shelves
for(let i=0;i<9;i++)C(.03,.024,.13,glassTop,-1.95+i*.09,1.47,-.1-(i%2)*.06,g,14);for(let i=0;i<3;i++)C(.038,.034,.09,M('#5f6466',.4),-2.45+i*.12,1.47,-.12,g);
for(const[x,n,c]of[[1.3,4,'#8f979a'],[1.75,5,'#a7aeb0'],[2.6,7,'#6d7377']])for(let i=0;i<n;i++)C(.12,.08,.011,M(i===n-1?'#e8e8e4':c,.35),x,1.47+i*.012,-.13,g);for(let i=0;i<4;i++)C(.075,.05,.045,i?M('#f4f3ee',.3):M('#4a5155',.4),2.2,1.47+i*.035,-.13,g);
B(.24,.32,.02,pineTop,.2,1.47,-.2,g).rotation.x=-.12;C(.045,.045,.13,pineTop,.42,1.47,-.12,g);for(let i=0;i<5;i++)rod([.42,1.55,-.12],[.36+i*.03,1.78,-.13],.007,pineTop,g);for(let i=0;i<6;i++)rod([.72,1.47,-.12],[.68+i*.018,1.7,-.12],.005,black,g);C(.05,.05,.11,black,.72,1.47,-.12,g);
// sink, tap, rack, gas hob, kettle
B(.58,.012,.42,steel,1.2,.905,.04,g);B(.48,.01,.32,M('#4c5052',.3,{metalness:.6}),1.2,.914,.04,g);tube([[1.2,.91,-.16],[1.2,1.2,-.16],[1.2,1.29,-.08],[1.2,1.24,.0]],.012,steel,g);for(const s of[-1,1])rod([1.2,.95,-.16],[1.2+s*.07,.97,-.16],.011,steel,g);
B(.4,.02,.3,black,1.88,.91,.02,g);for(let i=0;i<12;i++){rod([1.72+i*.029,.93,-.1],[1.72+i*.029,1.18,.12],.003,steel,g);rod([1.72+i*.029,.93,.14],[1.72+i*.029,1.18,-.08],.003,steel,g)}
B(.62,.1,.36,steel,-1.55,.91,.02,g);B(.58,.012,.32,M('#1b1c1e',.2),-1.55,1.01,.02,g);for(const x of[-.16,.16]){C(.05,.055,.02,black,-1.55+x,1.02,.02,g);for(const a of[0,XP])B(.22,.012,.014,black,-1.55+x,1.045,.02,g).rotation.y=a}
C(.07,.085,.2,steel,-2.5,.91,0,g);C(.03,.06,.03,black,-2.5,1.11,0,g);tube([[-2.42,.95,0],[-2.36,1.02,0],[-2.42,1.1,0]],.012,black,g);
B(.42,.6,.03,[pine,pine,pine,pine,T(P.poster,.4),pine],-.72,1.62,-.255,group(0,0,0,0,g))}
// island with the cut-out front
{const g=group(-2.7,0,-5.45);B(2.2,.17,.95,lat,0,.72,0,g);B(2.16,.02,.92,stone,0,.885,0,g);for(const s of[-1,1])B(.22,.74,.9,lat,s*.96,0,0,g);
for(const z of[.36,-.36]){for(const r of[0,1,2])for(let c=0;c<4;c++){const x=-.6375+c*.425,y=.16+r*.2,k=.2125,q=[[x-k,y,z],[x-k*.45,y+.1,z],[x+k*.45,y+.1,z],[x+k,y,z],[x+k*.45,y-.1,z],[x-k*.45,y-.1,z]];for(let i=0;i<6;i++)board(q[i],q[(i+1)%6],.1,.035,lat,g)}}
const v=add(new THREE.SphereGeometry(.1,24,18),M('#9a9a98',.2,{metalness:.8}),-.15,.99,0,g);C(.04,.055,.05,M('#9a9a98',.2,{metalness:.8}),-.15,1.07,0,g);C(.04,.04,.12,M('#a9a9a6',.25,{metalness:.7}),.03,.905,.08,g);C(.045,.045,.2,glassTop,.1,.905,-.05,g)}
// fridge and microwave on a white wire rack
{const g=group(-5.62,0,-6.15,XP);S(.55,.84,.56,M('#2f3032',.35),0,.02,0,g,.015);B(.02,.3,.03,steel,.22,.45,.29,g);B(.7,.02,.5,white,0,.9,0,g);S(.48,.27,.36,porc,0,.93,0,g,.015);B(.32,.2,.01,M('#15171a',.12),-.05,.965,.182,g);for(const a of[-.35,.35])for(const b of[-.25,.25])C(.01,.01,1.45,white,a,0,b,g,8);for(const y of[1.42])for(const b of[-.25,.25])rod([-.35,y,b],[.35,y,b],.008,white,g);C(.13,.11,.32,M('#e6b41c',.45),-.62,0,.02,g);C(.135,.135,.03,M('#e6b41c',.45),-.62,.32,.02,g)}

// ---------- round bedroom
const wood=M('#d8d4cc');{const a=-38*Math.PI/180,ry=Math.atan2(-Math.cos(a),-Math.sin(a)),g=group(cx+Math.cos(a)*.92,0,cz+Math.sin(a)*.92,ry);const l=2;
S(1.5,.26,l-.05,sheet,0,.32,.02,g,.08);duvet(1.56,-.3,.98,.42,sheet,.62,g);B(1.6,.14,.05,teak,0,.24,-.98,g);
for(const s of[-1,1]){B(.08,1.12,.07,teak,s*.78,0,-1.03,g);B(.07,.26,.07,teak,s*.72,0,.9,g)}board([-.84,1.12,-1.03],[.84,1.12,-1.03],.09,.07,teak,g);B(1.5,.16,.04,teak,0,.92,-1.03,g);B(1.5,.06,.04,teak,0,.6,-1.03,g);for(let i=0;i<14;i++)B(.06,.28,.025,teak,-.66+i*.1015,.65,-1.03,g);
for(const s of[-1,1]){for(const k of[0,1]){const q=pillow(.66,.42,.2,sheet,s*.4,.58+k*.12,-.78+k*.06,g);q.rotation.x=-.75}const c=pillow(.52,.52,.17,cush,s*.36,.62,-.5,g);c.rotation.set(-.38,0,s*.03)}
const n=perch(-1.12,-.72,0,pineTop,g,.6);const y=M('#f0aa14',.3),lp=group(-1.12,.635,-.72,0,g);const prof=[[.055,0],[.055,.05],[.09,.08],[.05,.115],[.09,.15],[.045,.19],[.03,.22]].map(q=>new THREE.Vector2(...q));add(new THREE.LatheGeometry(prof,32),y,0,0,0,lp);add(new THREE.CylinderGeometry(.07,.17,.18,36,1,true),M('#f2b01a',.8,{side:2}),0,.31,0,lp);
const q=group(.5,0,.15,0,g);q.scale.set(1,1,1.25);braid(1,T(P.jute,.98),.012,q)}
// seven paintings
for(let i=0;i<7;i++){const q=(-71+i*11)*Math.PI/180,g=group(cx+Math.cos(q)*2.185,0,cz+Math.sin(q)*2.185,Math.atan2(-Math.cos(q),-Math.sin(q)),onWall);const w=white;B(.19,1.06,.03,[w,w,w,w,T(P['art'+i],.45),w],0,1.32,.015,g)}
// curtain pulled back, wardrobe, door, lamp
for(const q of[9,107]){const a=q*Math.PI/180,g=group(cx+Math.cos(a)*2.08,0,cz+Math.sin(a)*2.08,Math.atan2(-Math.cos(a),-Math.sin(a)),onWall);pleats(0,.62,goldC,.02,g,2.42,.04,6)}
for(let i=0;i<11;i++){const a=(4+i*10)*Math.PI/180,b=(14+i*10)*Math.PI/180;rod([cx+Math.cos(a)*2.07,2.43,cz+Math.sin(a)*2.07],[cx+Math.cos(b)*2.07,2.43,cz+Math.sin(b)*2.07],.012,M('#5c7480',.5),onWall)}
{const a=196*Math.PI/180;shelf(cx+Math.cos(a)*1.8,cz+Math.sin(a)*1.8,Math.atan2(-Math.cos(a),-Math.sin(a)))}
const bdoor=(x,z,ry,w,m=blackDoor,s=1)=>{const g=group(x,0,z,ry);B(w,2.04,.045,m,s*w/2,0,0,g);for(const[y,h]of[[.15,.75],[1.02,.85]])for(const f of[-1,1])B(w*.72,h,.012,m,s*w/2,y,f*.024,g);for(const f of[-1,1]){rod([s*w*.9,1.0,f*.06],[s*w*.74,1.0,f*.06],.01,steel,g);C(.022,.022,.01,steel,s*w*.9,.88,f*.03,g).rotation.x=XP}};
bdoor(1.86,-3.33,-2.5,.8);for(const s of[-1,1])B(.05,2.12,.2,paper,cx+s*.46,0,-3.46);
const pend=(x,z)=>{const g=group(x,0,z,0,inside);C(.055,.055,.05,white,0,H-.06,0,g);rod([0,H-.05,0],[0,2.38,0],.004,white,g);C(.028,.028,.08,white,0,2.32,0,g);const mesh=new THREE.MeshStandardMaterial({color:'#fff',transparent:true,opacity:.55,side:2,roughness:.8});const l=[[.03,.24],[.075,.2],[.1,.1],[.1,0]].map(q=>new THREE.Vector2(...q));add(new THREE.LatheGeometry(l,28),mesh,0,2.1,0,g,false);add(new THREE.SphereGeometry(.04,16,12),new THREE.MeshBasicMaterial({color:'#fff6df'}),0,2.2,0,g,false)};pend(cx,cz);

// ---------- walk-in shower room off the hall
panel(0+e,-6.55,0+e,-7.6,XP);panel(2.2-e,-6.55,2.2-e,-7.6,XN);panel(0,-7.6+e,2.2,-7.6+e,0);B(2.06,.1,1.0,T(rep(P.floor,1,.5),.4),1.1,0,-7.05);
const shower=(x,z,ry)=>{const g=group(x,0,z,ry,onWall);rod([0,1.1,.05],[0,2.2,.05],.011,steel,g);rod([0,2.2,.05],[0,2.2,.36],.011,steel,g);C(.11,.11,.012,steel,0,2.17,.36,g);C(.045,.03,.05,steel,.02,1.78,.09,g).rotation.x=.9;tube([[.02,1.76,.08],[.12,1.35,.08],[.06,1.0,.07],[0,1.12,.06]],.007,steel,g);B(.14,.08,.05,steel,0,1.08,.04,g)};
const loo=(x,z,ry)=>{const g=group(x,0,z,ry);S(.2,.36,.44,porc,0,0,.06,g,.07);const b=C(.19,.12,.2,porc,0,.2,.16,g,36);b.scale.z=1.3;const l=C(.195,.195,.03,porc,0,.4,.16,g,36);l.scale.z=1.3;S(.38,.36,.17,porc,0,.4,-.2,g,.05);C(.03,.03,.012,steel,0,.765,-.2,g);const h=group(-.32,0,-.27,0,g);tube([[0,.62,.02],[.02,.35,.06],[-.02,.12,.08],[.05,.3,.04]],.009,white,h)};
// carved washstand, basin, arched mirror, blue tiles behind
const washstand=(x,z,ry)=>{const g=group(x,0,z,ry);B(.95,.045,.52,real(P.pine,.8,[1.5,.45],{color:'#cdbba6'}),0,.76,0,g);for(const a of[-.43,.43])for(const b of[-.22,.22])B(.055,.76,.055,distress,a,0,b,g);B(.84,.11,.025,T(P.carved,.8),0,.645,.225,g);for(const s of[-1,1])B(.025,.11,.42,distress,s*.43,.645,0,g);for(let i=0;i<8;i++)B(.88,.02,.035,distress,0,.2,-.19+i*.054,g);S(.5,.15,.36,porc,0,.805,.03,g,.03);B(.42,.005,.28,M('#dfe3e4',.2),0,.953,.04,g);C(.02,.022,.16,steel,0,.95,-.11,g);rod([0,1.09,-.11],[0,1.06,.02],.013,steel,g);
 const w=group(0,0,-.255,0,g);const o=add(new THREE.PlaneGeometry(1.0,.42),T(P.splash,.25),0,1.12,.012,w,false);const m=group(x-Math.sin(ry)*.25,0,z-Math.cos(ry)*.25,ry,onWall);B(.56,.86,.045,distress,0,1.4,.01,m);const s=new THREE.Shape();s.moveTo(-.21,0);s.lineTo(.21,0);s.lineTo(.21,.56);s.quadraticCurveTo(.12,.72,0,.72);s.quadraticCurveTo(-.12,.72,-.21,.56);add(new THREE.ShapeGeometry(s,16),mirrorM,0,1.46,.036,m)};
shower(e+.005,-7.1,XP);loo(.42,-5.9,XP);washstand(1.9,-5.75,XN);bdoor(.93,-4.78,2.25,.78,blackDoor);

// ---------- second bedroom and its shower room
{const g=group(4.05,0,-7.5);S(1.62,.27,1.95,sheet,0,.33,0,g,.08);duvet(1.68,-.3,.98,.42,sheet,.64,g);for(const s of[-1,1]){B(.09,1.15,.07,teak,s*.84,0,-1.0,g);B(.07,.3,.07,teak,s*.78,0,.92,g)}B(1.8,.1,.07,teak,0,1.08,-1.0,g);B(1.6,.12,.04,teak,0,.92,-1.0,g);for(let i=0;i<8;i++)B(.1,.4,.025,teak,-.7+i*.2,.55,-1.0,g);for(const s of[-1,1]){for(const k of[0,1]){const q=pillow(.66,.42,.2,sheet,s*.42,.6+k*.12,-.76+k*.06,g);q.rotation.x=-.75}const c=pillow(.48,.48,.16,tealM,s*.38,.64,-.48,g);c.rotation.x=-.4;for(const o of[-.09,.07])rod([s*.38+o,.72,-.4],[s*.38+o*1.6,1.0,-.5],.004,white,g)}
for(const s of[-1,1]){const n=group(s*1.22,0,-.72,0,g);B(.46,.02,.4,white,0,.56,0,n);B(.46,.02,.4,white,0,.12,0,n);for(const a of[-.22,.22])B(.02,.46,.4,white,a,.12,0,n);B(.46,.46,.02,white,0,.12,-.19,n);B(.42,.02,.38,white,0,.36,0,n);B(.42,.2,.02,T(P.drawer,.4),0,.145,.195,n);for(const a of[-.17,.17])board([a,.12,.12],[a*1.12,0,.14],.05,.05,white,n);
const lp=group(0,.58,0,0,n),y=M('#4f706c',.25),prof=[[.05,0],[.07,.03],[.05,.055],[.075,.085],[.05,.115],[.065,.145],[.035,.18],[.03,.21]].map(q=>new THREE.Vector2(...q));add(new THREE.LatheGeometry(prof,32),y,0,0,0,lp);add(new THREE.CylinderGeometry(.07,.17,.18,36,1,true),M('#5b8087',.85,{side:2}),0,.3,0,lp)}}
win(4.1,-8.6,0,1.6,.85,2.2,false);{const d=group(4.1,0,-8.6,0,onWall);rod([-1.2,2.44,.12],[1.2,2.44,.12],.012,black,d);for(const s of[-1,1])pleats(s*.98,.44,goldC,.12,d,2.42,.04,5)}
{const g=group(6.4-e,0,-7.75,XN,onWall);const si=M('#c3bda9',.4,{metalness:.3});B(.72,1.05,.035,[si,si,si,si,si,si],0,1.12,.015,g);B(.6,.93,.005,T(P.forest,.45),0,1.18,.035,g)}
bdoor(2.68,-4.76,-1.3,.84,blackDoor);{const q=group(4.05,0,-6.7);q.scale.set(1.1,1,.8);braid(1,T(P.jute,.98),.012,q)}
// sliding brown doors, half open
{const f=M('#cfd8d8',.4),br=M('#3a2a20',.25),g=group(6.4,0,-5.865,XN);for(const s of[-1,1])B(.09,2.28,.18,f,s*.89,0,0,g);B(1.87,.09,.18,f,0,2.2,0,g);B(1.8,.05,.18,f,0,0,0,g);const d=group(-.44,0,.02,0,g);B(.86,2.12,.03,f,0,.05,0,d);B(.74,1.98,.04,br,0,.12,0,d)}
washstand(5.65,-4.7-.33,ZN);panel(6.47,-4.7-e,8.2,-4.7-e,ZN);panel(8.2-e,-4.7,8.2-e,-6.9,XN);panel(6.47,-6.9+e,8.2,-6.9+e,0);shower(8.2-e-.005,-5.3,XN);loo(7.3,-6.55,0);

// ---------- outside: paving, garden, dome, blue roof, wavy wall
{const y=floor(-11,-12,13,11,P.grass,3.2,-.09);y.material.roughness=1;y.userData.step=.9;const p=floor(-4.6,1.55,-2.9,11,P.pave,1.6,-.07);p.material.roughness=.95;p.userData.step=.5;const q=floor(-7,0,9,1.55,P.pave,1.6,-.065);q.material.roughness=.95;q.userData.step=.5}
B(6.6,.08,.42,M('#d6d2ca',.8),-3,-.06,.22);
// wavy garden wall with its arch
{const s=new THREE.Shape();s.moveTo(0,0);s.lineTo(0,2.55);s.bezierCurveTo(.7,2.6,1.1,1.95,1.75,1.9);s.bezierCurveTo(2.2,1.9,2.25,2.6,3.0,2.6);s.bezierCurveTo(3.75,2.6,3.8,1.95,4.3,1.95);s.lineTo(5.6,2.0);s.lineTo(5.6,0);s.lineTo(3.55,0);s.lineTo(3.55,1.65);s.absarc(3.0,1.65,.55,0,Math.PI,false);s.lineTo(2.45,0);const o=add(new THREE.ExtrudeGeometry(s,{depth:.2,bevelEnabled:false}),M('#efe4bf',.93),4.55,-.05,-1.6);
for(const[i,j]of[[0,0],[1,0],[0,1],[1,1],[0,2],[1,2]])B(.13,.13,.02,M('#5d5b52',.8),5.0+i*.18,1.35+j*.18,-1.39)}
const cream=M('#efe4bf',.93),blue=T(rep(P.dome,3,1),.6),rf=T(P.roof,.55,{side:2}),up=roof;
{// tower above the bedroom, then the dome
const ring=(a,b,y0,y1,m=cream,r=2.27)=>{const rad=Math.PI/180,g=new THREE.CylinderGeometry(r+.07,r+.07,y1-y0,Math.ceil((b-a)/5),1,true,(90-b)*rad,(b-a)*rad);add(g,m,cx,(y0+y1)/2,cz,up)};
ring(0,360,H-.05,4.75,cream);ring(0,360,H-.05,H+.1,white,2.31);add(new THREE.TorusGeometry(2.36,.05,8,72),white,cx,H+.02,cz,up).rotation.x=XP;
const dk=M('#5a5648',.7);for(let i=0;i<13;i++)for(let j=0;j<4;j++){if(j<1&&i>3&&i<10)continue;const q=(38+i*6.2)*Math.PI/180,g=group(cx+Math.cos(q)*2.345,0,cz+Math.sin(q)*2.345,Math.atan2(Math.cos(q),Math.sin(q)),up);B(.19,.2,.02,dk,0,3.72+j*.25,0,g)}for(const a of[54,78])for(let i=0;i<2;i++)for(let j=0;j<3;j++){const q=(a+i*5.4)*Math.PI/180,g=group(cx+Math.cos(q)*2.345,0,cz+Math.sin(q)*2.345,Math.atan2(Math.cos(q),Math.sin(q)),up);B(.16,.16,.02,dk,0,3.12+j*.21,0,g)}
const d=add(new THREE.SphereGeometry(2.55,56,24,0,7,0,XP),blue,cx,4.7,cz,up);d.scale.y=.84;const u=add(new THREE.CircleGeometry(2.55,48),cream,cx,4.7,cz,up);u.rotation.x=XP}
hip(-6,-7.6,0,0,H+.08,2.1,.42,rf);hip(0,-8.6,8.2,-3.5,H+.06,1.2,.3,rf);
// rattan garden seats
const wick=real(P.jute,.8,[.5,.12],{color:'#e0884a'});{const seat=(x,z,ry,w)=>{const g=group(x,-.09,z,ry);S(w,.36,.62,wick,0,.04,0,g,.02);const b=S(w,.5,.09,wick,0,.36,-.3,g,.03);b.rotation.x=-.14;for(const s of[-1,1])S(.1,.24,.62,wick,s*(w/2-.05),.38,0,g,.03)};seat(1.3,3.6,ZN+Math.PI,1.25);seat(-.25,4.5,XP+.15,.7);seat(2.9,4.5,XN-.15,.7);const g=group(1.3,-.09,4.75);B(.95,.05,.55,wick,0,.42,0,g);for(const a of[-.42,.42])for(const b of[-.22,.22])C(.025,.025,.42,wick,a,0,b,g);for(const b of[-.22,.22])rod([-.42,.14,b],[.42,.14,b],.02,wick,g)}
// potted palms and shrubs
const wp=M('#f2f2ef',.4);for(const[x,z,h]of[[-5.7,.95,1.6],[-1.2,.95,1.7],[3.7,1.75,1.4],[6.3,.2,1.3]])plant(x,z,{y:-.065,h,n:15,potM:wp,ph:.32,r:.19});for(const[x,z]of[[.7,1.35],[1.6,1.6],[2.6,1.75],[4.9,.9]])plant(x,z,{y:-.065,h:.75,n:20,m:leaf2,potM:wp,ph:.26,r:.16});
for(let i=0;i<7;i++)plant(-6+(i%3)*.9,2.4+i*.95,{y:-.09,h:.8+rnd()*.4,n:14,ph:0,m:i%2?leaf2:leaf});
// the shade tree
{const bark=M('#6b5444',.95),g=group(5.4,-.09,3.6,0,up);tube([[0,0,0],[.05,1.4,0],[-.05,2.8,.05],[.1,4.2,0]],.3,bark,g);tube([[-.05,2.8,.05],[-1.2,4.2,.2],[-2.8,5.0,.1]],.13,bark,g);tube([[.05,3.2,0],[1.1,4.5,.4],[2.0,5.0,1]],.13,bark,g);tube([[0,3.4,0],[.1,4.8,-1],[-.4,5.6,-2]],.12,bark,g);
const s=new THREE.Shape();s.moveTo(0,-1);s.quadraticCurveTo(.75,0,0,1);s.quadraticCurveTo(-.75,0,0,-1);const L=[M('#4f7a2d',.8,{side:2}),M('#79a03a',.8,{side:2}),M('#a8862f',.8,{side:2})];for(const[x,y,z,r,n]of[[-2.6,5.2,.1,1.5,240],[-.9,5.7,-.8,1.6,260],[1.6,5.3,.8,1.7,260],[.2,6.0,.4,1.6,240]])for(let i=0;i<n;i++){const u=rnd()*2-1,a=rnd()*6.28,c=Math.sqrt(1-u*u),k=.13+rnd()*.12,q=r*(.55+.45*rnd());const o=add(new THREE.ShapeGeometry(s,2),L[i%9===0?2:i%2],x+c*Math.cos(a)*q,y+u*q*.6,z+c*Math.sin(a)*q,g);o.rotation.set(rnd()*6,rnd()*6,rnd()*6);o.scale.set(k,k,k)}}
{const w=M('#dfe2de',.9);const a=add(new THREE.PlaneGeometry(24,2),new THREE.MeshBasicMaterial({color:'#e3eceb'}),-3,.95,10.9,inside,false);a.rotation.y=ZN}

const rooms=[
['Garden and dome',[-3.2,1.75,9.3],[1.2,1.7,0],'Blue dome, garden seats and a big shade tree.',null],
['Living room',[-.65,1.6,-4.0],[-4.7,.8,-1.0],'Glass doors to the garden, a grey sofa and rattan tables.',[-3.2,-2]],
['Open kitchen',[-2.1,1.62,-3.0],[-2.95,.95,-7.6],'Stone-topped island, gas hob, small fridge and washing machine.',[-3,-6]],
['Round bedroom',[.95,1.6,-2.35],[3.45,.85,-1.15],'A double bed under the dome, with seven paintings.',[2.4,-1.1]],
['Wardrobe side',[3.6,1.6,-2.0],[.6,.95,-1.1],'Open wardrobe and garden windows in the round bedroom.',[1.3,-1.5],1],
['Second bedroom',[2.65,1.62,-5.1],[4.75,.8,-8.2],'A double bed, with its own shower room.',[4.3,-6.8]],
['Shower room',[4.0,1.6,-6.9],[6.7,.95,-5.0],'Carved washstand, blue tiles, toilet and shower.',[7.3,-5.9]],
['Bathroom',[1.45,1.64,-4.95],[.95,.85,-7.4],'Walk-in shower with blue patterned tiles.',[1.1,-6.3]]];
const pick=p=>{const{x,z}=p;if(Math.hypot(x-cx,z-cz)<2.35)return 3;if(x<0&&x>-6&&z<0)return z<-4.4?2:1;if(z<-4.7&&x>6.4&&x<8.2)return 6;if(z<-4.7&&x>2.2&&x<6.4)return 5;if(z<-4.7&&x>0&&x<2.2)return 7;if(z<-3.5&&x>0&&x<3.8)return 7;return 0};
const swap=new Map([[mirrorM,M('#e8ecec',.03,{metalness:1})]]);
const ok=await finish(parts,swap,'mbezi-beach',raw,{indoor:[[-6,-7.6,0,0],[0,-1.25,.4,0],[cx,cz,2.28],[0,-4.7,3.8,-3.5],[0,-7.6,2.2,-4.7],[2.2,-8.6,6.4,-4.7],[6.4,-6.9,8.2,-4.7]],lamps:[[1.1,2.7,-6,1.3],[7.4,2.7,-5.8,1],[1.8,2.7,-4.1,.35],[-4.7,2.5,-6,.3],[-3,2.5,-6,.3],[-1.2,2.5,-6,.3],[cx,2.15,cz,.25],[4.6,2.7,-6.5,.3]],day:4});if(raw)return ok;
return{...parts,rooms,centre:[.6,-3.2],box:[-6.6,-8.9,8.6,1.8],start:[4.5,13.4,9],name:'Mbezi Beach dome house',pick,real:ok};
}

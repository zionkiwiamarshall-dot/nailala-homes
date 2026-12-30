// The Tegeta garden house. 1 unit = 1 metre. Living room: x 0..6, garden on the right (plus x), kitchen at the far side (minus z).
import {cane,join,clip,rnd,paint,tYard,wood,tOak,rep,M,T,cl,white,black,steel,porc,sheet,teak,teakC,oak,gold,mirror,glass,glow,leaf,leaf2,pot,marble,onWall,inside,begin,add,B,S,C,group,tube,rod,H,wall,win,floor,ceil,tiled,XP,XN,ZP,ZN,e,door,plant,sprig,sink,loo,hose,rail,shower,armchair,bed,stand,hip,bake} from './kit.js';
import {real,photos,board,pillow,flat,metalBed,duvet,finish} from './real.js';
import * as THREE from 'three';
let pics;
export default async function build(raw){
pics??=await photos(['tile','tile2','rug','pine','weave','rose1','rose2','mah','louvre','cabinet','cooker','washer','leaf1','leaf2','marble','stone','beige','white','redtile','hedge','flowers','tree','conifer','lawn','drive'].map(n=>['tg-'+n]));
const P=pics,pineT=real(P.pine,.5,[.9,.8]);
// ---------- colours and textures only this house uses
const paper=M('#ece8df',.92,cl),dark=M('#3b221a',.55,cl),darkF=M('#24231f',.45,cl),render=M('#ece8dd',.95,cl),beige=T(rep(paint(64,64,(g,w,h)=>{g.fillStyle='#d9cdb2';g.fillRect(0,0,w,h);for(let i=0;i<64;i+=2){g.fillStyle=`rgba(${i%4?'255,255,255':'120,100,70'},.12)`;g.fillRect(i,0,1,h)}}),3,3),.95,{side:2}),
tile=paint(512,512,(g,w,h)=>{const n=4,a=w/n;for(let i=0;i<n;i++)for(let j=0;j<n;j++){g.fillStyle=(i*3+j*5)%11===0?'#e2d6bd':'#cabf9f';g.fillRect(i*a,j*a,a,a);for(let k=0;k<14;k++){g.fillStyle=`rgba(${rnd()>.5?'255,250,235':'110,98,70'},.05)`;g.beginPath();g.arc((i+rnd())*a,(j+rnd())*a,rnd()*30,0,7);g.fill()}g.strokeStyle='#8f8668';g.lineWidth=2;g.strokeRect(i*a,j*a,a,a)}}),
bathT=paint(256,512,(g,w,h)=>{g.fillStyle='#f3f1ea';g.fillRect(0,0,w,h);g.strokeStyle='#dcd8cc';g.lineWidth=2;for(let y=0;y<h;y+=85)g.strokeRect(0,y,w,85);g.strokeRect(0,0,w/2,h);g.fillStyle='#d9b9a4';g.fillRect(0,h*.52,w,20);g.fillStyle='#b98f79';for(let x=8;x<w;x+=24){g.beginPath();g.arc(x,h*.52+10,5,0,7);g.fill()}g.fillStyle='#d9b9a4';g.fillRect(0,0,w,14)}),
lattice=paint(256,256,(g,w,h)=>{g.fillStyle='#9d9a95';g.fillRect(0,0,w,h);for(let i=0;i<900;i++){g.fillStyle=`rgba(${rnd()>.5?'255,255,255':'70,68,64'},.1)`;g.fillRect(rnd()*w,rnd()*h,5,2)}g.strokeStyle='#dedad2';g.lineWidth=5;for(const o of[0,20]){g.beginPath();g.moveTo(w/2,o);g.lineTo(w-o,h/2);g.lineTo(w/2,h-o);g.lineTo(o,h/2);g.closePath();g.stroke()}g.beginPath();g.moveTo(w/2-22,h/2);g.lineTo(w/2+22,h/2);g.moveTo(w/2,h/2-22);g.lineTo(w/2,h/2+22);g.stroke()}),
tMah=P.mah,mah=real(P.mah,.32,[1.3,.42]),mahC=real(P.mah,.38,[1.3,.42],cl),slat=T(P.louvre,.45),
linen=real(P.weave,.95,[.6,.38]),velvet=M('#123c30',.85),grass=M('#8fae4a',1),hedge=M('#7d9a36',1),hedge2=M('#a9b843',1),pinkM=M('#d4217f',.8,{side:2}),green1=M('#4f7f34',.9,{side:2}),green2=M('#79a63f',.9,{side:2}),conc=M('#a3a5a3',.95),wallG=M('#5f656b',.95),trunk=M('#9b8f7c',.95),lawnT=paint(512,512,(g,w,h)=>{g.fillStyle='#93b152';g.fillRect(0,0,w,h);for(let i=0;i<9000;i++){g.fillStyle=['rgba(70,105,35,.35)','rgba(190,205,110,.35)','rgba(120,150,60,.4)'][i%3];g.fillRect(rnd()*w,rnd()*h,2,4)}}),
rose=k=>paint(192,240,(g,w,h)=>{g.fillStyle='#e6ece6';g.fillRect(0,0,w,h);g.strokeStyle='#4c6b3e';g.lineWidth=4;g.beginPath();g.moveTo(90,230);g.quadraticCurveTo(110,150,96,90);g.stroke();for(let i=0;i<9;i++){g.fillStyle=i%2?'#3f6b3d':'#5e8a50';g.beginPath();g.ellipse(60+(i*37%80),120+i*11,17,9,i,0,7);g.fill()}for(const[x,y,r]of k){for(let i=5;i>0;i--){g.fillStyle=['#7d1220','#a81d2c','#c4303a','#8f1625','#d8505a'][i-1];g.beginPath();g.ellipse(x+(i%2)*3,y,r*i/5,r*i/5.6,i,0,7);g.fill()}}}),
print=(a,b)=>paint(160,200,(g,w,h)=>{g.fillStyle='#f6f4ef';g.fillRect(0,0,w,h);g.globalAlpha=.85;for(let i=0;i<7;i++){g.fillStyle=i%2?a:b;g.beginPath();g.ellipse(45+rnd()*70,45+rnd()*110,12+rnd()*24,8+rnd()*16,rnd()*3,0,7);g.fill()}g.globalAlpha=1;g.strokeStyle='#222';g.lineWidth=2;for(let i=0;i<4;i++){g.beginPath();g.moveTo(40+rnd()*80,30+rnd()*30);g.quadraticCurveTo(rnd()*w,h/2,40+rnd()*80,h-30);g.stroke()}}),
monst=paint(200,160,(g,w,h)=>{g.fillStyle='#ecebe6';g.fillRect(0,0,w,h);g.fillStyle='#1a1a1a';for(let i=0;i<8;i++){g.save();g.translate(40+i*17,40+(i*47%80));g.rotate(i);g.beginPath();g.ellipse(0,0,30,8,0,0,7);g.fill();g.restore()}}),
botan=paint(180,360,(g,w,h)=>{g.fillStyle='#efe8d8';g.fillRect(0,0,w,h);g.strokeStyle='#5c6f43';g.lineWidth=4;g.beginPath();g.moveTo(90,300);g.quadraticCurveTo(80,200,105,120);g.stroke();for(let i=0;i<14;i++){g.fillStyle=i%2?'#4f7a4a':'#7a9a62';g.beginPath();g.ellipse(50+(i*41%85),130+i*11,18,9,i*.8,0,7);g.fill()}for(const[x,y]of[[75,125],[112,105],[100,145],[62,160]])for(let k=0;k<5;k++){g.fillStyle='#fffdf4';g.beginPath();g.ellipse(x+Math.cos(k*1.26)*12,y+Math.sin(k*1.26)*12,11,8,k*1.26,0,7);g.fill();g.fillStyle='#e3c04a';g.beginPath();g.arc(x,y,4,0,7);g.fill()}}),
stone=paint(180,200,(g,w,h)=>{g.fillStyle='#b9ab99';g.fillRect(0,0,w,h);for(let i=0;i<12;i++){g.strokeStyle='rgba(245,238,226,.35)';g.lineWidth=1+rnd()*4;g.beginPath();g.moveTo(rnd()*w,0);g.lineTo(rnd()*w,h);g.stroke()}}),
screen=paint(320,180,(g,w,h)=>{const q=g.createLinearGradient(0,0,w,h);q.addColorStop(0,'#0c5fb5');q.addColorStop(1,'#0a2350');g.fillStyle=q;g.fillRect(0,0,w,h);for(let i=0;i<8;i++){g.fillStyle=['#e8a33a','#3fb0a0','#d6486a','#5b7de0'][i%4];g.fillRect(16+(i%4)*74,96+(i>>2)*40,64,32)}});
const parts=begin({wall:paper,out:render,skirt:dark,frame:darkF,curt:null}),roofG=parts.roof;
// Tiles are laid on the diagonal, 45 cm across.
const f1=(a,b,c,d,y=.002,t=P.tile)=>{const o=floor(a,b,c,d,t,1.35,y),p=o.geometry.attributes.position,u=o.geometry.attributes.uv,k=1/1.35*Math.SQRT1_2;for(let i=0;i<u.count;i++){const x=p.getX(i)+(a+c)/2,z=-p.getY(i)+(b+d)/2;u.setXY(i,(x+z)*k,(x-z)*k)}o.material.map=t;o.material.roughness=.3;return o};
const amber=new THREE.MeshBasicMaterial({color:'#f0a23c',clippingPlanes:[clip]});
// Curtains are chosen room by room here: white in the living room and room 2, beige in the others.
function window3(x,z,ry,w,y0,y1,m){win(x,z,ry,w,y0,y1,false);const d=group(x,0,z,ry,onWall),L=w/2+(w<.7?.25:.45);for(const q of[.13,.2])rod([-L,2.46,q],[L,2.46,q],.013,black,d);for(const s of[-1,1]){C(.03,.03,.05,black,s*L,2.435,.165,d);const g=new THREE.PlaneGeometry(.55,2.36,30,8),a=g.attributes.position;for(let i=0;i<a.count;i++){const u=a.getX(i)*.62;a.setXYZ(i,s*(w/2+.16)+u,a.getY(i)+1.22,.165+Math.sin(a.getX(i)*58)*.035)}g.computeVertexNormals();add(g,m,0,0,0,d)}}
const muslin=T(P.white,.95,{side:2,transparent:true,opacity:.9}),beigeC=T(P.beige,.95,{side:2});
function frame3(x,y,z,ry,w,h,t,m=black,mount=0){const g=group(x,0,z,ry,onWall);B(w,h,.03,m,0,y,.015,g);if(mount)B(w-.05,h-.05,.01,white,0,y+.025,.03,g);B(w-.05-mount,h-.05-mount,.01,T(t,.5),0,y+(.05+mount)/2,.036,g)}
function ac(x,z,ry){const g=group(x,0,z,ry,onWall);S(.95,.29,.22,porc,0,2.38,.12,g,.05);B(.85,.025,.12,M('#34393c'),0,2.4,.18,g)}
function sconce(x,z,ry){const g=group(x,0,z,ry,onWall);B(.05,.14,.03,gold,0,1.92,.015,g);const c=C(.075,.03,.12,M('#fbf5e4',.5),0,2.06,.08,g);tube([[0,1.95,.02],[0,1.96,.08],[0,2.06,.08]],.01,gold,g)}
function fan(x,z){const f=group(x,0,z,0,inside);C(.012,.012,.3,white,0,2.42,0,f);C(.1,.12,.1,white,0,2.34,0,f);for(let i=0;i<3;i++){const b=group(0,2.38,0,i*2.094+.4,f);B(.62,.01,.14,M('#d8d8d5'),.42,0,0,b)}}
// Dark panelled door with the glass panel above it.
function door3(x,z,alongX,w,hinge,open,m=mahC){for(const s of[-1,1])B(alongX?.07:.18,2.6,alongX?.18:.07,mahC,x+(alongX?s*w/2:0),0,z+(alongX?0:s*w/2));const t=group(x,0,z,alongX?0:XP,onWall);for(const y of[2.08,2.55])B(w,.06,.12,mah,0,y,0,t);B(.04,.42,.06,mah,0,2.13,0,t);B(w,.42,.01,glass,0,2.13,0,t);
  const g=group(x+(alongX?hinge*w/2:0),0,z+(alongX?0:hinge*w/2),(alongX?0:XN)+open),q=w-.09;B(q,2.05,.045,m,-hinge*q/2,0,0,g);for(const[y,h]of[[.18,.62],[.98,.88]])B(q*.66,h,.062,m,-hinge*q/2,y,0,g);for(const f of[-1,1]){B(.04,.2,.012,steel,-hinge*q*.9,.95,f*.034,g);rod([-hinge*q*.9,1.05,f*.06],[-hinge*q*.76,1.05,f*.06],.009,steel,g)}}
function bed3(x,z,ry,w,fold){const g=group(x,0,z,ry),l=2;S(w-.02,.25,l-.02,sheet,0,.34,0,g,.07);for(const s of[-1,1])for(const q of[-1,1])B(.05,q<0?1.08:.66,.05,black,s*w/2,0,q*l/2,g);for(const s of[-1,1])B(.04,.07,l,black,s*w/2,.28,0,g);
  for(const[q,ys]of[[-1,[1.04,.84,.64]],[1,[.62,.3]]])for(const y of ys)B(w,.04,.04,black,0,y,q*l/2,g);for(let i=1;i<9;i++)B(.022,.32,.022,black,-w/2+i*w/9,.3,l/2,g);
  for(const s of w>1.3?[-1,1]:[0]){const p=S(.62,.17,.42,sheet,s*.37,.62,-l/2+.3,g,.08);p.rotation.x=-.35}if(fold){S(w+.05,.02,.55,sheet,0,.59,l*.27,g,.01);for(const s of[-1,1])B(.012,.36,.55,sheet,s*(w/2+.03),.24,l*.27,g)}}
// Open metal rack with dark red shelves. rail: one tall hanging space instead of middle shelves.
function rack(x,z,ry,w,h,rail,things){const g=group(x,0,z,ry);for(const a of[-1,1])for(const b of[-.18,.18])B(.028,h,.028,black,a*w/2,0,b,g);const ys=rail?[.16,.5,h-.03]:Array.from({length:4},(_,i)=>.16+i*(h-.2)/3);for(const y of ys)B(w,.03,.38,mah,0,y,0,g);if(rail)rod([-w/2,h-.14,0],[w/2,h-.14,0],.012,black,g);if(things){S(w*.36,.07,.28,sheet,-w*.2,ys[1]+.03,0,g,.03);S(w*.36,.05,.28,sheet,w*.22,ys[1]+.03,0,g,.025)}if(!rail&&things===2)S(w*.8,.26,.34,M('#e6e6ea',.6),0,ys[3]-(h-.2)/3+.03,0,g,.12)}

// ---------- walls
wall(6.27,0,6.27,-4.8,[[.55,1.85,.8,2.2],[3,4.3,.8,2.2]],'+x');
wall(0,0,6.27,0,[[4.2,5.6,.8,2.2]],'+z');
wall(0,0,0,-3.3,[],'');
wall(3,-4.8,6.27,-4.8,[],'-z');
wall(4.27,-4.8,4.27,-8.2,[[1.1,2.1,.8,2.2]],'+x');
wall(-5.2,-8.2,4.27,-8.2,[[1,1.86,0,2.6],[2.95,4.55,1.05,2.15],[6.5,8.2,.95,2.2]],'-z');
wall(0,-4.8,0,-8.2);
wall(-9.45,-4.8,-3,-4.8,[[1.55,2.55,0,2.45]]);wall(-1.35,-4.8,0,-4.8);
wall(-3.05,-6.95,-3.05,-8.2);
wall(-1.95,0,0,0,[[.55,1.45,0,2.1]],'+z');
wall(-1.95,1.25,-1.95,-3.4,[[.3,.85,.85,2.15]],'');
wall(-9.45,-3.4,-1.95,-3.4,[[.25,1.1,0,2.6],[4.15,5,0,2.6]]);
wall(-5.65,1.25,-1.95,1.25,[[.8,2.5,.8,2.2]],'+z');
wall(-5.65,1.25,-5.65,-3.4,[],'');
wall(-9.45,0,-5.65,0,[[.45,1.25,.8,2.2],[1.75,2.75,.8,2.2]],'+z');
wall(-9.45,0,-9.45,-8.2,[[3.65,4.5,0,2.6]]);
wall(-5.2,-4.8,-5.2,-8.2);
wall(-9.45,-6.5,-5.2,-6.5,[[.85,1.6,0,2.5],[2.55,3.3,0,2.5]]);wall(-7.35,-6.5,-7.35,-8.2);wall(-9.45,-8.2,-5.2,-8.2,[],'-z');
wall(-14.2,0,-9.45,0,[[1.5,3,.8,2.2]],'+z');
wall(-14.2,0,-14.2,-7.7,[[.55,1.5,.8,2.2],[3.55,4.5,.8,2.2]],'-x');
wall(-14.2,-4.8,-9.45,-4.8,[[2.45,3.75,0,2.35]]);wall(-12.3,-4.8,-12.3,-7.7,[[.3,1.05,0,2.1]]);wall(-14.2,-7.7,-9.45,-7.7,[],'-z');
{for(const[x,z,ry,w]of[[-1.95+e,.62,XP,1.25],[-5.65-e,.62,XN,1.25]]){const o=add(new THREE.PlaneGeometry(w,H),render,x,H/2,z,undefined,false);o.rotation.y=ry}}
window3(6.27,-1.2,XN,1.3,.8,2.2,muslin);window3(6.27,-3.65,XN,1.3,.8,2.2,muslin);window3(4.9,0,ZN,1.4,.8,2.2,muslin);window3(4.27,-6.4,XN,1,.8,2.2,muslin);window3(2.15,-8.2,ZP,1.7,.95,2.2,muslin);
window3(-4,1.25,ZN,1.7,.8,2.2,beigeC);window3(-1.95,.67,XN,.55,.85,2.15,beigeC);window3(-8.6,0,ZN,.8,.8,2.2,muslin);window3(-7.2,0,ZN,1,.8,2.2,muslin);
window3(-11.95,0,ZN,1.5,.8,2.2,beigeC);window3(-14.2,-1.02,XP,.95,.8,2.2,beigeC);window3(-14.2,-4.02,XP,.95,.8,2.2,beigeC);
win(-1.45,-8.2,ZP,1.6,1.05,2.15,false);
f1(0,-8.2,6.27,0);f1(-5.2,-8.2,0,-4.8);f1(-9.45,-4.8,0,-3.4);f1(-1.95,-3.4,0,0);for(const q of[[-5.65,-3.4,-1.95,1.25],[-9.45,-3.4,-5.65,0],[-9.45,-8.2,-5.2,-4.8],[-14.2,-7.7,-9.45,0]])f1(...q,.002,P.tile2);
for(const q of[[0,-4.8,6.27,0],[0,-8.2,4.27,-4.8],[-5.2,-8.2,0,-4.8],[-9.45,-4.8,0,-3.4],[-1.95,-3.4,0,0],[-5.65,-3.4,-1.95,1.25],[-9.45,-3.4,-5.65,0],[-9.45,-8.2,-5.2,-4.8],[-14.2,-7.7,-9.45,0]])ceil(...q);

// ---------- living room
{const m=T(P.rug.clone(),.98);m.map.rotation=XP;m.map.repeat.set(1.25,2);m.map.needsUpdate=true;B(2.5,.014,3.3,m,3.75,.004,-2.4)}
{const g=group(5.62,0,-2.42,XN);S(2.4,.3,.95,linen,0,.08,0,g,.03);for(const s of[-1,1]){S(.24,.58,1.0,linen,s*1.12,.07,.01,g,.035);for(const q of[-.4,.42])B(.07,.07,.07,M('#6e3a22',.5),s*1.08,0,q,g)}
for(const x of[-1,0,1]){S(.655,.18,.78,linen,x*.665,.37,.09,g,.055);const c=pillow(.66,.44,.2,linen,x*.66,.52,-.16,g);c.rotation.x=-.3}S(2.36,.66,.2,linen,0,.08,-.4,g,.05);
const w=M('#f1ece4',.98);S(.5,.02,.86,w,1.0,.655,.05,g,.008);const t=S(.5,.02,.62,w,.72,.56,.12,g,.008);t.rotation.z=-.3;S(.46,.34,.02,w,.6,.2,.5,g,.008);for(let i=0;i<22;i++)B(.008,.08,.008,w,.38+i*.021,.125,.5,g,false)}
{const g=group(3.75,0,-2.4);S(.75,.05,1.3,pineT,0,.46,0,g,.008);for(const x of[-.34,.34])for(const z of[-.61,.61])B(.045,.46,.045,black,x,0,z,g);for(const x of[-.34,.34])B(.035,.035,1.2,black,x,.42,0,g);for(const z of[-.61,.61])B(.66,.035,.035,black,0,.42,z,g);B(.035,.035,1.2,black,0,.1,0,g);for(const z of[-.61,.61])B(.66,.035,.035,black,0,.1,z,g);
C(.06,.055,.14,white,.08,.51,-.28,g);sprig(.08,.64,-.28,1.3,g);const v=add(new THREE.TorusGeometry(.055,.022,12,28),M('#ebe6dc',.9),-.08,.6,-.2,g);C(.045,.045,.09,M('#d8d4cc',.3),-.02,.51,-.36,g);C(.047,.047,.02,black,-.02,.6,-.36,g);B(.15,.03,.15,white,.02,.51,-.05,g);B(.045,.02,.17,black,.12,.51,.38,g)}
for(const[x,z]of[[5.85,-.75],[5.85,-4.1]]){B(.46,.04,.46,pineT,x,.5,z);for(const a of[-.21,.21])for(const b of[-.21,.21])B(.03,.5,.03,black,x+a,0,z+b)}
armchair(4.3,-.6,Math.PI-.35,1,velvet);armchair(4.0,-4.25,.25,1,velvet);armchair(1.95,-1.5,XP-.2,1,velvet);
{const g=group(5.62,0,-.38);C(.21,.15,.4,pot,0,0,0,g);C(.19,.19,.02,M('#3a2d22'),0,.37,0,g);const L=[M('#7fa653',.55,{side:2}),M('#4c7a35',.55,{side:2}),M('#a9bf77',.55,{side:2})],s=new THREE.Shape();s.moveTo(0,0);s.quadraticCurveTo(.1,.1,.055,.24);s.lineTo(0,.34);s.lineTo(-.055,.24);s.quadraticCurveTo(-.1,.1,0,0);for(let i=0;i<34;i++){const a=i*2.4,h=.5+(i%6)*.09,r=.06+(i%6)*.012,q=group(Math.cos(a)*r,h,Math.sin(a)*r,-a+XP,g);const o=add(new THREE.ShapeGeometry(s,5),L[i%3],0,0,0,q);o.rotation.x=.5+(5-i%6)*.2;rod([0,-.12,-r*.7],[0,0,0],.006,L[1],q)}}
{const g=group(.3,0,-1.75,XP);S(1.9,.42,.42,teak,0,.2,0,g,.01);for(const x of[-.63,0,.63]){B(.6,.36,.02,teak,x,.23,.21,g);B(.012,.36,.025,black,x+.315,.23,.212,g);B(.12,.012,.02,black,x,.53,.226,g)}for(const x of[-.85,.85])for(const z of[-.15,.15])C(.022,.014,.2,teak,x,0,z,g);
const t=group(e+.01,0,-1.75,XP,onWall);B(1.25,.72,.05,black,0,1.12,.02,t);B(1.21,.68,.01,new THREE.MeshBasicMaterial({map:screen}),0,1.14,.05,t)}
for(const[y,t]of[[1.68,P.rose1],[1.03,P.rose2]]){const g=group(6.27-e,0,-2.42,XN,onWall);B(.42,.6,.025,[gold,gold,gold,gold,T(t,.35),gold],0,y,.013,g)}{const g=group(6.27-e,2.28,-2.42,XN,onWall);const o=add(new THREE.SphereGeometry(.09,10,8),dark,0,.08,.03,g);o.scale.set(.6,1.5,.4);o.material=M('#3a2116',.6)}
ac(3.85,-4.8+e,0);{const g=group(3.95,0,-4.8+e,0,onWall);const m=group(0,.06,.05,0,g);m.rotation.x=-.03;B(.95,1.7,.035,black,0,.3,0,m);B(.87,1.62,.01,mirror,0,.34,.02,m)}
{const g=group(2.25,0,-3.75,.7);for(const s of[-1,1]){B(.04,.44,.04,mah,s*.2,0,.19,g);B(.04,.82,.04,mah,s*.2,0,-.19,g)}B(.44,.05,.42,mah,0,.4,0,g);B(.36,.006,.34,cane,0,.452,0,g);for(const y of[.6,.74])B(.4,.06,.025,mah,0,y,-.19,g)}fan(3.1,-2.3);sconce(6.27-e,-4.55,XN);

// ---------- dining
{const g=group(1.95,0,-6.65);const top=S(1.75,.05,.95,mah,0,.72,0,g,.02);for(const x of[-.75,.75])for(const z of[-.36,.36])B(.08,.72,.08,mah,x,0,z,g);B(.36,.008,1,M('#cdb98e',.95),0,.77,0,g);C(.1,.1,.32,new THREE.MeshStandardMaterial({color:'#f7f5ef',transparent:true,opacity:.8}),.1,.778,-.05,g);C(.05,.05,.14,M('#c9808a',.3),-.18,.778,.1,g);
for(const[x,z,r]of[[-.45,.8,Math.PI],[.45,.8,Math.PI],[-.45,-.8,0],[.45,-.8,0],[-1.2,0,XP],[1.2,0,XN]]){const c=group(x,0,z,r,g);for(const a of[-.2,.2]){B(.045,.44,.045,mah,a,0,.19,c);B(.045,.92,.045,mah,a,0,-.2,c)}for(let i=0;i<6;i++)B(.44,.02,.055,mah,0,.43,-.17+i*.072,c);B(.44,.07,.03,mah,0,.86,-.2,c);B(.44,.05,.03,mah,0,.55,-.2,c);for(let i=0;i<6;i++)B(.035,.28,.02,mah,-.15+i*.06,.59,-.2,c)}}
[['#c8322c','#3f6f73'],['#d9532f','#22333b'],['#b8322c','#d98a3a'],['#c94a2a','#4e7b58'],['#2f7f7a','#1f3c4a'],['#3b8f86','#c98a3c']].forEach((c,i)=>frame3(e,i<3?1.62:1.0,-5.75-(i%3)*.52,XP,.42,.54,print(...c),black,.06));sconce(e,-6.27,XP);
{const g=group(.45,0,-7.75);for(const a of[0,1.57,3.14,4.71])rod([Math.cos(a)*.13,0,Math.sin(a)*.13],[Math.cos(a)*.11,.42,Math.sin(a)*.11],.009,gold,g);plant(.45,-7.75,{y:.3,h:.75,n:14,m:leaf2,potM:M('#d9b9b4',.7),ph:.28,r:.14})}fan(1.95,-6.4);

// ---------- front door, small hall and corridor
{for(const s of[-1,1])B(.08,2.12,.18,teakC,-.95+s*.47,0,0);const g=group(-1.38,0,-.04,1.75);B(.84,2.05,.05,teakC,.42,0,0,g);for(const[y,h]of[[.12,.5],[.7,.16],[.95,.95]])for(const f of[0])B(.6,h,.068,teakC,.42,y,f,g);for(const f of[-1,1]){B(.05,.24,.012,steel,.77,.93,f*.034,g);rod([.77,1.06,f*.06],[.65,1.06,f*.06],.01,steel,g)}
const s=group(-1.38,0,-.04,1.75,onWall);B(.4,.4,.02,M('#dfeef2'),.42,1.45,-.045,s);for(let i=0;i<4;i++)B(.2-.02*i,.012,.022,M('#8fa9b5'),.38,1.76-i*.05,-.048,s);for(let i=0;i<3;i++)add(new THREE.SphereGeometry(.03,8,6),M('#f2cf3a'),.52-i*.05,1.52+i*.07,-.06,s)
const sc=group(-.5,0,.08,-1.15);for(const x of[0,.44,.88])B(.06,2.05,.035,T(tOak,.6,cl),x,0,0,sc);for(const y of[0,.95,1.99])B(.88,.06,.035,T(tOak,.6,cl),.44,y,0,sc)}
{const g=group(-e,0,-1.9,XN,onWall);B(.55,1.75,.04,gold,0,.35,.02,g);B(.42,1.6,.01,mirror,0,.42,.045,g)}
door3(-9.45,-4.08,false,.85,1,-1.5);door3(-8.77,-3.4,true,.85,-1,1.45);door3(-4.87,-3.4,true,.85,-1,1.4);

// ---------- kitchen and laundry corner
{const base=(x,z,ry,w)=>{const g=group(x,0,z,ry);B(w,.1,.5,black,0,0,-.03,g);B(w,.76,.55,mah,0,.1,0,g);const n=Math.round(w/.48);for(let i=0;i<n;i++){B(w/n-.02,.74,.02,[mah,mah,mah,mah,slat,mah],-w/2+(i+.5)*w/n,.11,.283,g);C(.012,.012,.02,gold,-w/2+(i+.85)*w/n,.6,.3,g).rotation.x=XP}B(w+.02,.05,.62,T(rep(tMah,1,1),.25),0,.86,.01,g);return g};
base(-1.65,-7.86,0,2.6);const c=base(-.38,-6.25,XN,2.65);
S(.5,.27,.36,porc,.35-1.35,.91,-.02,c,.015);B(.33,.2,.01,M('#15171a',.15),-1.06,.945,.166,c);
const k=group(-1.55,.91,-7.86);S(1.0,.015,.46,steel,0,0,0,k,.007);B(.36,.008,.32,M('#878c90',.3,{metalness:.7}),-.22,.013,0,k);for(let i=0;i<6;i++)B(.36,.006,.008,M('#878c90',.3,{metalness:.7}),.26,.013,-.13+i*.05,k);tube([[-.02,0,-.18],[-.02,.26,-.18],[-.02,.3,-.09],[-.02,.23,-.03]],.012,steel,k);
const glassD=new THREE.MeshStandardMaterial({color:'#6d7b74',transparent:true,opacity:.55,roughness:.08});
const cab=(x,z,ry,w,n)=>{const g=group(x,0,z,ry,onWall);B(w,.7,.02,mah,0,1.5,-.15,g);for(const y of[1.5,2.16])B(w,.04,.32,mah,0,y,0,g);for(const s of[-1,1])B(.03,.7,.32,mah,s*w/2,1.5,0,g);for(let i=0;i<n;i++){const q=-w/2+(i+.5)*w/n;for(const s of[-1,1])B(.05,.68,.025,mah,q+s*(w/n/2-.03),1.51,.165,g);for(const y of[1.51,2.12])B(w/n-.02,.06,.025,mah,q,y,.165,g);B(w/n-.1,.56,.008,glassD,q,1.57,.165,g)}};
{const g=group(-.24,0,-6.2,XN,onWall);B(1.7,.72,.33,[mah,mah,mah,mah,T(P.cabinet,.3),mah],0,1.48,0,g)}cab(-2.62,-8.2+e+.17,0,.7,2)}
{const g=group(-4.88,0,-5.95,XP),bk=M('#17181a',.22);S(.6,.86,.58,bk,0,.02,0,g,.015);add(new THREE.PlaneGeometry(.6,.8),T(P.cooker,.2),0,.45,.294,g,false);for(let i=0;i<7;i++){const k=C(.019,.021,.03,black,-.2+i*.065,.8,.31,g);k.rotation.x=XP}rod([-.24,.67,.33],[.24,.67,.33],.012,black,g);for(const x of[-.14,.14])for(const z of[-.14,.14]){C(.05,.06,.018,steel,x,.88,z,g);for(const a of[0,XP])B(.22,.012,.012,black,x,.905,z,g).rotation.y=a}B(.6,.42,.008,new THREE.MeshStandardMaterial({color:'#dff0ee',transparent:true,opacity:.35,roughness:.05}),0,.9,-.28,g)
const w=group(-4.86,0,-6.95,XP);S(.6,.85,.56,M('#4b4d50',.35,{metalness:.5}),0,.01,0,w,.02);add(new THREE.PlaneGeometry(.59,.84),T(P.washer,.3),0,.435,.284,w,false);
const p=group(-5.2+e,0,-6.5,XP,onWall);B(.34,.44,.04,M('#c9cdca',.5),0,1.75,.02,p);B(.3,.4,.01,M('#e4e6e3',.5),0,1.77,.045,p);B(.26,.08,.02,white,0,1.12,.01,p);tube([[.05,1.14,.03],[.2,1.02,.06],[.45,.98,.05],[.6,.6,.05]],.008,M('#c2362c'),p)}
door3(-3.77,-8.2,true,.86,1,0);
{const g=group(-3.75,0,-5.22,Math.PI);S(.62,1.78,.64,M('#4a4e51',.3,{metalness:.6}),0,.02,0,g,.02);B(.6,.012,.02,black,0,.68,.32,g);S(.15,.24,.03,black,.02,1.05,.32,g,.02);S(.4,.03,.25,black,.05,1.8,0,g,.01)}
frame3(-4.55,.95,-4.8-e,Math.PI,.52,1.1,botan,M('#cbbd96',.5),.02);

// ---------- room 1: ironing board, marble picture, two windows
metalBed(-3.05,-2.25,0,1.5,'ring',sheet,sheet,{fold:1,towel:1});stand(-2.2,-3.1,0,oak);{const g=group(-1.95-e,0,-1.35,XN,onWall),d=M('#2c1510',.5);B(.62,1.0,.035,[d,d,d,d,T(P.stone,.3),d],0,1.05,.018,g)}sconce(-1.95-e,-1.35,XN);rack(-5.33,.62,XP,.6,1.75,false,1);
{const g=group(-3.75,0,.55,.12);const b=S(1.35,.035,.36,oak,0,.82,0,g,.017);S(.3,.03,.3,oak,-.75,.82,0,g,.1);for(let i=0;i<4;i++)B(.3,.02,.03,white,.82,.825,-.11+i*.072,g);for(const z of[-.13,.13]){rod([-.42,.82,z],[.38,0,z],.018,oak,g);rod([.42,.82,z],[-.38,0,z],.018,oak,g)}for(const x of[-.38,.38])rod([x,.03,-.17],[x,.03,.17],.016,oak,g)}
// ---------- room 2: air conditioning, rail in front of the window
metalBed(-6.75,-2.0,XN,1.75,'ring',sheet,sheet,{fold:1,towel:1});{const pk=M('#c2679a',.9,cl);for(const[x,z,ry,w]of[[-5.65-e-.004,-1.75,XN,3.16],[-6.35,-3.4+e+.004,0,1.26]]){const o=add(new THREE.PlaneGeometry(w,H-.1),pk,x,H/2+.05,z,undefined,false);o.rotation.y=ry}
const g=group(-5.65-e-.006,0,-2.0,XN,onWall);B(.98,.74,.03,[black,black,black,black,T(P.marble,.35),black],0,1.42,.016,g)}ac(-9.45+e,-1.9,XP);rack(-7.95,-.42,Math.PI,.8,1.75,true,1);sconce(-5.95,-e,Math.PI);fan(-7.6,-1.8);

// ---------- shared bathroom: basin outside, toilet and shower each behind their own door
const T3=(...a)=>tiled(...a,2.45,bathT);
T3(-9.45+e,-4.8,-9.45+e,-6.5,XP);T3(-5.2-e,-4.8,-5.2-e,-6.5,XN);T3(-6.1,-6.5+e,-5.2,-6.5+e,0);T3(-9.45,-8.2+e,-5.2,-8.2+e,0);T3(-9.45+e,-6.5,-9.45+e,-8.2,XP);T3(-7.35-e,-6.5,-7.35-e,-8.2,XN);T3(-7.35+e,-6.5,-7.35+e,-8.2,XP);T3(-5.2-e,-6.5,-5.2-e,-8.2,XN);
{sink(group(-5.2-e-.2,0,-5.75,XN));const m=group(-5.2-e-.01,1.6,-5.75,XN,onWall);const a=add(new THREE.CircleGeometry(.24,40),mirror,0,0,.02,m),b=add(new THREE.TorusGeometry(.26,.035,10,44),M('#4a160f',.35),0,0,.02,m);a.scale.y=b.scale.y=1.25;for(let i=0;i<16;i++){const q=i*Math.PI/8;add(new THREE.SphereGeometry(.009,6,6),M('#e9d9c6'),Math.cos(q)*.26,Math.sin(q)*.325,.055,m)}}
const amberPane=(x,z,ry,w=.6)=>{const g=group(x,0,z,ry);B(w,.56,.02,glow,0,1.72,.01,g,false);B(w/2-.05,.48,.01,amber,-w/4,1.76,.025,g,false);for(const s of[-w/2,0,w/2])B(.05,.6,.05,darkF,s,1.7,.02,g,false);for(const y of[1.69,2.26])B(w+.05,.05,.05,darkF,0,y,.02,g,false)};
amberPane(-8.4,-8.2+e,0);amberPane(-6.3,-8.2+e,0);door3(-8.22,-6.5,true,.75,-1,1.5);door3(-6.52,-6.5,true,.75,1,-1.5);
loo(-8.4,-7.82,0);hose(-9.45+e,-7.6,XP);C(.09,.07,.14,M('#1fa08d',.4),-9.1,0,-7.1);shower(-5.75,-8.2+e,0);

// ---------- main bedroom, dressing room, bathroom
metalBed(-13.05,-2.52,XP,1.85,'ring',sheet,sheet,{fold:1,towel:1});{// green painted arches behind the bed
const gr=M('#7fa232',.9,cl),s=new THREE.Shape();s.moveTo(-1.62,0);s.lineTo(-1.62,1.15);s.bezierCurveTo(-1.2,1.3,-1.1,2.3,-.5,2.38);s.bezierCurveTo(.2,2.45,.55,2.3,.75,1.7);s.bezierCurveTo(.9,1.25,1.2,1.15,1.62,1.7);s.lineTo(1.62,0);const o=add(new THREE.ShapeGeometry(s,20),gr,-14.2+e+.004,.1,-2.52,undefined,false);o.rotation.y=XP}for(const z of[-1.4,-3.65]){B(.4,.035,.4,pineT,-13.9,.55,z);for(const a of[-.17,.17])for(const b of[-.17,.17])B(.025,.55,.025,black,-13.9+a,0,z+b)}
for(const[y,t]of[[1.78,P.leaf1],[1.2,P.leaf2]]){const g=group(-14.2+e+.006,0,-2.52,XP,onWall);B(.64,.51,.03,[black,black,black,black,T(t,.35),black],0,y,.016,g)}ac(-14.2+e,-2.62,XP);fan(-11.9,-2.4);sconce(-14.05,-e,Math.PI);
{const g=group(-9.45-e,1.35,-1.6,XN,onWall);const o=add(new THREE.CircleGeometry(.38,48),mirror,0,0,.02,g),b=add(new THREE.TorusGeometry(.38,.008,8,48),black,0,0,.02,g);o.scale.y=b.scale.y=1.45}
rack(-12.0,-6.35,XP,.75,1.95,true,1);rack(-12.0,-7.2,XP,.75,1.8,false,2);amberPane(-10.6,-7.7+e,0,.75);
{const g=group(-10.9,0,-6.2,0,inside);C(.006,.006,.4,white,0,2.34,0,g);C(.05,.15,.12,M('#f7f3e8',.6),0,2.24,0,g)}
door3(-12.3,-5.48,false,.75,-1,-1.7);
T3(-14.2+e,-4.8,-14.2+e,-7.7,XP);T3(-14.2,-7.7+e,-12.3,-7.7+e,0);T3(-14.2,-4.8-e,-12.3,-4.8-e,Math.PI);T3(-12.3-e,-5.9,-12.3-e,-7.7,XN);
sink(group(-12.75,0,-7.4,0));loo(-13.6,-7.32,0);shower(-14.2+e,-5.6,XP);{const g=group(-13.15,0,-7.7+e,0,onWall);S(.36,.55,.2,porc,0,1.85,.12,g,.05);for(const x of[-.08,.08])tube([[x,1.86,.12],[x,1.7,.1],[x*1.4,1.6,.04]],.01,steel,g);C(.03,.03,.02,M('#8c2f2a'),0,1.95,.22,g).rotation.x=XP}amberPane(-14.2+e+.01,-6.8,XP,.6);

// ---------- screened porch at the front door
{const o=floor(-1.95,.07,0,2.65,P.redtile,.62,.125);B(1.95,.12,2.6,M('#7d4a40',.8),-.97,0,1.37);const net=new THREE.MeshStandardMaterial({color:'#5d6262',transparent:true,opacity:.28,side:2,roughness:1,depthWrite:false}),f=(x,z,ry,w,n)=>{const g=group(x,.12,z,ry);for(let i=0;i<=n;i++)B(.06,2.3,.06,pineT,-w/2+i*w/n,0,0,g);for(const y of[0,1.05,2.27])B(w,.06,.05,pineT,0,y,0,g);add(new THREE.PlaneGeometry(w,2.3),net,0,1.15,0,g,false)};f(-1.95,1.95,XP,1.4,2);f(0,1.36,XP,2.5,3);f(-.55,2.65,0,1.1,1);C(.14,.12,.3,white,-1.7,.125,2.35);plant(-1.7,2.35,{y:.4,h:.5,n:12,m:leaf2,ph:0});B(2.2,.08,2.8,render,-.97,2.5,1.36,roofG)}
// ---------- outside: driveway, hedge in its concrete bed, lawn, bougainvillea, palms, boundary wall
{const y=floor(-17,-11,18.5,10,P.drive,3.4,-.03);y.material.roughness=.95;y.userData.step=.9;const l=floor(7.6,-10.5,18,3,P.lawn,3,.24);l.userData.step=.5;l.material.roughness=1;
B(10.4,.55,.2,conc,12.8,-.05,3.1);B(.2,.55,13.5,conc,7.6,-.05,-3.7);
B(35.5,1.75,.18,wallG,.75,-.05,9.6);B(.18,1.75,20.5,wallG,18.3,-.05,-.6);for(let i=0;i<12;i++)B(.3,1.9,.3,wallG,-16+i*3.1,-.05,9.6);for(let i=0;i<7;i++)B(.3,1.9,.3,wallG,18.3,-.05,-10+i*3.2);
}
// A bush, tree top or hedge made of many small leaves.
function foliage(x,y,z,rx,ry,rz,n,ms,s=.14){const shape=new THREE.Shape();shape.moveTo(0,-1);shape.quadraticCurveTo(.7,0,0,1);shape.quadraticCurveTo(-.7,0,0,-1);const g0=new THREE.ShapeGeometry(shape,2),bins=ms.map(()=>[]),m=new THREE.Matrix4(),q=new THREE.Quaternion();
  n=Math.round(n*.42);for(let i=0;i<n;i++){const u=rnd()*2-1,a=rnd()*6.283,r=.9+.16*rnd(),c=Math.sqrt(1-u*u),k=s*(.6+rnd()*.7);q.setFromEuler(new THREE.Euler(rnd()*6,rnd()*6,rnd()*6));m.compose(new THREE.Vector3(x+c*Math.cos(a)*rx*r,y+u*ry*r,z+c*Math.sin(a)*rz*r),q,new THREE.Vector3(k,k,k));bins[i%ms.length].push(g0.clone().applyMatrix4(m))}
  bins.forEach((b,i)=>b.length&&add(join(b),ms[i],0,0,0));const core=add(new THREE.SphereGeometry(1,14,10),T(rep(ms.at(-1)===pinkM?P.flowers:ry<.5?P.hedge:rx>2?P.tree:P.conifer,rx>1?3:2,rx>1?2:1),1),x,y,z);core.scale.set(rx*.94,ry*.94,rz*.94)}
for(let i=0;i<13;i++)foliage(8.1+i*.8,.72,3.0,.8,.38,.42,170,[hedge,hedge2,green2],.09);for(let i=0;i<8;i++)foliage(7.75,.72,2.2-i*.8,.4,.38,.8,150,[hedge,hedge2],.09);
for(const[x,z,r]of[[17,-6.5,1.5],[16.9,-3.6,1.3],[17,-9.2,1.4],[14.2,-9.8,1.3],[11.6,-9.8,1.3]])foliage(x,1.25,z,r,1.25,r,520,[pinkM,green1,pinkM],.15);
for(const[x,z,h]of[[10.2,-8.2,2.1],[9.6,1.2,1.5],[15.6,.9,1.5]])foliage(x,h*.95+.2,z,h*.5,h,h*.5,700,[green1,green2],.15);
for(const[x,z]of[[17.6,3.6],[17.3,-12.5+1.3],[8.4,-11]]){C(.16,.24,2.4,trunk,x,0,z);foliage(x,3.7,z,2.1,1.6,2.1,900,[green1,green2],.22)}
for(const[x,z]of[[12.6,-4.4],[14.8,-1.4],[11.2,-1.6]]){C(.13,.17,.35,trunk,x,.2,z);plant(x,z,{y:.5,h:1,n:20,m:green1,ph:0})}
for(const[x,z,h]of[[14.5,8.9,3.9],[13.6,9,4.6],[12.8,8.8,3.6],[5,9,4.2],[4.2,8.9,3.5],[-3.4,9,4.1],[-9,8.9,3.8],[-9.8,9,4.5]]){const c=C(.07,.1,h,trunk,x,0,z);for(let i=1;i<9;i++)C(.085,.085,.02,M('#7d715f'),x,h*i/9.5,z);plant(x,z,{y:h-.2,h:1.9,n:11,m:i2(x),ph:0})}
function i2(x){return Math.round(x)%2?green2:leaf}
for(const x of[-6.5,-1.9,1.6])foliage(x,.35,9.0,.4,.4,.35,120,[green1,green2],.11);
{const m=M('#8d8377',.8,{side:2});hip(-5.2,-8.2,6.27,0,H+.03,2,.7,m);hip(-14.2,-8.2,-5.2,0,H+.02,1.9,.7,m);hip(-5.65,-3.4,-1.95,1.25,H+.02,1.2,.6,m)}
const rooms=[
['Front and driveway',[2.6,1.65,7.6],[-1.3,1.35,0],'The front door, off a long driveway lined with palms.',null],
['Screened porch',[-1.35,1.75,2.3],[-.75,1.0,.1],'Red tiles and mesh screens, beside the front door.',[-1,1.9]],
['Garden',[6.9,1.85,6.6],[13,.9,-3],'Lawn, clipped hedge and pink bougainvillea.',[13,-3]],
['Living room',[.55,1.6,-.45],[5.1,.95,-4.3],'Sofa, green armchairs, TV and air conditioning.',[3.6,-2.2]],
['Dining',[2.4,1.6,-3.6],[1.5,1.05,-8],'A table for six beside the picture wall.',[2,-6.6]],
['Kitchen',[-2.75,1.62,-5.0],[-.75,1.05,-8],'Louvred cupboards, sink, microwave and long worktop.',[-1.3,-6.7]],
['Laundry corner',[-3.25,1.6,-7.75],[-4.9,.85,-5.4],'Gas cooker with oven, washing machine and fridge.',[-4.2,-6.8]],
['Room 1',[-5.1,1.62,-3.05],[-2.75,.85,.3],'A double bed with a black iron frame, and a clothes rack.',[-3.6,-1]],
['Room 2',[-9.05,1.62,-3.05],[-6.7,.85,-.5],'A double bed against a pink wall, and air conditioning.',[-7.4,-1.6]],
['Shared bathroom',[-7.75,1.6,-4.95],[-6.5,1.05,-7.6],'Basin, with the toilet and shower behind separate doors.',[-7.3,-6]],
['Main bedroom',[-9.85,1.62,-3.95],[-14,.95,-1.75],'The biggest bed, with windows on two sides.',[-12,-2.4]],
['Dressing room',[-9.85,1.62,-5.2],[-12,.95,-7],'Open racks between the main bedroom and its bathroom.',[-10.8,-6.3]],
['Main bathroom',[-13.75,1.64,-5.1],[-12.95,.85,-7.7],'Basin, toilet, shower and water heater.',[-13.4,-6.3]]];
const pick0=p=>{const{x,z}=p;if(x>6.4||z>1.4)return x>6?1:0;if(x>0)return z<-4.8?3:2;if(z>0&&x>-1.9)return 0;if(x>-3&&z<-4.8)return 4;if(x>-5.2&&z<-4.8)return 5;if(x>-9.45&&z<-4.8)return 8;if(x>-9.45&&z<-3.4)return x>-4?4:9;if(x>-1.95)return 0;if(x>-5.65)return 6;if(x>-9.45)return 7;if(z>-4.8)return 9;return x>-12.3?10:11};
const pick=p=>{if(p.x>-1.95&&p.x<0&&p.z>0&&p.z<2.7)return 1;const k=pick0(p);return k?k+1:0};
const ok=await finish(parts,new Map([[teak,real(P.mah,.35,[1.3,.42],{color:'#d9a184'})],[mirror,M('#e8ecec',.03,{metalness:1})]]),'tegeta',raw,{indoor:[[0,-4.8,6.27,0],[0,-8.2,4.27,-4.8],[-5.2,-8.2,0,-4.8],[-9.45,-4.8,0,-3.4],[-1.95,-3.4,0,0],[-5.65,-3.4,-1.95,1.25],[-9.45,-3.4,-5.65,0],[-9.45,-8.2,-5.2,-4.8],[-14.2,-7.7,-9.45,0]],lamps:[[-7.3,2.7,-5.6,.5],[-6,2.7,-4.1,.3],[-2.6,2.7,-4.1,.3],[-3.9,2.7,-6.4,.6],[-1.2,2.7,-6.6,.35],[-13.2,2.7,-6.3,.4],[-10.9,2.4,-6.2,.35]],day:7});if(raw)return ok;
return{...parts,rooms,centre:[-.6,-2.5],box:[-14.6,-8.6,12.5,4],start:[6,15,11],name:'Tegeta garden house',pick,real:ok};
}

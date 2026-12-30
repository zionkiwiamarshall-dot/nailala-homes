// Building pieces shared by the 3D houses: textures drawn in code, materials, walls, windows, furniture.
import * as THREE from 'three';
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js';
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';
import colours from './colours.js';
import {picture,get,arrived} from './load.js';
const HERE=new URL('.',globalThis.document?.baseURI??'http://x/').href;
// Cuts the walls off at this height in the whole-house view.
const clip=new THREE.Plane(new THREE.Vector3(0,-1,0),1.35);

// ---------- textures, all drawn here
let seed=7;const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647;
function paint(w,h,fn){const c=document.createElement('canvas');c.width=w;c.height=h;fn(c.getContext('2d'),w,h);const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.wrapS=t.wrapT=THREE.RepeatWrapping;t.anisotropy=8;return t}
const slab=(base,grout,veins,n=2,m=1)=>paint(512,512,(g,w,h)=>{const a=w/n,b=h/m;for(let i=0;i<n;i++)for(let j=0;j<m;j++){const l=(rnd()-.5)*8;g.fillStyle=base;g.fillRect(i*a,j*b,a,b);g.fillStyle=l>0?`rgba(255,255,255,${l/60})`:`rgba(0,0,0,${-l/60})`;g.fillRect(i*a,j*b,a,b);g.save();g.beginPath();g.rect(i*a,j*b,a,b);g.clip();for(let k=0;k<26;k++){g.strokeStyle=`rgba(${rnd()>.5?'255,255,255':'40,45,45'},${rnd()*veins})`;g.lineWidth=1+rnd()*9;g.beginPath();let x=i*a+rnd()*a,y=j*b+rnd()*b;g.moveTo(x,y);for(let q=0;q<4;q++)g.lineTo(x+=(rnd()-.3)*70,y+=(rnd()-.6)*70);g.stroke()}g.restore();g.strokeStyle=grout;g.lineWidth=3;g.strokeRect(i*a,j*b,a,b)}});
const tFloor=slab('#a3a5a3','#777977',.13),tWet=slab('#a2979a','#857b7e',.05,2,4),tDark=slab('#77787a','#595a5c',.1),
tYard=paint(512,512,(g,w,h)=>{g.fillStyle='#b9b1a4';g.fillRect(0,0,w,h);for(let i=0;i<500;i++){g.fillStyle=`rgba(${rnd()>.5?'90,84,74':'225,218,205'},${rnd()*.12})`;g.beginPath();g.arc(rnd()*w,rnd()*h,rnd()*26,0,7);g.fill()}}),
tRug=paint(512,512,(g,w,h)=>{const c=['#a08d76','#94806a','#b3a18a','#85695a','#bdae99','#8d7763'];for(let y=0;y<h;y+=5)for(let x=0;x<w;){const l=20+rnd()*90;g.fillStyle=c[rnd()*6|0];g.fillRect(x,y,l,5);x+=l}g.fillStyle='rgba(50,30,20,.16)';for(let x=0;x<w;x+=6)g.fillRect(x,0,1.5,h)}),
wood=(a,b)=>paint(512,256,(g,w,h)=>{g.fillStyle=a;g.fillRect(0,0,w,h);for(let i=0;i<120;i++){g.strokeStyle=b;g.globalAlpha=rnd()*.35;g.lineWidth=.5+rnd()*3;const y=rnd()*h;g.beginPath();g.moveTo(0,y);g.bezierCurveTo(w*.3,y+rnd()*22-11,w*.7,y+rnd()*22-11,w,y+rnd()*10-5);g.stroke()}}),
tTeak=wood('#7c4527','#3b1c0e'),tDoor=wood('#5f2f1f','#2b120b'),tAsh=wood('#8a7c70','#4e453e'),tOak=wood('#c39a6e','#94683f'),
tCurt=paint(256,256,(g,w,h)=>{g.fillStyle='#a9abb0';g.fillRect(0,0,w,h);for(let i=0;i<70;i++){g.fillStyle=rnd()>.5?'rgba(232,233,236,.5)':'rgba(96,98,106,.4)';g.save();g.translate(rnd()*w,rnd()*h);g.rotate(rnd()*6);g.beginPath();g.ellipse(0,0,14,5,0,0,7);g.fill();g.restore()}}),
tCush=paint(128,128,(g,w,h)=>{g.fillStyle='#d5d0c8';g.fillRect(0,0,w,h);g.strokeStyle='#9d988f';g.lineWidth=2;for(let i=0;i<30;i++){g.beginPath();g.arc(rnd()*w,rnd()*h,4+rnd()*9,0,7);g.stroke()}}),
tCane=paint(128,128,(g,w,h)=>{g.fillStyle='#6b4a2c';g.fillRect(0,0,w,h);g.strokeStyle='#dcb988';g.lineWidth=6;for(let i=-128;i<256;i+=16){g.beginPath();g.moveTo(i,0);g.lineTo(i+128,128);g.moveTo(i+128,0);g.lineTo(i,128);g.stroke()}}),
tArt=paint(384,512,(g,w,h)=>{g.fillStyle='#9fc1bd';g.fillRect(0,0,w,h);const c=['#d9e4da','#7ba9a8','#e2b23c','#c8602a','#26333d','#efe3b8','#8c3b22','#4f7f86'];for(let i=0;i<190;i++){const y=rnd()*h;g.fillStyle=c[y>h*.45?rnd()*8|0:rnd()*3|0];g.globalAlpha=.4+rnd()*.5;g.fillRect(rnd()*w,y,6+rnd()*22,30+rnd()*120)}g.globalAlpha=.7;for(let i=0;i<60;i++){g.fillStyle=c[2+(rnd()*6|0)];g.fillRect(rnd()*w,h*.72+rnd()*h*.26,20+rnd()*60,4+rnd()*8)}}),
tLeafArt=paint(192,256,(g,w,h)=>{g.fillStyle='#d9dfea';g.fillRect(0,0,w,h);g.strokeStyle='#5b6a45';g.lineWidth=4;g.beginPath();g.moveTo(80,h);g.quadraticCurveTo(110,140,130,30);g.stroke();for(let i=0;i<11;i++){g.fillStyle=i%2?'#58693f':'#71804f';g.beginPath();g.ellipse(100+i*3+(i%2?22:-22),235-i*19,19,11,i%2?-.6:.6,0,7);g.fill()}}),
tMat=paint(256,160,(g,w,h)=>{g.fillStyle='#9d5b5c';g.fillRect(0,0,w,h);for(let i=0;i<9;i++){g.fillStyle=['#b97f7c','#7e3f45','#caa09a'][i%3];g.beginPath();g.arc(rnd()*w,rnd()*h,22+rnd()*24,0,7);g.fill()}}),
tFence=paint(256,64,(g,w,h)=>{for(let x=0;x<w;x+=16){const q=g.createLinearGradient(x,0,x+16,0);q.addColorStop(0,'#c3ccd2');q.addColorStop(.5,'#f3f6f7');q.addColorStop(1,'#c3ccd2');g.fillStyle=q;g.fillRect(x,0,16,h)}}),
tRoof=paint(256,64,(g,w,h)=>{for(let x=0;x<w;x+=32){g.fillStyle='#5f7d74';g.fillRect(x,0,32,h);g.fillStyle='#87a59b';g.fillRect(x+3,0,5,h);g.fillStyle='#46625a';g.fillRect(x+9,0,3,h)}}),
tLat=null;
const rep=(t,x,y)=>{const c=t.clone();c.repeat.set(x,y);c.needsUpdate=true;return c};
const seen=new Map(),M=(color,rough=.75,o)=>{const k=color+rough+(o?JSON.stringify(Object.keys(o))+(o.metalness??'')+(o.side??'')+!!o.clippingPlanes:'');if(!seen.has(k))seen.set(k,new THREE.MeshStandardMaterial({color,roughness:rough,...o}));return seen.get(k)},T=(map,rough=.75,o={})=>new THREE.MeshStandardMaterial({map,roughness:rough,...o});
const cl={clippingPlanes:[clip],clipShadows:false};
const cream=M('#e9dcc3',.9,cl),grey=M('#a9acae',.92,cl),capM=M('#4b4a45',.9),white=M('#f4f2ee',.55),frame=M('#f7f7f5',.4,cl),black=M('#1d1c1c',.5),iron=M('#20242a',.45,{metalness:.4}),steel=M('#b9bcbf',.3,{metalness:.8}),
porc=M('#fbfbf9',.16),sheet=M('#fafaf8',.9),sofaM=M('#77727b',.95),teak=T(tTeak,.42),doorM=T(tDoor,.5,cl),teakC=T(tTeak,.42,cl),whiteC=M('#f4f2ee',.55,cl),ash=T(tAsh,.65),oak=T(tOak,.6),gold=M('#a8873f',.4,{metalness:.55}),mirror=M('#c3d0d4',.12,{metalness:.25}),
glass=new THREE.MeshStandardMaterial({color:'#dcecf2',transparent:true,opacity:.22,roughness:.05,...cl}),glow=new THREE.MeshBasicMaterial({color:'#f4fafc',clippingPlanes:[clip]}),
curt=T(rep(tCurt,1.5,3),.95,{side:2}),sheer=new THREE.MeshStandardMaterial({color:'#fff',transparent:true,opacity:.42,side:2,roughness:1,depthWrite:false}),leaf=M('#8fa540',.7,{side:2}),leaf2=M('#5d7a4c',.7,{side:2}),pot=M('#eeebe4',.7),pot2=M('#33312e',.8),
cane=T(rep(tCane,2,2),.8),cush=T(tCush,.95),sage=M('#b9bd9f',.95),marble=M('#e9ebea',.18),lime=M('#5fd23c',.45),maroon=M('#6d2a35',.45);

// ---------- helpers. y is the bottom of a piece.
let house,onWall,caps,inside,roof,skirt,look;
// Starts a new house. style: wall, outside and skirting materials, window frame, curtains.
function begin(style){look=style;seed=7;[house,onWall,caps,inside,roof]=Array.from({length:5},()=>new THREE.Group());return{house,onWall,caps,inside,roof}}
const join=g=>mergeGeometries(g);
const add=(g,m,x,y,z,p,cast=true)=>{p??=house;const o=new THREE.Mesh(g,m);o.position.set(x,y,z);o.castShadow=cast;o.receiveShadow=true;p.add(o);return o};
const B=(w,h,d,m,x,y,z,p,c)=>add(new THREE.BoxGeometry(w,h,d),m,x,y+h/2,z,p,c);
const S=(w,h,d,m,x,y,z,p,r=.06)=>add(new RoundedBoxGeometry(w,h,d,r<.03?1:r<.06?2:3,Math.min(r,w/2.01,h/2.01,d/2.01)),m,x,y+h/2,z,p);
const C=(r1,r2,h,m,x,y,z,p,n=28)=>add(new THREE.CylinderGeometry(r1,r2,h,n),m,x,y+h/2,z,p);
const group=(x,y,z,ry=0,p)=>{p??=house;const g=new THREE.Group();g.position.set(x,y,z);g.rotation.y=ry;p.add(g);return g};
const tube=(pts,r,m,p)=>add(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts.map(a=>new THREE.Vector3(...a))),Math.max(10,pts.length*5),r,r<.015?5:8),m,0,0,0,p);
const rod=(a,b,r,m,p)=>{const u=new THREE.Vector3(...a),v=new THREE.Vector3(...b),o=add(new THREE.CylinderGeometry(r,r,u.distanceTo(v),r<.012?6:9),m,0,0,0,p);o.position.copy(u).lerp(v,.5);o.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),v.clone().sub(u).normalize());return o};

const H=2.75,W=.14;
// A straight wall. holes: [start, end, bottom, top] measured along it. ext: faces that look outdoors.
function wall(x1,z1,x2,z2,holes=[],ext=''){
  const alongX=z1===z2,len=alongX?x2-x1:z1-z2;
  const put=(a,b,y0,y1)=>{if(b-a<.01||y1-y0<.01)return;const c=(a+b)/2,mats=['+x','-x','+y','-y','+z','-z'].map(f=>ext.includes(f)?look.out:look.wall);
    const o=add(new THREE.BoxGeometry(alongX?b-a:W,y1-y0,alongX?W:b-a),mats,alongX?x1+c:x1,(y0+y1)/2,alongX?z1:z1-c);o.castShadow=y0<.1||y1<2;
    if(y0<1.35&&y1>1.35)B(alongX?b-a:W,.012,alongX?W:b-a,capM,alongX?x1+c:x1,1.345,alongX?z1:z1-c,caps,false);
    if(y0===0)for(const s of[-1,1])if(!ext.includes((s>0?'+':'-')+(alongX?'z':'x')))B(alongX?b-a:.02,.1,alongX?.02:b-a,look.skirt,alongX?x1+c:x1+s*(W/2+.008),0,alongX?z1+s*(W/2+.008):z1-c,house,false)};
  let at=-W/2;for(const[a,b,y0,y1]of holes){put(at,a,0,H);put(a,b,0,y0);put(a,b,y1,H);at=b}put(at,len+W/2,0,H);
}
// Window: white frame, glass, burglar bars, the grey curtains tied back, sheers behind.
function win(x,z,ry,w,y0,y1,dress=true){
  const h=y1-y0,g=group(x,0,z,ry),d=group(x,0,z,ry,onWall);
  for(const s of[-1,1])B(.06,h,.1,look.frame,s*(w/2-.03),y0,0,g,false);B(w,.06,.1,look.frame,0,y0,0,g,false);B(w,.06,.1,look.frame,0,y1-.06,0,g,false);B(.05,h,.07,look.frame,0,y0,0,g,false);
  B(w,h,.01,glass,0,y0,0,g,false);
  for(let i=1;i<12;i++)B(.012,h,.012,look.frame,-w/2+i*w/12,y0,.06,g,false);for(const f of[.5,.66])B(w,.03,.02,look.frame,0,y0+h*f,.06,g,false);
  if(!dress)return;
  rod([-w/2-.4,2.42,.17],[w/2+.4,2.42,.17],.014,black,d);for(const s of[-1,1])tube([[s*(w/2+.4),2.42,.17],[s*(w/2+.5),2.44,.17],[s*(w/2+.5),2.36,.17],[s*(w/2+.44),2.37,.17]],.01,black,d);
  for(const s of[-1,1]){if(look.curt)drape(s,w/2+.3,.46,1.05,look.curt,.17,d);drape(s,w/2+.02,.5,1.1,sheer,.12,d)}
}
// A curtain pulled to one side by a tie.
function drape(s,x,w,tie,m,z,p){const g=new THREE.PlaneGeometry(1,2.36,36,30),a=g.attributes.position;for(let i=0;i<a.count;i++){const u=a.getX(i)+.5,y=a.getY(i)+1.22,k=y>tie?Math.pow((y-tie)/(2.4-tie),.7):.35*(1-y/tie),ww=w*(.32+.68*k);a.setXYZ(i,s*(x-u*ww),y,z+Math.sin(u*34)*.022+.01)}g.computeVertexNormals();add(g,m,0,0,0,p);if(m===curt)B(w*.36,.04,.09,iron,s*(x-w*.16),tie-.02,z+.01,p)}
const floor=(x1,z1,x2,z2,t,s=1.2,y=.002)=>{const w=x2-x1,d=z2-z1,o=add(new THREE.PlaneGeometry(w,d),T(rep(t,w/s,d/s),.38),(x1+x2)/2,y,(z1+z2)/2,house,false);o.rotation.x=-Math.PI/2;o.userData.floor=true;return o};
const ceil=(x1,z1,x2,z2)=>{const o=new THREE.Mesh(new THREE.PlaneGeometry(x2-x1,z2-z1),M('#f6f1e8',1));o.rotation.x=Math.PI/2;o.position.set((x1+x2)/2,H-.01,(z1+z2)/2);inside.add(o)};
// Tiled wall covering. n: which way it faces.
const tiled=(x1,z1,x2,z2,n,h=2.1,t=tWet)=>{const w=Math.abs(x2-x1)+Math.abs(z2-z1),o=add(new THREE.PlaneGeometry(w,h),T(rep(t,w/1.2,h/1.2),.22,cl),(x1+x2)/2,h/2,(z1+z2)/2,house,false);o.rotation.y=n;return o};
const XP=Math.PI/2,XN=-Math.PI/2,ZP=0,ZN=Math.PI,e=W/2+.006;
function door(x,z,ry,w,m,open,s=1){if(m===white)m=whiteC;const g=group(x,0,z,ry+open);const o=B(w,2.05,.045,m,s*w/2,0,0,g);if(m===doorM)for(const y of[.18,1.0])B(w*.68,y<.5?.62:.86,.06,m,s*w/2,y,0,g);for(const f of[-1,1])C(.012,.012,.12,m===whiteC?steel:gold,s*w*.88,.98,f*.05,g).rotation.z=Math.PI/2;return o}
const jamb=(x,z,alongX,w,m)=>{m=m===teak?teakC:m===white?whiteC:m;for(const s of[-1,1])B(alongX?.07:.18,2.1,alongX?.18:.07,m,x+(alongX?s*w/2:0),0,z+(alongX?0:s*w/2));B(alongX?w+.07:.18,.07,alongX?.18:w+.07,m,x,2.07,z,onWall)};
// Arching palm or leafy plant.
function plant(x,z,o={}){const{h=1.25,n=13,m=leaf,p,y=0,potM=pot,r=.2,ph=.42}=o,g=group(x,y,z,0,p);if(ph){C(r,r*.72,ph,potM,0,0,0,g);C(r*.9,r*.9,.02,M('#3a2d22'),0,ph-.03,0,g)}
  for(let i=0;i<n;i++){const a=i*2.4,l=h*(.6+.4*rnd()),pts=[0,.35,.7,1].map(t=>new THREE.Vector3(Math.cos(a)*l*.62*t*t*1.1,ph+l*(1.15*t-.5*t*t*(.6+.6*rnd())),Math.sin(a)*l*.62*t*t*1.1)),cv=new THREE.CatmullRomCurve3(pts),pos=[],k=16;
    for(let j=3;j<k;j++){const q=cv.getPoint(j/k),tn=cv.getTangent(j/k),sd=new THREE.Vector3().crossVectors(tn,new THREE.Vector3(0,1,0)).normalize(),L=l*.24*Math.sin(Math.PI*(j/k)*.92+.15);for(const s of[-1,1]){const tip=q.clone().addScaledVector(sd,s*L).addScaledVector(tn,L*.75);tip.y-=L*.25;const w=tn.clone().multiplyScalar(.022*h);pos.push(...q.clone().sub(w).toArray(),...tip.toArray(),...q.clone().add(w).toArray())}}
    const ge=new THREE.BufferGeometry();ge.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));ge.computeVertexNormals();add(ge,m,0,0,0,g);add(new THREE.TubeGeometry(cv,10,.006*h,5),m,0,0,0,g)}return g}
const sprig=(x,y,z,s=1,p)=>{const g=group(x,y,z,0,p);for(let i=0;i<9;i++){const a=i*2.4,l=(.16+rnd()*.14)*s;tube([[0,0,0],[Math.cos(a)*l*.3,l*.7,Math.sin(a)*l*.3],[Math.cos(a)*l*.8,l*1.2,Math.sin(a)*l*.8]],.003,leaf2,g);for(let j=1;j<5;j++){const o=add(new THREE.SphereGeometry(.022*s,7,4),leaf2,Math.cos(a)*l*.2*j,l*.35*j*.85,Math.sin(a)*l*.2*j,g);o.scale.set(1,.35,.8)}}};


// ---------- bathroom pieces
function sink(g){C(.085,.1,.68,porc,0,0,-.05,g);const b=add(new THREE.SphereGeometry(.27,32,16,0,7,XP,XP),M('#fbfbf9',.16,{side:2}),0,.86,0,g);b.scale.set(1.05,.62,.82);const r=add(new THREE.TorusGeometry(.262,.022,10,40),porc,0,.86,0,g);r.rotation.x=XP;r.scale.set(1.05,.82,1);B(.4,.05,.12,porc,0,.83,-.17,g);C(.018,.022,.09,steel,0,.88,-.16,g);rod([0,.96,-.16],[0,.94,-.03],.012,steel,g)}
function loo(x,z,ry){const g=group(x,0,z,ry);S(.2,.36,.46,porc,0,0,.06,g,.06);const b=C(.19,.12,.22,porc,0,.2,.14,g);b.scale.z=1.25;const l=S(.37,.05,.46,porc,0,.41,.13,g,.024);S(.38,.36,.18,porc,0,.4,-.2,g,.03);S(.4,.035,.2,porc,0,.76,-.2,g,.015);C(.025,.025,.012,steel,0,.795,-.2,g)}
function hose(x,z,ry){const g=group(x,0,z,ry,onWall);S(.05,.12,.05,porc,0,.85,.02,g,.015);tube([[0,.86,.03],[.03,.6,.05],[-.02,.36,.06],[.09,.3,.05]],.009,steel,g);const v=C(.022,.022,.06,steel,.09,.28,.02,g);v.rotation.x=XP}
function pane(x,z,ry,w){const g=group(x,0,z+(ry?0:.01),ry);B(w,.62,.02,glow,0,1.62,.0,g,false);for(const s of[-w/2,0,w/2])B(.035,.66,.04,frame,s,1.6,.02,g,false);for(const y of[1.59,2.22])B(w+.04,.035,.04,frame,0,y,.02,g,false);for(let i=1;i<6;i++)B(.01,.6,.02,frame,-w/2+i*w/6,1.62,.03,g,false)}
function rail(x,z,ry){const g=group(x,0,z,ry,onWall);for(const d of[.05,.12])rod([-.3,1.5-d*.4,d],[.3,1.5-d*.4,d],.009,steel,g);for(const s of[-.3,.3])rod([s,1.5,0],[s,1.45,.13],.01,steel,g)}
function shower(x,z,ry){const g=group(x,0,z,ry,onWall);rod([0,1.0,.05],[0,2.1,.05],.011,steel,g);const h=C(.075,.06,.025,steel,0,2.08,.16,g);rod([0,2.1,.05],[0,2.1,.17],.01,steel,g);B(.16,.06,.06,steel,0,1.02,.05,g);tube([[.06,1.03,.07],[.14,.75,.09],[.05,.62,.08],[.02,1.3,.08]],.007,steel,g)}

// ---------- furniture used in more than one house
function armchair(x,z,ry,cu,seat=sage,frameM=teak){const g=group(x,0,z,ry);for(const s of[-1,1]){rod([s*.33,0,.36],[s*.31,.6,.22],.024,frameM,g);rod([s*.33,0,-.4],[s*.3,.66,-.26],.024,frameM,g);tube([[s*.31,.6,.3],[s*.33,.62,0],[s*.3,.67,-.26],[s*.16,.72,-.38]],.026,frameM,g);rod([s*.29,.38,.28],[s*.29,.36,-.3],.022,frameM,g)}
tube([[-.3,.67,-.27],[-.15,.73,-.38],[0,.74,-.4],[.15,.73,-.38],[.3,.67,-.27]],.04,frameM,g);B(.6,.05,.05,teak,0,.36,.29,g);B(.6,.05,.05,teak,0,.34,-.3,g);B(.56,.025,.56,cane,0,.375,0,g);if(cu){const c=S(.5,.11,.48,seat,0,.4,.02,g,.05);const b=S(.46,.38,.13,cu===2?T(tMat,.95):seat,0,.46,-.24,g,.06);b.rotation.x=-.25}}

function bed(x,z,ry,w,towel){const g=group(x,0,z,ry),l=2.0;B(w,.06,l,iron,0,.28,0,g);S(w-.02,.27,l-.02,sheet,0,.33,0,g,.07);for(const s of[-1,1])for(const q of[-1,1])C(.022,.022,q<0?1.15:.72,iron,s*(w/2),0,q*l/2,g);
for(const[zz,b,t]of[[-l/2,.62,1.32],[l/2,.42,.8]]){tube([[-w/2,t-.2,zz],[-w*.28,t-.02,zz],[0,t+.04,zz],[w*.28,t-.02,zz],[w/2,t-.2,zz]],.016,iron,g);rod([-w/2,b,zz],[w/2,b,zz],.012,iron,g);if(zz<0)for(const s of[-1,1]){tube([[s*.05,b,zz],[s*w*.16,b+.25,zz],[s*w*.3,b+.42,zz],[s*w*.38,b+.3,zz],[s*w*.3,b+.2,zz],[s*w*.24,b+.28,zz]],.01,iron,g);tube([[s*w*.42,b,zz],[s*w*.34,b+.12,zz],[s*w*.2,b+.1,zz]],.01,iron,g)}}
const n=w>1.3?2:1;for(let i=0;i<n;i++)for(let k=0;k<2;k++){const p=S(.6,.16,.4,sheet,n>1?(i-.5)*.7:0,.6+k*.14,-l/2+.27,g,.08);p.rotation.set(.12,(rnd()-.5)*.2,0)}
if(towel){S(w*.98,.025,.32,sheet,0,.6,l*.27,g,.012)}return g}
function shelf(x,z,ry){const g=group(x,0,z,ry);for(const a of[-.45,-.02,.45])for(const b of[-.19,.19])B(.045,1.85,.045,white,a,0,b,g);for(const[y,a,w]of[[1.82,0,.95],[1.45,-.235,.45],[1.08,-.235,.45],[.75,-.235,.45],[.42,0,.95],[.12,0,.95]]){for(let i=0;i<6;i++)B(w,.018,.045,white,a,y,-.17+i*.068,g)}
rod([0,1.68,0],[.45,1.68,0],.013,white,g);[['#4fae3a'],['#d8412f'],['#e8702a'],['#6f8fd0']].forEach(([c],i)=>{const m=M(c,.5),X=.1+i*.08;tube([[X,1.68,0],[X,1.73,0],[X,1.66,0]],.004,m,g);rod([X,1.64,0],[X,1.54,.17],.006,m,g);rod([X,1.64,0],[X,1.54,-.17],.006,m,g);rod([X,1.54,-.17],[X,1.54,.17],.006,m,g)});
for(const[y,n]of[[1.47,2],[1.1,2],[.77,2]])for(let i=0;i<n;i++)S(.34,.06,.3,sheet,-.235,y+i*.062,0,g,.028);S(.34,.08,.3,M('#b5383a',.95),-.235,.44,0,g,.035);S(.34,.03,.3,sheet,-.235,.52,0,g,.014)}
function stand(x,z,ry,m){const g=group(x,0,z,ry);S(.45,.2,.4,m,0,.32,0,g,.01);B(.41,.005,.01,black,0,.42,.2,g);for(const a of[-.18,.18])for(const b of[-.15,.15])rod([a,.32,b],[a*1.15,0,b*1.15],.013,black,g)}

function hip(x1,z1,x2,z2,y,h,o=.45,rm=T(tRoof,.5,{side:2})){x1-=o;x2+=o;z1-=o;z2+=o;const w=x2-x1,d=z2-z1,r=Math.min(w,d)/2,a=d>w?[(x1+x2)/2,y+h,z1+r]:[x1+r,y+h,(z1+z2)/2],b=d>w?[(x1+x2)/2,y+h,z2-r]:[x2-r,y+h,(z1+z2)/2],A=[x1,y,z1],Q=[x2,y,z1],D=[x2,y,z2],E=[x1,y,z2],
f=d>w?[[A,E,b,a],[D,Q,a,b],[Q,A,a],[E,D,b]]:[[E,D,b,a],[Q,A,a,b],[A,E,a],[D,Q,b]];for(const p of f){const g=new THREE.BufferGeometry(),v=[],u=[],n=p.length,ax=new THREE.Vector3(...p[1]).sub(new THREE.Vector3(...p[0])).normalize();const pv=q=>{const k=new THREE.Vector3(...q);v.push(...q);const rel=k.clone().sub(new THREE.Vector3(...p[0]));const s=rel.dot(ax);u.push(s/1.6,rel.addScaledVector(ax,-s).length()/1.6)};pv(p[0]);pv(p[1]);pv(p[2]);if(n>3){pv(p[0]);pv(p[2]);pv(p[3])}g.setAttribute('position',new THREE.Float32BufferAttribute(v,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(u,2));g.computeVertexNormals();add(g,rm,0,0,0,roof)}
for(const[a,c]of[[[x1,z2],[x2,z2]],[[x2,z1],[x2,z2]],[[x1,z1],[x1,z2]]])B(Math.abs(c[0]-a[0])+.08,.16,Math.abs(c[1]-a[1])+.08,white,(a[0]+c[0])/2,y-.12,(a[1]+c[1])/2,roof)}

// Joins everything that shares a material, so phones draw a few dozen pieces and not thousands.
function bake(root){root.updateMatrixWorld(true);const inv=root.matrixWorld.clone().invert(),bins=new Map(),old=[];
  root.traverse(o=>{if(!o.isMesh||o.userData.floor)return;old.push(o);const mats=Array.isArray(o.material)?o.material:[o.material];
    const base=o.geometry.clone();if(!base.index)base.setIndex([...Array(base.attributes.position.count).keys()]);if(!base.attributes.uv)base.setAttribute('uv',new THREE.BufferAttribute(new Float32Array(base.attributes.position.count*2),2));base.applyMatrix4(inv.clone().multiply(o.matrixWorld));
    const put=(m,g)=>{const k=m.uuid+o.castShadow;if(!bins.has(k))bins.set(k,{m,c:o.castShadow,g:[]});bins.get(k).g.push(g)};
    if(mats.length===1){base.clearGroups();for(const n of Object.keys(base.attributes))if(!['position','normal','uv','color'].includes(n))base.deleteAttribute(n);put(mats[0],base)}
    else for(const gr of o.geometry.groups){const g=base.clone(),ix=base.index.array.slice(gr.start,gr.start+gr.count);g.clearGroups();g.setIndex(new THREE.BufferAttribute(ix,1));for(const n of Object.keys(g.attributes))if(!['position','normal','uv','color'].includes(n))g.deleteAttribute(n);put(mats[gr.materialIndex],g)}});
  old.forEach(o=>o.parent.remove(o));for(const{m,c,g}of bins.values()){const o=new THREE.Mesh(mergeGeometries(g),m);o.castShadow=c&&!m.transparent;o.receiveShadow=true;root.add(o)}}

// ---------- photo surfaces and worked-out daylight (used by the Mikocheni house)
// A photo from photos/. rx, ry: how many times it repeats.
// It starts as one flat colour; the photo replaces it when it arrives, on every copy of it.
const surfaces={onchange(){},waiting:[]},known=new Map();
const photo=async(n,rx=1,ry=1)=>{if(!known.has(n)){const c=document.createElement('canvas');c.width=c.height=4;const g=c.getContext('2d');g.fillStyle=colours[n]??'#999';g.fillRect(0,0,4,4);const t=new THREE.Texture(c);t.colorSpace=THREE.SRGBColorSpace;t.wrapS=t.wrapT=THREE.RepeatWrapping;t.anisotropy=8;const copies=[t],copy=THREE.Texture.prototype.clone;const track=x=>{x.clone=()=>{const y=track(copy.call(x));copies.push(y);y.flipY=x.flipY;return y};return x};track(t);known.set(n,t);
  surfaces.waiting.push(Promise.resolve(surfaces.hold).then(()=>picture(`${HERE}photos/${n}.webp`)).then(i=>{t.source.data=i;for(const x of copies){x.dispose();x.flipY=!!i.plain;x.needsUpdate=true}}).catch(e=>console.warn(e)).then(()=>{left--;later()}));left++}const t=known.get(n);t.repeat.set(rx,ry);t.needsUpdate=true;return t};
let soon,left=0;const later=()=>{clearTimeout(soon);soon=setTimeout(()=>surfaces.onchange(!left),left?150:0)};
// Lays a repeating surface on a piece at its real size (metres per repeat), grain along the longest side.
function realSize(g,m){const s=m.userData.metres;g.computeBoundingBox();const b=g.boundingBox,d=[b.max.x-b.min.x,b.max.y-b.min.y,b.max.z-b.min.z],p=g.attributes.position,n=g.attributes.normal,uv=new Float32Array(p.count*2),long=d.indexOf(Math.max(...d));
  for(let i=0;i<p.count;i++){const N=[Math.abs(n.getX(i)),Math.abs(n.getY(i)),Math.abs(n.getZ(i))],k=N.indexOf(Math.max(...N)),P=[p.getX(i),p.getY(i),p.getZ(i)],[a,c]=k===long?[(k+1)%3,(k+2)%3]:[long,3-k-long];uv[i*2]=P[a]/s[0];uv[i*2+1]=P[c]/s[1]}g.setAttribute('uv',new THREE.BufferAttribute(uv,2))}
// Splits long triangles so light can change across a wall or a seat.
function split(g,L){let idx=g.index?[...g.index.array]:[...Array(g.attributes.position.count).keys()];const A=['position','normal','uv'].map(n=>[...g.attributes[n].array]),P=A[0];
  for(let pass=0;pass<9;pass++){const mids=new Map(),out=[];let any=false;
    const mid=(a,b)=>{if(Math.hypot(P[a*3]-P[b*3],P[a*3+1]-P[b*3+1],P[a*3+2]-P[b*3+2])<=L)return-1;any=true;const k=a<b?a*2097152+b:b*2097152+a;let m=mids.get(k);if(m===undefined){m=P.length/3;mids.set(k,m);A.forEach((v,j)=>{const z=j===2?2:3;for(let i=0;i<z;i++)v.push((v[a*z+i]+v[b*z+i])/2)})}return m};
    for(let i=0;i<idx.length;i+=3){let[a,b,c]=[idx[i],idx[i+1],idx[i+2]],x=mid(a,b),y=mid(b,c),z=mid(c,a);const n=(x>=0)+(y>=0)+(z>=0);
      if(!n)out.push(a,b,c);else if(n===3)out.push(a,x,z,x,b,y,z,y,c,x,y,z);
      else{while(n===1?x<0:z>=0)[a,b,c,x,y,z]=[b,c,a,y,z,x];if(n===1)out.push(a,x,c,x,b,c);else out.push(x,b,y,a,x,y,a,y,c)}}
    idx=out;if(!any)break}
  const o=new THREE.BufferGeometry();['position','normal','uv'].forEach((n,j)=>o.setAttribute(n,new THREE.Float32BufferAttribute(A[j],j===2?2:3)));o.setIndex(idx);return o}
// Uses the light stored in each corner in place of an even glow. Values are saved as square roots, up to LIGHT.
const LIGHT=4,litSeen=new Map();
function lit(m){if(litSeen.has(m))return litSeen.get(m);const c=m.clone();c.clippingPlanes=m.clippingPlanes;c.vertexColors=true;c.onBeforeCompile=s=>{s.vertexShader=s.vertexShader.replace('#include <color_vertex>','vColor=color*color*4.;');s.fragmentShader=s.fragmentShader.replace('#include <color_fragment>','').replace('#include <lights_fragment_maps>','#include <lights_fragment_maps>\nirradiance=vColor*PI;iblIrradiance=vec3(0.);radiance*=clamp(dot(vColor,vec3(.45)),.06,1.);')};c.customProgramCacheKey=()=>'lit';litSeen.set(m,c);return c}
const order=['house','onWall','caps','inside','roof'];
// Long thin pieces, like garden walls and palm trunks, need far fewer corners.
const slim=g=>{g.computeBoundingBox();const b=g.boundingBox,d=[b.max.x-b.min.x,b.max.y-b.min.y,b.max.z-b.min.z].sort((x,y)=>x-y);return d[2]>9||d[2]>2.2&&d[1]<.6};
// Gets every piece ready: swaps materials for photo ones, sizes them, splits them. Same order every time, because light.webp follows it.
function prepare(parts,swap){const all=[];for(const n of order){parts[n].updateMatrixWorld(true);parts[n].traverse(o=>{if(!o.isMesh)return;if(Array.isArray(o.material))o.material=o.material.map(m=>swap.get(m)??m);else{o.material=swap.get(o.material)??o.material;if(!o.geometry.attributes.uv)o.geometry.setAttribute('uv',new THREE.BufferAttribute(new Float32Array(o.geometry.attributes.position.count*2),2));if(o.material.userData.metres)realSize(o.geometry,o.material);if(!o.material.isMeshBasicMaterial)o.geometry=split(o.geometry,o.userData.step??(o.userData.floor?.13:slim(o.geometry)?.8:.24))}if(Array.isArray(o.material)){const g=o.geometry,big=split(g,.15);
    // one material per side of a wall: keep the sides apart
    big.clearGroups();const nn=big.attributes.normal,ix=big.index.array,by=[[],[],[],[],[],[]];for(let i=0;i<ix.length;i+=3){const a=ix[i],x=nn.getX(a),y=nn.getY(a),z=nn.getZ(a);by[x>.5?0:x<-.5?1:y>.5?2:y<-.5?3:z>.5?4:5].push(ix[i],ix[i+1],ix[i+2])}let at=0;big.setIndex(by.flat());by.forEach((b,i)=>{big.addGroup(at,b.length,i);at+=b.length});o.geometry=big}
    all.push(o)})}return all}
// Puts the stored light on the pieces. Returns false when light.webp is for an older shape of the house.
function shine(all,bytes){const n=all.reduce((s,o)=>s+(o.material.isMeshBasicMaterial?0:o.geometry.attributes.position.count),0);if(!bytes||Math.ceil(n/1024)*3072!==bytes.length){console.warn('The stored light does not match: run tools/light.py',bytes?.length,n*3);return false}let at=0;for(const o of all){if(o.material.isMeshBasicMaterial)continue;const k=o.geometry.attributes.position.count*3,c=new Uint8Array(bytes.buffer.slice(at,at+k));at+=k;o.geometry.setAttribute('color',new THREE.BufferAttribute(c,3,true));o.material=Array.isArray(o.material)?o.material.map(lit):lit(o.material)}return true}

// light.webp is numbers kept as a picture: three per corner, read back exactly.
// The first channel is brightness; the other two are tint, kept coarser because the eye minds it less.
async function stored(url){const blob=await get(HERE+url,p=>arrived.tell(.25+.7*p)).finally(()=>surfaces.free?.());const i=await createImageBitmap(blob,{premultiplyAlpha:'none',colorSpaceConversion:'none'}).catch(async()=>{const i=new Image();i.src=URL.createObjectURL(blob);await i.decode();return i}),c=document.createElement('canvas');c.width=i.width;c.height=i.height;const g=c.getContext('2d',{willReadFrequently:true});g.drawImage(i,0,0);const d=g.getImageData(0,0,i.width,i.height).data,o=new Uint8ClampedArray(i.width*i.height*3);for(let a=0,b=0;a<d.length;a+=4){const y=d[a],u=(d[a+1]-128)*2,v=(d[a+2]-128)*2,t=y-v/2,G=v+t,B=t-u/2;o[b++]=B+u;o[b++]=G;o[b++]=B}return o}

export {colours,surfaces,stored,photo,prepare,shine,LIGHT,order,join,clip,seed,rnd,paint,slab,tFloor,tWet,tDark,tYard,tRug,wood,tTeak,tDoor,tAsh,tOak,tCurt,tCush,tCane,tArt,tLeafArt,tMat,tFence,tRoof,tLat,rep,seen,M,T,cl,cream,grey,capM,white,frame,black,iron,steel,porc,sheet,sofaM,teak,doorM,teakC,whiteC,ash,oak,gold,mirror,glass,glow,curt,sheer,leaf,leaf2,pot,pot2,cane,cush,sage,marble,lime,maroon,house,onWall,caps,inside,roof,skirt,look,begin,add,B,S,C,group,tube,rod,H,W,wall,win,drape,floor,ceil,tiled,XP,XN,ZP,ZN,e,door,jamb,plant,sprig,sink,loo,hose,pane,rail,shower,armchair,bed,shelf,stand,hip,bake};

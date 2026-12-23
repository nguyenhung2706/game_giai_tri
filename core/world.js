
"use strict";

// Called by core/loop.js before constructing the individual islands.
let coast,renderer,scene,camera,ambient,sun,fill,sky,waterMat,ocean,mats,geos,boxGeo,icoGeo,icoSmooth,coneGeo,cylGeo,seed,bark,palmDark,palmLight,sand,grass,cloudRoot,cloudMats,clouds,shoreMat,ringMat,start,res,ruins,startDetails,fire,flames,glow,sparks;
function mat(color,opts={}){const key=color+JSON.stringify(opts);if(!mats.has(key))mats.set(key,new T.MeshStandardMaterial({color,roughness:.92,flatShading:true,...opts}));return mats.get(key)}
function geom(key,make){if(!geos.has(key))geos.set(key,make());return geos.get(key)}
function mesh(parent,g,m,x=0,y=0,z=0,sx=1,sy=1,sz=1){const o=new T.Mesh(g,m);o.position.set(x,y,z);o.scale.set(sx,sy,sz);parent.add(o);return o}
function box(p,m,x,y,z,w,h,d){return mesh(p,boxGeo,m,x,y,z,w,h,d)}
function rock(p,x,y,z,s,clr=0x7f9491){const r=mesh(p,icoGeo,mat(clr),x,y,z,s,s*.76,s*.86);r.rotation.set(.2,(x+z)*.41,.13);return r}
function cylinder(p,m,x,y,z,r,h,rz=r){return mesh(p,cylGeo,m,x,y,z,r,h,rz)}
function segment(p,m,a,b,r){const u=new T.Vector3(...a),v=new T.Vector3(...b),d=v.clone().sub(u),o=cylinder(p,m,0,0,0,r,d.length());o.position.copy(u.add(v).multiplyScalar(.5));o.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),d.normalize());return o}
function rnd(){seed=(1664525*seed+1013904223)>>>0;return seed/4294967296}
function between(a,b){return a+(b-a)*rnd()}
function palm(p,x,z,s=1){
 const g=new T.Group();g.position.set(x,.8,z);g.scale.setScalar(s);p.add(g);
 const points=[[0,0,0],[.14,1.1,.04],[.33,2.3,.08],[.60,3.45,.14]];
 for(let i=0;i<3;i++)segment(g, i===1?mat(0xb57945):bark,points[i],points[i+1],.22-i*.037);
 for(let i=0;i<8;i++){let a=i*TAU/8+.2,dx=Math.cos(a),dz=Math.sin(a),side=new T.Vector3(-dz,0,dx);let base=new T.Vector3(.60,3.42,.14),mid=base.clone().add(new T.Vector3(dx*1.0,.55,dz*1.0)),end=base.clone().add(new T.Vector3(dx*2.22,-.47,dz*2.22));const v=[base,mid.clone().addScaledVector(side,.42),end,mid.clone().addScaledVector(side,-.42),mid.clone().add(new T.Vector3(0,.18,0))];const arr=[];[0,1,4,1,2,4,2,3,4,3,0,4].forEach(j=>arr.push(v[j].x,v[j].y,v[j].z));const geo=new T.BufferGeometry();geo.setAttribute("position",new T.Float32BufferAttribute(arr,3));geo.computeVertexNormals();mesh(g,geo,i%2?palmLight:palmDark); }
 mesh(g,icoGeo,mat(0x8d6435),.57,3.3,.18,.28,.25,.28);
}
function tuft(p,x,z,s=1){for(let n=0;n<3;n++){const o=mesh(p,coneGeo,mat(n%2?0x70ae63:0x4d9763),x+(n-1)*.16*s,.91+.2*s,z,.12*s,.56*s,.12*s);o.rotation.z=(n-1)*.35}}
function log(p,x,y,z,len=2.1,angle=0,clr=0xb7814f){const g=new T.Group();p.add(g);g.position.set(x,y,z);g.rotation.y=angle;const body=cylinder(g,mat(clr),0,0,0,.24,len);body.rotation.z=Math.PI/2;for(const sign of [-1,1]){const cap=cylinder(g,mat(0xe4ba77),sign*len*.5,0,0,.202,.026);cap.rotation.z=Math.PI/2;const heart=cylinder(g,mat(0xbc8653),sign*(len*.5+.02),0,0,.09,.025);heart.rotation.z=Math.PI/2}return g}
function updateClouds(t){
 cloudRoot.position.set(camera.position.x,0,camera.position.z);
 for(const c of clouds){const a=c.a+t*c.drift;c.cloud.position.set(Math.sin(a)*c.r,c.h+Math.sin(t*.09+c.a)*.65,-Math.cos(a)*c.r);c.cloud.rotation.y=-a}
}
function initWorldBase(){
coast=new T.Color(0xe7dcc0);
try{renderer=new T.WebGLRenderer({antialias:true,powerPreference:"high-performance",alpha:false});}catch(e){fail(t("webgl"));return false}
renderer.setPixelRatio(Math.min(window.devicePixelRatio,1.5));
renderer.setSize(innerWidth,innerHeight);
renderer.outputColorSpace=T.SRGBColorSpace;
renderer.setClearColor(coast);
renderer.domElement.setAttribute("aria-label",t("scene"));
document.body.insertBefore(renderer.domElement,document.body.firstChild);
renderer.domElement.addEventListener("webglcontextlost",e=>{e.preventDefault();clearInput();fail(t("contextLost"))});
scene=new T.Scene();
scene.fog=new T.FogExp2(coast,0.010);
camera=new T.PerspectiveCamera(55,innerWidth/innerHeight,.15,450);
ambient=new T.HemisphereLight(0xfff0ca,0x4596a2,2.0);
scene.add(ambient);
sun=new T.DirectionalLight(0xffd198,2.1);
sun.position.set(-65,75,30);
scene.add(sun);
fill=new T.DirectionalLight(0xc5f4ff,.55);
fill.position.set(70,25,-60);
scene.add(fill);
sky=new T.Mesh(new T.SphereGeometry(430,24,14),new T.ShaderMaterial({side:T.BackSide,depthWrite:false,uniforms:{top:{value:new T.Color("#8ecce9")},horizon:{value:new T.Color("#f9d9a7")},sunDir:{value:new T.Vector3(-.67,.13,.12).normalize()},sunStrength:{value:1}},vertexShader:`
varying vec3 vDir; void main(){vDir=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);}
`,fragmentShader:`
varying vec3 vDir;uniform vec3 top,horizon,sunDir;uniform float sunStrength;
void main(){vec3 d=normalize(vDir);float h=smoothstep(-.045,.30,d.y);vec3 c=mix(horizon,top,h);float s=max(dot(d,sunDir),0.);c+=vec3(1.,.75,.37)*pow(s,32.)*.27*sunStrength;c=mix(c,vec3(1.,.93,.71),smoothstep(.9982,.999,dot(d,sunDir))*sunStrength);gl_FragColor=vec4(c,1.);
#include <colorspace_fragment>
}
`}));
sky.frustumCulled=false;
scene.add(sky);
waterMat=new T.ShaderMaterial({uniforms:{time:{value:0},fogColor:{value:coast},daylight:{value:1}},vertexShader:`
varying vec3 vWorld;void main(){vec4 p=modelMatrix*vec4(position,1.);vWorld=p.xyz;gl_Position=projectionMatrix*viewMatrix*p;}
`,fragmentShader:`
varying vec3 vWorld;uniform float time;uniform vec3 fogColor;uniform float daylight;
void main(){
vec2 p=vWorld.xz;
float a=sin(p.x*.46+p.y*.36-time*.85+sin(p.y*.26)*.6);
float b=sin(p.x*.77-p.y*.52+time*.62);
float c=sin(p.x*.13+p.y*.19-time*.20);
float v=a*.43+b*.27+c*.3;
vec3 water=mix(vec3(.025,.42,.46),vec3(.09,.65,.60),.5+.5*v);
float ripple=pow(max(0.,sin(p.x*.73+p.y*.99+sin(p.x*.21+time*.3)*2.6-time*.72)),22.)*pow(max(0.,c),2.);
water+=ripple*vec3(.24,.29,.23);water=mix(water*vec3(.15,.22,.39)+vec3(.005,.014,.025),water,daylight);
float dist=length(cameraPosition-vWorld);float f=1.-exp(-.00010*dist*dist);
gl_FragColor=vec4(mix(water,fogColor,clamp(f,0.,1.)),1.);
#include <colorspace_fragment>
}
`});
ocean=new T.Mesh(new T.PlaneGeometry(2000,2000),waterMat);
ocean.rotation.x=-Math.PI/2;
scene.add(ocean);
mats=new Map();
geos=new Map();
boxGeo=geom("box",()=>new T.BoxGeometry(1,1,1));
icoGeo=geom("ico",()=>new T.IcosahedronGeometry(1,0));
icoSmooth=geom("ico1",()=>new T.IcosahedronGeometry(1,1));
coneGeo=geom("cone",()=>new T.ConeGeometry(1,1,7));
cylGeo=geom("cyl",()=>new T.CylinderGeometry(1,1,1,8));
seed=7432;
bark=mat(0xa66a3d);
palmDark=mat(0x298b63);
palmLight=mat(0x65b770);
sand=mat(0xeed19a);
grass=mat(0x91be71);
palmDark.side=T.DoubleSide;
palmLight.side=T.DoubleSide;
cloudRoot=new T.Group();
scene.add(cloudRoot);
cloudMats=[mat(0xfff1db,{fog:false}),mat(0xe7e9e4,{fog:false}),mat(0xfff7e9,{fog:false})];
clouds=[];
for(let i=0;i<7;i++){
 const cloud=new T.Group();cloudRoot.add(cloud);
 const a=i*TAU/7+.27,r=110+(i%3)*19,h=13+(i%4)*2.5;
 const lumps=[[-6.2,0,0,5.3,1.65,3.2],[-2.5,1.2,-.3,5.7,2.5,3.5],[2.4,1.0,.3,5.4,2.7,3.3],[6.0,-.15,0,4.5,1.8,2.7],[.1,2.0,-.8,3.5,2.05,2.9]];
 for(let j=0;j<lumps.length;j++){const [x,y,z,sx,sy,sz]=lumps[j];const o=mesh(cloud,icoSmooth,cloudMats[j%3],x,y,z,sx,sy,sz);o.rotation.y=j*.8}
 cloud.scale.setScalar(.85+(i%3)*.18);clouds.push({cloud,a,r,h,drift:.0035+i*.00022});
}
shoreMat=new T.MeshBasicMaterial({color:0xaff9e2,transparent:true,opacity:.21,depthWrite:false,side:T.DoubleSide});
ringMat=new T.MeshBasicMaterial({color:0xefffe9,transparent:true,opacity:.48,depthWrite:false,side:T.DoubleSide});
for(const i of islands){const g=new T.Group();g.position.set(i.x,0,i.z);scene.add(g);i.group=g;
 i.journal=document.createElement("span");$("journal").append(i.journal);
 if(!i.playable||i.startsLocked){
  const mist=new T.Group();scene.add(mist);mist.position.set(i.x,0,i.z);i.mist=mist;
  const fogMaterial=new T.MeshBasicMaterial({color:0xcce5dc,transparent:true,opacity:.22,depthWrite:false});
  for(let n=0;n<13;n++){const a=n*TAU/13;mesh(mist,icoSmooth,fogMaterial,Math.cos(a)*i.r*.62,4+Math.sin(n*1.8)*2,Math.sin(a)*i.r*.62,i.r*.48,7,i.r*.43)}
  g.visible=false;
 }
 const baseGeo=new T.CylinderGeometry(i.r*.96,i.r*1.035,1.35,18,1);
 mesh(g,baseGeo,i===volcano?mat(0x30363a):sand,0,.08,0);
 mesh(g,new T.CylinderGeometry(i.r*.77,i.r*.88,.42,18),i===volcano?mat(0x514b4a):grass,0,.72,0);
 const ring=mesh(g,new T.RingGeometry(i.r*1.04,i.r*1.2,48),shoreMat,0,.035,0);ring.rotation.x=-Math.PI/2;
 const rim=mesh(g,new T.RingGeometry(i.r*1.09,i.r*1.12,48),ringMat,0,.045,0);rim.rotation.x=-Math.PI/2;
 for(let n=0;n<(i.playable&&i!==volcano?24:0);n++){const a=between(0,TAU),r=between(i.r*.35,i.r*.79);tuft(g,Math.cos(a)*r,Math.sin(a)*r,between(.65,1.1))}
 for(let n=0;n<(i.playable?15:0);n++){let a=between(0,TAU),r=i.r*.88;rock(g,Math.cos(a)*r,.73,Math.sin(a)*r,between(.24,.5),i===volcano?0x575457:0xd2b888)}
 i.label=document.createElement("div");i.label.className="world-label";i.label.textContent=islandName(i);labelRoot.append(i.label);
}
start=ember.group;
res=cay.group;
ruins=islands.find(i=>i.key==="shrine").group;
startDetails=new T.Group();
start.add(startDetails);
for(const [x,z,k] of [[-4,-2,1.2],[3,-4,1.13],[-3,4,.92],[4,3,.84],[20,8,1.3],[25,-9,1.15],[-20,15,1.5],[-18,-18,1.3],[0,25,1.15]])palm(startDetails,x,z,k);
fire=new T.Group();
fire.position.set(.8,1,1.0);
start.add(fire);
for(let j=0;j<9;j++){let a=j*TAU/9;rock(fire,Math.cos(a)*.9,.1,Math.sin(a)*.9,.31,0x7c7a6c)}
for(let j=0;j<3;j++){const o=log(fire,0,.12,0,1.35,j*TAU/3,0x79513b)}
flames=[];
for(let j=0;j<5;j++){const o=mesh(fire,coneGeo,mat(j%2?0xffdd62:0xff943b,{emissive:j%2?0xffb83b:0xff6b0e,emissiveIntensity:.95}),between(-.22,.22),.5+j*.08,between(-.22,.22),.33,.95,.33);flames.push(o)}
glow=mesh(fire,new T.CircleGeometry(2.1,32),new T.MeshBasicMaterial({color:0xffb158,transparent:true,opacity:.20,depthWrite:false}),0,-.045,0);
glow.rotation.x=-Math.PI/2;
sparks=[];
for(let j=0;j<9;j++)sparks.push(mesh(fire,icoGeo,new T.MeshBasicMaterial({color:0xffd16f}),0,0,0,.065,.065,.065));
return true;
}

// Batch opaque, static island scenery by material to reduce mobile draw calls.
function batchIsland(root,excluded){
 root.updateMatrixWorld(true);const inverse=root.matrixWorld.clone().invert(),buckets=new Map();
 root.traverse(o=>{if(!o.isMesh||o.material.transparent||excluded.some(e=>{let n=o;while(n){if(n===e)return true;n=n.parent}return false}))return;
 if(!buckets.has(o.material))buckets.set(o.material,[]);buckets.get(o.material).push(o)});
 for(const [material,objects] of buckets){if(objects.length<2)continue;const positions=[],normals=[];
  for(const o of objects){const g=o.geometry.index?o.geometry.toNonIndexed():o.geometry.clone();g.applyMatrix4(inverse.clone().multiply(o.matrixWorld));const p=g.getAttribute("position"),n=g.getAttribute("normal");if(!n)g.computeVertexNormals();const normal=g.getAttribute("normal");
   for(let j=0;j<p.count;j++){positions.push(p.getX(j),p.getY(j),p.getZ(j));normals.push(normal.getX(j),normal.getY(j),normal.getZ(j))}g.dispose();o.removeFromParent()}
  const merged=new T.BufferGeometry();merged.setAttribute("position",new T.Float32BufferAttribute(positions,3));merged.setAttribute("normal",new T.Float32BufferAttribute(normals,3));merged.computeBoundingSphere();mesh(root,merged,material);
 }
}

// Called after all six island builders; preserves original geometry and random sequence.
let boat,floating,hookVisual,hookMesh,woodColors,mast,sail,fabric,pennantGeo,crate,barrel,rudder,rudderBlade,person,pants,shirt,skin,boots,hat,hair,hips,torso,leftLeg,rightLeg,leftKnee,rightKnee,leftArm,rightArm,lArm,rArm,leftHand,rightHand,fogHandHook,head,backpack,pack,packTrim,brightPack,brightGlass,brightPackLight,wakeMat,wake,FOAM_COUNT,foamGeometry,foamMesh,foamPool,foamDummy,foamCursor,foamAccumulator,compassTool,compassRim,compassNeedle,compassQ,compassVec,axeTool,axeBlade,oldAxeMat,betterAxeMat,rodTool,reelSpool,rodSegments,rodPoints,rodMid,rodDir,rodUp,rodTip,stowedRod,stowReel,reinforceVisual,lashingVisual,lootItems,floatBobber,biteRing,biteRing2,lineGeo,fishingLine,starPositions,starGeo,starMat,stars,lantern,lanternMat,lanternLight,fireLight,shrineLight,dayKeys,mastBaseScale,mastBaseY,forward,look,desiredCam,projection,cameraAim,worldHand;
function pivot(parent,x,y,z){const g=new T.Group();g.position.set(x,y,z);parent.add(g);return g}
function buildLeg(g){box(g,pants,0,-.145,0,.22,.31,.25);const knee=pivot(g,0,-.29,0);box(knee,pants,0,-.12,0,.19,.27,.22);box(knee,boots,0,-.245,-.06,.25,.16,.35);return knee}
function buildArm(g){segment(g,shirt,[0,0,0],[0,-.22,0],.105);const elbow=pivot(g,0,-.22,0);segment(elbow,skin,[0,0,0],[0,-.20,-.02],.078);const hand=pivot(elbow,0,-.23,-.027);mesh(hand,icoSmooth,skin,0,0,0,.105,.11,.10);return {elbow,hand}}
function resetFoam(){
 foamCursor=foamAccumulator=0;foamDummy.scale.setScalar(0);foamDummy.updateMatrix();
 for(let i=0;i<FOAM_COUNT;i++){foamPool[i].life=0;foamMesh.setMatrixAt(i,foamDummy.matrix)}
 foamMesh.instanceMatrix.needsUpdate=true;foamMesh.visible=false;
}
function updateFoam(dt){
 const amount=clamp(Math.abs(speed)/12.5,0,1),moving=!completed&&amount>.13;
 if(moving){foamAccumulator+=dt*(8+amount*21);while(foamAccumulator>=1){foamAccumulator--;const p=foamPool[foamCursor++%FOAM_COUNT],dir=speed>=0?1:-1,fx=-Math.sin(yaw),fz=-Math.cos(yaw),rx=Math.cos(yaw),rz=-Math.sin(yaw),side=(rnd()<.5?-1:1),wide=side*between(.45,1.65);
 p.x=boat.position.x-fx*dir*2.05+rx*wide;p.z=boat.position.z-fz*dir*2.05+rz*wide;p.vx=-fx*dir*.65+rx*side*.34;p.vz=-fz*dir*.65+rz*side*.34;p.max=p.life=between(.65,1.5);p.size=between(.12,.29);p.angle=between(0,TAU);
 }}else foamAccumulator=0;
 let activeCount=0;
 for(let i=0;i<FOAM_COUNT;i++){const p=foamPool[i];p.life=Math.max(0,p.life-dt);if(p.life>0){activeCount++;p.x+=p.vx*dt;p.z+=p.vz*dt;const f=p.life/p.max,scale=p.size*(.45+.55*Math.sin(Math.PI*(1-f)*.8))*Math.sqrt(f);foamDummy.position.set(p.x,.075,p.z);foamDummy.rotation.set(0,p.angle,0);foamDummy.scale.set(scale*1.55,1,scale)}else{foamDummy.position.set(0,0,0);foamDummy.scale.setScalar(0)}foamDummy.updateMatrix();foamMesh.setMatrixAt(i,foamDummy.matrix)}
 foamMesh.visible=activeCount>0;foamMesh.instanceMatrix.needsUpdate=true;
}
function updateHeldCompass(dt){if(!compassTool.visible)return;const p=actorPosition(),i=objectivePoint(target(),p);compassTool.getWorldQuaternion(compassQ);compassVec.set(i.x-p.x,0,i.z-p.z).applyQuaternion(compassQ.invert());
 if(Math.hypot(compassVec.x,compassVec.z)>.001)compassNeedle.rotation.y=shortestAngleLerp(compassNeedle.rotation.y,Math.atan2(-compassVec.x,-compassVec.z),1-Math.exp(-dt*14))}
function shapeRod(flex){for(let j=0;j<9;j++){const u=j/8;rodPoints[j].set(0,.25+1.25*u,-(.24+.53*flex)*u*u)}
 for(let j=0;j<8;j++){const a=rodPoints[j],b=rodPoints[j+1],o=rodSegments[j],r=.032-(j/8)*.021;rodDir.copy(b).sub(a);o.position.copy(rodMid.copy(a).add(b).multiplyScalar(.5));o.scale.set(r,rodDir.length(),r);o.quaternion.setFromUnitVectors(rodUp,rodDir.normalize())}rodTip.position.copy(rodPoints[8])}
function initWorldAfterIslands(){
batchIsland(villageDetails,[]);
batchIsland(villageRoot,[villageDetails,feastDishes,villageFire,lighthouseLamp,fishJournalMesh,...villageNPCs.map(o=>o.g)]);
batchIsland(volcDetails,[]);
batchIsland(volcRoot,[volcDetails,forgeFire,...volcStones.map(o=>o.g),...volcOres.map(o=>o.g),...volcCarvings.map(o=>o.g),...volcGates.map(o=>o.g),...volcSecrets.map(o=>o.g),...volcHardwoods.map(o=>o.g),...volcFlows,...lavaStreaks.map(q=>q.o)]);
batchIsland(fogDetails,[]);
batchIsland(fogRoot,[fogDetails,fogBell,...fogParts.map(q=>q.g),...fogLanterns.map(q=>q.g),...fogCarvings.map(q=>q.g),...fogSecrets.map(q=>q.g)]);
batchIsland(shipDetails,[]);
batchIsland(shipRoot,[shipDetails,shipDoor,shipKeyGroup,digHole,treasureChest,...shipCrates.map(q=>q.g),...shipPieces.map(q=>q.g),...footprints.map(q=>q.g),...shipSecrets.map(q=>q.g)]);
batchIsland(startDetails,[]);
batchIsland(start,[fire,startDetails]);
batchIsland(cayDetails,[]);
batchIsland(res,[cayDetails,...treeNodes.map(n=>n.g),...bridgeSections,...secrets.map(n=>n.g)]);
batchIsland(shrineDetails,[]);
batchIsland(ruins,[shrineDetails,jewel,keystone,shrineGateGroup,...shrineSealLights,...shrineTrialProps,...shrineStatueModels,...shrineShards,shrineSecretDoor,shrineArchive]);
boat=new T.Group();
scene.add(boat);
floating=new T.Group();
boat.add(floating);
hookVisual=new T.Group();
floating.add(hookVisual);
hookVisual.position.set(-1.65,.78,.7);
segment(hookVisual,mat(0x9b7049),[0,0,0],[0,1.15,.1],.065);
hookMesh=mesh(hookVisual,new T.TorusGeometry(.24,.07,6,10,Math.PI*1.55),mat(0x99a7a7),0,1.25,.12);
hookMesh.rotation.z=-.35;
hookVisual.visible=false;
woodColors=[0xa36e48,0xb88355,0x91613d,0xc08a58,0x9d704d];
// Square deck tiles are installed by raftInit() after the permanent equipment.
for(const x of [-1.19,1.19])box(floating,mat(0x8b603e),x,.58,0,.14,.16,4.0);
for(const x of [-1.27,1.27])for(const z of [-1.64,1.64]){const o=box(floating,mat(0xd1b383),x,.68,z,.23,.13,.27);o.rotation.y=.25}
mast=segment(floating,mat(0x815237),[.15,.6,.14],[.15,4.12,.14],.105);
segment(floating,mat(0xa87841),[-1.48,3.83,.14],[1.65,3.83,.14],.08);
segment(floating,mat(0xd5b979),[.15,3.79,.14],[-1.73,.59,1.67],.025);
segment(floating,mat(0xd5b979),[.15,3.79,.14],[1.73,.59,1.67],.025);
sail=new T.Group();
sail.position.set(.15,3.83,.14);
floating.add(sail);
fabric=[0xf4e2b4,0xe4ad6f,0xf7edcb,0x60aeb1,0xf1d9a0,0xfcf1d3];
for(let row=0;row<3;row++)for(let col=0;col<3;col++){
 const points=[];const x0=-1.49+col*.99,x1=x0+.98,y0=-row*.8,y1=y0-.79;
 function bulge(x,y){return -.40*Math.sin((x+1.5)/3*Math.PI)*Math.sin((-y)/2.6*Math.PI)}
 const corners=[[x0,y0],[x1,y0],[x1,y1],[x0,y1]];[0,1,2,0,2,3].forEach(k=>{let [x,y]=corners[k];points.push(x,y,bulge(x,y))});const g=new T.BufferGeometry();g.setAttribute("position",new T.Float32BufferAttribute(points,3));g.computeVertexNormals();const m=mat(fabric[(row*3+col)%fabric.length],{side:T.DoubleSide});mesh(sail,g,m);
}
pennantGeo=new T.BufferGeometry();
pennantGeo.setAttribute("position",new T.Float32BufferAttribute([.15,4.12,.14,.95,3.92,.14,.15,3.77,.14],3));
pennantGeo.computeVertexNormals();
mesh(floating,pennantGeo,mat(0xe6ac60,{side:T.DoubleSide}));
crate=box(floating,mat(0xa7774d),-1.28,.86,1.05,.68,.55,.68);
box(floating,mat(0xd7ab6b),-1.28,1.15,1.05,.74,.10,.74);
barrel=cylinder(floating,mat(0xae8450),1.25,.88,-1.25,.29,.55);
cylinder(floating,mat(0x6c7770),1.25,1.04,-1.25,.30,.055);
cylinder(floating,mat(0x6c7770),1.25,.70,-1.25,.30,.055);
rudder=segment(floating,mat(0x875736),[1.45,.28,2.10],[.9,1.07,1.14],.075);
rudderBlade=box(floating,mat(0xb17c48),1.45,.21,2.21,.20,.36,.42);
rudderBlade.rotation.x=-.4;
person=new T.Group();
person.position.set(.77,.61,.98);
person.scale.setScalar(1.12);
floating.add(person);
pants=mat(0x425f66);
shirt=mat(0x287b79);
skin=mat(0xe2b18a);
boots=mat(0x624b38);
hat=mat(0xe6bd74);
hair=mat(0x543d2c);
hips=pivot(person,0,.66,0);
torso=pivot(hips,0,0,0);
box(hips,pants,0,0,0,.46,.24,.32);
mesh(torso,icoSmooth,shirt,0,.27,0,.38,.39,.25);
leftLeg=pivot(hips,-.15,-.05,0);
rightLeg=pivot(hips,.15,-.05,0);
leftKnee=buildLeg(leftLeg);
rightKnee=buildLeg(rightLeg);
leftArm=pivot(torso,-.30,.43,0);
rightArm=pivot(torso,.30,.43,0);
lArm=buildArm(leftArm);
rArm=buildArm(rightArm);
leftHand=lArm.hand;
rightHand=rArm.hand;
fogHandHook=pivot(leftHand,0,0,0);
segment(fogHandHook,mat(0x9b7049),[0,-.23,0],[0,.64,0],.055);
mesh(fogHandHook,new T.TorusGeometry(.18,.05,6,10,Math.PI*1.55),mat(0x99a7a7),0,.74,0);
fogHandHook.visible=false;
head=pivot(torso,0,.65,0);
mesh(head,icoSmooth,skin,0,.13,0,.275,.30,.275);
mesh(head,icoSmooth,hair,0,.20,.115,.278,.23,.19);
cylinder(head,hat,0,.36,0,.45,.075);
cylinder(head,hat,0,.48,0,.275,.23);
cylinder(head,mat(0x825c45),0,.40,0,.29,.065);
for(const x of [-.095,.095])mesh(head,icoGeo,mat(0x34474a),x,.14,-.24,.035,.036,.028);
backpack=pivot(torso,0,.24,.28);
pack=mat(0xb97b3e);
packTrim=mat(0x714b35);
brightPack=pivot(backpack,-.37,-.06,.12);
box(brightPack,mat(0x705841),0,-.16,0,.32,.10,.30);
box(brightPack,mat(0x705841),0,.22,0,.32,.10,.30);
brightGlass=mat(0xffe49b,{emissive:0xffc94f,emissiveIntensity:1.7});
box(brightPack,brightGlass,0,.03,0,.22,.30,.20);
brightPack.visible=false;
brightPackLight=new T.PointLight(0xffdf96,0,10,2);
brightPackLight.position.set(0,.05,.15);
brightPack.add(brightPackLight);
box(backpack,pack,0,0,.10,.53,.53,.26);
box(backpack,mat(0xe3b46b),0,.23,.12,.55,.13,.28);
box(backpack,packTrim,0,0,.245,.075,.45,.03);
box(backpack,mat(0xffd48c),0,.02,.27,.11,.105,.035);
for(const x of [-.20,.20]){box(torso,packTrim,x,.26,-.22,.075,.42,.05);box(torso,packTrim,x,.43,.02,.075,.08,.45)}
cylinder(torso,mat(0xec9957),0,.54,0,.21,.08);
box(torso,mat(0xec9957),-.13,.41,.26,.09,.24,.045);
wakeMat=new T.MeshBasicMaterial({color:0xe6fff1,transparent:true,opacity:.45,depthWrite:false,side:T.DoubleSide});
wake=new T.Group();
boat.add(wake);
for(let j=0;j<5;j++){const o=mesh(wake,new T.RingGeometry(1.3+j*.28,1.37+j*.28,32,1,.12,Math.PI-.24),wakeMat,0,.045,1.45+j*.57,1,1,.56);o.rotation.x=-Math.PI/2;o.rotation.z=Math.PI}
FOAM_COUNT=64;
foamGeometry=new T.CircleGeometry(1,7);
foamGeometry.rotateX(-Math.PI/2);
foamMesh=new T.InstancedMesh(foamGeometry,new T.MeshBasicMaterial({color:0xf2fff7,transparent:true,opacity:.62,depthWrite:false}),FOAM_COUNT);
foamMesh.instanceMatrix.setUsage(T.DynamicDrawUsage);
foamMesh.frustumCulled=false;
scene.add(foamMesh);
foamPool=Array.from({length:FOAM_COUNT},()=>({x:0,z:0,vx:0,vz:0,life:0,max:1,size:0,angle:0}));
foamDummy=new T.Object3D();
foamCursor=0;
foamAccumulator=0;
compassTool=pivot(rightHand,0,-.035,-.10);
compassTool.rotation.x=.18;
cylinder(compassTool,mat(0xb79351),0,0,0,.226,.105);
cylinder(compassTool,mat(0xe6cf90),0,.060,0,.195,.025);
cylinder(compassTool,mat(0x285b5b),0,.075,0,.174,.012);
compassRim=mesh(compassTool,new T.TorusGeometry(.198,.018,6,28),mat(0xe9ba65),0,.078,0);
compassRim.rotation.x=-Math.PI/2;
for(let j=0;j<8;j++){const a=j*TAU/8,mark=box(compassTool,mat(0xf5dd9a),Math.sin(a)*.145,.088,-Math.cos(a)*.145,.018,.012,.035);mark.rotation.y=-a}
compassNeedle=pivot(compassTool,0,.096,0);
segment(compassNeedle,mat(0xf4c875),[0,0,.115],[0,0,0],.026);
segment(compassNeedle,mat(0xe97358),[0,0,0],[0,0,-.13],.025);
mesh(compassNeedle,icoGeo,mat(0xf4e6be),0,.009,0,.031,.018,.031);
compassQ=new T.Quaternion();
compassVec=new T.Vector3();
axeTool=pivot(rightHand,0,0,0);
axeTool.rotation.z=-.35;
segment(axeTool,mat(0x94633d),[0,-.24,0],[0,.43,0],.045);
axeBlade=box(axeTool,mat(0x8bada9),.08,.37,0,.32,.22,.09);
oldAxeMat=axeBlade.material;
betterAxeMat=mat(0xe7bc70,{emissive:0x77511f,emissiveIntensity:.20});
axeTool.visible=false;
rodTool=pivot(rightHand,0,.015,0);
rodTool.rotation.x=-.32;
segment(rodTool,mat(0x976b41),[0,-.20,0],[0,.25,0],.044);
reelSpool=cylinder(rodTool,mat(0x91a5a2),.09,.13,.035,.09,.105);
reelSpool.rotation.z=Math.PI/2;
rodSegments=[];
rodPoints=Array.from({length:9},()=>new T.Vector3());
rodMid=new T.Vector3();
rodDir=new T.Vector3();
rodUp=new T.Vector3(0,1,0);
for(let j=0;j<8;j++){const seg=cylinder(rodTool,mat(j<2?0xb18951:0x465e5c),0,0,0,1,1);rodSegments.push(seg)}
rodTip=pivot(rodTool,0,1.55,-.4);
rodTool.visible=false;
shapeRod(0);
stowedRod=pivot(backpack,.33,-.27,.02);
stowedRod.rotation.z=-.11;
stowedRod.rotation.x=.10;
segment(stowedRod,mat(0x976b41),[0,-.14,0],[0,.24,0],.035);
for(let j=0;j<6;j++){const a=j/6,b=(j+1)/6;segment(stowedRod,mat(0x465e5c),[0,.24+1.1*a,-.18*a*a],[0,.24+1.1*b,-.18*b*b],.028-.014*a)}
stowReel=cylinder(stowedRod,mat(0x91a5a2),.07,.13,.02,.067,.075);
stowReel.rotation.z=Math.PI/2;
reinforceVisual=new T.Group();
floating.add(reinforceVisual);
for(const x of [-1.83,1.83])box(reinforceVisual,mat(0xc29464),x,.47,0,.12,.19,3.65);
reinforceVisual.visible=false;
lashingVisual=new T.Group();
floating.add(lashingVisual);

for(const x of [-1.25,1.25])for(const z of [-1.5,1.5])box(lashingVisual,mat(0xe2c388),x,.73,z,.35,.12,.19);
lashingVisual.visible=false;
lootItems=[];
for(const [n,x,z,kind] of [[0,8,-17,"crate"],[1,28,-37,"barrel"],[2,131,-77,"crate"],[3,10,-111,"barrel"],[4,188,-157,"crate"],[5,285,-231,"barrel"]]){
 const group=new T.Group();scene.add(group);group.position.set(x,.37,z);
 if(kind==="crate"){box(group,mat(0xb27e4d),0,0,0,1.25,.95,1.25);for(const y of [-.36,.36])box(group,mat(0xe0b17b),0,y,.65,1.28,.14,.12);box(group,mat(0x725437),0,0,.65,.15,.77,.10);box(group,mat(0xe5c290),0,.5,0,1.32,.12,1.32)}
 else{cylinder(group,mat(0xb58957),0,0,0,.62,1.15);for(const y of [-.37,.37])cylinder(group,mat(0x74695b),0,y,0,.64,.13);cylinder(group,mat(0xd8b179),0,.59,0,.60,.08)}
 const mark=mesh(group,icoGeo,mat(0xffd578,{emissive:0xb67820,emissiveIntensity:.45}),0,1.1,0,.16,.23,.16);
 lootItems.push({group,x,z,kind,mark,active:true,n});
}
floatBobber=new T.Group();
scene.add(floatBobber);
floatBobber.visible=false;
mesh(floatBobber,icoSmooth,mat(0xfaf1d1),0,.07,0,.18,.20,.18);
mesh(floatBobber,icoGeo,mat(0xe76a53),0,.23,0,.15,.13,.15);
biteRing=mesh(floatBobber,new T.RingGeometry(.32,.38,20),new T.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:.85,side:T.DoubleSide,depthWrite:false}),0,.02,0);
biteRing.rotation.x=-Math.PI/2;
biteRing2=mesh(floatBobber,new T.RingGeometry(.32,.37,20),new T.MeshBasicMaterial({color:0xe4fff7,transparent:true,opacity:.55,side:T.DoubleSide,depthWrite:false}),0,.04,0);
biteRing2.rotation.x=-Math.PI/2;
biteRing2.visible=false;
lineGeo=new T.BufferGeometry();
lineGeo.setAttribute("position",new T.Float32BufferAttribute(new Float32Array(39),3));
fishingLine=new T.Line(lineGeo,new T.LineBasicMaterial({color:0xffedc4,transparent:true,opacity:.8}));
fishingLine.frustumCulled=false;
fishingLine.visible=false;
scene.add(fishingLine);
starPositions=[];
for(let j=0;j<260;j++){const a=rnd()*TAU,h=.025+rnd()*.94,r=410;starPositions.push(Math.cos(a)*Math.sqrt(1-h*h)*r,h*r,Math.sin(a)*Math.sqrt(1-h*h)*r)}
starGeo=new T.BufferGeometry();
starGeo.setAttribute("position",new T.Float32BufferAttribute(starPositions,3));
starMat=new T.PointsMaterial({color:0xfff4dd,size:1.45,sizeAttenuation:true,transparent:true,opacity:0,depthWrite:false,fog:false});
stars=new T.Points(starGeo,starMat);
stars.frustumCulled=false;
scene.add(stars);
lantern=pivot(floating,-1.17,1.18,.70);
box(lantern,mat(0x75604b),0,0,0,.28,.10,.28);
box(lantern,mat(0x75604b),0,.36,0,.30,.10,.30);
lanternMat=mat(0xfbd182,{emissive:0xffad40,emissiveIntensity:.15});
box(lantern,lanternMat,0,.18,0,.19,.29,.19);
for(const x of [-.12,.12])for(const z of [-.12,.12])box(lantern,mat(0x75604b),x,.18,z,.035,.33,.035);
lanternLight=new T.PointLight(0xffba65,0,11,2);
lanternLight.position.y=.2;
lantern.add(lanternLight);
fireLight=new T.PointLight(0xff8d3e,0,15,2);
fireLight.position.set(0,1.7,0);
fire.add(fireLight);
shrineLight=new T.PointLight(0x81f7e9,0,16,2);
shrineLight.position.set(0,3.0,0);
altar.add(shrineLight);
dayKeys=[
 {p:0,top:0x8ecce9,horizon:0xf9d9a7,fog:0xe7dcc0,sun:0xffd198,light:1,ambient:2.0,direct:2.1},
 {p:.29,top:0x8ecce9,horizon:0xf9d9a7,fog:0xe7dcc0,sun:0xffd198,light:1,ambient:2.0,direct:2.1},
 {p:.48,top:0x5f7ab2,horizon:0xfb9969,fog:0xb97e70,sun:0xff9970,light:.66,ambient:1.2,direct:1.25},
 {p:.60,top:0x091936,horizon:0x253b62,fog:0x2b425e,sun:0x91b9ee,light:.12,ambient:.39,direct:.13},
 {p:.84,top:0x091936,horizon:0x253b62,fog:0x2b425e,sun:0x91b9ee,light:.12,ambient:.39,direct:.13},
 {p:.94,top:0x537da8,horizon:0xf5bf9e,fog:0xafb4be,sun:0xffb68b,light:.62,ambient:1.25,direct:1.2},
 {p:1,top:0x8ecce9,horizon:0xf9d9a7,fog:0xe7dcc0,sun:0xffd198,light:1,ambient:2.0,direct:2.1}
].map(k=>({...k,top:new T.Color(k.top),horizon:new T.Color(k.horizon),fog:new T.Color(k.fog),sun:new T.Color(k.sun)}));
mastBaseScale=mast.scale.y;
mastBaseY=mast.position.y;
forward=new T.Vector3();
look=new T.Vector3();
desiredCam=new T.Vector3();
projection=new T.Vector3();
cameraAim=new T.Vector3();
worldHand=new T.Vector3();
}

function updateDay(dt){dayClock=(dayClock+dt/200)%1;let a=dayKeys[0],b=dayKeys[1];for(let j=0;j<dayKeys.length-1;j++)if(dayClock>=dayKeys[j].p&&dayClock<=dayKeys[j+1].p){a=dayKeys[j];b=dayKeys[j+1];break}
 let f=clamp((dayClock-a.p)/(b.p-a.p),0,1);f=f*f*(3-2*f);const mix=(x,y)=>x+(y-x)*f;
 const light=mix(a.light,b.light);nightAmount=clamp((.8-light)/.68,0,1);sky.material.uniforms.top.value.copy(a.top).lerp(b.top,f);sky.material.uniforms.horizon.value.copy(a.horizon).lerp(b.horizon,f);sky.material.uniforms.sunStrength.value=1-nightAmount;
 coast.copy(a.fog).lerp(b.fog,f);scene.fog.color.copy(coast);renderer.setClearColor(coast);waterMat.uniforms.daylight.value=light;sun.color.copy(a.sun).lerp(b.sun,f);ambient.intensity=mix(a.ambient,b.ambient);sun.intensity=mix(a.direct,b.direct);fill.intensity=.14+.41*light;
 stars.position.copy(camera.position);stars.visible=nightAmount>.02;starMat.opacity=nightAmount*.87;
 lanternMat.emissiveIntensity=.2+nightAmount*(hasBrightLantern()?4.0:2.4);lanternLight.intensity=nightAmount*(hasBrightLantern()?18:12);lanternLight.distance=hasBrightLantern()?16:11;brightPackLight.intensity=hasBrightLantern()&&mode===ON_FOOT?nightAmount*9:0;fireLight.intensity=nightAmount*(19+2*Math.sin(time*5));shrineLight.intensity=isUnlocked(shrine)&&distanceTo(shrine)<140?(nightAmount*15+(questComplete(shrine,"compass")?10:0)):0;
 dayPhase=dayClock<.35?"day":dayClock<.58?"sunset":dayClock<.88?"night":"dawn";
}

function updateQuestVisuals(){orbitCache.valid=false;updateShipVisuals();updateFogVisuals();updateVolcVisuals();updateVillageVisuals();updateShrineVisuals();
 treeNodes.forEach((n,k)=>{const felled=treeFelled(k);n.trunk.visible=!felled;n.stump.visible=n.cap.visible=felled;n.marker.visible=!felled;n.trunk.rotation.z=felled?0:(cayHits[k]||0)*.025});
 bridgeSections.forEach((g,k)=>g.visible=k<questValue(cay,"bridge"));
 secrets.forEach((n,k)=>n.g.visible=!caySecrets[k]);
 sail.scale.set(bigSail()?1.43:1,bigSail()?1.30:1,1);sail.position.y=bigSail()?4.42:3.83;mast.scale.y=bigSail()?mastBaseScale*1.25:mastBaseScale;mast.position.y=bigSail()?mastBaseY+.42:mastBaseY;
}

function shortestAngleLerp(a,b,f){return a+angleWrap(b-a)*f}
function updateRig(dt){
 fogHandHook.visible=fogOnFoot()&&time<fogHookUntil;
 const stride=(mode===ON_FOOT||raftWalking)?clamp(walkSpeed/4.2,0,1.4):0,phase=walkPhase*1.5,step=Math.sin(phase),a=1-Math.exp(-dt*12);
 const ease=(obj,axis,v)=>{obj.rotation[axis]+=(v-obj.rotation[axis])*a};
 hips.position.y+=(.66+Math.abs(step)*.040*stride+Math.sin(time*2.4)*.009-hips.position.y)*a;
 ease(leftLeg,"x",step*.60*stride);ease(rightLeg,"x",-step*.60*stride);ease(leftKnee,"x",Math.max(0,-step)*.42*stride);ease(rightKnee,"x",Math.max(0,step)*.42*stride);
 ease(torso,"x",walkingBoost?-.18*stride:.035*Math.sin(phase)*stride+.012*Math.sin(time*2.4));ease(torso,"z",bank*.7);ease(head,"z",-bank*.36);ease(head,"x",walkingBoost?.055:0);
 ease(backpack,"z",.10*step*stride-bank*.75);ease(backpack,"x",.035*Math.sin(phase+.7)*stride+.018*Math.sin(time*2));
 let la=-step*.44*stride,ra=step*.44*stride,le=-.12,re=-.12,rz=-.05,rodFlex=0;
 if(activeTool===1){ra=.64+.22*inspectBlend;re=.75+.34*inspectBlend;rz=.28+.16*inspectBlend;la=.12;ease(head,"x",.08+.12*inspectBlend)}
 if(activeTool===2){ra=.28;re=-.45;if(time<chopUntil){const k=clamp((chopUntil-time)/.8,0,1);ra=1.9*Math.sin(Math.PI*(1-k))-.7;re=-.65;la=.3}}
 if(activeTool===3){ra=.30;re=-.76;rz=-.09;rodTool.rotation.x=-.38;if(fishingState==="casting"){const u=clamp((time-castStarted)/.65,0,1);ra=.35+1.0*Math.sin(u*Math.PI);re=-.7+.30*u;rodTool.rotation.x=-.6;rodFlex=.22*Math.sin(Math.PI*u)}
 else if(fishingState==="waiting"||fishingState==="bite"){ra=.65;re=-.8;rodTool.rotation.x=-.64;rodFlex=fishingState==="bite"?.55+.12*Math.sin(time*14):.16}
 else if(fishingState==="reeling"){const u=clamp((time-reelStarted)/.8,0,1);ra=.85-.40*u;re=-.9-.22*Math.sin(u*TAU);rodFlex=.85*(1-u)+.12;rodTool.rotation.x=-.62+.4*u;reelSpool.rotateY(dt*12);la=.33+.12*Math.sin(time*18)}
 }
 if(fogHandHook.visible){const u=clamp((fogHookUntil-time)/.9,0,1);la=.35+1.05*Math.sin(Math.PI*u);le=-.55}
 ease(leftArm,"x",la);ease(rightArm,"x",ra);ease(rightArm,"z",rz);ease(leftArm,"z",.065);ease(lArm.elbow,"x",le);ease(rArm.elbow,"x",re);if(rodTool.visible)shapeRod(rodFlex);
}

function actorPosition(){return mode===ON_FOOT?person.position:boat.position}
function distanceTo(i){const p=actorPosition();return Math.hypot(p.x-i.x,p.z-i.z)}
function boatDistance(i){return Math.hypot(boat.position.x-i.x,boat.position.z-i.z)}
function objectiveTarget(){return islands.find(i=>!islandComplete(i))||ember}
function target(){return adventureDone()&&manualTarget>=0&&manualTarget<islands.length?islands[manualTarget]:objectiveTarget()}
function objectivePoint(i,p){if(i===shrine){if(!shrineOnFoot())return {x:i.x,z:i.z+i.r+4};const [x,z]=shrineTargetLocal();return {x:i.x+x,z:i.z+z}}if(i===village){if(!villageOnFoot()){if(mode===SAILING&&villageStage()==="fish"&&!villageState.caught[3]&&dayClock>=.58&&dayClock<.88)return {x:i.x,z:i.z+i.r+25};return {x:i.x,z:i.z+i.r+4}}const [x,z]=villageTargetLocal();return {x:i.x+x,z:i.z+z}}if(i===volcano){if(!volcOnFoot())return {x:i.x,z:i.z+i.r+4};const [x,z]=volcTargetLocal();return {x:i.x+x,z:i.z+z}}
 if(i===fogIsland){if(!fogOnFoot())return {x:i.x,z:i.z+i.r+4};const [x,z]=fogTargetLocal();return {x:i.x+x,z:i.z+z}}

 if(i===ship){if(!shipOnFoot())return {x:ship.x,z:ship.z+ship.r+4};if(shipMapReady())return i;const points=[[-17,shipState.crates[0]?shipState.crates[1]?16.8:19.8:25],[shipState.key?7:26,shipState.door?-10:shipState.key?-6.6:14],shipState.crossed?[-23,-19]:[-24,-5],SHIP_TRACKS[Math.min(shipState.track,SHIP_TRACKS.length-1)]];let k=shipState.pieces.findIndex(x=>!x);if(k<0)return i;return {x:i.x+points[k][0],z:i.z+points[k][1]}}
 if(i!==cay)return i;
 if(mode===SAILING||footIsland!==cay)return {x:cay.x,z:cay.z+cay.r+4};
 if(timberCount()>=4&&!questComplete(cay,"bridge"))return {x:cay.x,z:cay.z+5.5};
 if(!questComplete(cay,"trees")){let best=null,d=Infinity;treeNodes.forEach((n,k)=>{if(treeFelled(k))return;const dist=Math.hypot(cay.x+n.x-p.x,cay.z+n.z-p.z);if(dist<d){best=n;d=dist}});if(best)return {x:cay.x+best.x,z:cay.z+best.z}}
 return {x:cay.x,z:cay.z-26};
}

function nearestDock(){let best=null,bestDist=Infinity;for(const i of islands){if(!i.playable||!isUnlocked(i))continue;const d=boatDistance(i);if(i===cay&&!questComplete(cay,"bridge")&&boat.position.z<i.z+8)continue;if(i===ship&&!islandComplete(ship)&&boat.position.z<i.z+8)continue;if(i===fogIsland&&!islandComplete(fogIsland)&&boat.position.z<i.z+8)continue;if(i===volcano&&boat.position.z<i.z+8)continue;if(i===village&&!islandComplete(village)&&boat.position.z<i.z+8)continue;if(i===shrine&&!adventureDone()&&(boat.position.z<i.z+i.r*.76||Math.abs(boat.position.x-i.x)>i.r*.55))continue;if(d<=i.r+7.5+raftDockBonus()&&d<bestDist){best=i;bestDist=d}}return best}
function canBoard(){return mode===ON_FOOT&&footIsland&&Math.hypot(person.position.x-boat.position.x,person.position.z-boat.position.z)<=13+raftDockBonus()}
function groundHeight(i,x,z){if(i===shrine){const lx=x-i.x,lz=z-i.z;if(Math.abs(lx)<5.5&&lz>=41&&lz<=57)return .8+clamp(Math.floor((57-lz)/2),0,7)*.085;if(Math.abs(lx)<6&&lz>21&&lz<41||Math.abs(lx)<18.5&&lz>-20&&lz<21||Math.abs(lx)<12.5&&lz>-44&&lz<-24)return 1.11;}if(i===village){const lx=x-i.x,lz=z-i.z;if(Math.abs(lx)<2.6&&lz>30&&lz<45)return 1.04;if(Math.abs(lx+17)<5&&VILLAGE_BRIDGES.some(q=>Math.abs(lz-q)<1.65))return 1.26;}if(i===volcano){const lx=x-i.x,lz=z-i.z;if(volcMid(lx,lz)||volcSafeStone(lx,lz)>=0)return 1.36;if(volcInCave(lx,lz))return 1.01;if(Math.hypot(lx-1,lz+33)<4.6)return 1.20;}if(i===fogIsland){const lx=x-i.x,lz=z-i.z,d=Math.hypot(lx,lz+31);if(fogOnWalkway(lx,lz))return 1.28;if(d<5.1)return 1.54;if(d<8)return 1.26;}if(i===ship){const lx=x-i.x,lz=z-i.z;if(shipOnPlank(lx,lz))return 1.23;if(lx>2&&lx<12&&lz>-12&&lz<13)return 1.11;}if(i===cay&&questComplete(cay,"bridge")&&Math.abs(x-i.x)<2&&Math.abs(z-i.z)<4.4)return 1.21;return Math.hypot(x-i.x,z-i.z)<i.r*.79?.94:.77}
function toggleBoard(){
 if(completed||raftBuildOpen||shipMapOpen||forgeOpen||villagePanel||shrinePanel)return;
 if(mode===SAILING){const i=nearestDock();if(!i){toast(boatDistance(cay)<cay.r+10?"southShore":boatDistance(ship)<ship.r+10&&isUnlocked(ship)?"shipLanding":boatDistance(fogIsland)<fogIsland.r+10&&isUnlocked(fogIsland)?"fogLanding":boatDistance(volcano)<volcano.r+10&&isUnlocked(volcano)?"volcLanding":boatDistance(village)<village.r+10&&isUnlocked(village)?"villageLanding":boatDistance(shrine)<shrine.r+10&&isUnlocked(shrine)?"shrineLanding":islands.some(i=>(!i.playable||!isUnlocked(i))&&boatDistance(i)<i.r+12)?"mistMessage":"shore");return}raftReturnHelm();shipCrossRun=false;cancelFishing();closeCraft();speed=0;clearInput();resetFoam();wake.visible=false;
  let dx=boat.position.x-i.x,dz=boat.position.z-i.z,d=Math.hypot(dx,dz);if(d<.001){dx=1;dz=0;d=1}
  footIsland=i;footViewYaw=camYaw;footHeading=Math.atan2(dx,dz);walkSpeed=walkPhase=0;sailVX=sailVZ=footVX=footVZ=0;
  scene.add(person);person.position.set(i.x+dx/d*i.r*.90,0,i.z+dz/d*i.r*.90);person.position.y=groundHeight(i,person.position.x,person.position.z);person.rotation.set(0,footHeading,0);mode=ON_FOOT;if(i===volcano)volcState.checkpoint=person.position.z<i.z+VOLC_RIVER.z0?3:0;discover(i);toast("onFoot");
 }else{if(!canBoard()){toast("returnRaft");return}shipCrossRun=false;cancelFishing();closeCraft();clearInput();floating.add(person);person.position.set(.77,.61,.98);person.rotation.set(0,0,0);mode=SAILING;footIsland=null;raftReturnHelm();walkSpeed=0;speed=0;sailVX=sailVZ=footVX=footVZ=0;boardGrace=.20;toast("aboard")}
 updateHUD();saveGame();
}

function nearCampfire(){if(villageCampNear())return true;if(mode===SAILING)return boatDistance(ember)<=ember.r+8+raftDockBonus();return footIsland===islands[0]&&Math.hypot(person.position.x-(islands[0].x+.8),person.position.z-(islands[0].z+1))<5.5}

function resetCameraState(){camYaw=camYawGoal=angleWrap(mode===ON_FOOT?footHeading:yaw);camPitch=camPitchGoal=CAM_PITCH_DEFAULT;camZoom=1;inspectUntil=inspectBlend=0;camDistance=mode===ON_FOOT?8.2:13;camSafeDistance=camDistance}
function resetCameraView(){if(completed)return;releaseOrbit();resetCameraState();updateCamera(1,true);updateHUD();toast("cameraReset");saveGame()}

// Camera safety ray: broad-phase island circle, followed by real opaque scenery geometry.
// Cache the static mesh list; hidden collected resources and transparent water rings are skipped.
const ORBIT_CACHE_AGE=.075,ORBIT_CACHE_POS2=.035*.035,ORBIT_CACHE_DOT=Math.cos(.0035),ORBIT_CACHE_DISTANCE=.035;
let orbitRay,orbitDir,orbitHits,orbitCandidate,orbitCache;

function initCameraOccluders(){
orbitRay=new T.Raycaster();
orbitDir=new T.Vector3();
orbitHits=[];
orbitCandidate=[];
orbitCache={valid:false,origin:new T.Vector3(),dir:new T.Vector3(),distance:0,cap:0,at:0,mode:null,island:null};
for(const island of islands){island.group.updateMatrixWorld(true);island.cameraOccluders=[];island.group.traverse(o=>{if(o.isMesh&&!o.material.transparent&&!o.material.isMeshBasicMaterial)island.cameraOccluders.push(o)})}
}
function visibleMesh(o){for(let n=o;n;n=n.parent)if(!n.visible)return false;return true}
function safeOrbitDistance(origin,dir,distance,force=false){
 const c=orbitCache;
 if(!force&&c.valid&&c.mode===mode&&c.island===footIsland&&time>=c.at&&time-c.at<ORBIT_CACHE_AGE&&
    c.origin.distanceToSquared(origin)<=ORBIT_CACHE_POS2&&c.dir.dot(dir)>=ORBIT_CACHE_DOT&&Math.abs(c.distance-distance)<=ORBIT_CACHE_DISTANCE){
  // Reuse very recent hits only; retain a small extra clearance during reuse.
  const drift=Math.sqrt(c.origin.distanceToSquared(origin))+c.distance*Math.sqrt(Math.max(0,2*(1-c.dir.dot(dir))));
  return c.cap<c.distance?Math.min(distance,Math.max(.25,c.cap-drift)):Math.min(distance,c.distance);
 }
 orbitCandidate.length=0;const vx=dir.x*distance,vz=dir.z*distance,l2=vx*vx+vz*vz;
 for(const i of islands){const u=l2>1e-6?clamp(((i.x-origin.x)*vx+(i.z-origin.z)*vz)/l2,0,1):0;const dx=origin.x+vx*u-i.x,dz=origin.z+vz*u-i.z;if(dx*dx+dz*dz>(i.r+1.5)**2)continue;for(const o of i.cameraOccluders)if(visibleMesh(o))orbitCandidate.push(o)}
 let cap=distance;
 if(orbitCandidate.length){
  orbitRay.set(origin,dir);orbitRay.near=.06;orbitRay.far=distance+.35;orbitHits.length=0;orbitRay.intersectObjects(orbitCandidate,false,orbitHits);
  if(orbitHits.length)cap=Math.min(distance,Math.max(.25,orbitHits[0].distance-.35));
 }
 c.valid=true;c.origin.copy(origin);c.dir.copy(dir);c.distance=distance;c.cap=cap;c.at=time;c.mode=mode;c.island=footIsland;
 return cap;
}
function updateCamera(dt,snap=false){
 if(raftBuildOpen){raftBuildCamera();return}
 const portrait=innerWidth/innerHeight<.82,alpha=snap?1:1-Math.exp(-dt*9.5),follow=snap?1:1-Math.exp(-dt*7);
 camYaw=angleWrap(shortestAngleLerp(camYaw,camYawGoal,alpha));camPitch=clamp(camPitch+(camPitchGoal-camPitch)*alpha,CAM_PITCH_MIN,CAM_PITCH_MAX);
 if(shrinePanel==="story"){const a=.27+.08*Math.sin(time*.4)+shrineState.story*.52;cameraAim.set(shrine.x,3.6,shrine.z-38);camera.position.set(shrine.x+Math.sin(a)*15,7+shrineState.story*1.4,shrine.z-38+Math.cos(a)*15);camera.lookAt(cameraAim);camera.updateMatrixWorld(true);sky.position.copy(camera.position);updateClouds(time);return}
 const fast=mode===SAILING?clamp((speed-2.5)/10,0,1):clamp((walkSpeed-4.1)/3.1,0,1);
 const inspect=activeTool===1&&time<inspectUntil&&fast<.25?1:0;inspectBlend+=(inspect-inspectBlend)*(snap?1:1-Math.exp(-dt*5.5));
 const base=(mode===ON_FOOT||raftWalking)?(portrait?10.8:10.0)+fast*1.6:(portrait?14.0:12.7)+fast*2.4+raftDockBonus()*.75;
 const wantDistance=clamp(base*camZoom*(1-.32*inspectBlend),mode===ON_FOOT?2.7:4.0,30);
 camDistance+=(wantDistance-camDistance)*(snap?1:1-Math.exp(-dt*5.5));
 if(mode===ON_FOOT){look.copy(person.position);look.y=person.position.y+1.02+.19*inspectBlend}
 else if(raftWalking){person.getWorldPosition(look);look.y+=1.05}
 else{look.copy(boat.position);look.y=1.65+.35*inspectBlend}
 cameraAim.lerp(look,follow);
 orbitDir.set(Math.sin(camYaw)*Math.cos(camPitch),Math.sin(camPitch),Math.cos(camYaw)*Math.cos(camPitch));
 const cap=safeOrbitDistance(cameraAim,orbitDir,camDistance,snap),recovery=snap?1:1-Math.exp(-dt*4.8);
 // Pull in without ever crossing the blocker; recover more slowly when clear.
 camSafeDistance=cap<camSafeDistance?cap:camSafeDistance+(cap-camSafeDistance)*recovery;
 desiredCam.copy(cameraAim).addScaledVector(orbitDir,camSafeDistance);desiredCam.y=Math.max(1.2,desiredCam.y);
 camera.position.copy(desiredCam);camera.lookAt(cameraAim);camera.updateMatrixWorld(true);sky.position.copy(camera.position);updateClouds(time);
}
function angleWrap(a){return ((a+Math.PI)%TAU+TAU)%TAU-Math.PI}

function animateWorld(){
 waterMat.uniforms.time.value=time;
 const p=actorPosition();ruins.visible=isUnlocked(shrine);shrineDetails.visible=distanceTo(shrine)<155;villageRoot.visible=isUnlocked(village);villageDetails.visible=distanceTo(village)<135;const villageLocal=distanceTo(village)<110;villageNPCs.forEach(o=>{o.g.visible=villageLocal;o.g.rotation.y=villageNear(o.x,o.z,4)?Math.atan2(o.x+village.x-p.x,o.z+village.z-p.z):Math.sin(time*.5+o.k)*.08;o.g.position.y=.94+.025*Math.sin(time*2+o.k)});villageFlames.forEach((o,k)=>{o.scale.y=.7+.25*Math.sin(time*6+k);o.rotation.z=.12*Math.sin(time*3+k)});villageFireLight.intensity=isUnlocked(village)&&villageLocal?nightAmount*13:0;lighthouseLamp.rotation.y=time*.35;lighthouseLight.intensity=hasRecipe()?nightAmount*18:0;beamMat.opacity=.13+nightAmount*.10;volcRoot.visible=isUnlocked(volcano);volcDetails.visible=distanceTo(volcano)<135;lavaStreaks.forEach((q,k)=>{q.o.position.x=q.x+Math.sin(time*.7+k)*1.3;q.o.scale.x=3.3*(.65+.2*Math.sin(time*1.3+k))});volcOres.forEach((o,k)=>{o.g.rotation.y=.15*Math.sin(time*.8+k)});forgeFire.children.forEach((o,k)=>{if(k>0)o.scale.y=.7+.28*Math.sin(time*5+k)});fogRoot.visible=isUnlocked(fogIsland);fogDetails.visible=distanceTo(fogIsland)<130;fogBell.rotation.z=(time<fogRingUntil?.39:hasBrightLantern()?.04:.025)*Math.sin(time*(time<fogRingUntil?5.5:2.1));fogParts.forEach((o,k)=>{o.g.position.y=1.08+.13*Math.sin(time*2+k);o.g.rotation.y=time*.45});ghostBoat.position.y=1.15+.12*Math.sin(time*1.2);shipRoot.visible=isUnlocked(ship);shipDetails.visible=distanceTo(ship)<140;startDetails.visible=distanceTo(ember)<125;cayDetails.visible=distanceTo(cay)<130;
 bridgeSections.forEach((g,k)=>g.visible=distanceTo(cay)<130&&k<questValue(cay,"bridge"));secrets.forEach((n,k)=>n.g.visible=distanceTo(cay)<130&&!caySecrets[k]);
 treeNodes.forEach((n,k)=>{n.g.visible=distanceTo(cay)<130;if(n.marker.visible){n.marker.rotation.y=time*.8;n.marker.position.y=6.25+.18*Math.sin(time*2+k)}});
 for(const i of islands)if(i.mist){i.mist.visible=!isUnlocked(i)||!i.playable?distanceTo(i)<230:false;i.mist.rotation.y=.018*Math.sin(time*.25)}

 for(const l of lootItems){if(l.n>=4&&!isUnlocked(ship)){l.group.visible=false;continue}if(l.active)l.group.visible=true;if(!l.active){if(l.pickupFrom){const u=clamp((time-l.pickupAt)/.42,0,1),p=actorPosition();l.group.position.copy(l.pickupFrom);l.group.position.x+=(p.x-l.pickupFrom.x)*u;l.group.position.z+=(p.z-l.pickupFrom.z)*u;l.group.position.y+=1.25*Math.sin(u*Math.PI);l.group.scale.setScalar(1-u);if(u>=1){l.group.visible=false;l.pickupFrom=null}}continue}l.group.position.set(l.x+Math.sin(time*.22+l.n)*.45,.35+Math.sin(time*1.9+l.n)*.13,l.z+Math.cos(time*.19+l.n)*.45);l.group.rotation.set(Math.sin(time*1.2+l.n)*.07,l.n*.8+Math.sin(time*.4+l.n)*.08,Math.cos(time*1.3+l.n)*.08);l.mark.rotation.y=time*.85}
 glow.material.opacity=(nearCampfire()?.34:.20)+nightAmount*.22+.04*Math.sin(time*3);
 for(let j=0;j<flames.length;j++){const f=flames[j];f.scale.y=.72+.34*Math.sin(time*6.2+j*1.9)+j*.06;f.rotation.z=.13*Math.sin(time*4.1+j);f.position.y=.35+f.scale.y*.36}
 for(let j=0;j<sparks.length;j++){const phase=(time*.52+j*.113)%1;const o=sparks[j];o.position.set(Math.sin(j*4+phase*3)*phase*.65,.6+phase*2.3,Math.cos(j*3+phase*2)*phase*.62);o.scale.setScalar(.064*(1-phase)+.012)}
 runeMat.emissiveIntensity=1.0+.45*Math.sin(time*2.3)+nightAmount*1.35+(adventureDone()?1.1:0);jewel.rotation.y=time*.52;jewel.position.y=2.67+.16*Math.sin(time*1.4);keystone.rotation.y=time*.22;
}
function resize(){camera.aspect=innerWidth/Math.max(1,innerHeight);camera.fov=camera.aspect<.82?64:55;camera.updateProjectionMatrix();renderer.setPixelRatio(Math.min(window.devicePixelRatio,1.5));renderer.setSize(innerWidth,innerHeight);updateCamera(1,true)}

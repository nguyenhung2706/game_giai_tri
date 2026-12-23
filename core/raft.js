
"use strict";

// Raft layout uses integer grid coordinates in the floating group's local XZ plane.
// The original nine foundation tiles, mast, helm, lantern and reward equipment are permanent.
const RAFT_CELL=1.35, RAFT_LIMIT=4, RAFT_MAX=81, RAFT_FLOOR=.61;
const RAFT_NEIGHBORS=[[1,0],[-1,0],[0,1],[0,-1]];
const RAFT_COSTS=Object.freeze({tile:[4,0],crate:[6,0],bed:[8,0],stove:[3,5],table:[10,2],flag:[3,0]});
const RAFT_RESERVED=new Set(["0,0","-1,1","1,-1","1,1"]);
const RAFT_HELM=[.77,.98];
const raftKey=(x,z)=>x+","+z;
const raftCoords=k=>k.split(",").map(Number);
const raftInside=(x,z)=>Number.isInteger(x)&&Number.isInteger(z)&&Math.abs(x)<=RAFT_LIMIT&&Math.abs(z)<=RAFT_LIMIT;
const raftBase=(x,z)=>Math.abs(x)<=1&&Math.abs(z)<=1;
let raftTiles=new Set(),raftItems=new Map(),raftWalking=false,raftRadius=2.95;
let raftGeometryRoot=null,raftBatches=new Map(),raftTransform=null,raftPreview=null,raftPreviewMat=null,raftPreviewArrow=null,raftPreviewParts=[];
let raftWalkVX=0,raftWalkVZ=0;
function newRaftLayout(){const tiles=new Set();for(let z=-1;z<=1;z++)for(let x=-1;x<=1;x++)tiles.add(raftKey(x,z));return {tiles,items:new Map()}}
function raftConnected(tiles,items=null){
 // All structural tiles must be attached; all empty tiles must be reachable from the helm.
 const start=raftKey(1,1),seen=new Set([start]),queue=[start];
 if(!tiles.has(start)||items?.has(start))return false;
 for(let j=0;j<queue.length;j++){const [x,z]=raftCoords(queue[j]);for(const [dx,dz] of RAFT_NEIGHBORS){const k=raftKey(x+dx,z+dz);if(tiles.has(k)&&!seen.has(k)&&!items?.has(k)){seen.add(k);queue.push(k)}}}
 return seen.size===tiles.size-(items?.size||0)
}
function raftLayoutRadius(tiles){
 let r=2.95;for(const k of tiles){const [x,z]=raftCoords(k);r=Math.max(r,Math.hypot((Math.abs(x)+.5)*RAFT_CELL,(Math.abs(z)+.5)*RAFT_CELL)+.07)}return r
}
function raftHullRadius(){return raftRadius}
function raftDockBonus(){return Math.max(0,raftRadius-2.95)}
function raftSerialize(){return {tiles:[...raftTiles].map(raftCoords),items:[...raftItems].map(([k,v])=>[...raftCoords(k),v.kind,v.rot]),walking:raftWalking,position:raftWalking?[person.position.x,person.position.z,person.rotation.y]:null}}
function raftDecode(raw){
 const {tiles,items}=newRaftLayout();
 if(!raw||typeof raw!=="object")return {tiles,items};
 if(Array.isArray(raw.tiles)){
  const pending=new Set();for(const p of raw.tiles.slice(0,RAFT_MAX*2)){if(Array.isArray(p)&&raftInside(p[0],p[1]))pending.add(raftKey(p[0],p[1]))}
  // Accept only tiles connected to the original foundation; reject isolated or out-of-bounds data.
  let changed=true;while(changed&&tiles.size<RAFT_MAX){changed=false;for(const k of pending){const [x,z]=raftCoords(k);if(tiles.has(k)){pending.delete(k);continue}if(RAFT_NEIGHBORS.some(([dx,dz])=>tiles.has(raftKey(x+dx,z+dz)))){tiles.add(k);pending.delete(k);changed=true}}}
 }
 if(Array.isArray(raw.items))for(const p of raw.items.slice(0,RAFT_MAX*2)){
  if(!Array.isArray(p)||!raftInside(p[0],p[1])||typeof p[2]!=="string"||!Object.hasOwn(RAFT_COSTS,p[2])||p[2]==="tile"||!Number.isInteger(p[3])||p[3]<0||p[3]>3)continue;
  const k=raftKey(p[0],p[1]);if(!tiles.has(k)||RAFT_RESERVED.has(k)||items.has(k))continue;
  items.set(k,{kind:p[2],rot:p[3]});if(!raftConnected(tiles,items))items.delete(k);
 }
 return {tiles,items}
}
function raftRestore(raw){const layout=raftDecode(raw);raftTiles=layout.tiles;raftItems=layout.items;raftWalking=false;raftWalkVX=raftWalkVZ=0;raftRebuild()}
function raftReset(){raftRestore(null)}
function raftReturnHelm(){raftWalking=false;raftWalkVX=raftWalkVZ=0;walkSpeed=walkPhase=0;if(mode===SAILING){person.position.set(RAFT_HELM[0],RAFT_FLOOR,RAFT_HELM[1]);person.rotation.set(0,0,0)}}
function raftRestoreWalking(raw){
 if(mode!==SAILING||raw?.walking!==true||!Array.isArray(raw.position))return;
 const [x,z,h]=raw.position;if(!Number.isFinite(x)||!Number.isFinite(z)||!raftCanStand(x,z))return;
 raftWalking=true;person.position.set(x,RAFT_FLOOR,z);person.rotation.set(0,Number.isFinite(h)?angleWrap(h):0,0)
}
function raftCanStand(x,z,tiles=raftTiles,items=raftItems){
 if(!Number.isFinite(x)||!Number.isFinite(z))return false;
 const radius=.17;
 // Test the centre and four edge samples against the connected deck / furniture.
 for(const [dx,dz] of [[0,0],[radius,0],[-radius,0],[0,radius],[0,-radius],[radius*.707,radius*.707],[-radius*.707,radius*.707],[radius*.707,-radius*.707],[-radius*.707,-radius*.707]]){
  const k=raftKey(Math.floor((x+dx)/RAFT_CELL+.5),Math.floor((z+dz)/RAFT_CELL+.5));
  if(!tiles.has(k)||items.has(k))return false
 }
 // Existing permanent crate, barrel, mast and lantern/hook are also solid.
 for(const [cx,cz,hx,hz] of [[-1.28,1.05,.38,.38],[1.25,-1.25,.30,.30],[.15,.14,.12,.12],[-1.65,.7,.1,.13],[-1.17,.70,.15,.15]]){
  const dx=Math.max(0,Math.abs(x-cx)-hx),dz=Math.max(0,Math.abs(z-cz)-hz);if(dx*dx+dz*dz<radius*radius)return false
 }
 return true
}
function raftWalk(dt,wx,wz,strength,boosting){
 const c=Math.cos(yaw),s=Math.sin(yaw),lx=c*wx-s*wz,lz=s*wx+c*wz,goal=strength*(boosting?3.5:2.5),ease=1-Math.exp(-dt*10);
 raftWalkVX+=(lx*goal-raftWalkVX)*ease;raftWalkVZ+=(lz*goal-raftWalkVZ)*ease;
 const p=person.position,x=p.x,z=p.z,nx=x+raftWalkVX*dt,nz=z+raftWalkVZ*dt;
 if(raftCanStand(nx,z))p.x=nx;else raftWalkVX=0;
 if(raftCanStand(p.x,nz))p.z=nz;else raftWalkVZ=0;
 walkSpeed=dt>0?Math.hypot(p.x-x,p.z-z)/dt:0;walkPhase+=walkSpeed*dt*2.5;
 p.y=RAFT_FLOOR+Math.abs(Math.sin(walkPhase))*.045*Math.min(1,walkSpeed);
 if(strength>.025)person.rotation.y=shortestAngleLerp(person.rotation.y,Math.atan2(-lx,-lz),1-Math.exp(-dt*11));
 person.rotation.x=boosting?.045:0;person.rotation.z=.018*Math.sin(walkPhase)*Math.min(1,walkSpeed);
 speed=sailVX=sailVZ=0;wake.visible=false;bank*=Math.exp(-dt*7)
}
function raftInit(){
 raftGeometryRoot=new T.Group();floating.add(raftGeometryRoot);raftTransform=new T.Object3D();
 raftPreviewMat=new T.MeshBasicMaterial({color:0x65e6a1,transparent:true,opacity:.42,depthWrite:false});
 raftPreview=new T.Group();floating.add(raftPreview);
 const marker=mesh(raftPreview,boxGeo,raftPreviewMat,0,.06,0,RAFT_CELL*.94,.12,RAFT_CELL*.94);marker.renderOrder=2;
 raftPreviewArrow=mesh(raftPreview,boxGeo,new T.MeshBasicMaterial({color:0xfff4ce,depthWrite:false}),0,.14,-.46,.12,.04,.24);
 for(let j=0;j<8;j++){const m=mesh(raftPreview,boxGeo,raftPreviewMat);m.visible=false;m.renderOrder=2;raftPreviewParts.push(m)}
 raftPreview.visible=false;raftReset()
}
function raftBatch(color){
 let batch=raftBatches.get(color);if(!batch){const mesh=new T.InstancedMesh(boxGeo,mat(color),RAFT_MAX*12);mesh.count=0;mesh.instanceMatrix.setUsage(T.DynamicDrawUsage);mesh.frustumCulled=false;raftGeometryRoot.add(mesh);batch={mesh,n:0};raftBatches.set(color,batch)}return batch
}
function raftPart(color,x,y,z,w,h,d,rot=0){
 const batch=raftBatch(color);raftTransform.position.set(x,y,z);raftTransform.rotation.set(0,rot,0);raftTransform.scale.set(w,h,d);raftTransform.updateMatrix();batch.mesh.setMatrixAt(batch.n++,raftTransform.matrix)
}
// Part specifications use shared unit boxes; furniture faces -Z when rotation is zero.
const RAFT_MODELS={
 crate:[[0xa16c40,0,.30,0,.85,.60,.83],[0xc8995a,0,.63,0,.94,.10,.92],[0x70492f,-.30,.30,.43,.10,.52,.07],[0x70492f,.30,.30,.43,.10,.52,.07]],
 bed:[[0x855330,0,.15,0,.90,.30,1.12],[0xe1d8b5,0,.34,0,.82,.12,1.04],[0x88baab,0,.43,.12,.80,.09,.72],[0xffedce,0,.43,-.36,.67,.14,.25],[0xa77543,0,.40,-.55,.9,.54,.08]],
 stove:[[0x60666a,0,.23,0,.78,.46,.78],[0x42494c,0,.49,0,.86,.08,.80],[0x34383a,0,.55,0,.55,.045,.55],[0xe7a55d,0,.22,.406,.29,.16,.04],[0x555b5d,.28,.75,-.26,.13,.49,.13]],
 table:[[0xb88755,0,.70,0,1.04,.14,.83],[0x795435,-.40,.32,-.30,.12,.64,.12],[0x795435,.40,.32,-.30,.12,.64,.12],[0x795435,-.40,.32,.30,.12,.64,.12],[0x795435,.40,.32,.30,.12,.64,.12],[0x718081,.26,.81,0,.24,.08,.46],[0xcaad79,-.28,.81,-.08,.28,.10,.35]],
 flag:[[0x896341,0,.11,0,.40,.22,.40],[0xa97944,0,.96,0,.08,1.92,.08],[0x3a9d9d,.32,1.64,0,.61,.40,.035],[0xf8d37e,.32,1.64,.024,.16,.16,.02]]
};
function raftRebuild(){
 raftRadius=raftLayoutRadius(raftTiles);if(!raftGeometryRoot)return;
 for(const b of raftBatches.values())b.n=0;
 for(const k of raftTiles){const [x,z]=raftCoords(k),cx=x*RAFT_CELL,cz=z*RAFT_CELL;
  raftPart(0x805539,cx,.23,cz,1.29,.33,1.29);
  for(let j=0;j<3;j++)raftPart([0xb88355,0xc08a58,0xa36e48][(j+x+z+24)%3],cx,.49,cz+(j-1)*.44,1.31,.22,.425);
 }
 for(const [k,item] of raftItems){const [x,z]=raftCoords(k),a=item.rot*Math.PI/2,c=Math.cos(a),s=Math.sin(a);
  for(const [color,px,py,pz,w,h,d] of RAFT_MODELS[item.kind])raftPart(color,x*RAFT_CELL+c*px+s*pz,.60+py,z*RAFT_CELL-s*px+c*pz,w,h,d,a)
 }
 for(const b of raftBatches.values()){b.mesh.count=b.n;b.mesh.instanceMatrix.needsUpdate=true}
}
function raftValidateEdit(kind,x,z,rot=0){
 if(!raftInside(x,z))return {ok:false,reason:"raftInvalid"};
 const k=raftKey(x,z),has=raftTiles.has(k),item=raftItems.get(k),tiles=new Set(raftTiles),items=new Map(raftItems);
 let cost,refund=false;
 if(kind==="rotate"){
  if(!item||!Number.isInteger(rot)||rot<0||rot>3)return {ok:false,reason:"raftInvalid"};
  if(item.rot===rot)return {ok:false,reason:"raftSameRotation"};
  cost=[0,0];items.set(k,{kind:item.kind,rot})
 }else if(kind==="remove"){
  if(item){cost=RAFT_COSTS[item.kind];items.delete(k)}
  else if(has&&!raftBase(x,z)){cost=RAFT_COSTS.tile;tiles.delete(k);if(!raftConnected(tiles))return {ok:false,reason:"raftDisconnected"}}
  else return {ok:false,reason:has?"raftProtected":"raftInvalid"};
  refund=true
 }else{
  if(!Object.hasOwn(RAFT_COSTS,kind)||!Number.isInteger(rot)||rot<0||rot>3)return {ok:false,reason:"raftInvalid"};
  cost=RAFT_COSTS[kind];
  if(kind==="tile"){
   if(has||tiles.size>=RAFT_MAX||!RAFT_NEIGHBORS.some(([dx,dz])=>tiles.has(raftKey(x+dx,z+dz))))return {ok:false,reason:"raftAttach"};
   tiles.add(k);const r=raftLayoutRadius(tiles);
   if(r>raftRadius+.001&&islands.some(i=>boatDistance(i)<i.r+r+.03))return {ok:false,reason:"raftShore"}
  }else{
   if(!has||item||RAFT_RESERVED.has(k))return {ok:false,reason:"raftOccupied"};
   items.set(k,{kind,rot})
  }
 }
 if(!raftConnected(tiles,items))return {ok:false,reason:"raftBlocked"};
 if(raftWalking&&!raftCanStand(person.position.x,person.position.z,tiles,items))return {ok:false,reason:"raftStand"};
 if(!refund&&(wood<cost[0]||stone<cost[1]))return {ok:false,reason:"raftFunds",cost};
 return {ok:true,tiles,items,cost,refund}
}
function raftCommitEdit(kind,x,z,rot){
 if(mode!==SAILING||!raftBuildOpen||completed)return false;
 const result=raftValidateEdit(kind,x,z,rot);if(!result.ok)return false;
 const sign=result.refund?1:-1;wood+=sign*result.cost[0];stone+=sign*result.cost[1];
 raftTiles=result.tiles;raftItems=result.items;raftRebuild();sound("pickup");saveGame();updateHUD();return true
}

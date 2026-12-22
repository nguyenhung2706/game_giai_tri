"use strict";

// Shipwreck Island — geometry, puzzles, local state and interactions.
let shipRoot,shipDetails,shipWalls,shipCrates,shipPieces,footprints,shipSecrets,shipDark,shipWood,shipGold,shipWet,shipSand,SHIP_TRACKS,SHIP_CROSS,SHIP_PLANKS,SHIP_PLANK_GRACE_X,SHIP_PLANK_GRACE_Z,SHIP_DIG,torn,shipDoor,shipKeyGroup,keyRing,coveWater,coveFoam,lean,digHole,treasureChest,bottle,bottleBody,tinyChest,shipRow,mapButton;
function shipOnPlank(x,z){return SHIP_PLANKS.some(p=>Math.abs(x-p.x)<=p.w/2+SHIP_PLANK_GRACE_X&&Math.abs(z-p.z)<=p.d/2+SHIP_PLANK_GRACE_Z)}
function shipInGap(x,z){return x>SHIP_CROSS.x0&&x<SHIP_CROSS.x1&&z>SHIP_CROSS.z0&&z<SHIP_CROSS.z1}
function shipAtSouthEntry(x,z){return z>=SHIP_CROSS.z1&&z<=-3&&Math.abs(x-SHIP_PLANKS[0].x)<=SHIP_PLANKS[0].w/2+SHIP_PLANK_GRACE_X}
function shipWall(x,z,w,d,h=2.65,y=.94+h/2){const o=box(shipDetails,shipDark,x,y,z,w,h,d);shipWalls.push({x,z,w,d});return o}
function shipCrate(x,z,k){const g=new T.Group();shipRoot.add(g);g.position.set(x,.94,z);
 for(let j=0;j<3;j++){box(g,shipWood,(j-1)*2.2,.83,0,2.1,1.65,2.0);for(const dz of [-1.03,1.03])for(const y of [.25,1.36])box(g,shipGold,(j-1)*2.2,y,dz,2.12,.15,.1)}
 shipCrates.push({g,x,z,parkX:x-12,parkZ:z,k});}
function shipPaper(x,z){const g=new T.Group();shipRoot.add(g);g.position.set(x,1.16,z);const meshP=box(g,mat(0xffe6a1,{emissive:0xcba052,emissiveIntensity:.2}),0,0,0,.95,.13,.72);meshP.rotation.y=.25;box(g,shipDark,0,.075,0,.55,.025,.09);mesh(g,icoGeo,mat(0xffd06a,{emissive:0xb37923,emissiveIntensity:.7}),0,1.2,0,.16,.27,.16);shipPieces.push({g,x,z});}
function shipPoint(x,z,y,key,visible){const label=document.createElement("div");label.className="world-label quest-point";labelRoot.append(label);questPoints.push({x:ship.x+x,z:ship.z+z,y,key,visible:()=>isUnlocked(ship)&&visible(),label})}
function initShipwreck(){
shipRoot=ship.group;
shipDetails=new T.Group();
shipRoot.add(shipDetails);
shipWalls=[];
shipCrates=[];
shipPieces=[];
footprints=[];
shipSecrets=[];
shipDark=mat(0x624a36);
shipWood=mat(0xa7764e);
shipGold=mat(0xdfb477);
shipWet=mat(0x248f95);
shipSand=mat(0xd5b579);
SHIP_TRACKS=[[18,-9],[25,-13],[30,-19],[22,-26],[12,-31]];
SHIP_CROSS={x0:-33,x1:-15,z0:-15,z1:-7};
SHIP_PLANKS=[{x:-25,z:-6.8,w:3.0,d:4.2},{x:-24,z:-10.2,w:3.0,d:4.4},{x:-23,z:-13.6,w:3.0,d:4.4},{x:-23,z:-16.2,w:3.0,d:3.0}];
SHIP_PLANK_GRACE_X=.22;
SHIP_PLANK_GRACE_Z=.18;
SHIP_DIG={x:-13,z:-27};
for(let j=0;j<9;j++){log(shipDetails,-8+j*2,.92,31+(j%3)*2,between(1.4,3.1),between(-1,1),0xa47750)}
shipWall(-21,21.5,.55,13,2.1);
shipWall(-13,21.5,.55,13,2.1);
shipWall(-17,15,8.5,.55,2.1);
shipCrate(-17,25,0);
shipCrate(-17,19.8,1);
shipPaper(-17,16.8);
for(let j=0;j<28;j++)box(shipDetails,j%3?shipWood:shipGold,7,1.02,11.7-j*.85,10,.18,.8);
for(const x of [1.8,12.2]){
 shipWall(x,0,.55,24,3.8);
 for(let j=0;j<8;j++)box(shipDetails,shipWood,x,3.1,-5+j*2.2,.7,2.3,.18);
}
shipWall(7,-12,10.8,.65,3.8);
for(const x of [2.2,11.8])for(let j=0;j<4;j++){const rib=box(shipDetails,shipGold,x,2.4,-9+j*5,.7,3.0,.45);rib.rotation.z=x<7?.18:-.18}
segment(shipDetails,shipDark,[7,1,4],[9,8.8,3],.28);
segment(shipDetails,shipGold,[6,6.8,3],[13,5.8,3],.15);
torn=box(shipDetails,mat(0xdcc7a0),10,6.5,3.1,4.1,2.15,.09);
torn.rotation.z=-.25;
shipWall(3.45,-6.6,3.2,.55,3);
shipWall(10.55,-6.6,3.2,.55,3);
shipDoor=box(shipRoot,shipGold,7,2.45,-6.6,3.9,3,.5);
shipPaper(7,-10);
for(let j=0;j<5;j++){const x=23+j%2*3,z=9+Math.floor(j/2)*2; cylinder(shipDetails,shipWood,x,1.5,z,.7,1.1);for(const y of [1.15,1.85])cylinder(shipDetails,shipDark,x,y,z,.73,.10)}
shipKeyGroup=new T.Group();
shipRoot.add(shipKeyGroup);
shipKeyGroup.position.set(26,1.18,14);
keyRing=mesh(shipKeyGroup,new T.TorusGeometry(.22,.065,5,12),mat(0xf5cf59,{emissive:0xa67718,emissiveIntensity:.45}),0,.03,0);
keyRing.rotation.x=-Math.PI/2;
box(shipKeyGroup,shipGold,0,.02,.36,.12,.10,.5);
box(shipKeyGroup,shipGold,.12,.02,.55,.24,.10,.12);
box(shipDetails,shipWet,-24,.966,-11,18,.045,8);
for(const z of [-15.25,-6.75])box(shipDetails,shipDark,-24,.99,z,18,.18,.26);
for(const pl of SHIP_PLANKS){box(shipDetails,shipGold,pl.x,1.11,pl.z,pl.w,.22,pl.d);for(let j=0;j<3;j++)box(shipDetails,shipWood,pl.x,1.23,pl.z+(j-1)*pl.d/3,pl.w,.035,.07)}
shipPaper(-23,-19);
for(let j=0;j<24;j++){const a=between(0,TAU),rad=between(12,36),x=Math.cos(a)*rad,z=Math.sin(a)*rad;if(x<15||z>7||SHIP_TRACKS.some(([tx,tz])=>Math.hypot(x-tx,z-tz)<3))continue;palm(shipDetails,x,z,between(.85,1.55))}
for(let j=0;j<18;j++){const x=between(12,32),z=between(-28,-8);if(Math.hypot(x,z)<39&&!SHIP_TRACKS.some(([tx,tz])=>Math.hypot(x-tx,z-tz)<2))tuft(shipDetails,x,z,1.6)}
for(const [x,z] of SHIP_TRACKS){const g=new T.Group();shipRoot.add(g);g.position.set(x,.99,z);for(const side of [-1,1]){const print=mesh(g,icoGeo,mat(0x927654),side*.24,.015,side*.34,.20,.035,.40);print.rotation.y=-.35}footprints.push({g,x,z})}
shipPaper(12,-31);
coveWater=mesh(shipDetails,new T.CircleGeometry(7.5,24),mat(0x43b3b0),-29,.98,-28);
coveWater.rotation.x=-Math.PI/2;
coveWater.scale.set(1,.83,1);
coveFoam=mesh(shipDetails,new T.RingGeometry(6.9,7.4,26),shoreMat,-29,1.001,-28);
coveFoam.rotation.x=-Math.PI/2;
coveFoam.scale.set(1,.83,1);
for(const [x,z] of [[-20,-31],[-22,-27],[-20,-23]])rock(shipDetails,x,1.8,z,1.9,0x879092);
lean=new T.Group();
shipDetails.add(lean);
lean.position.set(-16,.12,-27);
palm(lean,0,0,1.45);
lean.rotation.z=-.24;
for(const [x,z] of [[-30,-26],[-28,-30],[-23,-33],[-8,-34],[-30,-19]]){rock(shipDetails,x,1.12,z,1.3,0x9ca89b);palm(shipDetails,x+1,z,1.05)}
digHole=mesh(shipRoot,new T.CircleGeometry(1.1,18),mat(0x886746),SHIP_DIG.x,.982,SHIP_DIG.z);
digHole.rotation.x=-Math.PI/2;
digHole.visible=false;
treasureChest=new T.Group();
shipRoot.add(treasureChest);
treasureChest.position.set(SHIP_DIG.x,1.05,SHIP_DIG.z);
box(treasureChest,shipWood,0,.5,0,1.7,1,1.1);
box(treasureChest,shipGold,0,1,0,1.82,.19,1.2);
box(treasureChest,shipGold,0,.55,.58,.23,.24,.1);
treasureChest.visible=false;
bottle=new T.Group();
shipRoot.add(bottle);
bottle.position.set(31,.95,24);
bottleBody=cylinder(bottle,mat(0x63bcb0),0,.23,0,.16,.46);
bottleBody.rotation.z=.7;
cylinder(bottle,shipGold,-.22,.47,0,.1,.15).rotation.z=.7;
shipSecrets.push({g:bottle,x:31,z:24});
tinyChest=new T.Group();
shipRoot.add(tinyChest);
tinyChest.position.set(-31,.95,1);
box(tinyChest,shipWood,0,.37,0,1.05,.74,.75);
box(tinyChest,shipGold,0,.75,0,1.1,.12,.8);
box(tinyChest,shipGold,0,.4,.4,.15,.2,.08);
shipSecrets.push({g:tinyChest,x:-31,z:1});
shipPoint(0,39,3,"shipLanding",()=>mode===SAILING);
shipPoint(-17,27,3.6,"shipDebris",()=>!shipState.pieces[0]);
shipPoint(7,2,8,"shipWreck",()=>!shipState.pieces[1]);
shipPoint(7,-6.6,4.8,"shipDoorLabel",()=>!shipState.door&&shipOnFoot());
shipPoint(26,14,2.7,"shipKeyLabel",()=>!shipState.key&&!shipState.pieces[1]);
shipPoint(-24,-5,3,"shipCrossing",()=>!shipState.pieces[2]);
shipPoint(18,-9,3,"shipTrackStart",()=>!shipState.pieces[3]&&shipState.track===0);
shipPoint(12,-31,3,"shipJungle",()=>!shipState.pieces[3]&&shipState.track===SHIP_TRACKS.length);
shipRow=document.createElement("span");
$("journal").append(shipRow);
mapButton=document.createElement("button");
mapButton.id="mapButton";
mapButton.type="button";
mapButton.hidden=true;
$("journal").append(mapButton);
}

let shipState,shipMapOpen=false,mapSelected=-1,shipFallAt=0,shipDigAt=0;
function newShipState(){return {crates:[false,false],key:false,door:false,crossed:false,track:0,pieces:[false,false,false,false],order:[2,0,3,1],secrets:[false,false]}}
function hasHook(){return islandComplete(ship)}
function shipOnFoot(){return mode===ON_FOOT&&footIsland===ship}
function shipNear(x,z,r=3){return shipOnFoot()&&Math.hypot(person.position.x-ship.x-x,person.position.z-ship.z-z)<=r}
function shipMapReady(){return questComplete(ship,"pieces")}
function shipQuestHint(){const k=shipState.pieces.findIndex(x=>!x);if(k===0)return shipState.crates.every(Boolean)?t("shipHintPiece"):t("shipHintCrates",{n:shipState.crates.filter(Boolean).length});if(k===1)return t(!shipState.key?"shipHintKey":!shipState.door?"shipHintCabin":"shipHintPiece");if(k===2)return t(shipState.crossed?"shipHintPiece":"shipHintCross");if(k===3)return shipState.track<SHIP_TRACKS.length?t("shipHintTrail",{n:shipState.track}):t("shipHintPiece");return ""}
function openShipMap(){if(shrinePanel)return;if(!shipMapReady()||!shipOnFoot()){toast("shipMapMissing");return}clearInput();cancelFishing();closeCraft();shipMapOpen=true;mapSelected=-1;$("shipMapModal").classList.add("open");renderShipMap()}
function closeShipMap(){shipMapOpen=false;mapSelected=-1;$("shipMapModal").classList.remove("open");clearInput();if(typeof renderer!=="undefined")renderer.domElement.focus?.()}
function renderShipMap(){const solved=questComplete(ship,"map"),art=["🪨 🌴","🌳 🌿","📦 ⚓","⛵ 🪵"];
 $("mapTitle").textContent=t("shipMapTitle");$("mapHelp").textContent=t(solved?"shipMapView":mapSelected>=0?"shipTileSelect":"shipMapHelp");$("mapNorth").textContent=t("shipMapNorth");$("mapClose").textContent=t("shipMapClose");$("mapClue").hidden=!solved;$("mapClue").textContent=t("shipClue");
 for(let j=0;j<4;j++){const n=shipState.order[j],b=$("mapTile"+j);b.setAttribute("data-piece",String(n));b.setAttribute("aria-label",t("shipPuzzleLabel",{n:j+1})+" · "+t("shipTile"+n));b.classList.toggle("selected",j===mapSelected);b.disabled=solved;$("mapArt"+j).textContent=art[n];$("mapText"+j).textContent=t("shipTile"+n)}
}
function swapMapTile(j){if(!shipMapOpen||questComplete(ship,"map"))return;if(mapSelected<0){mapSelected=j;renderShipMap();return}if(mapSelected!==j){const a=shipState.order;[a[mapSelected],a[j]]=[a[j],a[mapSelected]]}mapSelected=-1;
 if(shipState.order.every((n,i)=>n===i)){progress.shipwreck.map=1;sound("rune");toast("shipMapSolved")}
 renderShipMap();updateQuestVisuals();updateHUD();saveGame();
}

function initShipwreckEvents(){
mapButton.addEventListener("click",openShipMap);$("mapClose").addEventListener("click",closeShipMap);for(let j=0;j<4;j++)$("mapTile"+j).addEventListener("click",()=>swapMapTile(j));
}

function updateShipVisuals(){
 shipRoot.visible=isUnlocked(ship);for(const l of lootItems)if(l.n>=4)l.group.visible=isUnlocked(ship)&&l.active;if(ship.mist)ship.mist.visible=!isUnlocked(ship);
 shipCrates.forEach((o,k)=>{o.g.position.x=shipState.crates[k]?o.parkX:o.x;o.g.position.z=shipState.crates[k]?o.parkZ:o.z});
 shipKeyGroup.visible=!shipState.key;shipDoor.visible=!shipState.door;
 shipPieces.forEach((p,k)=>p.g.visible=!shipState.pieces[k]&&(k!==0||shipState.crates.every(Boolean))&&(k!==1||shipState.door)&&(k!==2||shipState.crossed)&&(k!==3||shipState.track===SHIP_TRACKS.length));
 footprints.forEach((n,k)=>n.g.visible=k<=shipState.track&&!shipState.pieces[3]);
 shipSecrets.forEach((n,k)=>n.g.visible=!shipState.secrets[k]);
 digHole.visible=questValue(ship,"treasure")>0;treasureChest.visible=hasHook();hookVisual.visible=hasHook();
}
function shipContext(){
 if(!shipOnFoot())return "";
 if(!shipState.crates[0]&&shipNear(shipCrates[0].x,shipCrates[0].z,3.8)||shipState.crates[0]&&!shipState.crates[1]&&shipNear(shipCrates[1].x,shipCrates[1].z,3.8))return "shipCrate";
 if(!shipState.key&&shipNear(26,14,3.0))return "shipKey";
 if(!shipState.door&&shipNear(7,-6.6,3.3))return shipState.key?"shipDoor":"shipDoorNeed";
 if(shipPieces.some((p,k)=>p.g.visible&&shipNear(p.x,p.z,2.8)))return "shipPiece";
 if(!shipState.pieces[2]&&!shipState.crossed&&shipNear(-25,-3.8,3))return "shipPlank";
 if(!shipState.pieces[3]&&shipState.track<SHIP_TRACKS.length&&shipNear(...SHIP_TRACKS[shipState.track],2.8))return "shipTrack";
 if(!shipState.secrets[0]&&shipNear(shipSecrets[0].x,shipSecrets[0].z,2.8))return "shipBottle";
 if(!shipState.secrets[1]&&shipNear(shipSecrets[1].x,shipSecrets[1].z,2.8))return shipState.key?"shipChest":"shipChestLocked";
 if(shipMapReady()&&!questComplete(ship,"map"))return "shipMapRead";
 if(questComplete(ship,"map")&&!hasHook()&&!(activeTool===3&&nearWater())&&!closestLoot())return "shipDig";
 return "";
}
function shipInteract(m){
 if(m==="shipCrate"){const k=shipState.crates[0]?1:0;shipState.crates[k]=true;sound("chop");toast("shipCrateDone",{n:k+1})}
 else if(m==="shipKey"){shipState.key=true;sound("pickup");toast("shipKeyFound")}
 else if(m==="shipDoor"){shipState.door=true;sound("chop");toast("shipDoorOpen")}
 else if(m==="shipDoorNeed"){toast("shipKeyHint");return}
 else if(m==="shipPiece"){const k=shipPieces.findIndex((p,k)=>p.g.visible&&!shipState.pieces[k]&&shipNear(p.x,p.z,2.8));if(k<0)return;shipState.pieces[k]=true;progress.shipwreck.pieces=shipState.pieces.filter(Boolean).length;sound("pickup");toast("shipPieceFound",{n:progress.shipwreck.pieces})}
 else if(m==="shipPlank"){toast("shipPlankHint");return}
 else if(m==="shipTrack"){shipState.track++;sound("pickup");toast("shipTrackFound",{n:shipState.track,total:SHIP_TRACKS.length})}
 else if(m==="shipMapRead"){openShipMap();return}
 else if(m==="shipDig"){if(!shipNear(SHIP_DIG.x,SHIP_DIG.z,2.1)){toast("shipWrong");return}if(time<shipDigAt)return;shipDigAt=time+.65;chopUntil=time+.6;progress.shipwreck.treasure++;sound("chop");toast(hasHook()?"shipDone":"shipDigHit",{n:progress.shipwreck.treasure});if(hasHook())sound("rune")}
 else if(m==="shipBottle"){shipState.secrets[0]=true;fish++;toast("shipBottleText");sound("pickup")}
 else if(m==="shipChestLocked"){toast("shipChestHint");return}
 else if(m==="shipChest"){shipState.secrets[1]=true;wood+=3;stone+=3;toast("shipChestFound");sound("pickup")}
 updateQuestVisuals();updateHUD();saveGame();
}
function shipCollision(previousX,previousZ){
 const x=person.position.x-ship.x,z=person.position.z-ship.z,px=previousX-ship.x,pz=previousZ-ship.z;
 const solids=shipWalls.concat(shipCrates.filter((o,k)=>!shipState.crates[k]).map(o=>({x:o.x,z:o.z,w:7.0,d:2.1})),shipState.door?[]:[{x:7,z:-6.6,w:3.9,d:.5}]);
 let nx=x,nz=z;
 for(const o of solids){const wx=o.w/2+.33,wz=o.d/2+.33;if(Math.abs(nx-o.x)<wx&&Math.abs(nz-o.z)<wz){if(Math.abs(px-o.x)>=wx){nx=px;footVX=0}else if(Math.abs(pz-o.z)>=wz){nz=pz;footVZ=0}else{const ex=wx-Math.abs(nx-o.x),ez=wz-Math.abs(nz-o.z);if(ex<ez){nx=o.x+(nx>=o.x?wx:-wx);footVX=0}else{nz=o.z+(nz>=o.z?wz:-wz);footVZ=0}}}}
 const inGap=shipInGap(nx,nz),onPlank=shipOnPlank(nx,nz),atEntry=shipAtSouthEntry(nx,nz);
 if(inGap&&!onPlank){
  const south=pz>=-11;person.position.x=ship.x+(south?-25:-23);person.position.z=ship.z+(south?-5.1:-17.5);footVX=footVZ=0;shipCrossRun=false;
  if(time>=shipFallAt){shipFallAt=time+1;toast("shipFall");sound("splash")}return;
 }
 // Arm only at the southern entrance. Across overlapping segments, keep the run
 // while supported, and disarm on a side exit, a fall, or retreat off the entry.
 if(atEntry&&!shipState.crossed)shipCrossRun=true;
 else if(shipCrossRun){
  if(pz>SHIP_CROSS.z0&&nz<=SHIP_CROSS.z0&&onPlank&&shipInGap(px,pz)&&shipOnPlank(px,pz)){
   if(!shipState.crossed){shipState.crossed=true;updateQuestVisuals();saveGame();sound("pickup")}
   shipCrossRun=false;
  }else if(!inGap||!onPlank)shipCrossRun=false;
 }
 person.position.x=ship.x+nx;person.position.z=ship.z+nz;
}
let shipCrossRun=false;

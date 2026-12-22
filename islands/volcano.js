"use strict";

// Volcano Island — geometry, puzzles, local state and interactions.
let volcRoot,volcDetails,VOLC_CP,VOLC_RIVER,VOLC_STONES,VOLC_CAVE,VOLC_ORES,VOLC_GATE_ORDER,VOLC_SYMBOLS,VOLC_SYMBOL_KEYS,VOLC_CARVES,VOLC_GATES,VOLC_FORGE,VOLC_CHANNELS,volcWalls,volcStones,volcOres,volcCarvings,volcGates,volcSecrets,volcHardwoods,volcFlows,basalt,obsidian,volcRim,caveStone,lavaMat,lavaGlowMat,stoneSafeMat,stoneTopMat,lavaStreaks,forgeScene,forgeFire,spring,pool,journal,volcRow,volcOrderRow,volcTiming,volcReward;
function volcWall(x,z,w,d,h=2.9){box(volcDetails,caveStone,x,.92+h/2,z,w,h,d);volcWalls.push({x,z,w,d})}
function volcPoint(x,z,y,key,visible,symbol=null){const label=document.createElement("div");label.className="world-label quest-point";labelRoot.append(label);questPoints.push({x:volcano.x+x,z:volcano.z+z,y,key,visible:()=>isUnlocked(volcano)&&visible(),label,fogSymbol:symbol,fogPoint:true})}
function initVolcano(){
volcRoot=volcano.group;
volcDetails=new T.Group();
volcRoot.add(volcDetails);
VOLC_CP=[[0,39],[0,7.8],[0,-3.5],[0,-15.4]];
VOLC_RIVER={z0:-12.5,z1:5,x0:-44,x1:44};
VOLC_STONES=[{x:0,z:3.4,r:2.35,offset:0},{x:.25,z:.4,r:2.35,offset:0},{x:-.25,z:-7.5,r:2.45,offset:5.3},{x:0,z:-10.5,r:2.45,offset:5.3}];
VOLC_CAVE={x0:-32,x1:-12,z0:-34,z1:-17};
VOLC_ORES=[[-26,-21],[-17,-25],[-24,-31]];
VOLC_GATE_ORDER=[1,2,0];
VOLC_SYMBOLS=["△","○","◇"];
VOLC_SYMBOL_KEYS=["volcTriangle","volcCircle","volcDiamond"];
VOLC_CARVES=[{x:-11,z:-19,symbol:1},{x:15,z:-17,symbol:2},{x:25,z:-29,symbol:0}];
VOLC_GATES=[{x:-8,z:-26,symbol:0},{x:13,z:-25,symbol:1},{x:28,z:-16,symbol:2}];
VOLC_FORGE=[1,-33];
VOLC_CHANNELS=[{x:34,z:-9,w:2.4,d:12},{x:30,z:-22,w:2.4,d:14},{x:20,z:-33,w:17,d:2.4}];
volcWalls=[];
volcStones=[];
volcOres=[];
volcCarvings=[];
volcGates=[];
volcSecrets=[];
volcHardwoods=[];
volcFlows=[];
basalt=mat(0x34343c);
obsidian=mat(0x292b37);
volcRim=mat(0x6a5850);
caveStone=mat(0x343239);
lavaMat=new T.MeshBasicMaterial({color:0xe85c25});
lavaGlowMat=new T.MeshBasicMaterial({color:0xffb642});
stoneSafeMat=mat(0x667b6e);
stoneTopMat=mat(0x333952);
box(volcDetails,lavaMat,0,.98,-3.75,88,.045,17.5);
lavaStreaks=[];
for(let j=0;j<12;j++){const x=-38+j*6.8,z=-10+(j%4)*4.0;const o=box(volcRoot,lavaGlowMat,x,1.011,z,3.3,.025,.17);lavaStreaks.push({o,x,z})}
for(const z of [-12.8,5.25])box(volcDetails,volcRim,0,1.04,z,88,.15,.5);
cylinder(volcDetails,basalt,0,1.04,-3.5,3.18,.45);
for(let k=0;k<VOLC_CP.length;k++){const [x,z]=VOLC_CP[k];const ring=mesh(volcDetails,new T.RingGeometry(1.16,1.45,24),mat(0x87d8b7,{emissive:0x4ebd92,emissiveIntensity:.55,side:T.DoubleSide}),x,k===2?1.30:1.0,z);ring.rotation.x=-Math.PI/2;for(const dx of [-1.3,1.3]){cylinder(volcDetails,basalt,x+dx,1.36,z,.18,.73);mesh(volcDetails,icoGeo,mat(0x9de1bf,{emissive:0x4dbd87,emissiveIntensity:.72}),x+dx,1.85,z,.19,.22,.19)}}
for(const q of VOLC_STONES){const g=new T.Group();volcRoot.add(g);g.position.set(q.x,1.04,q.z);cylinder(g,stoneSafeMat,0,0,0,q.r,.50);cylinder(g,stoneTopMat,0,.27,0,q.r*.87,.09);
 const m=new T.MeshBasicMaterial({color:0x89f4aa,transparent:true,opacity:.95,side:T.DoubleSide});const ring=mesh(g,new T.RingGeometry(q.r*.72,q.r*.92,24),m,0,.33,0);ring.rotation.x=-Math.PI/2;const signal=mesh(g,icoGeo,m,0,1.25,0,.22,.38,.22);volcStones.push({...q,g,m,signal})}
for(let j=0;j<18;j++){const x=between(-34,34),z=between(11,34);if(Math.hypot(x,z)>41||Math.abs(x)<4)continue;const size=between(.8,2.1);const spire=mesh(volcDetails,coneGeo,j%2?obsidian:basalt,x,.94+size*1.25,z,size*.65,size*2.5,size*.65);spire.rotation.z=between(-.18,.18)}
for(const [x,z] of [[-25,23],[-14,18],[13,23],[28,20],[-31,14],[31,8]]){rock(volcDetails,x,1.1,z,1.45,0x484651);rock(volcDetails,x+1.4,1,z+1,1.0,0x30313c)}
box(volcDetails,mat(0x28262f),-22,.966,-25.5,20,.075,17);
volcWall(-32,-25.5,.9,17,3.5);
volcWall(-12,-25.5,.9,17,3.5);
volcWall(-22,-34,20,.9,3.7);
volcWall(-28,-17,8,.9,3.4);
volcWall(-16,-17,8,.9,3.4);
for(const [x,z] of [[-30,-32],[-31,-21],[-13,-32],[-13,-19],[-27,-33],[-17,-33]]){const cr=mesh(volcDetails,coneGeo,obsidian,x,3,z,2.0,5,2.0);cr.rotation.z=between(-.2,.2)}
box(volcDetails,caveStone,-22,4.2,-17,7,.6,1.8);
for(const [x,z] of VOLC_ORES){const g=new T.Group();volcRoot.add(g);g.position.set(x,1.05,z);rock(g,0,.2,0,.7,0x464750);for(let j=0;j<3;j++){const o=mesh(g,icoGeo,mat(0x92d8f8,{emissive:0x3d94ce,emissiveIntensity:1.0}),j*.29-.29,.52+j*.15,0,.27,.72,.27);o.rotation.z=(j-1)*.26}volcOres.push({g,x,z})}
VOLC_CARVES.forEach((q,k)=>{const g=new T.Group();volcRoot.add(g);g.position.set(q.x,.94,q.z);box(g,basalt,0,.23,0,1.5,.46,1.4);box(g,volcRim,0,1.15,0,1.35,1.8,.4);volcCarvings.push({...q,g,k})});
VOLC_GATES.forEach((q,k)=>{const g=new T.Group();volcRoot.add(g);g.position.set(q.x,.94,q.z);for(const x of [-1.15,1.15])box(g,basalt,x,1.35,0,.55,2.7,.8);box(g,volcRim,0,2.8,0,2.9,.42,.9);const slab=box(g,volcRim,0,1.23,0,1.6,2.2,.42);const gem=mesh(g,icoGeo,mat(0xffc478,{emissive:0xc57a28,emissiveIntensity:.65}),0,3.15,0,.27,.3,.27);volcGates.push({...q,g,slab,gem,k})});
VOLC_CHANNELS.forEach((q,k)=>{box(volcDetails,basalt,q.x,.99,q.z,q.w+.6,.14,q.d+.6);const g=box(volcRoot,lavaGlowMat,q.x,1.08,q.z,q.w,.05,q.d);g.visible=false;volcFlows.push(g)});
forgeScene=new T.Group();
volcDetails.add(forgeScene);
forgeScene.position.set(1,.94,-33);
cylinder(forgeScene,basalt,0,.12,0,4.6,.25);
box(forgeScene,volcRim,0,.62,0,2.3,1.0,1.5);
box(forgeScene,mat(0x5f696d),0,1.22,0,2.2,.35,1.1);
box(forgeScene,mat(0x5f696d),-.95,1.36,0,.80,.22,.70);
for(const x of [-3.2,3.2])box(forgeScene,basalt,x,1.55,-2.2,.8,3.0,.9);
box(forgeScene,volcRim,0,3.05,-2.2,7.0,.35,.9);
forgeFire=new T.Group();
volcRoot.add(forgeFire);
forgeFire.position.set(1,1.12,-35.3);
cylinder(forgeFire,basalt,0,.25,0,1.40,.45);
for(let j=0;j<3;j++)mesh(forgeFire,coneGeo,lavaGlowMat,(j-1)*.3,.78,0,.34,.95,.34);
forgeFire.visible=false;
for(const [x,z] of [[-4,-39],[2,-41],[8,-37]]){const o=mesh(volcDetails,coneGeo,basalt,x,2.5,z,3.5,5.0,3.5);o.rotation.z=between(-.14,.14)}
spring=new T.Group();
volcRoot.add(spring);
spring.position.set(-29,.94,25);
pool=mesh(spring,new T.CircleGeometry(3,24),mat(0x49a7a0,{emissive:0x2d716d,emissiveIntensity:.18}),0,.06,0);
pool.rotation.x=-Math.PI/2;
for(let j=0;j<9;j++){const a=j*TAU/9;rock(spring,Math.cos(a)*3.1,.23,Math.sin(a)*3.1,.65,0x686b6c)}
volcSecrets.push({g:spring,x:-29,z:25});
journal=new T.Group();
volcRoot.add(journal);
journal.position.set(-29,1.02,-29);
box(journal,mat(0xb38156),0,.07,0,.62,.15,.84);
box(journal,mat(0xe5cf9b),0,.15,0,.55,.04,.72);
volcSecrets.push({g:journal,x:-29,z:-29});
for(const [x,z] of [[-10,28],[18,29],[31,17]]){const g=new T.Group();volcRoot.add(g);g.position.set(x,.9,z);log(g,0,.33,0,2.4,.3,0x69513f);rock(g,0,.1,0,.93,0x41424b);volcHardwoods.push({g,x,z})}
volcPoint(0,39,3,"volcBeach",()=>mode===SAILING);
volcPoint(0,7.8,3.0,"volcValley",()=>!questComplete(volcano,"lava"));
VOLC_STONES.forEach((q,k)=>volcPoint(q.x,q.z,2.4,"volcStone",()=>volcOnFoot()&&!questComplete(volcano,"gates"),()=>{const a=volcStoneStatus(k);return t(a.warn?"volcWarning":a.safe?"volcReady":"volcSunk")}));
volcPoint(-22,-16,4.6,"volcCave",()=>questComplete(volcano,"lava")&&!questComplete(volcano,"ore"));
VOLC_ORES.forEach(([x,z],k)=>volcPoint(x,z,2.6,"volcOreMarker",()=>questComplete(volcano,"lava")&&!volcState.ores[k]));
VOLC_CARVES.forEach((q,k)=>volcPoint(q.x,q.z,3.4,"volcCarving",()=>questComplete(volcano,"ore")&&!volcState.clues[k],()=>String(k+1)+" · "+VOLC_SYMBOLS[q.symbol]));
VOLC_GATES.forEach(q=>volcPoint(q.x,q.z,4.4,"volcGateMarker",()=>questComplete(volcano,"ore")&&!questComplete(volcano,"gates"),()=>VOLC_SYMBOLS[q.symbol]));
volcPoint(1,-33,4.5,"volcCrater",()=>questComplete(volcano,"gates")&&!hasBetterAxe());
volcRow=document.createElement("span");
volcRow.id="volcRow";
volcRow.hidden=true;
$("journal").append(volcRow);
volcOrderRow=document.createElement("span");
volcOrderRow.id="volcOrder";
volcOrderRow.hidden=true;
$("journal").append(volcOrderRow);
volcTiming=document.createElement("span");
volcTiming.id="volcTiming";
volcTiming.hidden=true;
$("journal").append(volcTiming);
volcReward=document.createElement("span");
volcReward.id="volcReward";
volcReward.hidden=true;
$("journal").append(volcReward);
}

let volcState,forgeOpen=false,forgeStart=0,forgeLastPass=-1,forgeFeedbackKey="",volcCaveBlend=0,volcFallAt=0;
function newVolcState(){return {checkpoint:0,crossedMid:false,ores:[false,false,false],clues:[false,false,false],secrets:[false,false],hardwood:volcHardwoods.map(()=>false)}}
function hasBetterAxe(){return islandComplete(volcano)}
function volcOnFoot(){return mode===ON_FOOT&&footIsland===volcano}
function volcNear(x,z,r=3){return volcOnFoot()&&Math.hypot(person.position.x-volcano.x-x,person.position.z-volcano.z-z)<=r}
function volcStage(){return !questComplete(volcano,"lava")?"lava":!questComplete(volcano,"ore")?"ore":!volcState.clues.every(Boolean)?"clue":!questComplete(volcano,"gates")?"gates":!questComplete(volcano,"forge")?"forge":"done"}
function volcInCave(x,z){return x>VOLC_CAVE.x0&&x<VOLC_CAVE.x1&&z>VOLC_CAVE.z0&&z<VOLC_CAVE.z1}
function volcStoneStatus(k,at=time){const a=VOLC_STONES[k],phase=((at+a.offset)%12+12)%12,stable=questComplete(volcano,"gates");const safe=stable||phase<8.5,warn=!stable&&phase>=6&&phase<8.5;return {phase,safe,warn,stable,remain:stable?Infinity:safe?8.5-phase:12-phase}}
function volcMid(x,z){return Math.hypot(x,z+3.5)<=3.02}
function volcSafeStone(x,z,at=time){return VOLC_STONES.findIndex((q,k)=>Math.hypot(x-q.x,z-q.z)<=q.r-.15&&volcStoneStatus(k,at).safe)}
function volcUnsafe(x,z,at=time){const river=x>VOLC_RIVER.x0&&x<VOLC_RIVER.x1&&z>VOLC_RIVER.z0&&z<VOLC_RIVER.z1;if(river&&!volcMid(x,z)&&volcSafeStone(x,z,at)<0)return true;return VOLC_CHANNELS.some((q,k)=>k<questValue(volcano,"gates")&&Math.abs(x-q.x)<q.w/2&&Math.abs(z-q.z)<q.d/2)}
function volcTargetLocal(){
 const stage=volcStage(),p=actorPosition(),x=p.x-volcano.x,z=p.z-volcano.z;
 if(stage==="lava"){if(z>5&&Math.hypot(x,z-7.8)>3.2)return VOLC_CP[1];if(!volcState.crossedMid)return VOLC_CP[2];return VOLC_CP[3]}
 if(stage==="ore"){if(!volcInCave(x,z))return Math.hypot(x+22,z+16.2)<3?[-22,-19]:[-22,-16.2];let best=null,d=Infinity;volcOres.forEach((o,k)=>{if(!volcState.ores[k]){const dd=Math.hypot(x-o.x,z-o.z);if(dd<d){best=o;d=dd}}});return best?[best.x,best.z]:[-22,-16]}
 if(stage==="clue"){if(volcInCave(x,z))return [-22,-15.5];let best=null,d=Infinity;volcCarvings.forEach(o=>{if(!volcState.clues[o.k]){const dd=Math.hypot(x-o.x,z-o.z);if(dd<d){best=o;d=dd}}});return best?[best.x,best.z]:VOLC_FORGE}
 if(stage==="gates"){const o=volcGates.find(o=>o.symbol===VOLC_GATE_ORDER[questValue(volcano,"gates")]);return o?[o.x,o.z]:VOLC_FORGE}
 return VOLC_FORGE;
}
function forgeBeat(at=time){const d=Math.max(0,at-forgeStart),pass=Math.floor(d/1.45),part=d/1.45-pass,pos=pass%2?1-part:part;return {pass,pos}}
function renderForge(){const b=forgeBeat();$("forgeTitle").textContent=t("volcForgeTitle");$("forgeHelp").textContent=t("volcForgeHelp");$("forgeCount").textContent=t("volcStrikeCount",{n:questValue(volcano,"forge")});$("forgeStrike").textContent=t("volcStrike");$("forgeClose").textContent=t("volcForgeClose");$("forgeFeedback").textContent=forgeFeedbackKey?t(forgeFeedbackKey):"";$("forgeMarker").style.left=(b.pos*100)+"%";$("forgeTrack").setAttribute("aria-label",t("volcGoldZone"));$("forgeTrack").setAttribute("aria-valuenow",String(Math.round(b.pos*100)))}
function openForge(){if(!volcOnFoot()||volcStage()!=="forge"||!volcNear(...VOLC_FORGE,4.7))return;clearInput();cancelFishing();closeCraft();forgeOpen=true;forgeStart=time;forgeLastPass=-1;forgeFeedbackKey="";$("forgeModal").classList.add("open");renderForge()}
function closeForge(){forgeOpen=false;forgeFeedbackKey="";$("forgeModal").classList.remove("open");clearInput();renderer.domElement.focus?.()}
function forgeStrike(){if(!forgeOpen||volcStage()!=="forge")return;const b=forgeBeat();if(b.pass===forgeLastPass){forgeFeedbackKey="volcNextBeat";renderForge();return}if(b.pos<.22||b.pos>.78){forgeFeedbackKey="volcForgeMiss";renderForge();return}forgeLastPass=b.pass;progress.volcano.forge++;forgeFeedbackKey="volcForgeHit";haptic();sound("chop");chopUntil=time+.5;updateQuestVisuals();saveGame();if(hasBetterAxe()){closeForge();sound("rune");toast("volcForged");updateHUD()}else renderForge()}

function initVolcanoEvents(){
$("forgeClose").addEventListener("click",closeForge);$("forgeStrike").addEventListener("click",forgeStrike);
}

function volcUpdate(dt){
 const on=volcOnFoot(),p=actorPosition(),x=p.x-volcano.x,z=p.z-volcano.z,cave=on&&volcInCave(x,z);
 volcCaveBlend+=((cave?1:0)-volcCaveBlend)*(1-Math.exp(-dt*4));if(volcCaveBlend>.001){ambient.intensity*=1-.78*volcCaveBlend;sun.intensity*=1-.89*volcCaveBlend;fill.intensity*=1-.8*volcCaveBlend;if(hasBrightLantern())brightPackLight.intensity=Math.max(brightPackLight.intensity,12*volcCaveBlend)}
 if(forgeOpen)renderForge();
 volcStones.forEach((o,k)=>{const status=volcStoneStatus(k),p=status.phase;let y=1.04;if(!status.stable&&p>=8.5){y=p<9.3?1.04-.97*(p-8.5)/.8:p<11.1?.07:.07+.97*(p-11.1)/.9}o.g.position.y=y;o.m.color.set(status.safe?(status.warn?0xffc34d:0x91efae):0xff7357);o.m.opacity=status.warn?.55+.45*Math.abs(Math.sin(time*8)):.92;o.signal.position.y=status.safe?1.22:1.75});
 if(on&&!forgeOpen){if(volcUnsafe(x,z)){volcRespawn();return}volcCheckpointTick(x,z)}
}
function updateVolcVisuals(){
 volcRoot.visible=isUnlocked(volcano);if(volcano.mist)volcano.mist.visible=!isUnlocked(volcano);volcOres.forEach((o,k)=>o.g.visible=questComplete(volcano,"lava")&&!volcState.ores[k]);
 const opened=VOLC_GATE_ORDER.slice(0,questValue(volcano,"gates"));volcGates.forEach(o=>{o.slab.position.y=opened.includes(o.symbol)?3.55:1.23;o.gem.visible=opened.includes(o.symbol)});volcFlows.forEach((o,k)=>o.visible=k<questValue(volcano,"gates"));
 forgeFire.visible=questComplete(volcano,"gates");axeBlade.material=hasBetterAxe()?betterAxeMat:oldAxeMat;volcSecrets[1].g.visible=!volcState.secrets[1];volcHardwoods.forEach((o,k)=>o.g.visible=!volcState.hardwood[k]);
}
function volcContext(){
 if(!volcOnFoot())return "";
 const stage=volcStage();
 if(volcNear(volcSecrets[0].x,volcSecrets[0].z,3.5))return "volcHotSpring";
 if(!volcState.secrets[1]&&volcNear(volcSecrets[1].x,volcSecrets[1].z,2.8))return "volcJournal";
 if(stage==="ore"&&hasBrightLantern()&&volcOres.some((o,k)=>!volcState.ores[k]&&volcNear(o.x,o.z,2.8)))return "volcOre";
 if(stage==="clue"&&volcCarvings.some(o=>!volcState.clues[o.k]&&volcNear(o.x,o.z,3)))return "volcRead";
 if(stage==="gates"&&volcGates.some(o=>!VOLC_GATE_ORDER.slice(0,questValue(volcano,"gates")).includes(o.symbol)&&volcNear(o.x,o.z,3)))return "volcGate";
 if(stage==="forge"&&volcNear(...VOLC_FORGE,4.7))return "volcForge";
 if(hasBetterAxe()&&activeTool===2&&volcHardwoods.some((o,k)=>!volcState.hardwood[k]&&volcNear(o.x,o.z,3)))return "volcHardwood";
 return "";
}
function volcInteract(m){
 if(m==="volcHotSpring"){volcState.secrets[0]=true;stamina=100;toast("volcSpringFound")}
 else if(m==="volcJournal"){volcState.secrets[1]=true;wood+=2;stone+=2;sound("pickup");toast("volcJournalFound")}
 else if(m==="volcOre"){const k=volcOres.findIndex((o,k)=>!volcState.ores[k]&&volcNear(o.x,o.z,2.8));if(k<0||!hasBrightLantern())return;volcState.ores[k]=true;progress.volcano.ore=volcState.ores.filter(Boolean).length;sound("pickup");toast("volcOreFound",{n:progress.volcano.ore})}
 else if(m==="volcRead"){const o=volcCarvings.find(o=>!volcState.clues[o.k]&&volcNear(o.x,o.z,3));if(!o)return;volcState.clues[o.k]=true;sound("pickup");toast("volcCarveFound",{n:o.k+1,symbol:VOLC_SYMBOL_KEYS[o.symbol]})}
 else if(m==="volcGate"){const o=volcGates.find(o=>!VOLC_GATE_ORDER.slice(0,questValue(volcano,"gates")).includes(o.symbol)&&volcNear(o.x,o.z,3));if(!o)return;if(o.symbol!==VOLC_GATE_ORDER[questValue(volcano,"gates")]){toast("volcGateWrong");return}progress.volcano.gates++;sound("chop");toast("volcGateOpen",{n:progress.volcano.gates})}
 else if(m==="volcForge"){openForge();return}
 else if(m==="volcHardwood"){const k=volcHardwoods.findIndex((o,k)=>!volcState.hardwood[k]&&volcNear(o.x,o.z,3));if(k<0)return;volcState.hardwood[k]=true;wood+=4;chopUntil=time+.65;haptic();sound("chop");toast("volcHardwoodFound")}
 updateQuestVisuals();updateHUD();saveGame();
}
function volcRespawn(){const [x,z]=VOLC_CP[clamp(volcState.checkpoint,0,3)];person.position.set(volcano.x+x,groundHeight(volcano,volcano.x+x,volcano.z+z),volcano.z+z);footVX=footVZ=0;if(time>=volcFallAt){volcFallAt=time+1.1;sound("splash");toast("volcFall")}saveGame()}
function volcCheckpointTick(x,z){
 let k=-1;for(let j=0;j<VOLC_CP.length;j++){const [cx,cz]=VOLC_CP[j];if(Math.hypot(x-cx,z-cz)<(j===2?2.85:3.5)){k=j;break}}
 if(k<0)return;let changed=k!==volcState.checkpoint;
 if(k===2&&!volcState.crossedMid){volcState.crossedMid=true;changed=true}
 if(k===3&&volcState.crossedMid&&!questComplete(volcano,"lava")){progress.volcano.lava=1;changed=true;toast("volcCrossed");sound("pickup")}else if(changed)toast("volcCheckpointSaved");
 if(changed){volcState.checkpoint=k;updateQuestVisuals();saveGame()}
}
function volcCollision(previousX,previousZ){let nx=person.position.x-volcano.x,nz=person.position.z-volcano.z,px=previousX-volcano.x,pz=previousZ-volcano.z;
 for(const o of volcWalls){const wx=o.w/2+.32,wz=o.d/2+.32;if(Math.abs(nx-o.x)<wx&&Math.abs(nz-o.z)<wz){if(Math.abs(px-o.x)>=wx){nx=px;footVX=0}else if(Math.abs(pz-o.z)>=wz){nz=pz;footVZ=0}else{const ex=wx-Math.abs(nx-o.x),ez=wz-Math.abs(nz-o.z);if(ex<ez){nx=o.x+(nx>=o.x?wx:-wx);footVX=0}else{nz=o.z+(nz>=o.z?wz:-wz);footVZ=0}}}}
 person.position.x=volcano.x+nx;person.position.z=volcano.z+nz;if(volcUnsafe(nx,nz))volcRespawn();else volcCheckpointTick(nx,nz);
}

"use strict";

// Fog Island — geometry, puzzles, local state and interactions.
let fogRoot,fogDetails,FOG_ECHOES,FOG_SWAMP,FOG_WALKS,FOG_PARTS,FOG_PART_STANDS,FOG_TOWER,FOG_SYMBOLS,FOG_SYMBOL_KEYS,FOG_ORDER,FOG_CARVES,FOG_LANTERNS,fogWalls,fogParts,fogLanterns,fogCarvings,fogSecrets,deadBark,deadBranch,fogStone,fogStoneDark,walkWood,swampWater,roof,fogBell,fogBellGlow,ghostBoat,ghostMat,fogBottle,fogRipple,fogRippleMats,fogRow,fogOrderRow,fogSignal,fogPulse,fogSignalText,fogRewardRow,fogHazeColor;
function deadTree(x,z,h=4){const g=new T.Group();fogDetails.add(g);g.position.set(x,.91,z);segment(g,deadBark,[0,0,0],[.22,h,0],.24);segment(g,deadBranch,[.15,h*.59,0],[-.9,h*.83,.1],.12);segment(g,deadBranch,[.17,h*.72,0],[1,h*.91,-.3],.10);segment(g,deadBranch,[.08,h*.43,0],[.65,h*.55,.65],.10)}
function fogFence(x0,x1,z){const len=x1-x0,x=(x0+x1)/2;box(fogDetails,deadBark,x,1.42,z,len,.95,.9);for(let j=0;j<=Math.floor(len/4);j++)deadTree(x0+1+j*4,z,between(3.4,5.5));fogWalls.push({x,z,w:len,d:1.0})}
function fogPoint(x,z,y,key,visible,symbol=null){const label=document.createElement("div");label.className="world-label quest-point";labelRoot.append(label);questPoints.push({x:fogIsland.x+x,z:fogIsland.z+z,y,key,visible:()=>isUnlocked(fogIsland)&&visible(),label,fogSymbol:symbol,fogPoint:true})}
function initFog(){
fogRoot=fogIsland.group;
fogDetails=new T.Group();
fogRoot.add(fogDetails);
FOG_ECHOES=[[-16,28],[16,14],[-13,0],[0,-31]];
FOG_SWAMP={x0:11,x1:35,z0:-24,z1:-3};
FOG_WALKS=[{x:17,z:-13,w:3.4,d:23},{x:24,z:-7,w:16,d:3.4},{x:24,z:-19,w:16,d:3.4},{x:29,z:-13,w:3.4,d:15.4}];
FOG_PARTS=[[24,-3.8],[33.1,-14],[23,-23]];
FOG_PART_STANDS=[[24,-7],[29,-14],[23,-19]];
FOG_TOWER=[0,-31];
FOG_SYMBOLS=["☾","≈","✦","❧"];
FOG_SYMBOL_KEYS=["fogMoon","fogWave","fogStar","fogLeaf"];
FOG_ORDER=[2,0,3,1];
FOG_CARVES=[{x:-25,z:31,symbol:2},{x:28,z:14,symbol:0},{x:-27,z:-10,symbol:3},{x:6,z:-34,symbol:1}];
FOG_LANTERNS=[{x:24,z:29,symbol:0},{x:-20,z:-26,symbol:1},{x:-26,z:9,symbol:2},{x:31,z:-24,symbol:3}];
fogWalls=[];
fogParts=[];
fogLanterns=[];
fogCarvings=[];
fogSecrets=[];
deadBark=mat(0x655e52);
deadBranch=mat(0x888377);
fogStone=mat(0x778985);
fogStoneDark=mat(0x536963);
walkWood=mat(0xa58b61);
swampWater=mat(0x397d78);
fogFence(-34,12,21);
fogFence(20,33,21);
fogFence(-39,-17,7);
fogFence(-9,36,7);
fogFence(-32,-17,-7);
fogFence(-9,8,-7);
for(const [x,z] of [[12.9,21],[19.1,21],[-16.1,7],[-9.9,7],[-16.1,-7],[-9.9,-7]]){cylinder(fogDetails,fogStone,x,1.45,z,.32,1.1);mesh(fogDetails,icoGeo,mat(0x9be5cf,{emissive:0x59ad93,emissiveIntensity:.65}),x,2.05,z,.23,.27,.23)}
for(const [x,z] of [[-29,32],[-30,13],[29,29],[32,4],[-31,-18],[-15,-27],[17,-29],[25,-30],[-6,29],[6,26],[1,13],[-27,1],[-2,-18]])deadTree(x,z,between(3.2,5.7));
for(let j=0;j<22;j++){const a=between(0,TAU),rad=between(17,39),x=Math.cos(a)*rad,z=Math.sin(a)*rad;if(x>10&&x<36&&z>-25&&z<0)continue;rock(fogDetails,x,.95,z,between(.4,.95),0x788e81)}
box(fogDetails,swampWater,23,.975,-13.5,24,.045,21);
for(const w of FOG_WALKS){box(fogDetails,walkWood,w.x,1.13,w.z,w.w,.27,w.d);const along=w.d>w.w,count=Math.floor((along?w.d:w.w)/.9);for(let j=0;j<count;j++){const q=(j-(count-1)/2)*.9;box(fogDetails,deadBark,w.x+(along?0:q),1.268,w.z+(along?q:0),along?w.w:.045,.025,along?.045:w.d)}}
for(const [x,z] of [[12,-5],[34,-5],[12,-22],[34,-22],[21,-13],[34,-15]])for(let j=0;j<4;j++){const reed=mesh(fogDetails,coneGeo,mat(0x729075),x+j*.2,1.33,z+j*.15,.09,.83,.09);reed.rotation.z=(j-1.5)*.14}
for(const [x,z] of FOG_PARTS){const g=new T.Group();fogRoot.add(g);g.position.set(x,1.08,z);mesh(g,icoGeo,mat(0xc0aa73,{emissive:0x8a601d,emissiveIntensity:.55}),0,.15,0,.47,.31,.46);box(g,mat(0xd6b775),0,.16,0,.75,.17,.21);fogParts.push({g,x,z})}
cylinder(fogDetails,fogStoneDark,0,1.1,-31,8.0,.32);
cylinder(fogDetails,fogStone,0,1.36,-31,5.1,.35);
for(const x of [-3.2,3.2])for(const z of [-34,-28]){box(fogDetails,fogStoneDark,x,4.0,z,.85,5.5,.9);box(fogDetails,fogStone,x,6.7,z,1.15,.42,1.22)}
box(fogDetails,fogStoneDark,0,7.0,-31,7.6,.35,7.7);
roof=mesh(fogDetails,coneGeo,mat(0x56736a),0,8.35,-31,5.3,2.4,5.3);
roof.rotation.y=Math.PI/4;
fogBell=new T.Group();
fogRoot.add(fogBell);
fogBell.position.set(0,5.25,-31);
cylinder(fogBell,mat(0xd1a563),0,0,0,1.05,1.8);
cylinder(fogBell,mat(0xf4cd78),0,-.8,0,1.35,.25);
mesh(fogBell,icoGeo,mat(0x71573d),0,-1.12,0,.24,.35,.24);
fogBellGlow=mesh(fogBell,icoGeo,mat(0xffe19e,{emissive:0xf2a12a,emissiveIntensity:1.1}),0,1.03,0,.25,.32,.25);
FOG_CARVES.forEach((q,k)=>{const g=new T.Group();fogRoot.add(g);g.position.set(q.x,.94,q.z);box(g,fogStoneDark,0,.18,0,1.4,.36,1.2);box(g,fogStone,0,1.0,0,1.1,1.55,.5);fogCarvings.push({...q,g,k})});
FOG_LANTERNS.forEach((q,k)=>{const g=new T.Group();fogRoot.add(g);g.position.set(q.x,.94,q.z);box(g,fogStoneDark,0,.18,0,1.2,.36,1.2);box(g,fogStone,0,.8,0,.56,1.15,.56);const light=mesh(g,icoSmooth,mat(0xfbd17a,{emissive:0xffb543,emissiveIntensity:1.4}),0,1.64,0,.36,.5,.36);light.visible=false;box(g,fogStoneDark,0,2.2,0,1.05,.20,1.05);for(const x of [-.38,.38])for(const z of [-.38,.38])box(g,fogStone,x,1.63,z,.12,1,.12);fogLanterns.push({...q,g,light,k})});
ghostBoat=new T.Group();
fogRoot.add(ghostBoat);
ghostBoat.position.set(-34,1.15,-18);
ghostMat=new T.MeshBasicMaterial({color:0x9cf0dd,transparent:true,opacity:.52,depthWrite:false});
box(ghostBoat,ghostMat,0,.15,0,2.4,.45,4.8);
for(const x of [-1,1])box(ghostBoat,ghostMat,x,.65,0,.3,.85,4.8);
segment(ghostBoat,ghostMat,[0,0,0],[0,3,0],.09);
box(ghostBoat,ghostMat,.65,2.0,0,1.35,1.3,.07);
fogSecrets.push({g:ghostBoat,x:-34,z:-18});
fogBottle=new T.Group();
fogRoot.add(fogBottle);
fogBottle.position.set(34,.94,22);
cylinder(fogBottle,mat(0x71bfb6),0,.22,0,.17,.44).rotation.z=.65;
cylinder(fogBottle,mat(0xd4bf8b),-.18,.48,0,.10,.14).rotation.z=.65;
fogSecrets.push({g:fogBottle,x:34,z:22});
fogRipple=new T.Group();
scene.add(fogRipple);
fogRipple.visible=false;
fogRippleMats=[];
for(let j=0;j<3;j++){const m=new T.MeshBasicMaterial({color:0xc8fff2,transparent:true,opacity:.6,depthWrite:false,side:T.DoubleSide,fog:false});fogRippleMats.push(m);const ring=mesh(fogRipple,new T.RingGeometry(.80,.93,24),m);ring.rotation.x=-Math.PI/2}
fogPoint(0,39,3,"fogShore",()=>mode===SAILING);
fogPoint(0,-31,9,"fogTower",()=>questComplete(fogIsland,"echo"));
fogPoint(17,-2,3.0,"fogSwamp",()=>questComplete(fogIsland,"echo")&&!questComplete(fogIsland,"parts"));
FOG_PARTS.forEach(([x,z],k)=>fogPoint(x,z,2.2,"fogPart",()=>questComplete(fogIsland,"echo")&&!fogState.parts[k]));
FOG_CARVES.forEach((q,k)=>fogPoint(q.x,q.z,3.0,"fogCarving",()=>questComplete(fogIsland,"parts")&&!fogState.clues[k],()=>String(k+1)+" · "+FOG_SYMBOLS[q.symbol]));
FOG_LANTERNS.forEach((q,k)=>fogPoint(q.x,q.z,3.1,"fogLight",()=>questComplete(fogIsland,"parts")&&!islandComplete(fogIsland),()=>FOG_SYMBOLS[q.symbol]));
fogRow=document.createElement("span");
fogRow.id="fogRow";
fogRow.hidden=true;
$("journal").append(fogRow);
fogOrderRow=document.createElement("span");
fogOrderRow.id="fogOrder";
fogOrderRow.hidden=true;
$("journal").append(fogOrderRow);
fogSignal=document.createElement("span");
fogSignal.id="fogSignal";
fogSignal.hidden=true;
$("journal").append(fogSignal);
fogPulse=document.createElement("i");
fogPulse.className="pulse";
fogSignal.append(fogPulse);
fogSignalText=document.createElement("small");
fogSignal.append(fogSignalText);
fogRewardRow=document.createElement("span");
fogRewardRow.id="fogRewardRow";
fogRewardRow.hidden=true;
$("journal").append(fogRewardRow);
fogHazeColor=new T.Color(0xb6cdc6);
}

let fogState,fogLastProgress=0,fogHintShown=false,fogWasOnFoot=false,fogChimeAt=0,fogFallAt=0,fogBlend=0,fogHookUntil=0,fogRingUntil=0;
function newFogState(){return {parts:[false,false,false],clues:[false,false,false,false],secrets:[false,false]}}
function hasBrightLantern(){return islandComplete(fogIsland)}
function fogOnFoot(){return mode===ON_FOOT&&footIsland===fogIsland}
function fogNear(x,z,r=3){return fogOnFoot()&&Math.hypot(person.position.x-fogIsland.x-x,person.position.z-fogIsland.z-z)<=r}
function fogOnWalkway(x,z){return FOG_WALKS.some(w=>Math.abs(x-w.x)<=w.w/2-.12&&Math.abs(z-w.z)<=w.d/2-.12)}
function fogInSwamp(x,z){return x>FOG_SWAMP.x0&&x<FOG_SWAMP.x1&&z>FOG_SWAMP.z0&&z<FOG_SWAMP.z1}
function fogPartNearby(){if(!fogOnFoot()||!questComplete(fogIsland,"echo")||questComplete(fogIsland,"parts"))return -1;const x=person.position.x-fogIsland.x,z=person.position.z-fogIsland.z;if(!fogOnWalkway(x,z))return -1;return fogParts.findIndex((o,k)=>!fogState.parts[k]&&fogNear(o.x,o.z,5.8))}
function fogStage(){return !questComplete(fogIsland,"echo")?"echo":!questComplete(fogIsland,"parts")?"parts":!fogState.clues.every(Boolean)?"carve":!questComplete(fogIsland,"lanterns")?"lanterns":!questComplete(fogIsland,"bell")?"bell":"done"}
function fogMarkProgress(){fogLastProgress=time;fogHintShown=false}
function fogTargetLocal(){
 const stage=fogStage(),p=actorPosition(),x=p.x-fogIsland.x,z=p.z-fogIsland.z;
 if(stage==="echo")return FOG_ECHOES[Math.min(3,questValue(fogIsland,"echo"))];
 if(stage==="parts"){if(!fogOnWalkway(x,z)){const south=Math.hypot(x-17,z+2),north=Math.hypot(x-17,z+25);return south<north?[17,-2]:north<2?[17,-23.5]:[17,-25]}let best=-1,d=Infinity;for(let k=0;k<fogParts.length;k++){if(fogState.parts[k])continue;const [sx,sz]=FOG_PART_STANDS[k],dd=Math.hypot(sx-x,sz-z);if(dd<d){d=dd;best=k}}return best>=0?FOG_PART_STANDS[best]:FOG_TOWER}
 if(stage==="carve"){let best=null,d=Infinity;for(const o of fogCarvings){if(fogState.clues[o.k])continue;const dd=Math.hypot(o.x-x,o.z-z);if(dd<d){d=dd;best=o}}return best?[best.x,best.z]:FOG_TOWER}
 if(stage==="lanterns"){const o=fogLanterns.find(o=>o.symbol===FOG_ORDER[questValue(fogIsland,"lanterns")]);return o?[o.x,o.z]:FOG_TOWER}
 return FOG_TOWER;
}
function fogBellCue(){const [x,z]=fogTargetLocal(),p=actorPosition(),dx=fogIsland.x+x-p.x,dz=fogIsland.z+z-p.z,d=Math.hypot(dx,dz),n=d||1,pan=clamp((dx*Math.cos(camYaw)-dz*Math.sin(camYaw))/n,-1,1),ahead=(-dx*Math.sin(camYaw)-dz*Math.cos(camYaw))/n;return {dx,dz,d,pan,ahead,strength:clamp(1-d/55,.12,1)}}
function fogChime(c){if(muted||!audioCtx||audioCtx.state!=="running")return;try{const at=audioCtx.currentTime,panner=audioCtx.createStereoPanner?audioCtx.createStereoPanner():null;if(panner){panner.pan.value=c.pan;panner.connect(audioMaster)}
 [392,588,995].forEach((f,k)=>{const o=audioCtx.createOscillator(),g=audioCtx.createGain();o.type="sine";o.frequency.value=f;g.gain.setValueAtTime(.0001,at);g.gain.exponentialRampToValueAtTime((.025+.17*c.strength)/(k+1),at+.035);g.gain.exponentialRampToValueAtTime(.0001,at+1.25-k*.15);o.connect(g);g.connect(panner||audioMaster);o.start(at);o.stop(at+1.3)});if(panner&&typeof setTimeout==="function")setTimeout(()=>{try{panner.disconnect()}catch(e){}},1500);
 }catch(e){}}
function fogUpdate(dt){
 const on=fogOnFoot(),active=on&&!hasBrightLantern();
 if(on&&!fogWasOnFoot){fogMarkProgress();fogChimeAt=time}
 fogWasOnFoot=on;
 const atmospheric=isUnlocked(fogIsland)&&!hasBrightLantern()&&distanceTo(fogIsland)<fogIsland.r+18;
 fogBlend+=( (atmospheric?1:0)-fogBlend)*(1-Math.exp(-dt*2.4));scene.fog.density=.010+fogBlend*.028;
 if(fogBlend>.001)scene.fog.color.copy(coast).lerp(fogHazeColor,fogBlend*.7);
 fogRipple.visible=active&&fogStage()==="echo";
 if(!active)return;
 if(fogStage()==="echo"){
  const p=FOG_ECHOES[questValue(fogIsland,"echo")],c=fogBellCue();
  if(time>=fogChimeAt){fogChime(c);fogChimeAt=time+2.6}
  const actor=actorPosition(),n=c.d||1;fogRipple.position.set(actor.x+c.dx/n*4,Math.max(1.38,actor.y+.12),actor.z+c.dz/n*4);
  fogRipple.children.forEach((o,j)=>{const phase=(time*.43+j/3)%1;o.scale.setScalar(.55+phase*1.8);fogRippleMats[j].opacity=(1-phase)*(.25+.65*c.strength)});
  if(p&&fogNear(p[0],p[1],4.0)){progress.fog.echo++;fogMarkProgress();sound("pickup");toast(questComplete(fogIsland,"echo")?"fogTowerFound":"fogEchoFound",{n:questValue(fogIsland,"echo")});updateQuestVisuals();saveGame();updateHUD()}
 }
 if(!fogHintShown&&time-fogLastProgress>=60){fogHintShown=true;toast({echo:"fogHintEcho",parts:"fogHintPart",carve:"fogHintCarve",lanterns:"fogHintLantern",bell:"fogHintRing"}[fogStage()]||"fogHintRing");toastUntil=time+7}
}
function updateFogVisuals(){
 fogRoot.visible=isUnlocked(fogIsland);if(fogIsland.mist)fogIsland.mist.visible=!isUnlocked(fogIsland);
 fogParts.forEach((o,k)=>o.g.visible=questComplete(fogIsland,"echo")&&!fogState.parts[k]);
 const lit=FOG_ORDER.slice(0,questValue(fogIsland,"lanterns"));
 fogLanterns.forEach(o=>o.light.visible=lit.includes(o.symbol));fogSecrets.forEach((o,k)=>o.g.visible=!fogState.secrets[k]);
 brightPack.visible=hasBrightLantern();fogBellGlow.visible=questComplete(fogIsland,"parts");
}
function fogContext(){
 if(!fogOnFoot())return "";
 const stage=fogStage();
 if(!fogState.secrets[0]&&fogNear(fogSecrets[0].x,fogSecrets[0].z,3.3))return "fogGhost";
 if(!fogState.secrets[1]&&fogNear(fogSecrets[1].x,fogSecrets[1].z,2.8))return "fogBottle";
 if(stage==="parts"&&hasHook()&&fogPartNearby()>=0)return "fogHook";
 if(stage==="carve"&&fogCarvings.some(o=>!fogState.clues[o.k]&&fogNear(o.x,o.z,3)))return "fogRead";
 if(stage==="lanterns"&&fogLanterns.some(o=>!FOG_ORDER.slice(0,questValue(fogIsland,"lanterns")).includes(o.symbol)&&fogNear(o.x,o.z,3)))return "fogLight";
 if(stage==="bell"&&fogNear(...FOG_TOWER,4.7))return "fogRing";
 return "";
}
function fogInteract(m){
 if(m==="fogGhost"){fogState.secrets[0]=true;wood+=2;stone+=2;sound("pickup");toast("fogGhostFound")}
 else if(m==="fogBottle"){fogState.secrets[1]=true;fish++;sound("pickup");toast("fogBottleFound")}
 else if(m==="fogHook"){const k=fogPartNearby();if(k<0||!hasHook())return;fogHookUntil=time+.9;fogState.parts[k]=true;progress.fog.parts=fogState.parts.filter(Boolean).length;sound("pickup");toast("fogPartFound",{n:progress.fog.parts});fogMarkProgress()}
 else if(m==="fogRead"){const o=fogCarvings.find(o=>!fogState.clues[o.k]&&fogNear(o.x,o.z,3));if(!o)return;fogState.clues[o.k]=true;toast("fogCarveFound",{n:o.k+1,symbol:FOG_SYMBOL_KEYS[o.symbol]});sound("pickup");fogMarkProgress()}
 else if(m==="fogLight"){const o=fogLanterns.find(o=>!FOG_ORDER.slice(0,questValue(fogIsland,"lanterns")).includes(o.symbol)&&fogNear(o.x,o.z,3));if(!o)return;if(o.symbol!==FOG_ORDER[questValue(fogIsland,"lanterns")]){toast("fogWrong");return}progress.fog.lanterns++;sound("pickup");toast("fogLit",{n:progress.fog.lanterns});fogMarkProgress()}
 else if(m==="fogRing"){if(fogStage()!=="bell"||!fogNear(...FOG_TOWER,4.7))return;progress.fog.bell=1;fogRingUntil=time+2.8;fogMarkProgress();sound("rune");fogChime({pan:0,strength:1});toast("fogDone")}
 updateQuestVisuals();updateHUD();saveGame();
}
function fogCollision(previousX,previousZ){
 const x=person.position.x-fogIsland.x,z=person.position.z-fogIsland.z,px=previousX-fogIsland.x,pz=previousZ-fogIsland.z;let nx=x,nz=z;
 for(const o of fogWalls){const wx=o.w/2+.32,wz=o.d/2+.32;if(Math.abs(nx-o.x)<wx&&Math.abs(nz-o.z)<wz){if(Math.abs(px-o.x)>=wx){nx=px;footVX=0}else if(Math.abs(pz-o.z)>=wz){nz=pz;footVZ=0}else{const ex=wx-Math.abs(nx-o.x),ez=wz-Math.abs(nz-o.z);if(ex<ez){nx=o.x+(nx>=o.x?wx:-wx);footVX=0}else{nz=o.z+(nz>=o.z?wz:-wz);footVZ=0}}}}
 if(fogInSwamp(nx,nz)&&!fogOnWalkway(nx,nz)){nx=px;nz=pz;if(fogInSwamp(nx,nz)&&!fogOnWalkway(nx,nz)){nx=17;nz=-2.3}footVX=footVZ=0;if(time>=fogFallAt){fogFallAt=time+1.5;toast("fogFall");sound("splash")}}
 person.position.x=fogIsland.x+nx;person.position.z=fogIsland.z+nz;
}


"use strict";

function setJoy(e){const r=joystick.getBoundingClientRect(),max=r.width*.31;let x=e.clientX-(r.left+r.width/2),y=e.clientY-(r.top+r.height/2),len=Math.hypot(x,y);if(len>max){x*=max/len;y*=max/len}joy.x=x/max;joy.y=y/max;knob.style.transform="translate(calc(-50% + "+x+"px),calc(-50% + "+y+"px))"}
function releaseJoy(){joy.id=null;joy.x=0;joy.y=0;knob.style.transform="translate(-50%,-50%)"}
function releaseOrbit(){const id=orbitPointer.id;orbitPointer.id=null;orbitCanvas.classList.remove("orbit-dragging");if(id!==null&&orbitCanvas.hasPointerCapture?.(id))orbitCanvas.releasePointerCapture(id)}
function orbitBlocked(){return raftBuildOpen||!!shrinePanel||!!villagePanel||forgeOpen||shipMapOpen||completed||craftSlot!==0||$("modal").classList.contains("open")||$("error").classList.contains("open")||$("loading").style.display!=="none"}
function startOrbit(e){if(orbitBlocked()||orbitPointer.id!==null||e.pointerId===joy.id||e.pointerId===boostPointer)return;
 if(e.pointerType==="mouse"&&e.button!==0&&e.button!==2)return;
 if(e.target!==orbitCanvas)return;e.preventDefault();orbitPointer.id=e.pointerId;orbitPointer.x=e.clientX;orbitPointer.y=e.clientY;orbitCanvas.setPointerCapture(e.pointerId);orbitCanvas.classList.add("orbit-dragging")}
function dragOrbit(e){if(e.pointerId!==orbitPointer.id)return;if(orbitBlocked()){releaseOrbit();return}e.preventDefault();const dx=e.clientX-orbitPointer.x,dy=e.clientY-orbitPointer.y;orbitPointer.x=e.clientX;orbitPointer.y=e.clientY;const sensitivity=e.pointerType==="touch"?.0065:.005;
 camYawGoal=angleWrap(camYawGoal-dx*sensitivity);camPitchGoal=clamp(camPitchGoal+dy*sensitivity,CAM_PITCH_MIN,CAM_PITCH_MAX)}
function clearInput(){keys.clear();releaseJoy();releaseOrbit();boostPointer=null;boost.classList.remove("held")}
const movementKeys=["KeyW","KeyA","KeyS","KeyD","ArrowUp","ArrowDown","ArrowLeft","ArrowRight","ShiftLeft","ShiftRight"];

function initInput(){
joystick.addEventListener("pointerdown",e=>{if(joy.id!==null||completed)return;e.preventDefault();joy.id=e.pointerId;joystick.setPointerCapture(e.pointerId);setJoy(e)});
joystick.addEventListener("pointermove",e=>{if(e.pointerId===joy.id){e.preventDefault();setJoy(e)}});
for(const evt of ["pointerup","pointercancel","lostpointercapture"])joystick.addEventListener(evt,e=>{if(e.pointerId===joy.id)releaseJoy()});
boost.addEventListener("pointerdown",e=>{if(completed||boostPointer!==null)return;e.preventDefault();boostPointer=e.pointerId;boost.setPointerCapture(e.pointerId);boost.classList.add("held")});
for(const evt of ["pointerup","pointercancel","lostpointercapture"])boost.addEventListener(evt,e=>{if(e.pointerId===boostPointer){boostPointer=null;boost.classList.remove("held")}});
orbitCanvas.addEventListener("pointerdown",startOrbit);orbitCanvas.addEventListener("pointermove",dragOrbit);
for(const name of ["pointerup","pointercancel","lostpointercapture"])orbitCanvas.addEventListener(name,e=>{if(e.pointerId===orbitPointer.id)releaseOrbit()});
orbitCanvas.addEventListener("contextmenu",e=>e.preventDefault());
orbitCanvas.addEventListener("wheel",e=>{if(orbitBlocked())return;e.preventDefault();const d=e.deltaY*(e.deltaMode===1?16:e.deltaMode===2?innerHeight:1);camZoom=clamp(camZoom*Math.exp(clamp(d,-480,480)*.0015),CAM_ZOOM_MIN,CAM_ZOOM_MAX)},{passive:false});
window.addEventListener("keydown",e=>{
 if(raftBuildOpen){raftBuildKey(e);return}
 if(shrinePanel){if(e.code==="Escape"||e.code==="KeyM"&&shrinePanel==="map"){e.preventDefault();if(!e.repeat)closeShrinePanel()}return}
 if(villagePanel){if(e.code==="Escape"&&villagePanel!=="catch"){e.preventDefault();closeVillagePanel()}return}
 if(e.code==="KeyJ"&&isUnlocked(village)&&!forgeOpen&&!shipMapOpen){e.preventDefault();openVillagePanel("journal");return}
 if(forgeOpen){if(e.code==="Escape"){e.preventDefault();closeForge()}else if(["KeyE","Space","Enter"].includes(e.code)){e.preventDefault();if(!e.repeat)forgeStrike()}return}
 if(shipMapOpen){if(e.code==="Escape"||e.code==="KeyM"){e.preventDefault();if(!e.repeat){closeShipMap();if(e.code==="KeyM"&&e.shiftKey)openShrinePanel("map")}}return}
 if(e.code==="KeyM"){e.preventDefault();if(!e.repeat){if(!e.shiftKey&&shipOnFoot()&&shipMapReady())openShipMap();else openShrinePanel("map")}return}
 if(movementKeys.includes(e.code)){e.preventDefault();keys.add(e.code);return}
 if(e.repeat)return;
 if(e.code==="KeyB"){e.preventDefault();raftOpenBuild();return}
 if(e.code==="KeyG"){e.preventDefault();raftSetWalk();return}
 if(e.code==="KeyR"){e.preventDefault();resetCameraView();return}
 if(e.code==="KeyF"){e.preventDefault();toggleBoard();return}
 if(/^Digit[1-5]$/.test(e.code)||/^Numpad[1-5]$/.test(e.code)){e.preventDefault();selectSlot(Number(e.code.slice(-1)));return}
 if(e.code==="Escape"){closeCraft();cancelFishing();return}
 if(e.code==="KeyE"||e.code==="Space"){if(e.target.tagName==="BUTTON"&&e.code==="Space")return;e.preventDefault();interact()}
});
window.addEventListener("keyup",e=>keys.delete(e.code));window.addEventListener("blur",clearInput);document.addEventListener("visibilitychange",()=>{clearInput();wasHidden=true});
}

function wantsBoost(){return stamina>2&&(boostPointer!==null||keys.has("ShiftLeft")||keys.has("ShiftRight"))}
function updateStamina(dt,boosting){const warm=nearCampfire();stamina=clamp(stamina+dt*(warm?23:boosting?-(lashUpgrade?4:8):2.1),0,100)}
function closestLoot(){const p=actorPosition();let item=null,dBest=mode===SAILING?(hasHook()?10.5:5.4):4.8;for(const l of lootItems){if(!l.active||(l.n>=4&&!isUnlocked(ship)))continue;const d=Math.hypot(p.x-l.group.position.x,p.z-l.group.position.z);if(d<=dBest){dBest=d;item=l}}return item}
function nearWater(){return villageHabitat()>=0||mode===SAILING||!!footIsland&&distanceTo(footIsland)>=footIsland.r*.83}
function cancelFishing(){castVillageHabitat=-1;castVillageFish="";fishingState="idle";floatBobber.visible=false;fishingLine.visible=false;clearFishingCue()}
function clearFishingCue(){biteRing.visible=false;biteRing2.visible=false}
function castFishing(){
 if(!nearWater()){toast("walkShore");return}if(stamina<7){toast("restFirst");return}
 const p=actorPosition();castVillageHabitat=villageHabitat();castVillageFish="";castX=p.x;castZ=p.z;let dx=Math.cos(yaw),dz=-Math.sin(yaw),distance=4.7+raftDockBonus();
 if(mode===ON_FOOT){dx=p.x-footIsland.x;dz=p.z-footIsland.z;const length=Math.hypot(dx,dz)||1;dx/=length;dz/=length;distance=Math.max(3.8,footIsland.r*1.13-length);footHeading=shortestAngleLerp(footHeading,Math.atan2(-dx,-dz),.8);person.rotation.y=footHeading}
 else{const i=nearestDock();if(i){dx=p.x-i.x;dz=p.z-i.z;const length=Math.hypot(dx,dz)||1;dx/=length;dz/=length}}
 // Never land the float on a neighboring island.
 castWater.set(p.x+dx*distance,.055,p.z+dz*distance);if(castVillageHabitat===1){castWater.set(village.x+VILLAGE_RIVER.x,1.045,clamp(p.z,village.z+VILLAGE_RIVER.z0+.5,village.z+VILLAGE_RIVER.z1-.5));}else if(castVillageHabitat===2){const cx=village.x+VILLAGE_POND.x,cz=village.z+VILLAGE_POND.z,d=Math.hypot(p.x-cx,p.z-cz)||1;castWater.set(cx+(p.x-cx)/d*3.6,1.045,cz+(p.z-cz)/d*3.6)}else for(const i of islands){const x=castWater.x-i.x,z=castWater.z-i.z,d=Math.hypot(x,z);if(d<i.r*1.08&&d>.001){castWater.x=i.x+x/d*i.r*1.08;castWater.z=i.z+z/d*i.r*1.08}}
 if(castVillageHabitat===1||castVillageHabitat===2){footHeading=shortestAngleLerp(footHeading,Math.atan2(p.x-castWater.x,p.z-castWater.z),.9);person.rotation.y=footHeading}
 rodTip.getWorldPosition(castOrigin);floatBobber.position.copy(castOrigin);floatBobber.visible=true;fishingLine.visible=true;clearFishingCue();stamina=clamp(stamina-7,0,100);fishingState="casting";castStarted=time;biteAt=time+.65+1.7+rnd()*1.2;biteDeadline=biteAt+3.7;toast("castToast");
}
function startReel(){if(fishingState!=="bite")return;reelStarted=time;reelOrigin.copy(floatBobber.position);fishingState="reeling";clearFishingCue();updateHUD()}
function fishingTick(){
 if(fishingState==="idle")return;const p=actorPosition();
 if(completed||activeTool!==3||Math.hypot(p.x-castX,p.z-castZ)>5.5){cancelFishing();toast("retrieved");return}
 rodTip.getWorldPosition(rodWorld);
 if(fishingState==="casting"){const u=clamp((time-castStarted)/.65,0,1);floatBobber.position.copy(castOrigin).lerp(castWater,u);floatBobber.position.y+=2.4*4*u*(1-u);if(u>=1){fishingState="waiting";sound("splash")}}
 if(fishingState==="waiting"&&time>=biteAt){fishingState="bite";castVillageFish=villageFishAtBite(castVillageHabitat);toast("bite");biteRing.visible=true;biteRing2.visible=true;haptic();sound("bite");updateHUD()}
 if(fishingState==="bite"&&time>biteDeadline){cancelFishing();toast("escaped");updateHUD();return}
 if(fishingState==="waiting"||fishingState==="bite"){floatBobber.position.x=castWater.x+Math.sin(time*1.7)*.05;floatBobber.position.z=castWater.z+Math.cos(time*1.3)*.05;floatBobber.position.y=fishingState==="bite"?castWater.y-.135+Math.sin(time*16)*.10:castWater.y+Math.sin(time*3.1)*.055;
 const phase=(time-biteAt)%.75/.75,phase2=(phase+.5)%1;
 biteRing.position.y=castWater.y-.02-floatBobber.position.y;biteRing2.position.y=castWater.y-.015-floatBobber.position.y;
 biteRing.scale.setScalar(1+2.4*phase);biteRing.material.opacity=.75*(1-phase);
 biteRing2.scale.setScalar(1+2.4*phase2);biteRing2.material.opacity=.48*(1-phase2)}
 if(fishingState==="reeling"){const u=clamp((time-reelStarted)/.8,0,1);floatBobber.position.copy(reelOrigin).lerp(rodWorld,u*u);floatBobber.position.y+=.32*Math.sin(Math.PI*u);if(u>=1){const habitat=castVillageHabitat,kind=castVillageFish;stamina=clamp(stamina-3,0,100);cancelFishing();totalCaught++;if(!villageCatch(habitat,kind)){fish++;toast("catch");sound("pickup");saveGame();updateHUD()}return}}
 const arr=lineGeo.attributes.position.array,b=floatBobber.position,sag=fishingState==="reeling"?.02:fishingState==="casting"?.09:.24;
 for(let j=0;j<13;j++){const u=j/12,k=j*3;arr[k]=rodWorld.x+(b.x-rodWorld.x)*u;arr[k+1]=rodWorld.y+(b.y+.14-rodWorld.y)*u-sag*Math.sin(u*Math.PI);arr[k+2]=rodWorld.z+(b.z-rodWorld.z)*u}lineGeo.attributes.position.needsUpdate=true;
}

function context(){
 if(raftBuildOpen||completed||shipMapOpen||forgeOpen||villagePanel||shrinePanel)return "";
 const rod=activeTool===3;
 if(rod&&fishingState!=="idle")return fishingState==="bite"?"reel":fishingState==="reeling"?"reeling":"wait";
 const sh=shrineContext();if(sh)return sh;const vic=villageContext();if(vic)return vic;const vc=volcContext();if(vc)return vc;const fc=fogContext();if(fc)return fc;const sc=shipContext();if(sc)return sc;
 const cc=cayContext();if(cc)return cc;
 if(closestLoot())return "loot";
 if(rod&&nearWater())return "cast";
 if(!rod&&nearCampfire()&&stamina<98)return "rest";
 return "";
}

function interact(){
 if(raftBuildOpen||completed||shipMapOpen||forgeOpen||villagePanel||shrinePanel)return;updateDiscovery();const m=context();
 if(m.startsWith("shrine")){shrineInteract(m);return}
 if(m.startsWith("village")){villageInteract(m);return}
 if(m.startsWith("volc")){volcInteract(m);return}
 if(m.startsWith("fog")){fogInteract(m);return}
 if(m.startsWith("ship")){shipInteract(m);return}
 if(cayInteract(m))return;
 if(m==="loot"){const l=closestLoot();if(!l)return;l.active=false;l.pickupAt=time;l.pickupFrom=l.group.position.clone();wood+=2;stone+=1;sound("pickup");toast(hasHook()&&mode===SAILING?"shipHookLoot":"salvaged",{kind:l.kind})}
 else if(m==="cast")castFishing();
 else if(m==="reel")startReel();
 else if(m==="rest"){stamina=100;toast("rested")}
 updateQuestVisuals();syncProgress();updateHUD();saveGame();
}
function reset(){raftCloseBuild();raftReset();closeShrinePanel(true);closeVillagePanel(true);closeForge();
 closeShipMap();cancelFishing();closeCraft();boat.position.set(START_BOAT[0],0,START_BOAT[1]);yaw=-.18;boat.rotation.y=yaw;speed=0;wood=stone=fish=0;stamina=100;shrineUnlocked=raftUpgrade=lashUpgrade=false;collected=completed=false;freshProgress();updateQuestVisuals();clearInput();resetFoam();wake.visible=false;
 mode=SAILING;footIsland=null;footHeading=footViewYaw=walkSpeed=walkPhase=boardGrace=0;dayClock=.10;chopUntil=bank=0;walkingBoost=false;floating.add(person);person.position.set(.77,.61,.98);person.rotation.set(0,0,0);activeTool=1;manualTarget=-1;axeTool.visible=rodTool.visible=reinforceVisual.visible=lashingVisual.visible=false;stowedRod.visible=true;compassTool.visible=true;inspectUntil=inspectBlend=0;sailVX=sailVZ=footVX=footVZ=0;resetCameraState();
 for(let k=1;k<=3;k++){$("slot"+k).classList.toggle("active",k===1);$("slot"+k).setAttribute("aria-pressed",String(k===1))}
 for(const l of lootItems){l.active=true;l.pickupFrom=null;l.group.visible=true;l.group.scale.setScalar(1);l.group.position.set(l.x,.37,l.z)}
 for(const i of islands)i.discovered=false;
 $("modal").classList.remove("open");$("toast").classList.remove("show");$("discoveryToast").classList.remove("show");toastUntil=discoveryUntil=0;discover(islands[0]);syncProgress();setAction("");updateCamera(1,true);updateHUD();renderer.domElement.focus?.();
}

function move(dt){
 if(raftBuildOpen||shipMapOpen||forgeOpen||villagePanel||shrinePanel)return;
 const side=clamp(joy.x+(keys.has("KeyD")||keys.has("ArrowRight")?1:0)-(keys.has("KeyA")||keys.has("ArrowLeft")?1:0),-1,1);
 const ahead=clamp(-joy.y+(keys.has("KeyW")||keys.has("ArrowUp")?1:0)-(keys.has("KeyS")||keys.has("ArrowDown")?1:0),-1,1);
 const len=Math.hypot(side,ahead),strength=Math.min(1,len),fx=-Math.sin(camYaw),fz=-Math.cos(camYaw),rx=Math.cos(camYaw),rz=-Math.sin(camYaw);
 const wx=len>.025?(fx*ahead+rx*side)/len:0,wz=len>.025?(fz*ahead+rz*side)/len:0;
 const boosting=wantsBoost()&&strength>.1;updateStamina(dt,boosting);walkingBoost=boosting&&(mode===ON_FOOT||raftWalking);
 if(mode===ON_FOOT){
  const goalSpeed=strength*(boosting?7.2:4.2),ease=1-Math.exp(-dt*8);
  footVX+=(wx*goalSpeed-footVX)*ease;footVZ+=(wz*goalSpeed-footVZ)*ease;
  if(len>.025)footHeading=shortestAngleLerp(footHeading,Math.atan2(-wx,-wz),1-Math.exp(-dt*11));
  const previousX=person.position.x,previousZ=person.position.z;person.position.x+=footVX*dt;person.position.z+=footVZ*dt;
  if(footIsland===ship)shipCollision(previousX,previousZ);else shipCrossRun=false;if(footIsland===fogIsland)fogCollision(previousX,previousZ);if(footIsland===volcano)volcCollision(previousX,previousZ);if(footIsland===village)villageCollision(previousX,previousZ);if(footIsland===shrine)shrineCollision(previousX,previousZ);
  if(footIsland===cay&&Math.abs(person.position.z-cay.z)<3.45&&!(questComplete(cay,"bridge")&&Math.abs(person.position.x-cay.x)<1.75)){person.position.z=cay.z+(previousZ>=cay.z?3.45:-3.45);footVZ=0;}
  const i=footIsland,dx=person.position.x-i.x,dz=person.position.z-i.z,d=Math.hypot(dx,dz),limit=i.r*.91;
  if(d>limit){const nx=dx/d,nz=dz/d;person.position.x=i.x+nx*limit;person.position.z=i.z+nz*limit;const outward=footVX*nx+footVZ*nz;if(outward>0){footVX-=outward*nx;footVZ-=outward*nz}}
  walkSpeed=Math.hypot(footVX,footVZ);walkPhase+=walkSpeed*dt*2.5;person.position.y+=(groundHeight(i,person.position.x,person.position.z)+Math.abs(Math.sin(walkPhase))*.075*Math.min(1,walkSpeed/2)-person.position.y)*(1-Math.exp(-dt*12));
  person.rotation.set(walkingBoost?.055:0,footHeading,.024*Math.sin(walkPhase)*Math.min(1,walkSpeed));speed=0;wake.visible=false;bank+=(0-bank)*(1-Math.exp(-dt*7));
 }else if(raftWalking){
  raftWalk(dt,wx,wz,strength,boosting);
 }else{
  const top=12.5+(bigSail()?4.5:0)+(raftUpgrade?1.7:0)+(boosting?4.0:0),goalSpeed=strength*top,ease=1-Math.exp(-dt*(strength>.04?3.4:2.3));
  sailVX+=(wx*goalSpeed-sailVX)*ease;sailVZ+=(wz*goalSpeed-sailVZ)*ease;
  const angleBefore=yaw;if(strength>.025)yaw=shortestAngleLerp(yaw,Math.atan2(-wx,-wz),1-Math.exp(-dt*5.5));yaw=angleWrap(yaw);boat.rotation.y=yaw;
  const turnRate=dt>0?angleWrap(yaw-angleBefore)/dt:0;bank+=(clamp(turnRate*.035,-.11,.11)-bank)*(1-Math.exp(-dt*7));
  boat.position.x+=sailVX*dt;boat.position.z+=sailVZ*dt;
  boardGrace=Math.max(0,boardGrace-dt);
  // Project onto the circle and remove only inward velocity. Tangential input slides along shore.
  if(boardGrace<=0)for(let k=0;k<2;k++)for(const i of islands){let dx=boat.position.x-i.x,dz=boat.position.z-i.z,d=Math.hypot(dx,dz),min=i.r+raftHullRadius();if(d<min){if(d<.00001){dx=1;dz=0;d=1}const nx=dx/d,nz=dz/d;boat.position.x=i.x+nx*min;boat.position.z=i.z+nz*min;const inward=sailVX*nx+sailVZ*nz;if(inward<0){sailVX-=inward*nx;sailVZ-=inward*nz}}}
  if(!bigSail()){const dx=boat.position.x-ember.x,dz=boat.position.z-ember.z,d=Math.hypot(dx,dz);if(d>212){const nx=dx/d,nz=dz/d;boat.position.x=ember.x+nx*212;boat.position.z=ember.z+nz*212;const v=sailVX*nx+sailVZ*nz;if(v>0){sailVX-=v*nx;sailVZ-=v*nz}if(time>rangeToastAt){toast("rangeLimit");rangeToastAt=time+5}}}
  const bx=clamp(boat.position.x,WORLD.minX,WORLD.maxX),bz=clamp(boat.position.z,WORLD.minZ,WORLD.maxZ);if(bx!==boat.position.x)sailVX=0;if(bz!==boat.position.z)sailVZ=0;boat.position.x=bx;boat.position.z=bz;
  speed=Math.hypot(sailVX,sailVZ);person.position.y=.61+.027*Math.sin(time*2.8);person.rotation.set(.018*Math.sin(time*1.75),0,.016*Math.sin(time*2.1)+bank*.45);
  wakeMat.opacity=.08+.30*Math.min(1,speed/12.5);wake.visible=speed>.25;wake.rotation.y=0;
 }
 floating.position.y=.06+Math.sin(time*1.75)*.075;floating.rotation.z=Math.sin(time*1.13)*.026+(mode===SAILING?bank*.45:0);floating.rotation.x=.02*Math.cos(time*1.7)+speed*.002;sail.rotation.y=Math.sin(time*.82)*.055;
}

let last=0,hudClock=0,saveClock=0;
function loop(now){requestAnimationFrame(loop);if(document.hidden){last=now;return}let elapsed=wasHidden?0:clamp((now-last)/1000,0,1),dt=Math.min(elapsed,.05);wasHidden=false;last=now;time+=dt;playSeconds+=elapsed;
 if(!completed)move(dt);updateRig(dt);updateHeldCompass(dt);if(!completed)fishingTick();updateFoam(dt);updateDay(dt);fogUpdate(dt);volcUpdate(dt);shrineUpdate(dt);animateWorld();updateCamera(dt);updateAudio();saveClock+=dt;if(saveClock>=2){saveClock=0;saveGame()}
 hudClock+=dt;if(hudClock>.075){hudClock=0;updateHUD()}
 renderer.render(scene,camera);
}

// Only this final deferred script starts the game.
function initGame(){
 initState();
 applyStaticLanguage();
 if(!window.THREE){fail(t("missingThree"));return}

 initUIBase();
 if(!initWorldBase())return;

 initCay();
 initCayJournal();
 initShipwreck();
 initFog();
 initVolcano();
 initVillage();
 initShrine();

 // Batch all island geometry and create the raft, equipment, lighting and shared vectors.
 initWorldAfterIslands();
 raftInit();
 initAudio();
 initVillageEvents();
 initVolcanoEvents();
 initShipwreckEvents();
 initShrineEvents();

 initUI();
 initCameraOccluders();
 initUIEvents();
 initInput();
 initRaftBuildEvents();
window.addEventListener("resize",resize);
window.addEventListener("pagehide",saveGame);document.addEventListener("visibilitychange",()=>{if(document.hidden)saveGame()});
reset();loadGame();resize();updateDay(0);$("loading").style.display="none";

 last=performance.now();hudClock=0;saveClock=0;
 requestAnimationFrame(loop);
}
initGame();

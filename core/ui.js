
"use strict";

function applyStaticLanguage(){
 document.documentElement&&(document.documentElement.lang=language);document.title=t("brandTitle")+" V1.2a • Adventure — "+t("brandSubtitle");
 raftRenderLabels();
 for(const id of ["brandTitle","brandSubtitle","compassTitle","helpMove","helpAction","helpTool","helpOrbit","resetCamera","slotLabel1","slotLabel2","slotLabel3","slotLabel4","slotLabel5","craftTitle","raftRecipe","raftRecipeCost","lashRecipe","lashRecipeCost","craftRaft","craftLash","victoryTitle","victoryText","victoryIslands","victoryWood","victoryStone","again","errorTitle","retry","loading"])$(id).textContent=t(id);
 $("resetCamera").setAttribute("aria-label",t("resetCameraLabel"));$("resetCamera").title=t("resetCameraLabel");$("boostKey").textContent=t("hold");$("actionKey").textContent=t("actionKey");$("languageToggle").setAttribute("aria-label",t("lang"));$("muteToggle").textContent=t(muted?"mute":"sound");$("muteToggle").setAttribute("aria-label",t("soundToggle"));$("muteToggle").setAttribute("aria-pressed",String(muted));
 for(const [id,key] of [["hud","game"],["compass","nav"],["joystick","joystick"],["hotbar","inventory"],["craftPanel","craftTitle"],["closeCraft","closeCraft"],["staminaBar","stamina"]])$(id).setAttribute("aria-label",t(key));
 for(let n=1;n<=5;n++)$("slot"+n).setAttribute("aria-label",t("slotLabel"+n)+" · "+n);
 for(const [id,active] of [["langVI",language==="vi"],["langEN",language==="en"]]){$(id).classList.toggle("lang-active",active);$(id).classList.toggle("lang-inactive",!active)}
}
function fail(message){$("loading").style.display="none";$("errorText").textContent=message;$("error").classList.add("open")}

let labelRoot,questPoints;

function initUIBase(){
labelRoot=$("labels");
questPoints=[];
}

// Keep the original journal row order: after Cay geometry, before Shipwreck.
let shardRow,timberRow,sailRow,raftRow,raftLabel;

function initCayJournal(){
shardRow=document.createElement("span");
shardRow.className="quest-summary";
$("journal").append(shardRow);
timberRow=document.createElement("span");
$("journal").append(timberRow);
sailRow=document.createElement("span");
$("journal").append(sailRow);
raftRow=document.createElement("span");
$("journal").append(raftRow);
raftLabel=document.createElement("div");
raftLabel.className="world-label quest-point";
labelRoot.append(raftLabel);
}

let joystick,knob,action,dock,boost,orbitCanvas;

function initUI(){
joystick=$("joystick");
knob=$("knob");
action=$("action");
dock=$("dock");
boost=$("boost");
orbitCanvas=renderer.domElement;
}

function toastText(info){const vars={...info.vars};if(vars.island)vars.island=t(vars.island);if(vars.kind)vars.kind=t(vars.kind);if(vars.symbol)vars.symbol=t(vars.symbol);if(vars.fish)vars.fish=t(vars.fish);if(vars.name)vars.name=t(vars.name);return t(info.key,vars)+(info.suffix?t(info.suffix):"")}
function toast(key,vars={},suffix=""){lastToast={key,vars,suffix};$("toast").textContent=toastText(lastToast);$("toast").classList.add("show");toastUntil=time+3.0}

function discover(i){if(i.discovered||!i.playable||!isUnlocked(i))return false;i.discovered=true;lastDiscovery=i;$("discoveryToast").textContent=t("discover",{island:islandName(i)});$("discoveryToast").classList.add("show");discoveryUntil=time+3.0;return true}
function updateDiscovery(){for(const i of islands)if(i.playable&&isUnlocked(i)&&!i.discovered&&distanceTo(i)<=i.r+10)discover(i)}

function closeCraft(){craftSlot=0;$("craftPanel").hidden=true;for(let n=4;n<=5;n++){$("slot"+n).classList.remove("resource-open");$("slot"+n).setAttribute("aria-expanded","false")}}
function updateCraft(){
 if(!craftSlot)return;
 $("craftCounts").textContent=t("counts",{wood,stone,fish});
 for(const [built,w,s,btn,id] of [[raftUpgrade,3,2,"craftRaft","raftCost"],[lashUpgrade,2,1,"craftLash","lashCost"]]){
  const missingW=Math.max(0,w-wood),missingS=Math.max(0,s-stone);
  const reserved=false;
  $(btn).disabled=built||missingW>0||missingS>0||reserved||completed;
  $(id).textContent=built?t("installed"):missingW||missingS?t("missing",{wood:missingW,stone:missingS}):reserved?t("reserved"):t("ready");
 }
}
function craft(which){if(completed||!craftSlot)return;const isRaft=which==="raft",w=isRaft?3:2,s=isRaft?2:1;
 if(wood<w||stone<s||(isRaft?raftUpgrade:lashUpgrade))return;
 wood-=w;stone-=s;if(isRaft){raftUpgrade=true;reinforceVisual.visible=true;toast("reinforced")}else{lashUpgrade=true;lashingVisual.visible=true;toast("repaired")}syncProgress();updateHUD();saveGame();
}
function selectSlot(n){
 if(raftBuildOpen||completed||shipMapOpen||forgeOpen||villagePanel||shrinePanel)return;
 if(n>=4){if(craftSlot===n){closeCraft();return}craftSlot=n;$("craftPanel").hidden=false;for(let k=4;k<=5;k++){$("slot"+k).classList.toggle("resource-open",k===n);$("slot"+k).setAttribute("aria-expanded",String(k===n))}updateCraft();return}
 closeCraft();if(n!==3)cancelFishing();if(n===1){inspectUntil=time+3.0;toast("compassTo",{island:target().key})}
 if(n!==1)inspectUntil=0;
 if(n===2)toast("axeEquip");
 if(n===3&&activeTool!==3)toast("rodEquip");
 activeTool=n;compassTool.visible=n===1;axeTool.visible=n===2;rodTool.visible=n===3;stowedRod.visible=n!==3;
 for(let k=1;k<=3;k++){$("slot"+k).classList.toggle("active",k===n);$("slot"+k).setAttribute("aria-pressed",String(k===n))}
 updateHUD();saveGame();
}

function updateStatus(){const warm=nearCampfire(),rounded=Math.round(stamina);$("statusPanel").classList.toggle("warm",warm);$("staminaFill").style.width=rounded+"%";$("staminaBar").setAttribute("aria-valuenow",String(rounded));$("staminaValue").textContent=rounded+"%";$("staminaHint").textContent=t(warm?"warm":"stamina");$("modeTag").textContent=t(mode===ON_FOOT?"foot":"sailing");$("fishCount").textContent="🐟 "+fish+(hasRecipe()?" · 🍲 "+villageState.cooked:"");$("dayPhase").textContent=t(dayPhase);$("dockLabel").textContent=t(mode===SAILING?"disembark":"board");dock.disabled=completed||(mode===SAILING?!nearestDock():!canBoard());dock.classList.toggle("ready",!dock.disabled);$("boostLabel").textContent=t(mode===SAILING?"boost":"sprint");boost.disabled=completed}
function syncProgress(){
 const dest=target();$("wood").textContent=wood;$("stone").textContent=stone;
 for(const i of islands){
  const done=islandComplete(i),unlocked=isUnlocked(i),row=i.journal;
  row.textContent=(done?"✓ ":unlocked?"● ":"🔒 ")+islandName(i);row.classList.toggle("done",done);row.classList.toggle("current",i===dest);row.classList.toggle("locked",!unlocked);
  i.label.textContent=i.playable&&unlocked?islandName(i):islandName(i)+" · "+t(unlocked?"nextChapter":"locked");i.label.classList.toggle("target",i===dest);i.label.classList.toggle("discovered",!!i.discovered);
 }
 shardRow.textContent=t("shards",{n:shardCount()});timberRow.textContent=t("questTimber",{n:timberCount(),total:4})+" · "+t("secretCount",{n:caySecrets.filter(Boolean).length});sailRow.textContent=t(bigSail()?"bigSail":"smallSail");raftRow.style.display=mode===ON_FOOT?"block":"none";raftRow.textContent=t("raftDistance",{n:Math.round(Math.hypot(person.position.x-boat.position.x,person.position.z-boat.position.z))});
 const q=cay.quests.find(q=>!questComplete(cay,q.id));
 const viewingVillage=villageOnFoot()||mode===SAILING&&dest===village;const viewingVolc=volcOnFoot()||mode===SAILING&&dest===volcano;const viewingFog=fogOnFoot()||mode===SAILING&&dest===fogIsland;const viewingShip=shipOnFoot()||dest===ship;shipRow.style.display=viewingShip?"block":"none";
 shipRow.textContent=(hasHook()?t("shipHook"):t("shipMapReady",{n:questValue(ship,"pieces")}))+" · "+t("shipSecrets",{n:shipState.secrets.filter(Boolean).length});
 mapButton.hidden=!(shipOnFoot()&&shipMapReady());mapButton.textContent=t("shipMap");mapButton.title=t("shipMap");mapButton.setAttribute("aria-label",t("shipMap"));
 timberRow.style.display=(viewingShip||viewingFog||viewingVolc||viewingVillage)&&footIsland!==cay?"none":"block";
 fogRow.hidden=!viewingFog;fogRow.textContent=t("fogSecrets",{n:fogState.secrets.filter(Boolean).length})+(hasBrightLantern()?" · "+t("fogBright"):fogOnFoot()&&fogHintShown?" · "+t("fogHintActive"):"");
 fogRewardRow.hidden=!hasBrightLantern()||viewingFog;fogRewardRow.textContent=t("fogBright");
 const stage=fogStage();fogOrderRow.hidden=!fogOnFoot()||!questComplete(fogIsland,"parts")||hasBrightLantern();fogOrderRow.textContent=t("fogClueOrder",{order:FOG_ORDER.map((symbol,k)=>fogState.clues[k]?FOG_SYMBOLS[symbol]:"?").join(" → ")});
 fogSignal.hidden=!fogOnFoot()||stage!=="echo";
 if(!fogSignal.hidden){const c=fogBellCue(),dir=c.ahead<-.55?"fogBehind":c.pan<-.35?"fogLeft":c.pan>.35?"fogRight":"fogAhead";fogPulse.style.opacity=String(.35+.65*c.strength);fogPulse.style.transform="scale("+(1+.28*Math.sin(time*4)*c.strength)+")";fogSignalText.textContent=t("fogBell")+" · "+t(dir)+" · "+t(c.strength>.7?"fogStrong":c.strength>.38?"fogNear":"fogFaint")+(fogHintShown?" · "+t("fogHintActive"):"")}

 $("objective").textContent=!q?(shipOnFoot()?(hasHook()?t("shipComplete"):!shipMapReady()?t("shipPieces",{n:questValue(ship,"pieces")})+" · "+shipQuestHint():!questComplete(ship,"map")?t("shipAssemble"):questValue(ship,"treasure")?t("shipDigProgress",{n:questValue(ship,"treasure")}):t("shipHunt")):dest===ship?t(boatDistance(ship)<=ship.r+7.5+raftDockBonus()?"shipLanding":"sailShip"):t("nextChapter")):mode!==ON_FOOT||footIsland!==cay?t(boatDistance(cay)<=cay.r+7.5+raftDockBonus()&&nearestDock()===cay?"walkQuest":"sailCay"):timberCount()>=4&&!questComplete(cay,"bridge")?t("carryToBridge",{n:questValue(cay,"bridge")}):t(q.text,{n:questValue(cay,q.id),total:q.goal});
 if(!q&&islandComplete(ship)){
  $("objective").textContent=fogOnFoot()?(stage==="done"?t("fogComplete"):stage==="echo"?t("fogEchoQuest",{n:questValue(fogIsland,"echo")})+" · "+t("fogListen"):stage==="parts"?t("fogPartQuest",{n:questValue(fogIsland,"parts")}):stage==="carve"?t("fogCarveQuest",{n:fogState.clues.filter(Boolean).length}):stage==="lanterns"?t("fogLanternQuest",{n:questValue(fogIsland,"lanterns")}):t("fogRingQuest")):dest===fogIsland?t(boatDistance(fogIsland)<=fogIsland.r+7.5+raftDockBonus()?"fogLanding":"sailFog"):t("nextChapter");
 }
 if(!q&&islandComplete(fogIsland)){
  const vstage=volcStage();$("objective").textContent=volcOnFoot()?(vstage==="done"?t("volcComplete"):vstage==="lava"?t("volcCross",{n:Math.min(3,volcState.checkpoint)}):vstage==="ore"?t("volcCaveQuest",{n:questValue(volcano,"ore")}):vstage==="clue"?t("volcClueQuest",{n:volcState.clues.filter(Boolean).length}):vstage==="gates"?t("volcGateQuest",{n:questValue(volcano,"gates")}):t("volcForgeQuest",{n:questValue(volcano,"forge")})):dest===volcano?t(boatDistance(volcano)<=volcano.r+7.5+raftDockBonus()?"volcLanding":"sailVolcano"):t("nextChapter");
 }
 if(fogOnFoot()&&hasBrightLantern())$("objective").textContent=t("fogComplete");if(shipOnFoot()&&hasHook())$("objective").textContent=t("shipComplete");
 volcRow.hidden=!viewingVolc;volcRow.textContent=t("volcSecrets",{n:volcState.secrets.filter(Boolean).length})+(hasBetterAxe()?" · "+t("volcAxe"):"");volcReward.hidden=!hasBetterAxe()||viewingVolc;volcReward.textContent=t("volcAxe");
 volcOrderRow.hidden=!volcOnFoot()||!questComplete(volcano,"ore")||questComplete(volcano,"gates");volcOrderRow.textContent=t("volcOrder",{order:VOLC_GATE_ORDER.map((n,k)=>volcState.clues[k]?VOLC_SYMBOLS[n]:"?").join(" → ")});
 volcTiming.hidden=!volcOnFoot()||Math.abs(person.position.z-volcano.z+3.5)>17;
 if(!volcTiming.hidden){const x=person.position.x-volcano.x,z=person.position.z-volcano.z;let best=0,d=Infinity;VOLC_STONES.forEach((o,k)=>{const dd=Math.hypot(x-o.x,z-o.z);if(dd<d){best=k;d=dd}});const st=volcStoneStatus(best);volcTiming.classList.toggle("warn",st.warn);volcTiming.classList.toggle("sunk",!st.safe);volcTiming.textContent=st.stable?t("volcStable"):t(st.warn?"volcWarning":st.safe?"volcReady":"volcSunk")+" · "+Math.ceil(st.remain)+"s"}
 if(!q&&islandComplete(volcano)){
  const vs=villageStage();$("objective").textContent=villageOnFoot()?(vs==="done"?t("villageComplete"):vs==="meet"?t("villageMeetQuest",{n:questValue(village,"meet")}):vs==="fish"?t("villageCatchQuest",{n:questValue(village,"fish")})+" · "+t(VILLAGE_FISH[villageState.caught.findIndex(x=>!x)]||"villageFishHint"):vs==="deliver"?t("villageDeliverQuest",{n:questValue(village,"deliver")}):vs==="feast"?t("villageFeastQuest",{n:questValue(village,"feast")}):t("villageLightQuest")):dest===village?(vs==="fish"&&!villageState.caught[3]&&mode===SAILING&&boatDistance(village)<village.r+100?t(dayClock>=.58&&dayClock<.88?"villageOpenSeaHint":"villageNightHint"):t(boatDistance(village)<=village.r+7.5+raftDockBonus()?"villageLanding":"sailVillage")):t("nextChapter");
 }
 if(volcOnFoot()&&hasBetterAxe())$("objective").textContent=t("volcComplete");if(fogOnFoot()&&hasBrightLantern())$("objective").textContent=t("fogComplete");if(shipOnFoot()&&hasHook())$("objective").textContent=t("shipComplete");
 villageRow.hidden=!viewingVillage;villageRow.textContent=t("villageSecretCount",{n:Number(villageState.golden)+Number(villageState.journal)})+(villageOnFoot()&&villageStage()==="fish"?" · "+t(villageHabitat()>=0?"villageFishHint":!villageState.caught[3]&&villageState.caught.slice(0,3).every(Boolean)?"villageNightHint":"villageCatchQuest",{n:questValue(village,"fish")}):"");
 villageJournalButton.hidden=!isUnlocked(village)||!(villageOnFoot()||villageState.journal);villageJournalButton.textContent=t("villageRequests");villageRecipeRow.hidden=!hasRecipe();villageRecipeRow.textContent=t("villageRecipe");
 const ss=shrineStage();
 if(shrineOnFoot())$("objective").textContent=ss==="gate"?t("shrineTrials",{n:questValue(shrine,"gate")}):ss==="statues"?t("shrineStatues",{n:questValue(shrine,"statues")}):ss==="compass"?t("shrineAssemble"):ss==="ending"?t("shrineEndQuest"):t("shrineDone");
 else if(adventureDone())$("objective").textContent=t("shrineDone")+" · "+islandName(target());
 else if(dest===shrine&&mode===SAILING)$("objective").textContent=t(boatDistance(shrine)<=shrine.r+7.5+raftDockBonus()?"shrineLanding":"shrineSail");
 shrineRow.hidden=!shrineOnFoot();shrineRow.textContent=ss==="statues"?t("shrineClues",{n:shrineState.clues.filter(Boolean).length}):t("shrineSecretCount",{n:Number(shrineState.secret)});
 if(shrineOnFoot()){timberRow.style.display="none";fogRewardRow.hidden=true;volcReward.hidden=true;villageRecipeRow.hidden=true}
 const mapShortcut=t(shipOnFoot()&&shipMapReady()?"worldMapAlternate":"worldMapShortcut");
 $("worldMapButton").textContent=mapShortcut;$("worldMapButton").title=t("mapControlHint");$("worldMapButton").setAttribute("aria-label",mapShortcut);$("worldStatsButton").textContent=t("worldStats");$("worldStatsButton").hidden=!adventureDone();
 $("compass").classList.toggle("shrine-target",dest===shrine||adventureDone());
 updateStatus();updateCraft();raftUpdateHUD();
}

const actionInfo={shrineHook:"⚓",shrineLantern:"🕯",shrineAxe:"🪓",shrineEquip:"🪓",shrineRead:"📖",shrineRotate:"↻",shrineAltar:"✧",shrineEnding:"✧",shrineRoom:"✧",shrineRoomLocked:"🔒",villageTalk:"💬",villageDeliver:"🐟",villageCamp:"🔥",villageFeast:"🍲",villageLight:"✦",villageJournal:"📖",volcOre:"💎",volcRead:"✧",volcGate:"⚙",volcForge:"🔨",volcHotSpring:"♨",volcJournal:"📖",volcHardwood:"🪓",fogHook:"⚓",fogRead:"✧",fogLight:"🕯",fogRing:"🔔",fogGhost:"⛵",fogBottle:"🍾",shipCrate:"📦",shipKey:"🔑",shipDoor:"🔑",shipDoorNeed:"🔒",shipPiece:"🗺",shipPlank:"🪵",shipTrack:"👣",shipMapRead:"🗺",shipDig:"⛏",shipBottle:"🍾",shipChest:"📦",shipChestLocked:"🔒",carry:"🪵",chop:"🪓",equipAxe:"🪓",bridge:"🛠",bridgeWait:"🛠",sailReward:"⛵",secret:"✦",collect:"🪵",harvest:"🪓",explore:"✧",loot:"📦",cast:"🎣",wait:"🎣",reel:"🐟",reeling:"🎣",rest:"✦"};
function setAction(m){actionMode=m;const enabled=!!m&&m!=="wait"&&m!=="reeling",label=t(m||"action");action.disabled=!enabled;action.classList.toggle("ready",enabled);$("actionLabel").textContent=label;$("actionIcon").textContent=actionInfo[m]||"·";action.setAttribute("aria-label",m?label:t("noAction"))}

function updateHUD(){
 if(!completed)updateDiscovery();syncProgress();
 const headings=I18N[language].directions,p=actorPosition(),i=target(),mapHunt=shipOnFoot()&&i===ship&&shipMapReady(),bellHunt=fogOnFoot()&&i===fogIsland&&fogStage()==="echo"&&!fogHintShown,point=objectivePoint(i,p),dx=point.x-p.x,dz=point.z-p.z,angle=Math.atan2(dx,-dz),heading=-camYaw,rel=angleWrap(angle-heading);
 $("targetName").textContent=completed?t("allDiscovered"):islandName(i);
 $("distance").textContent=bellHunt?t("fogNoDirection"):mapHunt?t("shipNoArrow"):completed?"✧":Math.max(0,Math.round(Math.hypot(dx,dz)-(i===cay||i===ship||i===fogIsland||i===volcano||i===village||i===shrine?0:i.r+2.95)))+" m";
 $("bearing").textContent=bellHunt?t("fogBell"):headings[(Math.round(angle/(Math.PI/4))+8)%8]+" · "+(Math.round((angle*180/Math.PI+360)%360)%360)+"°";
 $("needle").style.visibility=mapHunt||bellHunt?"hidden":"visible";$("needle").style.left=(50+clamp(rel/(Math.PI*.76),-1,1)*44)+"%";
 const center=(Math.round(heading/(Math.PI/4))%8+8)%8,spans=$("directions").children;for(let j=0;j<5;j++)spans[j].textContent=headings[(center+j+6)%8];
 setAction(context());
 for(const island of islands){projection.set(island.x,island.labelY,island.z).project(camera);const visible=projection.z>-1&&projection.z<1&&Math.abs(projection.x)<.95&&projection.y>-.73&&projection.y<.65&&distanceTo(island)<220&&!completed;island.label.style.display=visible?"block":"none";if(visible){island.label.style.left=((projection.x*.5+.5)*innerWidth)+"px";island.label.style.top=((.5-projection.y*.5)*innerHeight)+"px";island.label.style.opacity=String(clamp(1-distanceTo(island)/300,.45,1));}}
 for(const q of questPoints){projection.set(q.x,q.y,q.z).project(camera);const d=Math.hypot(p.x-q.x,p.z-q.z),show=q.visible()&&d<(q.fogPoint?35:q.key==="treeMarker"?34:mode===ON_FOOT?80:85)&&projection.z>-1&&projection.z<1&&Math.abs(projection.x)<.95&&Math.abs(projection.y)<.83;q.label.style.display=show?"block":"none";if(show){q.label.textContent=(q.fogSymbol?q.fogSymbol()+" · ":"")+t(q.key);q.label.style.left=((projection.x*.5+.5)*innerWidth)+"px";q.label.style.top=((.5-projection.y*.5)*innerHeight)+"px"}}
 projection.set(boat.position.x,4.8,boat.position.z).project(camera);const raftVisible=mode===ON_FOOT&&projection.z>-1&&projection.z<1&&Math.abs(projection.x)<.96&&Math.abs(projection.y)<.85;raftLabel.style.display=raftVisible?"block":"none";if(raftVisible){raftLabel.textContent=t("nearRaft");raftLabel.style.left=((projection.x*.5+.5)*innerWidth)+"px";raftLabel.style.top=((.5-projection.y*.5)*innerHeight)+"px"}
 if(time>toastUntil)$("toast").classList.remove("show");
 if(time>discoveryUntil)$("discoveryToast").classList.remove("show");
}

function switchLanguage(){language=language==="en"?"vi":"en";writeStore("driftwood.lang",language);applyStaticLanguage();renderer.domElement.setAttribute("aria-label",t("scene"));if(lastToast)$("toast").textContent=toastText(lastToast);if(lastDiscovery)$("discoveryToast").textContent=t("discover",{island:islandName(lastDiscovery)});if(shipMapOpen)renderShipMap();if(forgeOpen)renderForge();if(villagePanel)renderVillagePanel();if(shrinePanel)renderShrinePanel();if(raftBuildOpen)raftRenderBuild();updateHUD()}

function initUIEvents(){
$("resetCamera").addEventListener("click",e=>{resetCameraView();if(e?.detail>0)$("resetCamera").blur?.()});
action.addEventListener("click",e=>{interact();if(e?.detail>0)action.blur?.()});dock.addEventListener("click",e=>{toggleBoard();if(e?.detail>0)dock.blur?.()});$("again").addEventListener("click",()=>{reset();updateDay(0);saveGame()});
for(let n=1;n<=5;n++)$("slot"+n).addEventListener("click",e=>{selectSlot(n);if(e?.detail>0)$("slot"+n).blur?.()});
$("closeCraft").addEventListener("click",closeCraft);$("craftRaft").addEventListener("click",()=>craft("raft"));$("craftLash").addEventListener("click",()=>craft("lash"));
$("languageToggle").addEventListener("click",switchLanguage);$("muteToggle").addEventListener("click",()=>{muted=!muted;writeStore("driftwood.muted",muted?"1":"0");applyStaticLanguage();if(!muted)unlockAudio();if(audioMaster&&audioCtx)audioMaster.gain.setTargetAtTime(muted?0:.55,audioCtx.currentTime,.06)});
}

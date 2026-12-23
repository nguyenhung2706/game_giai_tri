
"use strict";

// Forgotten Shrine — geometry, puzzles, local state and interactions.
let oldStone,darkStone,moss,runeMat,altar,raised,keystone,runeRing,jewel,shrineDetails,shrineMarble,shrineGold,shrineFloor,shrineShadow,shrineLume,SHRINE_TRIALS,SHRINE_STATUES,SHRINE_MEMORIES,SHRINE_GOAL,SHRINE_ROOM,SHRINE_DIRECTIONS,SHRINE_ANSWERS,SHRINE_ART,stairSteps,shrineGateGroup,shrineSealLights,shrineTrialProps,shrineStatueModels,shrineShards,shrineSecretDoor,shrineArchive,shrineRow;
function shrinePoint(x,z,y,key,visible,symbol=null){const label=document.createElement("div");label.className="world-label quest-point";labelRoot.append(label);questPoints.push({x:shrine.x+x,z:shrine.z+z,y,key,visible:()=>isUnlocked(shrine)&&visible(),label,fogSymbol:symbol})}
function initShrine(){
palm(ruins,-7,1,.93);
palm(ruins,7,-3,1.05);
oldStone=mat(0x8b9e99);
darkStone=mat(0x647e7b);
moss=mat(0x6b9e62);
runeMat=mat(0x62e7d9,{emissive:0x19d9cb,emissiveIntensity:1.2});
altar=new T.Group();
ruins.add(altar);
altar.position.set(0,.9,0);
raised=cylinder(altar,darkStone,0,.06,0,4,.38);
raised.rotation.y=Math.PI/8;
cylinder(altar,oldStone,0,.25,0,3.5,.23);
for(const x of [-2.5,2.5]){
 for(let j=0;j<4;j++){const o=box(altar,j%2?darkStone:oldStone,x+(j%2)*.09,.58+j*.91,0,1.15,.90,1.30);o.rotation.y=(j%2-.5)*.13;}
 box(altar,oldStone,x,4.0,0,1.45,.45,1.55);
 for(let j=0;j<3;j++){let a=box(altar,runeMat,x,1.3+j*.85,.68,.46,.085,.055);a.rotation.z=j%2?-.5:.5;box(altar,runeMat,x,1.3+j*.85,.70,.07,.42,.05)}
 box(altar,moss,x,.58,.68,.80,.13,.2);
}
for(let j=0;j<7;j++){const a=Math.PI*j/6;const o=box(altar,j%2?oldStone:darkStone,2.54*Math.cos(a),3.93+1.81*Math.sin(a),0,.9,.94,1.25);o.rotation.z=a-Math.PI/2}
keystone=mesh(altar,icoGeo,runeMat,0,5.62,.05,.42,.48,.32);
runeRing=mesh(altar,new T.TorusGeometry(1.42,.07,6,32),runeMat,0,2.67,.08,1,1,1);
jewel=mesh(altar,icoSmooth,runeMat,0,2.67,.1,.42,.61,.42);
shrineDetails=new T.Group();
ruins.add(shrineDetails);
shrineMarble=mat(0xb7c6b7);
shrineGold=mat(0xd7b66a);
shrineFloor=mat(0x81968c);
shrineShadow=mat(0x536d6b);
shrineLume=mat(0x89ffee,{emissive:0x53d9c7,emissiveIntensity:1.25});
SHRINE_TRIALS=[[-16,34],[0,34],[16,34]];
SHRINE_STATUES=[[-14,9],[-7,4],[0,1],[7,4],[14,9]];
SHRINE_MEMORIES=[[-14,-15],[-7,-15],[0,-15],[7,-15],[14,-15]];
SHRINE_GOAL=[0,-35];
SHRINE_ROOM=[34,-22];
SHRINE_DIRECTIONS=["shrineN","shrineE","shrineS","shrineW"];
SHRINE_ANSWERS=[1,3,0,2,1];
SHRINE_ART=["⛵","⚓","🔔","☀","🐟"];
altar.position.set(0,1,-38);
stairSteps=8;
for(let k=0;k<stairSteps;k++){const top=.8+k*.085;box(shrineDetails,shrineMarble,0,top-.16,56-k*2.0,11,.32,2.05)}
box(shrineDetails,shrineFloor,0,1.0,31,12,.22,19);
box(shrineDetails,shrineFloor,0,1.0,6,37,.22,29);
box(shrineDetails,shrineFloor,0,1.0,-15,35,.22,10);
box(shrineDetails,shrineFloor,0,1.0,-34,25,.22,20);
for(let x=-36;x<=36;x+=6){if(Math.abs(x)<6)continue;box(shrineDetails,shrineShadow,x,2.7,23,5.95,3.8,2.4);box(shrineDetails,shrineMarble,x,4.8,23,5.99,.42,2.8)}
for(const x of [-6,6]){box(shrineDetails,shrineMarble,x,4,23,2.2,7.0,3);box(shrineDetails,shrineGold,x,7.7,23,2.8,.5,3.4);box(shrineDetails,shrineShadow,x,8.5,23,2.5,1.2,3)}
box(shrineDetails,shrineMarble,0,7.25,23,12,1.1,3);
shrineGateGroup=new T.Group();
ruins.add(shrineGateGroup);
box(shrineGateGroup,shrineShadow,0,3.5,23,9.8,5,1.4);
for(let j=-1;j<=1;j++)box(shrineGateGroup,shrineGold,j*3,3.4,22.2,.11,4.6,.16);
shrineSealLights=[];
for(let k=0;k<3;k++){const g=new T.Group();ruins.add(g);g.position.set((k-1)*3,6.5,21.4);mesh(g,icoGeo,shrineLume,0,0,0,.42,.42,.3);shrineSealLights.push(g)}
shrineTrialProps=[];
SHRINE_TRIALS.forEach(([x,z],k)=>{const g=new T.Group();ruins.add(g);g.position.set(x,1,z);cylinder(g,shrineShadow,0,.11,0,2.4,.25);cylinder(g,shrineMarble,0,.38,0,1.7,.3);
 if(k===0){for(let j=0;j<5;j++){const o=mesh(g,new T.TorusGeometry(.35,.10,5,10),shrineGold,0,.45+j*.32,-.05);o.rotation.y=j%2?Math.PI/2:0}}
 if(k===1){box(g,shrineShadow,0,1.4,0,1.5,2.1,.5);mesh(g,icoGeo,shrineLume,0,1.55,.4,.38,.38,.15)}
 if(k===2){for(let j=0;j<4;j++){const o=box(g,mat(0x73533b),0,1.4,0,.32,2.6,.42);o.rotation.z=-.65+j*.45}}
 shrineTrialProps.push(g)
});
shrineStatueModels=[];
SHRINE_STATUES.forEach(([x,z],k)=>{cylinder(shrineDetails,shrineShadow,x,1.18,z,2.25,.4);cylinder(shrineDetails,shrineMarble,x,1.5,z,1.65,.28);const g=new T.Group();ruins.add(g);g.position.set(x,1.65,z);
 box(g,shrineMarble,0,1.2,0,1.35,2.2,.87);mesh(g,icoGeo,shrineMarble,0,2.8,0,.65,.65,.6);box(g,shrineGold,0,2.88,-.51,.6,.10,.16);box(g,shrineShadow,0,2.62,-.54,.22,.17,.30);box(g,shrineGold,0,.65,-.58,.6,.78,.25);
 const arrow=mesh(g,coneGeo,shrineLume,0,.12,-1.15,.42,.7,.42);arrow.rotation.x=-Math.PI/2;shrineStatueModels.push(g)
});
for(const x of [-18,18])for(const z of [-10,-20]){cylinder(shrineDetails,shrineMarble,x,3.4,z,1,4.8);cylinder(shrineDetails,shrineGold,x,5.9,z,1.3,.4)}
for(const z of [-10,-20])box(shrineDetails,shrineMarble,0,6.25,z,38,.55,1.25);
SHRINE_MEMORIES.forEach(([x,z],k)=>{box(shrineDetails,shrineShadow,x,1.78,z,2.25,1.45,.8);box(shrineDetails,shrineGold,x,2.1,z+.46,1.62,.65,.08);for(let j=0;j<k+1;j++)box(shrineDetails,shrineShadow,x-.63+j*.28,2.1,z+.52,.13,.43,.07)});
for(let k=0;k<5;k++){const a=k*TAU/5;const x=Math.sin(a)*7,z=-38+Math.cos(a)*7;cylinder(shrineDetails,shrineMarble,x,2.1,z,.72,2.0);mesh(shrineDetails,icoGeo,shrineLume,x,3.3,z,.35,.48,.35)}
shrineShards=[];
for(let k=0;k<5;k++){const a=k*TAU/5;const g=new T.Group();altar.add(g);g.position.set(Math.sin(a)*1.17,2.7+Math.cos(a)*1.17,.20);mesh(g,icoGeo,shrineGold,0,0,0,.37,.48,.17);shrineShards.push(g)}
shrineSecretDoor=new T.Group();
ruins.add(shrineSecretDoor);
box(shrineSecretDoor,shrineShadow,34,2.55,-19,7,3,.9);
for(const x of [29,39])box(shrineDetails,shrineMarble,x,2.5,-25,1.2,3.2,13);
box(shrineDetails,shrineMarble,34,2.5,-31,11,3.2,1.2);
box(shrineDetails,shrineGold,34,4.4,-24,11,.5,12);
shrineArchive=new T.Group();
ruins.add(shrineArchive);
shrineArchive.position.set(34,1.03,-27);
box(shrineArchive,shrineShadow,0,.6,0,1.8,1.2,1);
box(shrineArchive,shrineGold,0,1.25,0,1.8,.13,1);
mesh(shrineArchive,icoGeo,shrineLume,0,1.8,0,.35,.4,.35);
SHRINE_TRIALS.forEach(([x,z],k)=>shrinePoint(x,z,3.5,["shrineChain","shrineRune","shrineRoots"][k],()=>shrineOnFoot()&&!shrineState.trials[k]));
SHRINE_STATUES.forEach(([x,z],k)=>shrinePoint(x,z,5.4,islands[k+1].key,()=>shrineOnFoot()&&questComplete(shrine,"gate"),()=>["↑","→","↓","←"][shrineState.faces[k]]));
SHRINE_MEMORIES.forEach(([x,z],k)=>shrinePoint(x,z,3.2,islands[k+1].key,()=>shrineOnFoot()&&questComplete(shrine,"gate"),()=>shrineState.clues[k]?"✓":"✧"));
shrinePoint(0,23,9.8,"shrineGate",()=>shrineOnFoot()&&!questComplete(shrine,"gate"));
shrinePoint(...SHRINE_GOAL,7.8,"shrineCentral",()=>shrineOnFoot()&&questComplete(shrine,"statues"));
shrinePoint(34,-19,4.9,"shrineSeal",()=>shrineOnFoot()&&questComplete(shrine,"gate")&&(earlierSecrets()===10||shrineNear(34,-19,16)));
shrineRow=document.createElement("span");
shrineRow.id="shrineRow";
shrineRow.hidden=true;
$("journal").append(shrineRow);
for(let j=0;j<7;j++){let a=j*TAU/7;rock(ruins,Math.cos(a)*6.2,1,Math.sin(a)*6.2,.68,0x80918c)}
}

let shrineState,shrinePanel="",shrineSelected=-1,shrineIndex=0,shrineFeedback="",shrineChoices=[],shrineLastProgress=0,shrineHintShown=false,shrineWasOnFoot=false,worldSelected=0;
function newShrineState(){return {trials:[false,false,false],pulls:0,cuts:0,clues:[false,false,false,false,false],faces:[0,0,1,0,2],order:[2,4,0,1,3],story:0,secret:false}}
function shrineOnFoot(){return mode===ON_FOOT&&footIsland===shrine}
function shrineNear(x,z,r=3.5){return shrineOnFoot()&&Math.hypot(person.position.x-shrine.x-x,person.position.z-shrine.z-z)<=r}
function earlierSecrets(){return caySecrets.filter(Boolean).length+shipState.secrets.filter(Boolean).length+fogState.secrets.filter(Boolean).length+volcState.secrets.filter(Boolean).length+Number(villageState.golden)+Number(villageState.journal)}
function secretTotal(){return earlierSecrets()+Number(shrineState.secret)}
function adventureDone(){return islandComplete(shrine)}
function shrineStage(){return !questComplete(shrine,"gate")?"gate":!questComplete(shrine,"statues")?"statues":!questComplete(shrine,"compass")?"compass":!questComplete(shrine,"ending")?"ending":"done"}
function shrineMark(){shrineLastProgress=playSeconds;shrineHintShown=false}
function shrineSolvedCount(){return shrineState.faces.filter((d,k)=>d===SHRINE_ANSWERS[k]&&shrineState.clues[k]).length}
function shrineShardCount(){return shrineState.order.filter((n,k)=>n===k).length}
function shrineTargetLocal(){const s=shrineStage();if(s==="gate"){return SHRINE_TRIALS[shrineState.trials.findIndex(x=>!x)]||[0,24]}if(s==="statues"){const k=shrineState.clues.findIndex(x=>!x);if(k>=0)return SHRINE_MEMORIES[k];return SHRINE_STATUES[shrineState.faces.findIndex((d,j)=>d!==SHRINE_ANSWERS[j])]||SHRINE_GOAL}return SHRINE_GOAL}
function shrineCollision(px,pz){const x=person.position.x-shrine.x,z=person.position.z-shrine.z;
 if(!questComplete(shrine,"gate")&&z<24.5){person.position.z=shrine.z+24.5;footVZ=0}
 else if(questComplete(shrine,"gate")&&Math.abs(x)>4.7&&Math.abs(x)<39.5&&Math.abs(z-23)<1.55){person.position.z=shrine.z+(pz>=shrine.z+23?24.55:21.45);footVZ=0}
 if(earlierSecrets()<10&&x>28&&x<40&&z<-18&&z>-32){person.position.x=px;person.position.z=pz;footVX=footVZ=0}
 // Keep the walls of the secret archive solid even when the door opens.
 if(earlierSecrets()>=10&&z<-19&&z>-31&&((x>28.3&&x<29.7)||(x>38.3&&x<39.7))){person.position.x=px;footVX=0}
}
function updateShrineVisuals(){ruins.visible=isUnlocked(shrine);if(shrine.mist)shrine.mist.visible=!isUnlocked(shrine);
 shrineGateGroup.visible=!questComplete(shrine,"gate");shrineSealLights.forEach((g,k)=>g.visible=shrineState.trials[k]);shrineTrialProps.forEach((g,k)=>g.visible=!shrineState.trials[k]);
 shrineStatueModels.forEach((g,k)=>g.rotation.y=-shrineState.faces[k]*Math.PI/2);shrineShards.forEach((g,k)=>g.visible=questComplete(shrine,"compass")||questComplete(shrine,"statues")&&shrineState.order[k]===k);
 shrineSecretDoor.visible=earlierSecrets()<10;shrineArchive.visible=earlierSecrets()===10;
}
function shrineContext(){
 if(!shrineOnFoot())return "";
 if(!questComplete(shrine,"gate")){const k=SHRINE_TRIALS.findIndex((p,j)=>!shrineState.trials[j]&&shrineNear(...p,4));if(k===0)return "shrineHook";if(k===1)return "shrineLantern";if(k===2)return activeTool===2?"shrineAxe":"shrineEquip";return ""}
 if(shrineNear(34,-19,3)&&earlierSecrets()<10)return "shrineRoomLocked";
 if(shrineNear(34,-27,3)&&earlierSecrets()===10&&!shrineState.secret)return "shrineRoom";
 const m=SHRINE_MEMORIES.findIndex(p=>shrineNear(...p,3));if(m>=0)return "shrineRead";
 const k=SHRINE_STATUES.findIndex(p=>shrineNear(...p,3.25));if(k>=0&&!questComplete(shrine,"statues"))return "shrineRotate";
 if(shrineNear(...SHRINE_GOAL,5.5)&&questComplete(shrine,"statues"))return !questComplete(shrine,"compass")?"shrineAltar":"shrineEnding";return "";
}
function shrineTrialDone(k){shrineState.trials[k]=true;progress.shrine.gate=shrineState.trials.filter(Boolean).length;shrineMark();sound("rune");toast(questComplete(shrine,"gate")?"shrineGateOpen":"shrineTrialDone")}
function shrineInteract(m){
 if(m==="shrineHook"&&hasHook()){shrineState.pulls=Math.min(2,shrineState.pulls+1);fogHookUntil=time+.9;shrineMark();sound("pickup");if(shrineState.pulls===2)shrineTrialDone(0);else toast("shrinePull",{n:shrineState.pulls})}
 else if(m==="shrineLantern"&&hasBrightLantern())openShrinePanel("lantern")
 else if(m==="shrineEquip"){selectSlot(2);return}
 else if(m==="shrineAxe"&&hasBetterAxe()&&activeTool===2){if(time<chopReadyAt)return;chopReadyAt=time+.42;chopUntil=time+.65;shrineState.cuts=Math.min(3,shrineState.cuts+1);shrineMark();sound("chop");if(shrineState.cuts===3)shrineTrialDone(2);else toast("shrineRootHit",{n:shrineState.cuts})}
 else if(m==="shrineRead"){shrineIndex=SHRINE_MEMORIES.findIndex(p=>shrineNear(...p,3));if(shrineIndex<0)return;if(!shrineState.clues[shrineIndex]){shrineState.clues[shrineIndex]=true;shrineMark();sound("pickup")}openShrinePanel("memory")}
 else if(m==="shrineRotate"){shrineIndex=SHRINE_STATUES.findIndex(p=>shrineNear(...p,3.25));if(shrineIndex<0)return;openShrinePanel("statue")}
 else if(m==="shrineAltar"&&shardCount()===5)openShrinePanel("puzzle")
 else if(m==="shrineEnding"){if(adventureDone())openShrinePanel("summary");else openShrinePanel("story")}
 else if(m==="shrineRoomLocked"){toast("shrineSecretNeed",{n:earlierSecrets()});return}
 else if(m==="shrineRoom"){shrineState.secret=true;sound("rune");toast("shrineSecretFound");openShrinePanel("archive")}
 updateQuestVisuals();updateHUD();saveGame()
}
function shrineHintKey(){const s=shrineStage();return s==="gate"?"shrineHintTrials":s==="statues"?"shrineHintStatues":s==="compass"?"shrineHintPuzzle":"shrineHintEnd"}
function shrineUpdate(dt){if(!shrineOnFoot()||adventureDone()){shrineWasOnFoot=false;return}
 if(!shrineWasOnFoot){shrineWasOnFoot=true;shrineMark()}
 if(!shrineHintShown&&playSeconds-shrineLastProgress>=60){shrineHintShown=true;toast(shrineHintKey());toastUntil=time+8;if(shrinePanel)renderShrinePanel()}
}
function openShrinePanel(type){if(villagePanel||forgeOpen||shipMapOpen)return;clearInput();cancelFishing();closeCraft();shrinePanel=type;shrineSelected=-1;shrineFeedback="";if(type==="map")worldSelected=adventureDone()&&manualTarget>=0?manualTarget:islands.indexOf(objectiveTarget());$("shrineModal").classList.add("open");renderShrinePanel()}
function closeShrinePanel(force=false){if(shrinePanel==="story"&&!force){saveGame()}shrinePanel="";shrineSelected=-1;$("shrineModal").classList.remove("open");clearInput();renderer.domElement.focus?.()}
function renderShrinePanel(){if(!shrinePanel)return;let title="",body="",status="",choices=[],close=t("shrineClose");const p=shrinePanel;$("shrineModal").classList.toggle("story",p==="story");const choice=(label,act,disabled=false)=>({label,act,disabled});
 if(p==="lantern"){title=t("shrineLanternTitle");body=t("shrineLanternClue");choices=[choice(t("shrineMoon"),"wrong"),choice(t("shrineSun"),"sun"),choice(t("shrineWave"),"wrong")]}
 if(p==="memory"){title=islandName(islands[shrineIndex+1]);body=t("shrineMem"+shrineIndex)}
 if(p==="statue"){title=islandName(islands[shrineIndex+1]);body=t("shrineStatueHelp")+"\n"+t(shrineState.clues[shrineIndex]?"shrineMem"+shrineIndex:"shrineReadFirst");status=t("shrineFacing",{dir:t(SHRINE_DIRECTIONS[shrineState.faces[shrineIndex]])});choices=SHRINE_DIRECTIONS.map((key,k)=>choice(t(key),"face"+k))}
 if(p==="puzzle"){title=t("shrinePuzzleTitle");body=t("shrinePuzzleHelp");status=t("shrinePlaced",{n:shrineShardCount()});choices=shrineState.order.map((n,k)=>choice(t("shrineSocket",{n:k+1})+" · "+islandName(islands[k+1])+"\n"+SHRINE_ART[n]+" "+islandName(islands[n+1]),"shard"+k))}
 if(p==="story"){title=t("shrineStoryTitle");body=t("shrineStory"+shrineState.story);status=(shrineState.story+1)+" / 3";choices=[choice(t(shrineState.story===2?"shrineFinish":"shrineNext"),"next")]}
 if(p==="archive"){title=t("shrineSeal");body=t("shrineRoomStory")}
 if(p==="map"){title=t("worldMap");body=t("worldMapHelp");status=t("worldSelected",{island:islandName(islands[worldSelected])});choices=islands.map((i,k)=>choice((isUnlocked(i)?"":"🔒 ")+islandName(i),"island"+k,!isUnlocked(i)));if(adventureDone()){choices.push(choice(t("worldNavigate"),"navigate"));choices.push(choice(t("worldFast"),"fast"));choices.push(choice(t("worldStats"),"summary"))}}
 if(p==="summary"){title=t("worldComplete");body=t("worldFree");status=t("worldTime")+" · "+t("worldMinutes",{h:Math.floor(playSeconds/3600),m:Math.floor(playSeconds/60)%60})+"\n"+t("worldSecrets")+" · "+secretTotal()+"/11\n"+t("worldFish")+" · "+totalCaught+(legacyStats?"\n"+t("worldLegacy"):"");choices=[choice(t("worldContinue"),"continue"),choice(t("worldMap"),"map"),choice(t("worldNew"),"confirm")]}
 if(p==="confirm"){title=t("worldNew");body=t("worldConfirm");choices=[choice(t("worldCancel"),"summary"),choice(t("worldStart"),"restart")]}
 if(shrineFeedback)status+=(status?"\n":"")+t(shrineFeedback);
 if(shrineHintShown&&["lantern","statue","puzzle","memory","story"].includes(p))status+=(status?"\n":"")+t(shrineHintKey());
 $("shrinePanelTitle").textContent=title;$("shrinePanelText").textContent=body;$("shrinePanelStatus").textContent=status;$("shrinePanelClose").textContent=close;
 $("worldChart").hidden=p!=="map";for(let k=0;k<islands.length;k++){const b=$("worldPin"+k),i=islands[k];b.textContent=islandName(i);b.disabled=!isUnlocked(i);b.classList.toggle("selected",worldSelected===k);b.style.left=(8+(i.x+320)/590*78)+"%";b.style.top=(10+(i.z+560)/590*78)+"%"}
 shrineChoices=choices;for(let j=0;j<10;j++){const b=$("shrineChoice"+j),c=choices[j];b.hidden=!c;b.disabled=!c||c.disabled;b.textContent=c?c.label:"";b.classList.toggle("selected",!!c&&(p==="puzzle"&&shrineSelected===j||p==="statue"&&shrineState.faces[shrineIndex]===j||p==="map"&&worldSelected===j));b.setAttribute("aria-pressed",String(b.classList.contains("selected")))}
}
function travelTo(i){if(!adventureDone()||!isUnlocked(i)||!i.playable)return false;shipCrossRun=false;cancelFishing();clearInput();closeCraft();resetFoam();wake.visible=false;floating.add(person);person.position.set(.77,.61,.98);person.rotation.set(0,0,0);mode=SAILING;footIsland=null;raftReturnHelm();boat.position.set(i.x,0,i.z+i.r+4+raftDockBonus());yaw=0;boat.rotation.y=0;sailVX=sailVZ=footVX=footVZ=0;speed=walkSpeed=0;boardGrace=.2;manualTarget=islands.indexOf(i);discover(i);closeShrinePanel();resetCameraState();updateCamera(1,true);toast("worldTravelled",{island:i.key});updateHUD();saveGame();return true}
function shrinePanelAction(j){const c=shrineChoices[j];if(!c||c.disabled)return;const a=c.act,p=shrinePanel;
 if(p==="lantern"){if(a==="sun"){shrineTrialDone(1);closeShrinePanel()}else{shrineFeedback="shrineWrong";renderShrinePanel();return}}
 else if(p==="statue"){const d=Number(a.slice(-1));if(!shrineState.clues[shrineIndex]){shrineFeedback="shrineReadFirst";renderShrinePanel();return}if(d!==shrineState.faces[shrineIndex]){shrineState.faces[shrineIndex]=d;if(d===SHRINE_ANSWERS[shrineIndex])shrineMark();sound("pickup")}progress.shrine.statues=shrineSolvedCount();if(questComplete(shrine,"statues")){sound("rune");toast("shrineStatuesDone");closeShrinePanel()}else renderShrinePanel()}
 else if(p==="puzzle"){const k=Number(a.slice(-1));if(shrineSelected<0){shrineSelected=k;renderShrinePanel();return}if(shrineSelected!==k){const ar=shrineState.order,before=shrineShardCount();[ar[shrineSelected],ar[k]]=[ar[k],ar[shrineSelected]];if(shrineShardCount()>before)shrineMark()}shrineSelected=-1;if(shrineShardCount()===5){progress.shrine.compass=1;shrineState.story=0;sound("rune");toast("shrinePuzzleDone");openShrinePanel("story")}else renderShrinePanel()}
 else if(p==="story"){if(shrineState.story<2){shrineState.story++;shrineMark();sound("rune");renderShrinePanel()}else{progress.shrine.ending=1;manualTarget=islands.indexOf(shrine);shrineMark();sound("rune");openShrinePanel("summary")}}
 else if(p==="map"){if(a.startsWith("island")){worldSelected=Number(a.slice(-1));renderShrinePanel();return}if(a==="navigate"){manualTarget=worldSelected;toast("worldSelected",{island:islands[worldSelected].key});closeShrinePanel()}else if(a==="fast"){travelTo(islands[worldSelected]);return}else if(a==="summary"){openShrinePanel("summary");return}}
 else if(p==="summary"){if(a==="continue"){closeShrinePanel()}else{openShrinePanel(a==="map"?"map":"confirm");return}}
 else if(p==="confirm"){if(a==="restart"){closeShrinePanel(true);reset();updateDay(0);saveGame();return}else{openShrinePanel("summary");return}}
 updateQuestVisuals();updateHUD();saveGame()
}

function initShrineEvents(){
$("worldMapButton").addEventListener("click",()=>openShrinePanel("map"));$("worldStatsButton").addEventListener("click",()=>openShrinePanel("summary"));$("shrinePanelClose").addEventListener("click",()=>closeShrinePanel());
for(let k=0;k<10;k++)$("shrineChoice"+k).addEventListener("click",()=>shrinePanelAction(k));
for(let k=0;k<islands.length;k++)$("worldPin"+k).addEventListener("click",()=>{if(shrinePanel==="map"&&isUnlocked(islands[k])){worldSelected=k;renderShrinePanel()}});
}

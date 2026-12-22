"use strict";

// Fishing Village — geometry, puzzles, local state and interactions.
let villageRoot,villageDetails,VILLAGE_DOCK,VILLAGE_RIVER,VILLAGE_POND,VILLAGE_RIVER_STAND,VILLAGE_POND_STAND,VILLAGE_CAMP,VILLAGE_COOK,VILLAGE_LIGHT,VILLAGE_JOURNAL,VILLAGE_FISH,VILLAGE_HABITATS,VILLAGE_RECIPE,VILLAGER_DEFS,villageNPCs,villageWalls,villageWaterMat,villageWood,villageRoof,villagePlank,villagePierMat,VILLAGE_BRIDGES,pond,feastDishes,villageFire,villageFlames,villageFireLight,lighthouse,lighthouseLamp,lighthouseLight,beamMat,lighthouseBeam,fishJournalMesh,villageRow,villageRecipeRow,villageJournalButton;
function villageHouse(x,z,w,d,color){const g=new T.Group();villageDetails.add(g);g.position.set(x,.94,z);box(g,mat(color),0,1.8,0,w,3.6,d);for(const side of [-1,1]){const roof=box(g,villageRoof,0,3.75,side*d*.27,w+.6,.22,d*.66);roof.rotation.x=side*.45}box(g,villagePierMat,0,.9,d*.51,1.3,1.8,.10);for(const dx of [-w*.29,w*.29])box(g,mat(0xa4d5dc),dx,2.0,d*.51,.8,.7,.11);villageWalls.push({x,z,w,d})}
function buildVillager(q,k){const g=new T.Group();villageRoot.add(g);g.position.set(q.x,.94,q.z);const clothes=mat(q.shirt),skinMat=mat(q.skin),hairMat=mat(q.hair);const scale=[1.02,1.13,.93,1.16,1.05][k];g.scale.setScalar(scale);
 for(const sx of [-.14,.14]){box(g,mat(0x4d5050),sx,.32,0,.22,.62,.25);box(g,mat(0x514437),sx,.10,-.07,.25,.17,.37)}
 box(g,clothes,0,.94,0,.55,.69,.36);for(const sx of [-.34,.34]){box(g,clothes,sx,1.07,0,.18,.38,.25);mesh(g,icoGeo,skinMat,sx,.77,0,.12,.16,.12)}
 mesh(g,icoSmooth,skinMat,0,1.55,0,.28,.31,.27);mesh(g,icoSmooth,hairMat,0,1.69,.10,.28,.20,.19);for(const sx of [-.095,.095])mesh(g,icoGeo,mat(0x34434b),sx,1.59,-.236,.036,.036,.025);
 if(q.hat){cylinder(g,mat(q.hat),0,1.82,0,.43,.075);cylinder(g,mat(q.hat),0,1.95,0,.25,.25)}else if(k===4){box(g,mat(0xffe4a4),0,.92,-.20,.44,.66,.035);mesh(g,icoGeo,hairMat,0,1.75,.21,.15,.16,.13)}else{box(g,mat(0xa98c69),0,1.03,.23,.38,.45,.16)}
 villageNPCs.push({...q,g,k});}
function villagePoint(x,z,y,key,visible,dynamic=null){const label=document.createElement("div");label.className="world-label quest-point";labelRoot.append(label);questPoints.push({x:village.x+x,z:village.z+z,y,key,visible:()=>isUnlocked(village)&&visible(),label,fogPoint:true,fogSymbol:dynamic})}
function initVillage(){
villageRoot=village.group;
villageDetails=new T.Group();
villageRoot.add(villageDetails);
VILLAGE_DOCK=[0,40];
VILLAGE_RIVER={x:-17,z0:-17,z1:22,w:8};
VILLAGE_POND={x:20,z:-3,r:7};
VILLAGE_RIVER_STAND=[-11,1];
VILLAGE_POND_STAND=[20,5.6];
VILLAGE_CAMP=[-8,31];
VILLAGE_COOK=[0,12];
VILLAGE_LIGHT=[0,-35];
VILLAGE_JOURNAL=[-30,-18];
VILLAGE_FISH=["villageDockFish","villageRiverFish","villagePondFish","villageSeaFish"];
VILLAGE_HABITATS=["villageHarbor","villageRiver","villagePond","villageSea"];
VILLAGE_RECIPE=["villageIngredientFish","villageIngredientHerbs","villageIngredientSalt","villageIngredientServe"];
VILLAGER_DEFS=[
 {name:"villageMai",x:-9,z:25,shirt:0x4f9aa7,skin:0xd4a173,hair:0x49372f,hat:0xe3cb8f},
 {name:"villageBao",x:-10,z:-6,shirt:0x71965e,skin:0xb88461,hair:0x332c2a,hat:null},
 {name:"villageLinh",x:25,z:9,shirt:0xd98878,skin:0xe2b590,hair:0x573c37,hat:0xd5a8cc},
 {name:"villageTan",x:10,z:-28,shirt:0x666f9f,skin:0xc99269,hair:0x4c4137,hat:0x9aafba},
 {name:"villageHuong",x:0,z:12,shirt:0xe8b85b,skin:0xe2b18a,hair:0x503b37,hat:null}
];
villageNPCs=[];
villageWalls=[];
villageWaterMat=mat(0x359d9e);
villageWood=mat(0xac8054);
villageRoof=mat(0xb96849);
villagePlank=mat(0xd1a66e);
villagePierMat=mat(0x72513a);
VILLAGE_BRIDGES=[8,-10];
for(const [x,z,w,d,c] of [[-26,19,6,5,0xf1c99c],[10,26,6,5,0xd8c8a0],[27,19,6.5,5,0xf1cead],[-28,-5,6,5,0xe9bda8],[11,-15,6,5,0xd5d6ab],[22,-22,6,5,0xf1c99c]])villageHouse(x,z,w,d,c);
for(const [x,z] of [[-33,23],[-28,5],[32,10],[30,-10],[-13,-28],[17,-31],[0,26],[-26,-22]])palm(villageDetails,x,z,between(.9,1.3));
for(let j=0;j<16;j++)box(villageDetails,villagePlank,0,.91,31+j*.88,5,.25,.82);
for(const x of [-2.65,2.65])for(const z of [33,39,44])cylinder(villageDetails,villagePierMat,x,1.03,z,.22,1.8);
for(let j=0;j<6;j++)box(villageDetails,villagePlank,3+j*.85,.92,37, .8,.24,3.0);
box(villageDetails,villageWaterMat,VILLAGE_RIVER.x,.98,(VILLAGE_RIVER.z0+VILLAGE_RIVER.z1)/2,VILLAGE_RIVER.w,.045,VILLAGE_RIVER.z1-VILLAGE_RIVER.z0);
for(const x of [-21.3,-12.7])box(villageDetails,villagePierMat,x,1.01,2.5,.22,.17,39);
for(const z of VILLAGE_BRIDGES){box(villageDetails,villagePlank,-17,1.12,z,9.7,.27,3.3);for(let j=0;j<9;j++)box(villageDetails,villageWood,-21+j,1.262,z,.075,.03,3.3)}
pond=mesh(villageDetails,new T.CircleGeometry(VILLAGE_POND.r,36),villageWaterMat,VILLAGE_POND.x,.983,VILLAGE_POND.z);
pond.rotation.x=-Math.PI/2;
for(let j=0;j<12;j++){const a=j*TAU/12;rock(villageDetails,20+Math.cos(a)*7.3,.95,-3+Math.sin(a)*7.3,.38,0x879b85)}
box(villageDetails,mat(0xceb78b),0,.973,11,12,.065,11);
for(const [x,z] of [[-5,9],[5,9]]){box(villageDetails,villageWood,x,1.55,z,2.5,1.2,1.7);for(const dx of [-1.1,1.1])cylinder(villageDetails,villagePierMat,x+dx,2.0,z,.11,2.1);box(villageDetails,mat(x<0?0xe8a963:0x74bdb2),x,3,z,3.0,.17,2.0)}
box(villageDetails,villagePlank,0,1.55,15,5.5,1.1,1.55);
for(const x of [-2,0,2]){cylinder(villageDetails,mat(0xe7d9a8),x,2.15,15,.42,.10)}
feastDishes=new T.Group();
villageRoot.add(feastDishes);
for(const x of [-2,0,2])mesh(feastDishes,icoGeo,mat(0xe49d59),x,2.25,15,.35,.15,.27);
feastDishes.visible=false;
villageFire=new T.Group();
villageRoot.add(villageFire);
villageFire.position.set(VILLAGE_CAMP[0],.94,VILLAGE_CAMP[1]);
for(let j=0;j<9;j++){const a=j*TAU/9;rock(villageFire,Math.cos(a)*1.05,.15,Math.sin(a)*1.05,.30,0x7f7969)}
for(let j=0;j<3;j++)log(villageFire,0,.15,0,1.3,j*TAU/3,0x79513b);
villageFlames=[];
for(let j=0;j<4;j++)villageFlames.push(mesh(villageFire,coneGeo,mat(j%2?0xffd158:0xff8e39,{emissive:0xff8030,emissiveIntensity:.9}),between(-.25,.25),.65,between(-.25,.25),.32,.85,.32));
villageFireLight=new T.PointLight(0xff9a52,0,12,2);
villageFireLight.position.y=1.45;
villageFire.add(villageFireLight);
box(villageDetails,villageWood,-11,1.12,33,2.0,.4,1.0);
VILLAGER_DEFS.forEach(buildVillager);
lighthouse=new T.Group();
villageDetails.add(lighthouse);
lighthouse.position.set(0,.94,-35);
cylinder(lighthouse,mat(0x8c9990),0,.18,0,3.9,.36);
for(let j=0;j<5;j++)cylinder(lighthouse,mat(j%2?0xc06d58:0xf6dfb7),0,.93+j*1.18,0,2.0-j*.14,1.17);
cylinder(lighthouse,mat(0x725e51),0,6.35,0,1.8,.20);
for(const x of [-.93,.93])for(const z of [-.93,.93])box(lighthouse,mat(0x715b47),x,7.0,z,.14,1.20,.14);
mesh(lighthouse,coneGeo,mat(0x8f5d44),0,8.15,0,1.72,1.3,1.72);
box(lighthouse,mat(0x725b42),0,1.0,2.02,.9,1.8,.15);
lighthouseLamp=new T.Group();
villageRoot.add(lighthouseLamp);
lighthouseLamp.position.set(0,8.0,-35);
mesh(lighthouseLamp,icoSmooth,mat(0xffdf87,{emissive:0xffc04b,emissiveIntensity:1.5}),0,0,0,.75,.8,.75);
lighthouseLight=new T.PointLight(0xffd27c,0,18,2);
lighthouseLamp.add(lighthouseLight);
beamMat=new T.MeshBasicMaterial({color:0xffe6a0,transparent:true,opacity:.15,depthWrite:false,side:T.DoubleSide});
lighthouseBeam=mesh(lighthouseLamp,coneGeo,beamMat,0,0,-8,3.0,15,3.0);
lighthouseBeam.rotation.x=-Math.PI/2;
lighthouseLamp.visible=false;
fishJournalMesh=new T.Group();
villageRoot.add(fishJournalMesh);
fishJournalMesh.position.set(...[VILLAGE_JOURNAL[0],1.04,VILLAGE_JOURNAL[1]]);
box(fishJournalMesh,mat(0x547c88),0,.05,0,.66,.14,.87);
box(fishJournalMesh,mat(0xe4d0a3),0,.13,0,.57,.04,.76);
mesh(fishJournalMesh,icoGeo,mat(0xffd67b,{emissive:0xb88729,emissiveIntensity:.5}),0,.75,0,.18,.25,.18);
villagePoint(0,39,3,"villageHarbor",()=>mode===SAILING||villageOnFoot());
villagePoint(-11,1,2.8,"villageRiver",()=>villageOnFoot());
villagePoint(20,5.6,2.8,"villagePond",()=>villageOnFoot());
villagePoint(-8,31,3.0,"villageFire",()=>villageOnFoot());
villagePoint(0,-35,9.4,"villageCape",()=>villageOnFoot());
villageNPCs.forEach(o=>villagePoint(o.x,o.z,2.8,o.name,()=>villageOnFoot(),()=>!villageState.met[o.k]?"!":o.k<4&&villageState.caught[o.k]&&!villageState.delivered[o.k]?"🐟":""));
villageRow=document.createElement("span");
villageRow.id="villageRow";
villageRow.hidden=true;
$("journal").append(villageRow);
villageRecipeRow=document.createElement("span");
villageRecipeRow.id="villageRecipeRow";
villageRecipeRow.hidden=true;
$("journal").append(villageRecipeRow);
villageJournalButton=document.createElement("button");
villageJournalButton.id="villageJournalButton";
villageJournalButton.type="button";
villageJournalButton.hidden=true;
$("journal").append(villageJournalButton);
}

let villageState,villagePanel="",villageTalkIndex=0,villageTalkThanks=false,villageFeedback="",castVillageHabitat=-1,castVillageFish="",villagePanelChoices=[];
function newVillageState(){return {met:[false,false,false,false,false],caught:[false,false,false,false],delivered:[false,false,false,false],golden:false,journal:false,pondCatches:0,cooked:0,pending:""}}
function hasRecipe(){return islandComplete(village)}
function villageOnFoot(){return mode===ON_FOOT&&footIsland===village}
function villageNear(x,z,r=3){return villageOnFoot()&&Math.hypot(person.position.x-village.x-x,person.position.z-village.z-z)<=r}
function villageCampNear(){return villageNear(...VILLAGE_CAMP,5.0)}
function villageStage(){return !questComplete(village,"meet")?"meet":!questComplete(village,"fish")?"fish":!questComplete(village,"deliver")?"deliver":!questComplete(village,"feast")?"feast":!questComplete(village,"light")?"light":"done"}
function villageHabitat(){
 if(!isUnlocked(village))return -1;
 if(villageOnFoot()){
  const x=person.position.x-village.x,z=person.position.z-village.z;
  if(Math.abs(x)<5.9&&z>=35&&z<=43)return 0;
  if(z>=VILLAGE_RIVER.z0-1&&z<=VILLAGE_RIVER.z1+1&&Math.abs(Math.abs(x-VILLAGE_RIVER.x)-VILLAGE_RIVER.w/2)<=3.4)return 1;
  const d=Math.hypot(x-VILLAGE_POND.x,z-VILLAGE_POND.z);if(d>=VILLAGE_POND.r-.6&&d<=VILLAGE_POND.r+3.8)return 2;
 }
 if(mode===SAILING){const d=boatDistance(village);if(d>=village.r+12&&d<=village.r+95)return 3}
 return -1;
}
function villageFishAtBite(habitat){if(habitat<0)return "";if(habitat===3&&!(dayClock>=.58&&dayClock<.88))return "villageCommonFish";if(!questComplete(village,"meet"))return "villageCommonFish";return VILLAGE_FISH[habitat]}
function villageCatch(habitat,kind){
 if(habitat<0||!kind)return false;
 if(habitat===2&&questComplete(village,"meet")&&villageState.caught[2]){villageState.pondCatches++;if(!villageState.golden&&villageState.pondCatches>=2){villageState.golden=true;toast("villageGoldenFound");sound("pickup");saveGame();updateHUD();return true}}
 const k=VILLAGE_FISH.indexOf(kind);
 if(k>=0&&questComplete(village,"meet")&&!villageState.caught[k]){villageState.caught[k]=true;progress.village.fish=villageState.caught.filter(Boolean).length;toast("villageReserved",{fish:kind,n:progress.village.fish});sound("pickup");saveGame();updateHUD();return true}
 villageState.pending=kind;openVillagePanel("catch");saveGame();return true;
}
function villageTargetLocal(){
 const stage=villageStage(),p=actorPosition(),x=p.x-village.x,z=p.z-village.z;
 if(stage==="meet"){let best=null,d=Infinity;villageNPCs.forEach(o=>{if(villageState.met[o.k])return;const q=Math.hypot(o.x-x,o.z-z);if(q<d){d=q;best=o}});return best?[best.x,best.z]:VILLAGE_COOK}
 if(stage==="fish"){const k=villageState.caught.findIndex(v=>!v);if(k===0)return VILLAGE_DOCK;if(k===1)return VILLAGE_RIVER_STAND;if(k===2)return VILLAGE_POND_STAND;if(k===3){if(dayClock<.58||dayClock>=.88)return VILLAGE_CAMP;return [boat.position.x-village.x,boat.position.z-village.z]}}
 if(stage==="deliver"){let best=null,d=Infinity;villageNPCs.forEach(o=>{if(o.k>=4||villageState.delivered[o.k])return;const q=Math.hypot(o.x-x,o.z-z);if(q<d){d=q;best=o}});return best?[best.x,best.z]:VILLAGE_COOK}
 return stage==="feast"?VILLAGE_COOK:VILLAGE_LIGHT;
}
function villageNPCNear(){if(!villageOnFoot())return -1;let k=-1,d=3.1;villageNPCs.forEach(o=>{const q=Math.hypot(person.position.x-village.x-o.x,person.position.z-village.z-o.z);if(q<d){d=q;k=o.k}});return k}
function openVillagePanel(type){if(shrinePanel)return;clearInput();cancelFishing();closeCraft();villagePanel=type;villageFeedback="";$("villageModal").classList.add("open");renderVillagePanel()}
function closeVillagePanel(force=false){if(villagePanel==="catch"&&villageState?.pending&&!force)return;villagePanel="";villageFeedback="";$("villageModal").classList.remove("open");clearInput();renderer.domElement.focus?.()}
function renderVillagePanel(){
 if(!villagePanel)return;let title="",body="",status="",choices=[];
 if(villagePanel==="talk"){const k=villageTalkIndex;title=t(VILLAGER_DEFS[k].name);body=t(villageTalkThanks?"villageThanks"+k:"villageTalk"+k);if(k<4)status=t(VILLAGE_FISH[k])+" · "+t(villageState.delivered[k]?"villageDelivered":villageState.caught[k]?"villageCaught":"villageNotCaught")}
 if(villagePanel==="journal"){title=t("villageJournalTitle");body=VILLAGE_FISH.map((key,k)=>t(VILLAGER_DEFS[k].name)+" · "+t(key)+" · "+t(VILLAGE_HABITATS[k])+" · "+t(villageState.delivered[k]?"villageDelivered":villageState.caught[k]?"villageCaught":"villageNotCaught")).join("\n");status=(villageState.journal?t("villageCollection")+" · "+(villageState.golden?"✓ ":"○ ")+t("villageGoldenFish")+"\n"+t("villageGoldenHint"):"");}
 if(villagePanel==="camp"){title=t("villageRestTitle");body=t("villageRestText")+(hasRecipe()?"\n"+t("villageRecipeHelp"):"");status=t("villageFoodCount",{raw:fish,cooked:villageState.cooked});choices=[{key:"villageNight",act:"night"},{key:"villageMorning",act:"morning"}];if(hasRecipe())choices.push({key:"villageCookOne",act:"cook",disabled:fish<=0},{key:"villageEat",act:"eat",disabled:villageState.cooked<=0});}
 if(villagePanel==="catch"){title=t("villageCatchWrong",{fish:t(villageState.pending||"villageCommonFish")});body=t("villageFoodCount",{raw:fish,cooked:villageState.cooked});choices=[{key:"villageKeep",act:"keep"},{key:"villageRelease",act:"release"}]}
 if(villagePanel==="feast"){title=t("villageFeastTitle");body=t("villageFeastHelp");status=t("villageFeastQuest",{n:questValue(village,"feast")});choices=[{key:VILLAGE_RECIPE[2],act:"ingredient2"},{key:VILLAGE_RECIPE[0],act:"ingredient0"},{key:VILLAGE_RECIPE[3],act:"ingredient3"},{key:VILLAGE_RECIPE[1],act:"ingredient1"}]}
 if(villageFeedback)status+=(status?"\n":"")+t(villageFeedback);
 $("villagePanelTitle").textContent=title;$("villagePanelText").textContent=body;$("villagePanelProgress").textContent=status;$("villagePanelClose").textContent=t("villageClose");$("villagePanelClose").hidden=villagePanel==="catch";villagePanelChoices=choices;
 for(let i=0;i<4;i++){const b=$("villageChoice"+i),c=choices[i];b.hidden=!c;b.disabled=!!c?.disabled;b.textContent=c?t(c.key):""}
}
function villagePanelAction(i){
 const c=villagePanelChoices[i];if(!c||c.disabled)return;
 if(villagePanel==="catch"){if(!villageState.pending)return;if(c.act==="keep"){fish++;toast("villageKept")}else toast("villageReleased");villageState.pending="";closeVillagePanel();saveGame();updateHUD();return}
 if(villagePanel==="camp"){if(!nearCampfire()){closeVillagePanel();return}if(c.act==="night"||c.act==="morning"){dayClock=c.act==="night"?.61:.03;stamina=100;updateDay(0);toast(c.act==="night"?"villageRestedNight":"villageRestedDay");closeVillagePanel();saveGame();updateHUD();return}
  if(c.act==="cook"&&hasRecipe()&&fish>0){fish--;villageState.cooked++;villageFeedback="villageCooked";sound("pickup")}
  if(c.act==="eat"&&hasRecipe()&&villageState.cooked>0){villageState.cooked--;stamina=clamp(stamina+45,0,100);villageFeedback="villageAte";sound("pickup")}saveGame();updateHUD();renderVillagePanel();return
 }
 if(villagePanel==="feast"&&villageStage()==="feast"){const k=Number(c.act.slice(-1));if(k!==questValue(village,"feast")){villageFeedback="villageFeastWrong";renderVillagePanel();return}progress.village.feast++;sound("pickup");updateQuestVisuals();saveGame();if(questComplete(village,"feast")){closeVillagePanel();toast("villageFeastDone");updateHUD()}else{villageFeedback="";renderVillagePanel()}}
}

function initVillageEvents(){
for(let j=0;j<4;j++)$("villageChoice"+j).addEventListener("click",()=>villagePanelAction(j));$("villagePanelClose").addEventListener("click",()=>closeVillagePanel());
villageJournalButton.addEventListener("click",()=>{if(isUnlocked(village))openVillagePanel("journal")});
}

function updateVillageVisuals(){villageRoot.visible=isUnlocked(village);if(village.mist)village.mist.visible=!isUnlocked(village);fishJournalMesh.visible=!villageState.journal;feastDishes.visible=questComplete(village,"feast");lighthouseLamp.visible=questComplete(village,"light")}
function villageContext(){
 if(villageOnFoot()){
  const stage=villageStage(),k=villageNPCNear();
  if(villageNear(...VILLAGE_CAMP,2.5))return "villageCamp";
  if(k>=0){if(!villageState.met[k])return "villageTalk";if(stage==="deliver"&&k<4&&!villageState.delivered[k]&&villageState.caught[k])return "villageDeliver";if(stage==="feast"&&k===4)return "villageFeast";return "villageTalk"}
  if(stage==="light"&&villageNear(...VILLAGE_LIGHT,4.6))return "villageLight";
  if(!villageState.journal&&villageNear(...VILLAGE_JOURNAL,2.8))return "villageJournal";
  if(activeTool!==3&&villageCampNear())return "villageCamp";
 }
 if(activeTool!==3&&hasRecipe()&&nearCampfire())return "villageCamp";
 return "";
}
function villageInteract(m){
 if(m==="villageTalk"||m==="villageDeliver"){const k=villageNPCNear();if(k<0)return;villageTalkIndex=k;villageTalkThanks=false;
  if(!villageState.met[k]){villageState.met[k]=true;progress.village.meet=villageState.met.filter(Boolean).length;sound("pickup");toast(questComplete(village,"meet")?"villageMeetDone":"villageMeetProgress",{n:progress.village.meet})}
  if(m==="villageDeliver"&&villageStage()==="deliver"&&k<4&&villageState.caught[k]&&!villageState.delivered[k]){villageState.delivered[k]=true;progress.village.deliver=villageState.delivered.filter(Boolean).length;villageTalkThanks=true;sound("pickup");toast("villageDeliveredToast",{fish:VILLAGE_FISH[k],name:VILLAGER_DEFS[k].name,n:progress.village.deliver})}
  openVillagePanel("talk")
 }
 else if(m==="villageCamp"){openVillagePanel("camp")}
 else if(m==="villageFeast"){if(villageStage()!=="feast")return;openVillagePanel("feast")}
 else if(m==="villageJournal"){villageState.journal=true;sound("pickup");toast("villageJournalFound");openVillagePanel("journal")}
 else if(m==="villageLight"){if(villageStage()!=="light"||!villageNear(...VILLAGE_LIGHT,4.6))return;progress.village.light=1;sound("rune");toast("villageDone")}
 updateQuestVisuals();updateHUD();saveGame();
}
function villageCollision(previousX,previousZ){let nx=person.position.x-village.x,nz=person.position.z-village.z,px=previousX-village.x,pz=previousZ-village.z;for(const o of villageWalls){const wx=o.w/2+.32,wz=o.d/2+.32;if(Math.abs(nx-o.x)<wx&&Math.abs(nz-o.z)<wz){if(Math.abs(px-o.x)>=wx){nx=px;footVX=0}else if(Math.abs(pz-o.z)>=wz){nz=pz;footVZ=0}else{const ex=wx-Math.abs(nx-o.x),ez=wz-Math.abs(nz-o.z);if(ex<ez){nx=o.x+(nx>=o.x?wx:-wx);footVX=0}else{nz=o.z+(nz>=o.z?wz:-wz);footVZ=0}}}}
  const river=Math.abs(nx-VILLAGE_RIVER.x)<VILLAGE_RIVER.w/2-.1&&nz>VILLAGE_RIVER.z0&&nz<VILLAGE_RIVER.z1&&!VILLAGE_BRIDGES.some(z=>Math.abs(nz-z)<1.48),pond=Math.hypot(nx-VILLAGE_POND.x,nz-VILLAGE_POND.z)<VILLAGE_POND.r-.15;
  if(river||pond){nx=px;nz=pz;footVX=footVZ=0}person.position.x=village.x+nx;person.position.z=village.z+nz;
}

"use strict";

// Driftwood Cay — geometry, puzzles, local state and interactions.
let cayDetails,timberMat,plankMat,ropeMat,riverMat,bankMat,bridgeSections,treeNodes,workshop,secrets;
function questPoint(x,z,y,key,visible){const label=document.createElement("div");label.className="world-label quest-point";labelRoot.append(label);questPoints.push({x:cay.x+x,z:cay.z+z,y,key,visible,label})}
function initCay(){
cayDetails=new T.Group();
res.add(cayDetails);
timberMat=mat(0xa77446);
plankMat=mat(0xc69a61);
ropeMat=mat(0xf0d0a0);
riverMat=mat(0x267f8d);
bankMat=mat(0x736e55);
box(res,riverMat,0,.965,0,cay.r*1.82,.045,6.8);
for(const z of [-3.55,3.55])box(cayDetails,bankMat,0,.99,z,cay.r*1.82,.23,.28);
for(const x of [-1.8,1.8])for(const z of [-4.2,4.2])cylinder(cayDetails,timberMat,x,1.3,z,.19,.9);
for(const x of [-1.6,1.6])for(const z of [-4.1,4.1])box(cayDetails,plankMat,x,1.04,z,1.8,.22,1.3);
bridgeSections=[];
for(let n=0;n<4;n++){
 const g=new T.Group();res.add(g);g.position.z=3.0-n*2;
 for(let j=0;j<4;j++)box(g,plankMat,0,1.09,-.75+j*.5,3.8,.22,.46);
 for(const x of [-1.65,1.65])box(g,timberMat,x,.95,0,.22,.23,2);
 g.visible=false;bridgeSections.push(g);
}
treeNodes=[];
for(const [x,z] of TREE_POS){
 const g=new T.Group();res.add(g);g.position.set(x,.9,z);
 const trunk=new T.Group();g.add(trunk);
 cylinder(trunk,timberMat,0,2.1,0,.42,4.2);
 for(let j=0;j<5;j++){const a=j*TAU/5;mesh(trunk,icoGeo,mat(j%2?0x57955a:0x376e4c),Math.cos(a)*1.05,4.2+Math.sin(j)*.3,Math.sin(a)*1.05,1.6,1.65,1.6)}
 const stump=cylinder(g,timberMat,0,.31,0,.49,.62);stump.visible=false;
 const cap=cylinder(g,mat(0xe7bc7a),0,.64,0,.47,.055);cap.visible=false;
 const marker=mesh(g,icoGeo,mat(0xffdb77,{emissive:0xb57412,emissiveIntensity:.65}),0,6.25,0,.28,.43,.28);
 treeNodes.push({g,trunk,stump,cap,marker,x,z});
}
for(let j=0;j<24;j++){const a=between(0,TAU),r=between(13,35),x=Math.cos(a)*r,z=Math.sin(a)*r;if(Math.abs(z)<7||TREE_POS.some(([tx,tz])=>Math.hypot(x-tx,z-tz)<5))continue;palm(cayDetails,x,z,between(.8,1.35))}
for(let j=0;j<26;j++){const a=between(0,TAU),r=between(10,39),x=Math.cos(a)*r,z=Math.sin(a)*r;if(Math.abs(z)>7)rock(cayDetails,x,.91,z,between(.35,.85),0x889b85)}
for(let j=0;j<8;j++)box(cayDetails,plankMat,0,.87,35+j*.72,4,.25,.66);
for(const x of [-2.1,2.1])for(const z of [36,40])cylinder(cayDetails,timberMat,x,1.35,z,.16,1.3);
workshop=new T.Group();
cayDetails.add(workshop);
workshop.position.set(0,.94,-26);
box(workshop,plankMat,0,.12,0,7,.25,5);
for(const x of [-3,3])for(const z of [-2,2])cylinder(workshop,timberMat,x,1.85,z,.17,3.7);
for(const sign of [-1,1]){const roof=box(workshop,mat(0xe5b777),0,3.8+0.2,sign*1.3,7.6,.17,3.0);roof.rotation.x=sign*.38}
box(workshop,mat(0xf5dfac),0,1.25,-.8,3.2,1.7,.12);
box(workshop,timberMat,0,.55,1.1,2.0,.85,1.0);
secrets=[{x:-34,z:18},{x:24,z:-24}].map(({x,z})=>{const g=new T.Group();res.add(g);g.position.set(x,.86,z);box(g,mat(0xb9804d),0,.36,0,1.15,.72,.8);box(g,mat(0xf2c672),0,.72,0,1.24,.13,.85);box(g,mat(0xeec96a),0,.39,.42,.16,.22,.08);return {x,z,g}});
questPoint(0,39,3.5,"harborMarker",()=>mode===SAILING);
questPoint(0,5.8,3.6,"bridgeMarker",()=>!questComplete(cay,"bridge"));
questPoint(0,0,3.1,"bridgeOpen",()=>questComplete(cay,"bridge"));
questPoint(0,-26,5.4,"workshopMarker",()=>questComplete(cay,"bridge")&&!islandComplete(cay));
treeNodes.forEach((n,k)=>questPoint(n.x,n.z,6.8,"treeMarker",()=>!treeFelled(k)));
}

function nearTree(){if(mode!==ON_FOOT||footIsland!==cay)return -1;let best=-1,dBest=3.8;treeNodes.forEach((n,k)=>{const d=Math.hypot(person.position.x-cay.x-n.x,person.position.z-cay.z-n.z);if(!treeFelled(k)&&d<dBest){best=k;dBest=d}});return best}
function nearCayPoint(x,z,r=4){return mode===ON_FOOT&&footIsland===cay&&Math.hypot(person.position.x-cay.x-x,person.position.z-cay.z-z)<=r}
function nearSecret(){return secrets.findIndex((n,k)=>!caySecrets[k]&&nearCayPoint(n.x,n.z,3))}

function cayContext(){
 if(nearTree()>=0)return timberCount()>=4?"carry":activeTool===2?"chop":"equipAxe";
 if(nearSecret()>=0)return "secret";
 if(!questComplete(cay,"bridge")&&nearCayPoint(0,5.5,4.2))return timberCount()>=4?"bridge":"bridgeWait";
 if(questComplete(cay,"bridge")&&!questComplete(cay,"sail")&&nearCayPoint(0,-26,4.8))return "sailReward";
 return "";
}

function cayInteract(m){
 if(m==="carry"){toast("timberFull");return true;}
 if(m==="equipAxe"){selectSlot(2);return true;}
 if(m==="chop"){const k=nearTree();if(k<0||timberCount()>=4||time<chopReadyAt)return true;chopReadyAt=time+(hasBetterAxe()?.42:.72);chopUntil=time+.66;haptic();sound("chop");cayHits[k]++;
  if(treeFelled(k)){progress.cay.trees=cayHits.filter(h=>h>=TREE_HITS).length;wood+=2;toast("treeDone");sound("pickup")}else toast("treeHit",{n:cayHits[k],total:TREE_HITS});
 }
 else if(m==="bridgeWait"){toast("needTrees");return true;}
 else if(m==="bridge"){if(timberCount()<4||time<chopReadyAt)return true;chopReadyAt=time+.55;chopUntil=time+.5;sound("chop");progress.cay.bridge++;toast(questComplete(cay,"bridge")?"bridgeDone":"bridgePart",{n:progress.cay.bridge,total:4})}
 else if(m==="sailReward"){progress.cay.sail=1;sound("rune");toast("cayDone");}
 else if(m==="secret"){const k=nearSecret();if(k<0)return true;caySecrets[k]=true;wood+=3;stone+=2;stamina=100;sound("pickup");toast("secretFound")}
 else return false;
 updateQuestVisuals();syncProgress();updateHUD();saveGame();
 return true;
}

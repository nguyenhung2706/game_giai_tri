
"use strict";

// Only initGame installs events. The plan is a touchable 9x9 top-down grid;
// a matching coloured marker on the actual raft previews selected cells.
let raftBuildOpen=false,raftBuildKind="tile",raftBuildRot=0,raftBuildX=0,raftBuildZ=2,raftBuildCells=[];
function raftBusy(){return completed||!!shrinePanel||!!villagePanel||forgeOpen||shipMapOpen}
function raftCloseMenu(){const menu=$("settingsToggle");if(menu)menu.checked=false}
function raftCanBuild(){return mode===SAILING&&!raftBusy()}
function raftSetWalk(){
 if(!raftCanBuild()||raftBuildOpen)return;
 cancelFishing();closeCraft();clearInput();raftCloseMenu();sailVX=sailVZ=0;speed=walkSpeed=0;resetFoam();wake.visible=false;
 if(raftWalking)raftReturnHelm();else{raftWalking=true;raftWalkVX=raftWalkVZ=0;person.position.set(RAFT_HELM[0],RAFT_FLOOR,RAFT_HELM[1]);person.rotation.set(0,0,0)}
 toast(raftWalking?"raftWalkHint":"raftSailHint");updateHUD();saveGame()
}
function raftOpenBuild(){
 if(!raftCanBuild()||raftBuildOpen)return;
 clearInput();cancelFishing();closeCraft();raftCloseMenu();speed=sailVX=sailVZ=0;resetFoam();wake.visible=false;
 raftBuildOpen=true;raftBuildKind="tile";raftBuildRot=0;raftBuildX=0;raftBuildZ=2;
 $("raftBuildDialog").hidden=false;
$("hud").inert=true;
 raftRenderBuild();$("raftBuildKind").focus();updateHUD()
}
function raftCloseBuild(){
 if(!raftBuildOpen)return;raftBuildOpen=false;raftPreview.visible=false;$("raftBuildDialog").hidden=true;$("hud").inert=false;clearInput();updateCamera(1,true);updateHUD();renderer.domElement.focus?.()
}
function raftSelectCell(x,z){raftBuildX=x;raftBuildZ=z;if(raftBuildKind==="rotate")raftBuildRot=raftItems.get(raftKey(x,z))?.rot||0;raftRenderBuild()}
function raftChangeRot(){raftBuildRot=(raftBuildRot+1)%4;raftRenderBuild()}
function raftApplyBuild(){
 if(!raftBuildOpen)return;
 const valid=raftCommitEdit(raftBuildKind,raftBuildX,raftBuildZ,raftBuildRot);raftRenderBuild();
 if(valid)$("raftBuildStatus").textContent=t("raftDone")+" · "+$("raftBuildStatus").textContent
}
function raftBuildKey(e){
 if(e.code==="Escape"||e.code==="KeyB"){e.preventDefault();if(!e.repeat)raftCloseBuild();return}
 // Let the native select and buttons retain keyboard navigation/activation.
 if(e.target?.tagName==="SELECT")return;
 if(e.code==="KeyR"){e.preventDefault();if(!e.repeat)raftChangeRot();return}
 const dirs={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1],KeyA:[-1,0],KeyD:[1,0],KeyW:[0,-1],KeyS:[0,1]};
 if(dirs[e.code]){e.preventDefault();const [dx,dz]=dirs[e.code];raftSelectCell(clamp(raftBuildX+dx,-4,4),clamp(raftBuildZ+dz,-4,4));return}
 if(e.code==="KeyE"){e.preventDefault();if(!e.repeat)raftApplyBuild()}
}
function raftRenderLabels(){
 $("raftBuildButton").textContent=t("raftBuild");$("raftWalkButton").textContent=t(raftWalking?"raftSailMode":"raftWalkMode");
 $("raftBuildButton").title=t("raftBuild")+" (B)";$("raftWalkButton").title=$("raftWalkButton").textContent+" (G)";
 for(const id of ["raftBuildTitle","raftBuildHelp","raftBuildClose","raftBuildRotate","raftBuildApply","raftBuildLegend"])$(id).textContent=t(id);
 for (const button of $("raftBuildKind").querySelectorAll("[data-kind]")) {
    button.textContent = t("raftItem_" + button.dataset.kind);
}
 $("raftBuildKind").setAttribute("aria-label",t("raftBuildKind"));
}
function raftUpdateHUD(){
 $("raftBuildButton").disabled=!raftCanBuild()||raftBuildOpen;$("raftWalkButton").disabled=!raftCanBuild()||raftBuildOpen;
 const label=t(raftWalking?"raftSailMode":"raftWalkMode");if($("raftWalkButton").textContent!==label){$("raftWalkButton").textContent=label;$("raftWalkButton").title=label+" (G)"}
 if(mode===SAILING&&raftWalking){$("modeTag").textContent=t("raftWalking");$("boostLabel").textContent=t("sprint")}
}
function raftRenderBuild(){
    if(!raftBuildOpen)return;

    for (const button of $("raftBuildKind").querySelectorAll("[data-kind]")) {
        button.setAttribute(
            "aria-pressed",
            String(button.dataset.kind === raftBuildKind)
        );
    }
 const result=raftValidateEdit(raftBuildKind,raftBuildX,raftBuildZ,raftBuildRot),key=raftKey(raftBuildX,raftBuildZ);
 const existing=raftItems.get(key);
 for(const c of raftBuildCells){
  const item=raftItems.get(c.key),occupied=RAFT_RESERVED.has(c.key),selected=c.key===key,has=raftTiles.has(c.key);
  c.el.className="raft-cell"+(has?" has-tile":"")+(occupied?" fixed":"")+(item?" furnished":"")+(selected?(result.ok?" valid":" invalid"):"");
  c.el.textContent=item?({crate:"▣",bed:"▤",stove:"♨",table:"⊞",flag:"⚑"}[item.kind]):occupied?"◆":has?"·":"+";
  if(selected&&raftBuildKind!=="tile"&&raftBuildKind!=="remove")c.el.textContent=["↑","→","↓","←"][raftBuildRot];
  c.el.setAttribute("aria-pressed",String(selected));
  c.el.setAttribute("aria-label",c.key+" · "+t(item?"raftItem_"+item.kind:occupied?"raftProtected":has?"raftItem_tile":"raftEmpty"))
 }
 $("raftBuildCounts").textContent=t("raftBuildCounts",{wood,stone,n:raftTiles.size,total:RAFT_MAX});
 const cost=result.cost;
 $("raftBuildStatus").textContent=(result.ok?t(result.refund?"raftRefund":"raftCost",{wood:cost[0],stone:cost[1]}):t(result.reason)+(cost?" · "+t("raftCost",{wood:cost[0],stone:cost[1]}):""))+(existing?" · "+t("raftItem_"+existing.kind):"");
 $("raftBuildStatus").classList.toggle("invalid",!result.ok);
 $("raftBuildApply").disabled=!result.ok;
 $("raftBuildRotate").disabled=raftBuildKind==="tile"||raftBuildKind==="remove";
 $("raftBuildRotate").textContent=t("raftBuildRotate")+" "+["↑","→","↓","←"][raftBuildRot];
 raftPreview.position.set(raftBuildX*RAFT_CELL,.62,raftBuildZ*RAFT_CELL);raftPreview.rotation.y=raftBuildRot*Math.PI/2;
 raftPreviewMat.color.setHex(result.ok?0x65e6a1:0xff5e60);raftPreviewArrow.visible=!$("raftBuildRotate").disabled;
 const model=RAFT_MODELS[raftBuildKind==="rotate"?existing?.kind:raftBuildKind]||[];
 for(let j=0;j<raftPreviewParts.length;j++){const m=raftPreviewParts[j],part=model[j];m.visible=!!part;if(part){const [,x,y,z,w,h,d]=part;m.position.set(x,y,z);m.scale.set(w,h,d)}}
 raftPreview.visible=true;
}
function raftBuildCamera(){
 // A stable elevated local view, independent of the player's previous orbit zoom.
 const a=yaw,extent=Math.max(5,raftRadius*1.6),wide=innerWidth>=700&&innerWidth>innerHeight;
 // In landscape leave the 3D preview to the right of the workshop panel.
 const distance=wide?extent*2:extent*1.6,offset=wide?distance*.38:0;
 const px=boat.position.x-Math.cos(a)*offset,pz=boat.position.z+Math.sin(a)*offset;
 cameraAim.set(px,.4,pz);camera.position.set(px+Math.sin(a)*extent*.46,distance,pz+Math.cos(a)*extent*.46);
 camera.lookAt(cameraAim);camera.updateMatrixWorld(true);sky.position.copy(camera.position);updateClouds(time)
}
function initRaftBuildEvents(){
 for(let z=-RAFT_LIMIT;z<=RAFT_LIMIT;z++)for(let x=-RAFT_LIMIT;x<=RAFT_LIMIT;x++){
  const el=document.createElement("button");el.type="button";el.className="raft-cell";el.addEventListener("click",()=>raftSelectCell(x,z));$("raftBuildGrid").append(el);raftBuildCells.push({key:raftKey(x,z),el})
 }
 $("raftBuildButton").addEventListener("click",raftOpenBuild);$("raftWalkButton").addEventListener("click",raftSetWalk);
 $("raftBuildClose").addEventListener("click",raftCloseBuild);$("raftBuildRotate").addEventListener("click",raftChangeRot);$("raftBuildApply").addEventListener("click",raftApplyBuild);
 $("raftBuildKind").addEventListener("click", e => {

    const button = e.target.closest("button[data-kind]");

    if (!button || !raftBuildOpen) return;

    raftBuildKind = button.dataset.kind;

    if (raftBuildKind === "rotate") {
        raftBuildRot =
            raftItems.get(
                raftKey(raftBuildX, raftBuildZ)
            )?.rot || 0;
    }

    raftRenderBuild();
});
 raftRenderLabels();raftUpdateHUD()
}

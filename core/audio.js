"use strict";

// Audio is generated locally and only starts from a trusted user's gesture.
let audioCtx=null,audioMaster=null,waveGain=null,audioNoise=null,waveFilter=null,waveFilterAt=-1,waveFilterTarget=550;
function unlockAudio(){if(muted)return;try{const AC=window.AudioContext||window.webkitAudioContext;if(!AC)return;
 if(!audioCtx){audioCtx=new AC();audioMaster=audioCtx.createGain();audioMaster.gain.value=.55;audioMaster.connect(audioCtx.destination);
 const rate=audioCtx.sampleRate,len=rate*3;audioNoise=audioCtx.createBuffer(1,len,rate);const data=audioNoise.getChannelData(0);let low=0;for(let j=0;j<len;j++){low=low*.985+.055*(Math.random()*2-1);low=clamp(low,-1,1);data[j]=low*.45}
 const src=audioCtx.createBufferSource(),filter=audioCtx.createBiquadFilter();src.buffer=audioNoise;src.loop=true;filter.type="lowpass";filter.frequency.value=550;waveFilter=filter;waveFilterAt=-1;waveFilterTarget=550;waveGain=audioCtx.createGain();waveGain.gain.value=.045;src.connect(filter);filter.connect(waveGain);waveGain.connect(audioMaster);src.start()}
 if(audioCtx.state==="suspended")audioCtx.resume().catch(()=>{});
 }catch(e){}}
function tone(freq,duration,volume=.10,type="sine",delay=0,end=freq){if(muted||!audioCtx||audioCtx.state!=="running")return;try{const at=audioCtx.currentTime+delay,o=audioCtx.createOscillator(),g=audioCtx.createGain();o.type=type;o.frequency.setValueAtTime(freq,at);o.frequency.exponentialRampToValueAtTime(Math.max(20,end),at+duration);g.gain.setValueAtTime(.0001,at);g.gain.exponentialRampToValueAtTime(volume,at+.015);g.gain.exponentialRampToValueAtTime(.0001,at+duration);o.connect(g);g.connect(audioMaster);o.start(at);o.stop(at+duration+.02)}catch(e){}}
function noiseHit(duration=.16,volume=.13,frequency=900){if(muted||!audioCtx||!audioNoise||audioCtx.state!=="running")return;try{const at=audioCtx.currentTime,o=audioCtx.createBufferSource(),g=audioCtx.createGain(),f=audioCtx.createBiquadFilter();o.buffer=audioNoise;f.type="bandpass";f.frequency.value=frequency;f.Q.value=.8;g.gain.setValueAtTime(volume,at);g.gain.exponentialRampToValueAtTime(.0001,at+duration);o.connect(f);f.connect(g);g.connect(audioMaster);o.start(at,Math.random()*1.5,duration);o.stop(at+duration)}catch(e){}}
function sound(kind){if(kind==="chop"){noiseHit(.13,.22,720);tone(115,.13,.1,"triangle",0,55)}else if(kind==="splash"){noiseHit(.27,.18,1200);tone(640,.28,.08,"sine",.02,880)}else if(kind==="bite"){noiseHit(.20,.20,1300);tone(740,.22,.1);tone(990,.27,.08,"sine",.12)}else if(kind==="rune"){[261.6,329.6,392,523.3].forEach((f,i)=>tone(f,1.7,.065,"sine",i*.10))}else if(kind==="pickup"){tone(523,.13,.075);tone(784,.22,.07,"sine",.10)}}
function updateAudio(){if(waveGain&&audioCtx&&audioCtx.state==="running"){
 waveGain.gain.setTargetAtTime(.038+.022*(.5+.5*Math.sin(time*.8))+.018*Math.min(1,Math.abs(speed)/13),audioCtx.currentTime,.3);
 if(waveFilter&&(time<waveFilterAt||time-waveFilterAt>=.25)){
  waveFilterAt=time;let hz=550,nearest=Infinity;
  for(const [island,freq] of [[fogIsland,430],[volcano,640],[village,590]]){
   if(!isUnlocked(island))continue;const d=distanceTo(island)-island.r;if(d<24&&d<nearest){nearest=d;hz=550+(freq-550)*clamp(1-d/24,0,1)}
  }
  if(Math.abs(hz-waveFilterTarget)>=1){waveFilterTarget=hz;waveFilter.frequency.setTargetAtTime(hz,audioCtx.currentTime,.45)}
 }
 }}
function haptic(){try{if(typeof navigator!=="undefined")navigator.vibrate?.(25)}catch(e){/* Unsupported or user-disabled vibration. */}}

function initAudio(){
window.addEventListener("pointerdown",unlockAudio,{passive:true});window.addEventListener("keydown",unlockAudio);
}

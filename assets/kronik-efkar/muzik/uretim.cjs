const fs = require('fs');
const path = require('path');
const sr=32000, beat=60/74, bar=beat*4, bars=36;
const N=Math.ceil((bars*bar+2.2)*sr), L=new Float32Array(N), R=new Float32Array(N);
let seed=71384;
function noise(){ seed=(Math.imul(seed,1664525)+1013904223)>>>0; return seed/2147483648-1; }
function mix(i,v,p){ if(i<N){ L[i]+=v*Math.sqrt((1-p)/2); R[i]+=v*Math.sqrt((1+p)/2); } }
function string(t,n,b,a,p,mode){
 const hz=440*2**((n-69)/12), delay=sr/hz-.5, size=Math.floor(delay), frac=delay-size;
 const ring=Float64Array.from({length:size},()=>noise());
 let prev=0, smoothing=0, prevIn=0, idx=0;
 const start=Math.round(t*sr), count=Math.round(b*beat*sr);
 for(let j=0;j<count;j++){
   const x=ring[idx], y=(x+prev)*.5; prev=x;
   const ap=(1-frac)/(1+frac), v=ap*y+prevIn-ap*smoothing;
   prevIn=y; smoothing=v; ring[idx]=v*(mode==='lead'?.9998:.9985); idx=(idx+1)%size;
   const s=j/sr, env=Math.min(1,j/100,(count-j)/950);
   const body=(mode==='lead'?.47:.18)*Math.sin(2*Math.PI*s*hz+.006*Math.sin(31*s))*Math.exp(-s*(mode==='lead'?1.35:3.8));
   let out=(x*2+body)*env;
   if(mode==='drive') out=Math.tanh(4*out)*.65;
   mix(start+j,a*out,p);
 }
}
function drum(t,kind,a,p){
 const duration={kick:.29,snare:.25,hat:.082,ride:.55,tom:.36,crash:1.5}[kind], start=Math.round(t*sr);
 let last=0,low=0;
 for(let j=0;j<duration*sr;j++){
 const s=j/sr, x=noise(), hi=x-last; last=x; low+=.28*(x-low);
 const tone=(f,sweep,d)=>Math.sin(2*Math.PI*(f*s+sweep*d*(1-Math.exp(-s/d))));
 let v;
 if(kind==='kick') v=tone(48,108,.023)*Math.exp(-18*s)+.18*x*Math.exp(-310*s);
 else if(kind==='snare') v=.63*(hi*.27+low)*Math.exp(-16*s)+.46*tone(158,75,.028)*Math.exp(-26*s);
 else if(kind==='tom') v=.75*tone(102,72,.05)*Math.exp(-12*s)+low*.24*Math.exp(-28*s);
 else v=(hi*.26+.15*Math.sin(s*23247)*Math.sin(s*17391))*Math.exp(-s*5/duration);
 mix(start+j,v*a*Math.min(1,j/12),p);
 }
}
const chords={Em:[40,47,52,55,59,64],C:[48,55,60,64,67],G:[43,50,55,59,62],D:[50,57,62,66,69],Am:[45,52,57,60,64],B7:[47,54,57,63,66]};
const vprog=['Em','C','G','D','Em','C','Am','B7'], cprog=['C','G','D','Em','C','G','B7','Em'];
// Four two-bar vocal lines per section. Pairs are onset in beats and MIDI pitch.
const verse=[
 [[.5,59],[1,62],[1.5,64],[2.5,62],[3,59],[4,60],[4.5,62],[5,64],[6,60]],
 [[0,59],[.5,62],[1.5,67],[2.5,66],[3,64],[4,62],[4.5,64],[5,66],[6,62]],
 [[.5,59],[1,62],[1.5,64],[2.5,67],[3,64],[4,64],[4.5,62],[5.5,60],[6,59]],
 [[0,60],[.5,64],[1,67],[2,64],[3,60],[4,59],[4.5,63],[5.5,66],[6,63]] ];
const chorus=[
 [[0,67],[.5,67],[1,69],[2,71],[3.5,69],[4,67],[5,62]],
 [[0,66],[.5,69],[1.5,69],[2,67],[3,66],[4,64],[4.5,67],[5.5,66],[6,64]],
 [[0,67],[.5,67],[1,69],[2,72],[3.5,71],[4,67],[5,62]],
 [[0,66],[.5,66],[1.5,69],[2,66],[3,63],[4,64],[4.5,67],[5.5,66],[6,64]] ];
for(let m=0;m<bars;m++){
 const sec=m<2?'intro':m<10?'verse':m<18?'chorus':m<26?'verse':m<34?'chorus':'outro';
 const local=m<2?m:(m-2)%8, big=sec==='chorus', end=m===35;
 const name=sec==='intro'?['Em','C'][m]:sec==='outro'?['C','Em'][m-34]:(big?cprog:vprog)[local];
 const c=chords[name], t=m*bar;
 const pattern=end?[0,2,3,4]:[0,1,3,2,4,2,3,1];
 pattern.forEach((k,h)=>string(t+h*beat*.5,c[k],end?3.4:1.65,.20,-.59,'clean'));
 if(big){
 for(const [bt,len] of [[0,1.45],[1.55,.38],[2,1.1],[3.48,.45]])[c[0],c[0]+7,c[0]+12].forEach((n,i)=>string(t+bt*beat+i*.013,n,len,.128,.56,'drive'));
 }else if(sec!=='intro'){
 [0,1].forEach(i=>string(t+i*.026,c[2+i],end?3.9:2.55,.12,.58,'clean'));
 }
 if(sec==='verse'||big){
 if(local%2===0){const notes=(big?chorus:verse)[local/2];
 notes.forEach(([bt,n],i)=>string(t+bt*beat+.016,n,Math.min((notes[i+1]?.[0]??7.65)-bt-.07,2.55),big?.43:.36,.08,'lead'));}
 for(let h=0;h<8;h++)drum(t+h*.5*beat,h%2===0&&big?'ride':'hat',(h%2===0?.19:.115)*(big?1:.8),.32);
 for(const h of big?[0,1.5,2.5]:[0,2])drum(t+h*beat,'kick',big?.68:.5,-.03);
 for(const h of [1,3])drum(t+h*beat+.011,'snare',big?.61:.39,-.13);
 if(local===7){drum(t+3.5*beat,'tom',.36,.19);drum(t+3.75*beat,'tom',.32,-.2);}
 if(big&&local===0)drum(t,'crash',.37,-.38);
 }else{
 const motif=end?[[0,59],[.5,62],[1,64]]:[[.5,59],[1.5,62],[2,64],[3,67]];
 motif.forEach(([b,n],i)=>string(t+b*beat,n,end&&i===2?3:1,.30,.15,'lead'));
 if(m===34)drum(t,'crash',.23,-.35);
 }
}
let peak=0;
for(let i=0;i<N;i++){ // Short cross-channel reflections.
 const l=L[i], r=R[i];
 if(i>4928){L[i]+=R[i-4928]*.12;R[i]+=L[i-3904]*.14;}
 L[i]=Math.tanh(L[i]*1.35);R[i]=Math.tanh(R[i]*1.35);
 peak=Math.max(peak,Math.abs(L[i]),Math.abs(R[i]));
}
const wav=Buffer.alloc(44+4*N);
wav.write('RIFF');wav.writeUInt32LE(wav.length-8,4);wav.write('WAVEfmt ',8);
wav.writeUInt32LE(16,16);wav.writeUInt16LE(1,20);wav.writeUInt16LE(2,22);wav.writeUInt32LE(sr,24);wav.writeUInt32LE(sr*4,28);wav.writeUInt16LE(4,32);wav.writeUInt16LE(16,34);wav.write('data',36);wav.writeUInt32LE(N*4,40);
for(let i=0;i<N;i++){wav.writeInt16LE(Math.round(L[i]/peak*29199),44+4*i);wav.writeInt16LE(Math.round(R[i]/peak*29199),46+4*i);}
fs.writeFileSync(path.join(__dirname,'balkonda-kalan-isik.wav'),wav);

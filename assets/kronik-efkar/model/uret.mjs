import fs from 'node:fs';
import zlib from 'node:zlib';
import assert from 'node:assert/strict';
import {fileURLToPath} from 'node:url';
const dest=fileURLToPath(new URL('.',import.meta.url));
const g={asset:{version:'2.0',generator:'Kronik Efkâr atelier'},scene:0,scenes:[{nodes:[]}],nodes:[],meshes:[],materials:[],buffers:[],bufferViews:[],accessors:[],animations:[]};
const chunks=[],sources=[],cache=new Map();let length=0;
function acc(v,n,index=false,target){const arr=index?new Uint16Array(v):new Float32Array(v),b=Buffer.from(arr.buffer),pad=(4-b.length%4)%4;
 const view=g.bufferViews.push({buffer:0,byteOffset:length,byteLength:b.length,...(target?{target}:{})})-1;chunks.push(b,Buffer.alloc(pad));length+=b.length+pad;
 const lo=Array(n).fill(Infinity),hi=Array(n).fill(-Infinity);arr.forEach((x,i)=>{lo[i%n]=Math.min(lo[i%n],x);hi[i%n]=Math.max(hi[i%n],x)});
 return g.accessors.push({bufferView:view,componentType:index?5123:5126,count:v.length/n,type:['','SCALAR','VEC2','VEC3','VEC4'][n],min:lo,max:hi})-1}
const colors={skin:'#cc906e',warm:'#ba795b',pale:'#e3ae88',tan:'#aa7359',hair:'#211c23',auburn:'#8f472e',umber:'#472e28',lip:'#955858',eye:'#30252a',white:'#e7d9c3',wine:'#823749',teal:'#30615b',navy:'#273754',ochre:'#c08b42',black:'#252632',jeans:'#384354',boot:'#332c32',gold:'#b39860',steel:'#9b9e9d',cream:'#ddca9e',drum:'#814437',red:'#682d41',sole:'#191b24',wood:'#745244'};
for(const [name,h] of Object.entries(colors)){const rgb=[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)/255);g.materials.push({name,doubleSided:true,pbrMetallicRoughness:{baseColorFactor:[...rgb.map(x=>((x+.055)/1.055)**2.4),1],metallicFactor:['steel','gold'].includes(name)?.5:0,roughnessFactor:.78}})}
const sub=(a,b)=>a.map((x,i)=>x-b[i]),cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],unit=a=>a.map(x=>x/(Math.hypot(...a)||1)),dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0);
function geom(rings,n=12){const p=[],ix=[];for(const [y,x,z,off=0] of rings)for(let i=0;i<n;i++){let a=i*2*Math.PI/n;p.push(x*Math.sin(a),y,z*Math.cos(a)+off)}
 for(let j=0;j<rings.length-1;j++)for(let i=0;i<n;i++){let a=j*n+i,b=j*n+(i+1)%n;ix.push(a,b,a+n,b,b+n,a+n)}
 for(let i=1;i<n-1;i++){ix.push(0,i+1,i);let a=p.length/3-n;ix.push(a,a+i,a+i+1)}return {p,ix}}
const forms={ball:geom(Array.from({length:11},(_,i)=>{let a=Math.PI*i/10;return [-Math.cos(a),Math.max(.002,Math.sin(a)),Math.max(.002,Math.sin(a))]}),16),tube:geom([[-1,1,1],[1,1,1]],16),limb:geom([[-1,.68,.72],[-.8,.85,.84],[-.12,1,1],[.7,.88,.9],[1,.72,.74]]),body:geom([[-1,.79,.8],[-.9,.94,.93],[-.3,.84,.85],[.42,1,1],[.72,1.04,.94],[.88,.85,.78],[1,.42,.64]]),head:geom([[-1,.30,.43,.13],[-.83,.59,.69,.09],[-.54,.83,.88,.08],[-.14,.99,.98,.04],[.26,1,1],[.65,.94,.94],[.9,.71,.75],[1,.28,.35]],20),cap:geom([[-.36,1,.91,-.09],[.22,1.02,1],[.65,.94,.94],[.92,.66,.72],[1,.27,.3]],18),cym:geom([[-.07,1,1],[0,1,1],[.19,.42,.42],[.5,.2,.2],[.6,.12,.12]],24)};
function guitarBody(){
 const edge=[[0,-.236],[.086,-.228],[.141,-.193],[.169,-.136],[.168,-.073],[.144,-.021],[.103,.024],[.099,.067],[.123,.126],[.12,.164],[.103,.177],[.094,.15],[.071,.121],[.031,.119],[0,.136],[-.033,.125],[-.058,.127],[-.083,.168],[-.086,.205],[-.104,.199],[-.125,.162],[-.133,.107],[-.105,.05],[-.104,.008],[-.15,-.043],[-.17,-.104],[-.163,-.161],[-.135,-.206],[-.086,-.232]];
 const p=[],ix=[];for(const [z,s] of [[-.040,.94],[-.029,1],[.031,1],[.045,.94]])for(const [x,y] of edge)p.push(x*s,y*s,z);
 const n=edge.length;for(let j=0;j<3;j++)for(let i=0;i<n;i++){let a=j*n+i,b=j*n+(i+1)%n;ix.push(a,b,b+n,a,b+n,a+n)}
 for(let j of [0,3]){let mid=p.length/3;p.push(0,-.065,j===0?-.04:.045);for(let i=0;i<n;i++){let a=j*n+i,b=j*n+(i+1)%n;if(j===0)ix.push(mid,b,a);else ix.push(mid,a,b)}}
 return {p,ix}
}
forms.guitar=guitarBody();
function mesh(form,color){let key=form+color;if(cache.has(key))return cache.get(key);const {p,ix}=forms[form],norm=Array(p.length).fill(0);
 for(let k=0;k<ix.length;k+=3){let ids=ix.slice(k,k+3),[a,b,c]=ids.map(i=>p.slice(i*3,i*3+3)),n=cross(sub(b,a),sub(c,a));for(const id of ids)n.forEach((x,i)=>norm[id*3+i]+=x)}
 for(let k=0;k<norm.length;k+=3)norm.splice(k,3,...unit(norm.slice(k,k+3)));
 let id=g.meshes.push({name:key,primitives:[{attributes:{POSITION:acc(p,3,false,34962),NORMAL:acc(norm,3,false,34962)},indices:acc(ix,1,true,34963),material:Object.keys(colors).indexOf(color)}]})-1;sources[id]={p,ix,color};cache.set(key,id);return id}
const rot=(a,t)=>[...a.map(x=>x*Math.sin(t/2)),Math.cos(t/2)];
function node(name,parent,pos=[0,0,0],s,form,color,q){let obj={name,translation:pos,...(s?{scale:s}:{}),...(form?{mesh:mesh(form,color)}:{}),...(q?{rotation:q}:{})},id=g.nodes.push(obj)-1;if(parent==null)g.scenes[0].nodes.push(id);else (g.nodes[parent].children??=[]).push(id);return id}
function rod(name,par,a,b,w,c,form='limb',d=w){let v=sub(b,a),u=unit(v),t=Math.acos(Math.max(-1,Math.min(1,u[1]))),axis=unit([u[2],0,-u[0]]);if(Math.hypot(...axis)<.1)axis=[1,0,0];return node(name,par,a.map((x,i)=>(x+b[i])/2),[w,Math.hypot(...v)/2,d],form,c,rot(axis,t))}
const ball=(n,p,t,s,c,q)=>node(n,p,t,s,'ball',c,q);
let tracks=[];function motion(n,a,angles){tracks.push([n,angles.flatMap(t=>rot(a,t))])}
const specs=[['Ada',26,-.30,.31,'skin','hair','wine',.98],['Eren',28,-1.24,-.11,'warm','umber','teal',1.055],['Duru',24,1.15,-.08,'pale','auburn','navy',1.00],['Can',29,.42,-1.22,'tan','hair','ochre',1.02]];
for(const [name,age,x,z,skin,hair,jacket,h] of specs){const singer=name==='Ada',lead=name==='Eren',rhythm=name==='Duru',drummer=name==='Can',f=singer||rhythm;
 const root=node(name,null,[x,drummer?.36:0,z],[h,h,h]);g.nodes[root].extras={age,role:singer?'vocals':lead?'lead guitar':rhythm?'rhythm guitar':'drums'};
 const hip=node('Hips',root,[0,drummer?.56:.91,0]),sp=node('Spine',hip),ch=node('Chest',sp,[0,.22,0]);ball('Waist',hip,[0,.024,0],[.15,.12,.105],'jeans');
 node('Tailored jacket',ch,[0,.075,0],[f?.187:.21,.235,.12],'body',jacket);
 for(let sign of [-1,1])rod('Lapel',ch,[sign*.104,.286,.07],[sign*.023,.03,.119],.016,jacket);
 rod('Collar seam',ch,[0,-.13,.104],[0,.08,.123],.004,'gold','tube');
 const neck=node('Neck',ch,[0,.315,0]);ball('Neck contour',neck,[0,.012,0],[.065,.091,.06],skin);
 const head=node('Head',neck,[0,.16,.005]);node('Face',head,[0,0,0],[f?.11:.12,.153,.107],'head',skin);
 ball('Nose bridge',head,[0,-.001,.102],[.019,.041,.022],skin);ball('Nose tip',head,[0,-.025,.12],[.021,.017,.016],skin);
 ball('Mouth',head,[0,-.065,.105],[.034,.006,.007],'lip');
 for(let s of [-1,1]){ball('Ear',head,[s*.109,-.006,0],[.021,.033,.018],skin);ball('Eye',head,[s*.044,.022,.101],[.022,.008,.007],'white');ball('Iris',head,[s*.044,.022,.107],[.008,.008,.004],'eye');rod('Brow',head,[s*.024,.043,.104],[s*.069,.049,.09],.007,hair);if(f)ball('Earring',head,[s*.115,-.038,.007],[.007,.012,.007],'gold')}
 node('Hair crown',head,[0,.052,-.008],[.121,.127,.112],'cap',hair);ball('Fringe',head,[lead?.038:-.034,.081,.075],[.084,.039,.039],hair,rot([0,0,1],lead?-.26:.23));
 for(let s of [-1,1])ball('Hair silhouette',head,[s*.095,rhythm?-.056:.036,-.036],[.034,rhythm?.155:.069,.073],hair);
 if(lead)ball('Tied hair',head,[0,.036,-.114],[.065,.057,.052],hair);
 if(drummer)node('Close beard',head,[0,-.080,-.003],[.095,.065,.089],'head',hair);
 for(let s of [-1,1]){let leg=node(s<0?'LeftUpperLeg':'RightUpperLeg',hip,[s*.092,-.03,0]),k=[s*.03,drummer?-.10:-.419,drummer?.31:.018],shin=node(s<0?'LeftLowerLeg':'RightLowerLeg',leg,k),ank=[s*.02,drummer?-.355:-.375,drummer?.055:-.013];
 rod('Trouser thigh',leg,[0,0,0],k,.088,'jeans','limb',.092);rod('Trouser calf',shin,[0,0,0],ank,.071,'jeans');let foot=node('Foot',shin,ank);ball('Leather boot',foot,[0,-.032,.037],[.067,.056,.122],'boot');ball('Outsole',foot,[0,-.065,.046],[.069,.018,.122],'sole')}
 for(let s of [-1,1]){let arm=node(s<0?'LeftUpperArm':'RightUpperArm',ch,[s*(f?.173:.191),.207,0]),el=[s*.077,-.225,.041],fore=node(s<0?'LeftLowerArm':'RightLowerArm',arm,el),end=singer?(s===1?[-.115,.210,.139]:[.033,-.18,.02]):drummer?[s*.065,.028,.255]:(s===1?[.13,.112,.13]:[.19,-.09,.255]);
 rod('Sleeve',arm,[0,0,0],el,.078,jacket);rod('Lower sleeve',fore,[0,0,0],end.map(v=>v*.88),.059,jacket);let hand=node('Hand',fore,end);ball('Palm',hand,[0,0,0],[.044,.052,.032],skin);for(let j=0;j<4;j++)ball('Finger',hand,[(j-1.5)*.016,-.038,.013],[.010,.023,.013],skin);
 if(singer&&s===1){rod('Microphone',hand,[0,-.035,.018],[-.105,.148,.04],.014,'black','tube');ball('Microphone grille',hand,[-.104,.15,.04],[.031,.04,.03],'steel')}
 if(drummer)rod('Drumstick',hand,[0,-.035,-.04],[s*.12,.18,.25],.009,'wood','tube');
 if(drummer||(!singer&&s<0))motion(fore,[1,0,0],drummer?(s<0?[0,.25,0,-.16,0]:[0,-.18,0,.24,0]):[0,.10,0,-.06,0])}
 motion(sp,[0,0,1],[0,.013,0,-.013,0]);
 if(lead||rhythm){const guitar=node('Electric guitar',hip,[-.105,.15,.198],undefined,undefined,undefined,rot([0,0,1],-1.13));const finish=lead?'cream':'red';
 node('Carved guitar body',guitar,[0,0,0],undefined,'guitar',finish);
 rod('Guitar neck',guitar,[0,.125,0],[0,.59,0],.032,'wood','tube',.017);rod('Fretboard',guitar,[0,.127,.02],[0,.585,.02],.029,'black','tube',.009);
 for(let i=0;i<16;i++){let y=.17+i*.024;rod('Fret',guitar,[-.027,y,.03],[.027,y,.03],.0023,'steel','tube')}
 ball('Headstock',guitar,[.008,.64,0],[.046,.089,.02],'wood');for(let i=0;i<3;i++)for(let s of [-1,1])ball('Tuning peg',guitar,[s*.047,.6+i*.032,0],[.012,.008,.009],'steel');
 for(let y of [-.065,.018,.09])rod('Pickup or bridge',guitar,[-.046,y,.045],[.046,y,.045],.011,'black','tube');
 for(let j=0;j<6;j++)rod('String',guitar,[(j-2.5)*.008,-.077,.054],[(j-2.5)*.006,.65,.029],.0011,'steel','tube');
 rod('Strap',ch,[-.14,.265,.079],[.112,-.123,.129],.018,'boot','tube')}
 if(drummer){node('Drum riser',root,[0,-.18,0],[.94,.174,.71],'tube','black');node('Throne cushion',root,[0,.475,-.009],[.18,.046,.165],'tube','boot');rod('Throne post',root,[0,0,0],[0,.45,0],.028,'steel','tube');
 function drum(n,p,r,d,q){let part=node(n,root,p,undefined,undefined,undefined,q);node('Shell',part,[0,0,0],[r,d,r],'tube','drum');for(let s of [-1,1]){node('Hoop',part,[0,s*d,0],[r*1.025,.014,r*1.025],'tube','steel');node('Head membrane',part,[0,s*(d+.012),0],[r,.004,r],'tube',s<0?'black':'white')}for(let j=0;j<8;j++){let a=j*Math.PI/4;rod('Tension rod',part,[r*Math.sin(a),-d,r*Math.cos(a)],[r*Math.sin(a),d,r*Math.cos(a)],.008,'steel','tube')}}
 drum('Kick',[0,.265,.46],.263,.166,rot([1,0,0],Math.PI/2));ball('Kick port',root,[.105,.19,.645],[.049,.049,.004],'sole');drum('Snare',[-.32,.55,.31],.161,.072);drum('Rack tom',[.04,.696,.41],.135,.096);drum('Floor tom',[.393,.435,.22],.172,.138);
 for(let [x,y,z,r] of [[-.54,.93,.25,.235],[.55,1.02,.23,.263],[-.43,.72,.49,.142]]){rod('Cymbal stand',root,[x,0,z],[x,y+.022,z],.012,'steel','tube');for(let s=0;s<3;s++){let a=s*2*Math.PI/3;rod('Tripod leg',root,[x,.14,z],[x+.13*Math.cos(a),.012,z+.13*Math.sin(a)],.009,'steel','tube')}node('Hammered cymbal',root,[x,y,z],[r,.065,r],'cym','gold')}}
}
const times=acc([0,15/74,30/74,45/74,60/74],1);g.animations.push({name:'74 BPM rehearsal',samplers:tracks.map(([n,v])=>({input:times,output:acc(v,4),interpolation:'LINEAR'})),channels:tracks.map(([n],i)=>({sampler:i,target:{node:n,path:'rotation'}}))});
g.buffers.push({byteLength:length});let json=Buffer.from(JSON.stringify(g)),pad=(4-json.length%4)%4;json=Buffer.concat([json,Buffer.alloc(pad,32)]);const bin=Buffer.concat(chunks),header=Buffer.alloc(20),bh=Buffer.alloc(8);header.write('glTF');header.writeUInt32LE(2,4);header.writeUInt32LE(28+json.length+bin.length,8);header.writeUInt32LE(json.length,12);header.write('JSON',16);bh.writeUInt32LE(bin.length);bh.write('BIN\0',4);const glb=Buffer.concat([header,json,bh,bin]);fs.writeFileSync(dest+'kronik-efkar.glb',glb);
const W=1080,H=570,pix=Buffer.alloc(W*H*3),depth=new Float32Array(W*H).fill(-Infinity);
for(let y=0;y<H;y++)for(let x=0;x<W;x++){let i=(y*W+x)*3,l=Math.max(0,1-Math.hypot((x-W*.50)/W,(y-H*.40)/H));let purple=Math.exp(-((x-210)**2/65000+(y-140)**2/46000)),amber=Math.exp(-((x-845)**2/85000+(y-115)**2/54000)),floor=Math.max(0,(y-383)/187),shadow=0;
 for(const [cx,cy,rx,ry] of [[240,494,88,11],[460,518,85,12],[820,492,78,10],[627,426,184,22]])shadow+=Math.exp(-((x-cx)**2/rx**2+(y-cy)**2/ry**2));
 pix[i]=(17+19*l+32*purple+41*amber+14*floor)*(1-.39*Math.min(1,shadow));pix[i+1]=(17+15*l+8*purple+16*amber+7*floor)*(1-.39*Math.min(1,shadow));pix[i+2]=(29+20*l+46*purple+4*amber+19*floor)*(1-.39*Math.min(1,shadow))}
function apply(v,n){let a=v.map((x,i)=>x*(n.scale?.[i]??1)),q=n.rotation;if(q){let b=q.slice(0,3),c=cross(b,a),d=cross(b,c);a=a.map((x,i)=>x+2*(q[3]*c[i]+d[i]))}return a.map((x,i)=>x+n.translation[i])}
let tris=0;function render(id,path=[]){let n=g.nodes[id],chain=[n,...path];if(n.mesh!=null){const {p,ix,color}=sources[n.mesh],rgb=[1,3,5].map(i=>parseInt(colors[color].slice(i,i+2),16)),world=[];for(let i=0;i<p.length;i+=3)world.push(chain.reduce((v,n)=>apply(v,n),p.slice(i,i+3)));
 const screen=world.map(([x,y,z])=>{let d=6.4-z-.13*(y-1),k=1530/d;return [W*.5+x*k,H*.56-(y-.78-.13*z)*k,1/d]});
 for(let i=0;i<ix.length;i+=3){tris++;let ids=ix.slice(i,i+3),[a,b,c]=ids.map(j=>screen[j]),[u,v,w]=ids.map(j=>world[j]),norm=unit(cross(sub(v,u),sub(w,u))),shade=.63+.42*Math.max(0,dot(norm,[-.38,.6,.71]))+.11*Math.max(0,dot(norm,[.8,.4,-.35]));
 let det=(b[1]-c[1])*(a[0]-c[0])+(c[0]-b[0])*(a[1]-c[1]);if(Math.abs(det)<.00001)continue;
 for(let y=Math.max(0,Math.floor(Math.min(a[1],b[1],c[1])));y<=Math.min(H-1,Math.ceil(Math.max(a[1],b[1],c[1])));y++)for(let x=Math.max(0,Math.floor(Math.min(a[0],b[0],c[0])));x<=Math.min(W-1,Math.ceil(Math.max(a[0],b[0],c[0])));x++){let l=((b[1]-c[1])*(x-c[0])+(c[0]-b[0])*(y-c[1]))/det,m=((c[1]-a[1])*(x-c[0])+(a[0]-c[0])*(y-c[1]))/det,t=1-l-m;if(Math.min(l,m,t)<0)continue;let d=l*a[2]+m*b[2]+t*c[2],j=y*W+x;if(d<=depth[j])continue;depth[j]=d;for(let ch=0;ch<3;ch++)pix[j*3+ch]=Math.min(255,rgb[ch]*shade+([20,5,32][ch]*Math.max(0,-norm[0])**2+[29,14,3][ch]*Math.max(0,norm[0])**2)*(.5+.5*Math.max(0,norm[1])))}}}
 for(let c of n.children??[])render(c,chain)}
g.scenes[0].nodes.forEach(id=>render(id));
function pngChunk(name,data){let b=Buffer.alloc(12+data.length);b.writeUInt32BE(data.length);b.write(name,4);data.copy(b,8);let crc=-1;for(let x of b.subarray(4,-4)){crc^=x;for(let k=0;k<8;k++)crc=(crc>>>1)^((crc&1)?0xedb88320:0)}b.writeUInt32BE((crc^-1)>>>0,b.length-4);return b}
let ih=Buffer.alloc(13);ih.writeUInt32BE(W);ih.writeUInt32BE(H,4);ih[8]=8;ih[9]=2;let scan=Buffer.alloc((W*3+1)*H);for(let y=0;y<H;y++)pix.copy(scan,y*(W*3+1)+1,y*W*3,(y+1)*W*3);fs.writeFileSync(dest+'sahne-onizleme.png',Buffer.concat([Buffer.from('89504e470d0a1a0a','hex'),pngChunk('IHDR',ih),pngChunk('IDAT',zlib.deflateSync(scan)),pngChunk('IEND',Buffer.alloc(0))]));
assert.equal(glb.length,glb.readUInt32LE(8));assert.equal(bin.length,g.buffers[0].byteLength);for(const {ix,p} of sources){assert(Math.max(...ix)<p.length/3);assert(p.every(Number.isFinite))}for(const [,v] of tracks){assert.deepEqual(v.slice(0,4),v.slice(-4));for(let i=0;i<v.length;i+=4)assert(Math.abs(Math.hypot(...v.slice(i,i+4))-1)<1e-7)}assert.equal(g.scenes[0].nodes.length,4);console.log({bytes:glb.length,triangles:tris,nodes:g.nodes.length,tracks:tracks.length});



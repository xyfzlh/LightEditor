const fs=require('fs'),assert=require('node:assert/strict');
const html=fs.readFileSync('index.html','utf8');
const section=(a,b)=>html.slice(html.indexOf(a),html.indexOf(b,html.indexOf(a)));
const w=180,h=180,n=w*h,maps=Array.from({length:5},()=>new Float32Array(n)),data=new Uint8ClampedArray(n*4);
for(let i=0;i<n;i++){
 const x=i%w-90,y=(i/w|0)-90;
 const fg=Math.hypot(x,y)<60;
 maps[0][i]=+!fg;maps[1][i]=+fg;
 maps[4][i]=+(Math.hypot(x,y)<25);
 data.fill(fg?128:0,i*4,i*4+3);data[i*4+3]=255;
}
const A={w,h,maps,hasPerson:true},im={width:w,height:h,data};
let frame;
const document={createElement:()=>({getContext:()=>({createImageData:(w,h)=>({data:new Uint8ClampedArray(w*h*4)}),putImageData:f=>frame=f})})};
const api=Function('document','targetMap','raw',section('const $=id','let targetMap')+section('function blur(','async function initializeParser')+section('const transport65=','function boxes251')+section('function portrait35','function drawRig')+`
const lamps=[],camX13=0,camY13=0,elev=0,zoom=1.38,dot=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2];let orbit;
return {light65,prepare69,encode65,sample66,incidence66,draw(a){orbit=a;portrait35({drawImage(){}},[Math.sin(a),0,Math.cos(a)],[Math.cos(a),0,-Math.sin(a)],[0,1,0])}}`)(document,A,im);
const fallback=api.encode65(A,im);
assert(!fallback.relief);
assert.throws(()=>api.prepare69(A,{w,h,z:new Float32Array(n)}),/Flat/);
const hint=Float32Array.from({length:n},(_,i)=>Math.sqrt(Math.max(0,1-((i%w-90)**2+((i/w|0)-90)**2)/3600)));
api.prepare69(A,{w,h,z:hint});
const T=A.transport=api.encode65(A,im);
assert(T.relief[0].every(Number.isFinite));
assert(T.maps[0].some((v,i)=>Math.abs(v-fallback.maps[0][i])>.02));
assert(!('depth' in T)&&!('nx' in T)&&!('depth' in A));

const at=x=>api.sample66(T,x,90,w,h);
assert(at(90).z>at(60).z&&at(60).z>at(32).z);
assert(!at(5));
const scan=(x,s)=>api.incidence66(T,at(x),x,90,w,h,s,0,.4,Math.hypot(1,.4));
assert(scan(48,-1)>scan(48,1)+.45);
assert(scan(132,1)>scan(132,-1)+.45);
function count(angle){
 api.draw(angle*Math.PI/180);
 let visible=0;
 for(let i=3;i<frame.data.length;i+=4)if(frame.data[i])visible++;
 return visible
}
const coverage=[0,45,90,180].map(count);
console.log('Projected pixels at 0, 45, 90, 180 degrees',coverage);
assert(coverage[0]>10000&&coverage[1]>coverage[2]&&coverage[2]>500&&coverage[3]>.7*coverage[0]);
for(let i=3;i<frame.data.length;i+=4)assert(frame.data[i]===0||frame.data[i]===255);

const dark=data.slice();
for(let i=0;i<n;i++){
 const d=Math.hypot(i%w-90,(i/w|0)-90);
 if(d<12)dark.fill(18,4*i,4*i+3)
}
const shaded=api.encode65(A,{width:w,height:h,data:dark});
const center=api.sample66(shaded,90,90,w,h);
const ring=api.sample66(shaded,108,90,w,h);
console.log('Shadowed center, surrounding surface',center.z,ring.z);
assert(center.z>ring.z);
assert(Math.abs(center.z-at(90).z)<.008);

assert.equal(T.mesh.method,'ddim8');
const saved=T.mesh.vertices[0].slice();
const P=at(48),r=Math.hypot(1,.4);
const curve=(P.x+.4)*P.inv/r,learned=api.light65(T,48,90,w,h,1,0,.4,r);
for(const mix of [0,.35,.5,1]){
 const v=api.incidence66(T,P,48,90,w,h,1,0,.4,r,mix);
 assert(Math.abs(v-(curve*(1-mix)+learned*mix))<1e-6);
 assert.deepEqual(T.mesh.vertices[0],saved)
}
assert.deepEqual(api.encode65(A,im).mesh.vertices[0],saved);
console.log('DDIM reproducibility and independent lighting blend passed');

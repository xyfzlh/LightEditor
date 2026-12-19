const fs=require('fs'),assert=require('node:assert/strict');
const html=fs.readFileSync('index.html','utf8');
const section=(a,b)=>html.slice(html.indexOf(a),html.indexOf(b,html.indexOf(a)));
assert(!/depth16|depth251|normal251|refine27\(/.test(html));
const api=Function(section('const $=id','let targetMap')+section('function blur(','async function initializeParser')+section('const transport65=','function boxes251')+section('function* soften37','function estimate25')+';return {encode65,light65,strands65,soften37}')();
const w=160,h=160,n=w*h,maps=Array.from({length:5},()=>new Float32Array(n)),data=new Uint8ClampedArray(n*4),A={w,h,maps};
for(let i=0;i<n;i++){
 const x=i%w,y=i/w|0,fg=Math.hypot(x-80,y-80)<40;
 maps[0][i]=+!fg;maps[x<80?1:2][i]=+fg;
 data.fill(fg?90:230,4*i,4*i+3)
}
const T=api.encode65(A,{data});
const side=(x,dx)=>api.light65(T,x,80,w,h,dx,0,0,1);
assert(side(50,-1)>side(50,1));assert(side(110,1)>side(110,-1));
let maxJump=0;
for(let x=45;x<115;x++)maxJump=Math.max(maxJump,Math.abs(side(x,1)-side(x+1,1)));
console.log('Max interior response step',maxJump);
assert(maxJump<.15);
const gain=maps[1].map(v=>v?.35:.65);
for(const tick of api.soften37([gain],A,w,h)){}
assert(gain[80*w+80]-gain[80*w+79]<.23);
assert.equal(gain[0],Math.fround(.65));
maps.forEach(a=>a.fill(0));
for(let i=0;i<n;i++){
 const x=i%w;
 maps[0][i]=x<80?0:1;maps[3][i]=1-maps[0][i];
 data.fill(x<80?20:x===80?120:220,4*i,4*i+3)
}
api.strands65(A,{data},maps[3].slice());
assert(maps[3][80]>.15&&maps[3][80]<.6);
assert.equal(maps[3][81],0);
for(let i=0;i<n;i++)assert(Math.abs(maps[0][i]+maps[3][i]-1)<1e-6);
console.log('Directional, continuity and hair tests passed');

const fs=require('node:fs'),assert=require('node:assert/strict');
const html=fs.readFileSync('index.html','utf8');
for(const m of html.matchAll(/<script>([\s\S]*?)<\/script>/g))new Function(m[1]);
const section=(a,b)=>html.slice(html.indexOf(a),html.indexOf(b,html.indexOf(a)));
const nodes=new Map(),document={getElementById:id=>nodes.get(id),createElement:()=>({}),body:{append(...ns){for(const n of ns)nodes.set(n.id,n)}}};
let fail=true;
async function fetch(path){
 if(fail&&path.endsWith('01.bin'))return {ok:false,status:503};
 return {ok:true,text:()=>fs.readFileSync(path,'ascii')}
}
const loader=Function('document','fetch','phase256','show256','location','const $=document.getElementById;'+section('let guidePrefix70=','async function load(list)')+';let engine16;'+section('async function assets69','// Eight contextual')+';return {modelsOnline,segmentationReady64,assets69}')(document,fetch,()=>{},()=>{},{protocol:'https:'});
const api=Function(section('const $=id','let targetMap')+section('function blur(','function interpolate(')+section('const edgeNet61=','function coverage45(')+section('function subject18(','function fixture(')+';return {edge61,strong64,subject18}')();
async function check(){
 await assert.rejects(loader.modelsOnline(),/503/);
 assert(!loader.segmentationReady64());
 fail=false;await loader.modelsOnline();
 assert(loader.segmentationReady64());assert.equal(nodes.size,4);
 await loader.assets69();assert.equal(nodes.size,8);
 const files=Buffer.concat(Array.from({length:5},(_,i)=>fs.readFileSync('models/0'+i+'.bin'))).toString();
 for(const [id,n] of nodes)assert(files.includes('>'+n.textContent+'</'+'script>'),id);
 console.log('Segmenter retry matches all eight assets.');
 if(!process.argv[2])return;
 for(const key of ['normal','dark','blank']){
  const data=fs.readFileSync(process.argv[2]+key+'.rgba'),buf=fs.readFileSync(process.argv[2]+key+'1.raw');
  const z=new Float32Array(buf.buffer,buf.byteOffset,buf.length/4),n=65536;
  const maps=Array.from({length:5},()=>new Float32Array(n));
  for(let i=0;i<n;i++){
   const v=Array.from({length:6},(_,k)=>Math.exp(z[k*n+i])),sum=v.reduce((a,b)=>a+b);
   const [b,h,s,f,c,e]=v.map(x=>x/sum);
   [b,s+f,c+.32*e,h,f].forEach((x,k)=>maps[k][i]=x)
  }
  const base=maps.map((m,k)=>new Float32Array(n).fill(k===0?1:0));
  const canvas={getContext:()=>({putImageData(){},getImageData:(x,y,w,h)=>({data:new Uint8ClampedArray(4*w*h)})})};
  let calls=0;
  const retry=Function('document','parsePerson',section('const $=id','let targetMap')+section('function strong64','function edge61')+';return recover64')({createElement:()=>canvas},()=>++calls===1?maps:null);
  const recovered=retry({width:256,height:256,data},base);
  assert.equal(api.strong64(recovered),key!=='blank');
  assert.equal(calls,key==='blank'?6:1);
  const A={maps,w:256,h:256};
  api.edge61(A,{data});
  assert(maps.every(m=>m.every(Number.isFinite)));
  assert.equal(api.strong64(maps),key!=='blank');
  const target=api.subject18(A);
  assert.equal(!!target,key!=='blank');
  console.log(key,target?.body)
 }
}
check().catch(e=>{console.error(e);process.exitCode=1});

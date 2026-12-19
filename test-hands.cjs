const fs=require('node:fs'),assert=require('node:assert/strict'),vm=require('node:vm');
const html=fs.readFileSync('index.html','utf8');
const hands=vm.runInNewContext('('+html.slice(html.indexOf('function hands63('),html.indexOf('// Low-chroma contact'))+')');
assert(html.includes('hands63(A,im)}coverage45'));
for(const angle of [0,45,90,135,180,225,270,315,22.5]){
 for(const mode of ['glove','skin','flat','barrier']){
 const w=256,h=w,n=w*h,maps=Array.from({length:5},()=>new Float32Array(n)),data=new Uint8Array(n*4);
 const c=Math.cos(angle*Math.PI/180),s=Math.sin(angle*Math.PI/180);
 const kind=mode==='skin'?1:2;
 let palm=[],tips=[],gap=[],outside=[];
 for(let i=0;i<n;i++){
  const x=i%w-128,y=Math.floor(i/w)-128,t=x*c+y*s,u=Math.abs(y*c-x*s);
  const arm=t<=0&&t>=-47&&u<=6,hand=t>0&&(t<=11?u<=7:t<=23&&u>=2&&u<=5);
  maps[0][i]=arm?0:1;
  if(arm)maps[t< -18?1:kind][i]=1;
  const v=mode==='barrier'&&t>4&&t<8?90:arm||hand||mode==='flat'?224:242;
  data.fill(v,i*4,i*4+3);
  if(t>2&&t<10&&u<5)palm.push(i);
  if(t>13&&t<21&&hand)tips.push(i);
  if(t>13&&t<21&&u<1.5)gap.push(i);
  if(!arm&&!hand)outside.push(i)
 }
 hands({w,h,maps},{data});
 const avg=a=>a.reduce((v,i)=>v+maps[kind][i],0)/a.length;
 assert.equal(avg(gap),0);
 assert(outside.every(i=>maps[0][i]===1));
 if(mode==='flat'||mode==='barrier')assert.equal(avg(tips),0);
 else assert(avg(palm)>.65&&avg(tips)>.65);
 for(let i=0;i<n;i++)assert(Math.abs(maps[0][i]+maps[1][i]+maps[2][i]-1)<1e-5);
 }
}
console.log('36 cases passed');

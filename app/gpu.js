let toneGPU;
function createToneGPU(){
 const c=document.createElement('canvas'),g=c.getContext('webgl2',{antialias:false,depth:false,premultipliedAlpha:false,powerPreference:'high-performance'});
 if(!g) throw Error('WebGL2 unavailable');
 const p=g.createProgram();
 function shader(kind,src){
  const s=g.createShader(kind);g.shaderSource(s,'#version 300 es\n'+src);g.compileShader(s);
  if(!g.getShaderParameter(s,g.COMPILE_STATUS))throw Error(g.getShaderInfoLog(s));
  g.attachShader(p,s);
 }
 shader(g.VERTEX_SHADER,'void main(){gl_Position=vec4(float((gl_VertexID<<1)&2)*2.-1.,float(gl_VertexID&2)*2.-1.,0.,1.);}');
 shader(g.FRAGMENT_SHADER,`precision highp float;
 precision highp int;
 uniform highp sampler2D baseTex, workTex;
 uniform int offsetY;
 out vec4 result;
 void main(){
  ivec2 pos=ivec2(gl_FragCoord.xy);
  uint h=uint(pos.x+1)*0x9e3779b1u ^ uint(pos.y+offsetY+1)*0x85ebca77u;
  h=(h^(h>>16))*0x7feb352du; h=(h^(h>>15))*0x846ca68bu;
  float threshold=float(h^(h>>16))/4294967296.;
  vec4 b=round(texelFetch(baseTex,pos,0)*255.);
  vec3 w=texelFetch(workTex,pos,0).rgb;
  for(int i=0;i<3;i++){
   float d=w[i]-b[i],head=d>0.?255.-b[i]:b[i];
   if(abs(d)<.0001||head==0.)continue;
   float r=.45*head,e=abs(d)-.55*head;
   b[i]=floor((e<=0.?w[i]:b[i]+sign(d)*(head-r*r/(r+e)))+threshold);
  }
  result=b/255.;
 }`);
 g.linkProgram(p);if(!g.getProgramParameter(p,g.LINK_STATUS))throw Error(g.getProgramInfoLog(p));
 g.useProgram(p);g.disable(g.DITHER);
 for(let i=0;i<2;i++){
  g.activeTexture(g.TEXTURE0+i);g.bindTexture(g.TEXTURE_2D,g.createTexture());
  for(const k of [g.TEXTURE_MAG_FILTER,g.TEXTURE_MIN_FILTER])g.texParameteri(g.TEXTURE_2D,k,g.NEAREST);
  g.uniform1i(g.getUniformLocation(p,i?'workTex':'baseTex'),i)
 }
 const y=g.getUniformLocation(p,'offsetY'),max=g.getParameter(g.MAX_TEXTURE_SIZE);
 return (data,work,w,top)=>{
  const h=data.length/(4*w);
  if(w>max||h>max||w*h>4500000)return false;
  if(c.width!==w)c.width=w;if(c.height!==h)c.height=h;
  g.viewport(0,0,w,h);g.uniform1i(y,top);
  g.activeTexture(g.TEXTURE0);g.texImage2D(g.TEXTURE_2D,0,g.RGBA8,w,h,0,g.RGBA,g.UNSIGNED_BYTE,new Uint8Array(data.buffer,data.byteOffset,data.length));
  g.activeTexture(g.TEXTURE1);g.texImage2D(g.TEXTURE_2D,0,g.RGBA32F,w,h,0,g.RGBA,g.FLOAT,work);
  g.drawArrays(g.TRIANGLES,0,3);
  const pixels=new Uint8Array(data.length);
  g.readPixels(0,0,w,h,g.RGBA,g.UNSIGNED_BYTE,pixels);
  if(g.isContextLost()||g.getError()!==g.NO_ERROR||g.drawingBufferWidth!==w||g.drawingBufferHeight!==h)throw Error('GPU output unavailable');
  data.set(pixels);return true
 }
}
function gpuFinish(data,work,w,top){
 if(window.forceCPU||toneGPU===null||data.length<65536)return false;
 try{if(!toneGPU)toneGPU=createToneGPU();return toneGPU(data,work,w,top)}
 catch(e){console.warn('CPU fallback',e);toneGPU=null;return false}
}

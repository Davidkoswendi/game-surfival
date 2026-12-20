/* =====================================================
   LOBI v2 — Rimba Bertahan
   Muat PALING AKHIR (setelah three3d.js).
   Isi: pemandangan malam di pulau (kanvas), kunang-kunang,
   parallax kursor, info simpanan, shortcut Enter.
   Tidak mengubah logika game — hanya memakai ID yang sudah ada.
   ===================================================== */
(function(){
'use strict';
const $=id=>document.getElementById(id);
const ov=$('ov'),cv=$('lbc');
if(!ov||!cv)return;
const cx=cv.getContext('2d');
const RM=window.matchMedia&&matchMedia('(prefers-reduced-motion:reduce)').matches;

/* ---------------- pemandangan ---------------- */
let W=0,H=0,D=1,G=null,px=0,py=0,tpx=0,tpy=0,raf=0,GX=null,gs=.7,ema=16,fc=0,T0=performance.now();
const rng=s=>()=>{s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};

/* ===== WebGL: langit, awan, bulan, laut, pulau, kabut ===== */
const VS='attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}';
const FS=`
#ifdef GL_FRAGMENT_PRECISION_HIGH
precision highp float;
#else
precision mediump float;
#endif
uniform vec2 uR;uniform float uT;uniform vec2 uM;
float A;const float HZ=.36;
float hash(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float noise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
 return mix(mix(hash(i),hash(i+vec2(1.,0.)),f.x),mix(hash(i+vec2(0.,1.)),hash(i+vec2(1.,1.)),f.x),f.y);}
float fbm(vec2 p){float a=.5,s=0.;for(int i=0;i<5;i++){s+=a*noise(p);p=p*2.03+vec2(1.7,9.2);a*=.5;}return s;}
vec3 skyGrad(float y){float t=clamp((y-HZ)/(1.-HZ),0.,1.);
 vec3 hz=vec3(.52,.34,.22),mid=vec3(.05,.15,.19),top=vec3(.005,.016,.038);
 vec3 c=mix(hz,mid,smoothstep(0.,.24,t));return mix(c,top,smoothstep(.14,.92,t));}
float isl(float x,float c,float w,float h,float s){
 float d=abs(x-c)/w;float b=exp(-pow(d,2.2)*2.4);
 float j=noise(vec2(x*26.+s,s))*.6+noise(vec2(x*95.+s,s+3.))*.4;
 return h*b*(.5+.8*j);}
float ih(float x){float hs=clamp(A,.65,1.);
 return max(isl(x,-.30*A,.30*A,.14*hs,1.),isl(x,.34*A,.17*A,.05*hs,7.));}
float stars(vec2 q,float sc,float th,float seed){
 vec2 g=q*sc,c=floor(g),f=fract(g)-.5;float r=hash(c+seed);if(r<th)return 0.;
 vec2 o=(vec2(hash(c+seed+3.1),hash(c+seed+7.7))-.5)*.6;float d=length(f-o);
 float b=(r-th)/(1.-th);float tw=.65+.35*sin(uT*(1.+r*4.)+r*60.);
 return smoothstep(.09+.06*b,0.,d)*(.3+.9*b)*tw;}
void main(){
 vec2 uv=gl_FragCoord.xy/uR;A=uR.x/uR.y;
 vec2 p=vec2((uv.x-.5)*A,uv.y);vec2 mp=vec2(.22*A,.8);float T=uT;
 vec2 fp=vec2(-.25*A,0.);fp.y=HZ+ih(fp.x)*.62;
 float flick=.8+.2*sin(T*9.)+.1*sin(T*23.+1.)+.08*noise(vec2(T*14.,2.));
 vec3 haze=skyGrad(HZ);vec3 col;float pxs=1.5/uR.y;
 if(uv.y>=HZ){
  float t=(uv.y-HZ)/(1.-HZ);col=skyGrad(uv.y);vec2 q=p+vec2(uM.x*.004,0.);
  float mwb=exp(-pow((q.y*.8+q.x*.55-.58)*3.4,2.));
  float mwn=noise(q*7.)*.6+noise(q*17.)*.4;
  col+=vec3(.07,.09,.13)*mwb*mwn*smoothstep(.05,.4,t);
  float sf=stars(q,95.,.968-mwb*.02,0.)+stars(q,170.,.985-mwb*.01,5.)*.6;
  col+=vec3(.9,.93,1.)*sf*smoothstep(.03,.3,t);
  vec2 md=p-mp+vec2(uM.x*.006,0.);float R=.05,dm=length(md);
  col+=vec3(.45,.6,.7)*(.22*exp(-dm*7.)+.5*exp(-dm*26.));
  if(dm<R+pxs*2.){
   vec2 su=md/R;float m=smoothstep(.45,.62,fbm(su*1.5+2.));
   vec3 mc=vec3(.93,.9,.82)*(1.-.34*m)*(1.-.08*noise(su*10.))*(1.-.32*pow(min(dm/R,1.),5.));
   col=mix(col,mc*1.5,smoothstep(R+pxs,R-pxs,dm));}
  float z=1./(t+.16);vec2 cu=vec2(q.x*z*.8+T*.004+uM.x*.02,z*.55+T*.003);
  float cn=fbm(cu*vec2(1.3,2.4));
  float cd=smoothstep(.5,.78,cn)*smoothstep(0.,.1,t)*(1.-smoothstep(.5,.9,t))*smoothstep(.3,.58,noise(cu*.5+9.));
  float prox=exp(-length(p-mp)*4.2);
  vec3 cc=vec3(.02,.035,.05)+vec3(.45,.58,.62)*prox*(.35+.9*(1.-cd))+vec3(.32,.18,.08)*exp(-t*7.)*.6;
  col=mix(col,cc,cd*.82);
  float xi=p.x+uM.x*.02;float top=HZ+ih(xi);float dd=top-uv.y;
  if(dd>-pxs){
   vec3 ic=vec3(.008,.022,.02);
   ic=mix(ic,haze*.35,clamp(exp(-(uv.y-HZ)*26.)*.7+smoothstep(-.1*A,.2*A,xi)*.3,0.,1.));
   ic*=.75+.5*noise(vec2(xi*170.,uv.y*170.));
   ic+=vec3(.25,.36,.38)*exp(-max(dd,0.)*260.)*.22*exp(-abs(xi-mp.x)*1.2);
   col=mix(col,ic,smoothstep(-pxs,pxs,dd));}
  float df=length(p-fp);col+=vec3(1.,.5,.18)*flick*(exp(-df*70.)*.55+exp(-df*260.)*1.2);
 }else{
  float d=(HZ-uv.y)/HZ;float z=1./(d+.04);
  vec2 w=vec2(p.x*z*.6+uM.x*.05,z*1.1+T*.22);float sx=0.,sz=0.,ph;
  ph=dot(vec2(3.1,1.7),w)+T*.7;sx+=cos(ph)*3.1*.35;sz+=cos(ph)*1.7*.35;
  ph=dot(vec2(-2.3,2.9),w)+T*.9;sx+=cos(ph)*-2.3*.3;sz+=cos(ph)*2.9*.3;
  ph=dot(vec2(5.7,-1.1),w)-T*.8;sx+=cos(ph)*5.7*.18;sz+=cos(ph)*-1.1*.18;
  ph=dot(vec2(1.3,4.6),w)+T*.5;sx+=cos(ph)*1.3*.25;sz+=cos(ph)*4.6*.25;
  float nn=noise(w*vec2(4.,3.)+T*.15)-.5;sx+=nn*2.;sz+=nn*2.;
  float fl=.2+d;sx*=fl;sz*=fl;
  float ry=HZ+d*HZ*.85+sz*.012*(d+.1);vec3 refl=skyGrad(ry);
  vec3 deep=mix(vec3(.012,.05,.055),vec3(.002,.011,.015),smoothstep(0.,.9,d));
  float fres=mix(.8,.09,smoothstep(0.,.55,d));col=mix(deep,refl*.9,fres);
  float dx=p.x-mp.x+sx*.05*(d*.5+.06);float wd=.014+d*.085;float g=exp(-dx*dx/(wd*wd));
  float spk=pow(noise(w*vec2(10.,6.)+T*vec2(.3,.7)),3.)*2.4;
  col+=vec3(.86,.9,.82)*g*(.14+spk)*(1.-.45*d);
  float xi=p.x+uM.x*.02+sx*.01;float yd=(HZ-uv.y)+sz*.003;float ihv=ih(xi);
  if(yd<ihv){float k=.82*(1.-.65*yd/ihv);col=mix(col,vec3(.005,.014,.013),k);}
  float dxf=p.x-fp.x+sx*.02;float fy=HZ-uv.y;
  col+=vec3(1.,.52,.18)*flick*exp(-dxf*dxf/(.0004+d*.0016))*exp(-fy*9.)*(.3+.8*spk)*.55;
  col+=haze*exp(-d*28.)*.45;
  col+=vec3(.5,.7,.7)*pow(noise(w*vec2(22.,14.)+T*vec2(.4,.9)),14.)*.35*(1.-d);
 }
 float fg=noise(vec2(p.x*3.+T*.03,uv.y*26.))*.6+noise(vec2(p.x*7.-T*.02,uv.y*50.))*.4;
 col=mix(col,vec3(.17,.22,.23),fg*exp(-abs(uv.y-HZ-.012)*16.)*.4);
 col*=.9;col=1.-exp(-col*1.35);
 col+=(hash(gl_FragCoord.xy+fract(T)*91.)-.5)*.022;
 gl_FragColor=vec4(col,1.);
}`;

function initGL(){
  try{
    const c=document.createElement('canvas');c.id='lbgl';c.setAttribute('aria-hidden','true');ov.insertBefore(c,cv);
    const gl=c.getContext('webgl',{antialias:false,alpha:false,powerPreference:'low-power'})||c.getContext('experimental-webgl');
    if(!gl){c.remove();return null}
    const sh=(t,s)=>{const o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);if(!gl.getShaderParameter(o,gl.COMPILE_STATUS))throw new Error(gl.getShaderInfoLog(o));return o};
    const pr=gl.createProgram();gl.attachShader(pr,sh(gl.VERTEX_SHADER,VS));gl.attachShader(pr,sh(gl.FRAGMENT_SHADER,FS));gl.linkProgram(pr);
    if(!gl.getProgramParameter(pr,gl.LINK_STATUS))throw new Error('link');
    gl.useProgram(pr);
    const b=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),gl.STATIC_DRAW);
    const loc=gl.getAttribLocation(pr,'a');gl.enableVertexAttribArray(loc);gl.vertexAttribPointer(loc,2,gl.FLOAT,false,0,0);
    c.addEventListener('webglcontextlost',e=>{e.preventDefault();GX=null;c.remove()});
    return{c,gl,uR:gl.getUniformLocation(pr,'uR'),uT:gl.getUniformLocation(pr,'uT'),uM:gl.getUniformLocation(pr,'uM')};
  }catch(e){console.warn('Lobi: WebGL tidak tersedia, pakai mode 2D',e);const o=document.getElementById('lbgl');if(o)o.remove();return null}
}
function sizeGL(){
  if(!GX)return;
  GX.c.width=Math.max(2,Math.round(W*D*gs));GX.c.height=Math.max(2,Math.round(H*D*gs));
  GX.gl.viewport(0,0,GX.c.width,GX.c.height);
}
function drawGL(t){
  const g=GX.gl;
  g.uniform2f(GX.uR,GX.c.width,GX.c.height);g.uniform1f(GX.uT,t);g.uniform2f(GX.uM,px,py);
  g.drawArrays(g.TRIANGLE_STRIP,0,4);
}

/* ===== geometri 2D (kunang-kunang, palem, rumput; dan cadangan latar) ===== */
let SPR=null;
function sprite(){
  const c=document.createElement('canvas');c.width=c.height=64;const x=c.getContext('2d');
  const g=x.createRadialGradient(32,32,0,32,32,32);
  g.addColorStop(0,'rgba(240,255,170,1)');g.addColorStop(.12,'rgba(225,250,140,.75)');g.addColorStop(.4,'rgba(190,230,90,.16)');g.addColorStop(1,'rgba(190,230,90,0)');
  x.fillStyle=g;x.fillRect(0,0,64,64);return c;
}
function build(){
  const r=rng(11),hy=H*.64,u=Math.min(W,H*1.5),s=H/900;
  G={hy,u,s,moon:{x:W*.72,y:H*.2,r:Math.max(20,u*.042)}};
  G.stars=Array.from({length:Math.round(W*H/8000)},()=>({x:r()*W,y:r()*hy*.92,z:r()*1.4+.4,p:r()*6.28,k:r()*1.6+.6}));
  G.isl=[{x0:W*.03,w:u*.62,h:.15,c:'#07130f'},{x0:W*.66,w:u*.36,h:.055,c:'#0a1b1a'}].map((o,i)=>{
    const rr=rng(30+i),n=Math.max(20,Math.round(o.w/6)),pts=[];
    for(let k=0;k<=n;k++){const t=k/n,b=Math.pow(Math.sin(Math.PI*t),1.15);
      pts.push([o.x0+t*o.w,hy-o.h*u*b*(.82+.18*rr())-(rr()<.28?rr()*o.h*u*.1*b:0)]);}
    return Object.assign({pts},o);
  });
  const fp=G.isl[0].pts[Math.round(G.isl[0].pts.length*.6)];G.fire={x:fp[0],y:fp[1]+3*s};
  const nf=W<600?18:34;
  G.ff=Array.from({length:nf},()=>({x:r()*W,y:H*(.3+r()*.65),p:r()*6.28,v:.4+r()*.6,z:1+r()*1.3}));
  G.bk=Array.from({length:5},()=>({x:r()*W,y:H*(.4+r()*.5),r:30+r()*50,p:r()*6.28,v:.1+r()*.15}));
  const mk=(seed,dir)=>{const rr=rng(seed),gw=W*(.22+rr()*.08),a=[];
    for(let x=-80;x<=gw;x+=9){const t=Math.max(0,1-x/gw);a.push([dir>0?x:W-x,H-(H*.1*Math.pow(t,1.3)*(.7+.6*rr())+6)])}
    return{a,gw}};
  G.gl=mk(5,1);G.gr=mk(9,-1);
  const pk=Math.min(1,Math.max(.5,W/H*1.1));
  G.palms=[{x:W*(pk<1?-.02:.035),h:H*.68*pk,lean:(W*.085+20)*pk,i:0},{x:W*(pk<1?1.02:.965),h:H*.54*pk,lean:-(W*.07+16)*pk,i:1}];
  // rumput / pakis di tepi bawah
  const gr=(seed,dir,gw)=>{const rr=rng(seed),a=[],n=W<600?46:80;
    for(let k=0;k<n;k++){const t=rr(),x=t*gw*1.05;a.push({x:dir>0?x-10:W-x+10,h:H*(.05+.15*rr())*(1-t*.75),l:(rr()-.5)*.5,p:rr()*6.28,w:1.4+rr()*1.6})}
    return a};
  G.gb=[gr(21,1,G.gl.gw),gr(22,-1,G.gr.gw)];
  SPR=SPR||sprite();
}

function resize(){
  D=Math.min(window.devicePixelRatio||1,1.5);
  W=Math.max(1,ov.clientWidth||innerWidth);H=Math.max(1,ov.clientHeight||innerHeight);
  cv.width=Math.round(W*D);cv.height=Math.round(H*D);
  build();sizeGL();
  if(RM||!raf)frame(RM?9:(performance.now()-T0)/1000);
}

/* ----- palem: batang meruncing + pelepah dengan helai daun ----- */
function bez(x0,y0,cx_,cy_,x1,y1,u){const a=1-u;return[a*a*x0+2*a*u*cx_+u*u*x1,a*a*y0+2*a*u*cy_+u*u*y1]}
function palm(o,t,ox){
  const x=o.x+ox,y=H+14,h=o.h,tx=x+o.lean,ty=y-h,cx_=x+o.lean*.12,cy_=y-h*.55;
  const side=Math.sign(G.moon.x-x)||1,RIM='rgba(150,200,210,.2)';
  // batang
  const L=[],Rr=[];
  for(let k=0;k<=24;k++){const u=k/24,[bx,by]=bez(x,y,cx_,cy_,tx,ty,u),w=(h*.036*(1-u*.5)+h*.006*Math.sin(u*38)*.4)/2;
    const nx=-(ty-y)/h,ny=(tx-x)/h;L.push([bx-nx*w,by-ny*w]);Rr.push([bx+nx*w,by+ny*w])}
  cx.fillStyle='#010403';cx.beginPath();L.forEach((p,k)=>k?cx.lineTo(p[0],p[1]):cx.moveTo(p[0],p[1]));
  for(let k=Rr.length-1;k>=0;k--)cx.lineTo(Rr[k][0],Rr[k][1]);cx.closePath();cx.fill();
  cx.strokeStyle=RIM;cx.lineWidth=1.2;cx.beginPath();
  (side>0?Rr:L).forEach((p,k)=>k?cx.lineTo(p[0],p[1]):cx.moveTo(p[0],p[1]));cx.stroke();
  // pelepah
  const n=13,len=h*.4;
  for(let k=0;k<n;k++){
    const f=k/(n-1),a=-Math.PI+Math.PI*(.03+.94*f)+Math.sin(t*.9+k*.6+o.i*2)*.03;
    const ll=len*(.72+.28*Math.abs(Math.sin(k*1.7+o.i))),dr=ll*(.3+.28*Math.abs(Math.cos(a)));
    const ex=tx+Math.cos(a)*ll,ey=ty+Math.sin(a)*ll+dr,mx=tx+Math.cos(a)*ll*.55,my=ty+Math.sin(a)*ll*.55-ll*.2;
    cx.strokeStyle='#010403';cx.lineWidth=Math.max(1.6,h*.006);cx.beginPath();cx.moveTo(tx,ty);cx.quadraticCurveTo(mx,my,ex,ey);cx.stroke();
    cx.lineWidth=1.3;cx.beginPath();
    const m=24;
    for(let q=2;q<=m;q++){
      const u=q/m,[bx,by]=bez(tx,ty,mx,my,ex,ey,u),[b2x,b2y]=bez(tx,ty,mx,my,ex,ey,Math.min(1,u+.03));
      let dx=b2x-bx,dy=b2y-by;const dl=Math.hypot(dx,dy)||1;dx/=dl;dy/=dl;
      const lf=ll*.2*Math.sin(Math.PI*(u*.92+.04)),fl=Math.sin(t*2+k+q*.4)*.07;
      for(const sg of[-1,1]){const ang=sg*(1.05+fl),c=Math.cos(ang),s=Math.sin(ang);
        let vx=dx*c-dy*s,vy=dx*s+dy*c+.55;const vl=Math.hypot(vx,vy);vx/=vl;vy/=vl;
        cx.moveTo(bx,by);cx.lineTo(bx+vx*lf,by+vy*lf)}
    }
    cx.stroke();
    cx.strokeStyle=RIM;cx.lineWidth=1;cx.beginPath();cx.moveTo(tx+side*-1,ty-1);cx.quadraticCurveTo(mx,my-1,ex,ey-1);cx.stroke();
  }
  // kelapa
  cx.fillStyle='#010403';for(let k=0;k<3;k++){cx.beginPath();cx.arc(tx+(k-1)*h*.012,ty+h*.016,h*.011,0,6.283);cx.fill()}
}
function ground(o,ox){
  const a=o.a;cx.fillStyle='#010403';cx.beginPath();cx.moveTo(a[0][0]+ox,H+20);
  a.forEach(p=>cx.lineTo(p[0]+ox,p[1]));cx.lineTo(a[a.length-1][0]+ox,H+20);cx.closePath();cx.fill();
}
function grass(a,t,ox){
  cx.strokeStyle='#010403';cx.lineCap='round';
  for(const b of a){
    const sw=Math.sin(t*1.2+b.p)*b.h*.05,x=b.x+ox,y=H+6;
    cx.lineWidth=b.w;cx.beginPath();cx.moveTo(x,y);
    cx.quadraticCurveTo(x+b.l*b.h*.5,y-b.h*.6,x+b.l*b.h+sw,y-b.h);cx.stroke();
  }
}

/* ----- cadangan 2D bila WebGL tidak ada ----- */
function scene2d(t,ox){
  const hy=G.hy,s=G.s,m=G.moon;let g=cx.createLinearGradient(0,0,0,hy);
  g.addColorStop(0,'#04080f');g.addColorStop(.5,'#0b1e2c');g.addColorStop(.86,'#1b4745');g.addColorStop(1,'#9c6c3c');
  cx.fillStyle=g;cx.fillRect(0,0,W,hy+1);
  for(const q of G.stars){const a=.3+.7*(.5+.5*Math.sin(t*q.k+q.p));cx.fillStyle='rgba(255,244,214,'+(a*.8).toFixed(3)+')';cx.fillRect(q.x+ox(6),q.y,q.z,q.z)}
  const mxp=m.x+ox(12);
  g=cx.createRadialGradient(mxp,m.y,m.r*.8,mxp,m.y,m.r*7);g.addColorStop(0,'rgba(190,225,230,.26)');g.addColorStop(1,'rgba(190,225,230,0)');
  cx.fillStyle=g;cx.fillRect(mxp-m.r*7,m.y-m.r*7,m.r*14,m.r*14);
  cx.fillStyle='#f6ecd0';cx.beginPath();cx.arc(mxp,m.y,m.r,0,6.283);cx.fill();
  g=cx.createLinearGradient(0,hy,0,H);g.addColorStop(0,'#17433f');g.addColorStop(.35,'#0a1f24');g.addColorStop(1,'#030a0d');
  cx.fillStyle=g;cx.fillRect(0,hy,W,H-hy);
  G.isl.forEach((o,i)=>{const d=ox(14-i*5);cx.fillStyle=o.c;cx.beginPath();cx.moveTo(o.pts[0][0]+d,hy+2);
    o.pts.forEach(p=>cx.lineTo(p[0]+d,p[1]));cx.lineTo(o.pts[o.pts.length-1][0]+d,hy+2);cx.closePath();cx.fill()});
  for(let j=0;j<26;j++){const y=hy+(4+j*j*.55)*s,w=(14+j*5.5)*s*(.55+.45*Math.sin(t*1.6+j*1.9));if(y>H||w<=0)continue;
    cx.fillStyle='rgba(246,236,208,'+(.5*(1-j/30)*(.6+.4*Math.sin(t*1.1+j))).toFixed(3)+')';cx.fillRect(mxp-w/2,y,w,Math.max(1,1.6*s))}
  const f=.75+.25*Math.sin(t*9),fx=G.fire.x+ox(14),fr=26*s+8;
  g=cx.createRadialGradient(fx,G.fire.y,0,fx,G.fire.y,fr);g.addColorStop(0,'rgba(255,170,70,'+(.55*f).toFixed(3)+')');g.addColorStop(1,'rgba(255,170,70,0)');
  cx.fillStyle=g;cx.fillRect(fx-fr,G.fire.y-fr,fr*2,fr*2);
}

/* ----- satu frame ----- */
function frame(t){
  if(!G)return;
  const ox=f=>-px*f;
  if(GX)drawGL(t);
  cx.setTransform(D,0,0,D,0,0);cx.globalCompositeOperation='source-over';cx.clearRect(0,0,W,H);
  if(!GX)scene2d(t,ox);
  // kunang-kunang + bokeh (aditif)
  cx.globalCompositeOperation='lighter';
  const fo=ox(34);
  for(const q of G.ff){
    const a=Math.pow(Math.max(0,Math.sin(t*1.1*q.v+q.p)),2);if(a<.03)continue;
    const x=q.x+Math.sin(t*q.v+q.p)*22+fo,y=q.y+Math.cos(t*q.v*.8+q.p*1.3)*16,r=q.z*9;
    cx.globalAlpha=a*.9;cx.drawImage(SPR,x-r,y-r,r*2,r*2);
  }
  for(const b of G.bk){
    const a=.035+.03*Math.sin(t*b.v*3+b.p),x=b.x+Math.sin(t*b.v+b.p)*30+ox(80),y=b.y+Math.cos(t*b.v*.7+b.p)*20;
    cx.globalAlpha=a;cx.drawImage(SPR,x-b.r,y-b.r,b.r*2,b.r*2);
  }
  cx.globalAlpha=1;cx.globalCompositeOperation='source-over';
  // latar depan
  const fg=ox(60);
  ground(G.gl,fg);ground(G.gr,fg);
  G.palms.forEach(o=>palm(o,t,fg*(o.i?1.15:1)));
  grass(G.gb[0],t,fg);grass(G.gb[1],t,fg);
}

let last=0;
function loop(ts){
  if(ov.style.display==='none'){raf=0;return}
  px+=(tpx-px)*.05;py+=(tpy-py)*.05;
  if(last){ema+=((ts-last)-ema)*.05;
    if(GX&&++fc>90){fc=0;if(ema>30&&gs>.42){gs*=.8;sizeGL()}}}
  last=ts;
  frame((performance.now()-T0)/1000);
  raf=requestAnimationFrame(loop);
}
function start(){last=0;if(!RM&&!raf)raf=requestAnimationFrame(loop)}

GX=initGL();
addEventListener('resize',resize);
if(!RM)ov.addEventListener('pointermove',e=>{tpx=e.clientX/W-.5;tpy=e.clientY/H-.5},{passive:true});
new MutationObserver(()=>{if(ov.style.display!=='none')start()}).observe(ov,{attributes:true,attributeFilter:['style']});
resize();start();

/* ---------------- UI: simpanan, nama, shortcut ---------------- */
const go=$('go'),cont=$('cont'),nmw=$('nmw'),imp=$('imp'),lbimp=$('lbimp');

function readSave(){
  try{
    const key=(typeof SKEY!=='undefined')?SKEY:'rimba_bertahan_save_v3';
    const raw=localStorage.getItem(key);
    return raw?JSON.parse(raw):null;
  }catch(e){return null}
}
function setSaveUI(){
  const sv=readSave();
  if(!sv)return;
  ov.classList.add('has-save');
  cont.style.display='';
  cont.textContent='Lanjutkan';
  const bits=[];
  if(sv.pn)bits.push(String(sv.pn).slice(0,14));
  if(sv.plv)bits.push('Level '+(sv.plv|0));
  if(bits.length){const sm=document.createElement('small');sm.textContent=bits.join(' · ');cont.appendChild(sm)}
  go.textContent='Petualangan Baru';
}
if(cont.style.display!=='none')setSaveUI();

// saat kolom nama muncul, tombol "Mulai" menjadi tombol utama
go.addEventListener('click',()=>{if(nmw&&nmw.style.display!=='none'){ov.classList.add('naming');go.textContent='Mulai'}});

// impor simpanan dari file (memakai input #imp yang sudah ada)
if(lbimp&&imp){
  lbimp.addEventListener('click',()=>imp.click());
  imp.addEventListener('change',()=>setTimeout(setSaveUI,500));
}

// Enter = tombol utama (kalau fokus tidak sedang di input/tombol)
addEventListener('keydown',e=>{
  if(e.key!=='Enter'||e.repeat||ov.style.display==='none')return;
  const a=document.activeElement;if(a&&(a.tagName==='INPUT'||a.tagName==='BUTTON'))return;
  const b=cont.style.display!=='none'?cont:(go.style.display!=='none'?go:null);
  if(b){e.preventDefault();b.click()}
});
})();
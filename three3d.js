/* =====================================================================
   RIMBA BERTAHAN — MODE 3D  (Three.js)
   Dimuat SETELAH script.js. Logika game (script.js) tidak diubah sama
   sekali: modul ini hanya mengganti render() 2D dengan dunia 3D.
   F3 = ganti 2D/3D · [ ] = putar kamera · Roda mouse = zoom
   ===================================================================== */
(function(){
'use strict';
if(typeof THREE==='undefined'){console.warn('[3D] three.js tidak ditemukan — game tetap 2D');return}

const render2D=render;               // seluruh rantai render 2D asli (dipakai untuk interior rumah & mode 2D)
let ON=true;try{ON=localStorage.getItem('rb_3d')!=='0'}catch(e){}

/* ---------- renderer / scene / kamera ---------- */
const g3=document.createElement('canvas');g3.id='g3';
g3.style.cssText='position:fixed;left:0;top:0;width:100%;height:100%;z-index:-1;display:block';
document.body.insertBefore(g3,document.body.firstChild);
let R3;try{R3=new THREE.WebGLRenderer({canvas:g3,antialias:true,powerPreference:'high-performance'})}
catch(e){console.warn('[3D] WebGL tidak tersedia — game tetap 2D',e);g3.remove();return}
R3.shadowMap.enabled=true;R3.shadowMap.type=THREE.PCFSoftShadowMap;
R3.outputEncoding=THREE.sRGBEncoding;R3.toneMapping=THREE.ACESFilmicToneMapping;R3.toneMappingExposure=1.05;
let PR=Math.min(window.devicePixelRatio||1,1.5);R3.setPixelRatio(PR);
const scene=new THREE.Scene();
scene.fog=new THREE.Fog(0x9ad0f0,24,52);scene.background=null;
const cam=new THREE.PerspectiveCamera(40,1,.3,160);
function rsz(){R3.setSize(innerWidth,innerHeight,false);cam.aspect=innerWidth/Math.max(1,innerHeight);cam.updateProjectionMatrix()}
addEventListener('resize',rsz);rsz();
/* warna sRGB -> linear (alur warna linear supaya cahaya terlihat natural) */
const LIN=(h)=>{const c=new THREE.Color(h);c.convertSRGBToLinear();return c};
const hemi=new THREE.HemisphereLight(0xbfe3ff,0x4a6a3a,.7);scene.add(hemi);
const sun=new THREE.DirectionalLight(0xfff0d8,1);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);
{const sc=24;Object.assign(sun.shadow.camera,{left:-sc,right:sc,top:sc,bottom:-sc,near:1,far:100})}
sun.shadow.bias=-.0007;sun.shadow.normalBias=.04;scene.add(sun);scene.add(sun.target);
const PL=[];for(let i=0;i<6;i++){const l=new THREE.PointLight(0xffa850,0,11,2);l.visible=false;scene.add(l);PL.push(l)}

/* ---------- utilitas ---------- */
const V3=THREE.Vector3,C3=THREE.Color,clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),lerp=(a,b,k)=>a+(b-a)*k;
const sstep=(a,b,x)=>{x=clamp((x-a)/(b-a),0,1);return x*x*(3-2*x)};
const angLerp=(a,b,k)=>{let d=((b-a+Math.PI)%(Math.PI*2)+Math.PI*2)%(Math.PI*2)-Math.PI;return a+d*k};

/* ---------- tekstur prosedural (tanpa file gambar) ---------- */
const mkCv=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return c};
const rng=seed=>{let a=seed>>>0;return()=>{a=(a+0x6D2B79F5)|0;let t=Math.imul(a^a>>>15,1|a);t=(t+Math.imul(t^t>>>7,61|t))^t;return((t^t>>>14)>>>0)/4294967296}};
function tileNoise(size,cells,rand){ // derau nilai yang bisa diulang (tileable)
 const gr=new Float32Array(cells*cells);for(let i=0;i<gr.length;i++)gr[i]=rand();
 const out=new Float32Array(size*size);
 for(let y=0;y<size;y++){const fy=y/size*cells,y0=Math.floor(fy),ty=fy-y0,sy=ty*ty*(3-2*ty);
  for(let x=0;x<size;x++){const fx=x/size*cells,x0=Math.floor(fx),tx=fx-x0,sx=tx*tx*(3-2*tx);
   const a=gr[(y0%cells)*cells+(x0%cells)],b=gr[(y0%cells)*cells+((x0+1)%cells)],c=gr[((y0+1)%cells)*cells+(x0%cells)],d=gr[((y0+1)%cells)*cells+((x0+1)%cells)];
   out[y*size+x]=a+(b-a)*sx+(c-a)*sy+(a-b-c+d)*sx*sy}}
 return out}
function fbmTile(size,seed,cellsList,amps){
 const r=rng(seed),out=new Float32Array(size*size);let tot=0;
 cellsList.forEach((c,i)=>{const n=tileNoise(size,c,r),a=amps[i];tot+=a;for(let k=0;k<out.length;k++)out[k]+=n[k]*a});
 for(let k=0;k<out.length;k++)out[k]/=tot;return out}
function grayCanvas(size,fn){const c=mkCv(size,size),x=c.getContext('2d'),im=x.createImageData(size,size);
 for(let i=0;i<size*size;i++){const v=Math.max(0,Math.min(255,fn(i,i%size,(i/size)|0)));im.data[i*4]=im.data[i*4+1]=im.data[i*4+2]=v;im.data[i*4+3]=255}
 x.putImageData(im,0,0);return c}
function mkTex(c,{repeat=true,aniso=4,srgb=false,mip=true}={}){
 const t=new THREE.CanvasTexture(c);if(repeat)t.wrapS=t.wrapT=THREE.RepeatWrapping;
 t.anisotropy=aniso;t.generateMipmaps=mip;t.minFilter=mip?THREE.LinearMipmapLinearFilter:THREE.LinearFilter;t.magFilter=THREE.LinearFilter;
 if(srgb)t.encoding=THREE.sRGBEncoding;return t}

/* detail tanah/rumput: nilai abu-abu (dikalikan warna vertex) */
const TX={};
{const S=256,f=fbmTile(S,11,[4,8,16,32,64],[.4,.3,.2,.08,.04]),r=rng(5);
 const fl=new Float32Array(S*S);for(let i=0;i<fl.length;i++)fl[i]=r();
 TX.detailC=grayCanvas(S,(i)=>{let v=.62+f[i]*.5;return v*205});
 TX.detail=mkTex(TX.detailC,{aniso:8})}

/* daun: gumpalan daun dengan alpha */
function leafCanvas(seed,pal,count,rad,lenR){
 const S=128,c=mkCv(S,S),x=c.getContext('2d'),r=rng(seed);
 for(let i=0;i<count;i++){
  const a=r()*6.283,d=Math.sqrt(r())*rad,cx_=S/2+Math.cos(a)*d,cy_=S/2+Math.sin(a)*d,ang=r()*6.283,L=lenR[0]+r()*(lenR[1]-lenR[0]),Wd=L*(.38+r()*.14);
  const dk=1-Math.min(1,d/rad)*.0,col=pal[(r()*pal.length)|0];
  x.save();x.translate(cx_,cy_);x.rotate(ang);
  x.fillStyle=col;x.beginPath();x.moveTo(-L/2,0);x.quadraticCurveTo(-L*.1,-Wd,L/2,0);x.quadraticCurveTo(-L*.1,Wd,-L/2,0);x.fill();
  x.strokeStyle='rgba(20,50,10,.35)';x.lineWidth=1;x.beginPath();x.moveTo(-L/2,0);x.lineTo(L*.42,0);x.stroke();
  x.restore()}
 return c}
TX.leaf=mkTex(leafCanvas(3,['#7fb050','#5f9a3a','#4b8430','#3e7228','#6aa343','#548c36','#356a22'],150,50,[16,27]),{repeat:false,aniso:8,srgb:true});
TX.leafDark=mkTex(leafCanvas(8,['#6a9a42','#4f8431','#3d6c26','#5f9238','#2f5a1e'],150,50,[16,27]),{repeat:false,aniso:8,srgb:true});
/* helai rumput (tuft) 64x128 — abu-abu netral, diwarnai per-instance */
{const W=64,H=128,c=mkCv(W,H),x=c.getContext('2d'),r=rng(21);
 for(let i=0;i<15;i++){
  const bx=8+r()*48,h=56+r()*68,lean=(r()-.5)*34,w=2.2+r()*2.6,sh=.78+r()*.22;
  const gr=x.createLinearGradient(0,H,0,H-h);gr.addColorStop(0,`rgb(${(120*sh)|0},${(120*sh)|0},${(120*sh)|0})`);gr.addColorStop(.5,`rgb(${(190*sh)|0},${(190*sh)|0},${(190*sh)|0})`);gr.addColorStop(1,`rgb(${(222*sh)|0},${(222*sh)|0},${(222*sh)|0})`);
  x.fillStyle=gr;x.beginPath();x.moveTo(bx-w,H);x.quadraticCurveTo(bx-w*.4+lean*.15,H-h*.55,bx+lean,H-h);x.quadraticCurveTo(bx+w*.4+lean*.15,H-h*.55,bx+w,H);x.closePath();x.fill()}
 TX.grass=mkTex(c,{repeat:false,aniso:8,srgb:false})}
/* kulit kayu (netral, diwarnai lewat vertex color) */
{const S=128,f=fbmTile(S,31,[2,4,8,16],[.2,.3,.3,.2]),f2=fbmTile(S,33,[8,16,32],[.4,.4,.2]);
 const c=mkCv(S,S),x=c.getContext('2d'),im=x.createImageData(S,S);
 for(let y=0;y<S;y++)for(let xx=0;xx<S;xx++){const i=y*S+xx;const ridge=Math.abs(Math.sin((xx/S*14+f[i]*3.2)*3.14159));let v=.42+ridge*.42+f2[i]*.25;v=Math.max(.2,Math.min(1,v));const b=v*245;
  im.data[i*4]=b;im.data[i*4+1]=b;im.data[i*4+2]=b;im.data[i*4+3]=255}
 x.putImageData(im,0,0);TX.bark=mkTex(c,{aniso:8,srgb:false})}
/* batu */
{const S=256,f=fbmTile(S,41,[3,6,12,24,48],[.3,.28,.2,.14,.08]);const r=rng(43);
 const c=grayCanvas(S,(i)=>{return(.62+f[i]*.5)*232});const x=c.getContext('2d');
 x.strokeStyle='rgba(20,20,24,.32)';x.lineWidth=1.2;
 for(let k=0;k<22;k++){let px=r()*S,py=r()*S,a=r()*6.28;x.beginPath();x.moveTo(px,py);for(let s_=0;s_<9;s_++){a+=(r()-.5)*1.1;px+=Math.cos(a)*10;py+=Math.sin(a)*10;x.lineTo(px,py)}x.stroke()}
 TX.rock=mkTex(c,{aniso:8,srgb:false})}
/* kayu papan netral */
function plankCanvas(seed,horizontal){
 const S=128,c=mkCv(S,S),x=c.getContext('2d'),r=rng(seed);const n=4;
 x.fillStyle='#e6e6e6';x.fillRect(0,0,S,S);
 for(let i=0;i<n;i++){const t=(i*S/n)|0,hh=(S/n)|0;const sh=.86+r()*.14,v=(238*sh)|0;
  x.fillStyle=`rgb(${v},${v},${v})`;if(horizontal)x.fillRect(0,t,S,hh);else x.fillRect(t,0,hh,S);
  for(let g=0;g<20;g++){x.strokeStyle=`rgba(60,60,60,${.08+r()*.16})`;x.lineWidth=.6+r();x.beginPath();
   if(horizontal){const gy=t+3+r()*(hh-6);x.moveTo(0,gy);x.bezierCurveTo(S*.3,gy+(r()-.5)*4,S*.6,gy+(r()-.5)*4,S,gy+(r()-.5)*2)}
   else{const gx=t+3+r()*(hh-6);x.moveTo(gx,0);x.bezierCurveTo(gx+(r()-.5)*4,S*.3,gx+(r()-.5)*4,S*.6,gx+(r()-.5)*2,S)}x.stroke()}
  x.fillStyle='rgba(30,30,30,.8)';if(horizontal)x.fillRect(0,t,S,2);else x.fillRect(t,0,2,S);
  for(let k=0;k<2;k++){const ox=r()*S;x.fillStyle='rgba(40,40,40,.6)';if(horizontal)x.fillRect(ox,t,1.5,hh);else x.fillRect(t,ox,hh,1.5)}}
 return c}
TX.plank=mkTex(plankCanvas(51,true),{aniso:8,srgb:false});
TX.plankV=mkTex(plankCanvas(52,false),{aniso:8,srgb:false});
/* tembok bata/batu netral */
{const S=128,c=mkCv(S,S),x=c.getContext('2d'),r=rng(61);x.fillStyle='#8c8c8c';x.fillRect(0,0,S,S);
 const rows=4,rh=S/rows;for(let i=0;i<rows;i++){const off=(i%2)*S/4;for(let j=-1;j<3;j++){const bx_=off+j*S/2,sh=.8+r()*.2,v=(236*sh)|0;x.fillStyle=`rgb(${v},${v},${v})`;x.fillRect(bx_+2,i*rh+2,S/2-4,rh-4);
  x.fillStyle='rgba(255,255,255,.16)';x.fillRect(bx_+2,i*rh+2,S/2-4,3);x.fillStyle='rgba(0,0,0,.16)';x.fillRect(bx_+2,i*rh+rh-5,S/2-4,3)}}
 for(let k=0;k<600;k++){const v=r()<.5?0:255;x.fillStyle=`rgba(${v},${v},${v},.07)`;x.fillRect(r()*S,r()*S,2,2)}
 TX.brick=mkTex(c,{aniso:8,srgb:false})}
/* ranting pinus (jarum) 128x64 */
{const W=128,H=64,c=mkCv(W,H),x=c.getContext('2d'),r=rng(91);
 x.strokeStyle='#4a3a20';x.lineWidth=2;x.beginPath();x.moveTo(0,H/2);x.lineTo(W,H/2);x.stroke();
 for(let px=3;px<W-4;px+=1.6){const L=(1-px/W*.55)*(15+r()*13),side=r()<.5?-1:1;
  for(const sd of[-1,1]){const ang=sd*(.5+r()*.5),sh=.55+r()*.45,gcol=`rgb(${(40+60*sh)|0},${(80+78*sh)|0},${(38+30*sh)|0})`;
   x.strokeStyle=gcol;x.lineWidth=1.3+r()*.6;x.beginPath();x.moveTo(px,H/2);x.lineTo(px+Math.cos(ang)*L*.55,H/2+Math.sin(ang)*L);x.stroke()}}
 TX.pine=mkTex(c,{repeat:false,aniso:8,srgb:true})}
/* daun palem 128x40 */
{const W=128,H=40,c=mkCv(W,H),x=c.getContext('2d'),r=rng(97);
 x.strokeStyle='#6a8a3a';x.lineWidth=2;x.beginPath();x.moveTo(0,H/2);x.lineTo(W,H/2);x.stroke();
 for(let px=6;px<W-3;px+=3){const L=(H/2-1)*Math.sin(Math.min(1,px/W*1.1+.15)*Math.PI*.95+.1)+4;
  for(const sd of[-1,1]){const sh=.7+r()*.3;x.strokeStyle=`rgb(${(60+70*sh)|0},${(120+80*sh)|0},${(40+30*sh)|0})`;x.lineWidth=2.2;x.beginPath();x.moveTo(px,H/2);x.lineTo(px+7,H/2+sd*L);x.stroke()}}
 TX.frond=mkTex(c,{repeat:false,aniso:8,srgb:true})}

/* ---------- atlas tekstur dinamis (semua sprite 2D lama dipakai ulang) ---------- */
const AT={sz:2048,x:0,y:0,rh:0,map:new Map(),dirty:false};
AT.cv=document.createElement('canvas');AT.cv.width=AT.cv.height=AT.sz;
AT.c=AT.cv.getContext('2d');AT.c.imageSmoothingEnabled=false;
AT.tex=new THREE.CanvasTexture(AT.cv);AT.tex.magFilter=THREE.NearestFilter;AT.tex.minFilter=THREE.LinearFilter;AT.tex.generateMipmaps=false;
AT.tex.anisotropy=4;AT.tex.encoding=THREE.sRGBEncoding;
function rectOf(c){
 if(!c||!c.width||!c.height)return null;let r=AT.map.get(c);if(r!==undefined)return r;
 const w=c.width,h=c.height;
 if(AT.x+w+2>AT.sz){AT.x=0;AT.y+=AT.rh+2;AT.rh=0}
 if(AT.y+h+2>AT.sz){AT.map.set(c,null);return null}
 const x=AT.x+1,y=AT.y+1;AT.c.drawImage(c,x,y);
 r={u0:x/AT.sz,u1:(x+w)/AT.sz,v0:1-(y+h)/AT.sz,v1:1-y/AT.sz,w,h};
 AT.x+=w+2;AT.rh=Math.max(AT.rh,h);AT.map.set(c,r);AT.dirty=true;return r}

/* ---------- tinggi medan (visual saja; logika game tetap datar) ---------- */
const N1=N+1,VH=new Float32Array(N1*N1);
(function(){
 const base=(x,y)=>{if(x<0||y<0||x>=N||y>=N)return -.5;const k=g[y*N+x];return k==0?-.5:k==1?.05:k==3?.11:.14};
 for(let y=0;y<=N;y++)for(let x=0;x<=N;x++){
  let h=(base(x-1,y-1)+base(x,y-1)+base(x-1,y)+base(x,y))/4;
  if(h>.02){
   const d1=Math.hypot(x-C,y-C),d2_=Math.hypot(x-I2X,y-I2Y),fd=clamp((Math.min(d1,d2_)-14)/16,0,1);
   h+=((vn(x,y,9)-.5)*.62+(vn(x+50,y+9,4)-.5)*.22)*fd;
  }
  VH[y*N1+x]=h}
})();
function hAt(px,py){ // px,py = koordinat piksel game
 let fx=px/T,fy=py/T;fx=clamp(fx,0,N-.001);fy=clamp(fy,0,N-.001);
 const x0=fx|0,y0=fy|0,ax=fx-x0,ay=fy-y0,i=y0*N1+x0;
 return (VH[i]*(1-ax)+VH[i+1]*ax)*(1-ay)+(VH[i+N1]*(1-ax)+VH[i+N1+1]*ax)*ay}
const gY=(px,py)=>Math.max(hAt(px,py),.02);
const hb=(x,z)=>hAt(x*T,z*T); // tinggi dalam satuan tile

/* ---------- warna dasar tile (diambil dari sprite lama lalu "dinaturalkan") ---------- */
const avgCv=c=>{try{if(!c)return[120,120,120];const t=mkCv(c.width,c.height),x=t.getContext('2d');x.drawImage(c,0,0);const d=x.getImageData(0,0,t.width,t.height).data;let r=0,g_=0,b=0,n=0;
 for(let i=0;i<d.length;i+=4)if(d[i+3]>100){r+=d[i];g_+=d[i+1];b+=d[i+2];n++}return n?[r/n,g_/n,b/n]:[120,120,120]}catch(e){return[120,120,120]}};
const gradeC=(rgb,sat,mul,warm)=>{const l=.3*rgb[0]+.59*rgb[1]+.11*rgb[2],f=(v,w)=>clamp((l+(v-l)*sat)*mul*(w||1),0,255)/255;
 const c=new THREE.Color(f(rgb[0],warm?warm[0]:1),f(rgb[1],warm?warm[1]:1),f(rgb[2],warm?warm[2]:1));c.convertSRGBToLinear();return[c.r,c.g,c.b]};
const PAL={};
(function(){
 PAL.grass=gradeC(avgCv(GS[2][0]),.72,.9,[1.02,1,.9]);
 PAL.sand=gradeC(avgCv(GS[1][0]),.86,.98);
 PAL.path=gradeC(avgCv(GS[3][0]),.74,.82);
 PAL.sea=gradeC([200,185,140],.8,.9);
 PAL.dry=gradeC([150,140,70],.9,.9);
 PAL.bio=[];
 const gb={1:[.5,1.0],2:[.86,.97],3:[.68,.78],4:[.7,.78],5:[.75,.9],6:[.7,.95],7:[.7,.8],8:[.7,.85],9:[.5,.92]};
 for(const k in gb){const a=(GB[k]||[])[0];if(a)PAL.bio[k]=gradeC(avgCv(a),gb[k][0],gb[k][1])}
 PAL.ready=1})();
const SEA_TINT=[.34,.52,.68];
const MUDF=[.72,.58,.46];
function tileRGB(x,y,out){
 x=clamp(x,0,N-1);y=clamp(y,0,N-1);const i=y*N+x,k=g[i];let c;
 if(k==0)c=PAL.sea;else if(k==1)c=PAL.sand;else if(k==3)c=PAL.path;else{const b=bm[i];c=(b&&PAL.bio[b])||PAL.grass}
 let m=1;if(mud[i]&&!o[i]&&!fl[i])m=0;
 if(m){out[0]=c[0];out[1]=c[1];out[2]=c[2]}else{out[0]=c[0]*MUDF[0]*1.1;out[1]=c[1]*MUDF[1]*1.1;out[2]=c[2]*MUDF[2]*1.1}
 return k==2&&!bm[i]&&m?1:0}
const _tc=[0,0,0],_wc=[0,0,0,0];
function groundColorAt(u,v,h,out){
 const wu=u+(vn(u+13,v,2.3)-.5)*1.0,wv=v+(vn(u+71,v+5,2.3)-.5)*1.0;
 const fx=wu-.5,fy=wv-.5,x0=Math.floor(fx),y0=Math.floor(fy),ax=fx-x0,ay=fy-y0;
 const w0=(1-ax)*(1-ay),w1=ax*(1-ay),w2=(1-ax)*ay,w3=ax*ay;
 const s0=Math.pow(w0,2.3),s1=Math.pow(w1,2.3),s2=Math.pow(w2,2.3),s3=Math.pow(w3,2.3),inv=1/(s0+s1+s2+s3);
 let r=0,g_=0,b=0,gw=0;
 const cs=[[x0,y0,s0],[x0+1,y0,s1],[x0,y0+1,s2],[x0+1,y0+1,s3]];
 for(let q=0;q<4;q++){const e=cs[q],w=e[2]*inv;const ig=tileRGB(e[0],e[1],_tc);r+=_tc[0]*w;g_+=_tc[1]*w;b+=_tc[2]*w;gw+=ig*w}
 // variasi makro & mikro (bercak kering, rumput tebal/tipis)
 const mac=(.84+.32*vn(u+30,v+60,9))*(.92+.16*vn(u,v,1.7))*(.96+.08*vn(u*3,v*3,1));
 const dry=clamp((vn(u+200,v+90,12)-.56)*5,0,1)*gw*.75;
 r=(r+(PAL.dry[0]-r)*dry)*mac;g_=(g_+(PAL.dry[1]-g_)*dry)*mac;b=(b+(PAL.dry[2]-b)*dry)*mac;
 if(h<.12){const wet=clamp(1-h/.12,0,1);const wk=.62+.38*(1-wet);r*=wk;g_*=wk;b*=wk}
 if(h<0){const k=clamp(-h*2.2,0,1);r*=lerp(1,SEA_TINT[0],k);g_*=lerp(1,SEA_TINT[1],k);b*=lerp(1,SEA_TINT[2],k)}
 out[0]=r;out[1]=g_;out[2]=b}

/* ---------- material medan ---------- */
const WU={uOC:{value:new THREE.Vector3()},uOT:{value:new THREE.Vector3(0,-50,0)},uOcc:{value:1},uTime:{value:0},uPlayer:{value:new THREE.Vector2()},uWindAmp:{value:1}}; // uniform bersama (angin & langkah)
const terrMat=new THREE.MeshStandardMaterial({map:TX.detail,vertexColors:true,roughness:.96,metalness:0,bumpMap:TX.detail,bumpScale:.45});
terrMat.onBeforeCompile=sh=>{
 sh.fragmentShader=sh.fragmentShader.replace('#include <map_fragment>',`
  vec4 tA=texture2D(map,vUv);vec4 tB=texture2D(map,vUv*.173+vec2(.37,.11));vec4 tC=texture2D(map,vUv*.043+vec2(.71,.29));
  diffuseColor.rgb*=tA.rgb*(tB.rgb*.9+.3)*(tC.rgb*.7+.4)*1.95;`)};
const floorMat=new THREE.MeshStandardMaterial({map:TX.plank,vertexColors:true,roughness:.78,metalness:0,polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-2});
const decalMat=new THREE.MeshStandardMaterial({map:AT.tex,vertexColors:true,roughness:.9,metalness:0,alphaTest:.5,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-4});
const terrGroup=new THREE.Group();scene.add(terrGroup);

/* ---------- medan: potongan (chunk) 16x16 tile, dibagi halus & mulus ---------- */
const CS=16,CN=Math.ceil(N/CS),SUB=2,CHR=52;
const chunks=new Map();
function chunkSum(cx0,cy0){
 let s=0;const x1=Math.min(N,cx0*CS+CS),y1=Math.min(N,cy0*CS+CS);
 for(let y=cy0*CS;y<y1;y++)for(let x=cx0*CS;x<x1;x++){const i=y*N+x;s=(s*31+g[i]*3+fl[i]*7+mud[i]*5+(FLK.has(o[i])?o[i]*11:0)+1)|0}
 return s}
function buildChunk(cx0,cy0){
 const x0=cx0*CS,y0=cy0*CS,x1=Math.min(N,x0+CS),y1=Math.min(N,y0+CS);
 const nx=(x1-x0)*SUB,nz=(y1-y0)*SUB,vw=nx+1,nv=vw*(nz+1);
 const pos=new Float32Array(nv*3),nor=new Float32Array(nv*3),col=new Float32Array(nv*3),uv=new Float32Array(nv*2),idx=new Uint16Array(nx*nz*6),e=.12,co=[0,0,0];
 const UVS=.45;
 for(let j=0;j<=nz;j++)for(let i=0;i<=nx;i++){
  const u=x0+i/SUB,v=y0+j/SUB,h=hb(u,v),k=j*vw+i;
  pos[k*3]=u;pos[k*3+1]=h;pos[k*3+2]=v;
  const dx=hb(u-e,v)-hb(u+e,v),dz=hb(u,v-e)-hb(u,v+e),il=1/Math.hypot(dx,2*e,dz);nor[k*3]=dx*il;nor[k*3+1]=2*e*il;nor[k*3+2]=dz*il;
  groundColorAt(u,v,h,co);col[k*3]=co[0];col[k*3+1]=co[1];col[k*3+2]=co[2];
  uv[k*2]=u*UVS;uv[k*2+1]=v*UVS}
 let q=0;for(let j=0;j<nz;j++)for(let i=0;i<nx;i++){const a=j*vw+i,b=a+1,c=a+vw,d=c+1;idx[q++]=a;idx[q++]=c;idx[q++]=d;idx[q++]=a;idx[q++]=d;idx[q++]=b}
 const geo=new THREE.BufferGeometry();
 geo.setAttribute('position',new THREE.BufferAttribute(pos,3));geo.setAttribute('normal',new THREE.BufferAttribute(nor,3));
 geo.setAttribute('color',new THREE.BufferAttribute(col,3));geo.setAttribute('uv',new THREE.BufferAttribute(uv,2));geo.setIndex(new THREE.BufferAttribute(idx,1));
 const grp=new THREE.Group();const m=new THREE.Mesh(geo,terrMat);m.receiveShadow=true;grp.add(m);
 // lantai papan, dek jembatan, dan dekal sprite lama
 const fp=[],fn=[],fu=[],fc=[],fi=[];let fv=0;const dp=[],du=[],dc=[],di=[],dn_=[];let dv=0;
 const fquad=(xx,yy,h4,tint)=>{fp.push(xx,h4[0],yy, xx+1,h4[1],yy, xx+1,h4[2],yy+1, xx,h4[3],yy+1);
  fu.push(xx,yy, xx+1,yy, xx+1,yy+1, xx,yy+1);for(let a=0;a<4;a++){fn.push(0,1,0);fc.push(tint[0],tint[1],tint[2])}fi.push(fv,fv+3,fv+2,fv,fv+2,fv+1);fv+=4};
 const dquad=(xx,yy,h4,r)=>{dp.push(xx,h4[0],yy, xx+1,h4[1],yy, xx+1,h4[2],yy+1, xx,h4[3],yy+1);
  du.push(r.u0,r.v1, r.u1,r.v1, r.u1,r.v0, r.u0,r.v0);for(let a=0;a<4;a++){dn_.push(0,1,0);dc.push(1,1,1)}di.push(dv,dv+3,dv+2,dv,dv+2,dv+1);dv+=4};
 for(let y=y0;y<y1;y++)for(let x=x0;x<x1;x++){
  const i=y*N+x,hNW=VH[y*N1+x],hNE=VH[y*N1+x+1],hSE=VH[(y+1)*N1+x+1],hSW=VH[(y+1)*N1+x];
  const ok=o[i],jt=.9+hs(x+3,y+7)*.2;
  if(fl[i]){const f=(hNW+hNE+hSE+hSW)/4+.035;const t=jt*.9;fquad(x,y,[f,f,f,f],[.53*t,.255*t,.092*t])}
  if(ok==47){const f=.1,t=jt*.8;fquad(x,y,[f,f,f,f],[.45*t,.21*t,.08*t])}
  else if(ok&&FLK.has(ok)){const sp=SPR[ok]&&SPR[ok][0],rr=rectOf(sp);if(rr){const ee=.03;dquad(x,y,[hNW+ee,hNE+ee,hSE+ee,hSW+ee],rr)}}
 }
 const mk=(P_,N_,U_,C_,I_,mat,rec)=>{if(!P_.length)return;const gg=new THREE.BufferGeometry();
  gg.setAttribute('position',new THREE.Float32BufferAttribute(P_,3));gg.setAttribute('normal',new THREE.Float32BufferAttribute(N_,3));
  gg.setAttribute('uv',new THREE.Float32BufferAttribute(U_,2));gg.setAttribute('color',new THREE.Float32BufferAttribute(C_,3));gg.setIndex(I_);
  const mm=new THREE.Mesh(gg,mat);mm.receiveShadow=true;if(rec)mm.castShadow=true;grp.add(mm)};
 // warna papan: linear dari tint (sudah dalam ruang linear)
 mk(fp,fn,fu,fc,fi,floorMat,1);mk(dp,dn_,du,dc,di,decalMat,0);
 return grp}
function disposeChunk(c){terrGroup.remove(c.m);c.m.traverse(o_=>{if(o_.geometry&&o_.geometry!==grassGeo)o_.geometry.dispose()});if(c.gr){c.gr.dispose()}}

function updateChunks(tx,tz,frame){
 const R=CHR,cr=Math.ceil(R/CS)+1,ccx=(tx/CS)|0,ccy=(tz/CS)|0,GR=30;
 let built=0,bg=0;
 for(let cy=ccy-cr;cy<=ccy+cr;cy++)for(let cx_=ccx-cr;cx_<=ccx+cr;cx_++){
  if(cx_<0||cy<0||cx_>=CN||cy>=CN)continue;
  const dx=(cx_+.5)*CS-tx,dz=(cy+.5)*CS-tz,dd=Math.sqrt(dx*dx+dz*dz);if(dd>R+CS)continue;
  const key=cy*64+cx_;let ch_=chunks.get(key);
  if(!ch_){if(built>=3)continue;built++;const m=buildChunk(cx_,cy);terrGroup.add(m);ch_={m,sum:chunkSum(cx_,cy),cx:cx_,cy,gr:null,grDone:0};chunks.set(key,ch_)}
  else if((frame+key)%12==0){const s_=chunkSum(cx_,cy);if(s_!==ch_.sum){ch_.sum=s_;disposeChunk(ch_);ch_.m=buildChunk(cx_,cy);terrGroup.add(ch_.m);ch_.gr=null;ch_.grDone=0}}
  if(dd<GR){if(!ch_.grDone&&bg<2){bg++;ch_.grDone=1;const gm=buildGrass(cx_,cy);if(gm){ch_.gr=gm;ch_.m.add(gm)}}}
  else if(dd>GR+16&&ch_.grDone){if(ch_.gr){ch_.m.remove(ch_.gr);ch_.gr.dispose();ch_.gr=null}ch_.grDone=0}
 }
 if(frame%30==0)chunks.forEach((c,key)=>{const dx=(c.cx+.5)*CS-tx,dz=(c.cy+.5)*CS-tz;if(dx*dx+dz*dz>(R+CS*3)*(R+CS*3)){disposeChunk(c);chunks.delete(key)}})}

/* ---------- rumput 3D: ribuan rumpun yang bergoyang tertiup angin ---------- */
const grassGeo=(()=>{
 const pos=[],nor=[],uv=[],col=[],idx=[];let vi=0;const Wd=.6,Hh=.5;
 for(let q=0;q<3;q++){const a=q*Math.PI/3,cs=Math.cos(a),sn=Math.sin(a);
  for(let r=0;r<=2;r++){const t=r/2,y=t*Hh,w=Wd*.5*(1-t*.1);
   for(const sd of[-1,1]){pos.push(cs*w*sd,y,sn*w*sd);nor.push(0,1,0);uv.push(sd<0?0:1,t);
    const sh=.55+.45*t;col.push(sh,sh*(.97+.05*t),sh*(.86+.12*t))}}
  const b=vi;for(let r=0;r<2;r++){const k=b+r*2;idx.push(k,k+1,k+3,k,k+3,k+2)}vi+=6}
 const g_=new THREE.BufferGeometry();g_.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));g_.setAttribute('normal',new THREE.Float32BufferAttribute(nor,3));
 g_.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));g_.setAttribute('color',new THREE.Float32BufferAttribute(col,3));g_.setIndex(idx);return g_})();
function windPatch(shader,opt){
 shader.uniforms.uTime=WU.uTime;shader.uniforms.uPlayer=WU.uPlayer;shader.uniforms.uOC=WU.uOC;shader.uniforms.uOT=WU.uOT;shader.uniforms.uOcc=WU.uOcc;
 shader.fragmentShader=shader.fragmentShader.replace('#include <normal_fragment_begin>','#include <normal_fragment_begin>\n normal=normalize(vNormal);');
 if(!opt.grass){ // tembus-pandang bertitik untuk dedaunan yang menghalangi pandangan ke pemain
  shader.fragmentShader='varying vec3 vOW;uniform vec3 uOC,uOT;uniform float uOcc;\n'+shader.fragmentShader.replace('void main() {',`void main() {
   {vec3 ab=uOT-uOC;float tt=clamp(dot(vOW-uOC,ab)/max(dot(ab,ab),.001),0.,1.);float dd=length(vOW-(uOC+ab*tt));
    if(uOcc>.5&&tt<.97&&dd<1.15){float k=dd/1.15;if(fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233)))*43758.5453)>k*k*.9+.06)discard;}}`)}
 shader.vertexShader='uniform float uTime;uniform vec2 uPlayer;'+(opt.grass?'':'varying vec3 vOW;')+'\n'+shader.vertexShader.replace('#include <begin_vertex>',`#include <begin_vertex>
  #ifdef USE_INSTANCING
   vec4 wP=modelMatrix*instanceMatrix*vec4(transformed,1.);
   vec3 iP=(modelMatrix*instanceMatrix*vec4(0.,0.,0.,1.)).xyz;
  #else
   vec4 wP=modelMatrix*vec4(transformed,1.);vec3 iP=(modelMatrix*vec4(0.,0.,0.,1.)).xyz;
  #endif
  ${opt.grass?`
   float hh=clamp(position.y/.5,0.,1.);float bend=hh*hh;
   float gust=sin(uTime*1.7+iP.x*.55+iP.z*.38)*.5+sin(uTime*2.9+iP.x*1.3-iP.z*.9)*.25+.35;
   transformed.x+=gust*.2*bend;transformed.z+=sin(uTime*2.1+iP.z*.7+iP.x*.3)*.07*bend;
   float dd=length(iP.xz-uPlayer);transformed.y*=1.-.5*smoothstep(1.0,.25,dd);
   float far=length(iP.xz-cameraPosition.xz);transformed.xyz*=1.-smoothstep(${opt.far0.toFixed(1)},${opt.far1.toFixed(1)},far);
  `:`
   vOW=wP.xyz;
   ${opt.amp>0?`float hy=max(position.y-${opt.base.toFixed(2)},0.);
   float ph=uTime*1.35+iP.x*.45+iP.z*.37;
   transformed.x+=sin(ph)*.045*hy*${opt.amp.toFixed(2)}+sin(uTime*3.1+position.x*6.+position.z*5.)*.012;
   transformed.z+=cos(ph*.83)*.035*hy*${opt.amp.toFixed(2)}+sin(uTime*2.6+position.y*5.)*.010;`:''}
  `}`)}
const grassMat=new THREE.MeshStandardMaterial({map:TX.grass,vertexColors:true,alphaTest:.42,side:THREE.DoubleSide,roughness:1,metalness:0});
grassMat.onBeforeCompile=sh=>windPatch(sh,{grass:1,far0:19,far1:27});
const GRASS_DENS=[1,0,.22,1.1,.6,.2,1.05,.5,.4,0];
function buildGrass(cx0,cy0){
 const x0=cx0*CS,y0=cy0*CS,x1=Math.min(N,x0+CS),y1=Math.min(N,y0+CS);
 const mat=[],cols=[];const tc=[0,0,0];
 for(let y=y0;y<y1;y++)for(let x=x0;x<x1;x++){
  const i=y*N+x;if(g[i]!=2||fl[i]||o[i]==47||BLD.has(o[i]))continue;
  const bio=bm[i],dens=GRASS_DENS[bio]===undefined?1:GRASS_DENS[bio];if(dens<=0)continue;
  if(mud[i]&&!o[i])continue;
  const dn=.3+.7*clamp((vn(x+5,y+9,5)-.18)*2.2,0,1),M=Math.round(9*dens*dn);
  if(!M)continue;
  tileRGB(x,y,tc);
  for(let t=0;t<M;t++){
   const rx=hs(x*13.1+t*7.7,y*17.3+t*3.1),rz=hs(x*5.3+t*11.9,y*9.7+t*5.3),ra=hs(x*3.7+t*2.3,y*8.9+t*1.7),rs=hs(x*7.1+t*4.9,y*2.9+t*9.3),rc=hs(x*1.7+t*6.1,y*4.3+t*8.7);
   const px=x+rx,pz=y+rz,py=hb(px,pz);if(py<.03)continue;
   const s=(.62+.6*rs)*(.7+.5*vn(px+90,pz+40,6)),sy=s*(bio==2||bio==5?.7:1)*(.85+.3*rc),c=Math.cos(ra*6.283),sn=Math.sin(ra*6.283);
   mat.push(s*c,0,-s*sn,0, 0,sy,0,0, s*sn,0,s*c,0, px,py-.02,pz,1);
   const br=1.9*(.82+.36*rc);cols.push(tc[0]*br,tc[1]*br,tc[2]*br)}
 }
 const n=cols.length/3;if(!n)return null;
 const im=new THREE.InstancedMesh(grassGeo,grassMat,n);im.instanceMatrix.array.set(mat);im.instanceMatrix.needsUpdate=true;
 im.instanceColor=new THREE.InstancedBufferAttribute(new Float32Array(cols),3);
 im.frustumCulled=false;im.castShadow=false;im.receiveShadow=false;return im}

/* ---------- air: shader gelombang, pantulan langit, kilau matahari, buih pantai ---------- */
const HTEX=(()=>{const a=new Uint8Array(N1*N1*4);for(let i=0;i<N1*N1;i++){a[i*4]=clamp((VH[i]+.8)/1.6,0,1)*255;a[i*4+3]=255}
 const t=new THREE.DataTexture(a,N1,N1,THREE.RGBAFormat);t.minFilter=t.magFilter=THREE.LinearFilter;t.generateMipmaps=false;t.wrapS=t.wrapT=THREE.ClampToEdgeWrapping;t.needsUpdate=true;return t})();
const WNTEX=(()=>{const S=256,f=fbmTile(S,77,[4,8,16,32],[.5,.3,.14,.06]),f2=fbmTile(S,79,[8,16,32,64],[.4,.3,.2,.1]),c=mkCv(S,S),x=c.getContext('2d'),im=x.createImageData(S,S);
 const H=i=>f[i]*1.0+f2[i]*.5;
 for(let y=0;y<S;y++)for(let xx=0;xx<S;xx++){const i=y*S+xx,ir=y*S+((xx+1)%S),il=y*S+((xx+S-1)%S),iu=((y+1)%S)*S+xx,id=((y+S-1)%S)*S+xx;
  const dx=(H(ir)-H(il))*9,dy=(H(iu)-H(id))*9;im.data[i*4]=clamp(.5+dx,0,1)*255;im.data[i*4+1]=clamp(.5+dy,0,1)*255;im.data[i*4+2]=255;im.data[i*4+3]=255}
 x.putImageData(im,0,0);const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.anisotropy=4;t.minFilter=THREE.LinearMipmapLinearFilter;return t})();
const WATU=THREE.UniformsUtils.merge([THREE.UniformsLib.fog,{
 uTime:{value:0},uDay:{value:1},uSun:{value:new V3(0,1,0)},uSunCol:{value:new C3(1,1,1)},uSkyH:{value:new C3()},uSkyZ:{value:new C3()},uShallow:{value:new C3()},uDeep:{value:new C3()},
 uH:{value:HTEX},uN:{value:WNTEX},uN1:{value:N1}}]);
const waterMat=new THREE.ShaderMaterial({uniforms:WATU,fog:true,transparent:true,depthWrite:false,
 vertexShader:`varying vec3 vW;
  #include <fog_pars_vertex>
  void main(){vec4 wp=modelMatrix*vec4(position,1.);vW=wp.xyz;vec4 mvPosition=viewMatrix*wp;gl_Position=projectionMatrix*mvPosition;
  #include <fog_vertex>
  }`,
 fragmentShader:`uniform float uTime,uDay,uN1;uniform vec3 uSun,uSunCol,uSkyH,uSkyZ,uShallow,uDeep;uniform sampler2D uH,uN;varying vec3 vW;
  #include <fog_pars_fragment>
  float h21(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
  float vnz(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y);}
  float terr(vec2 p){return texture2D(uH,(p+.5)/uN1).r*1.6-.8;}
  void main(){
   vec2 p=vW.xz;
   vec2 n1=texture2D(uN,p*.09+vec2(uTime*.011,uTime*.006)).xy*2.-1.;
   vec2 n2=texture2D(uN,p*.21+vec2(-uTime*.015,uTime*.010)).xy*2.-1.;
   vec2 n3=texture2D(uN,p*.47+vec2(uTime*.021,-uTime*.014)).xy*2.-1.;
   vec2 nn=n1*.8+n2*.55+n3*.3;
   vec3 V=normalize(cameraPosition-vW);
   float dist=length(cameraPosition-vW);float ns=.55*(1.-smoothstep(14.,55.,dist)*.8);vec3 N=normalize(vec3(nn.x*ns,1.,nn.y*ns));
   float depth=-terr(p+nn*.04);
   float a=smoothstep(.0,.15,depth);
   float fres=pow(1.-max(dot(N,V),0.),4.)*.88+.05;
   vec3 R=reflect(-V,N);
   vec3 refl=mix(uSkyH,uSkyZ,pow(clamp(R.y,0.,1.),.55));
   float dm=smoothstep(.0,.5,depth);
   vec3 water=mix(uShallow,uDeep,dm)*(.85+.3*vnz(p*.25+uTime*.02));
   vec3 col=mix(water,refl,fres);
   vec3 Hh=normalize(uSun+V);
   float sp=pow(max(dot(N,Hh),0.),260.)*3.2+pow(max(dot(N,Hh),0.),36.)*.07;
   col+=uSunCol*sp*uDay*step(0.,uSun.y);
   // buih tepi pantai
   float nz=vnz(p*2.6+vec2(uTime*.35,-uTime*.25));
   float band=smoothstep(.065,.0,depth+(nz-.5)*.05);
   float lines=smoothstep(.6,.92,sin(depth*52.-uTime*1.7+nz*5.))*smoothstep(.2,.03,depth)*.32;
   float foam=max(band*.9,lines)*smoothstep(-.03,.0,depth);
   col=mix(col,vec3(.9,.96,1.)*(.18+.82*uDay),foam*.8);
   float alpha=clamp(a*(.58+.32*fres+.28*dm),0.,1.);alpha=max(alpha,foam*.6);
   gl_FragColor=vec4(col,alpha);
   #include <tonemapping_fragment>
   #include <encodings_fragment>
   #include <fog_fragment>
  }`});
const water=new THREE.Mesh(new THREE.PlaneGeometry(230,230,1,1),waterMat);water.rotation.x=-Math.PI/2;water.renderOrder=1;water.frustumCulled=false;scene.add(water);

/* ---------- langit: gradasi, matahari, bulan, bintang, awan bergerak ---------- */
const SKU={uSun:{value:new V3(0,1,0)},uMoon:{value:new V3(0,-1,0)},uTime:{value:0},uDay:{value:1},uDusk:{value:0},uZenith:{value:new C3()},uHorizon:{value:new C3()},uSunCol:{value:new C3(1,1,1)},uCloud:{value:.5},uCloudCol:{value:new C3(1,1,1)}};
const skyMat=new THREE.ShaderMaterial({uniforms:SKU,side:THREE.BackSide,depthWrite:false,depthTest:false,fog:false,
 vertexShader:`varying vec3 vDir;void main(){vDir=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
 fragmentShader:`uniform vec3 uSun,uMoon,uZenith,uHorizon,uSunCol,uCloudCol;uniform float uTime,uDay,uDusk,uCloud;varying vec3 vDir;
  float h21(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
  float h31(vec3 p){p=fract(p*vec3(.1031,.1030,.0973));p+=dot(p,p.yxz+33.33);return fract((p.x+p.y)*p.z);}
  float vnz(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y);}
  float fbm(vec2 p){float v=0.,a=.5;for(int i=0;i<5;i++){v+=a*vnz(p);p=p*2.03+vec2(17.1,9.2);a*=.5;}return v;}
  void main(){
   vec3 d=normalize(vDir);float y=d.y;
   vec3 col=mix(uHorizon,uZenith,pow(clamp(y,0.,1.),.32));
   col=mix(col,uHorizon,exp(-max(y,0.)*6.)*.5);
   float sd=max(dot(d,uSun),0.);float sunUp=smoothstep(-.08,.04,uSun.y);
   col+=uSunCol*(pow(sd,5.)*.14+pow(sd,40.)*.3)*sunUp;
   col=mix(col,uSunCol*6.,smoothstep(.99935,.99975,sd)*sunUp);
   float md=dot(d,uMoon);float night=(1.-uDay)*(1.-uDusk*.6);
   col+=vec3(.82,.88,1.)*smoothstep(.99915,.99955,md)*night*1.6*step(0.,uMoon.y+.05);
   col+=vec3(.5,.6,1.)*pow(max(md,0.),60.)*night*.12;
   if(y>0.){vec3 q=floor(d*130.);float s=h31(q);float st=step(.9972,s)*(.55+.45*sin(uTime*2.+s*60.));col+=vec3(.85,.9,1.)*st*night*night*smoothstep(.02,.25,y)*1.3;}
   if(y>-.02){
    vec2 uv=d.xz/(max(y,0.)+.16)*.62+vec2(uTime*.0065,uTime*.0025);
    float n=fbm(uv*1.5);float cov=1.-uCloud;float c=smoothstep(cov,cov+.26,n);
    float ns=fbm(uv*1.5+uSun.xz*.09);float lit=clamp(.62+(n-ns)*5.,.0,1.25);
    vec3 cc=uCloudCol*mix(.5,1.12,lit)+uSunCol*uDusk*.45*lit*sunUp;
    col=mix(col,cc,c*smoothstep(.0,.2,y)*.93);
   }
   gl_FragColor=vec4(col,1.);
   #include <tonemapping_fragment>
   #include <encodings_fragment>
  }`});
const skyMesh=new THREE.Mesh(new THREE.SphereGeometry(150,32,16),skyMat);skyMesh.frustumCulled=false;skyMesh.renderOrder=-100;scene.add(skyMesh);

/* ---------- pembangun geometri prosedural ---------- */
const _m=new THREE.Matrix4(),_q=new THREE.Quaternion(),_e=new THREE.Euler(),_p=new V3(),_s=new V3();
const bx=(w,h,d)=>{const g_=new THREE.BoxGeometry(w,h,d),u=g_.attributes.uv,K=1.1,f=[[d,h],[d,h],[w,d],[w,d],[w,h],[w,h]];for(let fi=0;fi<6;fi++)for(let v=0;v<4;v++){const k=fi*4+v;u.setXY(k,u.getX(k)*f[fi][0]*K,u.getY(k)*f[fi][1]*K)}return g_},cyl=(a,b,h,s=8)=>new THREE.CylinderGeometry(a,b,h,s),
 ico=(r,d=0)=>new THREE.IcosahedronGeometry(r,d),cone=(r,h,s=7)=>new THREE.ConeGeometry(r,h,s),dod=(r,d=0)=>new THREE.DodecahedronGeometry(r,d);
function P(geo,col,pos,rot,scl){
 const g_=geo.index?geo.toNonIndexed():geo.clone();
 _p.set(...(pos||[0,0,0]));_e.set(...(rot||[0,0,0]));_q.setFromEuler(_e);_s.set(...(scl||[1,1,1]));
 _m.compose(_p,_q,_s);g_.applyMatrix4(_m);g_.deleteAttribute('normal');g_.computeVertexNormals();
 const c=LIN(col),n=g_.attributes.position.count,a=new Float32Array(n*3);
 for(let i=0;i<n;i++){a[i*3]=c.r;a[i*3+1]=c.g;a[i*3+2]=c.b}
 g_.setAttribute('color',new THREE.BufferAttribute(a,3));return g_}
function MG(list){
 let n=0;list.forEach(g_=>n+=g_.attributes.position.count);
 const pos=new Float32Array(n*3),nor=new Float32Array(n*3),col=new Float32Array(n*3),uv=new Float32Array(n*2);let k=0;
 list.forEach(g_=>{pos.set(g_.attributes.position.array,k*3);nor.set(g_.attributes.normal.array,k*3);col.set(g_.attributes.color.array,k*3);if(g_.attributes.uv)uv.set(g_.attributes.uv.array,k*2);k+=g_.attributes.position.count});
 const r=new THREE.BufferGeometry();r.setAttribute('position',new THREE.BufferAttribute(pos,3));r.setAttribute('normal',new THREE.BufferAttribute(nor,3));
 r.setAttribute('color',new THREE.BufferAttribute(col,3));r.setAttribute('uv',new THREE.BufferAttribute(uv,2));return r}
const shade=(hex,f)=>{const c=new C3(hex);if(f<0)c.multiplyScalar(1+f);else c.lerp(new C3(1,1,1),f);return '#'+c.getHexString()};
/* ---------- perkakas geometri halus (normal & UV dipertahankan) ---------- */
const newBuf=()=>({p:[],n:[],c:[],u:[],i:[],k:0});
const bv=(B,x,y,z,nx,ny,nz,u,v,c)=>{B.p.push(x,y,z);B.n.push(nx,ny,nz);B.u.push(u,v);B.c.push(c[0],c[1],c[2]);return B.k++};
const bufGeo=B=>{const g_=new THREE.BufferGeometry();g_.setAttribute('position',new THREE.Float32BufferAttribute(B.p,3));g_.setAttribute('normal',new THREE.Float32BufferAttribute(B.n,3));
 g_.setAttribute('color',new THREE.Float32BufferAttribute(B.c,3));g_.setAttribute('uv',new THREE.Float32BufferAttribute(B.u,2));g_.setIndex(B.i);return g_};
const nrm3=(a)=>{const l=Math.hypot(a[0],a[1],a[2])||1;return[a[0]/l,a[1]/l,a[2]/l]};
const crs=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
const lc=(h,m)=>{const c=LIN(h);m=m===undefined?1:m;return[c.r*m,c.g*m,c.b*m]};
/* tabung melengkung (batang, cabang, akar) */
function addTube(B,pts,rads,sides,col,uvs,jit){
 const rr=pts.length,base=B.k;let len=0;
 for(let r=0;r<rr;r++){
  const p=pts[r],pn=pts[Math.min(rr-1,r+1)],pp=pts[Math.max(0,r-1)];
  const t=nrm3([pn[0]-pp[0],pn[1]-pp[1],pn[2]-pp[2]]);if(r>0)len+=Math.hypot(p[0]-pts[r-1][0],p[1]-pts[r-1][1],p[2]-pts[r-1][2]);
  let a=Math.abs(t[0])>.9?[0,0,1]:[1,0,0];const n1=nrm3(crs(t,a)),n2=crs(t,n1);
  for(let s=0;s<=sides;s++){const ang=s/sides*6.2832,cs=Math.cos(ang),sn=Math.sin(ang),d=[n1[0]*cs+n2[0]*sn,n1[1]*cs+n2[1]*sn,n1[2]*cs+n2[2]*sn];
   const j=jit?(1+(Math.sin(ang*3+r*1.7)*.07+Math.sin(ang*5-r)*.04)*jit):1,rad=rads[r]*j;
   const sh=.86+.14*Math.sin(ang*2+r);
   bv(B,p[0]+d[0]*rad,p[1]+d[1]*rad,p[2]+d[2]*rad,d[0],d[1],d[2],s/sides*uvs[0],len*uvs[1],[col[0]*sh,col[1]*sh,col[2]*sh])}}
 for(let r=0;r<rr-1;r++)for(let s=0;s<sides;s++){const a=base+r*(sides+1)+s,b=a+1,c=a+sides+1,d=c+1;B.i.push(a,c,b,b,c,d)}}
/* kartu daun / ranting (bidang kecil dengan alpha) */
function addCard(B,c,right,up,w,h,n,col){
 const k=B.k,hw=w/2,hh=h/2;
 const co=[[-1,-1,0,0],[1,-1,1,0],[1,1,1,1],[-1,1,0,1]];
 for(const q of co)bv(B,c[0]+right[0]*hw*q[0]+up[0]*hh*q[1],c[1]+right[1]*hw*q[0]+up[1]*hh*q[1],c[2]+right[2]*hw*q[0]+up[2]*hh*q[1],n[0],n[1],n[2],q[2],q[3],col);
 B.i.push(k,k+1,k+2,k,k+2,k+3)}
function randCard(B,r,c,size,n,col,flat){
 let f=nrm3([r()-.5,(r()-.5)*(flat?.5:1.4)+(flat?.7:.15),r()-.5]);
 let rt=nrm3(crs(f,[0,1,0]));if(Math.abs(f[1])>.97)rt=[1,0,0];let up=crs(rt,f);
 const roll=r()*6.2832,cs=Math.cos(roll),sn=Math.sin(roll);
 const r2=[rt[0]*cs+up[0]*sn,rt[1]*cs+up[1]*sn,rt[2]*cs+up[2]*sn],u2=[up[0]*cs-rt[0]*sn,up[1]*cs-rt[1]*sn,up[2]*cs-rt[2]*sn];
 addCard(B,c,r2,u2,size,size*(.85+r()*.3),n,col)}
function mergeBufs(...bs){const B=newBuf();bs.forEach(b=>{const k=B.k;B.p.push(...b.p);B.n.push(...b.n);B.c.push(...b.c);B.u.push(...b.u);b.i.forEach(i=>B.i.push(i+k));B.k+=b.k});return B}
/* ---------- noise 3D untuk batu ---------- */
const h3=(i,j,k)=>{const v=Math.sin(i*127.1+j*311.7+k*74.7)*43758.5453;return v-Math.floor(v)};
function nz3(x,y,z){const ix=Math.floor(x),iy=Math.floor(y),iz=Math.floor(z),fx=x-ix,fy=y-iy,fz=z-iz,sx=fx*fx*(3-2*fx),sy=fy*fy*(3-2*fy),sz=fz*fz*(3-2*fz);
 const L=(a,b,t)=>a+(b-a)*t;
 return L(L(L(h3(ix,iy,iz),h3(ix+1,iy,iz),sx),L(h3(ix,iy+1,iz),h3(ix+1,iy+1,iz),sx),sy),L(L(h3(ix,iy,iz+1),h3(ix+1,iy,iz+1),sx),L(h3(ix,iy+1,iz+1),h3(ix+1,iy+1,iz+1),sx),sy),sz)}
const fb3=(x,y,z)=>nz3(x,y,z)*.55+nz3(x*2.1,y*2.1,z*2.1)*.3+nz3(x*4.3,y*4.3,z*4.3)*.15;
/* batu: ikosahedron yang dipahat derau, normal dihaluskan (weld), lumut di sisi atas */
function genRock(seed,o){
 const g0=new THREE.IcosahedronGeometry(1,3),pa=g0.attributes.position,n=pa.count,P_=new Float32Array(n*3);
 const sx=o.sx||1.1,sy=o.sy||.78,sz=o.sz||1;
 for(let i=0;i<n;i++){let x=pa.getX(i),y=pa.getY(i),z=pa.getZ(i);const l=Math.hypot(x,y,z);x/=l;y/=l;z/=l;
  const d=1+(fb3(x*1.7+seed,y*1.7,z*1.7)-.5)*o.rough+(Math.abs(fb3(x*3+seed*3,y*3,z*3)-.5))*-.25*o.rough;
  let px=x*d*sx,py=y*d*sy,pz=z*d*sz;if(py<-.05)py=-.05+(py+.05)*.18;
  P_[i*3]=px*o.r;P_[i*3+1]=py*o.r+o.r*.08;P_[i*3+2]=pz*o.r}
 const key=(x,y,z)=>Math.round(x*5000)+','+Math.round(y*5000)+','+Math.round(z*5000),acc=new Map();
 for(let f=0;f<n;f+=3){const a=[P_[f*3],P_[f*3+1],P_[f*3+2]],b=[P_[f*3+3],P_[f*3+4],P_[f*3+5]],c=[P_[f*3+6],P_[f*3+7],P_[f*3+8]];
  const fn=crs([b[0]-a[0],b[1]-a[1],b[2]-a[2]],[c[0]-a[0],c[1]-a[1],c[2]-a[2]]);
  for(let v=0;v<3;v++){const k=key(P_[(f+v)*3],P_[(f+v)*3+1],P_[(f+v)*3+2]);const e=acc.get(k)||[0,0,0];e[0]+=fn[0];e[1]+=fn[1];e[2]+=fn[2];acc.set(k,e)}}
 const B=newBuf(),c1=o.c1,c2=o.c2,mo=o.moss;
 for(let i=0;i<n;i++){const x=P_[i*3],y=P_[i*3+1],z=P_[i*3+2],nn=nrm3(acc.get(key(x,y,z)));
  const st=fb3(x*2.2+seed,y*5.5,z*2.2),m=Math.min(1,Math.max(0,(st-.35)*2.6));
  let col=[c1[0]+(c2[0]-c1[0])*m,c1[1]+(c2[1]-c1[1])*m,c1[2]+(c2[2]-c1[2])*m];
  const ao=.72+.28*Math.min(1,(y/o.r+.1)*1.6);col=[col[0]*ao,col[1]*ao,col[2]*ao];
  if(mo){const mk=Math.min(1,Math.max(0,(nn[1]-.35)*2.2))*Math.min(1,Math.max(0,(fb3(x*3.1,y*3.1,z*3.1+seed)-.3)*3));col=[col[0]+(mo[0]-col[0])*mk,col[1]+(mo[1]-col[1])*mk,col[2]+(mo[2]-col[2])*mk]}
  // UV planar sesuai sumbu dominan normal
  const ax=Math.abs(nn[0]),ay=Math.abs(nn[1]),az=Math.abs(nn[2]);let u,v;
  if(ay>=ax&&ay>=az){u=x*1.1;v=z*1.1}else if(ax>=az){u=z*1.1;v=y*1.1}else{u=x*1.1;v=y*1.1}
  bv(B,x,y,z,nn[0],nn[1],nn[2],u+seed*.13,v,col)}
 for(let i=0;i<n;i++)B.i.push(i);
 return bufGeo(B)}
/* kristal bijih (bersinar) */
function genCrystals(seed,r0,cols){const B=newBuf(),rr=rng(seed);
 for(let k=0;k<5;k++){const a=rr()*6.28,d=r0*(.25+rr()*.5),h=.22+rr()*.3,w=.045+rr()*.04,tilt=.35+rr()*.4;
  const bx_=Math.cos(a)*d,bz_=Math.sin(a)*d,by_=.2+rr()*.12,dir=[Math.cos(a)*tilt,1,Math.sin(a)*tilt],dl=Math.hypot(...dir);dir[0]/=dl;dir[1]/=dl;dir[2]/=dl;
  const col=cols[k%cols.length],sides=6;const tip=[bx_+dir[0]*h,by_+dir[1]*h,bz_+dir[2]*h];const k0=B.k;
  const rt=nrm3(crs(dir,[0,0,1])),up2=crs(dir,rt);
  for(let s=0;s<sides;s++){const an=s/sides*6.28,cs=Math.cos(an),sn=Math.sin(an);const nn=[rt[0]*cs+up2[0]*sn,rt[1]*cs+up2[1]*sn,rt[2]*cs+up2[2]*sn];
   bv(B,bx_+nn[0]*w,by_+nn[1]*w,bz_+nn[2]*w,nn[0],nn[1],nn[2],0,0,[col[0]*.7,col[1]*.7,col[2]*.7]);
   bv(B,tip[0],tip[1],tip[2],dir[0],dir[1],dir[2],0,1,col)}
  for(let s=0;s<sides;s++){const a=k0+s*2,b=k0+((s+1)%sides)*2;B.i.push(a,a+1,b,b,a+1,b+1)}}
 return bufGeo(B)}
function PS(geo,col,pos,rot,scl){const g_=geo.index?geo.toNonIndexed():geo.clone();_p.set(...(pos||[0,0,0]));_e.set(...(rot||[0,0,0]));_q.setFromEuler(_e);_s.set(...(scl||[1,1,1]));_m.compose(_p,_q,_s);g_.applyMatrix4(_m);
 const c=Array.isArray(col)?col:lc(col),n=g_.attributes.position.count,a=new Float32Array(n*3);for(let i=0;i<n;i++){a[i*3]=c[0];a[i*3+1]=c[1];a[i*3+2]=c[2]}g_.setAttribute('color',new THREE.BufferAttribute(a,3));return g_}

/* ---------- model instans ---------- */
const CAP=3500,matLit=new THREE.MeshLambertMaterial({vertexColors:true}),matGlow=new THREE.MeshBasicMaterial({vertexColors:true,fog:true});
const MD={},dummy=new THREE.Object3D(),_c=new C3();
const ALIAS={};
function mkInst(id,geo,mat,o){
 const glow=o&&o.glow,m=new THREE.InstancedMesh(geo,mat,CAP);m.frustumCulled=false;m.castShadow=!glow;m.receiveShadow=!glow;m.count=0;
 if(o&&o.depthTex)m.customDepthMaterial=depthFor(o.depthTex);
 m.instanceColor=new THREE.InstancedBufferAttribute(new Float32Array(CAP*3),3);scene.add(m);MD[id]={m,n:0};return MD[id]}
function mdlM(name,parts){ALIAS[name]=[];parts.forEach((pp,k)=>{if(!pp[0])return;const id=name+'#'+k;mkInst(id,pp[0],pp[1]||matLit,pp[2]);ALIAS[name].push(id)})}
function mdl(name,geo,glow){mdlM(name,[[geo,glow?matGlow:matLit,glow?{glow:1}:null]])}
function put(name,x,y,z,ry,s,tint,rz,sy){
 const ids=ALIAS[name];if(!ids)return;
 for(let q=0;q<ids.length;q++){const d=MD[ids[q]];if(d.n>=CAP)continue;
  dummy.position.set(x,y,z);dummy.rotation.set(0,ry||0,rz||0);dummy.scale.set(s||1,(sy||s)||1,s||1);dummy.updateMatrix();
  d.m.setMatrixAt(d.n,dummy.matrix);
  if(tint===undefined)_c.setRGB(1,1,1);else if(typeof tint==='number')_c.setRGB(tint,tint,tint);else _c.copy(tint);
  d.m.setColorAt(d.n,_c);d.n++}}
const WHt=1.35;
const wallM=(c1,c2,c3,cap)=>MG([P(bx(1,WHt+.3,1),c1,[0,(WHt-.3)/2,0]),P(bx(1.03,.1,1.03),c2,[0,.05,0]),P(bx(1.03,.07,1.03),c3,[0,WHt-.04,0]),
 P(bx(1.01,.03,1.01),c2,[0,.5,0]),P(bx(1.01,.03,1.01),c2,[0,.95,0]),P(bx(1.0,.03,1.0),cap,[0,WHt+.012,0])]);
/* ---------- bahan (material) bertekstur ---------- */
const matBark=new THREE.MeshStandardMaterial({map:TX.bark,vertexColors:true,roughness:.95,metalness:0});matBark.onBeforeCompile=sh=>windPatch(sh,{amp:0,base:99});
const matWood=new THREE.MeshStandardMaterial({map:TX.plank,vertexColors:true,roughness:.8,metalness:0});
const matBrick=new THREE.MeshStandardMaterial({map:TX.brick,vertexColors:true,roughness:.9,metalness:0});
const matRockM=new THREE.MeshStandardMaterial({map:TX.rock,vertexColors:true,roughness:.93,metalness:0});
const matGold=new THREE.MeshStandardMaterial({vertexColors:true,roughness:.35,metalness:.65});
function foliageMat(tex,amp){const m=new THREE.MeshStandardMaterial({map:tex,vertexColors:true,alphaTest:.45,side:THREE.DoubleSide,roughness:.82,metalness:0});m.onBeforeCompile=sh=>windPatch(sh,{amp:amp,base:.3});return m}
const matLeaf=foliageMat(TX.leaf,1),matLeafD=foliageMat(TX.leafDark,.8),matPine=foliageMat(TX.pine,.7),matFrond=foliageMat(TX.frond,1.6);
const DEPTH=new Map();
function depthFor(tex){let d=DEPTH.get(tex);if(!d){d=new THREE.MeshDepthMaterial({depthPacking:THREE.RGBADepthPacking,map:tex,alphaTest:.45,side:THREE.DoubleSide});DEPTH.set(tex,d)}return d}

/* ---------- pohon ---------- */
function genBroad(seed,o){
 const r=rng(seed),T_=newBuf(),L_=newBuf(),H=o.h,la=r()*6.28,lean=o.lean||0,tc=lc(o.bark||'#7b5a3c'),pts=[],rads=[],NS=6;
 for(let i=0;i<=NS;i++){const t=i/NS;pts.push([Math.cos(la)*lean*t*t*H+Math.sin(t*4+seed)*.025,t*H,Math.sin(la)*lean*t*t*H]);rads.push(o.tr*(1-t*.6)*(i==0?1.5:i==1?1.12:1))}
 addTube(T_,pts,rads,9,tc,[2,1.4],1);
 for(let b=0;b<(o.roots||3);b++){const a=b/(o.roots||3)*6.28+r(),d=o.tr*(2.2+r());addTube(T_,[[Math.cos(a)*d,-.02,Math.sin(a)*d],[Math.cos(a)*d*.55,.07,Math.sin(a)*d*.55],[0,.25,0]],[o.tr*.2,o.tr*.45,o.tr*.9],5,tc,[1,1],0)}
 const top=pts[NS],cy=o.cy,cr=o.cr,cx0=top[0],cz0=top[2];
 for(let b=0;b<o.br;b++){const a=r()*6.28,t0=.45+r()*.35,s=pts[Math.round(t0*NS)],dr=cr*(.45+r()*.3);
  const e=[cx0+Math.cos(a)*dr,cy+(r()-.3)*cr*.4,cz0+Math.sin(a)*dr],m=[(s[0]+e[0])/2+Math.cos(a)*.1,(s[1]+e[1])/2-.05,(s[2]+e[2])/2+Math.sin(a)*.1];
  addTube(T_,[s,m,e],[o.tr*.4,o.tr*.3,o.tr*.12],5,tc,[1,1.5],0)}
 for(let k=0;k<o.n;k++){const th=r()*6.28,ph=Math.acos(2*r()-1),rd=.35+.65*Math.cbrt(r()),dx=Math.sin(ph)*Math.cos(th),dy=Math.cos(ph)*(o.sy||.8),dz=Math.sin(ph)*Math.sin(th);
  const p=[cx0+dx*cr*rd,cy+dy*cr*rd,cz0+dz*cr*rd],nn=nrm3([dx,dy+.3,dz]),sh=(.55+.55*rd)*(1+.18*dy)*(.9+r()*.2),tn=o.tint;
  randCard(L_,r,p,o.size*(.8+r()*.5),nn,[tn[0]*sh,tn[1]*sh,tn[2]*sh])}
 if(o.hang)for(let k=0;k<o.hang;k++){const a=r()*6.28,d=cr*(.6+r()*.5),p=[cx0+Math.cos(a)*d,cy-cr*.25-r()*.5,cz0+Math.sin(a)*d],sh=.5+r()*.3,tn=o.tint;
  addCard(L_,p,[-Math.sin(a),0,Math.cos(a)],[0,1,0],.55,1.05,[Math.cos(a)*.6,.3,Math.sin(a)*.6],[tn[0]*sh,tn[1]*sh,tn[2]*sh])}
 return{trunk:bufGeo(T_),leaf:bufGeo(L_)}}
function genPine(seed,o){
 const r=rng(seed),T_=newBuf(),L_=newBuf(),H=o.h,tc=lc(o.bark||'#5a4030');
 addTube(T_,[[0,-.02,0],[.01,H*.3,0],[0,H*.7,.01],[0,H,0]],[o.tr*1.4,o.tr,o.tr*.55,.015],8,tc,[2,1.4],1);
 const tiers=o.tiers;
 for(let t=0;t<tiers;t++){const f=t/tiers,y=o.y0+f*(H-o.y0-.15),rad=o.R*Math.pow(1-f,.85)+.18,cnt=Math.round(5+(tiers-t)*.9),dr=.32+.12*f;
  for(let j=0;j<cnt;j++){const a=j/cnt*6.28+t*.7+r()*.5,len=rad*(.95+.25*r()),cs=Math.cos(a),sn=Math.sin(a),cd=Math.cos(dr),sd=Math.sin(dr);
   const dir=[cs*cd,-sd,sn*cd],c=[dir[0]*len/2,y+dir[1]*len/2,dir[2]*len/2],up=nrm3(crs(dir,[0,1,0]));
   const sh=(.62+.5*f)*(.88+r()*.24),tn=o.tint;
   addCard(L_,c,dir,up,len,len*.62,nrm3([cs*.45,.9,sn*.45]),[tn[0]*sh,tn[1]*sh,tn[2]*sh]);
   // cabang kedua yang menyilang sedikit ke atas
   if(r()<.55){const d2=[cs*cd,.1,sn*cd],c2=[d2[0]*len/2,y+.1+d2[1]*len/2,d2[2]*len/2];addCard(L_,c2,d2,up,len*.9,len*.5,nrm3([cs*.4,.9,sn*.4]),[tn[0]*sh*.9,tn[1]*sh*.9,tn[2]*sh*.9])}}}
 for(let k=0;k<3;k++){const a=k/3*3.14159,tn=o.tint;addCard(L_,[0,H-.1,0],[Math.cos(a),0,Math.sin(a)],[0,1,0],.45,.7,[0,1,0],[tn[0],tn[1],tn[2]])}
 return{trunk:bufGeo(T_),leaf:bufGeo(L_)}}
function genPalm(seed){
 const r=rng(seed),T_=newBuf(),L_=newBuf(),la=r()*6.28,lean=.5,H=2.0,tc=lc('#a28462'),pts=[],rads=[];
 for(let i=0;i<=8;i++){const t=i/8;pts.push([Math.cos(la)*lean*t*t*H,t*H,Math.sin(la)*lean*t*t*H]);rads.push(.1*(1-t*.38)*(1+.1*Math.sin(i*2.7))*(i==0?1.4:1))}
 addTube(T_,pts,rads,8,tc,[2,2.2],1);const top=pts[8];
 for(let f=0;f<10;f++){const a=f/10*6.28+r()*.3,len=1.25+r()*.4,lift=.55+r()*.5,dr=.9+r()*.5,segs=6,wd=.55;
  const k0=L_.k,wv=[-Math.sin(a),0,Math.cos(a)];
  for(let i=0;i<=segs;i++){const t=i/segs,px=top[0]+Math.cos(a)*len*t,py=top[1]+Math.sin(t*2.4)*lift*.55-t*t*dr*.6+.05,pz=top[2]+Math.sin(a)*len*t,w=wd*Math.sin(Math.min(1,t*1.1+.18)*3.0+.1)*.5+.04,sh=.8+.3*t*(1-t)+r()*.05;
   const nn=nrm3([Math.cos(a)*.25,.9,Math.sin(a)*.25]);
   bv(L_,px+wv[0]*w,py,pz+wv[2]*w,nn[0],nn[1],nn[2],t,0,[sh,sh,sh]);bv(L_,px-wv[0]*w,py,pz-wv[2]*w,nn[0],nn[1],nn[2],t,1,[sh,sh,sh])}
  for(let i=0;i<segs;i++){const a0=k0+i*2;L_.i.push(a0,a0+1,a0+2,a0+1,a0+3,a0+2)}}
 return{trunk:bufGeo(T_),leaf:bufGeo(L_)}}
function genBush(seed,berry){
 const r=rng(seed),L_=newBuf(),T_=newBuf();
 for(let k=0;k<30;k++){const th=r()*6.28,ph=Math.acos(r()*.95),rd=.4+.6*Math.cbrt(r()),dx=Math.sin(ph)*Math.cos(th),dy=Math.cos(ph),dz=Math.sin(ph)*Math.sin(th);
  const p=[dx*.5*rd,.3+dy*.34*rd,dz*.5*rd],sh=(.55+.5*rd)*(.9+r()*.2);randCard(L_,r,p,.42*(.8+r()*.5),nrm3([dx,dy+.3,dz]),[sh,sh,sh])}
 const berries=[];if(berry){for(let k=0;k<7;k++){const a=r()*6.28,d=.28+r()*.2;berries.push(PS(new THREE.SphereGeometry(.04,7,5),'#d2303a',[Math.cos(a)*d,.3+r()*.28,Math.sin(a)*d]))}}
 return{leaf:bufGeo(L_),berry:berries.length?MG(berries):null}}
const TREEV=['tree','tree2','tree3','tree4'],PINEV=['pine','pine2'];
{const tv=[['#ffffff',1],['#e8ffb0',2],['#c8f0c8',3],['#fff0a8',4]];
 tv.forEach(([tn,sd],k)=>{const g_=genBroad(sd*7+1,{h:1.45+k*.1,tr:.11,cy:2.0+k*.05,cr:.82+(k%2)*.1,n:64,size:.72,br:4,lean:.04+k*.02,tint:lc(tn,.8),bark:'#7b5a3c',sy:.82});
  mdlM(TREEV[k],[[g_.trunk,matBark],[g_.leaf,matLeaf,{depthTex:TX.leaf}]])});
 [['#e0ffe8',5],['#b8d8c8',6]].forEach(([tn,sd],k)=>{const g_=genPine(sd,{h:2.7+k*.25,tr:.09,y0:.45,R:.78,tiers:7,tint:lc(tn,.85),bark:'#4a3426'});
  mdlM(PINEV[k],[[g_.trunk,matBark],[g_.leaf,matPine,{depthTex:TX.pine}]])});
 {const g_=genBroad(77,{h:1.3,tr:.12,cy:1.6,cr:.95,sy:.55,n:52,size:.75,br:4,lean:.3,tint:lc('#9aa860',.85),bark:'#4a3a2a',hang:12,roots:5});
  mdlM('swamp',[[g_.trunk,matBark],[g_.leaf,matLeafD,{depthTex:TX.leafDark}]])}
 {const g_=genPine(88,{h:3.1,tr:.08,y0:.45,R:.5,tiers:8,tint:lc('#6c8a86',.9),bark:'#2a1a2a'});
  mdlM('dark',[[g_.trunk,matBark],[g_.leaf,matPine,{depthTex:TX.pine}]])}
 {const g_=genPalm(5);mdlM('palm',[[g_.trunk,matBark],[g_.leaf,matFrond,{depthTex:TX.frond}]])}
 {const b_=genBush(3,1);mdlM('bush',[[b_.leaf,matLeaf,{depthTex:TX.leaf}],[b_.berry,matLit]])}}
/* ---------- batu & bijih ---------- */
{const RK={rock:['#8c8c94','#b4b4bc','#5f8a3a'],rockI:['#8fb0c8','#e6f3fb',null],rockS:['#c98f4e','#ebc08a',null],rockM:['#66785a','#8fa27c','#4f8230'],rockD:['#4a3e5e','#6e5e90',null],ore:['#7a7a86','#a0a0ac','#55803a']};
 for(const nm in RK){for(let v=0;v<2;v++){const c=RK[nm],geo=genRock(v*5+nm.length,{r:.58,rough:.62,c1:lc(c[0]),c2:lc(c[1]),moss:c[2]&&v?lc(c[2]):(nm=='rockM'?lc(c[2]):null),sx:1.15-v*.15,sy:.74+v*.12,sz:1-v*.1});
  const parts=[[geo,matRockM]];if(nm=='ore')parts.push([genCrystals(9+v,.5,[lc('#f0a050',1.6),lc('#e0742a',1.4),lc('#ffd070',1.8)]),matGlow,{glow:1}]);
  mdlM(nm+(v?'b':''),parts)}}}
/* ---------- tanaman kecil ---------- */
mdlM('flower',[[MG([PS(new THREE.CylinderGeometry(.018,.022,.62,6),'#3f7a2c',[0,.31,0]),PS(new THREE.CylinderGeometry(.06,.06,.035,10),'#6b4423',[0,.64,.02],[1.15,0,0]),
 ...[0,1,2,3,4,5,6,7,8,9].map(i=>{const a=i/10*6.283;return PS(new THREE.SphereGeometry(.07,7,5),i%2?'#ffd24a':'#ffc21c',[Math.cos(a)*.1,.64+Math.sin(a)*.1,.03],[0,0,a],[1.7,.3,.55])}),
 PS(new THREE.SphereGeometry(.07,6,4),'#4a8a2a',[.1,.22,0],[0,0,.5],[2,.25,.9]),PS(new THREE.SphereGeometry(.07,6,4),'#4a8a2a',[-.09,.34,0],[0,0,-.5],[2,.25,.9])]),matLit]]);
mdlM('cactus',[[MG([PS(new THREE.CylinderGeometry(.15,.17,1.1,14),'#3a8a46',[0,.55,0]),PS(new THREE.SphereGeometry(.15,12,6,0,6.283,0,1.571),'#3a8a46',[0,1.1,0]),
 PS(new THREE.CylinderGeometry(.09,.09,.4,10),'#3a8a46',[-.28,.55,0],[0,0,1.57]),PS(new THREE.CylinderGeometry(.09,.09,.36,10),'#459a50',[-.47,.72,0]),PS(new THREE.SphereGeometry(.09,8,5,0,6.283,0,1.571),'#459a50',[-.47,.9,0]),
 PS(new THREE.CylinderGeometry(.09,.09,.4,10),'#3a8a46',[.28,.7,0],[0,0,1.57]),PS(new THREE.CylinderGeometry(.09,.09,.3,10),'#459a50',[.46,.84,0]),PS(new THREE.SphereGeometry(.09,8,5,0,6.283,0,1.571),'#459a50',[.46,.99,0]),
 PS(new THREE.SphereGeometry(.06,8,6),'#e8508a',[0,1.2,0])]),matLit]]);
mdlM('shroom',[[MG([PS(new THREE.CylinderGeometry(.045,.065,.3,8),'#e6dfc6',[-.2,.15,0]),PS(new THREE.SphereGeometry(.21,12,7,0,6.283,0,1.571),'#8a3ac0',[-.2,.28,0],0,[1,.75,1]),
 PS(new THREE.CylinderGeometry(.035,.055,.22,8),'#e6dfc6',[.2,.11,.1]),PS(new THREE.SphereGeometry(.15,10,6,0,6.283,0,1.571),'#8a3ac0',[.2,.2,.1],0,[1,.75,1]),
 ...[[-.2,.46,.05],[-.12,.4,-.1],[-.28,.38,.08],[.2,.33,.12]].map(q=>PS(new THREE.SphereGeometry(.025,6,4),'#f0e8ff',q))]),matLit],
 [MG([PS(new THREE.SphereGeometry(.03,6,4),'#b8ff6a',[-.2,.47,.11],0,[1,1,1])]),matGlow,{glow:1}]]);

mdl('wall7',wallM('#b07a46','#7a4a26','#5a3418','#c8905a'));mdl('wall14',wallM('#b4b4bc','#80808a','#555560','#cfcfd6'));mdl('wall19',wallM('#9fb0c4','#56667c','#3e4b5e','#b8c8dc'));
mdl('doorFrame',MG([P(bx(.2,WHt+.3,1),'#7a4a26',[-.4,(WHt-.3)/2,0]),P(bx(.2,WHt+.3,1),'#7a4a26',[.4,(WHt-.3)/2,0]),P(bx(1,.3,1),'#7a4a26',[0,WHt-.15,0]),P(bx(1.02,.05,1.02),'#c8905a',[0,WHt+.015,0]),P(bx(.65,.06,.7),'#4a2a10',[0,.03,0])]));
mdl('doorSlab',MG([P(bx(.64,1.05,.07),'#8a5a2c',[.32,.525,0]),P(bx(.64,.06,.075),'#5a3418',[.32,.3,0]),P(bx(.64,.06,.075),'#5a3418',[.32,.8,0]),P(bx(.06,.06,.1),'#e0b040',[.54,.52,.04])]));
const chestM=(c1,c2,gold)=>MG([P(bx(.74,.4,.5),c1,[0,.2,0]),P(bx(.7,.16,.46),c2,[0,.46,0]),P(bx(.74,.05,.5),c2,[0,.4,0]),
 P(bx(.77,.07,.53),gold?'#a07010':'#5a5a64',[0,.14,0]),P(bx(.07,.4,.54),gold?'#a07010':'#5a5a64',[.2,.3,0]),P(bx(.07,.4,.54),gold?'#a07010':'#5a5a64',[-.2,.3,0]),P(bx(.1,.12,.06),'#f2d060',[0,.36,.28])]);
mdl('chest',chestM('#a9743e','#7a4a26',0));mdl('chestG',chestM('#f2c22c','#c08a1c',1));
mdl('bed',MG([P(bx(.9,.22,.96),'#6b4423',[0,.11,0]),P(bx(.84,.14,.9),'#e8dcc0',[0,.27,0]),P(bx(.84,.07,.55),'#c0392b',[0,.35,.17]),P(bx(.6,.1,.2),'#fff6df',[0,.37,-.33]),P(bx(.08,.5,.08),'#4a2a10',[-.42,.25,-.46]),P(bx(.08,.5,.08),'#4a2a10',[.42,.25,-.46])]));
mdl('bench',MG([P(bx(1.02,.1,.66),'#a9743e',[0,.66,0]),...[[-.44,-.26],[.44,-.26],[-.44,.26],[.44,.26]].map(([a,b])=>P(bx(.1,.62,.1),'#6b4423',[a,.31,b])),P(bx(.3,.12,.2),'#8a8a94',[-.25,.77,0]),P(bx(.08,.34,.08),'#6b4423',[.2,.78,.05],[0,0,1.2]),P(bx(.22,.1,.1),'#b0b0b8',[.3,.9,.05])]));
mdl('fencePost',MG([P(bx(.13,.78,.13),'#8a5a2c',[0,.39,0]),P(bx(.17,.06,.17),'#a9743e',[0,.8,0])]));
mdl('fenceX',MG([P(bx(1,.08,.07),'#9a6a38',[0,.3,0]),P(bx(1,.08,.07),'#9a6a38',[0,.56,0])]));
mdl('fenceZ',MG([P(bx(.07,.08,1),'#9a6a38',[0,.3,0]),P(bx(.07,.08,1),'#9a6a38',[0,.56,0])]));
mdl('tower',MG([P(bx(.95,1.9,.95),'#8a8a94',[0,.8,0]),P(bx(1.08,.14,1.08),'#6a6a74',[0,1.82,0]),...[[-.46,-.46],[.46,-.46],[-.46,.46],[.46,.46]].map(([a,b])=>P(bx(.2,.24,.2),'#9a9aa4',[a,2.0,b])),P(bx(.8,.08,.8),'#5a3a1c',[0,1.9,0]),P(cone(.78,.8,4),'#a23a2a',[0,2.5,0],[0,.785,0]),P(bx(.18,.34,.05),'#2a2a30',[0,1.1,.48])]));
mdl('torchPost',MG([P(bx(.09,1,.09),'#5a3a1c',[0,.5,0]),P(bx(.2,.1,.2),'#3a2a18',[0,1.02,0])]));
mdl('pile',MG([P(ico(.3,1),'#8a5a2c',[0,.22,0],0,[1.1,.85,1.1]),P(bx(.1,.1,.1),'#ffd24a',[0,.52,0],[.4,.4,0])]));
mdl('flame',MG([P(cone(.17,.5,6),'#e8501c',[0,.25,0]),P(cone(.1,.38,6),'#ffb020',[0,.2,0]),P(cone(.05,.2,6),'#fff3a0',[0,.12,0])]),1);
mdl('logs',MG([P(cyl(.07,.07,.7,6),'#5a3a1c',[0,.1,0],[0,.5,1.5708]),P(cyl(.07,.07,.7,6),'#6a4a2c',[0,.1,0],[0,-.5,1.5708]),P(cyl(.07,.07,.7,6),'#4a2a10',[0,.16,0],[0,1.5,1.5708]),
 ...[0,1,2,3,4,5,6].map(i=>P(dod(.1,0),'#777780',[Math.cos(i*.9)*.38,.07,Math.sin(i*.9)*.38]))]));
mdl('crate',MG([P(bx(.7,.6,.7),'#a9743e',[0,.3,0]),P(bx(.74,.08,.74),'#6b4423',[0,.04,0]),P(bx(.74,.08,.74),'#6b4423',[0,.56,0])]));
mdl('sprout',MG([P(bx(.05,.3,.05),'#4a8a2a',[0,.15,0]),P(bx(.22,.03,.08),'#5aa83a',[.1,.28,0],[0,0,.5]),P(bx(.22,.03,.08),'#5aa83a',[-.1,.26,0],[0,0,-.5])]));
{const MM={wall7:matWood,wall14:matBrick,wall19:matBrick,doorFrame:matWood,doorSlab:matWood,chest:matWood,chestG:matGold,bed:matWood,bench:matWood,fencePost:matWood,fenceX:matWood,fenceZ:matWood,tower:matBrick,torchPost:matWood,crate:matWood,logs:matBark,pile:matWood};
 for(const k in MM)(ALIAS[k]||[]).forEach(id=>{MD[id].m.material=MM[k]})}

/* ---------- billboard sprite (objek tanpa model 3D memakai sprite aslinya, berdiri tegak) ---------- */
const BBCAP=2600,bbPos=new Float32Array(BBCAP*12),bbUv=new Float32Array(BBCAP*8),bbCol=new Float32Array(BBCAP*12);let bbN=0;
const bbGeo=new THREE.BufferGeometry();
bbGeo.setAttribute('position',new THREE.BufferAttribute(bbPos,3).setUsage(THREE.DynamicDrawUsage));
bbGeo.setAttribute('uv',new THREE.BufferAttribute(bbUv,2).setUsage(THREE.DynamicDrawUsage));
bbGeo.setAttribute('color',new THREE.BufferAttribute(bbCol,3).setUsage(THREE.DynamicDrawUsage));
{const ix=new Uint32Array(BBCAP*6);for(let i=0;i<BBCAP;i++){const a=i*4;ix.set([a,a+1,a+2,a,a+2,a+3],i*6)}bbGeo.setIndex(new THREE.BufferAttribute(ix,1))}
const bbMat=new THREE.MeshBasicMaterial({map:AT.tex,alphaTest:.45,side:THREE.DoubleSide,vertexColors:true,fog:true,toneMapped:false});
const bbMesh=new THREE.Mesh(bbGeo,bbMat);bbMesh.frustumCulled=false;bbMesh.castShadow=false;scene.add(bbMesh);
// bayangan sprite: bidang gelap bulat kecil di tanah
const camR=new V3(),camU=new V3();
function bb(cnv,x,y,z,sc,br,hflip){
 const r=rectOf(cnv);if(!r||bbN>=BBCAP)return;
 const w=r.w/T*(sc||1),h=r.h/T*(sc||1),k=bbN*12,u=bbN*8,L=-w/2,Rr=w/2,b=br===undefined?1:br;
 const ax=camR.x,ay=camR.y,az=camR.z,ux=camU.x,uy=camU.y,uz=camU.z;
 bbPos[k]=x+ax*L;bbPos[k+1]=y+ay*L;bbPos[k+2]=z+az*L;
 bbPos[k+3]=x+ax*Rr;bbPos[k+4]=y+ay*Rr;bbPos[k+5]=z+az*Rr;
 bbPos[k+6]=x+ax*Rr+ux*h;bbPos[k+7]=y+ay*Rr+uy*h;bbPos[k+8]=z+az*Rr+uz*h;
 bbPos[k+9]=x+ax*L+ux*h;bbPos[k+10]=y+ay*L+uy*h;bbPos[k+11]=z+az*L+uz*h;
 const ua=hflip?r.u1:r.u0,ub=hflip?r.u0:r.u1;
 bbUv[u]=ua;bbUv[u+1]=r.v0;bbUv[u+2]=ub;bbUv[u+3]=r.v0;bbUv[u+4]=ub;bbUv[u+5]=r.v1;bbUv[u+6]=ua;bbUv[u+7]=r.v1;
 for(let j=0;j<12;j++)bbCol[k+j]=b;bbN++}

/* ---------- manusia 3D (kotak low-poly; warna dari palet karakter di game) ---------- */
/* ---------- manusia 3D: bentuk halus, siku & lutut bisa menekuk ---------- */
const HUMG=new Map(),flashMat=new THREE.MeshBasicMaterial({color:0xffffff,toneMapped:false});
const SPH=(r,w,h,a,b,c,d)=>new THREE.SphereGeometry(r,w||14,h||10,a,b,c,d),CYL=(a,b,h,s)=>new THREE.CylinderGeometry(a,b,h,s||12);
function humParts(pal,player){
 const key=[pal.s,pal.sh,pal.p,pal.h,pal.hat,player?1:0].join('|');let r=HUMG.get(key);if(r)return r;
 const sk=pal.s||'#e0ac82',sh=pal.sh||'#3b7dd8',pa_=pal.p||'#3a3f6b',hr_=pal.h,skd=shade(sk,-.18),shd=shade(sh,-.15);
 const bodyL=[
  PS(CYL(.17,.185,.2,14),pa_,[0,.79,0],0,[1,1,.72]),
  PS(CYL(.2,.17,.52,16),sh,[0,1.06,0],0,[1,1,.68]),
  PS(SPH(.2,14,8,0,6.283,0,1.571),sh,[0,1.3,0],0,[1,.55,.68]),
  PS(SPH(.105,10,8),sh,[-.255,1.25,0]),PS(SPH(.105,10,8),sh,[.255,1.25,0]),
  PS(CYL(.172,.172,.045,16),shade(pa_,-.45),[0,.9,0],0,[1,1,.72]),
  PS(CYL(.052,.06,.1,10),sk,[0,1.4,.005]),
  PS(SPH(.138,18,14),sk,[0,1.545,0],0,[.95,1.14,1.02]),
  PS(SPH(.026,8,6),sk,[0,1.535,.145],0,[1,1,1.1]),                 // hidung
  PS(SPH(.03,8,6),sk,[-.136,1.535,0],0,[.5,1,.8]),PS(SPH(.03,8,6),sk,[.136,1.535,0],0,[.5,1,.8]), // telinga
  PS(SPH(.021,8,6),'#f4f4f0',[-.05,1.565,.118],0,[1,.8,.5]),PS(SPH(.021,8,6),'#f4f4f0',[.05,1.565,.118],0,[1,.8,.5]),
  PS(SPH(.0125,6,5),'#2a1a10',[-.05,1.565,.13]),PS(SPH(.0125,6,5),'#2a1a10',[.05,1.565,.13]),
  PS(new THREE.BoxGeometry(.06,.011,.012),'#3a2616',[-.05,1.6,.128],[0,0,.1]),PS(new THREE.BoxGeometry(.06,.011,.012),'#3a2616',[.05,1.6,.128],[0,0,-.1]),
  PS(new THREE.BoxGeometry(.06,.012,.012),skd,[0,1.49,.128])];
 if(player)bodyL.push(PS(new THREE.TorusGeometry(.105,.03,8,16),'#d42a1e',[0,1.365,0],[1.5708,0,0],[1,1,1.1]),PS(new THREE.BoxGeometry(.05,.09,.04),'#d42a1e',[.04,1.3,.12],[0,0,.2]),PS(new THREE.BoxGeometry(.07,.05,.025),'#f2c94a',[0,.9,.125]));
 if(hr_){bodyL.push(PS(SPH(.152,16,10,0,6.283,0,1.85),hr_,[0,1.56,-.006],0,[1,1.04,1.04]),PS(SPH(.13,12,8),hr_,[0,1.5,-.07],0,[1,1.05,.8]),PS(SPH(.05,8,6),hr_,[-.12,1.56,.03],0,[.7,1.5,1.4]),PS(SPH(.05,8,6),hr_,[.12,1.56,.03],0,[.7,1.5,1.4]))}
 if(pal.hat)bodyL.push(PS(CYL(.36,.36,.02,18),'#e6cf8a',[0,1.64,0]),PS(CYL(.17,.2,.15,16),'#e6cf8a',[0,1.72,0]),PS(CYL(.205,.205,.03,16),'#7a4a26',[0,1.67,0]));
 const arm=MG([PS(CYL(.056,.048,.28,10),sh,[0,-.14,0])]);
 const fore=MG([PS(CYL(.044,.037,.26,10),sk,[0,-.13,0]),PS(SPH(.042,10,8),sk,[0,-.285,.01],0,[1,1.15,.9])]);
 const thigh=MG([PS(CYL(.09,.068,.38,12),pa_,[0,-.19,0])]);
 const shin=MG([PS(CYL(.064,.05,.34,12),pa_,[0,-.17,0]),PS(CYL(.058,.062,.1,12),player?'#251a20':'#3a2a20',[0,-.3,0]),PS(SPH(.06,10,8),player?'#251a20':'#3a2a20',[0,-.35,.045],0,[1,.6,1.9])]);
 r={body:MG(bodyL),arm,fore,thigh,shin};HUMG.set(key,r);return r}

function mkWeapon(kind,col){
 const g_=new THREE.Group();const m=(geo,c,x,y,z,rx)=>{const me=new THREE.Mesh(geo,new THREE.MeshStandardMaterial({color:LIN(c),roughness:.6,metalness:.15}));me.position.set(x,y,z);if(rx)me.rotation.x=rx;me.castShadow=true;g_.add(me);return me};
 if(kind==1){m(cyl(.03,.03,.62,6),'#6b4423',0,0,.18,Math.PI/2);m(bx(.05,.22,.2),col||'#8a8a94',0,.06,.42)}
 else if(kind==2){m(cyl(.03,.03,.62,6),'#6b4423',0,0,.18,Math.PI/2);m(bx(.05,.1,.46),col||'#b0b0b8',0,.04,.44)}
 else{m(bx(.07,.07,.22),'#5a3a1c',0,0,.04);m(bx(.3,.05,.06),'#c8a040',0,0,.18);m(bx(.07,.03,.74),col||'#dfe6ee',0,0,.58)}
 return g_}
const WPN={};
const ENT=new Map();let entFrame=0;
function getHum(key,pal,player){
 let e=ENT.get(key);const parts=humParts(pal,player);
 if(!e||e.parts!==parts){
  if(e)scene.remove(e.root);
  const root=new THREE.Group(),inner=new THREE.Group();root.add(inner);
  const mk_=(geo)=>{const me=new THREE.Mesh(geo,matLit);me.castShadow=true;me.receiveShadow=false;return me};
  const body=mk_(parts.body);inner.add(body);
  const jt=(x,y)=>{const j=new THREE.Group();j.position.set(x,y,0);inner.add(j);return j};
  const aL=jt(-.34,1.25),aR=jt(.34,1.25),lL=jt(-.1,.72),lR=jt(.1,.72);
  const sub=(par,geo,y)=>{par.add(mk_(geo));const j=new THREE.Group();j.position.set(0,y,0);par.add(j);return j};
  const eL=sub(aL,parts.arm,-.28),eR=sub(aR,parts.arm,-.28),kL=sub(lL,parts.thigh,-.38),kR=sub(lR,parts.thigh,-.38);
  eL.add(mk_(parts.fore));eR.add(mk_(parts.fore));kL.add(mk_(parts.shin));kR.add(mk_(parts.shin));
  const hand=new THREE.Group();hand.position.set(0,-.27,.03);eR.add(hand);
  e={root,inner,body,aL,aR,eL,eR,lL,lR,kL,kR,hand,parts,wk:0,yaw:0,lx:null,lz:null,wpn:null,flash:false,meshes:[],used:1};
  root.traverse(o_=>{if(o_.isMesh)e.meshes.push(o_)});scene.add(root);ENT.set(key,e)}
 e.used=entFrame;return e}

function setFlash(e,on){if(e.flash===on)return;e.flash=on;e.meshes.forEach(m=>m.material=on?flashMat:matLit)}
function poseHum(e,x,y,d,ph,mv,atk,sc,wpnKind,wpnCol,flash,dt,dead){
 const wx=x/T,wz=y/T,gy=gY(x,y);
 e.root.position.set(wx,gy,wz);e.root.scale.setScalar(.92*(sc||1));
 // arah hadap: dari gerakan nyata, kalau diam dari p.d / d
 let tgt;
 if(e.lx!==null&&Math.hypot(wx-e.lx,wz-e.lz)>.004)tgt=Math.atan2(wx-e.lx,wz-e.lz);
 else if(!e.fix)tgt=[0,Math.PI,-Math.PI/2,Math.PI/2][d|0]||0;
 e.lx=wx;e.lz=wz;
 if(tgt!==undefined){if(!e.hasYaw){e.yaw=tgt;e.hasYaw=1}else e.yaw=angLerp(e.yaw,tgt,clamp(dt*14,0,1))}
 e.inner.rotation.y=e.yaw;
 const sw=mv?Math.sin(ph)*.95:0,bob=mv?Math.abs(Math.cos(ph))*.045:Math.sin(t*2+wx)*.006;
 e.lL.rotation.x=sw;e.lR.rotation.x=-sw;e.aL.rotation.x=-sw*.8;e.aL.rotation.z=.07;e.aR.rotation.z=-.07;
 e.kL.rotation.x=mv?Math.max(0,-Math.cos(ph))*.95+.1:.05;e.kR.rotation.x=mv?Math.max(0,Math.cos(ph))*.95+.1:.05;e.eL.rotation.x=-(.14+(mv?Math.max(0,sw)*.55:0));e.root.userData.sw=sw;
 const pr=atk>0?Math.min(1,atk/.28):0,pk=Math.sin(pr*Math.PI);
 e.aR.rotation.x=atk>0?-pk*2.3+.2:sw*.8;e.aR.rotation.z=atk>0?-pk*.25:-.07;e.eR.rotation.x=atk>0?-pk*.8-.1:-(.14+(mv?Math.max(0,-sw)*.55:0));
 e.inner.position.y=bob;e.inner.rotation.z=mv?Math.sin(ph)*.03:0;e.body.scale.y=1+(mv?0:Math.sin(t*1.7+wx)*.006);e.inner.rotation.x=atk>0?pk*.18:(mv?.06:0);
 const wk=wpnKind|0;if(e.wk!==wk||e.wc!==wpnCol){if(e.wpn)e.hand.remove(e.wpn);e.wpn=wk?mkWeapon(wk,wpnCol):null;if(e.wpn)e.hand.add(e.wpn);e.wk=wk;e.wc=wpnCol}
 setFlash(e,!!flash);
 if(dead){const k=clamp(dead/.7,0,1);e.root.rotation.x=-k*1.5;e.root.position.y=gy+.12*k}else e.root.rotation.x=0}
/* hewan */
const ANG={};
function animalGeo(dr){const k=dr?'d':'r';if(ANG[k])return ANG[k];
 let l;
 if(dr){const br='#8f6034',lt='#b88a56',dk='#5e3d1e',wh='#efe6d2';
  l=[PS(SPH(.3,16,12),br,[0,.72,0],0,[1.5,.8,.74]),PS(SPH(.27,14,10),lt,[.02,.62,0],0,[1.4,.6,.68]),
   PS(CYL(.1,.15,.5,10),br,[.5,.98,0],[0,0,-.75]),PS(SPH(.13,12,10),br,[.68,1.2,0],0,[1.35,.95,.9]),PS(SPH(.07,8,6),dk,[.82,1.15,0]),
   PS(SPH(.05,8,6),wh,[.8,1.0,0],0,[1,.5,1]),PS(SPH(.045,8,6),'#1a1210',[.7,1.25,.085]),PS(SPH(.045,8,6),'#1a1210',[.7,1.25,-.085]),
   PS(SPH(.07,8,6),br,[.58,1.36,.1],[.4,0,.3],[.5,1.6,.8]),PS(SPH(.07,8,6),br,[.58,1.36,-.1],[-.4,0,.3],[.5,1.6,.8]),
   PS(CYL(.014,.02,.42,6),wh,[.6,1.5,.07],[.25,0,-.3]),PS(CYL(.014,.02,.42,6),wh,[.6,1.5,-.07],[-.25,0,-.3]),
   PS(CYL(.012,.016,.2,6),wh,[.58,1.62,.15],[.7,0,.3]),PS(CYL(.012,.016,.2,6),wh,[.58,1.62,-.15],[-.7,0,.3]),
   PS(SPH(.07,8,6),wh,[-.46,.82,0],0,[1,1.2,.8])];
  for(const [x,z] of[[-.3,.14],[-.3,-.14],[.32,.14],[.32,-.14]])l.push(PS(CYL(.045,.03,.55,8),dk,[x,.3,z]),PS(SPH(.04,8,6),'#1a1210',[x,.03,z],0,[1,.7,1.2]))}
 else{const fr='#b8a090',lt='#d8c8b8';
  l=[PS(SPH(.22,14,10),fr,[0,.24,0],0,[1.3,.95,.85]),PS(SPH(.13,12,10),fr,[.3,.32,0],0,[1.1,1,.9]),PS(SPH(.035,8,6),'#222',[.4,.35,.07]),PS(SPH(.035,8,6),'#222',[.4,.35,-.07]),
   PS(SPH(.025,6,5),'#e8a0a8',[.43,.3,0]),PS(CYL(.025,.04,.3,8),fr,[.24,.55,.045],[0,0,-.15]),PS(CYL(.025,.04,.3,8),fr,[.24,.55,-.045],[0,0,-.15]),
   PS(SPH(.07,8,6),'#fff',[-.3,.26,0]),PS(SPH(.07,8,6),lt,[.12,.1,.1],0,[1.6,.8,.8]),PS(SPH(.07,8,6),lt,[.12,.1,-.1],0,[1.6,.8,.8]),PS(SPH(.09,8,6),fr,[-.15,.1,.12],0,[1.4,1,.7]),PS(SPH(.09,8,6),fr,[-.15,.1,-.12],0,[1.4,1,.7])]}
 return ANG[k]=MG(l)}

const ANM=new Map();
function getAnimal(a){let e=ANM.get(a);if(!e){const m=new THREE.Mesh(animalGeo(a.dr),matLit);m.castShadow=true;const r=new THREE.Group();r.add(m);scene.add(r);e={root:r,m,used:0,lx:null,lz:null,yaw:0};ANM.set(a,e)}e.used=entFrame;return e}

/* ---------- penangkap sprite untuk gambar 2D lama (vilPush/worldPush/mayat/efek) ---------- */
function mkRec(){
 let m=[1,0,0,1,0,0];const st=[];const bb_=[1e9,1e9,-1e9,-1e9];let roof=false;
 const pt=(x,y)=>{const X=m[0]*x+m[2]*y+m[4],Y=m[1]*x+m[3]*y+m[5];if(X<bb_[0])bb_[0]=X;if(X>bb_[2])bb_[2]=X;if(Y<bb_[1])bb_[1]=Y;if(Y>bb_[3])bb_[3]=Y};
 const rp=(x,y,w,h)=>{pt(x,y);pt(x+w,y);pt(x,y+h);pt(x+w,y+h)};
 const grad={addColorStop(){}};
 const base={canvas:{width:W,height:H},
  save(){st.push(m.slice())},restore(){m=st.pop()||[1,0,0,1,0,0]},
  translate(x,y){m[4]+=m[0]*x+m[2]*y;m[5]+=m[1]*x+m[3]*y},
  scale(x,y){m[0]*=x;m[1]*=x;m[2]*=y;m[3]*=y},
  rotate(a){const c=Math.cos(a),s=Math.sin(a),a0=m[0],b0=m[1],c0=m[2],d0=m[3];m[0]=a0*c+c0*s;m[1]=b0*c+d0*s;m[2]=-a0*s+c0*c;m[3]=-b0*s+d0*c},
  setTransform(a,b,c,d,e,f){if(typeof a==='object'&&a){m=[a.a,a.b,a.c,a.d,a.e,a.f]}else m=[a,b,c,d,e,f]},
  resetTransform(){m=[1,0,0,1,0,0]},
  fillRect(x,y,w,h){rp(x,y,w,h)},strokeRect(x,y,w,h){rp(x,y,w,h)},
  drawImage(im,a,b,c,d,e,f,g_,h_){
   if(im&&ROOFSET().has(im))roof=true;
   if(arguments.length>=9)rp(e,f,g_,h_);else if(arguments.length>=5)rp(a,b,c,d);else rp(a,b,im.width,im.height)},
  fillText(s,x,y){const w=String(s).length*6;pt(x-w/2,y-11);pt(x+w/2,y+3)},strokeText(s,x,y){base.fillText(s,x,y)},
  moveTo(x,y){pt(x,y)},lineTo(x,y){pt(x,y)},rect(x,y,w,h){rp(x,y,w,h)},
  quadraticCurveTo(a,b,x,y){pt(a,b);pt(x,y)},bezierCurveTo(a,b,c,d,x,y){pt(a,b);pt(c,d);pt(x,y)},
  arc(x,y,r){rp(x-r,y-r,r*2,r*2)},ellipse(x,y,rx,ry){rp(x-rx,y-ry,rx*2,ry*2)},
  createRadialGradient(){return grad},createLinearGradient(){return grad},createPattern(){return grad},
  measureText(s){return{width:String(s).length*6}}};
 const px=new Proxy(base,{get(t,k){if(k in t)return t[k];return()=>undefined},set(t,k,v){t[k]=v;return true}});
 px.__r=()=>({bb:bb_,roof});return px}
let _roofSet=null,_roofN=-1;
function ROOFSET(){try{const key=BH.length+'|'+BH.map(b=>b.roof).join();if(key!==_roofN){_roofN=key;const WH=SPR[7][0].height;_roofSet={has:im=>BH.some(b=>im.width===b.w*T+20&&im.height===(b.h-1)*T+WH-12+7)}}}catch(e){_roofSet=_roofSet||{has:()=>false}}return _roofSet}
const CPOOL={64:[],128:[],256:[],512:[]},CUSE={64:0,128:0,256:0,512:0};
function capItem(l,ox,oz){
 const old=cx,rec=mkRec();cx=rec;
 try{l.f()}catch(e){cx=old;return}
 cx=old;
 const {bb:B,roof}=rec.__r();if(roof||B[0]>B[2])return;
 const bw=Math.ceil(B[2]-B[0])+4,bh=Math.ceil(B[3]-B[1])+4;
 if(bw>500||bh>500||bw<3||bh<3)return;
 const cls=bw<=64&&bh<=64?64:bw<=128&&bh<=128?128:bw<=256&&bh<=256?256:512;
 let it=CPOOL[cls][CUSE[cls]];
 if(!it){const c=document.createElement('canvas');c.width=c.height=cls;const tex=new THREE.CanvasTexture(c);tex.magFilter=tex.minFilter=THREE.NearestFilter;tex.generateMipmaps=false;
  tex.encoding=THREE.sRGBEncoding;const mat=new THREE.MeshBasicMaterial({map:tex,transparent:true,alphaTest:.04,side:THREE.DoubleSide,fog:true,toneMapped:false});
  const mesh=new THREE.Mesh(new THREE.PlaneGeometry(1,1),mat);mesh.frustumCulled=false;scene.add(mesh);
  it={c,ctx:c.getContext('2d'),tex,mat,mesh};CPOOL[cls].push(it)}
 CUSE[cls]++;
 const cc=it.ctx;cc.setTransform(1,0,0,1,0,0);cc.clearRect(0,0,cls,cls);cc.imageSmoothingEnabled=false;
 cc.translate(-B[0]+2,-B[1]+2);cx=cc;
 try{l.f()}catch(e){}
 cx=old;it.tex.needsUpdate=true;
 it.tex.repeat.set(bw/cls,bh/cls);it.tex.offset.set(0,1-bh/cls);
 const wx=(B[0]+B[2])/2/T,gy=gY((B[0]+B[2])/2,l.y),wz=l.y/T;
 const w=bw/T,h=bh/T;
 it.mesh.visible=true;it.mesh.scale.set(w,h,1);it.mesh.quaternion.copy(cam.quaternion);
 it.mesh.position.set(wx,gy,wz).addScaledVector(camU,h/2);
 it.mat.color.copy(bbMat.color)}
function capBegin(){for(const k in CUSE)CUSE[k]=0}
function capEnd(){for(const k in CPOOL)for(let i=CUSE[k];i<CPOOL[k].length;i++)CPOOL[k][i].mesh.visible=false}

const isINT=()=>{try{return window.INTR&&window.INTR()}catch(e){return null}};
const hOK=b=>{try{return window.__houseDbg.houseOK(b)}catch(e){return false}};
let myFade=0,wasInt=false;const curTrees=new Map();
/* ---------- atap rumah 3D ---------- */
const ROOFS=new Map();
function roofFor(b){
 const key=b.id+'|'+b.roof+'|'+b.w+'|'+b.h;let r=ROOFS.get(key);if(r)return r;
 const x0=b.x-.45,x1=b.x+b.w+.45,z0=b.y-.35,z1=b.y+b.h+.45,yb=WHt+.02,rh=Math.min(1.7,b.h*.36),yr=yb+rh,zm=(z0+z1)/2;
 const col=LIN(b.roof||'#7a4a2a'),pos=[],cl=[];
 const tri=(a,b_,c,k)=>{pos.push(...a,...b_,...c);const cc=col.clone().multiplyScalar(k);for(let i=0;i<3;i++)cl.push(cc.r,cc.g,cc.b)};
 const R0=[x0+rh*.95,yr,zm],R1=[x1-rh*.95,yr,zm];
 const quad=(a,b_,c,d,k)=>{tri(a,b_,c,k);tri(a,c,d,k)};
 quad([x0,yb,z1],[x1,yb,z1],R1,R0,1);quad([x1,yb,z0],[x0,yb,z0],R0,R1,.7);
 tri([x0,yb,z0],[x0,yb,z1],R0,.82);tri([x1,yb,z1],[x1,yb,z0],R1,.6);
 // lis papan di tepi bawah
 const g1=new THREE.BufferGeometry();g1.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));g1.setAttribute('color',new THREE.Float32BufferAttribute(cl,3));g1.computeVertexNormals();
 const trim=[P(bx(x1-x0,.09,.1),shade(b.roof||'#7a4a2a',-.45),[(x0+x1)/2,yb+.02,z1]),P(bx(x1-x0-rh*1.9,.1,.14),shade(b.roof||'#7a4a2a',-.5),[(x0+x1)/2,yr+.03,zm])];
 if(b.chim)trim.push(P(bx(.46,1.0,.46),'#8a8480',[b.x+b.w*.62,yr-.1,zm-.2]),P(bx(.54,.1,.54),'#4a4644',[b.x+b.w*.62,yr+.42,zm-.2]));
 const grp=new THREE.Group();
 const mat=new THREE.MeshLambertMaterial({vertexColors:true,side:THREE.DoubleSide,transparent:true});
 const m1=new THREE.Mesh(g1,mat);m1.castShadow=true;m1.receiveShadow=true;grp.add(m1);
 const mat2=new THREE.MeshLambertMaterial({vertexColors:true,transparent:true});
 const m2=new THREE.Mesh(MG(trim),mat2);m2.castShadow=true;grp.add(m2);
 r={grp,mat,mat2,a:1,on:false,b};ROOFS.set(key,r);return r}
function roofsUpdate(px,pz,dt,seen){
 BH.forEach(b=>{
  let ok=false;try{ok=hOK(b)}catch(e){}
  const key=b.id+'|'+b.roof+'|'+b.w+'|'+b.h;
  if(!ok){const r=ROOFS.get(key);if(r&&r.on){scene.remove(r.grp);r.on=false}return}
  if(Math.abs(px-(b.x+b.w/2))>46||Math.abs(pz-(b.y+b.h/2))>46)return;
  const r=roofFor(b);if(!r.on){scene.add(r.grp);r.on=true}seen.add(r);
  const gy=gY((b.x+b.w/2)*T,(b.y+b.h/2)*T);r.grp.position.y=gy-.05;
  // pudar jika atap menghalangi pandangan ke pemain
  let blk=false;const dxv=Math.sin(camYaw),dzv=Math.cos(camYaw);
  for(let s=0;s<=10;s++){const sx=px+dxv*s*.8,sz=pz+dzv*s*.8;if(sx>b.x-.2&&sx<b.x+b.w+.2&&sz>b.y-.2&&sz<b.y+b.h+.2&&Math.abs(px-(b.x+b.w/2))<b.w/2+4){blk=true;break}}
  r.a=lerp(r.a,blk?.28:1,clamp(dt*8,0,1));r.mat.opacity=r.mat2.opacity=r.a;r.mat.depthWrite=r.mat2.depthWrite=r.a>.9})}

/* ---------- penanda navigasi & pratinjau bangun ---------- */
const navG=new THREE.Group();
navG.add(new THREE.Mesh(cone(.22,.5,4).rotateX(Math.PI),new THREE.MeshBasicMaterial({color:0xffd27a})));
const navRing=new THREE.Mesh(new THREE.RingGeometry(.5,.62,28).rotateX(-Math.PI/2),new THREE.MeshBasicMaterial({color:0xffd27a,transparent:true,opacity:.7,side:THREE.DoubleSide,depthWrite:false}));
navG.add(navRing);navG.visible=false;scene.add(navG);
const tileHi=new THREE.Mesh(new THREE.PlaneGeometry(1,1).rotateX(-Math.PI/2),new THREE.MeshBasicMaterial({color:0x50ff50,transparent:true,opacity:.42,depthWrite:false}));tileHi.visible=false;scene.add(tileHi);
const ghostTex=new Map(),ghost=new THREE.Mesh(new THREE.PlaneGeometry(1,1),new THREE.MeshBasicMaterial({transparent:true,opacity:.62,alphaTest:.1,side:THREE.DoubleSide,depthWrite:false,toneMapped:false}));ghost.visible=false;scene.add(ghost);
function texOf(c){let t_=ghostTex.get(c);if(!t_){t_=new THREE.CanvasTexture(c);t_.magFilter=t_.minFilter=THREE.NearestFilter;t_.generateMipmaps=false;t_.encoding=THREE.sRGBEncoding;ghostTex.set(c,t_)}return t_}

/* ---------- hujan ---------- */
const RN=900,rainPos=new Float32Array(RN*6);
const rainGeo=new THREE.BufferGeometry();rainGeo.setAttribute('position',new THREE.BufferAttribute(rainPos,3).setUsage(THREE.DynamicDrawUsage));
const rainL=new THREE.LineSegments(rainGeo,new THREE.LineBasicMaterial({color:0xb4d2ff,transparent:true,opacity:.5}));rainL.frustumCulled=false;rainL.visible=false;scene.add(rainL);

/* ---------- kamera & input ---------- */
let camYaw=0,camYawT=0,camDist=8.5,camDistT=8.5,camPitch=.42;
/* 3 mode kamera: 0 = di belakang karakter, 1 = atas (samping), 2 = orang pertama */
let camMode=0;const PIT=[.42,.98,0],DST=[8.5,22,0],FOV=[58,40,78],MODN=['Kamera: di belakang karakter','Kamera: atas (samping)','Kamera: orang pertama'];const ZL=typeof ZLOCK!=='undefined'?ZLOCK:55/32;
let tgtSm=null,initCam=0;
const prevTrees=new Map(),fallers=[];
function treeFalls(tx,tz,cur,now){
 prevTrees.forEach((tr,i)=>{if(!cur.has(i)&&o[i]!=1){const dx=tr.x-p.x/T,dz=tr.z-p.y/T,l=Math.hypot(dx,dz)||1;
  fallers.push({...tr,dx:dx/l,dz:dz/l,t0:now})}});
 prevTrees.clear();cur.forEach((v,i)=>prevTrees.set(i,v));
 for(let k=fallers.length-1;k>=0;k--){const f=fallers[k],a=(now-f.t0)/1000;if(a>2.2){fallers.splice(k,1);continue}
  const u=Math.min(1,a/.95),ang=u*u*(Math.PI/2)*.98+(a>.95?Math.sin((a-.95)*18)*.04*Math.max(0,1-(a-.95)*3):0);
  const sc=a>1.7?Math.max(.01,1-(a-1.7)/.5):1;
  put(f.m,f.x,f.y,f.z,Math.atan2(f.dz,-f.dx),f.s*sc,f.tn,ang,f.s*sc)}}
const ray=new THREE.Raycaster(),ndc=new THREE.Vector2(),gPlane=new THREE.Plane(new V3(0,1,0),-.1),hitV=new V3(),_v=new V3();
function pickGround(mx,my){ndc.set(mx/innerWidth*2-1,-(my/innerHeight)*2+1);ray.setFromCamera(ndc,cam);return ray.ray.intersectPlane(gPlane,hitV)}
cv.addEventListener('mousemove',e=>{if(!ON||isINT()||!started)return;const h=pickGround(e.clientX,e.clientY);if(h){MS.wx=h.x*T;MS.wy=h.z*T;MS.tx=Math.floor(h.x);MS.ty=Math.floor(h.z);MS.on=1}});
addEventListener('wheel',e=>{if(!ON||!started||isINT())return;if(e.target.closest&&e.target.closest('#pan,#dlg,#ov,#intro,#hb'))return;if(camMode==2)return;camDistT=clamp(camDistT+Math.sign(e.deltaY)*(camMode?2:1),camMode?12:4,camMode?36:20)},{passive:true});
addEventListener('keydown',e=>{
 const tn=e.target&&e.target.tagName;if(tn=='INPUT'||tn=='TEXTAREA'||tn=='SELECT')return;
 if(e.key=='F3'){e.preventDefault();toggle3D();return}
 if(e.key=='F4'){e.preventDefault();if(ON&&started&&!isINT())cycleCam();return}
 if(!ON||!started||e.repeat)return;if(typeof DLG!=='undefined'&&DLG)return;if(typeof IN!=='undefined'&&IN)return;
 if(e.key=='['){camYawT-=Math.PI/4;if(typeof msg==='function')msg('Kamera diputar ◀',900)}
 else if(e.key==']'){camYawT+=Math.PI/4;if(typeof msg==='function')msg('Kamera diputar ▶',900)}});
let drag=0;
cv.addEventListener('contextmenu',e=>{if(ON)e.preventDefault()});
cv.addEventListener('mousedown',e=>{if(ON&&e.button==2&&started)drag=1});
addEventListener('mouseup',e=>{if(e.button==2)drag=0});
addEventListener('mousemove',e=>{if(!drag||!ON)return;camYawT-=e.movementX*.006;camYaw=camYawT;camPitch=clamp(camPitch+e.movementY*.004,camMode==2?-1.2:camMode==1?.3:.12,camMode==2?1.2:camMode==1?1.35:1.1)});
const upd0=update;
update=function(dt){
 if(!ON||isINT())return upd0(dt);
 const st=Math.round(camYaw/(Math.PI/4));if(!(st%8))return upd0(dt);
 const k=keys,ix=(k.d||k.arrowright?1:0)-(k.a||k.arrowleft?1:0),iy=(k.s||k.arrowdown?1:0)-(k.w||k.arrowup?1:0);
 if(!ix&&!iy)return upd0(dt);
 const ph=st*Math.PI/4,c=Math.cos(ph),s=Math.sin(ph),wx=Math.round(ix*c+iy*s),wy=Math.round(-ix*s+iy*c);
 const sv=[k.w,k.a,k.s,k.d,k.arrowup,k.arrowdown,k.arrowleft,k.arrowright];
 k.w=wy<0?1:0;k.s=wy>0?1:0;k.a=wx<0?1:0;k.d=wx>0?1:0;k.arrowup=k.arrowdown=k.arrowleft=k.arrowright=0;
 try{upd0(dt)}finally{[k.w,k.a,k.s,k.d,k.arrowup,k.arrowdown,k.arrowleft,k.arrowright]=sv}};

/* ---------- siang / malam ---------- */
const SK={dayH:new C3('#cfe6f5'),dayZ:new C3('#3d82c8'),duskH:new C3('#f7a678'),duskZ:new C3('#5d6aa8'),nightH:new C3('#101c3e'),nightZ:new C3('#02040d'),rainH:new C3('#9eabb5'),rainZ:new C3('#6c7985'),
 cDay:new C3('#ffffff'),cDusk:new C3('#ffc4a0'),cNight:new C3('#2c3760'),cRain:new C3('#aab3bb'),shA:new C3('#46b0ae'),shB:new C3('#0c4466')};
const cH=new C3(),cZ=new C3(),cC=new C3(),sunC=new C3(),tmpS=new C3(),dirSun=new V3(),dirMoon=new V3();
function lighting(dt){
 const h=hr();let d=h>=7&&h<17?0:h>=17&&h<20?(h-17)/3:h>=20||h<5?1:1-(h-5)/2;d*=.72;if(rain)d=Math.max(d,.22);
 let cv_=0;try{if(typeof cave!=='undefined'&&cave>.02)cv_=cave}catch(e){}
 const day=clamp(1-d/.72,0,1)*(1-cv_*.85),dusk=Math.max(0,1-Math.abs(h-18.4)/1.7,1-Math.abs(h-5.8)/1.4);
 const dk_=dusk*Math.min(1,day*1.5+.25);
 cH.copy(SK.nightH).lerp(SK.dayH,day);cZ.copy(SK.nightZ).lerp(SK.dayZ,day);cH.lerp(SK.duskH,dk_*.75);cZ.lerp(SK.duskZ,dk_*.5);
 cC.copy(SK.cNight).lerp(SK.cDay,day);cC.lerp(SK.cDusk,dk_*.7);
 if(rain){const rk=.62*Math.max(.3,day);cH.lerp(SK.rainH,rk);cZ.lerp(SK.rainZ,rk);cC.lerp(SK.cRain,.75*Math.max(.35,day))}
 if(cv_>0){cH.multiplyScalar(1-cv_*.85);cZ.multiplyScalar(1-cv_*.85);cC.multiplyScalar(1-cv_*.85)}
 tmpS.copy(cH).convertSRGBToLinear();SKU.uHorizon.value.copy(tmpS);scene.fog.color.copy(tmpS);WATU.uSkyH.value.copy(tmpS);
 tmpS.copy(cZ).convertSRGBToLinear();SKU.uZenith.value.copy(tmpS);WATU.uSkyZ.value.copy(tmpS);
 tmpS.copy(cC).convertSRGBToLinear();SKU.uCloudCol.value.copy(tmpS);
 scene.fog.near=rain?10:20;scene.fog.far=rain?40:62;
 hemi.color.copy(cZ).lerp(new C3(1,1,1),.25).convertSRGBToLinear();hemi.groundColor.set('#46583a').lerp(new C3('#0b0f18'),1-day).convertSRGBToLinear();hemi.intensity=.3+.62*day;
 const a=((h-6+24)%24)/12*Math.PI,up=Math.sin(a);
 dirSun.set(Math.cos(a)*.9,up,.45).normalize();dirMoon.set(-Math.cos(a)*.9,-up,.45).normalize();
 if(up>0){sunC.set('#fff1d6').lerp(new C3('#f29a62'),dusk*.6).convertSRGBToLinear();sun.color.copy(sunC);
  sun.intensity=(.14+2.5*clamp(up*2.2,0,1))*(1-cv_*.8)*(rain?.5:1);sun.userData.dir=[Math.cos(a)*.9,Math.max(up,.22),.45]}
 else{sunC.set('#7f95ff').convertSRGBToLinear();sun.color.copy(sunC);sun.intensity=.5*clamp(-up*3,.25,1)*(1-cv_*.7);sun.userData.dir=[-Math.cos(a)*.9,Math.max(-up,.35),.45]}
 SKU.uSun.value.copy(dirSun);SKU.uMoon.value.copy(dirMoon);SKU.uDay.value=day;SKU.uDusk.value=dk_;SKU.uTime.value=t;SKU.uSunCol.value.set(1,.93,.78).lerp(new C3(1,.55,.25),dusk*.7).convertSRGBToLinear();SKU.uCloud.value=rain?.82:.46;
 WATU.uSun.value.copy(up>0?dirSun:dirMoon);WATU.uSunCol.value.copy(sunC);WATU.uDay.value=up>0?day:.2;
 tmpS.copy(SK.shA).multiplyScalar(lerp(.12,1,day)).convertSRGBToLinear();WATU.uShallow.value.copy(tmpS);
 tmpS.copy(SK.shB).multiplyScalar(lerp(.1,1,day)).convertSRGBToLinear();WATU.uDeep.value.copy(tmpS);
 const f=lerp(.36,1,day);bbMat.color.setRGB(Math.pow(lerp(.36,1,day)*(1-cv_*.3),2.2),Math.pow(lerp(.44,1,day)*(1-cv_*.3),2.2),Math.pow(lerp(.78,1,day)*(1-cv_*.25),2.2));
 return{day,dark:1-day}}

/* ---------- overlay 2D (nama, bar HP, teks melayang, partikel, efek layar) ---------- */
const LAB_=[],BARS=[];
function proj(x,y,z){_v.set(x,y,z).project(cam);return _v.z<1?[(_v.x*.5+.5)*W,(-_v.y*.5+.5)*H]:null}
function overlay(){
 cx.setTransform(1,0,0,1,0,0);cx.clearRect(0,0,W,H);cx.textAlign='center';
 if(camMode==2&&!isINT()){cx.fillStyle='rgba(255,255,255,.8)';cx.fillRect(W/2-2,H/2-2,4,4)}
 for(const l of LAB_){const s=proj(l.x,l.y,l.z);if(!s)continue;
  cx.font='bold 11px sans-serif';cx.fillStyle='#000';cx.fillText(l.s,s[0]+1,s[1]+1);cx.fillStyle=l.c||'#fff';cx.fillText(l.s,s[0],s[1]);
  if(l.m){cx.font='bold 14px sans-serif';cx.fillStyle='#ffd24a';cx.fillText(l.m,s[0],s[1]-14)}}
 for(const b of BARS){const s=proj(b.x,b.y,b.z);if(!s)continue;const w=30;cx.fillStyle='rgba(0,0,0,.7)';cx.fillRect(s[0]-w/2-1,s[1]-3,w+2,6);cx.fillStyle=b.c;cx.fillRect(s[0]-w/2,s[1]-2,w*b.r,4)}
 pa.forEach(q=>{const s=proj(q.x/T,gY(q.x,q.y)+.4,q.y/T);if(!s)return;cx.fillStyle=q.c;cx.fillRect(s[0],s[1],3,3)});
 cx.font='bold 13px sans-serif';
 ft.forEach(f=>{const s=proj(f.x/T,gY(f.x,f.y)+1.7,f.y/T);if(!s)return;cx.globalAlpha=Math.min(1,f.l*2);cx.fillStyle='#000';cx.fillText(f.s,s[0]+1,s[1]+1);cx.fillStyle=f.c;cx.fillText(f.s,s[0],s[1])});cx.globalAlpha=1;
 if(flash>0){cx.fillStyle=`rgba(200,0,0,${flash})`;cx.fillRect(0,0,W,H)}
 if(sleeping>0){cx.fillStyle=`rgba(0,0,10,${Math.min(1,(2.5-sleeping)*2,sleeping*2)})`;cx.fillRect(0,0,W,H)}
 try{deathScreen()}catch(e){}
 cx.setTransform(1,0,0,1,0,0)}

/* ---------- render 3D utama ---------- */
let lastNow=performance.now(),frameN=0,slow=0,perfT=0,perfN=0,shadowsOn=true;
function render3D(){
 const now=performance.now(),dt=Math.min(.1,(now-lastNow)/1000);lastNow=now;frameN++;entFrame++;
 // pantau performa: matikan bayangan lalu turunkan resolusi bila lambat
 perfT+=dt;perfN++;if(perfN>=90){const avg=perfT/perfN;perfT=0;perfN=0;
  if(avg>.034){slow++;if(slow>=2){if(shadowsOn){shadowsOn=false;sun.castShadow=false;R3.shadowMap.enabled=false;scene.traverse(o_=>{if(o_.material)o_.material.needsUpdate=true})}else if(PR>1){PR=1;R3.setPixelRatio(PR);rsz()}slow=0}}else slow=0}
 // perilaku kamera 2D lama dipertahankan agar sistem lain (culling, dll) tetap benar
 Z=ZT=ZC=ZL;const tcx=p.x-W/Z/2,tcy=p.y-14-H/Z/2;camx+=(tcx-camx)*.18;camy+=(tcy-camy)*.18;
 const shk=typeof SHK!=='undefined'&&SHK>0?SHK:0;
 const tx=(camx+W/Z/2)/T+(shk?(Math.random()-.5)*.35*shk:0),tz=(camy+H/Z/2+14)/T+(shk?(Math.random()-.5)*.35*shk:0);
 {const pe=ENT.get(p);if(pe&&pe.hasYaw){const behind=pe.yaw+Math.PI;
  if(!initCam){initCam=1;camYaw=camYawT=behind}
  else if(camMode==0&&p.mv&&!drag){const d=((behind-camYawT+Math.PI)%(Math.PI*2)+Math.PI*2)%(Math.PI*2)-Math.PI;if(Math.abs(d)<1.05)camYawT+=d*clamp(dt*1.3,0,1)}}}
 camYaw=angLerp(camYaw,camYawT,clamp(dt*9,0,1));camDist=lerp(camDist,camDistT,clamp(dt*8,0,1));
 if(Math.abs(cam.fov-FOV[camMode])>.05){cam.fov=lerp(cam.fov,FOV[camMode],clamp(dt*8,0,1));cam.updateProjectionMatrix()}
 if(camMode==2){ // orang pertama: kamera di kepala karakter
  const fx=p.x/T,fz=p.y/T,hy=gY(p.x,p.y)+1.5,cp=Math.cos(camPitch);
  cam.position.set(fx-Math.sin(camYaw)*.12,hy,fz-Math.cos(camYaw)*.12);
  cam.lookAt(fx-Math.sin(camYaw)*cp,hy-Math.sin(camPitch),fz-Math.cos(camYaw)*cp);cam.updateMatrixWorld()}
 else{
  const ty=gY(tx*T,tz*T)+(camMode==1?1.0:1.35);
  const cd=Math.cos(camPitch)*camDist;
  cam.position.set(tx+Math.sin(camYaw)*cd,ty+Math.sin(camPitch)*camDist,tz+Math.cos(camYaw)*cd);cam.lookAt(tx,ty,tz);cam.updateMatrixWorld()}
 camR.setFromMatrixColumn(cam.matrixWorld,0);camU.setFromMatrixColumn(cam.matrixWorld,1);
 const L_=lighting(dt);
 sun.position.set(tx+sun.userData.dir[0]*55,sun.userData.dir[1]*55,tz+sun.userData.dir[2]*55);sun.target.position.set(tx,0,tz);sun.target.updateMatrixWorld();
 updateChunks(tx,tz,frameN);
 water.position.set(Math.round(tx),0,Math.round(tz));WU.uTime.value=t;WATU.uTime.value=t;WU.uPlayer.value.set(p.x/T,p.y/T);WU.uOC.value.copy(cam.position);WU.uOT.value.set(p.x/T,gY(p.x,p.y)+1.0,p.y/T);WU.uOcc.value=camMode==2?0:1;skyMesh.position.copy(cam.position);
 
 // ---- objek tile ----
 for(const k in MD)MD[k].n=0;bbN=0;LAB_.length=0;BARS.length=0;const LT=[];capBegin();
curTrees.clear();
 const R=36,x0=Math.max(1,Math.floor(tx-R)),x1=Math.min(N-2,Math.ceil(tx+R)),y0=Math.max(1,Math.floor(tz-R)),y1=Math.min(N-2,Math.ceil(tz+R));
 const R2=R*R;
 for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++){
  const i=y*N+x,k=o[i];if(!k||FLK.has(k))continue;
  const ddx=x+.5-tx,ddz=y+.5-tz;if(ddx*ddx+ddz*ddz>R2)continue;
  const wx=x+.5,wz=y+.5,gy=gY(wx*T,wz*T),b=bm[i],hh=hs(x+1,y+2),ry=hh*6.283,hm=HM.get(i);
  let sway=0;if(hm&&hm.s>0){const a_=hm.s/.3;sway=Math.sin(hm.s*85)*a_*.07}
  const lk=LK[k];if(lk){const lr=lk[1];LT.push([wx,gy+1.4,wz,lr,ddx*ddx+ddz*ddz])}
  let done=true;
  switch(k){
   case 1:{const s=.9+hh*.28,tn=.88+hs(x+5,y+1)*.24,mn=b==1?PINEV[(hs(x+9,y+3)*2)|0]:b==2?'palm':b==3?'swamp':b==4?'dark':TREEV[(hs(x+9,y+3)*4)|0];
    curTrees.set(i,{x:wx,y:gy,z:wz,s,tn,m:mn});put(mn,wx,gy,wz,ry,s,tn,sway);break}
   case 2:{const m=(b==1?'rockI':b==2?'rockS':b==3?'rockM':b==4?'rockD':'rock')+(hs(x+2,y+8)>.5?'b':'');put(m,wx,gy,wz,ry,.9+hh*.3,.9+hs(x,y+4)*.2,sway);break}
   case 3:put((b==1?'rockI':b==2?'rockS':b==3?'rockM':b==4?'rockD':'ore')+(hs(x+6,y+1)>.5?'b':''),wx,gy,wz,ry,1.05+hh*.3,1,sway);break;
   case 4:put(b==2?'cactus':b==3?'shroom':'bush',wx,gy,wz,ry,.9+hh*.25,1,sway);break;
   case 5:put('flower',wx,gy,wz,ry,1,1,sway);break;
   case 7:put('wall7',wx,gy,wz,0,1,1);break;
   case 14:put('wall14',wx,gy,wz,0,1,1);break;
   case 19:put('wall19',wx,gy,wz,0,1,1);break;
   case 8:{const isW=v=>v==7||v==14||v==19||v==8,alongX=isW(o[i-1])||isW(o[i+1]),rot=alongX?0:Math.PI/2;
    put('doorFrame',wx,gy,wz,rot,1,1);const dv=(DR.get(i)||{v:0}).v||0,hx=-.33*Math.cos(rot),hz=.33*Math.sin(rot);
    put('doorSlab',wx+hx,gy,wz+hz,rot-dv*1.5,1,1);break}
   case 9:put('chest',wx,gy,wz,0,1,1);break;
   case 16:put('chestG',wx,gy,wz,0,1,1);break;
   case 10:{put('logs',wx,gy,wz,0,1,1);const fl_=1+Math.sin(t*14+x)*.18;put('flame',wx,gy+.12,wz,t*2,fl_,1,0,fl_*1.1);LT.push([wx,gy+1.1,wz,150,ddx*ddx+ddz*ddz,1]);break}
   case 11:put('bed',wx,gy,wz,0,1,1);break;
   case 12:put('bench',wx,gy,wz,0,1,1);break;
   case 13:{put('fencePost',wx,gy,wz,0,1,1);const f=v=>v==13||v==7||v==14;if(f(o[i-1])||f(o[i+1]))put('fenceX',wx,gy,wz,0,1,1);if(f(o[i-N])||f(o[i+N]))put('fenceZ',wx,gy,wz,0,1,1);break}
   case 15:put('tower',wx,gy,wz,0,1,1);break;
   case 20:{put('torchPost',wx,gy,wz,0,1,1);const fl_=.8+Math.sin(t*12+x*3)*.15;put('flame',wx,gy+1.0,wz,0,fl_*.8,1,0,fl_);break}
   default:done=false}
  if(!done){ // tanpa model 3D → sprite aslinya berdiri tegak
   const sp=BSP(i,k)||(SPR[k]&&SPR[k][k==1?(hs(x,y)>.5?1:0):0]);if(sp)bb(sp,wx,gy,wz+.12,1,1)}
  if(hm&&hm.b>0&&typeof DMGK!=='undefined'&&DMGK.has(k)){const r_=Math.max(0,oh[i]/mxh(k));BARS.push({x:wx,y:gy+(k==1?2.4:1.5),z:wz,r:r_,c:r_>.5?'#6c6':r_>.25?'#ec4':'#e55'})}
 }
 treeFalls(tx,tz,curTrees,performance.now());
 if(pile){const gy=gY(pile.x,pile.y);put('pile',pile.x/T,gy,pile.y/T,0,1,1)}

 // ---- karakter ----
 const HBPc=typeof HBP!=='undefined'?HBP:{};
 {const wp=sel?dmgW()[sel]:null;
  const e=getHum(p,{s:HBPc.sk||'#f2c7a2',sh:HBPc.sh||'#f4eddc',p:HBPc.p||'#2b6264',h:HBPc.hair||HBPc.hr||'#c4421c'},1);
  poseHum(e,p.x,p.y,p.d,p.ph,p.mv,p.atk,1,sel,wp&&wp.c,flash>.15,dt,p.dead);
  e.root.visible=camMode!=2;
  if(p.raft){const gy=.0;put('crate',p.x/T,gy,p.y/T,0,1.3,.25)}
  if(camMode!=2)LAB_.push({x:p.x/T,y:gY(p.x,p.y)+2.15,z:p.y/T,s:(typeof pName!=='undefined'&&pName)||(document.getElementById('pnm')&&document.getElementById('pnm').textContent)||'',c:'#bfe8ff'})}
 NPCS.forEach((n,k)=>{if(n.st=='in'||n.hide)return;
  const e=getHum(n,n.pal);poseHum(e,n.x,n.y,n.d,n.ph,n.mv,0,1,0,null,0,dt,0);
  let mk_='';try{if(k>0||QS[qi]||storyReady(k))mk_=storyReady(k)?'📖':k?'💬':'❗'}catch(er){}
  LAB_.push({x:n.x/T,y:gY(n.x,n.y)+2.1,z:n.y/T,s:n.n,m:mk_})});
 try{VIL.forEach(v=>{if(v.st=='in')return;const e=getHum(v,v.pal);poseHum(e,v.x,v.y,v.d,v.ph,v.mv,v.atk||0,1,0,null,0,dt,0);LAB_.push({x:v.x/T,y:gY(v.x,v.y)+2.1,z:v.y/T,s:v.name,c:'#bfe8a8'})})}catch(er){}
 en.forEach(e_=>{const e=getHum(e_,e_.pal||{s:'#8ac05a',sh:'#5a7a2a',p:'#2e3a22'});poseHum(e,e_.x,e_.y,e_.d,e_.ph,1,e_.at||0,e_.sc||1,0,null,e_.fl>0,dt,0);
  if(e_.hp<e_.mhp)BARS.push({x:e_.x/T,y:gY(e_.x,e_.y)+2.0*(e_.sc||1),z:e_.y/T,r:Math.max(0,e_.hp/e_.mhp),c:'#d33'})});
 an.forEach(a=>{const e=getAnimal(a),wx=a.x/T,wz=a.y/T;
  if(e.lx!==null&&Math.hypot(wx-e.lx,wz-e.lz)>.003)e.yaw=angLerp(e.yaw,Math.atan2(wx-e.lx,wz-e.lz)-Math.PI/2*0,clamp(dt*10,0,1));
  e.lx=wx;e.lz=wz;e.root.position.set(wx,gY(a.x,a.y)+(a.mv?Math.abs(Math.sin(a.ph))*.08:0),wz);e.root.rotation.y=e.yaw-Math.PI/2+Math.PI/2*0;e.m.rotation.y=0;e.root.rotation.y=e.yaw-Math.PI/2;
  e.m.material=a.fl>0?flashMat:matLit});
 for(const [key,e] of ENT)if(e.used!==entFrame){scene.remove(e.root);ENT.delete(key)}
 for(const [key,e] of ANM)if(e.used!==entFrame){scene.remove(e.root);ANM.delete(key)}

 // ---- atap, sprite lama (vilPush/worldPush/mayat/efek) ----
 const seen=new Set();roofsUpdate(tx,tz,dt,seen);
 {const L=[];const sZ=Z,sx=camx,sy=camy;Z=ZL*.45;camx=p.x-W/Z/2;camy=p.y-14-H/Z/2;
  try{vilPush(L)}catch(e){}try{if(window.worldPush)worldPush(L)}catch(e){}
  Z=sZ;camx=sx;camy=sy;
  CORPSE.forEach(c=>L.push({y:c.y,f:()=>drawCorpse(c)}));
  FXO.forEach(e=>L.push({y:e.y,f:()=>{const pr=1-e.l/e.m;cx.save();cx.globalAlpha=Math.max(0,Math.min(1,e.l/e.m*1.6));cx.translate(e.x,e.y);cx.rotate(e.dir*pr*pr*1.45);cx.drawImage(e.sp,-e.sp.width/2,-e.sp.height+2);cx.restore();cx.globalAlpha=1}}));
  L.sort((a,b)=>Math.abs(a.y-p.y)-Math.abs(b.y-p.y));
  let n=0;for(const l of L){if(n>=36)break;if(Math.abs(l.y-p.y)>T*34)continue;const before=CUSE[64]+CUSE[128]+CUSE[256]+CUSE[512];capItem(l);if(CUSE[64]+CUSE[128]+CUSE[256]+CUSE[512]>before)n++}}
 capEnd();

 // ---- cahaya titik (api unggun, obor, lentera) ----
 {const dk=L_.dark;LT.sort((a,b)=>a[4]-b[4]);
  for(let i=0;i<PL.length;i++){const l=PL[i];
   if(i==0){l.visible=dk>.12;l.position.set(p.x/T,gY(p.x,p.y)+1.5,p.y/T);l.intensity=.55*dk;l.distance=8;l.color.set('#ffd9a0');continue}
   const s=LT[i-1];if(!s||dk<.1){l.visible=false;continue}l.visible=true;l.position.set(s[0],s[1],s[2]);l.intensity=(s[5]?1.9:1.4)*dk*(.93+Math.sin(t*11+i)*.07);l.distance=clamp(s[3]/T*2.4,6,12);l.color.set(s[5]?'#ff9a40':'#ffc070')}}

 // ---- penanda navigasi & pratinjau bangun ----
 {let q=null;try{if(NAV.on&&NAV.t&&!DLG&&!IN&&!p.dead)q=NAV.t}catch(e){}
  if(q){navG.visible=true;const gy=gY(q.x,q.y),pu=Math.sin(t*5)*.5+.5;navG.position.set(q.x/T,gy,q.y/T);navG.children[0].position.y=1.8+Math.abs(Math.sin(t*3))*.25;navRing.scale.setScalar(1+pu*.4);navRing.position.y=.06;navRing.material.opacity=.85-pu*.45;navG.children[0].rotation.y=t*2}else navG.visible=false}
 if(build&&!p.dead){const [a,b]=front(),tx_=Math.floor(a/T),ty_=Math.floor(b/T),i=ty_*N+tx_;
  const ok=tx_>=0&&ty_>=0&&tx_<N&&ty_<N&&(build.k==47?brgOK(i):g[i]&&!o[i]);
  tileHi.visible=true;tileHi.material.color.set(ok?0x50ff50:0xff4040);tileHi.position.set(tx_+.5,Math.max(hAt((tx_+.5)*T,(ty_+.5)*T),.05)+.04,ty_+.5);
  const gs=build.k=='fl'||build.k==10?FL:SPR[build.k]&&SPR[build.k][0];
  if(gs){ghost.visible=true;ghost.material.map=texOf(gs);ghost.material.needsUpdate=true;const w=gs.width/T,h=gs.height/T;ghost.scale.set(w,h,1);ghost.quaternion.copy(cam.quaternion);ghost.position.set(tx_+.5,Math.max(hAt((tx_+.5)*T,(ty_+.5)*T),.05),ty_+.62).addScaledVector(camU,h/2)}else ghost.visible=false}
 else{tileHi.visible=false;ghost.visible=false}

 // ---- hujan ----
 if(rain){rainL.visible=true;for(let i=0;i<RN;i++){const bx_=(hs(i,1)*2-1)*20,bz_=(hs(i,3)*2-1)*20,by_=((hs(i,2)*22-t*24)%22+22)%22;
   const k=i*6;rainPos[k]=tx+bx_;rainPos[k+1]=by_;rainPos[k+2]=tz+bz_;rainPos[k+3]=tx+bx_-.12;rainPos[k+4]=by_+.55;rainPos[k+5]=tz+bz_}
  rainGeo.attributes.position.needsUpdate=true}else rainL.visible=false;

 // ---- kirim data ke GPU & gambar ----
 for(const k in MD){const d=MD[k];d.m.count=d.n;d.m.instanceMatrix.needsUpdate=true;d.m.instanceColor.needsUpdate=true}
 bbGeo.setDrawRange(0,bbN*6);bbGeo.attributes.position.needsUpdate=bbGeo.attributes.uv.needsUpdate=bbGeo.attributes.color.needsUpdate=true;
 if(AT.dirty){AT.tex.needsUpdate=true;AT.dirty=false}
 g3.style.filter=p.dead?`grayscale(${clamp(p.dead/1.5,0,1)})`:'';
 R3.render(scene,cam);
 overlay()}

/* ---------- pengait ke game ---------- */
function cycleCam(){
 camMode=(camMode+1)%3;camPitch=PIT[camMode];if(DST[camMode])camDistT=DST[camMode];
 const pe=ENT.get(p);
 if(camMode==1)camYawT=Math.round(camYawT/(Math.PI/2))*Math.PI/2;
 else if(pe&&pe.hasYaw)camYawT=pe.yaw+Math.PI;
 if(camMode==2)camYaw=camYawT;
 const b=document.getElementById('mcam');if(b)b.textContent='🎥 '+(camMode+1);
 if(typeof msg==='function')msg(MODN[camMode]+' · F4 untuk ganti',1600)}
function toggle3D(){ON=!ON;try{localStorage.setItem('rb_3d',ON?'1':'0')}catch(e){}applyMode();if(typeof msg==='function')msg(ON?'Mode 3D aktif · F3 untuk 2D':'Mode 2D klasik · F3 untuk 3D',1800)}
function applyMode(){document.body.style.background=ON?'transparent':'';g3.style.visibility=ON&&!isINT()?'visible':'hidden';
 const b=document.getElementById('m3d');if(b)b.textContent=ON?'3D':'2D';if(!ON){cx.setTransform(1,0,0,1,0,0)}}
let _tf=performance.now();
render=function(){
 if(!ON||isINT()){
  if(g3.style.visibility!=='hidden')g3.style.visibility='hidden';
  if(ON&&isINT()){document.body.style.background='';wasInt=true}
  return render2D()}
 if(g3.style.visibility!=='visible'){g3.style.visibility='visible';document.body.style.background='transparent'}
 const now=performance.now(),dtf=Math.min(.1,(now-_tf)/1000);_tf=now;
 if(wasInt){myFade=1;wasInt=false}if(myFade>0)myFade=Math.max(0,myFade-dtf*3.2);
 render3D();
 if(myFade>0){cx.setTransform(1,0,0,1,0,0);cx.fillStyle='rgba(0,0,0,'+Math.min(1,myFade)+')';cx.fillRect(0,0,W,H)}};

// tombol kecil 2D/3D + petunjuk kontrol
{const b=document.createElement('button');b.id='m3d';b.textContent=ON?'3D':'2D';b.title='Ganti tampilan 2D / 3D (F3)';
 b.style.cssText='position:fixed;right:12px;bottom:12px;z-index:6;padding:6px 11px;font:bold 13px sans-serif;color:#ffe9b0;background:rgba(12,18,13,.62);border:1px solid rgba(255,226,160,.35);border-radius:10px;cursor:pointer;backdrop-filter:blur(4px)';
 b.onmousedown=e=>e.preventDefault();b.onclick=toggle3D;document.body.appendChild(b);
 const c2=document.createElement('button');c2.id='mcam';c2.textContent='🎥 1';c2.title='Ganti sudut kamera (F4)';c2.style.cssText=b.style.cssText;c2.style.right='64px';
 c2.onmousedown=e=>e.preventDefault();c2.onclick=()=>{if(ON&&started&&!isINT())cycleCam()};document.body.appendChild(c2);
 const k=document.getElementById('keys');if(k)k.insertAdjacentHTML('beforeend','<br><kbd>[</kbd> <kbd>]</kbd> / klik kanan+geser: putar kamera <kbd>Roda</kbd> Zoom <kbd>F3</kbd> 2D/3D <kbd>F4</kbd> Ganti kamera')}
applyMode();
// pra-muat semua sprite agar atlas tidak sering diunggah ulang saat bermain
try{for(const k in GS)GS[k].forEach(rectOf);for(const k in GB)(GB[k]||[]).forEach(rectOf);rectOf(FL);for(const k in SPR)(SPR[k]||[]).forEach(rectOf)}catch(e){}
AT.tex.needsUpdate=true;AT.dirty=false;
window.RB3D={toggle:toggle3D,scene,cam,renderer:R3,get on(){return ON},setYaw:v=>{camYawT=v},setDist:v=>{camDistT=v},setPitch:v=>{camPitch=v}};
console.log('[3D] Mode 3D siap — F3: ganti 2D/3D · [ ] putar kamera · roda: zoom');
})();
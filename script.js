const cv=document.getElementById('g'),$=id=>document.getElementById(id);let cx=cv.getContext('2d');
let W,H;let Z=55/32,ZT=55/32,ZC=55/32;
function rs(){W=cv.width=innerWidth;H=cv.height=innerHeight;cx.imageSmoothingEnabled=false}addEventListener('resize',rs);rs();
const N=600,T=32,hs=(x,y)=>{let h=Math.sin(x*127.1+y*311.7+7.7)*43758.5453;return h-Math.floor(h)};
function vn(x,y,s){x/=s;y/=s;const x0=Math.floor(x),y0=Math.floor(y);let fx=x-x0,fy=y-y0;fx=fx*fx*(3-2*fx);fy=fy*fy*(3-2*fy);const a=hs(x0,y0),b=hs(x0+1,y0),c=hs(x0,y0+1),d=hs(x0+1,y0+1);return a+(b-a)*fx+(c-a)*fy+(a-b-c+d)*fx*fy}
const R=(a,b)=>a+Math.random()*(b-a),RI=(a,b)=>Math.floor(R(a,b+1));
const g=new Uint8Array(N*N),o=new Uint8Array(N*N),oh=new Float32Array(N*N),fl=new Uint8Array(N*N),ex=new Uint8Array(N*N),bm=new Uint8Array(N*N);
const HP={1:9,2:12,3:16,4:1,5:1,7:30,8:20,9:15,10:15,11:15,12:15,13:12,14:70,15:40,16:5};HP[17]=12;
const SOL=new Set([1,2,3,4,7,9,10,11,12,13,14,15,16]),BLD=new Set([7,8,9,10,11,12,13,14,15]);
const C=176,hx=C-3,hy=C-3,MR1=86,MR2=44,I2X=C+280,I2Y=C-4;
// ---- bentuk Pulau Seberang: lonjong miring + 2 tanjung + teluk (beda dari pulau utama) ----
const ROT=-.42,cR=Math.cos(ROT),sR=Math.sin(ROT),I2A=98,I2B=64;
function loc2(x,y){const dx=x-I2X,dy=y-I2Y;return[dx*cR+dy*sR,-dx*sR+dy*cR]}
function d2(x,y){const[u,v]=loc2(x,y),r=Math.hypot(u/I2B,v/I2A);let d=Math.min((r-1)*72,Math.hypot(u-12,v-92)-26,Math.hypot(u+50,v+72)-22,Math.hypot(u-58,v+60)-20);d=Math.max(d,30-Math.hypot(u-64,v-6));return d}
const onI2=(x,y)=>{const tx=x/T,ty=y/T;return d2(tx,ty)<Math.hypot(tx-C,ty-C)-MR1}
for(let y=0;y<N;y++)for(let x=0;x<N;x++){const i=y*N+x;let e=vn(x,y,18)*.7+vn(x,y,7)*.3;const d=Math.min(x,y,N-1-x,N-1-y);if(d<4)e-=(4-d)*.12;e-=Math.max(0,Math.min(Math.hypot(x-C,y-C)-MR1,d2(x,y)))*.0156;bm[i]=biomeAt(x,y);
 if(e<.34){g[i]=0;continue}if(e<.39){g[i]=1;continue}g[i]=2;const r=hs(x,y);
 if(Math.abs(vn(x,y,11)-.5)<.025)g[i]=3;
 else if(vn(x+99,y+99,9)>.52&&r<.4)o[i]=1;else if(vn(x+300,y,6)>.68&&r<.3)o[i]=r<.05?3:2;else if(r<.03)o[i]=5;else if(r<.045)o[i]=4}
for(let y=C-10;y<=C+10;y++)for(let x=C-10;x<=C+10;x++)if((x-C)**2+(y-C)**2<100){const i=y*N+x;g[i]=2;o[i]=0}
for(let y=I2Y-8;y<=I2Y+8;y++)for(let x=I2X-8;x<=I2X+8;x++)if((x-I2X)**2+(y-I2Y)**2<64){const i=y*N+x;g[i]=2;o[i]=0}
function bio2(x,y){const[u,v]=loc2(x,y),nz=(vn(x+55,y+17,10)-.5)*14;if(Math.hypot(u+4,v-2)+nz*.6<24)return 9;if(v+nz<-46)return 8;if(v+nz>36)return 6;return(u+nz<0)?5:7}
function biomeAt(x,y){const d1=Math.hypot(x-C,y-C);if(d2(x,y)<d1-MR1)return bio2(x,y);const dx=x-C,dy=y-C,r=Math.hypot(dx,dy)/134;if(r+(vn(x+55,y+17,10)-.5)*.2<.32)return 0;const a=Math.atan2(dy,dx)+(vn(x,y+400,14)-.5)*1;const q=Math.floor(((a+Math.PI*.25+Math.PI*6)%(Math.PI*2))/(Math.PI*.5))%4;return[2,4,3,1][q]}
for(let i=0;i<N*N;i++){const b=bm[i];if(!b||g[i]!=2)continue;const x=i%N,y=(i/N)|0,r=hs(x+7,y+3);o[i]=0;if(b==3&&vn(x+40,y,5)>.63&&r<.8){g[i]=0;continue}const T1=vn(x+99,y+99,b==3?7:9),R1=vn(x+300,y,6),tr={1:[.46,.34],2:[.62,.07],3:[.45,.3],4:[.4,.46],5:[.4,.44],6:[.5,.2],7:[.46,.28],8:[.72,.1],9:[.9,.02]}[b],rk={1:.6,2:.7,3:.74,4:.66,5:.66,6:.76,7:.72,8:.6,9:.72}[b]-(b>=5?.06:0),cb={1:.012,2:.05,3:.05,4:.02,5:.03,6:.08,7:.07,8:.03,9:0}[b];if(T1>tr[0]&&r<tr[1])o[i]=1;else if(R1>rk&&r<.3)o[i]=r<.05?3:2;else if(hs(x+13,y+29)<cb)o[i]=4}
// ===== RINTANGAN ALAM: sungai (deterministik; harus dijembatani) =====
const rv=new Uint8Array(N*N),mud=new Uint8Array(N*N);
(function(){
 const ax=y=>C+27+4*Math.sin((y-C)/13)+(vn(y+9,3,16)-.5)*6,
  by=x=>C+30+3*Math.sin((x-C)/10)+(vn(x+5,9,16)-.5)*5,
  hw=(x,y)=>1.45+.6*vn(x+211,y+77,8),
  cv=(x,y)=>{if(x<3||y<3||x>=N-3||y>=N-3||Math.hypot(x-C,y-C)>MR1+10)return;const i=y*N+x;if(!g[i])return;g[i]=0;o[i]=0;oh[i]=0;fl[i]=0;rv[i]=1};
 for(let y=C-MR1-8;y<=C+MR1+8;y++){const c=ax(y);for(let x=Math.floor(c-3);x<=Math.ceil(c+3);x++)if(Math.abs(x-c)<hw(x,y))cv(x,y)}
 const xe=Math.round(ax(C+30));
 for(let x=C-MR1-8;x<=xe+2;x++){const c=by(x);for(let y=Math.floor(c-3);y<=Math.ceil(c+3);y++)if(Math.abs(y-c)<hw(x,y))cv(x,y)}
})();
const S=(x,y,k)=>{const i=y*N+x;o[i]=k;oh[i]=HP[k]};
for(let y=hy;y<=hy+4;y++)for(let x=hx;x<=hx+6;x++){fl[y*N+x]=1;if(y==hy||y==hy+4||x==hx||x==hx+6)S(x,y,7)}
S(hx+3,hy+4,8);S(hx+1,hy+1,11);S(hx+3,hy+1,12);S(hx+5,hy+1,9);S(hx+5,hy+3,10);
const DR=new Map(),HS=[];function mkHouse(x,y,w,h){for(let yy=y-1;yy<=y+h+2;yy++)for(let xx=x-1;xx<=x+w;xx++){const i=yy*N+xx;g[i]=2;o[i]=0;fl[i]=0}for(let yy=y;yy<y+h;yy++)for(let xx=x;xx<x+w;xx++){fl[yy*N+xx]=1;if(yy==y||yy==y+h-1||xx==x||xx==x+w-1)S(xx,yy,7)}const dx=x+(w>>1),dy=y+h-1;S(dx,dy,8);S(x+1,y+1,11);S(x+w-2,y+1,12);for(let yy=dy+1;yy<=dy+2;yy++)g[yy*N+dx]=3;HS.push({door:{x:(dx+.5)*T,y:(dy+.5)*T},front:{x:(dx+.5)*T,y:(dy+1.7)*T},in:{x:(dx+.5)*T,y:(y+2.6)*T},yx0:(dx-2)*T,yx1:(dx+3)*T,yy0:(dy+1.6)*T,yy1:(dy+3.5)*T})}
mkHouse(C+7,C-5,5,4);mkHouse(C-12,C-5,5,4);mkHouse(C+7,C+3,5,4);
for(let i=0;i<N*N;i++)if(o[i]&&!oh[i])oh[i]=HP[o[i]];
for(let n=0;n<210;n++){const x=RI(6,N-7),y=RI(6,N-7),i=y*N+x;if(g[i]==2&&!o[i]&&Math.hypot(x-C,y-C)>18)S(x,y,16)}
const HOME={x:(hx+3.5)*T,y:(hy+2.5)*T};
// sprites
const mk=(w,h,f)=>{const c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d');f(x);return c},rc=(x,c,a,b,w,h)=>{x.fillStyle=c;x.fillRect(a,b,w,h)};
const sh=(x,rx,y)=>{x.fillStyle='rgba(0,0,0,.25)';x.beginPath();x.ellipse(rx[0],y,rx[1],4,0,0,7);x.fill()};
// ===== V9: generator visual lebih nyata (pohon, batu, tanah, dinding, dll) =====
function v9c(h){h=String(h);if(h[0]!='#')return[128,128,128];if(h.length==4)h='#'+h[1]+h[1]+h[2]+h[2]+h[3]+h[3];return[parseInt(h.slice(1,3),16),parseInt(h.slice(3,5),16),parseInt(h.slice(5,7),16)]}
function v9s(h,f){const c=v9c(h);return'rgb('+c.map(v=>Math.max(0,Math.min(255,Math.round(f<0?v*(1+f):v+(255-v)*f)))).join(',')+')'}
function v9a(h,a){const c=v9c(h);return'rgba('+c[0]+','+c[1]+','+c[2]+','+a+')'}
function v9rr(c,x,y,w,h,r){r=Math.min(r,w/2,h/2);c.beginPath();c.moveTo(x+r,y);c.arcTo(x+w,y,x+w,y+h,r);c.arcTo(x+w,y+h,x,y+h,r);c.arcTo(x,y+h,x,y,r);c.arcTo(x,y,x+w,y,r);c.closePath()}
function v9Rock(c1,c2,o,fe){return mk(32,28,x=>{
 x.fillStyle='rgba(0,0,0,.28)';x.beginPath();x.ellipse(16,24.5,14,4,0,0,7);x.fill();
 const P=[[3,24],[4,15],[9,7],[17,3],[25,5],[30,13],[30,23],[22,26],[10,26]];
 const g=x.createLinearGradient(4,3,28,26);g.addColorStop(0,v9s(c2,.18));g.addColorStop(.5,c1);g.addColorStop(1,v9s(c1,-.5));
 x.fillStyle=g;x.beginPath();P.forEach(([a,b],i)=>i?x.lineTo(a,b):x.moveTo(a,b));x.closePath();x.fill();
 x.fillStyle=v9a(c2,.8);x.beginPath();x.moveTo(9,7);x.lineTo(17,3);x.lineTo(25,5);x.lineTo(22,12);x.lineTo(14,14);x.closePath();x.fill();
 x.fillStyle='rgba(0,0,0,.24)';x.beginPath();x.moveTo(22,12);x.lineTo(25,5);x.lineTo(30,13);x.lineTo(30,23);x.lineTo(22,26);x.lineTo(20,18);x.closePath();x.fill();
 x.strokeStyle='rgba(0,0,0,.32)';x.lineWidth=1;x.beginPath();x.moveTo(14,14);x.lineTo(12,20);x.lineTo(14,25);x.moveTo(20,18);x.lineTo(24,22);x.stroke();
 x.strokeStyle='rgba(255,255,255,.3)';x.beginPath();x.moveTo(4,15);x.lineTo(9,7);x.lineTo(17,3);x.stroke();
 if(o=='ice')[[9,15,'#bfeaff'],[20,13,'#e8f8ff'],[15,19,'#8fd0f0']].forEach(([a,b,c])=>{x.fillStyle=c;x.beginPath();x.moveTo(a,b+7);x.lineTo(a+2,b);x.lineTo(a+4,b+7);x.closePath();x.fill();x.fillStyle='rgba(255,255,255,.7)';x.fillRect(a+1.6,b+1.5,.9,4)});
 if(o=='moss'){x.fillStyle='#5f9a38';[[8,10,5],[21,7,4],[14,21,6]].forEach(([a,b,r])=>{x.beginPath();x.ellipse(a,b,r,2,0,0,7);x.fill()});x.fillStyle='#86c25a';x.fillRect(9,9,3,1)}
 if(o=='dark')[[10,16],[20,12],[15,20]].forEach(([a,b])=>{x.save();x.shadowColor='#b070ff';x.shadowBlur=4;x.fillStyle='#b070ff';x.beginPath();x.moveTo(a,b+4);x.lineTo(a+1.5,b);x.lineTo(a+3,b+4);x.closePath();x.fill();x.restore();x.fillStyle='#e0c0ff';x.fillRect(a+1.2,b+1,.8,2)});
 if(o=='sand'){x.fillStyle='rgba(255,255,255,.2)';x.fillRect(8,10,10,2);x.fillStyle='rgba(0,0,0,.13)';x.fillRect(6,18,16,2)}
 if(fe)[[10,16],[19,12],[22,19],[14,20]].forEach(([a,b])=>{x.fillStyle='#d9803a';x.beginPath();x.moveTo(a,b+3);x.lineTo(a+1.5,b);x.lineTo(a+4,b+1);x.lineTo(a+3.6,b+4);x.closePath();x.fill();x.fillStyle='#ffd49a';x.fillRect(a+1.6,b+.6,1.4,1.2)})})}
function v9Tree(cs,tr,o){o=o||{};return mk(40,58,x=>{
 x.fillStyle='rgba(0,0,0,.3)';x.beginPath();x.ellipse(20,54.5,15,4.2,0,0,7);x.fill();
 if(o.roots){x.fillStyle=v9s(tr,-.25);[1,-1].forEach(d=>{x.beginPath();x.moveTo(20+d*3,46);x.quadraticCurveTo(20+d*6,52,20+d*11,55);x.lineTo(20+d*5,55);x.quadraticCurveTo(20+d*3,52,20+d*1.5,50);x.closePath();x.fill()})}
 const tg=x.createLinearGradient(15,0,25,0);tg.addColorStop(0,v9s(tr,.12));tg.addColorStop(.55,tr);tg.addColorStop(1,v9s(tr,-.5));
 x.fillStyle=tg;x.beginPath();x.moveTo(15,55);x.quadraticCurveTo(17.5,48,17.5,36);x.lineTo(22.5,36);x.quadraticCurveTo(22.5,48,25,55);x.closePath();x.fill();
 x.strokeStyle='rgba(0,0,0,.22)';x.lineWidth=.8;for(let i=0;i<3;i++){x.beginPath();x.moveTo(18.4+i*1.5,37);x.quadraticCurveTo(18+i*1.8,46,17.4+i*2.4,54);x.stroke()}
 if(o.round){
  const B=[[20,10,8],[12,17,9],[28,17,9],[20,21,12],[10,28,8],[30,28,8],[20,32,10]];
  B.forEach(([a,b,r])=>{x.fillStyle=cs[0];x.beginPath();x.arc(a,b,r,0,7);x.fill()});
  B.forEach(([a,b,r])=>{const g=x.createRadialGradient(a-r*.35,b-r*.4,r*.1,a,b,r);g.addColorStop(0,cs[2]);g.addColorStop(.55,cs[1]);g.addColorStop(1,cs[0]);x.fillStyle=g;x.beginPath();x.arc(a-.5,b-.8,r*.92,0,7);x.fill()});
  x.fillStyle=v9a(cs[2],.55);[[14,12],[24,14],[18,22],[9,26],[27,25],[20,30],[16,33]].forEach(([a,b])=>{x.beginPath();x.arc(a,b,1.4,0,7);x.fill()});
  x.strokeStyle='rgba(0,0,0,.2)';x.lineWidth=1;x.beginPath();x.arc(20,28,16,.25,2.9);x.stroke()
 }else{
  [[47,17,17],[39,15,16],[31,12.5,15],[23,10,14],[15,7,13]].forEach(([yb,w,h])=>{
   const gr=x.createLinearGradient(20-w,0,20+w,0);gr.addColorStop(0,cs[2]);gr.addColorStop(.4,cs[1]);gr.addColorStop(1,cs[0]);
   x.beginPath();x.moveTo(20,yb-h);x.quadraticCurveTo(20+w*.3,yb-h*.55,20+w,yb-1);const n=4;for(let k=1;k<=n;k++){x.lineTo(20+w-2*w*(k-.5)/n,yb+2.5);x.lineTo(20+w-2*w*k/n,yb-1)}x.quadraticCurveTo(20-w*.3,yb-h*.55,20,yb-h);x.closePath();
   x.fillStyle=gr;x.fill();x.strokeStyle='rgba(0,0,0,.22)';x.lineWidth=1;x.stroke();
   x.strokeStyle=v9a(cs[2],.55);x.beginPath();x.moveTo(20,yb-h+1);x.quadraticCurveTo(20-w*.3+1,yb-h*.55,20-w+2,yb-2);x.stroke();
   if(o.cap){x.fillStyle=o.cap;x.beginPath();x.moveTo(20,yb-h);x.quadraticCurveTo(20+w*.2,yb-h*.8,20+w*.55,yb-h*.45);x.lineTo(20+w*.3,yb-h*.38);x.lineTo(20,yb-h*.45);x.lineTo(20-w*.3,yb-h*.36);x.lineTo(20-w*.55,yb-h*.45);x.quadraticCurveTo(20-w*.2,yb-h*.8,20,yb-h);x.closePath();x.fill()}})
 }
 if(o.moss){x.strokeStyle=o.moss;x.lineWidth=1.6;for(let i=0;i<7;i++){const a=7+i*4.3;x.beginPath();x.moveTo(a,30+(i%3)*5);x.quadraticCurveTo(a+(i%2?2:-2),36+(i%3)*5,a,41+(i%2)*4);x.stroke()}}
})}
function v9Bush(){return mk(32,26,x=>{
 x.fillStyle='rgba(0,0,0,.28)';x.beginPath();x.ellipse(16,22.5,13,3.6,0,0,7);x.fill();
 const B=[[16,15,10],[8,16,7],[24,16,7],[12,10,7],[21,10,7]];
 B.forEach(([a,b,r])=>{const g=x.createRadialGradient(a-r*.3,b-r*.4,1,a,b,r);g.addColorStop(0,'#5fbd4c');g.addColorStop(.6,'#2f7d2a');g.addColorStop(1,'#1d5a1f');x.fillStyle=g;x.beginPath();x.arc(a,b,r,0,7);x.fill()});
 [[9,11],[18,8],[21,16],[12,18],[25,12],[15,14]].forEach(([a,b])=>{x.fillStyle='#a8162a';x.beginPath();x.arc(a,b,2.4,0,7);x.fill();x.fillStyle='#ef3a4c';x.beginPath();x.arc(a-.3,b-.3,1.9,0,7);x.fill();x.fillStyle='rgba(255,255,255,.85)';x.fillRect(a-1,b-1.2,.9,.9)})})}
function v9Ground(base,seed,kind){return mk(32,32,x=>{
 const r=k=>hs(seed*13.7+k*7.31,seed*3.1+k*1.93),b0=v9c(base),green=b0[1]>b0[0]&&b0[1]>b0[2];
 x.fillStyle=base;x.fillRect(0,0,32,32);
 for(let i=0;i<5;i++){const bx=6+r(i)*20,by=6+r(i+9)*20,br=5+r(i+4)*6,g=x.createRadialGradient(bx,by,1,bx,by,br);g.addColorStop(0,i%2?'rgba(0,0,0,.14)':'rgba(255,255,255,.12)');g.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=g;x.fillRect(bx-br,by-br,br*2,br*2)}
 const d=v9s(base,-.28),l=v9s(base,.28);
 if(green){for(let i=0;i<14;i++){const a=2+r(i+20)*28,b=4+r(i+40)*26,h=2.5+r(i+60)*3.5,lean=(r(i+80)-.5)*3;x.strokeStyle=i%3?d:l;x.lineWidth=1;x.beginPath();x.moveTo(a,b);x.quadraticCurveTo(a+lean*.4,b-h*.6,a+lean,b-h);x.stroke()}
  if(seed%4==3){[[6,8],[22,20],[13,26]].forEach(([a,b],i)=>{x.fillStyle=i%2?'#ffe066':'#fff';x.fillRect(a,b,1.6,1.6)})}}
 else{for(let i=0;i<10;i++){const a=2+r(i+20)*28,b=2+r(i+40)*28,w=1+r(i+60)*2;x.fillStyle=i%2?d:l;x.globalAlpha=.7;x.beginPath();x.ellipse(a,b,w,w*.7,0,0,7);x.fill();x.globalAlpha=1}}
 if(kind=='path'){for(let i=0;i<5;i++){const a=3+r(i+100)*26,b=3+r(i+120)*26;x.fillStyle=v9s(base,.2);x.beginPath();x.ellipse(a,b,2.2,1.5,0,0,7);x.fill();x.fillStyle='rgba(0,0,0,.25)';x.fillRect(a-2,b+1,4,.8)}}
 if(kind=='sand'){x.strokeStyle='rgba(255,255,255,.2)';x.lineWidth=1;x.beginPath();x.moveTo(2,10+r(7)*10);x.quadraticCurveTo(12,6+r(8)*8,30,12+r(9)*10);x.stroke()}
})}
const wall=(t,f,l)=>mk(32,44,x=>{
 const stone=l=='#555560',metal=l=='#3e4b5e';
 const fg=x.createLinearGradient(0,12,0,44);fg.addColorStop(0,v9s(f,.14));fg.addColorStop(1,v9s(f,-.3));x.fillStyle=fg;x.fillRect(0,12,32,32);
 if(stone){for(let r=0;r<4;r++){const y=13+r*7.5,off=r%2?8:0;for(let c=-1;c<3;c++){const bx=c*16+off,gg=x.createLinearGradient(0,y,0,y+7);gg.addColorStop(0,v9s(f,.22));gg.addColorStop(1,v9s(f,-.12));x.fillStyle=gg;v9rr(x,bx+.5,y+.5,15,6.5,1.5);x.fill()}}x.fillStyle=v9a(l,.6);for(let r=0;r<4;r++)x.fillRect(0,12.5+r*7.5,32,.8)}
 else if(metal){for(let c=0;c<2;c++){const bx=c*16,gg=x.createLinearGradient(bx,0,bx+16,0);gg.addColorStop(0,v9s(f,.25));gg.addColorStop(1,v9s(f,-.1));x.fillStyle=gg;x.fillRect(bx+.5,13,15,28);x.strokeStyle='rgba(0,0,0,.4)';x.lineWidth=1;x.strokeRect(bx+.5,13.5,15,27);x.fillStyle='rgba(255,255,255,.55)';[[3,16],[13,16],[3,37],[13,37]].forEach(([a,b])=>x.fillRect(bx+a,b,1.4,1.4))}}
 else{for(let r=0;r<4;r++){const y=12.5+r*7.8,gg=x.createLinearGradient(0,y,0,y+7.8);gg.addColorStop(0,v9s(f,.35));gg.addColorStop(.35,v9s(f,.05));gg.addColorStop(1,v9s(f,-.4));x.fillStyle=gg;v9rr(x,0,y,32,7.4,3);x.fill();x.fillStyle='rgba(0,0,0,.18)';x.beginPath();x.ellipse(5+r*7+(r%2)*5,y+4,1.6,1,0,0,7);x.fill()}}
 const cg=x.createLinearGradient(0,0,0,14);cg.addColorStop(0,v9s(t,.25));cg.addColorStop(1,t);x.fillStyle=cg;x.fillRect(0,0,32,14);
 x.fillStyle='rgba(0,0,0,.14)';for(let i=1;i<4;i++)x.fillRect(0,i*3.4,32,1);
 x.fillStyle='rgba(255,255,255,.3)';x.fillRect(0,0,32,1.6);
 x.fillStyle='rgba(0,0,0,.35)';x.fillRect(0,12,32,2);x.fillStyle='rgba(0,0,0,.3)';x.fillRect(0,40,32,4)});
const chest=(c1,c2)=>mk(32,32,x=>{
 x.fillStyle='rgba(0,0,0,.28)';x.beginPath();x.ellipse(16,28,13,3.6,0,0,7);x.fill();
 const bg=x.createLinearGradient(0,14,0,28);bg.addColorStop(0,v9s(c2,.15));bg.addColorStop(1,v9s(c2,-.35));x.fillStyle=bg;v9rr(x,4,13,24,15,2);x.fill();
 const lg=x.createLinearGradient(0,5,0,15);lg.addColorStop(0,v9s(c1,.3));lg.addColorStop(1,c1);x.fillStyle=lg;x.beginPath();x.moveTo(4,14);x.quadraticCurveTo(4,5,16,5);x.quadraticCurveTo(28,5,28,14);x.closePath();x.fill();
 x.fillStyle='#3a3f48';x.fillRect(4,13,24,2);x.fillRect(8,6,2.4,22);x.fillRect(21.6,6,2.4,22);
 x.fillStyle='rgba(255,255,255,.35)';x.fillRect(5,7,3,1);
 const kg=x.createLinearGradient(13,12,19,19);kg.addColorStop(0,'#fff0a0');kg.addColorStop(1,'#c8982a');x.fillStyle=kg;v9rr(x,13,12.5,6,6.5,1);x.fill();x.fillStyle='#4a3410';x.fillRect(15.4,14.5,1.2,2.6)});
const bed=mk(32,34,x=>{
 x.fillStyle='rgba(0,0,0,.25)';x.beginPath();x.ellipse(16,31,13,3,0,0,7);x.fill();
 const fg=x.createLinearGradient(0,6,0,32);fg.addColorStop(0,'#7a5230');fg.addColorStop(1,'#4a2e14');x.fillStyle=fg;v9rr(x,2,6,28,26,2);x.fill();
 const bl=x.createLinearGradient(0,14,0,30);bl.addColorStop(0,'#e25a5a');bl.addColorStop(1,'#a02a2a');x.fillStyle=bl;v9rr(x,4,14,24,16,2);x.fill();
 x.strokeStyle='rgba(0,0,0,.2)';x.lineWidth=1;for(let i=0;i<3;i++){x.beginPath();x.moveTo(6,19+i*4);x.quadraticCurveTo(16,21+i*4,26,19+i*4);x.stroke()}
 const pg=x.createLinearGradient(0,8,0,15);pg.addColorStop(0,'#ffffff');pg.addColorStop(1,'#d9d9e4');x.fillStyle=pg;v9rr(x,5,8,22,7,3);x.fill();x.fillStyle='#8a5a30';x.fillRect(2,6,28,2)});
const door=mk(32,44,x=>{
 const fg=x.createLinearGradient(0,12,0,44);fg.addColorStop(0,'#8a5a30');fg.addColorStop(1,'#4a2e14');x.fillStyle=fg;x.fillRect(0,12,32,32);
 const cg=x.createLinearGradient(0,0,0,14);cg.addColorStop(0,'#d09a5c');cg.addColorStop(1,'#b07a46');x.fillStyle=cg;x.fillRect(0,0,32,14);x.fillStyle='rgba(0,0,0,.35)';x.fillRect(0,12,32,2);
 x.fillStyle='#2e1a0a';v9rr(x,4,16,24,28,2);x.fill();
 const dg=x.createLinearGradient(6,0,26,0);dg.addColorStop(0,'#8a5a2c');dg.addColorStop(.5,'#a8743a');dg.addColorStop(1,'#6b3d18');x.fillStyle=dg;x.fillRect(6,18,20,26);
 x.fillStyle='rgba(0,0,0,.3)';[11,16,21].forEach(a=>x.fillRect(a,18,1,26));
 x.fillStyle='#2a2d34';x.fillRect(6,22,20,2.4);x.fillRect(6,36,20,2.4);x.fillStyle='rgba(255,255,255,.3)';x.fillRect(6,22,20,.7);
 const kn=x.createRadialGradient(22,32,.5,22,32,3);kn.addColorStop(0,'#fff0a0');kn.addColorStop(1,'#b8861e');x.fillStyle=kn;x.beginPath();x.arc(22,32,2.4,0,7);x.fill();
 x.fillStyle='rgba(0,0,0,.35)';x.fillRect(0,40,32,4)});

const tree=v=>v9Tree(v?['#235f20','#2f7d2a','#58b048']:['#1f5a1c','#2a7326','#4aae40'],'#5a3a1c');
const rock=(fe)=>v9Rock('#7d7d86','#a6a6ae',null,fe);
const bush=v9Bush();
const sun=mk(22,42,x=>{rc(x,'#3a8a2a',10,16,3,26);rc(x,'#3a8a2a',5,28,6,3);for(let a=0;a<12;a++){x.fillStyle='#f6b81c';x.beginPath();x.ellipse(11+Math.cos(a/12*6.28)*7,10+Math.sin(a/12*6.28)*7,3.6,2.2,a/12*6.28,0,7);x.fill()}x.fillStyle='#5a3414';x.beginPath();x.arc(11,10,5,0,7);x.fill()});




const bench=mk(32,34,x=>{sh(x,[16,14],30);rc(x,'#5a3a1c',3,24,4,8);rc(x,'#5a3a1c',25,24,4,8);rc(x,'#a9743e',1,10,30,15);rc(x,'#c89458',1,10,30,4);rc(x,'#9aa',8,6,10,3);rc(x,'#6b4423',20,4,3,8)});
const fence=mk(32,30,x=>{[2,14,26].forEach(a=>rc(x,'#8a5a2c',a,6,5,22));rc(x,'#a9743e',0,11,32,4);rc(x,'#a9743e',0,19,32,4)});
const tower=mk(36,76,x=>{sh(x,[18,15],72);rc(x,'#6b4423',4,28,4,44);rc(x,'#6b4423',28,28,4,44);rc(x,'#a9743e',2,22,32,8);rc(x,'#7a4a26',2,10,32,13);rc(x,'#b07a46',0,6,36,6);rc(x,'#4a2a10',10,14,6,8);rc(x,'#4a2a10',22,14,6,8)});
const SPR={1:[tree(0),tree(1)],2:[rock()],3:[rock(1)],4:[bush],5:[sun],7:[wall('#b07a46','#7a4a26','#5a3418')],8:[door],9:[chest('#a9743e','#7a4a26')],11:[bed],12:[bench],13:[fence],14:[wall('#b4b4bc','#80808a','#555560')],15:[tower],16:[chest('#f2c22c','#c08a1c')]};
SPR[17]=[mk(32,32,x=>{rc(x,'#5a4630',3,18,26,10);for(let a=0;a<4;a++){x.fillStyle='#c8ced6';x.beginPath();x.moveTo(5+a*7,22);x.lineTo(8+a*7,8+(a%2)*3);x.lineTo(11+a*7,22);x.fill();x.fillStyle='#8a929c';x.beginPath();x.moveTo(8+a*7,8+(a%2)*3);x.lineTo(11+a*7,22);x.lineTo(8+a*7,22);x.fill()}rc(x,'#3a2a18',3,26,26,3)})];
const GS={1:[0,1].map(v=>mk(32,32,x=>{rc(x,v?'#e3c987':'#dfc380',0,0,32,32);for(let i=0;i<8;i++)rc(x,'#c9ad6a',RI(0,30),RI(0,30),2,2)})),2:[0,1,2,3].map(v=>mk(32,32,x=>{rc(x,['#4e9a2e','#53a031','#4a9229','#559c33'][v],0,0,32,32);for(let i=0;i<6;i++)rc(x,'#438626',RI(0,28),RI(0,28),3,2);if(v>1){for(let i=0;i<2;i++){const a=RI(2,26),b=RI(4,26);rc(x,'#3b7a20',a,b,2,5);rc(x,'#3b7a20',a+3,b+1,2,4)}}})),3:[0,1].map(v=>mk(32,32,x=>{rc(x,v?'#8a5a2c':'#935f30',0,0,32,32);for(let i=0;i<9;i++)rc(x,'#744a22',RI(0,30),RI(0,30),3,2)}))};
const FL=mk(32,32,x=>{rc(x,'#a46c3e',0,0,32,32);for(let i=0;i<4;i++){rc(x,'#7a4a26',0,i*8,32,1);rc(x,'#8a5a30',(i*11)%28,i*8+1,1,7)}});
// state
const p={x:HOME.x,y:HOME.y+30,hp:100,en:100,hu:80,th:85,d:0,ph:0,mv:0,atk:0,cd:0,pl:1},
inv={wood:5,stone:2,iron:0,fiber:0,meat:0,cooked:0,berry:3,axe:0,ssword:0,isword:0,isw2:0,isw3:0,iaxe:0,med:0},chestInv={wood:0,stone:0,iron:0,fiber:0,berry:0,meat:0,cooked:0,med:0},
st={wood:0,kill:0,iron:0,brute:0,stone:0,berry:0,fiber:0,meat:0},keys={};let t=0,sel=0,build=null,started=0,lv=1,rain=0,rainT=60,raid={done:0},flash=0,pile=null,sleeping=0;
const en=[],an=[],pa=[],ft=[],tw=[],lights=[];let camx=0,camy=0;
const dmgW=()=>[{d:4,g:.5,l:0},{d:6+(inv.iaxe?4:0),g:3+(inv.iaxe?2:0),l:10,c:inv.iaxe?'#c8d0d8':'#8a8a94',a:1},{d:12,g:1.5,l:16,c:'#b0b0b8'},{d:22+(inv.isw2?9:0)+(inv.isw3?10:0)+(inv.isw4?14:0)+(inv.isw5?18:0),g:1.5,l:20,c:inv.isw5?'#ff6a3a':inv.isw4?'#b070ff':inv.isw3?'#9fd0ff':'#dfe6ee'}];
const NPCS=[{n:'Pak Tarno',pal:{s:'#d09a70',sh:'#c06a3a',p:'#5a4a30',h:'#6a4a2a',hat:1},hs:HS[0]},{n:'Bu Sari',pal:{s:'#e0b088',sh:'#3a9a6a',p:'#6a3a5a',h:'#1a1010'},hs:HS[1]},{n:'Dimas',pal:{s:'#c8946a',sh:'#8a4a2a',p:'#2a3a2a',h:'#3a2a1a',hat:1},hs:HS[2]}].map(n=>({...n,x:n.hs.front.x,y:n.hs.front.y,d:0,ph:0,mv:0,pl:1,st:'out',wp:[],w:R(0,2)}));
function npcUpd(n,dt){const s=n.hs,h=hr(),nt=h>=19||h<6.5;if(nt&&n.st!='in'&&n.st!='goin'){n.st='goin';n.wp=rt(n,[s.front,s.door,s.in])}if(!nt&&(n.st=='in'||n.st=='goin')){n.st='goout';n.wp=rt(n,[s.door,s.front])}n.mv=0;{const di=Math.floor(s.door.y/T)*N+Math.floor(s.door.x/T);if(n.wp.length&&Math.hypot(n.x-s.door.x,n.y-s.door.y)<46)openDoor(di,2.5)}
if(n.wp.length){const q=n.wp[0],dx=q.x-n.x,dy=q.y-n.y,l=Math.hypot(dx,dy);if(l<4){n.wp.shift();if(!n.wp.length)n.st=n.st=='goin'?'in':'out'}else{const sp=(n.st=='out'?32:44)*dt,m=mv(n,dx/l*sp,dy/l*sp,5);n.mv=1;n.ph+=sp*.2;n.d=Math.abs(dx)>Math.abs(dy)?(dx<0?2:3):(dy<0?1:0);if(!m){n.sk=(n.sk||0)+dt;if(n.sk>.7)stuck(n,q)}else n.sk=0}}
else if(n.st=='out'){n.w-=dt;if(n.w<=0){n.w=R(2,5);n.wp=rt(n,[{x:R(s.yx0,s.yx1),y:R(s.yy0,s.yy1)}])}}else n.d=0}
const QS=[{t:'Kumpulkan 30 kayu',k:'wood',n:30,r:{stone:10,berry:5}},{t:'Kalahkan 5 musuh',k:'kill',n:5,r:{iron:5,meat:3}},{t:'Kumpulkan 10 bijih besi',k:'iron',n:10,r:{stone:20,fiber:5}},{t:'Kalahkan 1 Brute',k:'brute',n:1,r:{iron:20}},{t:'Kumpulkan 25 batu',k:'stone',n:25,r:{wood:25,fiber:8}},{t:'Kalahkan 15 musuh',k:'kill',n:15,r:{iron:15,stone:15}},{t:'Kalahkan 3 Brute',k:'brute',n:3,r:{iron:30,stone:20}}];let qi=0,qb=0;
for(let n=0;n<380;n++){const x=RI(5,N-6),y=RI(5,N-6);if(g[y*N+x]==2&&!o[y*N+x]&&!fl[y*N+x]&&Math.hypot(x-C,y-C)>16){const dr=Math.random()<.3;an.push({x:x*T+16,y:y*N*0+y*T+16,dr,hp:dr?24:5,d:0,ph:0,tx:0,ty:0,w:0,mv:0,fl:0})}}
// minimap
const mc=document.createElement('canvas');mc.width=mc.height=N;const mx=mc.getContext('2d'),MC=['#2b64b0','#e0c27a','#3f8f2c','#8a5a2c'],mm=$('mm').getContext('2d');mm.imageSmoothingEnabled=false;
function pm(x,y){const i=y*N+x;if(!ex[i])return;const k=o[i];mx.fillStyle=k==1?'#1f5a1b':k==2||k==3?'#8a8a90':k==4?'#d94a2a':k>=7&&k<=15?'#6b4a2a':(g[i]==2&&bm[i]?BMC[bm[i]]:MC[g[i]]);mx.fillRect(x,y,1,1)}
function explore(){const a=Math.floor(p.x/T),b=Math.floor(p.y/T);for(let y=b-9;y<=b+9;y++)for(let x=a-9;x<=a+9;x++){if(x<0||y<0||x>=N||y>=N||(x-a)**2+(y-b)**2>81)continue;const i=y*N+x;if(!ex[i]){ex[i]=1;pm(x,y)}}}
// helpers
const blk=(x,y,pl)=>{const tx=Math.floor(x/T),ty=Math.floor(y/T);if(tx<0||ty<0||tx>=N||ty>=N)return 1;const i=ty*N+tx;if(!g[i]){if(o[i]==47)return 0;return pl===7?(seaOK(i)?0:1):1}const k=o[i];if(k==8)return(DR.get(i)||{v:0}).v>.6?0:1;return SOL.has(k)};
// ---- laut lepas vs danau/sungai: rakit hanya boleh berlayar di laut yang tersambung ke tepi peta ----
var SEA=null;
function seaMap(){if(SEA)return SEA;SEA=new Uint8Array(N*N);const q=[];
 for(let y=0;y<N;y++)for(let x=0;x<N;x++)if(x==0||y==0||x==N-1||y==N-1){const j=y*N+x;if(!g[j]&&!rv[j]){SEA[j]=1;q.push(j)}}
 while(q.length){const c=q.pop(),x=c%N,y=(c/N)|0;for(let k=0;k<4;k++){const nx=x+(k==0?1:k==1?-1:0),ny=y+(k==2?1:k==3?-1:0);if(nx<0||ny<0||nx>=N||ny>=N)continue;const nj=ny*N+nx;if(!SEA[nj]&&!g[nj]&&!rv[nj]){SEA[nj]=1;q.push(nj)}}}
 return SEA}
function seaOK(i){return seaMap()[i]==1}
const bx=(x,y,r,pl)=>blk(x-r,y,pl)||blk(x+r,y,pl)||blk(x-r,y-6,pl)||blk(x+r,y-6,pl);
function mv(e,dx,dy,r=6){let moved=0;if(!bx(e.x+dx,e.y,r,e.pl)){e.x+=dx;moved=1}if(!bx(e.x,e.y+dy,r,e.pl)){e.y+=dy;moved=1}return moved}
const DX=[0,0,-1,1],DY=[1,-1,0,0],HS_=25;
const hr=()=>(8+t/HS_)%24,night=()=>{const h=hr();return h>=18||h<6};
function msg(s,ms=2600){const m=$('msg');m.textContent=s;m.style.opacity=1;clearTimeout(msg.t);msg.t=setTimeout(()=>m.style.opacity=0,ms)}
const EM={wood:'🪵',stone:'🪨',iron:'🔩',fiber:'🌿',meat:'🥩',cooked:'🍖',berry:'🫐',med:'🩹'},cs=c=>Object.entries(c).map(([k,v])=>EM[k]+v).join(' '),can=c=>Object.entries(c).every(([k,v])=>inv[k]>=v),pay=c=>Object.entries(c).forEach(([k,v])=>inv[k]-=v);
const fx=(x,y,c,n=6)=>{for(let i=0;i<n;i++)pa.push({x,y,vx:R(-60,60),vy:R(-90,-20),l:.5,c})},tx_=(x,y,s,c='#fff')=>ft.push({x,y,s,l:1,c});
function front(){return[p.x+DX[p.d]*22,p.y-6+DY[p.d]*22]}
function add(k,n){inv[k]=(inv[k]||0)+n;if(k in st)st[k]+=n}

function place(){const[a,b]=front(),tx=Math.floor(a/T),ty=Math.floor(b/T),i=ty*N+tx;if(!g[i]||(o[i]&&build.k!='fl')){msg('Tidak bisa dibangun di sini');return}if(Math.abs(tx-Math.floor(p.x/T))+Math.abs(ty-Math.floor((p.y-6)/T))==0&&build.k!='fl'){msg('Mundur dulu');return}
 if(build.k=='fl'){if(fl[i]||o[i])return}if(!can(build.c)){msg('Bahan kurang');return}pay(build.c);if(build.k=='fl')fl[i]=2;else{S(tx,ty,build.k);if(build.k==15)tw.push(i)}pm(tx,ty);ss.built++;gainXp(2)}
const BL=[{n:'Lantai Kayu',k:'fl',c:{wood:2}},{n:'Dinding Kayu',k:7,c:{wood:4}},{n:'Pintu',k:8,c:{wood:3}},{n:'Peti Penyimpanan',k:9,c:{wood:8}},{n:'Api Unggun',k:10,c:{wood:6,stone:4}},{n:'Kasur',k:11,c:{wood:10,fiber:4}},{n:'Workbench',k:12,c:{wood:12,stone:5}},{n:'Menara Jaga',k:15,c:{wood:15,stone:10}},{n:'Pagar',k:13,c:{wood:2}},{n:'Dinding Batu',k:14,c:{stone:6,wood:2},bp:'batu'},{n:'Jebakan Duri',k:17,c:{wood:6,iron:2},bp:'jebakan'}];
const CR=[{n:'Kapak Kayu',c:{wood:5,stone:2},f:()=>inv.axe=1,h:()=>inv.axe},{n:'Pedang Batu',c:{stone:8,wood:3},b:1,f:()=>inv.ssword=1,h:()=>inv.ssword},{n:'Pedang Besi',c:{iron:10,wood:5},b:1,f:()=>inv.isword=1,h:()=>inv.isword},{n:'Pedang Besi II (upgrade)',c:{iron:15,stone:5},b:1,r:()=>inv.isword&&!inv.isw2,f:()=>inv.isw2=1,h:()=>inv.isw2},{n:'Kapak Besi (upgrade)',c:{iron:12,wood:6,stone:4},b:1,bp:'kapak',r:()=>inv.axe&&!inv.iaxe,f:()=>inv.iaxe=1,h:()=>inv.iaxe},{n:'Pedang Baja (upgrade)',c:{iron:25,stone:10},b:1,bp:'baja',r:()=>inv.isw2&&!inv.isw3,f:()=>inv.isw3=1,h:()=>inv.isw3},{n:'Perban (+35 HP)',c:{fiber:4,berry:2},bp:'perban',f:()=>{inv.med=(inv.med||0)+1},h:()=>0}];
function crLock(r){const a=r.bp&&!bpU[r.bp]?BP[r.bp].req:'',b=r.pre&&!r.pre.ok()?r.pre.t:'';return a&&b?a+' · '+b:a||b}
function nearK(k,r=5){const a=Math.floor(p.x/T),b=Math.floor(p.y/T);for(let y=b-r;y<=b+r;y++)for(let x=a-r;x<=a+r;x++)if(x>=0&&y>=0&&x<N&&y<N&&o[y*N+x]==k)return 1;return 0}
function panel(m){const P=$('pan');if(!m){P.style.display='none';P.dataset.m='';return}P.dataset.m=m;P.className='pn '+m;P.style.display='block';let h='';
 if(m=='c'){h='<h3>🔨 Crafting (C = tutup)</h3><small>Klik resep untuk membuatnya, bahan diambil dari tasmu. 🟢 bisa dibuat · 🔴 bahan kurang · ✔ sudah punya.<br>'+(nearK(12)?'Workbench terdeteksi ✔':'Pedang butuh Workbench di dekatmu (belum terdeteksi).')+'</small>';CR.forEach((r,i)=>h+=(r.bp&&!bpU[r.bp])?lockBtn(r):`<button onclick="cr(${i})">${r.h()?'✔ ':can(r.c)?'🟢 ':'🔴 '}${r.n} — ${cs(r.c)}</button>`)}
 else if(m=='h'){h=guideHTML()}else if(m=='i'){h=bagHTML()}else if(m=='k'){h=chestHTML()}else if(NP[m]){h=NP[m]()}else{h='<h3>🏠 Bangun (B = tutup)</h3><small>Klik bangunan → panel menutup → hadapkan karakter ke tanah kosong → tekan Spasi/Klik.</small>';BL.forEach((r,i)=>h+=(r.bp&&!bpU[r.bp])?lockBtn(r):`<button onclick="bd(${i})">${r.n} — ${cs(r.c)}</button>`);h+=`<button onclick="up()">⬆ Upgrade rumah: ${lv==1?'Stone House ('+cs({stone:70})+')':lv==2?'Fortress ('+cs({stone:110,iron:60})+')':'Level maks'}</button>`}
 P.innerHTML=sH(h)}
window.cr=i=>{const r=CR[i];if(r.x)return;if(r.bp&&!bpU[r.bp]){msg('Blueprint belum terbuka');return}if(r.h&&r.h()&&r.r){msg('Sudah punya');return}if(r.pre&&!r.pre.ok()){msg('🔒 '+r.pre.t,3600);return}if(r.r&&!r.r()){msg('Belum bisa');return}if(r.b&&!nearK(12)){msg('Dekati Workbench');return}if(!can(r.c)){msg('Bahan kurang');return}pay(r.c);r.f();ss.craft++;gainXp(6);msg(r.n+' dibuat!');panel('c')};
window.bd=i=>{if(BL[i].bp&&!bpU[BL[i].bp])return;build=BL[i];panel(null);msg('Arahkan & tekan Spasi/Klik untuk menaruh '+build.n+' (Esc batal)')};
window.up=()=>{const c=lv==1?{stone:70}:lv==2?{stone:110,iron:60}:null;if(!c||!can(c)){msg('Bahan kurang');return}pay(c);lv++;for(let i=0;i<N*N;i++)if(o[i]==7||o[i]==14){o[i]=14;oh[i]=lv==2?70:150;pm(i%N,Math.floor(i/N))}msg(lv==2?'Rumah Batu (Level 2)!':'Benteng (Level 3)!');panel('b')};
function eat(){if(p.hu>=99){msg('Kamu belum lapar');return}if(inv.cooked){tx_(p.x,p.y-44,'Nyam! 🍖','#fc8');inv.cooked--;p.hu=Math.min(100,p.hu+38);p.hp=Math.min(MH(),p.hp+6)}else if(inv.berry){inv.berry--;p.hu=Math.min(100,p.hu+12);p.th=Math.min(100,p.th+6)}else if(inv.meat){inv.meat--;p.hu=Math.min(100,p.hu+16);p.hp-=3;msg('Daging mentah kurang sehat — masak dulu')}else msg('Tidak ada makanan')}

function spawn(kind,tgt){const K={w:{hp:34,sp:42,dm:7,sc:1,wd:2,pal:{s:'#7fa86a',sh:'#5a4a6a',p:'#3a3a4a',h:0}},r:{hp:26,sp:98,dm:6,sc:.95,wd:3,pal:{s:'#a8c48a',sh:'#a03030',p:'#3a2a2a',h:0}},b:{hp:150,sp:36,dm:20,sc:1.5,wd:18,pal:{s:'#6a8a5a',sh:'#4a3a2a',p:'#2a2a2a',h:0}},...EK}[kind];
 for(let n=0;n<8;n++){const a=R(0,6.28),d=R(380,520),bx0=tgt?HOME:p,x=bx0.x+Math.cos(a)*d,y=bx0.y+Math.sin(a)*d;if(!bx(x,y,8,0)){en.push({...K,kind,x,y,d:0,ph:R(0,6),hp:K.hp,mhp:K.hp,tg:tgt,cd:0,fl:0,wt:0,wx:x,wy:y});return}}}
function raidStart(){const n=Math.min(10,3+Math.floor((8+t/HS_)/24)*2);for(let i=0;i<n;i++)spawn(Math.random()<.15?'b':Math.random()<.4?'r':'w',1);msg('⚠ SERANGAN MALAM! Pertahankan markas!',4000)}
// update
function update(dt){t+=dt;const h=hr(),nt=night();
 if(sleeping>0){sleeping-=dt;if(sleeping<=0){sleeping=0;p.en=100;p.hp=Math.min(MH(),p.hp+25);if(nt){t+=((30-h)%24)*HS_;en.length=0}msg('Kamu tidur nyenyak 💤')}return}
 if(h>=20&&h<21&&!raid.done){raid.done=1;if(Math.random()<.75)raidStart()}if(h>=10&&h<18)raid.done=0;
 rainT-=dt;if(rainT<=0){rain=!rain;rainT=rain?R(30,60):R(80,200)}
 let ix=(keys.d||keys.arrowright?1:0)-(keys.a||keys.arrowleft?1:0),iy=(keys.s||keys.arrowdown?1:0)-(keys.w||keys.arrowup?1:0);
 const run=keys.shift&&p.en>5&&(ix||iy);p.mv=ix||iy;
 if(p.mv){const l=Math.hypot(ix,iy),sp=(run?150:88)*(1+.05*skl.spd);ix/=l;iy/=l;mv(p,ix*sp*dt,iy*sp*dt);if(Math.abs(ix)>Math.abs(iy))p.d=ix<0?2:3;else p.d=iy<0?1:0;p.ph+=sp*dt*.09;p.en-=(run?6:.12)*dt}
 else p.en=Math.min(100,p.en+(p.hu>20&&p.th>20?3.2:.5)*dt);
 p.hu=Math.max(0,p.hu-.3*dt);p.th=Math.max(0,p.th-.42*dt);
 if(p.hu<=0)p.hp-=1.2*dt;if(p.th<=0){p.en=Math.max(0,p.en-2*dt);p.hp-=.6*dt}
 if(p.hu>50&&p.th>50&&p.hp<MH())p.hp=Math.min(MH(),p.hp+.8*dt);p.en=Math.max(0,Math.min(100,p.en));
 p.cd-=dt;if(p.atk>0){p.atk+=dt;if(p.atk>.28)p.atk=0}if(keys[' ']||keys.mouse)attack();
 if(flash>0)flash-=dt;
 // enemies
 const dkp=night();if(!dkp&&h>7&&h<17)en.forEach(e=>{if(!shade(e))e.hp-=6*dt});
 if(dkp&&en.length<14&&Math.random()<dt*(h>=21||h<5?.25:.1)){const r=Math.random();spawn(h>=21||h<5?(r<.14?'b':r<.45?'r':'w'):(r<.2?'r':'w'))}
 for(let i=en.length-1;i>=0;i--){const e=en[i];e.fl-=dt;e.cd-=dt;{const ti_=Math.floor(e.y/T)*N+Math.floor(e.x/T);if(o[ti_]==17){e.hp-=16*dt;e.fl=Math.max(e.fl,.06);oh[ti_]-=dt*1.1;if(Math.random()<dt*8)fx(e.x,e.y-6,'#c8ced6',2);if(oh[ti_]<=0){o[ti_]=0;pm(ti_%N,Math.floor(ti_/N));msg('Jebakan rusak')}}}
  if(e.hp<=0){st.kill++;gainXp(e.kind=='b'?25:5);eDrop(e);if(e.kind=='b')st.brute++;if(Math.random()<.3){const k=Math.random()<.5?'iron':'fiber';add(k,1);tx_(e.x,e.y-30,'+1 '+k,'#fc8')}en.splice(i,1);continue}
  if(!e.sg&&Math.hypot(e.x-p.x,e.y-p.y)>900){en.splice(i,1);continue}
  const dp=Math.hypot(p.x-e.x,p.y-e.y),ag=(e.kind=='r'?330:230)*(dkp?1.4:1);let tx=e.wx,ty=e.wy;
  if(dp<ag){tx=p.x;ty=p.y}else if(e.tg){tx=HOME.x;ty=HOME.y}else{e.wt-=dt;if(e.wt<=0){e.wt=R(2,5);e.wx=e.x+R(-120,120);e.wy=e.y+R(-120,120)}}
  const dx=tx-e.x,dy=ty-e.y,dl=Math.hypot(dx,dy)||1;
  if(dl>(dp<ag?24*e.sc:10)){const sp=e.sp*dt,nv=navStep(e,tx,ty,sp,7*e.sc,dt,1),m=nv.m,ux=nv.ux,uy=nv.uy;e.ph+=e.sp*dt*.1;if(Math.abs(ux)>Math.abs(uy))e.d=ux<0?2:3;else e.d=uy<0?1:0;
   if(!m||true){const ax=e.x+ux*16,ay=e.y-4+uy*16,ti=Math.floor(ay/T)*N+Math.floor(ax/T),k=o[ti];if(BLD.has(k)&&e.cd<=0&&(!m||dp>=ag||true)&&Math.hypot(e.x-(Math.floor(ax/T)*T+16),e.y-(Math.floor(ay/T)*T+16))<40){e.cd=1;e.at=.001;e.pend=0;bHit(ti,e.wd,k);if(oh[ti]<=0){bBreak(ti,k);o[ti]=0;pm(ti%N,Math.floor(ti/N));msg('💥 Bangunan hancur!\n'+bName(k)+' roboh diserang zombie')}}}}
  else if(dp<30*e.sc&&e.cd<=0){e.cd=1;e.at=.001;e.pend=1;e.d=Math.abs(p.x-e.x)>Math.abs(p.y-e.y)?(p.x<e.x?2:3):(p.y<e.y?1:0)}
  if(e.at>0){e.at+=dt;if(e.at>.18&&e.pend){e.pend=0;if(Math.hypot(p.x-e.x,p.y-e.y)<38*e.sc){p.hp-=e.dm;flash=.25;tx_(p.x,p.y-40,'-'+e.dm,'#f55');hitFx(e)}}if(e.at>.4)e.at=0}}
 // towers
 towerUpd(dt);
 // animals
 for(let i=an.length-1;i>=0;i--){const a=an[i];a.fl-=dt;if(a.hp<=0){const n=a.dr?3:1;add('meat',n);tx_(a.x,a.y-20,'+'+n+' daging','#f99');an.splice(i,1);continue}
  const dp=Math.hypot(p.x-a.x,p.y-a.y);let dx=0,dy=0;a.w-=dt;if(dp<110){dx=a.x-p.x;dy=a.y-p.y;a.w=0}else if(a.w<=0){a.w=R(1,4);a.tx=R(-1,1);a.ty=R(-1,1);if(Math.random()<.5)a.tx=a.ty=0}else{dx=a.tx;dy=a.ty}
  const l=Math.hypot(dx,dy);a.mv=l>.01;if(a.mv){const sp=(dp<110?(a.dr?110:130):38)*dt,nv=navStep(a,a.x+dx/l*72,a.y+dy/l*72,sp,5,dt,0);a.ph+=sp*.3;a.d=nv.ux<0?2:3}}
 // npc
 NPCS.forEach(n=>npcUpd(n,dt));doorsUpd(dt);
 
 if(p.hp<=0)die();
 for(let i=pa.length-1;i>=0;i--){const q=pa[i];q.l-=dt;q.x+=q.vx*dt;q.y+=q.vy*dt;q.vy+=200*dt;if(q.l<=0)pa.splice(i,1)}for(let i=ft.length-1;i>=0;i--){ft[i].l-=dt;ft[i].y-=22*dt;if(ft[i].l<=0)ft.splice(i,1)}
 explore();metaUpd(dt)}
function die(){const d={};Object.keys(inv).forEach(k=>{if(k.length>6||['axe','ssword','isword','isw2','isw3','iaxe'].includes(k))return;const n=Math.floor(inv[k]/2);if(n){d[k]=n;inv[k]-=n}});pile={x:p.x,y:p.y,inv:d};p.hp=60;p.en=60;p.hu=Math.max(p.hu,50);p.th=Math.max(p.th,50);p.x=HOME.x;p.y=HOME.y+30;en.length=0;msg('Kamu mati! Separuh barang jatuh di lokasi kematian (E untuk ambil)',4000)}
// draw characters
function chOld(x,y,d,ph,mvv,pal,sc,atk,wp,zb,fl){cx.save();cx.translate(Math.round(x),Math.round(y));cx.scale(sc,sc);cx.fillStyle='rgba(0,0,0,.28)';cx.beginPath();cx.ellipse(0,1,9,4,0,0,7);cx.fill();
 const sw=mvv?Math.sin(ph)*4:0,bob=mvv?Math.abs(Math.cos(ph))*1.6:0,s=d>1,F=(c,a,b,w,h)=>{cx.fillStyle=fl?'#fff':c;cx.fillRect(a,b,w,h)},sk=pal.s;
 const W_=()=>{if(!wp)return;cx.save();cx.translate(d==2?-6:d==3?6:d==0?6:-6,-15-bob);const base=[1.57,-1.57,3.14,0][d],pr=atk>0?Math.min(1,atk/.28):0;cx.rotate(base+(atk>0?(pr-.5)*2.4:.9*(d==2||d==1?-1:1)));rc(cx,'#5a3a1c',0,-1,6,3);if(wp.a){rc(cx,'#6b4423',4,-1,12,3);rc(cx,wp.c,12,-5,7,9)}else{rc(cx,'#aaa',5,-3,2,7);rc(cx,wp.c,7,-2,wp.l,4)}cx.restore()};
 if(d==1)W_();
 if(!s){F(pal.p,-5,-9+sw*.5,4,9);F(pal.p,1,-9-sw*.5,4,9);F('#2a1c14',-5,-2+sw*.5,4,2);F('#2a1c14',1,-2-sw*.5,4,2)}else{F(pal.p,-4+sw,-9,4,9);F(pal.p,-sw,-9,4,9);F('#2a1c14',-4+sw,-2,5,2);F('#2a1c14',-sw,-2,5,2)}
 if(!s){F(sk,-9,(zb?-23:-20)-bob-sw*.4,3,zb?7:10);F(sk,6,(zb?-23:-20)-bob+sw*.4,3,zb?7:10)}
 F(pal.sh,-6,-21-bob,12,12);F('rgba(0,0,0,.18)',-6,-12-bob,12,3);
 if(s)F(sk,-1+(d==3?1:-1)*0,zb?-22-bob:-20-bob+sw*.3,3,zb?7:10);
 F(sk,-6,-33-bob,12,12);
 if(pal.h){if(d==1)F(pal.h,-7,-34-bob,14,13);else{F(pal.h,-7,-35-bob,14,5);if(d==0){F(pal.h,-7,-33-bob,2,6);F(pal.h,5,-33-bob,2,6)}else F(pal.h,d==2?1:-7,-33-bob,6,9)}}
 if(d==0){F(zb?'#d00':'#111',-4,-27-bob,2,2);F(zb?'#d00':'#111',2,-27-bob,2,2)}else if(d>1)F(zb?'#d00':'#111',d==2?-5:3,-27-bob,2,2);
 if(pal.hat){F('#f2e8c9',-10,-36-bob,20,3);F('#d8c898',-10,-34-bob,20,1);F('#f2e8c9',-6,-41-bob,12,6)}
 if(d!=1)W_();cx.restore()}
function chPix(x,y,d,ph,mvv,pal,sc,atk,wp,zb,fl){cx.save();cx.translate(Math.round(x),Math.round(y));cx.scale(sc,sc);cx.fillStyle='rgba(0,0,0,.28)';cx.beginPath();cx.ellipse(0,1,9,4,0,0,7);cx.fill();
const sw=mvv?Math.sin(ph)*4:0,bob=mvv?Math.abs(Math.cos(ph))*1.6:0,s=d>1,fw=d==3?1:-1,pr=atk>0?Math.min(1,atk/(zb?.4:.28)):0,pk=Math.sin(pr*Math.PI),F=(c,a,b,w,h)=>{cx.fillStyle=fl?'#fff':c;cx.fillRect(a,b,w,h)},sk=pal.s;
const arm=(sx,sy,an,len)=>{if(NOARM&&(NOARM==3||sx>0))return;cx.save();cx.translate(sx,sy-bob);cx.rotate(an);F(pal.sh,-2.5,-1,5,5);F(sk,-1.5,4,3,len-5);F(sk,-2,len-3,4,4);cx.restore()};
const W_=()=>{if(!wp)return;cx.save();cx.translate(d==2?-6:6*(d==0?1:d==1?-1:1),-15-bob);const base=[1.57,-1.57,3.14,0][d];cx.rotate(base+(atk>0?(pr-.5)*2.4:.9*(d==2||d==1?-1:1)));rc(cx,sk,-1,-2,9,4);if(wp.a){rc(cx,'#6b4423',6,-1,12,3);rc(cx,wp.c,14,-5,7,9)}else{rc(cx,'#5a3a1c',7,-1,3,3);rc(cx,'#aaa',9,-3,2,7);rc(cx,wp.c,11,-2,wp.l,4)}cx.restore()};
const za=zb?fw*-(1.45-pk*1.3):0;
if(s)arm(0,-20,zb?za+.15:-sw*.2,10);
if(d==1)W_();
if(!s){F(pal.p,-5,-9+sw*.5,4,9);F(pal.p,1,-9-sw*.5,4,9);F('#2a1c14',-5,-2+sw*.5,4,2);F('#2a1c14',1,-2-sw*.5,4,2)}else{F(pal.p,-4+sw,-9,4,9);F(pal.p,-sw,-9,4,9);F('#2a1c14',-4+sw,-2,5,2);F('#2a1c14',-sw,-2,5,2)}
F(pal.sh,-6,-21-bob,12,12);F('rgba(0,0,0,.18)',-6,-12-bob,12,3);
if(!s){const zl=zb?-23:-20,k=zb?8:10,sl=zb?pk*9:0;if(!(wp&&d==1))arm(-8,zl+sw*.5+sl,zb?.45:.1+sw*.03,k);if(!(wp&&d==0)){const pn=!zb&&!wp&&pr;arm(8,zl-sw*.5+sl+(pn?pk*3:0),zb?-.45:-.1-sw*.03,k+(pn?pk*3:0))}}else if(!wp)arm(0,-20,zb?za:(pr?fw*-(.3+pk*1.3):sw*.2),10);
F(sk,-6,-33-bob,12,12);
if(pal.h){if(d==1)F(pal.h,-7,-34-bob,14,13);else{F(pal.h,-7,-35-bob,14,5);if(d==0){F(pal.h,-7,-33-bob,2,6);F(pal.h,5,-33-bob,2,6)}else F(pal.h,d==2?1:-7,-33-bob,6,9)}}
if(d==0){F(zb?'#d00':'#111',-4,-27-bob,2,2);F(zb?'#d00':'#111',2,-27-bob,2,2);if(zb)F('#400',-3,-23-bob,6,2+pk*3)}else if(d>1)F(zb?'#d00':'#111',d==2?-5:3,-27-bob,2,2);
if(pal.hat){F('#f2e8c9',-10,-36-bob,20,3);F('#d8c898',-10,-34-bob,20,1);F('#f2e8c9',-6,-41-bob,12,6)}
if(d!=1)W_();cx.restore()}
// ===================================================================
//  KARAKTER BERPROPORSI — tubuh, sendi & langkah realistis, tiap orang beda
// ===================================================================
const HB_FEM=new Set(['Bu Sari','Wulan','Ayu','Lestari','Siti','Laras']);
const HB_OLD=new Set(['Pak Tarno','Dr. Wira']);
function hbHash(s){let h=2166136261;for(let i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619)}return h>>>0}
function hbShade(c,k){if(typeof c!='string'||c[0]!='#')return c;let n=c.slice(1);if(n.length==3)n=n.split('').map(q=>q+q).join('');
 const r=parseInt(n.slice(0,2),16),g=parseInt(n.slice(2,4),16),b=parseInt(n.slice(4,6),16),f=k<0?(v=>v*(1+k)):(v=>v+(255-v)*k);
 return 'rgb('+(f(r)|0)+','+(f(g)|0)+','+(f(b)|0)+')'}
function hbName(pal){try{
 const L=[];if(typeof NPCS!='undefined')L.push(...NPCS);if(typeof SD!='undefined')L.push(...SD);if(typeof CAST!='undefined')L.push(...Object.values(CAST));
 for(const o of L)if(o&&o.pal===pal)return o.n||o.nm||''}catch(e){}return ''}
function hbTraits(pal){
 if(pal._hb)return pal._hb;
 const me=(typeof ME!='undefined'&&pal===ME)||(pal.sh=='#3b7dd8'&&pal.s=='#e0ac82');
 const nm=me?'':hbName(pal),h=hbHash((pal.s||'')+(pal.sh||'')+(pal.p||'')+(pal.h||'')+nm),r=k=>((h>>>k)&255)/255;
 const fem=HB_FEM.has(nm)||(!nm&&!me&&r(3)<.28),old=HB_OLD.has(nm);
 const T={me,fem,old,seed:(h%1000)/97,
  hf:me?1.02:fem?.92+r(5)*.07:.95+r(5)*.1,          // tinggi badan
  bw:fem?4.7+r(9)*.5:5.4+r(9)*1.3,                   // lebar bahu
  ww:fem?3.5+r(11)*.4:4+r(11)*.7,                    // pinggang
  hip:fem?4.6+r(13)*.5:0,                            // pinggul
  belly:!fem&&r(15)>.78?1:0,
  hair:me?7:fem?[4,5,6,4][(h>>>17)&3]:[0,1,2,3,0,2][(h>>>17)%6],
  beard:!fem&&!me&&(old||r(19)>.8),
  slv:me?2:[0,1,2,0][(h>>>21)&3],                    // 0 pendek,1 panjang,2 digulung
  baggy:me?1:r(23)>.6?1:0,
  eye:me?'#2fb8b0':['#2a1a10','#3a2414','#1a1a22','#4a3018'][(h>>>25)&3],
  c:{}};
 const C=T.c,s=pal.s;
 C.sk=s;C.skD=hbShade(s,-.2);C.skL=hbShade(s,.15);
 if(me){Object.assign(C,{sh:'#f2ead6',shD:'#c9bba4',shL:'#fffaf0',p:'#2c5a5e',pD:'#1d3c42',pL:'#3d7276',
   h:'#e2481e',hD:'#a82a16',hL:'#ff8a42',sash:'#c8261c',sashD:'#8a160f',belt:'#e8902a',belt2:'#f6cc56',
   cuff:'#c8261c',cuff2:'#f2ead6',boot:'#2e2224',shoe:'#5a3a26'})}
 else{C.sh=pal.sh;C.shD=hbShade(pal.sh,-.25);C.shL=hbShade(pal.sh,.18);C.p=pal.p;C.pD=hbShade(pal.p,-.28);C.pL=hbShade(pal.p,.14);
  C.h=pal.h||0;C.hD=pal.h?hbShade(pal.h,-.3):0;C.hL=pal.h?hbShade(pal.h,.22):0;
  C.belt=['#4a3220','#2a2018','#6a4a2a'][(h>>>27)%3];C.belt2='#c8a050';C.boot=['#2a1c14','#3a2a1c','#1e1a18'][(h>>>29)%3];C.shoe=C.boot;
  C.sash=r(7)>.72?['#c8402a','#d8b040','#3a6aa0','#e8e0c8'][(h>>>1)&3]:0;C.sashD=C.sash?hbShade(C.sash,-.3):0;C.cuff=0}
 pal._hb=T;return T}

// --- lengan (dipakai juga untuk animasi NPC) ---
function hbLimbPoly(F,c,x0,y0,a,L,w0,w1){const dx=-Math.sin(a),dy=Math.cos(a),nx=dy,ny=-dx,x1=x0+dx*L,y1=y0+dy*L;
 F(c,[x0+nx*w0/2,y0+ny*w0/2,x1+nx*w1/2,y1+ny*w1/2,x1-nx*w1/2,y1-ny*w1/2,x0-nx*w0/2,y0-ny*w0/2]);return[x1,y1]}
function hbArmDraw(F,Cc,T,x0,y0,ua,fa,Lu,Lf,hr){
 const C=T.c;Cc(C.sh,x0,y0,1.9);                                  // bahu bulat
 let e;if(T.slv==1){e=hbLimbPoly(F,C.sh,x0,y0,ua,Lu,3.4,3);Cc(C.sh,e[0],e[1],1.5);const w=hbLimbPoly(F,C.sh,e[0],e[1],fa,Lf-1,3,2.6);F(C.shD,[w[0]-1.3,w[1]-.6,w[0]+1.3,w[1]-.6,w[0]+1.3,w[1]+.4,w[0]-1.3,w[1]+.4]);
  Cc(C.sk,e[0]-Math.sin(fa)*Lf,e[1]+Math.cos(fa)*Lf,hr);return}
 if(T.slv==0){const m=hbLimbPoly(F,C.sh,x0,y0,ua,Lu*.55,3.6,3.3);e=hbLimbPoly(F,C.sk,m[0],m[1],ua,Lu*.45,2.5,2.3)}
 else{e=hbLimbPoly(F,C.sh,x0,y0,ua,Lu,3.5,3.2);Cc(T.me?C.shL:C.shL,e[0],e[1],1.75)}  // gulungan lengan
 Cc(C.sk,e[0],e[1],1.15);const w=hbLimbPoly(F,C.sk,e[0],e[1],fa,Lf,2.4,2);Cc(C.sk,w[0],w[1],hr);Cc(C.skD,w[0]+.3,w[1]+.4,hr*.55)}
function hbArm(pal,px,py,th,len){const T=hbTraits(pal),C=T.c;
 const F=(c,p)=>{cx.fillStyle=c;cx.beginPath();cx.moveTo(p[0],p[1]);for(let i=2;i<p.length;i+=2)cx.lineTo(p[i],p[i+1]);cx.closePath();cx.fill()},
  Cc=(c,x,y,r)=>{cx.fillStyle=c;cx.beginPath();cx.arc(x,y,r,0,7);cx.fill()};
 cx.save();cx.scale(1,T.hf);const L=(len||10)*1.05;hbArmDraw(F,Cc,T,Math.sign(px||1)*(T.bw-.6),-25,th,th-Math.sign(px||1)*.12,L*.52,L*.48,1.35);cx.restore()}

function ch(x,y,d,ph,mvv,pal,sc,atk,wp,zb,fl){
 const T=hbTraits(pal),C=T.c,mv=mvv?1:0,side=d>1,fw=d==3?1:-1,front=d==0,back=d==1;
 const pr=atk>0?Math.min(1,atk/(zb?.4:.28)):0,pk=Math.sin(pr*Math.PI),run=mv&&!zb?1:mv*.6;
 cx.save();cx.translate(Math.round(x),Math.round(y));cx.scale(sc,sc);
 cx.fillStyle='rgba(0,0,0,.28)';cx.beginPath();cx.ellipse(0,1,side?7:8,3.4,0,0,7);cx.fill();
 cx.scale(1,T.hf);
 if(T.me){hbPlayer(d,ph,mvv,atk,wp,fl,mvv?0:Math.sin(t*2.3)*.28);cx.restore();return}
 const col=c=>fl?'#fff':c;
 const R_=(c,a,b,w,h)=>{cx.fillStyle=col(c);cx.fillRect(a,b,w,h)};
 const F=(c,p)=>{cx.fillStyle=col(c);cx.beginPath();cx.moveTo(p[0],p[1]);for(let i=2;i<p.length;i+=2)cx.lineTo(p[i],p[i+1]);cx.closePath();cx.fill()};
 const Cc=(c,x0,y0,r)=>{cx.fillStyle=col(c);cx.beginPath();cx.arc(x0,y0,r,0,7);cx.fill()};
 const E_=(c,x0,y0,rx,ry,a0,a1)=>{cx.fillStyle=col(c);cx.beginPath();cx.ellipse(x0,y0,rx,ry,0,a0||0,a1||7);cx.fill()};

 // ---------- kaki: hitung sudut dulu, lalu turunkan badan agar kaki menapak ----------
 const HY=-15,LT=6.6,LS=6.1,legs=[];
 for(let i=0;i<2;i++){const q=ph+(i?Math.PI:0);let ta=0,sa=0,lift=0;
  if(side){ta=-fw*.55*Math.sin(q)*mv;sa=ta+fw*mv*(zb?.5:1.05)*Math.max(0,Math.cos(q))}
  else lift=mv*Math.max(0,Math.sin(q))*2;
  legs.push({q,ta,sa,lift})}
 let low=-1e9;legs.forEach(l=>{const ay=HY+Math.cos(l.ta)*LT+Math.cos(l.sa)*LS-l.lift;l.ay=ay;if(ay>low)low=ay});
 const dyB=-2.6-low+(zb?.6:0);
 const br=mv?0:Math.sin(t*2.3+T.seed)*.28;                         // napas saat diam
 cx.translate(0,dyB);

 const lean=side?fw*(zb?.22:.07*run):0;
 const legX=i=>side?(i?-.8:.8)*fw*.3:(i?1:-1)*(T.fem?2.1:2.4);
 const drawLeg=i=>{const l=legs[i],hx=legX(i),hy=HY,near=side?i==0:true,pc=near?C.p:C.pD;
  const tw=T.baggy?4.8:4.2,kw=T.baggy?5:3.7,sw_=T.baggy?4.6:3.4;
  let k,a;
  if(side){k=hbLimbPoly(F,pc,hx,hy,l.ta,LT,tw,kw);Cc(pc,k[0],k[1],kw/2);a=hbLimbPoly(F,pc,k[0],k[1],l.sa,LS,kw,sw_);
   if(near)hbLimbPoly(F,C.pD,hx-fw*1.2,hy+1,l.ta,LT-1,1.1,1)}
  else{const ky=hy+LT-l.lift*.9;F(pc,[hx-tw/2,hy,hx+tw/2,hy,hx+kw/2,ky,hx-kw/2,ky]);F(pc,[hx-kw/2,ky,hx+kw/2,ky,hx+sw_/2,l.ay,hx-sw_/2,l.ay]);
   F(C.pD,[hx+(i?tw/2-1.3:-tw/2),hy,hx+(i?tw/2:-tw/2+1.3),hy,hx+(i?sw_/2:-sw_/2+1),l.ay,hx+(i?sw_/2-1:-sw_/2),l.ay]);a=[hx,l.ay]}
  // manset / gulungan celana
  if(C.cuff){const cw=sw_+.6;R_(C.cuff,a[0]-cw/2,a[1]-1.6,cw,1.6);for(let j=0;j<3;j++)R_(C.cuff2,a[0]-cw/2+j*1.8+.4,a[1]-1.6+(j%2)*.8,.9,.8)}
  else if(T.baggy)R_(C.pD,a[0]-sw_/2-.2,a[1]-1.2,sw_+.4,1.2);
  // sepatu bot
  const by=a[1];
  if(side){F(near?C.boot:hbShade(C.boot,-.2),[a[0]-1.9,by-1.5,a[0]+1.9,by-1.5,a[0]+1.9+fw*.2,by+2.6,a[0]-1.9,by+2.6]);
   F(C.shoe,[a[0]-fw*2,by+.9,a[0]+fw*3.6,by+.9,a[0]+fw*3.9,by+2.6,a[0]-fw*2,by+2.6]);R_('#120c0a',Math.min(a[0]-fw*2,a[0]+fw*3.9),by+2.1,5.9,.6)}
  else{R_(C.boot,a[0]-2,by-1.6,4,3.2);F(C.shoe,[a[0]-2.3,by+.6,a[0]+2.3,by+.6,a[0]+2.1,by+2.6,a[0]-2.1,by+2.6]);R_('#120c0a',a[0]-2.2,by+2,4.4,.6);R_('rgba(255,255,255,.14)',a[0]-1.4,by+.8,1.2,.6)}};

 // ---------- lengan ----------
 const shY=-25.2+br,hidden=sx=>NOARM&&(NOARM==3||sx>0);
 const armFront=(sgn)=>{const sx=sgn*(T.bw-.6);if(hidden(sx))return;
  if(wp&&((d==0&&sgn>0)||(d==1&&sgn<0)))return;
  let ua=sgn*-.1*(-1),fa;ua=-sgn*-.12;ua=sgn<0?.13:-.13;            // sedikit membuka
  const swing=mv?Math.sin(ph+(sgn>0?0:Math.PI))*run:0;
  let Lu=5.6*(1-.12*Math.abs(swing)),Lf=5.4*(1-.2*Math.max(0,swing)),hr=1.35;
  fa=ua-sgn*.08;
  if(zb){Lu=3.4+pk*1.5;Lf=2.6;ua=sgn<0?.75:-.75;fa=ua-sgn*.9;hr=1.6}
  else if(atk>0&&!wp&&sgn>0&&d==0){Lu=4.6-pk*1.5;Lf=3.5-pk*2;ua=.35;fa=1.1;hr=1.35+pk*.9}
  else if(atk>0&&!wp&&sgn<0&&d==1){Lu=4.8-pk*2;Lf=4-pk*2.5;ua=-.4;fa=-1}
  const yy=shY+(mv?-swing*.5:0);
  hbArmDraw(F,Cc,{...T,c:fl?FLC:C},sx,yy,ua,fa,Lu,Lf,hr)};
 const FLC={sh:'#fff',shD:'#fff',shL:'#fff',sk:'#fff',skD:'#fff'};
 const armSide=(near)=>{const sx=near?fw*.3:-fw*.4;if(near&&(hidden(1)||wp))return;if(!near&&NOARM==3)return;
  const q=ph+(near?Math.PI:0);let ua=-fw*.5*Math.sin(q)*mv*run,fa=ua-fw*(.28+.3*mv*Math.max(0,-Math.sin(q)));
  let Lu=5.7,Lf=5.4,hr=1.35;
  if(zb){ua=-fw*(1.5-pk*1.2)+(near?0:fw*.12);fa=ua+fw*.08;hr=1.6}
  else if(near&&atk>0&&!wp){ua=-fw*(.3+pk*1.35);fa=ua-fw*.15*(1-pk)}
  const c0=near?C:{...C,sh:C.shD,sk:C.skD,shL:C.shD};
  hbArmDraw(F,Cc,{...T,c:fl?FLC:c0},sx,shY,ua,fa,Lu,Lf,hr)};

 // ---------- senjata (dipegang dari bahu, ayunan seluruh lengan) ----------
 const WPN=()=>{if(!wp)return;const sx=d==0?T.bw-.6:d==1?-(T.bw-.6):fw*.3;
  const base=[1.57,-1.57,3.14,0][d],ang=base+(atk>0?(pr-.5)*2.4:.35*(d==2||d==1?-1:1));
  cx.save();cx.translate(sx,shY);cx.rotate(ang);
  Cc(col(C.sh),0,0,1.9);F(C.sh,[0,-1.75,5.6,-1.6,5.6,1.6,0,1.75]);R_(T.slv==1?C.shD:C.shL,5,-1.8,1.4,3.6);
  if(T.slv!=1||1)F(T.slv==1?C.sh:C.sk,[5.6,-1.2,10.6,-1,10.6,1,5.6,1.2]);Cc(C.sk,11,0,1.5);
  cx.translate(5,0);
  if(wp.a){rc(cx,'#6b4423',6,-1,13,3);rc(cx,wp.c,14,-5,7,9);rc(cx,'rgba(255,255,255,.35)',19,-5,2,9)}
  else{rc(cx,'#5a3a1c',4,-1,4,3);rc(cx,'#aaa',8,-3,2,7);rc(cx,wp.c,10,-2,wp.l,4);rc(cx,'rgba(255,255,255,.3)',10,-2,wp.l,1)}
  Cc(C.sk,6,0,1.5);cx.restore()};

 // ---------- rambut ----------
 const HC=C.h,HD=C.hD,HL=C.hL,hs=T.hair,HX=0,HYc=-33+br;
 const hairBack=()=>{if(!HC)return;
  if(hs==4){if(side)F(HD,[-fw*1,-36.5+br,-fw*4.6,-34+br,-fw*4.4,-24.5+br,-fw*.6,-25.5+br]);else F(back?HC:HD,[-4.6,-34+br,4.6,-34+br,5,-23.8+br,-5,-23.8+br])}
  if(hs==7&&!front){const sx=side?-fw:0;F(HD,[sx*1-3.6,-33+br,sx*1+3.6,-33+br,sx*3+2.6,-26.5+br,sx*3,-25.2+br,sx*3-2.4,-26.8+br])}};
 const hairTop=()=>{if(!HC)return;const sw2=mv?Math.sin(ph)*.6:Math.sin(t*1.7+T.seed)*.25;
  if(back){E_(HC,0,-33.2+br,4.3,4.6);E_(HL,-1.2,-35.6+br,1.8,.8);
   if(hs==3){E_(T.c.sk,0,-30.4+br,3.4,1.4,0,3.15)}
   if(hs==5){F(HC,[-1.5,-32+br,1.5,-32+br,1.2+sw2,-23+br,-1.2+sw2,-23+br]);R_(C.belt,-1.6,-32.5+br,3.2,1)}
   if(hs==6)E_(HC,0,-37.6+br,2.4,2);
   if(hs==7){for(let j=-2;j<=2;j++)F(j%2?HD:HC,[j*1.7-1.2,-31+br,j*1.7+1.2,-31+br,j*1.9+sw2*.5,-26.6+br+Math.abs(j)*.6]);for(let j=0;j<6;j++){const a=-2.6+j*.42;F(HC,[Math.cos(a)*3.4,-34+br+Math.sin(a)*3.6,Math.cos(a+.2)*3.4,-34+br+Math.sin(a+.2)*3.6,Math.cos(a+.1)*6,-34.4+br+Math.sin(a+.1)*5.4])}}
   return}
  if(side){const bx=-fw*.5;
   E_(HC,bx,-34.2+br,4.1,3.5,Math.PI*.9,Math.PI*2.1);F(HC,[-fw*4.1+bx,-34.4+br,-fw*4+bx,-29.6+br,-fw*1.2,-29.8+br,fw*.2,-33+br,fw*3.6,-33.6+br,fw*4,-35+br]);
   E_(HL,bx-fw*.6,-36.4+br,1.8,.7);
   if(hs==1||hs==7){for(let j=0;j<(hs==7?6:4);j++){const a=(fw>0?Math.PI:0)+(fw>0?1:-1)*(.2+j*.45)*-1,aa=-Math.PI/2+fw*(-1.2+j*.5);F(j%2?HD:HC,[bx+Math.cos(aa-.25)*3.6,-34.2+br+Math.sin(aa-.25)*3.4,bx+Math.cos(aa+.25)*3.6,-34.2+br+Math.sin(aa+.25)*3.4,bx+Math.cos(aa)*(hs==7?6.4:5.2),-34.4+br+Math.sin(aa)*(hs==7?5.8:4.6)])}
    F(HC,[fw*1.5,-34.2+br,fw*4.4,-34+br,fw*3.4,-30.8+br])}
   if(hs==2)F(HC,[fw*.5,-37.6+br,fw*4.6,-35.4+br,fw*4,-33+br,fw*1,-34.2+br]);
   if(hs==5){F(HC,[-fw*3.4,-33.4+br,-fw*4.6,-34+br,-fw*(5.6+sw2),-24.4+br,-fw*(4+sw2),-24.6+br]);R_(C.belt,-fw*4.4-.8,-34+br,1.6,1.3)}
   if(hs==6)E_(HC,-fw*3.6,-36.4+br,2.3,2.1);
   if(hs==3){cx.globalAlpha=.6}
   if(T.beard)F(HC,[-fw*.8,-31.4+br,fw*3.4,-30+br,fw*2.6,-28+br,fw*.2,-28.2+br,-fw*1,-29.8+br]);
   cx.globalAlpha=1;return}
  // depan
  E_(HC,0,-34.3+br,4.3,3.6,Math.PI*.95,Math.PI*2.05);
  if(hs==3){E_(HC,0,-34.6+br,3.9,2.6,Math.PI,Math.PI*2)}
  else{R_(HC,-4.3,-34.6+br,1.2,hs==4||hs==7?6:3);R_(HC,3.1,-34.6+br,1.2,hs==4||hs==7?6:3)}
  E_(HL,-1.3,-36.7+br,1.7,.6);
  if(hs==0)F(HC,[-4,-34.4+br,4,-34.4+br,3.4,-32.8+br,1,-33.6+br,-1.4,-32.9+br,-3.6,-33.4+br]);
  if(hs==2)F(HC,[-4.2,-34.6+br,4.3,-35.4+br,4,-32.6+br,1.6,-34+br,-2,-33.8+br]);
  if(hs==1||hs==7){const n=hs==7?7:5;
   for(let j=0;j<n;j++){const aa=Math.PI+(j+.5)/n*Math.PI,ln=hs==7?(j%2?6.6:5.6):5;F(j%2?HD:HC,[Math.cos(aa-.28)*3.8,-34.3+br+Math.sin(aa-.28)*3.4,Math.cos(aa+.28)*3.8,-34.3+br+Math.sin(aa+.28)*3.4,Math.cos(aa)*ln+sw2*.3,-34.6+br+Math.sin(aa)*ln*.9])}
   // poni berantakan menutupi satu mata
   F(HC,[-4,-34.6+br,-1.2,-35+br,-2.2,-31.4+br,-3,-33+br]);F(HC,[-1.6,-35+br,2.4,-35+br,1.2,-31.2+br,.4,-33.2+br]);F(HD,[1.4,-35+br,4.1,-34.6+br,3.7,-31.6+br,2.6,-33+br]);
   if(hs==7){F(HL,[-.8,-35.4+br,.6,-35.4+br,.1,-33.3+br]);F(HC,[3.2,-33+br,4.6,-33+br,4.4,-28.4+br,3.4,-29.6+br]);F(HC,[-4.6,-33+br,-3.2,-33+br,-3.4,-29.4+br,-4.4,-28.6+br])}}
  if(hs==4){F(HC,[-4.1,-34.8+br,4.1,-34.8+br,3.6,-32.4+br,0,-33.8+br,-3.6,-32.4+br]);F(HC,[-4.6,-33+br,-3.3,-33+br,-3.4,-25+br,-4.9,-25.4+br]);F(HC,[3.3,-33+br,4.6,-33+br,4.9,-25.4+br,3.4,-25+br])}
  if(hs==5||hs==6)F(HC,[-4.1,-34.6+br,4.1,-34.6+br,3.7,-33+br,.4,-34.2+br,-3.7,-33+br]);
  if(hs==6)E_(HC,0,-38+br,2.2,1.8);
  if(hs==5)E_(HC,3.4+sw2*.3,-36.8+br,1.2,1.2);
  if(T.beard){cx.globalAlpha=T.old?.95:.85;F(T.old?HL:HC,[-3.6,-31.6+br,-2.4,-28.4+br,-.9,-27.4+br,.9,-27.4+br,2.4,-28.4+br,3.6,-31.6+br,2.2,-30+br,-2.2,-30+br]);R_(T.c.sk==C.sk?'#5a2a24':'#5a2a24',-.9,-29.7+br,1.8,.45);cx.globalAlpha=1}};

 // ---------- kepala & wajah ----------
 const blink=((t+T.seed)%4.3)<.13;
 const head=()=>{const hx=side?fw*.2:0,hy=br+(zb?1:0);
  R_(C.skD,-1.3+hx*.5,-28.8+hy,2.6,3);                                  // leher
  if(side){E_(C.sk,hx-fw*.3,-33+hy,3.9,4.2);F(C.sk,[hx-fw*2.6,-31+hy,hx+fw*3.5,-31.6+hy,hx+fw*3.2,-29.2+hy,hx+fw*1.6,-28.1+hy,hx-fw*1.6,-28.6+hy]);
   F(C.sk,[hx+fw*3.4,-32.6+hy,hx+fw*4.6,-30.9+hy,hx+fw*3.4,-30.5+hy]);                       // hidung
   E_(C.skD,hx-fw*.9,-32+hy,1,1.3);E_(C.sk,hx-fw*.8,-32.1+hy,.7,1);                         // telinga
   if(zb){R_('#ff2a1a',hx+fw*2-.5,-32.8+hy,1.4,1.2);R_('#3a0606',hx+fw*2.4-.6,-29.8+hy,1.6,.8+pk*1.4)}
   else{if(blink)R_('#2a1810',hx+fw*2-.7,-32.1+hy,1.5,.4);else{R_('#fff',hx+fw*2-.7,-32.7+hy,1.5,1.2);R_(T.eye,hx+fw*2.3-.45,-32.7+hy,.9,1.25)}
    R_(HC||C.skD,hx+fw*2-.9,-34+hy,1.9,.55);R_('#a8584a',hx+fw*2.9-.5,-29.6+hy,1.1,.45)}
   return}
  E_(C.sk,0,-33+hy,3.9,4.3);F(C.sk,[-3.7,-32.6+hy,3.7,-32.6+hy,2.7,-29.2+hy,.9,-28+hy,-.9,-28+hy,-2.7,-29.2+hy]);
  if(back){E_(C.skD,-3.9,-32+hy,.8,1.2);E_(C.skD,3.9,-32+hy,.8,1.2);return}
  E_(C.sk,-3.9,-32+hy,.8,1.2);E_(C.sk,3.9,-32+hy,.8,1.2);
  F(C.skD,[3.7,-32.6+hy,2.7,-29.2+hy,.9,-28+hy,2.2,-30.4+hy,3,-32.6+hy]);                       // bayangan rahang
  if(zb){R_('#ff2a1a',-2.4,-32.6+hy,1.5,1.3);R_('#ff2a1a',.9,-32.6+hy,1.5,1.3);R_('#3a0606',-1.2,-30.2+hy,2.4,1+pk*1.8);R_('rgba(0,0,0,.25)',-2.8,-31.2+hy,5.6,.6)}
  else{if(blink){R_('#2a1810',-2.6,-32+hy,1.7,.4);R_('#2a1810',.9,-32+hy,1.7,.4)}
   else{R_('#fff',-2.6,-32.6+hy,1.7,1.2);R_('#fff',.9,-32.6+hy,1.7,1.2);R_(T.eye,-2,-32.7+hy,1,1.35);R_(T.eye,1.1,-32.7+hy,1,1.35);R_('rgba(255,255,255,.8)',-1.8,-32.6+hy,.4,.4);R_('rgba(255,255,255,.8)',1.3,-32.6+hy,.4,.4)}
   R_(HC||C.skD,-2.8,-34+hy,1.9,.55);R_(HC||C.skD,.9,-34+hy,1.9,.55);
   R_(C.skD,-.3,-31.4+hy,.7,1.1);R_(T.fem?'#c25a5a':'#9a5248',-.9,-29.6+hy,1.8,.45);
   if(T.fem){cx.globalAlpha=.25;E_('#ff6a6a',-2.4,-30.6+hy,.9,.5);E_('#ff6a6a',2.4,-30.6+hy,.9,.5);cx.globalAlpha=1}
   if(T.old)R_('rgba(0,0,0,.18)',-2.4,-35+hy,4.8,.35)}};

 // ---------- badan ----------
 const torso=()=>{const y0=-26.3+br,y1=-16,bw=T.bw,ww=T.ww+(T.belly?.6:0),hp_=T.hip||ww+.3;
  if(side){const dp=3.4+T.belly*.5;
   F(C.sh,[-fw*3.4,y0+.6,fw*(2.8+(T.fem?.6:0)),y0+.4,fw*(3.2+T.belly),y0+6,fw*(dp-.2),y1,-fw*3.2,y1]);
   F(C.shD,[-fw*3.4,y0+.6,-fw*1.8,y0+.6,-fw*1.6,y1,-fw*3.2,y1]);
   F(C.p,[-fw*3.4,y1-.4,fw*3.4,y1-.4,fw*3.6,y1+3,-fw*3.6,y1+3]);
   if(C.sash){F(C.sash,[-fw*1.2,y0+.4,fw*.6,y0+.4,fw*2.6,y1-1,fw*1,y1-1])}
   R_(C.belt,-3.6,y1-1.4,7.2,1.6);if(T.me){for(let j=0;j<4;j++)R_(C.belt2,-3.4+j*1.8,y1-1.4+(j%2)*.8,.9,.8);F(C.sash,[-fw*2.8,y1,-fw*1.6,y1,-fw*(3.4+(mv?Math.sin(ph*1.3):Math.sin(t*1.6))*.6),y1+8.2,-fw*4.4,y1+7.4])}
   return}
  // depan / belakang
  F(C.sh,[-bw,y0+.8,-bw+1.2,y0,bw-1.2,y0,bw,y0+.8,ww+(T.belly?.8:0),y1-2,ww,y1,-ww,y1,-ww-(T.belly?.8:0),y1-2]);
  F(C.shD,[bw-2.2,y0+.4,bw,y0+.8,ww+(T.belly?.8:0),y1-2,ww,y1,ww-1.5,y1]);
  R_('rgba(0,0,0,.12)',-ww,y1-2.2,ww*2,2.2);
  F(C.p,[-ww-.2,y1-.5,ww+.2,y1-.5,hp_,y1+2.6,-hp_,y1+2.6]);
  if(front){F(C.sk,[-1.6,y0-.1,1.6,y0-.1,0,y0+3.2]);F(C.shL,[-2.4,y0,-1.6,y0,0,y0+3.2,-.5,y0+3.6]);F(C.shD,[2.4,y0,1.6,y0,0,y0+3.2,.5,y0+3.6]);
   if(!T.me&&T.slv!=0)for(let j=0;j<3;j++)R_(C.shD,-.3,y0+4.4+j*2.4,.7,.7)}
  if(C.sash){const s=back?-1:1;F(C.sash,[s*(bw-2.2),y0,s*(bw-.6),y0+.6,-s*(ww-.6),y1-1,-s*(ww-2.4),y1-1.2]);F(C.sashD,[s*(bw-.6),y0+.6,s*(bw-1.2),y0+1.6,-s*(ww-.6),y1-.2,-s*(ww-.6),y1-1])}
  R_(C.belt,-ww-.3,y1-1.7,ww*2+.6,1.9);
  if(T.me){for(let j=0;j<6;j++)R_(C.belt2,-ww+j*((ww*2)/6),y1-1.7+(j%2)*.95,.9,.95);
   if(front){const sw3=mv?Math.sin(ph*1.2)*.5:Math.sin(t*1.6)*.3;F(C.belt,[-2.6,y1,-1.4,y1,-1.2+sw3,y1+8,-2.4+sw3,y1+8]);F(C.belt2,[-2.4,y1+1.5,-1.6,y1+1.5,-1.5+sw3,y1+3,-2.3+sw3,y1+3]);F(C.belt,[1.6,y1,2.8,y1,3+sw3,y1+6.5,1.8+sw3,y1+6.5])}
   else F(C.sash,[ww-1.2,y1,ww+.4,y1,ww+1.4+(mv?Math.sin(ph)*.6:0),y1+9,ww,y1+9])}
  else if(front)R_(C.belt2,-.8,y1-1.6,1.6,1.7)};

 // ---------- urutan gambar ----------
 const legOrder=side?[1,0]:[0,1];
 if(back)WPN();
 if(side)armSide(false);
 if(!side)hairBack();
 legOrder.forEach(i=>{if(side&&i==0)hairBack();drawLeg(i)});
 cx.save();if(lean){cx.translate(0,HY);cx.rotate(lean);cx.translate(0,-HY)}
 torso();
 if(!side){armFront(-1);armFront(1)}
 head();hairTop();
 if(pal.hat){const hy=br;E_('#d8c898',0,-36.2+hy,8,2.1);E_('#f2e8c9',0,-36.6+hy,7.6,1.8);F('#f2e8c9',[-3.8,-36.6+hy,3.8,-36.6+hy,3.2,-40.6+hy,-3.2,-40.6+hy]);E_('#f2e8c9',0,-40.6+hy,3.2,1);R_('#b8402a',-3.8,-37.8+hy,7.6,1)}
 if(side)armSide(true);
 if(!back)WPN();
 cx.restore();
 cx.restore()}

// ===================================================================
//  PEMAIN — digambar utuh & mulus mengikuti gambar referensi
// ===================================================================
let HB_NOBLINK=0,HB_MOOD=null,HB_TALK=0,HB_BLINK=0;
const HBP={OL:'#2a1622',sk:'#f2c7a2',skD:'#d4977a',shL:'#fffaf0',sh:'#f4eddc',shD:'#cbbac0',shDD:'#9a8696',sash:'#d42a1e',sashD:'#8e1414',
 belt:'#e8862a',belt2:'#f7cf4f',beltD:'#a8501c',p:'#2b6264',pD:'#1d3550',pL:'#3f8584',cuff:'#c8283a',cuff2:'#f2e6e0',
 boot:'#251a20',bootL:'#43323b',shoe:'#5c3a2c',shoeL:'#8a5a40',cape:'#b8201c',capeD:'#7a1012'};
function hbPlayer(d,ph,mvv,atk,wp,fl,br){
 const K=HBP,c=v=>fl?'#fff':v,OL=fl?'#fff':K.OL,mv=mvv?1:0,side=d>1,front=d==0,back=d==1,fw=d==3?1:-1;
 const pr=atk>0?Math.min(1,atk/.28):0,pk=Math.sin(pr*Math.PI);
 // ---- fase serangan: wc = tarik tangan (windup), xe = hantaman, rc = kembali ke posisi siap ----
 const cl01=u=>Math.max(0,Math.min(1,u)),eI=u=>u*u*(3-2*u),eO=u=>1-Math.pow(1-u,3);
 const phs=q=>{let a=0,b=0,r=0;if(q>0){if(q<.3)a=eI(q/.3);else{a=1;b=eO(cl01((q-.3)/.2));r=eI(cl01((q-.58)/.42))}}return[a,b,r]};
 const [wc,xe,rc]=phs(pr);
 const oh=wp&&atk>0?Math.min(1,pr/.15)*(1-eI(cl01((pr-.85)/.15))):0;
 const mix3=(R,C,X)=>rc>0?X+(R-X)*rc:R+(C-R)*wc+(X-C)*xe;
 cx.lineJoin='round';cx.lineCap='round';
 // ---- bentuk dasar ----
 const shape=(col,pts,ol=1.1)=>{cx.beginPath();cx.moveTo(pts[0],pts[1]);for(let i=2;i<pts.length;i+=2)cx.lineTo(pts[i],pts[i+1]);cx.closePath();
  if(ol){cx.strokeStyle=OL;cx.lineWidth=ol;cx.stroke()}cx.fillStyle=c(col);cx.fill()};
 const flat=(col,pts)=>shape(col,pts,0);
 const dot=(col,x,y,r,ol=1)=>{cx.beginPath();cx.arc(x,y,r,0,7);if(ol){cx.strokeStyle=OL;cx.lineWidth=ol;cx.stroke()}cx.fillStyle=c(col);cx.fill()};
 // anggota tubuh mulus: satu bentuk melalui sendi (tanpa sambungan)
 const limb=(col,P,ol=1.1)=>{const n=P.length,Lx=[],Ly=[],Rx=[],Ry=[];
  for(let i=0;i<n;i++){const a=P[Math.max(0,i-1)],b=P[Math.min(n-1,i+1)];let dx=b[0]-a[0],dy=b[1]-a[1];const l=Math.hypot(dx,dy)||1;dx/=l;dy/=l;
   const w=P[i][2]/2;Lx.push(P[i][0]-dy*w);Ly.push(P[i][1]+dx*w);Rx.push(P[i][0]+dy*w);Ry.push(P[i][1]-dx*w)}
  const dir=(i,j)=>{const dx=P[j][0]-P[i][0],dy=P[j][1]-P[i][1],l=Math.hypot(dx,dy)||1;return[dx/l,dy/l]};
  const de=dir(n-2,n-1),ds=dir(0,1),we=P[n-1][2],ws=P[0][2];
  cx.beginPath();cx.moveTo(Lx[0],Ly[0]);
  for(let i=1;i<n;i++){if(i<n-1){cx.quadraticCurveTo(Lx[i],Ly[i],(Lx[i]+Lx[i+1])/2,(Ly[i]+Ly[i+1])/2)}else cx.lineTo(Lx[i],Ly[i])}
  cx.bezierCurveTo(Lx[n-1]+de[0]*we*.65,Ly[n-1]+de[1]*we*.65,Rx[n-1]+de[0]*we*.65,Ry[n-1]+de[1]*we*.65,Rx[n-1],Ry[n-1]);
  for(let i=n-2;i>=0;i--){if(i>0){cx.quadraticCurveTo(Rx[i],Ry[i],(Rx[i]+Rx[i-1])/2,(Ry[i]+Ry[i-1])/2)}else cx.lineTo(Rx[0],Ry[0])}
  cx.bezierCurveTo(Rx[0]-ds[0]*ws*.5,Ry[0]-ds[1]*ws*.5,Lx[0]-ds[0]*ws*.5,Ly[0]-ds[1]*ws*.5,Lx[0],Ly[0]);cx.closePath();
  if(ol){cx.strokeStyle=OL;cx.lineWidth=ol;cx.stroke()}cx.fillStyle=c(col);cx.fill()};
 const at=(x0,y0,a,L)=>[x0-Math.sin(a)*L,y0+Math.cos(a)*L];
 const lerp=(A,B,u)=>[A[0]+(B[0]-A[0])*u,A[1]+(B[1]-A[1])*u];

 // ---- kaki (dihitung dulu agar telapak selalu menapak) ----
 const HY=-23.4,LT=10.2,LS=10.4,legs=[];
 for(let i=0;i<2;i++){const q=ph+(i?Math.PI:0);let ta=0,sa=0,lift=0;
  if(side){ta=-fw*.36*Math.sin(q)*mv;sa=ta+fw*mv*.85*Math.max(0,Math.cos(q))}else lift=mv*Math.max(0,Math.sin(q))*2.2;
  legs.push({q,ta,sa,lift})}
 let low=-1e9;legs.forEach((l,i)=>{const hx=side?0:(i?2.8:-2.8);l.hp=[hx,HY];
  if(side){l.kn=at(hx,HY,l.ta,LT);l.an=at(l.kn[0],l.kn[1],l.sa,LS)}
  else{l.kn=[hx+(i?.25:-.25)*l.lift,HY+LT-l.lift*.95];l.an=[hx,HY+LT+LS-l.lift*1.25]}
  if(l.an[1]>low)low=l.an[1]});
 const dyB=-2.4-low;cx.save();cx.translate(0,dyB);
 const up=br+(front||back?(mv?-Math.abs(Math.cos(ph))*.7:0):0);   // badan atas ikut naik-turun

 const drawLeg=i=>{const l=legs[i],near=!side||i==0,P=near?K.p:K.pD;
  const cuffP=lerp(l.kn,l.an,.5),cuff2=lerp(l.kn,l.an,.62);
  const mid=lerp(l.kn,cuffP,.55);limb(P,[[l.hp[0],l.hp[1],6.2],[l.kn[0],l.kn[1],6.4],[mid[0],mid[1],6.9],[cuffP[0],cuffP[1],5.6]]);           // celana longgar
  limb(near?K.boot:'#1a1216',[[cuff2[0],cuff2[1],3.5],[l.an[0],l.an[1],3.6]]);                // bot
  // manset kotak merah-putih
  const dx=l.an[0]-l.kn[0],dy=l.an[1]-l.kn[1],a=Math.atan2(-dx,dy);
  cx.save();cx.translate(cuffP[0],cuffP[1]);cx.rotate(a);shape(K.cuff,[-3.2,-.3,3.2,-.3,2.9,1.8,-2.9,1.8],.9);
  if(!fl){cx.fillStyle=K.cuff2;cx.fillRect(-2.9,.45,5.8,.55)}cx.restore();
  if(!fl){[.73,.89].forEach(u=>{const q=lerp(l.kn,l.an,u);cx.fillStyle='#5d4650';cx.fillRect(q[0]-1.8,q[1]-.4,3.6,.8);cx.fillStyle='#f2bd3c';cx.fillRect(q[0]-.45,q[1]-.5,.9,1)});
   limb(K.pL,[[l.hp[0]+.8,l.hp[1]+4,.7],[l.kn[0]+.9,l.kn[1],.8],[cuffP[0]+.8,cuffP[1]-1.2,.5]],0)}
  // sepatu
  const [ax,ay]=l.an;
  if(side)shape(near?K.shoe:'#40281e',[ax-fw*1.9,ay-1.2,ax+fw*1.2,ay-1.3,ax+fw*3.9,ay+.3,ax+fw*4.1,ay+2.4,ax-fw*2.1,ay+2.4]);
  else shape(K.shoe,[ax-2.3,ay-1,ax+2.3,ay-1,ax+2.8,ay+1.2,ax+2.5,ay+2.4,ax-2.5,ay+2.4,ax-2.8,ay+1.2]);
  if(!fl){cx.fillStyle=K.shoeL;cx.fillRect(ax-(side?-fw*1.5:1.4),ay-.4,1.3,.6);cx.fillStyle='#140c0e';cx.fillRect(side?Math.min(ax-fw*2.1,ax+fw*4.1):ax-2.5,ay+1.8,side?6.2:5,.6)}};

 // ---- lengan rileks (lengan baju digulung, lengan bawah kulit) ----
 const SY=-35.2+up,SX=5.7;
 const arm=(x0,y0,ua,fa,Lu,Lf,far,hr=1.15)=>{const e=at(x0,y0,ua,Lu),w=at(e[0],e[1],fa,Lf),h=at(e[0],e[1],fa,Lf+1);
  limb(far?K.skD:K.sk,[[e[0],e[1],2.7],[w[0],w[1],2.2]]);                                           // lengan bawah
  const b1=at(e[0],e[1],fa,Lf*.3);limb(far?'#35201c':'#53301f',[[b1[0],b1[1],3.1],[w[0],w[1],2.7]],.9);                // pelindung lengan
  if(!fl){const bm=at(e[0],e[1],fa,Lf*.68);cx.fillStyle='#f2bd3c';cx.fillRect(bm[0]-.5,bm[1]-.5,1,1)}
  dot(far?K.skD:K.sk,h[0],h[1],hr);                                                                  // tangan
  if(!fl){cx.fillStyle=K.skD;cx.beginPath();cx.arc(h[0]+.35,h[1]+.35,hr*.5,0,7);cx.fill()}
  const m=at(x0,y0,ua,Lu*.5);limb(far?K.shD:K.sh,[[x0,y0,4],[m[0],m[1],4.3],[e[0],e[1],3.5]]);                 // lengan baju
  const r1=at(x0,y0,ua,Lu*.9),r2=at(e[0],e[1],fa,.9);limb(far?K.shD:K.shL,[[r1[0],r1[1],3.7],[r2[0],r2[1],3.4]],.8); // gulungan
  return h};
 const armFront=sg=>{if(NOARM==3||(NOARM==2&&sg>0))return;if(wp&&((front&&sg>0)||(back&&sg<0)))return;if(wp&&oh>0)return;
  const s=mv?Math.sin(ph+(sg>0?0:Math.PI)):0,idle=Math.sin(t*1.8+sg)*.03;
  let ua=sg*(-.16)+idle-sg*.05*Math.abs(s),fa=ua-sg*(.1+.3*Math.max(0,s)),Lu=7.2*(1-.1*Math.max(0,s)),Lf=6.4*(1-.18*Math.max(0,s)),hr=1.15,yy=SY-(mv?s*.4:0),sx=sg*SX;
  if(atk>0){const pu=(front&&sg>0)||(back&&sg<0);
   if(pu){ // tinju: tarik kepalan ke bahu, lalu dorong lurus (memendek karena menuju / menjauhi kamera)
    const k=xe*(1-rc);
    if(front){ua=mix3(ua,-sg*.45,sg*.55);fa=mix3(fa,sg*2.7,sg*.2);Lu=mix3(Lu,6.6,3.8);Lf=mix3(Lf,5.6,3.4);hr=mix3(hr,1.2,2.2);sx=sg*(SX-1.6*k);yy-=.5*k}
    else{ua=mix3(ua,-sg*.45,-sg*2.9);fa=mix3(fa,sg*2.7,-sg*3.0);Lu=mix3(Lu,6.6,4.8);Lf=mix3(Lf,5.6,4);hr=mix3(hr,1.2,.95);yy-=.8*k}}
   else{const g=Math.sin(pr*Math.PI);if(back){ua+=(-sg*1.5-ua)*g;fa+=(-sg*2.4-fa)*g;Lu+=(5.2-Lu)*g;Lf+=(4-Lf)*g;yy-=.4*g}else{ua+=(-sg*.3-ua)*g;fa+=(sg*2.4-fa)*g;Lu+=(6.6-Lu)*g;Lf+=(5.6-Lf)*g}}} // tangan satunya menjaga
  arm(sx,yy,ua,fa,Lu,Lf,s<-.3&&!back,hr)};
 const armSide=near=>{if(NOARM==3)return;if(near&&wp)return;if(!near&&wp&&oh>0)return;const q=ph+(near?Math.PI:0),s=Math.sin(q)*mv;
  let ua=-fw*.55*s+fw*.04,fa=ua-fw*(.18+.42*Math.max(0,s)),Lu=7.2,Lf=6.4,hr=1.15,sx=near?fw*.3:-fw*.6;
  if(atk>0){
   if(near){ // tinju lurus ke depan: tarik ke belakang, hantam, kembali
    ua=mix3(ua,fw*.3,-fw*1.5);fa=mix3(fa,-fw*2.3,-fw*1.58);hr=mix3(hr,1.2,1.7);sx+=fw*(1.6*xe*(1-rc)-.7*wc*(1-xe)*(1-rc))}
   else{const g=Math.sin(pr*Math.PI);ua+=(-fw*.5-ua)*g;fa+=(-fw*1.9-fa)*g}} // tangan belakang menjaga
  const h=arm(sx,SY+.3,ua,fa,Lu,Lf,!near,hr);
  if(near&&atk>0&&!wp){const k=xe*(1-rc*2);if(k>.05){cx.save();cx.strokeStyle='rgba(255,255,255,'+(.6*k)+')';cx.lineWidth=.9;cx.lineCap='round';
    for(let j=-1;j<=1;j++){cx.beginPath();cx.moveTo(h[0]-fw*(3.2+Math.abs(j)),h[1]+j*1.7);cx.lineTo(h[0]-fw*(8.5+Math.abs(j)*2),h[1]+j*2.1);cx.stroke()}cx.restore()}}};

 // ---- senjata: ayunan sungguhan (siap → angkat → tebas → ikuti → kembali), lengan 2 ruas dengan siku ----
 // kunci pose: [jarak pergelangan dari bahu, sudut arah pergelangan, sudut bilah] dalam bingkai "menghadap kanan / keluar"; m = cermin
 const WK=side?{m:fw,r:[8.8,.77,-.95],c:[10.5,3.92,-1.95],x:[12.6,6.6,.9],q:[8.8,7.05,-.95],P:[-fw*.5,1]}
  :front?{m:1,r:[6,1.14,-1],c:[10.8,-.98,-1.35],x:[9.2,1.96,2.2],q:[6,1.14,-1],P:[.6,1]}
  :{m:-1,r:[6,1.14,-1],c:[10.8,-.98,-1.2],x:[5,-2.21,-2.24],q:[6,-5.14,-1],P:[-.6,1]};
 const wpAt=(a,b,r)=>{const g=i=>r>0?WK.x[i]+(WK.q[i]-WK.x[i])*r:WK.r[i]+(WK.c[i]-WK.r[i])*a+(WK.x[i]-WK.c[i])*b;
  const rho=g(0),ga=g(1),th=g(2)+(atk>0?0:Math.sin(t*2.2)*.05),bx=front?SX:back?-SX:fw*.3,
   sx=bx+(side?fw*(1.8*b*(1-r)-.7*a*(1-b)*(1-r)):0),sy=SY+(side?.3:0);
  return{sx,sy,dx:WK.m*Math.cos(th),dy:Math.sin(th),wx:sx+WK.m*rho*Math.cos(ga),wy:sy+rho*Math.sin(ga)}};
 const ikA=(Sx,Sy,Tx,Ty,P)=>{let vx=Tx-Sx,vy=Ty-Sy,D=Math.hypot(vx,vy)||1;const Lu=7.2,Lf=6.4,m=Lu+Lf-.3;if(D>m){vx*=m/D;vy*=m/D;Tx=Sx+vx;Ty=Sy+vy;D=m}if(D<1.2)D=1.2;
  const ux=vx/D,uy=vy/D,an=(Lu*Lu-Lf*Lf+D*D)/(2*D),hh=Math.sqrt(Math.max(0,Lu*Lu-an*an)),nx=-uy,ny=ux,k=Math.max(-1,Math.min(1,(nx*P[0]+ny*P[1])*4)),
   ex=Sx+ux*an+nx*hh*k,ey=Sy+uy*an+ny*hh*k;return[Math.atan2(-(ex-Sx),ey-Sy),Math.atan2(-(Tx-ex),Ty-ey),Math.hypot(ex-Sx,ey-Sy),Math.hypot(Tx-ex,Ty-ey)]};
 const WPN=()=>{if(!wp)return;
  const w=wpAt(wc,xe,rc),Lu=7.2,Lf=6.4,Sx=w.sx,Sy=w.sy;let Wx=w.wx,Wy=w.wy,vx=Wx-Sx,vy=Wy-Sy,D=Math.hypot(vx,vy)||1;
  const mxr=Lu+Lf-.3;if(D>mxr){Wx=Sx+vx/D*mxr;Wy=Sy+vy/D*mxr;vx=Wx-Sx;vy=Wy-Sy;D=mxr}
  // siku: IK dua ruas, condong ke bawah/belakang supaya terlihat wajar saat tangan diangkat
  const ux=vx/D,uy=vy/D,an=(Lu*Lu-Lf*Lf+D*D)/(2*D),hh=Math.sqrt(Math.max(0,Lu*Lu-an*an)),n1x=-uy,n1y=ux,sg_=Math.max(-1,Math.min(1,(n1x*WK.P[0]+n1y*WK.P[1])*4)),
   ex=Sx+ux*an+n1x*hh*sg_,ey=Sy+uy*an+n1y*hh*sg_,
   ua=Math.atan2(-(ex-Sx),ey-Sy),fa=Math.atan2(-(Wx-ex),Wy-ey),Lu2=Math.hypot(ex-Sx,ey-Sy),Lf2=Math.hypot(Wx-ex,Wy-ey);
  // jejak tebasan
  const ta=pr<.3?0:pr<.5?1:Math.max(0,1-(pr-.5)/.14);
  if(ta>0&&!fl){const Lw=wp.a?19:6.6+wp.l*1.2,P_=[],M_=[];
   for(let k=0;k<8;k++){const q=Math.max(.2,pr-k*.012),[a2,b2,r2]=phs(q),z=wpAt(a2,b2,r2);P_.push([z.wx+z.dx*Lw,z.wy+z.dy*Lw]);M_.push([z.wx+z.dx*Lw*.62,z.wy+z.dy*Lw*.62])}
   cx.save();cx.globalAlpha=.24*ta;cx.fillStyle='#fff';cx.beginPath();cx.moveTo(P_[0][0],P_[0][1]);for(let k=1;k<8;k++)cx.lineTo(P_[k][0],P_[k][1]);for(let k=7;k>=0;k--)cx.lineTo(M_[k][0],M_[k][1]);cx.closePath();cx.fill();
   cx.globalAlpha=.6*ta;cx.strokeStyle='#fff';cx.lineWidth=1;cx.lineCap='round';cx.beginPath();cx.moveTo(P_[0][0],P_[0][1]);for(let k=1;k<8;k++)cx.lineTo(P_[k][0],P_[k][1]);cx.stroke();cx.restore()}
  let G=null;
  if(oh>0&&NOARM!=3){ // tangan kedua ikut menggenggam gagang
   const go=wp.a?4.5:-1.4,Gx=Wx+w.dx*go,Gy=Wy+w.dy*go,os=side?[-fw*.6,SY+.3]:front?[-SX,SY]:[SX,SY],rx=os[0]+(side?-fw*.5:0),ry=os[1]+12,
    tx=rx+(Gx-rx)*oh,ty=ry+(Gy-ry)*oh,q=ikA(os[0],os[1],tx,ty,[side?-fw*.5:front?-.6:.6,1]);G=[Gx,Gy];
   arm(os[0],os[1],q[0],q[1],q[2],q[3],side,1.4)}
  const h=arm(Sx,Sy,ua,fa,Lu2,Lf2,false,1.5);
  cx.save();cx.translate(h[0],h[1]);cx.rotate(Math.atan2(w.dy,w.dx));if(WK.m<0)cx.scale(1,-1);
  if(wp.a){shape('#6b4423',[-2,-1.2,15,-1.2,15,1.2,-2,1.2],.8);shape(wp.c,[11,-6,19,-5,19,4.5,11,3.5],.9);if(!fl){cx.fillStyle='rgba(255,255,255,.4)';cx.fillRect(17.5,-4.6,1.2,8.6)}}
  else{shape('#5a3a1c',[-2.4,-1.3,3,-1.3,3,1.3,-2.4,1.3],.8);shape('#b8b8c0',[3,-4,4.6,-4,4.6,4,3,4],.8);shape(wp.c,[4.6,-1.9,4.6+wp.l*1.2,-1.9,6.6+wp.l*1.2,0,4.6+wp.l*1.2,1.9,4.6,1.9],.9);if(!fl){cx.fillStyle='rgba(255,255,255,.45)';cx.fillRect(5,-1.5,wp.l*1.2,.7)}}
  cx.restore();dot(K.sk,h[0],h[1],1.6);if(G&&oh>.5)dot(side?K.skD:K.sk,G[0],G[1],1.4)};

 // ---- badan ----
 const torso=()=>{const y0=-36.4+up,y1=-25.8+up;
  if(side){shape(K.sh,[-fw*3.2,y0+.6,fw*2.2,y0+.2,fw*3.4,y0+3.4,fw*3.4,y1,-fw*3.2,y1]);
   flat(K.shD,[-fw*3.2,y0+.8,-fw*1.6,y0+.6,-fw*1.5,y1-.2,-fw*3.2,y1-.2]);
   shape('#27346b',[-fw*2.8,y0+1,fw*1.4,y0+.6,fw*2.4,y1,-fw*2.8,y1],.8);shape(K.sash,[-fw*1.4,y0+.2,fw*.4,y0+.2,fw*3.2,y1-1.2,fw*1.6,y1-1.2],.7);
   return}
  shape(K.sh,[-SX-.6,y0+1.4,-SX+1.2,y0,SX-1.2,y0,SX+.6,y0+1.4,5,y0+6,4.8,y1-1.2,4.6,y1,-4.6,y1,-4.8,y1-1.2,-5,y0+6]);
  flat(K.shD,[-SX-.2,y0+1.3,-SX+1.6,y0+.6,-2.6,y1-.2,-4.1,y1-.2,-4.3,y1-1.5]);           // bayangan kiri (ungu keabuan)
  if(!fl){cx.save();cx.beginPath();cx.moveTo(-SX-.6,y0+1.4);cx.lineTo(-SX+1.2,y0);cx.lineTo(SX-1.2,y0);cx.lineTo(SX+.6,y0+1.4);cx.lineTo(5,y0+6);cx.lineTo(4.8,y1-1.2);cx.lineTo(4.6,y1);cx.lineTo(-4.6,y1);cx.lineTo(-4.8,y1-1.2);cx.lineTo(-5,y0+6);cx.closePath();cx.clip();
   const tg=cx.createLinearGradient(-5,0,5,0);tg.addColorStop(0,'rgba(0,0,0,0)');tg.addColorStop(.62,'rgba(0,0,0,0)');tg.addColorStop(1,'rgba(120,100,130,.28)');cx.fillStyle=tg;cx.fillRect(-6,y0,12,y1-y0+1);
   cx.fillStyle='rgba(154,134,150,.22)';cx.beginPath();cx.moveTo(1.2,y0+4);cx.quadraticCurveTo(2.6,(y0+y1)/2,2.2,y1);cx.lineTo(3.4,y1);cx.quadraticCurveTo(4,(y0+y1)/2,2.4,y0+4);cx.fill();cx.restore()}
  if(back)shape('#27346b',[-4.3,y0+.4,4.3,y0+.4,3.9,y0+5,4.4,y1,-4.4,y1,-3.9,y0+5],.8);
  if(front){[-1,1].forEach(q=>shape(q<0?'#27346b':'#1f2a58',[q*2.7,y0+.2,q*4.3,y0+1,q*3.9,y0+5,q*4.5,y1,q*1.1,y1,q*.8,y0+4.4],.8));
   shape(K.sk,[-1.7,y0-.2,1.7,y0-.2,0,y0+3.4],.6);shape(K.sh,[-1.9,y0-.3,-.1,y0+3.4,-1.2,y0+3.6,-2.9,y0+.4],.6);shape(K.sh,[1.9,y0-.3,.1,y0+3.4,1.2,y0+3.6,2.9,y0+.4],.6);
   cx.strokeStyle=c('#f2bd3c');cx.lineWidth=.6;cx.beginPath();cx.moveTo(-2.4,y0+.2);cx.quadraticCurveTo(0,y0+2.6,2.4,y0+.2);cx.stroke()}   // tali leher
  const s=back?1:-1;shape(K.sash,[s*(SX-1.6),y0,s*(SX-.1),y0+.8,-s*2.6,y1-.4,-s*4,y1-.8],.8);flat(K.sashD,[s*(SX-.1),y0+.8,s*(SX-.6),y0+1.6,-s*2.9,y1-.3,-s*2.6,y1-.4]);
  if(front){dot('#f2bd3c',-2.7,y0+2,1.1,.7);dot('#46e0d6',0,y0+3,.7,.6)}};
 const jkBack=()=>{const J=K.jk;if(!J||!J.long)return;const y0=-36.4+up,y1=y0+21,sw=mv?Math.sin(ph*1.1+1)*1.4:Math.sin(t*1.4)*.5;
  if(side){const b=-fw;shape(J.m,[b*1.2,y0+.4,b*3.9,y0+.6,b*6.4+b*sw*.4,y1,b*.4+b*sw*.3,y1+.8],.9);flat(J.d,[b*3,y0+2,b*3.8,y0+2,b*5.5+b*sw*.3,y1-.4,b*4.3,y1-.2]);return}
  shape(J.m,[-5.4,y0+.6,5.4,y0+.6,7.4+sw,y1,3.6+sw*.6,y1+1.2,sw*.5,y1+.4,-3.6+sw*.6,y1+1.2,-7.4+sw,y1],.9);
  flat(J.d,[-1,y0+3,1,y0+3,1.8+sw*.5,y1,-1.8+sw*.5,y1]);if(back)flat(J.d,[-5.4,y0+.6,-3.6,y0+.6,-5+sw,y1-.4,-7+sw,y1-.4])};
 const jkOver=()=>{const J=K.jk;if(!J)return;const y0=-36.4+up,y1=-25.8+up;
  if(side){shape(J.col,[-fw*3.8,y0-.6,fw*2.8,y0-1,fw*3.6,y0+1.4,fw*.4,y0+2.2,-fw*3.8,y0+2],.8);if(J.sh)shape(J.sh[2],[fw*2.5,y0+2,fw*3.5,y0+2,fw*3.6,y1+1.6,fw*2.5,y1+1.6],.6);return}
  if(front&&J.sh){[-1,1].forEach(q=>shape(J.sh[1],[q*1,y0+2.6,q*(SX+.4),y0+1.4,q*5.2,y0+6,q*5,y1+1.8,q*.9,y1+1.8],.8));shape(J.sh[3],[-.5,y0+2.8,.5,y0+2.8,.5,y1+1.8,-.5,y1+1.8],0)}
  if(back&&J.sh)shape(J.sh[1],[-5,y0+1,5,y0+1,5,y1+1.8,-5,y1+1.8],.8);
  shape(J.col,[-SX-.5,y0+.6,-2.4,y0-1.2,2.4,y0-1.2,SX+.5,y0+.6,SX-.8,y0+3,front?1.6:0,y0+(front?3.6:2),front?-1.6:0,y0+(front?3.6:2),-SX+.8,y0+3],.9);
  if(J.orn=='leather'){const LD='#3a2410',LP='#6b4426';
   if(side){shape(LP,[-fw*1.8,y0-1.2,fw*2.4,y0-1.4,fw*3.4,y0+1,fw*3.1,y0+3.4,-fw*1.8,y0+3.2],.7);flat(LD,[-fw*2.2,y0+3.8,fw*2.8,y0+3.8,fw*2.8,y0+4.6,-fw*2.2,y0+4.6])}
   else{[-1,1].forEach(q=>shape(LP,[q*(SX-3),y0-1.3,q*(SX+1.2),y0-.2,q*(SX+1.6),y0+2.4,q*(SX+.2),y0+3.6,q*(SX-2.6),y0+2],.7));
    if(front){flat(LD,[-4.4,y0+2.8,-2.8,y0+2.8,4.6,y1,3,y1]);flat(LD,[4.4,y0+2.8,2.8,y0+2.8,-4.6,y1,-3,y1]);shape('#d8b040',[-1.1,y0+5.2,1.1,y0+5.2,1.1,y0+7.2,-1.1,y0+7.2],.5)}
    else flat(LD,[-4.6,y0+3.4,4.6,y0+3.4,4.6,y0+4.4,-4.6,y0+4.4])}}
  else if(J.orn=='fang'){const FT='#f2ecd8';
   if(side){for(let i=0;i<3;i++)shape(FT,[fw*(-2.4+i*1.9),y0+3,fw*(-1.4+i*1.9),y0+3,fw*(-1.9+i*1.9),y0+5.8],.45);shape(FT,[-fw*1.2,y0+.2,-fw*3.4,y0-3,fw*.2,y0-.2],.6)}
   else{if(front)for(let i=0;i<5;i++){const x0=-4+i*2;shape(FT,[x0-.9,y0+3.2,x0+.9,y0+3.2,x0,y0+6.2],.45)}
    [-1,1].forEach(q=>shape(FT,[q*(SX-.8),y0+.4,q*(SX+2.4),y0-3.2,q*(SX+1.2),y0+2.2],.6));
    if(back)flat('#24140a',[-4.6,y0+3.4,4.6,y0+3.4,4.6,y0+4.4,-4.6,y0+4.4])}}
  if(front&&!J.sh)dot('#f2bd3c',0,y0+2.6,1,.7)};
 const belt=()=>{const y1=-25.8+up,ww=side?3.4:4.9;
  shape(K.p,[-ww-.2,y1+1,ww+.2,y1+1,ww+.4,y1+3.4,-ww-.4,y1+3.4],0);
  shape(K.belt,[-ww-.3,y1-.6,ww+.3,y1-.6,ww+.3,y1+1.4,-ww-.3,y1+1.4],.8);
  if(!fl){cx.fillStyle=K.belt2;cx.fillRect(-ww-.1,y1-.1,ww*2+.2,.55);cx.fillStyle=K.beltD;cx.fillRect(-ww-.1,y1+.9,ww*2+.2,.4)}
  if(!back)shape('#46e0d6',[(side?fw*2.4:0)-1,y1-.5,(side?fw*2.4:0)+1,y1-.5,(side?fw*2.4:0)+1,y1+1.3,(side?fw*2.4:0)-1,y1+1.3],.6)};
 const tails=()=>{if(back)return;const y1=-24.4+up,sw=mv?Math.sin(ph*1.1)*.9:Math.sin(t*1.6)*.25;
  const strap=(x0,len,ph2)=>{const pts=[];for(let j=0;j<=4;j++){const u=j/4;pts.push([x0+(side?-fw*u*u*1.5:0)+sw*u*u*(ph2),y1+u*len,1.25-u*.15])}
   limb(K.belt,pts,.6);if(!fl)limb(K.belt2,pts.map(q=>[q[0],q[1],.5]),0);const q=pts[3];cx.fillStyle=K.cuff;cx.fillRect(q[0]-1,q[1],2,.9)};
  if(side)strap(fw*2.2,7.5,1);else{strap(-2.2,8.5,1);strap(.5,7,-.8)}};
 const cape=()=>{const x0=back?-4.2:front?4.4:-fw*3,y0=-24.2+up,sw=mv?Math.sin(ph*1.1+1)*1.2:Math.sin(t*1.4)*.4,o=front?1:back?-1:-fw;
  const k=sw*1.2;shape(K.cape,[x0-1.4,y0,x0+1.4,y0,x0+o*2.4+1.8+k,y0+9,x0+o*2.6+1.5+k,y0+13,x0+o*1.8+k,y0+11,x0+o*1.2-.6+k,y0+13.6,x0+o*1.4-1.8+k,y0+9],.9);
  if(!fl){cx.strokeStyle=K.capeD;cx.lineWidth=.6;cx.beginPath();cx.moveTo(x0,y0+1);cx.lineTo(x0+o*1.6+k,y0+10.5);cx.stroke()}};

 // ---------- kepala & rambut (dijiplak dari gambar acuan; satuan = 1/28 unit) ----------
 const head=()=>{
  const M=HB_MOOD,blink=HB_BLINK||(!HB_NOBLINK&&((t+.7)%4.3)<.13),sw=(mv?Math.sin(ph*2):Math.sin(t*1.5))*4;
  const P=s=>new Path2D(s),ink=(path,fill,w=26)=>{cx.lineJoin='round';cx.lineCap='round';cx.strokeStyle=OL;cx.lineWidth=w;cx.stroke(path);cx.fillStyle=fl?'#fff':fill;cx.fill(path)};
  const line=(d,col,w,a=1)=>{if(fl)return;cx.globalAlpha=a;cx.strokeStyle=col;cx.lineWidth=w;cx.stroke(P(d));cx.globalAlpha=1};
  const oval=(col,x,y,rx,ry,a=1)=>{cx.globalAlpha=a;cx.fillStyle=fl?'#fff':col;cx.beginPath();cx.ellipse(x,y,rx,ry,0,0,7);cx.fill();cx.globalAlpha=1};
  const grad=(y0,y1,a,b)=>{const g=cx.createLinearGradient(0,y0,0,y1);g.addColorStop(0,a);g.addColorStop(1,b);return g};
  const hairG=grad(60,470,'#ff7a2e','#c02e17'),backG=grad(200,540,'#d4401b','#8e1e10');
  const shine=d=>{if(!fl){cx.fillStyle='#ffc47c';cx.fill(P(d))}};
  const eye=(x,y,w,h,q)=>{if(blink){line(`M${x-w} ${y} Q${x} ${y+16} ${x+w} ${y}`,OL,11);return}
   const e=P(`M${x-w} ${y-4} C${x-w*.7} ${y-h*1.1} ${x+w*.7} ${y-h*1.1} ${x+w} ${y-6} C${x+w*.9} ${y+h*.7} ${x+w*.4} ${y+h} ${x} ${y+h} C${x-w*.6} ${y+h} ${x-w*.9} ${y+h*.5} ${x-w} ${y-4}Z`);
   cx.save();cx.fillStyle='#fff';cx.fill(e);cx.clip(e);
   oval(grad(y-h,y+h,'#0a4552','#7ff0e6'),x+q*3,y+3,w*.74,h*.98);oval('#07252d',x+q*3,y-1,w*.34,h*.5);
   oval('#fff',x-w*.3,y-h*.36,w*.28,h*.25);oval('#fff',x+w*.35,y+h*.42,w*.13,h*.11);cx.restore();
   line(`M${x-w-4} ${y-6} C${x-w*.6} ${y-h*1.15} ${x+w*.7} ${y-h*1.15} ${x+w+5} ${y-8}`,OL,13);
   line(`M${x-w*.5} ${y+h+1} Q${x} ${y+h+5} ${x+w*.5} ${y+h}`,'#7a3a30',5,.7)};
  cx.save();cx.translate(0,-40+up);cx.scale(1/28,1/28);
  if(back){cx.translate(-300,-391);
   const B=P('M308 48 L346 122 L430 90 L420 172 L496 178 L452 232 L492 300 L444 322 L470 400 L430 396 L440 480 L390 440 L355 505 L320 452 L285 510 L255 448 L205 500 L190 438 L135 478 L160 396 L118 402 L148 326 L94 298 L148 232 L96 178 L174 170 L168 82 L252 124Z');
   ink(B,hairG);
   [[160,330],[195,420],[255,440],[320,440],[385,420],[435,330]].forEach(([x,y])=>line(`M300 140 Q${(x+300)/2+(x-300)*.3} ${y*.55} ${x+sw} ${y}`,'#7d1c10',7,.8));
   shine('M165 245 L205 212 L213 232 L245 197 L258 222 L295 194 L312 218 L345 197 L357 224 L390 214 L397 234 L435 247 L385 240 L378 258 L345 228 L328 248 L300 224 L270 246 L250 230 L222 255 L212 238Z');
  }else if(front){cx.translate(-300,-391);
   ink(P('M308 48 L346 122 L430 90 L420 172 L496 178 L452 232 L492 300 L444 322 L470 405 L432 398 L450 535 L392 475 L360 440 L240 440 L205 485 L150 528 L170 420 L122 415 L150 326 L94 298 L148 232 L96 178 L174 170 L168 82 L252 124Z'),backG);
   cx.fillStyle=fl?'#fff':K.skD;cx.fillRect(272,450,56,50);
   ink(P('M196 300 C196 380 204 428 236 460 C258 482 280 492 300 492 C322 492 346 480 368 458 C396 426 402 380 402 300 C380 220 220 220 196 300Z'),grad(260,490,'#f3c3a0','#fbdcc0'),18);
   if(!fl){oval('#f2837a',224,420,24,13,.38);oval('#f2837a',374,414,24,13,.38)}
   if(M=='senang'&&!blink){line('M205 382 Q238 345 271 382',OL,13);line('M319 377 Q352 340 385 377',OL,13)}
   else{const k=M=='kaget'||M=='takut'?1.18:M=='marah'?.7:M=='mikir'?.8:1;eye(238,373,33,36*k,1);eye(352,368,33,36*k,-1)}
   if(M=='malu'){oval('#e8605a',224,420,34,17,.6);oval('#e8605a',374,414,34,17,.6)}
   if(M=='sedih')oval('#8fd4f4',212,428,9,20);
   if(M=='takut'||M=='kaget')oval('#8fd4f4',424,330,11,18);
   line('M291 405 L301 416 L292 419','#b0705a',7);
   if(HB_TALK||M=='kaget'||M=='takut')oval('#6a1f22',299,451,HB_TALK?15:11,M=='senang'?14:11);
   else if(M=='marah'||M=='sedih')line('M276 456 Q298 434 322 454','#8a2f2a',9);
   else if(M=='mikir')line('M282 452 L320 444','#8a2f2a',9);
   else if(M=='senang')line('M266 440 Q298 478 332 436','#8a2f2a',11);
   else line('M274 444 Q298 464 324 440','#8a2f2a',9);
   const C=P('M308 48 L346 122 L430 90 L420 172 L496 178 L452 232 L492 300 L444 322 L462 385 L424 368 L440 465 L396 410 L388 318 L368 350 L350 285 L330 326 L312 272 L276 376 L262 288 L226 338 L220 284 L200 348 L192 312 L196 420 L160 462 L166 382 L128 395 L150 326 L94 298 L148 232 L96 178 L174 170 L168 82 L252 124Z');
   ink(C,hairG,22);
   ['M300 140 Q230 200 190 300','M300 140 Q250 210 226 322','M300 140 Q268 200 266 278','M300 140 Q312 200 314 262','M300 140 Q350 200 352 270','M300 140 Q392 200 392 308','M300 140 Q440 220 440 300'].forEach(d=>line(d,'#7d1c10',7,.85));
   shine('M160 250 L205 212 L212 232 L245 195 L258 220 L295 192 L312 216 L345 195 L357 222 L390 212 L397 232 L432 248 L385 238 L378 256 L345 226 L328 246 L300 222 L270 244 L250 228 L222 253 L212 236Z');
   const B_={marah:[292,328],sedih:[326,298],takut:[326,294],kaget:[288,292],senang:[302,306]}[M]||[316,314];
   line(`M208 ${B_[1]} L262 ${B_[0]}`,'#6a2412',M?11:7,M?1:.55);line(`M388 ${B_[1]-6} L332 ${B_[0]-4}`,'#6a2412',M?11:7,M?1:.55);
  }else{cx.scale(fw,1);cx.translate(-260,-391);
   ink(P('M130 78 L196 140 L300 60 L322 130 L410 128 L370 215 L330 260 L230 450 L170 480 L115 560 L122 470 L35 490 L90 380 L20 375 L80 300 L40 285 L100 262 L45 185 L145 170Z'),backG);
   cx.fillStyle=fl?'#fff':K.skD;cx.fillRect(238,440,60,70);
   ink(P('M180 290 C220 220 330 240 340 320 C342 350 362 380 378 398 C372 408 358 408 352 410 C356 435 354 458 340 478 C326 494 300 496 276 484 C240 466 200 420 180 360Z'),grad(260,490,'#f3c3a0','#fbdcc0'),18);
   if(!fl)oval('#f2837a',312,420,24,13,.38);
   eye(316,368,24,37,1);
   line('M316 446 Q334 456 350 436','#8a2f2a',9);
   ink(P('M225 345 C195 335 192 395 222 412 C240 420 248 405 246 385 C244 355 238 348 225 345Z'),K.sk,14);line('M222 365 Q206 372 222 392','#a8644e',7);
   ink(P('M130 78 L196 140 L300 60 L322 130 L410 128 L370 215 L405 335 L352 302 L346 385 L312 292 L298 330 L282 292 L278 455 L238 330 L222 345 L232 410 L170 372 L130 440 L128 380 L60 420 L90 330 L40 285 L100 262 L45 185 L145 170Z'),hairG,22);
   ['M245 140 Q130 180 90 270','M245 140 Q170 210 150 350','M245 140 Q215 230 212 330','M245 140 Q285 200 280 285','M245 140 Q330 190 342 300','M245 140 Q350 150 388 230'].forEach(d=>line(d,'#7d1c10',7,.85));
   shine('M95 235 L145 212 L150 232 L188 196 L200 222 L240 196 L256 220 L292 205 L296 228 L340 228 L368 262 L320 245 L312 262 L284 232 L262 252 L236 226 L205 252 L188 232 L155 256 L145 238Z');
  }
  cx.restore()};

 // ---- urutan gambar ----
 if(back)WPN();
 if(side){armSide(false);drawLeg(1);drawLeg(0);if(true)cape();jkBack();torso();jkOver();belt();tails();head();armSide(true);WPN()}
 else if(front){jkBack();cape();drawLeg(0);drawLeg(1);torso();jkOver();belt();tails();armFront(-1);armFront(1);head();WPN()}
 else{drawLeg(0);drawLeg(1);torso();jkOver();belt();cape();jkBack();armFront(-1);armFront(1);head()}
 cx.restore()}

// ---------- potret wajah pemain ----------
function hbFace(cv){const g=cv.getContext('2d');
 const BW=cv._bw||(cv._bw=cv.width),BH=cv._bh||(cv._bh=cv.height),S=4;if(cv.width!=BW*S){cv.width=BW*S;cv.height=BH*S}
 const W=cv.width,H=cv.height,o=cx;
 g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,W,H);g.imageSmoothingEnabled=true;g.imageSmoothingQuality='high';
 const bg=g.createRadialGradient(W/2,H*.36,2,W/2,H/2,Math.max(W,H)*.78);bg.addColorStop(0,'#bfe8a0');bg.addColorStop(.5,'#58a850');bg.addColorStop(1,'#1d5a2c');g.fillStyle=bg;g.fillRect(0,0,W,H);
 const sc=Math.min(W,H)/24,pr=p.raft,pd=p.dead;cx=g;HB_NOBLINK=1;p.raft=0;p.dead=0;
 try{g.save();g.translate(W/2,H*.5+39.3*sc+H*.1);g.scale(sc,sc);hbPlayer(0,0,0,0,null,0,0);g.restore()}catch(e){console.error(e)}finally{cx=o;HB_NOBLINK=0;p.raft=pr;p.dead=pd}
 return true}

function hbFaceNpc(cv,pal){const g=cv.getContext('2d');
 const BW=cv._bw||(cv._bw=cv.width),BH=cv._bh||(cv._bh=cv.height),S=4;if(cv.width!=BW*S){cv.width=BW*S;cv.height=BH*S}
 const W=cv.width,H=cv.height,o=cx,T=hbTraits(pal);
 g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,W,H);g.imageSmoothingEnabled=true;
 const bg=g.createRadialGradient(W/2,H*.36,2,W/2,H/2,Math.max(W,H)*.78);bg.addColorStop(0,'#bfe8a0');bg.addColorStop(.5,'#58a850');bg.addColorStop(1,'#1d5a2c');g.fillStyle=bg;g.fillRect(0,0,W,H);
 const sc=H*.8/15;cx=g;
 try{ch0(W/2,H*.5+33.3*T.hf*sc+H*.04,0,0,0,pal,sc,0,null,0,0)}catch(e){console.error(e)}finally{cx=o}
 return true}

function animal(a){cx.save();cx.translate(Math.round(a.x),Math.round(a.y));const hp=a.mv?Math.abs(Math.sin(a.ph))*4:0,f=a.d==2?-1:1;cx.scale(f,1);const F=(c,x,y,w,h)=>{cx.fillStyle=a.fl>0?'#fff':c;cx.fillRect(x,y,w,h)};cx.fillStyle='rgba(0,0,0,.25)';cx.beginPath();cx.ellipse(0,1,a.dr?11:7,3,0,0,7);cx.fill();cx.translate(0,-hp);
 if(a.dr){const lg=a.mv?Math.sin(a.ph)*3:0;F('#6b4423',-8+lg,-10+hp,2,10);F('#6b4423',5-lg,-10+hp,2,10);F('#8a5a2c',-9,-18,19,9);F('#a9743e',-9,-18,19,3);F('#8a5a2c',8,-26,5,10);F('#8a5a2c',10,-28,6,5);F('#d8c898',11,-33,1,6);F('#d8c898',14,-33,1,6);F('#fff',-10,-16,3,3)}
 else{F('#b8a090',-6,-8,12,7);F('#c9b4a0',-6,-8,12,2);F('#b8a090',4,-12,6,6);F('#b8a090',5,-18,2,7);F('#b8a090',8,-18,2,7);F('#fff',-8,-7,3,3);F('#222',8,-10,1,1)}cx.restore()}
// render
function render(){const h=hr();cx.setTransform(1,0,0,1,0,0);cx.fillStyle='#4e9a2e';cx.fillRect(0,0,W,H);
 const tcx=p.x-W/Z/2,tcy=p.y-14-H/Z/2;camx+=(tcx-camx)*.18;camy+=(tcy-camy)*.18;const cxm=Math.round(camx*Z)/Z,cym=Math.round(camy*Z)/Z;
 cx.setTransform(Z,0,0,Z,-cxm*Z,-cym*Z);const x0=Math.max(0,Math.floor(cxm/T)),y0=Math.max(0,Math.floor(cym/T)),x1=Math.min(N-1,Math.ceil((cxm+W/Z)/T)),y1=Math.min(N-1,Math.ceil((cym+H/Z)/T));
 const L=[];lights.length=0;
 for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++){const i=y*N+x,k=g[i],px=x*T,py=y*T;
  if(!k){v9Water(x,y,px,py,i)}
  else cx.drawImage(k==2&&bm[i]?GB[bm[i]][hs(x,y)*4|0]:GS[k][k==2?(hs(x,y)*4|0):(hs(x,y)*2|0)],px,py);
  if(mud[i]&&!o[i]&&!fl[i])mudDraw(i,x,y,px,py);if(!o[i]&&!fl[i]&&DECO[i])decoDraw(i,x,y,px,py);if(fl[i])cx.drawImage(FL,px,py);if(FLK.has(o[i]))cx.drawImage(o[i]==47?brgSpr(i):SPR[o[i]][0],px,py);if(o[i]==23)cropDraw(i,px,py)}
 for(let y=y0;y<=y1+1&&y<N;y++)for(let x=x0;x<=x1;x++){const i=y*N+x,k=o[i];if(!k||FLK.has(k))continue;const px=x*T,py=(y+1)*T;
  if(k==10){L.push({y:py-4,f:()=>{cx.fillStyle='#777';for(let a=0;a<8;a++)cx.fillRect(px+16+Math.cos(a*.785)*10-3,py-14+Math.sin(a*.785)*5-2,6,5);const fh=8+Math.sin(t*14+x)*3;cx.fillStyle='#e8501c';cx.fillRect(px+10,py-14-fh,12,fh+3);cx.fillStyle='#ffb020';cx.fillRect(px+13,py-14-fh*.7,6,fh*.7+2);cx.fillStyle='#fff3a0';cx.fillRect(px+15,py-14-fh*.3,3,4)}});lights.push([px+16,py-16,110]);continue}
  const sp=BSP(i,k)||SPR[k][k==1?(hs(x,y)>.5?1:0):0],ox=px+(T-sp.width)/2,oy=py-sp.height+(k==1?2:k==5?-2:0);{const lk=LK[k];if(lk)lights.push([px+16,py+lk[0],lk[1]])}
  L.push({y:py,f:()=>{if(oh[i]<HP[k]&&BLD.has(k)){cx.globalAlpha=1}drawObj(i,k,sp,ox,oy,px);if(k==8){const v=(DR.get(i)||{v:0}).v;if(v>0){cx.fillStyle='#1a0f06';cx.fillRect(ox+6,oy+18,20,26);const w=20*(1-v*.82);cx.fillStyle='#6b3d18';cx.fillRect(ox+6,oy+18,w,26);cx.fillStyle='#4a2a10';cx.fillRect(ox+6,oy+18,w,2);cx.fillStyle='#e0b040';cx.fillRect(ox+6+w-5,oy+32,3,3)}}if(0){cx.fillStyle='rgba(0,0,0,.35)';cx.fillRect(ox+4,oy+16,2,10);cx.fillRect(ox+20,oy+22,2,9)}}})}
 L.push({y:p.y,f:()=>ch(p.x,p.y,p.d,p.ph,p.mv,{s:'#e0ac82',sh:'#3b7dd8',p:'#3a3f6b',h:'#2a1b12'},1,p.atk,sel?dmgW()[sel]:null,0,flash>.15)});
 NPCS.forEach((n,k)=>L.push({y:n.y,f:()=>{ch(n.x,n.y,n.d,n.ph,n.mv,n.pal,1,0,null);cx.textAlign='center';cx.font='bold 10px sans-serif';cx.fillStyle='#000';cx.fillText(n.n,n.x+1,n.y-47);cx.fillStyle='#fff';cx.fillText(n.n,n.x,n.y-48);if(n.st!='in'&&(k>0||QS[qi]||storyReady(k))){cx.font='bold 13px sans-serif';cx.fillStyle='#ffd24a';cx.fillText(storyReady(k)?'📖':k?'💬':'❗',n.x,n.y-60)}}}));
 vilPush(L);en.forEach(e=>L.push({y:e.y,f:()=>{ch(e.x,e.y,e.d,e.ph,1,e.pal,e.sc,e.at||0,null,1,e.fl>0);if(e.hp<e.mhp){cx.fillStyle='#000';cx.fillRect(e.x-14,e.y-34*e.sc-6,28,4);cx.fillStyle='#d33';cx.fillRect(e.x-13,e.y-34*e.sc-5,26*Math.max(0,e.hp/e.mhp),2)}}}));
 an.forEach(a=>L.push({y:a.y,f:()=>animal(a)}));
 if(pile)L.push({y:pile.y,f:()=>{cx.fillStyle='#8a5a2c';cx.beginPath();cx.ellipse(pile.x,pile.y-6,9,8,0,0,7);cx.fill();cx.fillStyle='#ffd24a';cx.fillRect(pile.x-2,pile.y-16,4,4)}});
 FXO.forEach(e=>L.push({y:e.y,f:()=>{const pr=1-e.l/e.m;cx.save();cx.globalAlpha=Math.max(0,Math.min(1,e.l/e.m*1.6));cx.translate(e.x,e.y);cx.rotate(e.dir*pr*pr*1.45);cx.drawImage(e.sp,-e.sp.width/2,-e.sp.height+2);cx.restore();cx.globalAlpha=1}}));CORPSE.forEach(c=>L.push({y:c.y,f:()=>drawCorpse(c)}));if(window.worldPush)worldPush(L);L.sort((a,b)=>a.y-b.y);L.forEach(l=>l.f());if(window.boltDraw)boltDraw();
 if(build){const[a,b]=front(),tx=Math.floor(a/T),ty=Math.floor(b/T),i=ty*N+tx,ok=tx>=0&&ty>=0&&tx<N&&ty<N&&(build.k==47?brgOK(i):g[i]&&!o[i]);cx.fillStyle=ok?'rgba(80,255,80,.4)':'rgba(255,60,60,.4)';cx.fillRect(tx*T,ty*T,T,T);cx.strokeStyle='#fff';cx.strokeRect(tx*T+.5,ty*T+.5,T-1,T-1);const gs=build.k=='fl'||build.k==10?FL:SPR[build.k][0];cx.globalAlpha=.6;cx.drawImage(gs,tx*T+(T-gs.width)/2,(ty+1)*T-gs.height);cx.globalAlpha=1}
 drawOverlay();
 pa.forEach(q=>{cx.fillStyle=q.c;cx.fillRect(q.x,q.y,3,3)});cx.textAlign='center';cx.font='bold 12px sans-serif';ft.forEach(f=>{cx.globalAlpha=Math.min(1,f.l*2);cx.fillStyle='#000';cx.fillText(f.s,f.x+1,f.y+1);cx.fillStyle=f.c;cx.fillText(f.s,f.x,f.y)});cx.globalAlpha=1;
 // light
 let d=h>=7&&h<17?0:h>=17&&h<20?(h-17)/3:h>=20||h<5?1:1-(h-5)/2;d*=.72;if(rain)d=Math.max(d,.22);cx.setTransform(1,0,0,1,0,0);
 if(d>.02){const lc=render.lc||(render.lc=document.createElement('canvas'));if(lc.width!=W||lc.height!=H){lc.width=W;lc.height=H}const l=lc.getContext('2d');l.globalCompositeOperation='source-over';l.clearRect(0,0,W,H);l.fillStyle=`rgba(6,10,38,${d})`;l.fillRect(0,0,W,H);l.globalCompositeOperation='destination-out';
  const lt=[[p.x,p.y-14,190],...lights];lt.forEach(([x,y,r])=>{const sx=(x-cxm)*Z,sy=(y-cym)*Z,rr=r*Z,gr=l.createRadialGradient(sx,sy,rr*.1,sx,sy,rr);gr.addColorStop(0,'rgba(0,0,0,.95)');gr.addColorStop(1,'rgba(0,0,0,0)');l.fillStyle=gr;l.fillRect(sx-rr,sy-rr,rr*2,rr*2)});cx.drawImage(lc,0,0)}
 if(rain){cx.strokeStyle='rgba(180,210,255,.45)';cx.beginPath();for(let i=0;i<110;i++){const x=(hs(i,1)*W+t*160)%W,y=(hs(i,2)*H+t*700)%H;cx.moveTo(x,y);cx.lineTo(x-4,y+14)}cx.stroke()}
 if(flash>0){cx.fillStyle=`rgba(200,0,0,${flash})`;cx.fillRect(0,0,W,H)}
 if(sleeping>0){cx.fillStyle=`rgba(0,0,10,${Math.min(1,(2.5-sleeping)*2,sleeping*2)})`;cx.fillRect(0,0,W,H)}}
const GUIDE='<h3>❓ Panduan Bermain (H)</h3><small>'+['<b>🚶 Gerak:</b> WASD / panah. Tahan <b>Shift</b> untuk lari (boros ⚡).','<b>🪓 Ambil bahan:</b> hadapkan karakter ke pohon / batu / bijih oranye lalu tekan <b>Spasi</b> atau klik. Semak merah &amp; bunga: tekan <b>E</b>.','<b>🔨 Crafting (C):</b> buat <b>Kapak</b> dulu (5 kayu + 2 batu). Pedang butuh <b>Workbench</b> (meja di rumahmu), jadi dekati dulu.','<b>🍖 Makan (R):</b> tekan R atau tombol Makan. Daging mentah: hadap <b>Api Unggun</b> lalu tekan E untuk memasak.','<b>💧 Minum:</b> hadap <b>Sumur</b> lalu tekan E (air sungai & laut tidak bisa diminum).','<b>🛏 Tidur:</b> hadap kasur, tekan E (tidak bisa kalau ada musuh dekat).','<b>🏠 Bangun (B):</b> pilih bangunan, hadap tanah kosong, tekan Spasi. X = bongkar. Upgrade rumah ada di menu Bangun.','<b>🎒 Tas (bawah layar):</b> slot kosong = belum punya. Tekan 1-4 untuk memilih tangan/alat/senjata.','<b>🧑 NPC:</b> dekati lalu tekan E. ❗ = ada misi. Bu Sari &amp; Dimas bisa tukar barang. Malam hari mereka pulang ke rumah.','<b>🌙 Malam:</b> zombie menyerang markas. Siapkan dinding, menara jaga, dan pedang!'].join('<br><br>')+'</small><button onclick="panel(null)">Tutup &amp; mulai main</button>';
window.tg=m=>panel($('pan').dataset.m==m?null:m);
const NM={wood:'Kayu',stone:'Batu',iron:'Besi',fiber:'Serat',meat:'Daging mentah',cooked:'Daging masak',berry:'Buah beri',med:'Perban'},IK=['wood','stone','iron','fiber','meat','cooked','berry','med'];
function grid(src,n,fn,c){const ks=IK.filter(k=>src[k]>0);let h='<div class="gr'+(c==5?' c5':'')+'">';for(let i=0;i<n;i++){const k=ks[i];h+=k?`<div class="it" title="${NM[k]}" onclick="${fn}('${k}')"><i>${EM[k]}</i><b>${src[k]}</b></div>`:'<div class="it e"></div>'}return h+'</div>'}
function bagHTML(){return '<h3>🎒 Tas (9 kotak)</h3>'+grid(inv,9,'useI',3)+'<small>Klik makanan untuk memakannya · Tab / Esc untuk menutup</small><button onclick="panel(null)">Tutup</button>'}
function chestHTML(){return '<h3>📦 Peti Penyimpanan</h3><div class="two"><div><h4>🎒 Tasmu (klik = simpan)</h4>'+grid(inv,9,'toC',3)+'</div><div><h4>📦 Peti 15 kotak (klik = ambil)</h4>'+grid(chestInv,15,'toB',5)+'</div></div><button onclick="allC(1)">⬇ Simpan Semua</button><button onclick="allC(0)">⬆ Ambil Semua</button><button onclick="panel(null)">Tutup</button>'}
window.toC=k=>{chestInv[k]+=inv[k];inv[k]=0;panel('k')};window.toB=k=>{inv[k]+=chestInv[k];chestInv[k]=0;panel('k')};window.allC=d=>{IK.forEach(k=>{if(d){chestInv[k]+=inv[k];inv[k]=0}else{inv[k]+=chestInv[k];chestInv[k]=0}});panel('k')};
window.useI=k=>{if(!['cooked','berry','meat','med'].includes(k))return;if(p.hu>=99){msg('Kamu belum lapar');return}inv[k]--;p.hu=Math.min(100,p.hu+(k=='cooked'?38:k=='berry'?12:16));if(k=='cooked')p.hp=Math.min(MH(),p.hp+6);if(k=='berry')p.th=Math.min(100,p.th+6);if(k=='meat'){p.hp-=3;msg('Daging mentah kurang sehat, masak dulu')}tx_(p.x,p.y-44,'Nyam!','#fc8');panel('i')};
function openDoor(i,c){const d=DR.get(i)||{v:0,t:0,c:0};d.t=1;d.c=c||3;DR.set(i,d)}
function doorsUpd(dt){DR.forEach((d,i)=>{if(o[i]!=8){DR.delete(i);return}const x=(i%N)*T+16,y=Math.floor(i/N)*T+16,busy=Math.hypot(p.x-x,p.y-8-y)<34||NPCS.some(n=>Math.hypot(n.x-x,n.y-8-y)<34)||en.some(e=>Math.hypot(e.x-x,e.y-8-y)<34);if(d.t){if(busy)d.c=Math.max(d.c,1.2);else{d.c-=dt;if(d.c<=0)d.t=0}}d.v=Math.max(0,Math.min(1,d.v+(d.t?1:-1)*dt*4));if(!d.t&&d.v==0)DR.delete(i)})}
const GP=[['🚶','Dasar',['<b>WASD / panah</b>: jalan','<b>Shift</b>: lari (boros energi)','<b>Spasi / klik</b>: serang &amp; panen','<b>E</b>: berinteraksi (pintu, minum di sumur, tidur, bicara)']],['🪓','Bahan',['Hadap pohon / batu / bijih oranye lalu tekan <b>Spasi</b>','Semak merah &amp; bunga: tekan <b>E</b>','Hasil masuk ke <b>3 slot cepat</b> (tombol 5-7), sisanya ke <b>Tas</b> (Tab)','Bijih besi hanya bisa ditambang dengan Kapak']],['🔨','Crafting',['<b>C</b>: buka menu Crafting','Buat <b>Kapak</b> dulu: 5 kayu + 2 batu','Pedang butuh <b>Workbench</b> (meja di rumahmu)','Tekan <b>1-4</b> untuk memilih alat / senjata']],['🍖','Bertahan',['<b>R</b>: makan (atau klik makanan di Tas)','Hadap <b>Sumur</b> lalu <b>E</b>: minum (sungai tidak bisa)','Hadap Api Unggun lalu <b>E</b>: masak daging','Hadap kasur lalu <b>E</b>: tidur']],['🏠','Rumah',['<b>B</b>: menu bangun, pilih lalu <b>Spasi</b> di tanah kosong','Pintu: hadap lalu <b>E</b> untuk buka / tutup','Peti: <b>E</b>, lalu klik barang untuk menyimpan','Upgrade rumah ada di menu Bangun · Dekati bangunan lalu <b>X</b> untuk drop']],['🌙','Malam',['Malam hari zombie menyerang markas','Pasang dinding, pagar, dan menara jaga','NPC ❗ = misi, 💬 = tukar barang','Tidur di kasur untuk melewati malam']]];let gpi=0;window.gpg=i=>{gpi=i;panel('h')};
function guideHTML(){const q=GP[gpi],last=gpi==GP.length-1;return '<h3>❓ Panduan</h3><div class="tabs">'+GP.map((x,i)=>`<button class="${i==gpi?'on':''}" onclick="gpg(${i})">${x[1]}</button>`).join('')+'</div><h3 style="margin-top:12px">'+q[1]+'</h3>'+q[2].map(l=>'<div class="gl">'+l+'</div>').join('')+'<div class="nv"><button onclick="gpg(Math.max(0,gpi-1))">◀ Kembali</button><button onclick="'+(last?'panel(null)':'gpg(gpi+1)')+'">'+(last?'Selesai ✔':'Lanjut ▶')+'</button></div>'}
const qs=[null,null,null],prevC={};let selB=null;
function syncQ(){IK.forEach(k=>{const c=inv[k]||0;if(c>0&&!(prevC[k]>0)&&!qs.includes(k)){const j=qs.indexOf(null);if(j>=0)qs[j]=k}if(c<=0){const j=qs.indexOf(k);if(j>=0)qs[j]=null;if(selB==k)selB=null}prevC[k]=c})}
function slot(k,onc,cls){return k?`<div class="it ${cls}${selB==k?' sel':''}" title="${NM[k]}" onclick="${onc}"><i>${EM[k]}</i><b>${inv[k]}</b><u>${NM[k]}</u></div>`:`<div class="it e ${cls}" onclick="${onc}"></div>`}
function bagHTML(){if(selB&&!inv[selB])selB=null;const bi=IK.filter(k=>inv[k]>0&&!qs.includes(k));let h='<h3>🎒 Tas</h3><h4>⭐ Slot cepat (tampil di luar · tombol 5-7)</h4><div class="gr w">'+qs.map((k,i)=>slot(k,`qC(${i})`,'q')).join('')+'</div><h4>Isi tas (9 kotak)</h4><div class="gr w">';for(let i=0;i<9;i++)h+=slot(bi[i],`bC(${i})`,'');h+='</div>';h+=selB?`<small>Terpilih: <b>${NM[selB]}</b>. Klik slot cepat untuk menaruhnya di luar, atau kotak tas untuk memasukkannya ke tas.</small>`:'<small>Klik barang untuk memilih, lalu klik slot tujuan.</small>';if(selB&&['cooked','berry','meat','med'].includes(selB))h+=`<button onclick="useI('${selB}')">🍖 Makan ${NM[selB]}</button>`;return h+'<button onclick="panel(null)">Tutup</button>'}
window.bC=i=>{const bi=IK.filter(k=>inv[k]>0&&!qs.includes(k)),k=bi[i],j=selB?qs.indexOf(selB):-1;if(j>=0){qs[j]=k||null;selB=null}else selB=k&&k!=selB?k:null;panel('i')};
window.qC=i=>{const k=qs[i];if(selB){const j=qs.indexOf(selB);if(j<0){qs[i]=selB;selB=null}else{if(j!=i){qs[j]=k;qs[i]=selB}selB=null}}else if(k)selB=k;panel('i')};
window.useI=k=>{if(!['cooked','berry','meat','med'].includes(k))return;if(p.hu>=99){msg('Kamu belum lapar');return}inv[k]--;p.hu=Math.min(100,p.hu+(k=='cooked'?38:k=='berry'?12:16));if(k=='cooked')p.hp=Math.min(MH(),p.hp+6);if(k=='berry')p.th=Math.min(100,p.th+6);if(k=='meat'){p.hp-=3;msg('Daging mentah kurang sehat, masak dulu')}tx_(p.x,p.y-44,'Nyam!','#fc8');if($('pan').dataset.m=='i')panel('i')};
window.useQ=i=>{const k=qs[i];if(!k){msg('Slot cepat kosong. Buka Tas (Tab) untuk mengatur');return}if(['cooked','berry','meat','med'].includes(k))useI(k);else msg(NM[k]+' ×'+inv[k]+' (bahan untuk crafting & bangun)')};
function ctxHint(){if(!started)return'';const nn=NPCS.find(n=>Math.hypot(n.x-p.x,n.y-p.y)<60);if(nn)return'[E] Bicara dengan '+nn.n;if(build)return'Mode bangun: [Spasi/Klik] taruh '+build.n+' · [Esc] batal';if(pile&&Math.hypot(pile.x-p.x,pile.y-p.y)<40)return'[E] Ambil barangmu kembali';if(p.hu<40&&inv.cooked+inv.berry+inv.meat>0)return'🍖 Lapar! Tekan [R] untuk makan';if(p.th<35)return'💧 Haus! Hadap Sumur lalu tekan [E]';const[a,b]=front(),tx=Math.floor(a/T),ty=Math.floor(b/T);if(tx<0||ty<0||tx>=N||ty>=N)return'';let i=ty*N+tx,k=o[i];if(!g[i])return'';if(!k||k==17){const j=scan(q=>[1,2,3,4,5,8,9,10,11,12,16].includes(q));if(j>=0){i=j;k=o[i]}}const m={1:'[Spasi/Klik] Tebang pohon (Kapak lebih cepat)',2:'[Spasi/Klik] Pukul batu',3:'[Spasi/Klik] Tambang besi (wajib punya Kapak)',4:'[E] Petik buah beri',5:'[E] Ambil serat',9:'[E] Buka peti penyimpanan',10:'[E] Masak daging mentah',11:'[E] Tidur',12:'[E] Buka Workbench (buat alat & senjata)',16:'[Spasi] Buka peti harta!',8:'[E] Buka / tutup pintu'};return m[k]||''}
function hud(){syncQ();const dm=$('pan').dataset.m;document.querySelectorAll('#btns button[data-m]').forEach(b=>b.classList.toggle('on',b.dataset.m==dm));const ah=ctxHint();$('act').textContent=ah;$('act').style.display=ah?'block':'none';const b=(a,v,s,m=100)=>{$('b'+a).style.width=Math.max(0,v/m*100)+'%';$('t'+a).textContent=s+' '+Math.round(Math.max(0,v))+' / '+m};b('h',p.hp,'❤️',MH());b('e',p.en,'⚡');b('u',p.hu,'🍖');b('t',p.th,'💧');$('bx').style.width=Math.min(100,xp/xpNeed()*100)+'%';$('tx').textContent='⭐ Lv '+plv+' · '+xp+'/'+xpNeed()+(skp?' · '+skp+' poin':'');
 {const pm_=$('pan').dataset.m;if(pm_=='i'||pm_=='k'){const sg=JSON.stringify([inv,chestInv,qs,selB]);if(hud.sg!=sg){hud.sg=sg;panel(pm_)}if(pm_=='k'&&!nearK(9,3))panel(null)}}
 const q=QS[qi];$('qd').innerHTML=(q?'📜 '+q.t+' ('+Math.min(q.n,st[q.k]-qb)+'/'+q.n+')':'📜 Semua misi utama selesai!')+storyLine();{const pm2=$('pan').dataset.m;if(NP[pm2]){const sg2=JSON.stringify([st,ss,xp,skp,skl,ach,bpU,rep,dq,storyI,plv,lv,inv.coin]);if(hud.s2!=sg2){hud.s2=sg2;panel(pm2)}}}
 const h=hr(),hh=Math.floor(h),mi=Math.floor((h%1)*60);$('clk').innerHTML=(rain?'🌧 ':'')+(hh<10?'0':'')+hh+':'+(mi<10?'0':'')+mi+'<br><small>'+(h>=6&&h<12?'Eksplorasi':h>=12&&h<18?'Gathering & Building':h>=18?'Musuh agresif':'Malam berbahaya')+' · Lv'+lv+'</small>';
 {const hh=window.hbHTML?window.hbHTML():'';if(hud.hh!=hh){hud.hh=hh;$('hb').innerHTML=hh}}
 // minimap
 mm.fillStyle='#000';mm.fillRect(0,0,160,160);const px=p.x/T,py=p.y/T;mm.drawImage(mc,px-20,py-20,40,40,0,0,160,160);
 const sx=x=>(x-px+20)*4,sy=y=>(y-py+20)*4;for(let y=Math.floor(py)-20;y<=py+20;y++)for(let x=Math.floor(px)-20;x<=px+20;x++){if(x<0||y<0||x>=N||y>=N)continue;const i=y*N+x;if(!ex[i])continue;const k=o[i];if(k==1&&(x+y)%3==0){mm.fillStyle='#0e3a0e';mm.beginPath();mm.moveTo(sx(x)+2,sy(y)-1);mm.lineTo(sx(x)+5,sy(y)+4);mm.lineTo(sx(x)-1,sy(y)+4);mm.fill()}else if(k==2||k==3){mm.fillStyle=k==3?'#ff9a4a':'#bbb';mm.fillRect(sx(x),sy(y),4,4)}else if(k==4){mm.fillStyle='#ff5a30';mm.beginPath();mm.arc(sx(x)+2,sy(y)+2,2.4,0,7);mm.fill()}}
 mm.font='15px sans-serif';mm.textAlign='center';mm.fillText('🏠',sx(HOME.x/T),sy(HOME.y/T)+5);HS.forEach(s=>{if(ex[Math.floor(s.door.y/T)*N+Math.floor(s.door.x/T)])mm.fillText('🏡',sx(s.door.x/T),sy(s.door.y/T)+5)});
 en.forEach(e=>{if(ex[Math.floor(e.y/T)*N+Math.floor(e.x/T)]&&Math.hypot(e.x-p.x,e.y-p.y)<420){mm.fillStyle='#f22';mm.beginPath();mm.arc(sx(e.x/T),sy(e.y/T),3,0,7);mm.fill()}});
 mm.fillStyle='#fff';mm.beginPath();mm.arc(80,80,5,0,7);mm.fill();mm.fillStyle='#2fe05a';mm.beginPath();mm.arc(80,80,3.5,0,7);mm.fill()}
// input
addEventListener('keydown',e=>{if(!started)return;const k=e.key.toLowerCase();keys[k]=1;if([' ','arrowup','arrowdown'].includes(k))e.preventDefault();
 if(k=='tab')e.preventDefault();if(k=='e')interact();if(k=='r')eat();if(k=='c'||k=='b'||k=='h'||k=='i'||k=='tab')tg(k=='tab'?'i':k);if(k=='m')tg('m');{const HK={k:'sk',t:'ac',n:'bp',p:'rp',f:'sv'};if(HK[k])tg(HK[k])}if(k=='escape'){build=null;panel(null)}
 if(k>='1'&&k<='6'&&window.hbKey)window.hbKey(+k-1);
 if(k=='x'&&!e.repeat)dropBuild()});
addEventListener('keyup',e=>keys[e.key.toLowerCase()]=0);cv.addEventListener('mousedown',e=>{if(started)keys.mouse=1});addEventListener('mouseup',()=>keys.mouse=0);
$('go').onclick=()=>{$('ov').style.display='none';started=1;explore();msg('Tekan H untuk panduan singkat · Tab = tas',5000)};
// ================= PEMANENAN, ANIMASI RUSAK, PROGRESSION, SAVE =================
const HM=new Map(),FXO=[],DC=new Map(),DMGK=new Set([1,2,3,16,7,8,9,11,12,13,14,15,18,19,22]);
let xp=0,plv=1,skp=0,storyI=0,achT=0,saveTxt='';
const skl={dmg:0,spd:0,hp:0,gth:0},ss={trees:0,rocks:0,built:0,craft:0,nights:0,chests:0,quests:0,dq:0},ach={},bpU={},rep=[0,0,0],dq={day:-1,list:[]},nc={done:0};
const MH=()=>100+15*skl.hp,xpNeed=()=>40+plv*plv*14+plv*30;
const TN=['Asing','Kenalan','Teman','Sahabat'],TH=[15,40,70],tier=v=>v>=70?3:v>=40?2:v>=15?1:0;
const rewTxt=r=>Object.entries(r).map(([k,v])=>k=='xp'?'⭐'+v+' XP':k=='skp'?'🌳+'+v+' poin skill':EM[k]+v).join(' ');
const give=r=>Object.entries(r).forEach(([k,v])=>{if(k=='xp')gainXp(v);else if(k=='skp')skp+=v;else inv[k]=(inv[k]||0)+v});
function gainXp(n){xp+=n;while(xp>=xpNeed()){xp-=xpNeed();plv++;skp++;p.hp=Math.min(MH(),p.hp+20);msg('⭐ Level naik ke '+plv+'! +1 poin skill (tekan K)',3500);tx_(p.x,p.y-56,'LEVEL UP!','#ffd24a')}}
function addRep(i,n){const b=tier(rep[i]);rep[i]=Math.min(100,rep[i]+n);if(tier(rep[i])>b)setTimeout(()=>msg('🤝 '+NPCS[i].n+' kini menganggapmu '+TN[tier(rep[i])]+'!',3500),1200)}

// ---------- target panen (mencari objek di depan dengan beberapa titik sampel) ----------
function scan(pred){const d=p.d,ax=DX[d],ay=DY[d],lx=ay?1:0,ly=ax?1:0;
 for(const dist of[14,22,30])for(const lat of[0,-8,8])for(const hh of[-3,-9]){const x=p.x+ax*dist+lx*lat,y=p.y+hh+ay*dist+ly*lat,tx=Math.floor(x/T),ty=Math.floor(y/T);if(tx<0||ty<0||tx>=N||ty>=N)continue;const i=ty*N+tx;if(o[i]&&pred(o[i]))return i}return-1}
const tgt=()=>scan(k=>k<6||k==16||k==48||k==49);
function burst(x,y,cols,n,v=70){for(let i=0;i<n;i++)pa.push({x:x+R(-8,8),y:y+R(-10,6),vx:R(-v,v),vy:R(-v*1.5,-20),l:R(.35,.8),c:cols[RI(0,cols.length-1)]})}
function hitTile(i,pw){const k=o[i];if(!k||(k>5&&k!=16))return;const tx=i%N,ty=Math.floor(i/N),cx0=tx*T+16,cy0=ty*T+14;
 if(k==3&&!(inv.axe||inv.ssword||inv.isword)){msg('Butuh Kapak untuk menambang bijih besi');return}
 if(k==4||k==5)pw=99;
 oh[i]-=pw;HM.set(i,{s:.3,b:2});
 const C=k==1?['#4aae40','#2f7d2a','#7a5230']:k==3?['#d9803a','#9a9aa2','#6a6a72']:k==16?['#f2c22c','#a9743e']:k==4?['#d92b3a','#3f9a38']:k==5?['#f6b81c','#3a8a2a']:['#9a9aa2','#c8c8d0','#6a6a72'];
 burst(cx0,cy0,C,oh[i]>0?4:14,oh[i]>0?55:95);
 if(oh[i]>0)return;
 o[i]=0;HM.delete(i);pm(tx,ty);const bn=Math.random()<.08*skl.gth?1:0,X=cx0,Y=ty*T;
 if(k==1){const n=RI(3,5)+bn;add('wood',n);ss.trees++;gainXp(3);tx_(X,Y,'+'+n+' kayu','#e8b46a');FXO.push({sp:BSP(i,1)||SPR[1][hs(tx,ty)>.5?1:0],x:X,y:(ty+1)*T,dir:p.x<X?1:-1,l:.9,m:.9})}
 else if(k==2){const n=RI(2,4)+bn;add('stone',n);ss.rocks++;gainXp(3);tx_(X,Y,'+'+n+' batu','#ccc')}
 else if(k==3){const n=RI(1,3)+bn;add('iron',n);gainXp(5);tx_(X,Y,'+'+n+' besi','#f0a060')}
 else if(k==4){add('berry',3+bn);gainXp(1);tx_(X,Y,'+'+(3+bn)+' buah','#f66')}
 else if(k==5){add('fiber',2+bn);gainXp(1);tx_(X,Y,'+'+(2+bn)+' serat','#9d6')}
 else if(k==16)openLoot()}
function openLoot(){const r=Math.random(),ra=r<.5?['Common','#ccc']:r<.8?['Rare','#5aa0ff']:r<.95?['Epic','#c070ff']:['Legendary','#ffb020'];
 add('wood',RI(5,10));add('stone',RI(4,8));if(ra[0]!='Common')add('iron',RI(3,8));if(ra[0]=='Epic'&&!inv.ssword)inv.ssword=1;if(ra[0]=='Legendary'){inv.isword=1;inv.isw2=1}
 ss.chests++;gainXp(10);msg('Peti harta ('+ra[0]+') terbuka!');tx_(p.x,p.y-40,ra[0],ra[1]);
 if(ra[0]!='Common'){const lk=Object.keys(BP).filter(k=>!bpU[k]);if(lk.length&&Math.random()<.5){const id=lk[RI(0,lk.length-1)];bpU[id]=1;setTimeout(()=>msg('📘 Blueprint ditemukan di peti: '+BP[id].n+'!',3800),1800)}}}
function attack(){if(p.cd>0||sleeping)return;if(build){place();return}
 const w=dmgW()[sel],lo=p.en<5?.5:1,dm=1+.1*skl.dmg;p.cd=(sel==3?.4:.32)*(1-.06*skl.spd);p.atk=.001;p.en=Math.max(0,p.en-2);let done=0;const[fxp,fyp]=front();
 const tg=[...en,...an];for(const e of tg){if(Math.hypot(e.x-fxp,e.y-8-fyp)<(e.sc||1)*24){const d=Math.round(w.d*lo*dm*R(.85,1.2)),cr=Math.random()<.12;e.hp-=cr?d*2:d;e.fl=.15;e.x+=DX[p.d]*6;e.y+=DY[p.d]*6;tx_(e.x,e.y-36,(cr?'CRIT ':'')+(cr?d*2:d),cr?'#ffd24a':'#fff');fx(e.x,e.y-14,'#c33',5);done=1}}
 if(!done){const i=tgt();if(i>=0){hitTile(i,w.g*lo*(1+.15*skl.gth));wearW(sel)}}else wearW(sel)}

// ---------- gambar objek + animasi rusak ----------
function makeDmg(k,sp,s){if(k>5&&k!=16)return makeDmgB(k,sp,s);const w=sp.width,h=sp.height,c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d');x.drawImage(sp,0,0);const H=(a,b)=>hs(a*3.1+s*7,b*5.3+k);
 if(k==1){x.globalCompositeOperation='destination-out';for(let j=0;j<s*5;j++)x.fillRect(4+H(j,1)*(w-12),2+H(j,2)*36,4+H(j,3)*5,3+H(j,4)*5);
  x.beginPath();x.moveTo(15,44);x.lineTo(15+s*2.5,47+s*.5);x.lineTo(15,50+s);x.fill();x.beginPath();x.moveTo(25,46);x.lineTo(25-s*2.5,49);x.lineTo(25,52);x.fill();
  x.globalCompositeOperation='source-over';x.fillStyle='#2a1608';for(let j=0;j<s*2;j++)x.fillRect(17+H(j,5)*5,40+H(j,6)*12,1,3+s)}
 else{x.globalCompositeOperation='destination-out';for(let j=0;j<s*2;j++){const a=H(j,7)<.5?3+H(j,8)*3:w-3-H(j,8)*3,b=8+H(j,9)*12;x.beginPath();x.moveTo(a,b);x.lineTo(a+(a<w/2?5:-5),b+3);x.lineTo(a,b+6);x.fill()}
  x.globalCompositeOperation='source-over';x.strokeStyle='#26262e';x.lineWidth=1.3;for(let j=0;j<s*2;j++){let px=w*(.28+H(j,1)*.44),py=4+H(j,2)*4;x.beginPath();x.moveTo(px,py);for(let m=0;m<4;m++){px+=(H(j,m+10)-.5)*9;py+=4+H(m,j)*3;x.lineTo(px,py)}x.stroke()}}
 return c}
function dmgSp(k,sp,s){let a=DC.get(sp);if(!a){a=[];DC.set(sp,a)}return a[s]||(a[s]=makeDmg(k,sp,s))}
function drawObj(i,k,sp,ox,oy,px){const hm=HM.get(i);let s=sp;
 {const MX=mxh(k);if(DMGK.has(k)&&oh[i]<MX&&oh[i]>0){const d=1-oh[i]/MX;s=dmgSp(k,sp,d<.25?1:d<.5?2:d<.75?3:4)}}
 if(hm&&hm.s>0){const a=hm.s/.3,sw=Math.sin(hm.s*85)*a;if(k==1||k==4||k==5){cx.save();cx.translate(ox+sp.width/2,oy+sp.height);cx.rotate(sw*.06);cx.drawImage(s,-sp.width/2,-sp.height);cx.restore()}else cx.drawImage(s,ox+sw*2.5,oy+(a>.6?1:0))}else cx.drawImage(s,ox,oy);
 if(k==22&&window.balTurret)balTurret(i,ox,oy);
 if(hm&&hm.b>0&&DMGK.has(k)){const r=Math.max(0,oh[i]/mxh(k));cx.fillStyle='rgba(0,0,0,.65)';cx.fillRect(px+2,oy-7,28,6);cx.fillStyle=r>.5?'#6c6':r>.25?'#ec4':'#e55';cx.fillRect(px+3,oy-6,26*r,4)}}

// ---------- interaksi & NPC ----------
function interact(){if(sleeping)return;const nn=NPCS.find(n=>n.st!='in'&&Math.hypot(n.x-p.x,n.y-p.y)<60)||NPCS.find(n=>Math.hypot(n.x-p.x,n.y-p.y)<50);if(nn){talk(nn);return}
 if(pile&&Math.hypot(pile.x-p.x,pile.y-p.y)<40){Object.entries(pile.inv).forEach(([k,v])=>inv[k]+=v);pile=null;msg('Barang diambil kembali');return}
 const[a,b]=front(),tx=Math.floor(a/T),ty=Math.floor(b/T);if(tx<0||ty<0||tx>=N||ty>=N)return;let i=ty*N+tx,k=o[i];
 if(!g[i]){if(!(window.bkt()&&FST&&FST.wat<6))msg('💧 Air sungai/laut tidak bisa diminum.\nMinum di Sumur (dekat rumah, atau bangun lewat B › Kebun).',3400);return}
 if(!k||k==17){const j=scan(q=>q==4||q==5||q==8||q==9||q==10||q==11);if(j>=0){i=j;k=o[i]}}
 if(k==11){if(en.some(e=>Math.hypot(e.x-p.x,e.y-p.y)<260)||(window.wlThreatNear&&window.wlThreatNear(p.x,p.y,260))){msg('Ada musuh di dekat! Tidak bisa tidur');return}sleeping=2.5;return}
 if(k==8){const d=DR.get(i);if(d&&d.t)d.t=0;else openDoor(i,4);return}
 if(k==10){if(inv.meat){inv.cooked+=inv.meat;msg('Memasak '+inv.meat+' daging 🍖');inv.meat=0}else msg('Tidak ada daging untuk dimasak');return}
 if(k==9){tg('k');return}
 if(k==4||k==5)hitTile(i,99)}
const storyReady=i=>{const c=STORY[storyI];return!!c&&c.who==i&&c.f()>=c.m};
function storyShow(){panel('sy')}
function storyOk(){const c=STORY[storyI];if(!c)return;give(c.r);addRep(c.who,5);storyI++;panel(null);msg('📖 Bab '+storyI+' selesai: '+c.n+'\nHadiah: '+rewTxt(c.r),4500)}
window.storyOk=storyOk;
function talk(n){const i=NPCS.indexOf(n);if(storyReady(i)){storyShow();return}
 if(i==1){const t_=tier(rep[1]),c=[10,8,6,5][t_],gv=[4,4,5,6][t_];if(inv.wood>=c){inv.wood-=c;inv.berry+=gv;addRep(1,1);msg('Bu Sari: "Ini '+gv+' buah beri untuk '+c+' kayu. Terima kasih!"',3500)}else msg('Bu Sari (Pedagang · '+TN[t_]+'): "Bawa '+c+' 🪵 kayu, kutukar '+gv+' 🫐 buah beri. Hati-hati malam hari!"',4500);return}
 if(i==2){const t_=tier(rep[2]),c=[6,5,4,3][t_],gv=[2,2,3,3][t_];if(inv.stone>=c){inv.stone-=c;inv.iron+=gv;addRep(2,1);msg('Dimas: "Nih '+gv+' besi untuk '+c+' batu!"',3500)}else msg('Dimas (Pemburu · '+TN[t_]+'): "Bawa '+c+' 🪨 batu, kutukar '+gv+' 🔩 besi. Daging rusa enak kalau dimasak di api unggun."',5000);return}
 const q=QS[qi];if(!q){msg('Pak Tarno: "Kamu sudah jadi penyintas sejati, Nak. "',4000);return}
 if(st[q.k]-qb>=q.n){const m=[1,1.25,1.5,2][tier(rep[0])],rw={};Object.entries(q.r).forEach(([k,v])=>{rw[k]=Math.ceil(v*m);inv[k]+=rw[k]});addRep(0,8);gainXp(25);ss.quests++;msg('Pak Tarno: "Bagus! Ini hadiahmu: '+cs(rw)+'"',4000);qi++;qb=st[QS[qi]?.k]||0}
 else msg('Pak Tarno: "Tugasmu: '+q.t+' ('+Math.min(q.n,st[q.k]-qb)+'/'+q.n+'). Malam hari zombie menyerbu — pasang dinding & menara!"',5000)}

// ---------- skill tree ----------
const SKL=[{k:'dmg',n:'⚔️ Kekuatan',d:'+10% damage serangan per level'},{k:'spd',n:'💨 Kelincahan',d:'+5% kecepatan gerak dan jeda serang 6% lebih singkat per level'},{k:'hp',n:'❤️ Ketahanan',d:'+15 HP maksimal per level'},{k:'gth',n:'🪓 Pengumpul',d:'+15% kecepatan menebang/menambang dan 8% peluang hasil ganda per level'}];
const SKMAX=10,skCost=l=>25+20*l+10*l*l;   // biaya koin naik makin besar tiap level: 25, 55, 105, 175, 265, 375, 505, 655, 825, 1015
window.skUp=k=>{const l=skl[k];if(skp<1||l>=SKMAX)return;const c=skCost(l);if((inv.coin|0)<c){msg('🪙 Koin kurang. Upgrade ke Lv '+(l+1)+' butuh '+c+' koin (punya '+(inv.coin|0)+').',3200);return}inv.coin-=c;skp--;skl[k]++;if(k=='hp')p.hp+=15;try{SF.coin()}catch(e){}msg('🌳 '+SKL.find(x=>x.k==k).n+' naik ke Lv '+skl[k]+'! (−'+c+' koin)',2600);panel('sk')};

// ---------- achievement ----------
const ACH=[
{id:'tree',n:'Penebang Pemula',d:'Tebang 10 pohon',f:()=>ss.trees,m:10,r:{wood:10,xp:20}},
{id:'rock',n:'Penghancur Batu',d:'Hancurkan 10 batu',f:()=>ss.rocks,m:10,r:{stone:10,xp:20}},
{id:'kill',n:'Pemburu Zombie',d:'Kalahkan 10 zombie',f:()=>st.kill,m:10,r:{iron:3,xp:30}},
{id:'kill2',n:'Pembasmi Wabah',d:'Kalahkan 40 zombie',f:()=>st.kill,m:40,r:{iron:10,skp:1}},
{id:'brute',n:'Pembunuh Raksasa',d:'Kalahkan 1 Brute',f:()=>st.brute,m:1,r:{iron:8,xp:40}},
{id:'iron',n:'Kolektor Besi',d:'Dapatkan 20 besi',f:()=>st.iron,m:20,r:{stone:15,xp:30}},
{id:'build',n:'Arsitek',d:'Bangun 15 bangunan',f:()=>ss.built,m:15,r:{wood:20,xp:30}},
{id:'craft',n:'Pengrajin',d:'Craft 4 item',f:()=>ss.craft,m:4,r:{fiber:8,xp:25}},
{id:'night',n:'Penyintas',d:'Lewati 3 malam',f:()=>ss.nights,m:3,r:{cooked:3,xp:40}},
{id:'chest',n:'Pemburu Harta',d:'Buka 1 peti harta',f:()=>ss.chests,m:1,r:{stone:6,xp:25}},
{id:'friend',n:'Sahabat Warga',d:'Total reputasi 60',f:()=>rep[0]+rep[1]+rep[2],m:60,r:{skp:1,xp:40}},
{id:'lvl',n:'Berpengalaman',d:'Capai level pemain 5',f:()=>plv,m:5,r:{iron:10,skp:1}},
{id:'dq',n:'Rajin Harian',d:'Selesaikan 3 misi harian',f:()=>ss.dq,m:3,r:{berry:6,xp:30}},
{id:'story',n:'Pencari Kebenaran',d:'Selesaikan 3 misi cerita',f:()=>storyI,m:3,r:{skp:1,xp:50}}];
function chkAch(){ACH.forEach(a=>{if(!ach[a.id]&&a.f()>=a.m){ach[a.id]=1;give(a.r);msg('🏆 Prestasi: '+a.n+'\nHadiah: '+rewTxt(a.r),4500)}})}

// ---------- blueprint ----------
const BP={
perban:{n:'Perban 🩹',t:'Craft',d:'Craft perban penyembuh (serat + buah beri).',req:'Capai level pemain 2',ok:()=>plv>=2},
batu:{n:'Dinding Batu',t:'Bangun',d:'Dinding batu kuat (HP 70) tanpa harus upgrade rumah.',req:'Hancurkan 12 batu',ok:()=>ss.rocks>=12},
jebakan:{n:'Jebakan Duri',t:'Bangun',d:'Melukai zombie yang menginjaknya.',req:'Reputasi Dimas 15+ (Kenalan)',ok:()=>rep[2]>=15},
kapak:{n:'Kapak Besi',t:'Craft',d:'Upgrade kapak: damage dan kecepatan panen naik.',req:'Selesaikan 2 misi cerita',ok:()=>storyI>=2},
baja:{n:'Pedang Baja',t:'Craft',d:'Upgrade Pedang Besi II (+10 damage).',req:'Reputasi Pak Tarno 40+ (Teman)',ok:()=>rep[0]>=40}};
function chkBp(){Object.entries(BP).forEach(([id,b])=>{if(!bpU[id]&&b.ok()){bpU[id]=1;msg('📘 Blueprint terbuka: '+b.n+'!\nCek menu Craft (C) / Bangun (B)',4200)}})}
const lockBtn=r=>'<button disabled>🔒 '+r.n+' — Blueprint: '+BP[r.bp].req+'</button>';

// ---------- misi harian ----------
const DT=[{k:'wood',l:'Kumpulkan {n} kayu',n:[15,30],r:{stone:6}},{k:'stone',l:'Kumpulkan {n} batu',n:[8,16],r:{wood:10}},{k:'berry',l:'Petik {n} buah beri',n:[5,10],r:{fiber:3}},{k:'kill',l:'Kalahkan {n} zombie',n:[3,7],r:{iron:3}},{k:'iron',l:'Dapatkan {n} besi',n:[4,8],r:{stone:10,fiber:3}},{k:'meat',l:'Dapatkan {n} daging',n:[2,4],r:{berry:4}}];
const dayN=()=>Math.floor((8+t/HS_)/24);
function newDaily(dn){dq.day=dn;const pool=[...DT].sort(()=>Math.random()-.5).slice(0,3);dq.list=pool.map((d,j)=>{const n=RI(d.n[0],d.n[1]);return{k:d.k,l:d.l.replace('{n}',n),n,b:st[d.k]||0,r:d.r,g:j,done:0}});if(started&&dn>0)msg('📜 Misi harian baru tersedia!',3500)}
window.dqC=j=>{const d=dq.list[j];if(!d||d.done||st[d.k]-d.b<d.n)return;d.done=1;const m=[1,1.25,1.5,2][tier(rep[d.g])],rw={};Object.entries(d.r).forEach(([k,v])=>{rw[k]=Math.ceil(v*m);inv[k]=(inv[k]||0)+rw[k]});gainXp(15);addRep(d.g,4);ss.dq++;msg('Misi harian selesai! '+cs(rw)+' ⭐15 XP',3500);panel('dq')};

// ---------- cerita ----------
const STORY=[
{n:'Hujan Merah',who:0,g:'Bertahan melewati 3 malam',f:()=>ss.nights,m:3,r:{xp:35,wood:10,fiber:3},txt:'Pak Tarno menatap api unggunmu. "Tiga malam sudah kamu lewati, artinya kamu kuat. Dua bulan lalu turun hujan berwarna merah selama tiga hari. Warga yang meminum air hujan itu demam, matanya memerah, lalu mulai menyerang siapa saja. Kami menyebutnya Lumut Merah."'},
{n:'Darah Berlumut',who:2,g:'Kalahkan 30 zombie',f:()=>st.kill,m:30,r:{xp:50,iron:4,cooked:2},txt:'Dimas menggosok pisaunya. "Lihat darah mereka, bukan merah biasa. Berserabut seperti lumut. Rusa di hulu sungai juga mulai aneh. Aku menyusuri sungai ke utara dan menemukan pagar kawat bertuliskan Stasiun Wanara. Hujan merah itu turun dari sana, tepat setelah ledakan besar."'},
{n:'Peti dari Kirana',who:1,g:'Buka 3 peti harta',f:()=>ss.chests,m:3,r:{xp:60,stone:10,skp:1},txt:'Bu Sari membuka buku lusuh dari dalam peti. "Peti itu muatan kapal Kirana yang hanyut. Ini buku harian Dr. Wira, ahli jamur di kapalmu. Perusahaan Argantara mengebor batuan di Stasiun Wanara dan membangunkan jamur purba. Mereka tahu bahayanya, tapi terus mengebor. Kirana dikirim menyelidiki, lalu dihantam badai."'},
{n:'Sang Brute',who:0,g:'Kalahkan 2 Brute',f:()=>st.brute,m:2,r:{xp:80,iron:10,skp:1},txt:'Pak Tarno menghela napas. "Raksasa itu dulu pekerja Stasiun Wanara yang paling lama terpapar. Catatan Dr. Wira menyebut Lumut Merah takut panas: api yang cukup besar bisa membakar sumbernya di hulu. Tapi kita butuh markas yang benar-benar kuat sebelum ke sana."'},
{n:'Benteng Terakhir',who:1,g:'Upgrade rumah menjadi Benteng (Lv3) dan bertahan sampai malam ke-7',f:()=>Math.min(7,ss.nights)+(lv>=3?3:0),m:10,r:{xp:100,stone:20,skp:1},txt:'Bu Sari mengusap dinding benteng. "Dengan tempat sekuat ini kita bisa bertahan lama. Dr. Wira menulis resep penawar dari lumut yang sama: dipanaskan dalam api, dicampur serat tanaman. Aku yakin dia masih hidup di Stasiun Wanara, menunggu bantuan."'},
{n:'Penawar',who:2,g:'Bertahan sampai malam ke-12',f:()=>ss.nights,m:12,r:{xp:150,skp:2,iron:20},txt:'Dimas menatap ke utara. "Dua belas malam sudah kamu lewati. Zombie-zombie itu hanyalah korban. Di Stasiun Wanara, Dr. Wira menunggu dengan penawar. Begitu hujan berikutnya reda, kita berangkat ke hulu untuk membakar sumber wabah dan menyelamatkan pulau ini."<br><br><b>BAB 1 TAMAT. Kisah berlanjut...</b>'}];
const storyLine=()=>{const c=STORY[storyI];return c?'<br>📖 '+c.n+': '+c.g+' ('+Math.min(c.m,c.f())+'/'+c.m+')'+(c.f()>=c.m?' ❗':''):'<br>📖 Kisah utama tamat'};

// ---------- panel baru ----------
const NP={};
NP.sk=()=>{let h='<h3>🌳 Skill Tree (K = tutup)</h3><small>Level '+plv+' · Poin tersisa: <b>'+skp+'</b> · Koin: <b>🪙 '+(inv.coin|0)+'</b><br>Tiap upgrade butuh 1 poin skill + sumbangan koin yang makin besar di tiap level (maks Lv '+SKMAX+').</small>';SKL.forEach(s=>{const l=skl[s.k],mx=l>=SKMAX,c=skCost(l),ok=skp>=1&&(inv.coin|0)>=c;h+=`<div class=\"row\"><b>${s.n}</b> · Lv ${l}/${SKMAX}<div class=\"pbar\"><i style=\"width:${l*100/SKMAX}%\"></i></div><small>${s.d}</small><button ${mx||!ok?'disabled':''} onclick=\"skUp('${s.k}')\">${mx?'✔ Level maksimal':'⬆ Upgrade ke Lv '+(l+1)+' (1 poin + 🪙 '+c+' koin)'}</button></div>`});return h+'<button onclick=\"panel(null)\">Tutup</button>'};
NP.ac=()=>{const n=ACH.filter(a=>ach[a.id]).length;let h='<h3>🏆 Prestasi ('+n+'/'+ACH.length+')</h3>';ACH.forEach(a=>{const v=Math.min(a.m,a.f()),d=ach[a.id];h+=`<div class="row ${d?'dn':''}">${d?'✔ ':'🔒 '}<b>${a.n}</b><small>${a.d} (${v}/${a.m})<br>Hadiah: ${rewTxt(a.r)}</small>${d?'':`<div class="pbar"><i style="width:${v/a.m*100}%"></i></div>`}</div>`});return h+'<button onclick="panel(null)">Tutup</button>'};
NP.bp=()=>{let h='<h3>📘 Blueprint (N = tutup)</h3><small>Blueprint membuka resep baru di menu Craft (C) dan Bangun (B). Ada juga yang bisa ditemukan di peti harta.</small>';Object.entries(BP).forEach(([id,b])=>{const u=bpU[id];h+=`<div class="row ${u?'':'dn'}">${u?'✔ ':'🔒 '}<b>${b.n}</b> <small>(${b.t})<br>${u?b.d:'Syarat: '+b.req}</small></div>`});return h+'<button onclick="panel(null)">Tutup</button>'};
NP.rp=()=>{let h='<h3>🤝 Reputasi (P = tutup)</h3><small>Selesaikan misi dan tukar barang untuk menaikkan hubungan. Hubungan lebih baik = tukar barang lebih murah dan hadiah misi lebih besar (×1 / ×1.25 / ×1.5 / ×2).</small>';const rl=['Pemberi misi','Pedagang (kayu → buah beri)','Pemburu (batu → besi)'];NPCS.forEach((n,i)=>{const v=rep[i],t_=tier(v);h+=`<div class="row"><b>${n.n}</b> · ${TN[t_]} (${v}/100)<div class="pbar"><i style="width:${v}%"></i></div><small>${rl[i]}${t_<3?' · tingkat berikut di '+TH[t_]:' · tingkat maksimal'}</small></div>`});return h+'<button onclick="panel(null)">Tutup</button>'};
NP.dq=()=>{const q=QS[qi];let h='<h3>📜 Misi (Q = tutup)</h3><h4>Misi utama (Pak Tarno)</h4><div class="row">'+(q?q.t+' · '+Math.min(q.n,st[q.k]-qb)+'/'+q.n+'<small>Hadiah: '+cs(q.r)+(st[q.k]-qb>=q.n?' · lapor ke Pak Tarno ❗':'')+'</small>':'Semua misi utama selesai ✔')+'</div><h4>Misi harian (ganti tiap hari)</h4>';
 dq.list.forEach((d,j)=>{const pr=Math.min(d.n,st[d.k]-d.b),ok=pr>=d.n;h+=`<div class="row ${d.done?'dn':''}">${d.done?'✔ ':''}${d.l} · ${pr}/${d.n}<div class="pbar"><i style="width:${pr/d.n*100}%"></i></div><small>Dari ${NPCS[d.g].n} · Hadiah: ${cs(d.r)} ⭐15 · 🤝+4</small>${d.done?'':`<button ${ok?'':'disabled'} onclick="dqC(${j})">${ok?'Ambil hadiah':'Belum selesai'}</button>`}</div>`});return h+'<button onclick="panel(null)">Tutup</button>'};
NP.st=()=>{let h='<h3>📖 Jurnal Cerita (J = tutup)</h3><div class="row"><b>Prolog</b><small>Kapal riset Kirana karam di karang utara Pulau Rimba. Kamu terdampar di pulau yang diserang wabah zombie. Apa penyebabnya? Tanyakan pada para penduduk.</small></div>';
 STORY.forEach((c,j)=>{if(j<storyI)h+=`<div class="row dn"><b>Bab ${j+1}: ${c.n}</b><small>${c.txt}</small></div>`;else if(j==storyI){const pr=Math.min(c.m,c.f());h+=`<div class="row"><b>Bab ${j+1}: ${c.n}</b><small>Tujuan: ${c.g} (${pr}/${c.m})<br>${pr>=c.m?'➡ Bicara dengan <b>'+NPCS[c.who].n+'</b> (tekan E)':'Setelah selesai, bicara dengan '+NPCS[c.who].n}</small></div>`}else h+=`<div class="row dn"><b>Bab ${j+1}: ???</b></div>`});
 if(storyI>=STORY.length)h+='<div class="row">🎉 Bab 1 tamat! Kisah menyelamatkan pulau akan berlanjut...</div>';return h+'<button onclick="panel(null)">Tutup</button>'};
NP.sy=()=>{const c=STORY[storyI];if(!c)return'<button onclick="panel(null)">Tutup</button>';return'<h3>📖 Bab '+(storyI+1)+': '+c.n+'</h3><div class="gl">'+c.txt+'</div><small>Hadiah: '+rewTxt(c.r)+'</small><button onclick="storyOk()">Lanjut ▶</button>'};
NP.sv=()=>'<h3>💾 Simpan &amp; Muat (F = tutup)</h3><small>Menyimpan posisi, inventori, bangunan, dan progres. Otomatis tersimpan tiap 30 detik di browser.<br>'+(saveTxt||'Belum ada simpanan di sesi ini.')+'</small><button onclick="saveGame()">💾 Simpan sekarang</button><button onclick="loadGame()">📂 Muat simpanan</button><button onclick="exportSave()">⬇ Ekspor ke file</button><button onclick="document.getElementById(\'imp\').click()">⬆ Impor dari file</button><button onclick="delSave()">🗑 Hapus simpanan</button><button onclick="panel(null)">Tutup</button>';

// ---------- update tambahan ----------
function metaUpd(dt){HM.forEach((v,i)=>{v.s-=dt;v.b-=dt;if(v.b<=0&&v.s<=0)HM.delete(i)});for(let i=FXO.length-1;i>=0;i--){FXO[i].l-=dt;if(FXO[i].l<=0)FXO.splice(i,1)}
 const h=hr();if(h>=6&&h<7&&!nc.done){nc.done=1;ss.nights++;gainXp(12);msg('☀ Kamu selamat melewati malam ke-'+ss.nights+'!',3500)}if(h>=12&&h<13)nc.done=0;
 const dn=dayN();if(dq.day!=dn)newDaily(dn);
 achT-=dt;if(achT<=0){achT=1;chkAch();chkBp()}}

// ---------- save & load ----------
const SKEY='rimba_bertahan_save_v3';
const enc=u=>{let s='';for(let i=0;i<u.length;i+=8192)s+=String.fromCharCode.apply(null,u.subarray(i,i+8192));return btoa(s)},dec=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0));
function snap(){return{v:1,t,p:{x:p.x,y:p.y,hp:p.hp,en:p.en,hu:p.hu,th:p.th,d:p.d},inv,chestInv,st,ss,sel,lv,rain,rainT,raid:raid.done,nc:nc.done,qi,qb,qs,xp,plv,skp,skl,ach,bpU,rep,dq,storyI,pile,
 o:enc(o),oh:enc(new Uint8Array(Uint16Array.from(oh,v=>Math.round(v*8)).buffer)),fl:enc(fl),ex:enc(ex)}}
function saveGame(q){try{localStorage.setItem(SKEY,JSON.stringify(snap()));saveTxt='Terakhir disimpan: '+new Date().toLocaleTimeString('id-ID');if(!q){msg('💾 Progres tersimpan!');if($('pan').dataset.m=='sv')panel('sv')}}catch(e){if(!q)msg('Gagal menyimpan di browser. Pakai Ekspor ke file.',4500)}}
function applySave(s,boot){try{
 Object.assign(p,s.p);t=s.t;sel=s.sel;lv=s.lv;rain=s.rain;rainT=s.rainT;raid.done=s.raid;nc.done=s.nc;qi=s.qi;qb=s.qb;xp=s.xp;plv=s.plv;skp=s.skp;storyI=s.storyI;
 [[inv,s.inv],[chestInv,s.chestInv],[st,s.st],[ss,s.ss],[skl,s.skl],[ach,s.ach],[bpU,s.bpU]].forEach(([a,b])=>{Object.keys(a).forEach(k=>{if(typeof a[k]=='number')a[k]=0;else delete a[k]});Object.assign(a,b||{})});
 rep.splice(0,3,...s.rep);dq.day=s.dq.day;dq.list=s.dq.list;qs.splice(0,3,...s.qs);pile=s.pile;
 o.set(dec(s.o));oh.set(Float32Array.from(new Uint16Array(dec(s.oh).buffer),v=>v/8));fl.set(dec(s.fl));ex.set(dec(s.ex));
 tw.length=0;for(let i=0;i<N*N;i++)if(o[i]==15)tw.push(i);DR.clear();en.length=0;HM.clear();FXO.length=0;build=null;sleeping=0;flash=0;
 mx.clearRect(0,0,N,N);for(let y=0;y<N;y++)for(let x=0;x<N;x++)pm(x,y);
 IK.forEach(k=>prevC[k]=inv[k]||0);selB=null;hud.sg=null;hud.s2=null;camx=p.x-W/Z/2;camy=p.y-14-H/Z/2;
 if(!boot){panel(null);msg('📂 Progres dimuat!')}return true}catch(e){msg('Simpanan rusak atau tidak cocok');return false}}
function loadGame(boot){let s=null;try{s=JSON.parse(localStorage.getItem(SKEY)||'null')}catch(e){}if(!s){if(!boot)msg('Belum ada simpanan');return false}return applySave(s,boot)}
function exportSave(){const b=new Blob([JSON.stringify(snap())],{type:'application/json'}),a=document.createElement('a');a.href=URL.createObjectURL(b);a.download='rimba_bertahan_save.json';document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),1000);msg('⬇ File simpanan diunduh')}
function delSave(){try{localStorage.removeItem(SKEY)}catch(e){}saveTxt='';msg('Simpanan dihapus');if($('pan').dataset.m=='sv')panel('sv')}
window.saveGame=saveGame;window.loadGame=loadGame;window.exportSave=exportSave;window.delSave=delSave;
$('imp').onchange=e=>{const f=e.target.files[0];if(!f)return;const r=new FileReader();r.onload=()=>{try{if(applySave(JSON.parse(r.result)))saveGame(1)}catch(x){msg('File simpanan tidak valid')}};r.readAsText(f);e.target.value=''};
setInterval(()=>{if(started)saveGame(1)},30000);document.addEventListener('visibilitychange',()=>{if(document.hidden&&started)saveGame(1)});
try{if(localStorage.getItem(SKEY))$('cont').style.display=''}catch(e){}
const goOld=$('go').onclick;$('go').onclick=()=>{goOld();setTimeout(()=>msg('📖 Kapal riset Kirana karam. Pulau ini diserang wabah zombie. Cari tahu penyebabnya! (J = Jurnal)',6000),5200)};
$('cont').onclick=()=>{if(loadGame(1)){$('ov').style.display='none';started=1;explore();msg('📂 Progres dimuat. Selamat datang kembali!',4000)}};

// ---------- item baru: perban ----------
window.useI=k=>{if(!inv[k])return;
 if(k=='med'){if(p.hp>=MH()-1){msg('HP masih penuh');return}inv.med--;p.hp=Math.min(MH(),p.hp+35);tx_(p.x,p.y-44,'+35 HP','#f66');if($('pan').dataset.m=='i')panel('i');return}
 if(!['cooked','berry','meat'].includes(k))return;if(p.hu>=99){msg('Kamu belum lapar');return}inv[k]--;p.hu=Math.min(100,p.hu+(k=='cooked'?38:k=='berry'?12:16));if(k=='cooked')p.hp=Math.min(MH(),p.hp+6);if(k=='berry')p.th=Math.min(100,p.th+6);if(k=='meat'){p.hp-=3;msg('Daging mentah kurang sehat, masak dulu')}tx_(p.x,p.y-44,'Nyam!','#fc8');if($('pan').dataset.m=='i')panel('i')};

GP.push(['⭐','Progres',['<b>K</b>: Skill Tree (damage, kecepatan, HP, panen)','<b>T</b>: Prestasi · <b>N</b>: Blueprint · <b>P</b>: Reputasi','Misi &amp; cerita tampil di kiri atas · <b>M</b>: menu','<b>F</b>: Simpan &amp; Muat (otomatis tiap 30 detik)','Tangan kosong lambat menghancurkan pohon &amp; batu. Semak beri dan bunga tetap instan.']]);

// ================= V2: UI, cerita dalam game, drop, pintu, animasi mati =================
const KB=k=>'<kbd>'+k+'</kbd>';
// ---------- pintu: tidak bisa lagi terjepit ----------
const boxTiles=(x,y,r)=>[[x-r,y],[x+r,y],[x-r,y-6],[x+r,y-6]].map(([a,b])=>Math.floor(b/T)*N+Math.floor(a/T));
function free(e,x,y,r){const own=boxTiles(e.x,e.y,r).filter(i=>o[i]==8);
 return![[x-r,y],[x+r,y],[x-r,y-6],[x+r,y-6]].some(([a,b])=>{const i=Math.floor(b/T)*N+Math.floor(a/T);return!own.includes(i)&&blk(a,b,e.pl)})}
mv=function(e,dx,dy,r=6){let m=0;if(dx&&free(e,e.x+dx,e.y,r)){e.x+=dx;m=1}if(dy&&free(e,e.x,e.y+dy,r)){e.y+=dy;m=1}
 // bantuan sudut: geser halus ke celah pintu
 if(!m&&e===p&&(!dx!=!dy)){const s=Math.abs(dx||dy);for(let n=2;n<=14&&!m;n+=2)for(const k of[-1,1]){const ox=dy?k*n:0,oy=dx?k*n:0;if(free(e,e.x+ox+dx,e.y+oy+dy,r)&&free(e,e.x+ox,e.y+oy,r)){e.x+=dy?k*Math.min(s,n):0;e.y+=dx?k*Math.min(s,n):0;m=1;break}}}
 return m};
function pushOut(i){if(!boxTiles(p.x,p.y,6).includes(i))return;const cX=(i%N)*T+16,cY=Math.floor(i/N)*T+16,vert=blk(cX,cY-T)&&blk(cX,cY+T);
 const sx=p.x<cX?-1:1,sy=p.y-3<cY?-1:1,c=vert?[[cX+sx*23,p.y],[cX-sx*23,p.y]]:[[p.x,sy<0?cY-17:cY+23],[p.x,sy<0?cY+23:cY-17]];
 for(const[x,y]of c)for(const xx of[x,cX]){const yy=y;if(!bx(xx,yy,6)&&!boxTiles(xx,yy,6).includes(i)){p.x=xx;p.y=yy;return}}}
const interact0=interact;
interact=function(){if(p.dead)return;const j=scan(k=>k==8);const nn=NPCS.find(n=>Math.hypot(n.x-p.x,n.y-p.y)<50);
 const inDoor=boxTiles(p.x,p.y,6).find(i=>o[i]==8);const i=inDoor!==undefined?inDoor:j;
 if(!nn&&i>=0&&!(pile&&Math.hypot(pile.x-p.x,pile.y-p.y)<40)){const d=DR.get(i);if(d&&d.t){d.t=0;pushOut(i)}else openDoor(i,4);return}interact0()};
const doorsUpd0=doorsUpd;doorsUpd=function(dt){doorsUpd0(dt);DR.forEach((d,i)=>{if(!d.t)pushOut(i)})};

// ---------- drop bangunan (X) ----------
const NPCH=[[C+7,C-5],[C-12,C-5],[C+7,C+3]],isNpcHouse=i=>{const x=i%N,y=Math.floor(i/N);return NPCH.some(([a,b])=>x>=a&&x<a+5&&y>=b&&y<b+4)};
const bName=k=>k=='fl'?'Lantai Kayu':(BL.find(b=>b.k===k)||{n:'Bangunan'}).n;
function dropTarget(){if(!started||build||p.dead)return null;const ok=i=>i>=0&&!isNpcHouse(i);
 let i=scan(k=>BLD.has(k)||k==17);if(ok(i))return{i,k:o[i]};
 const[a,b]=front();for(const j of[Math.floor(b/T)*N+Math.floor(a/T),Math.floor((p.y-4)/T)*N+Math.floor(p.x/T)]){if(o[j]==17)return{i:j,k:17};if(!o[j]&&fl[j]==2)return{i:j,k:'fl'}}return null}
const DROPS=[];
function dropBuild(){const d=dropTarget();if(!d)return;const{i,k}=d,x=(i%N)*T+16,y=Math.floor(i/N)*T+20,b=BL.find(q=>q.k===k);
 if(k=='fl')fl[i]=0;else{o[i]=0;oh[i]=0;DR.delete(i);HM.delete(i)}pm(i%N,Math.floor(i/N));
 if(b)Object.entries(b.c).forEach(([m,n])=>{for(let q=0;q<Math.min(n,6);q++)DROPS.push({x,y,vx:R(-70,70),vy:R(-40,50),z:4,vz:R(90,170),a:0,m,n:Math.floor(n/Math.min(n,6))+(q<n%Math.min(n,6)?1:0)})});
 burst(x,y-12,['#c89458','#e8d2a8','#7a4a26'],16,90);msg('📦 '+bName(k)+' di-drop, bahan kembali')}
function dropsUpd(dt){for(let i=DROPS.length-1;i>=0;i--){const q=DROPS[i];q.a+=dt;if(q.a<.55){q.x+=q.vx*dt;q.y+=q.vy*dt;q.vz-=520*dt;q.z+=q.vz*dt;if(q.z<0){q.z=0;q.vz*=-.4}}else{const dx=p.x-q.x,dy=p.y-6-q.y,l=Math.hypot(dx,dy)||1,s=Math.min(l,(120+(q.a-.55)*600)*dt);q.x+=dx/l*s;q.y+=dy/l*s;q.z*=.85;if(l<9){inv[q.m]=(inv[q.m]||0)+q.n;tx_(p.x+R(-12,12),p.y-44,'+'+q.n+' '+EM[q.m],'#ffe9b0');DROPS.splice(i,1)}}}}
function drawOverlay(){
 DROPS.forEach(q=>{cx.fillStyle='#0004';cx.fillRect(q.x-4,q.y,8,3);cx.font='12px sans-serif';cx.textAlign='center';cx.fillStyle='#fff';cx.fillText(EM[q.m],q.x,q.y-q.z)});
 const d=dropTarget();if(!d)return;const x=(d.i%N)*T,y=Math.floor(d.i/N)*T,top=d.k=='fl'||d.k==17?y-8:y-(d.k==15?52:18);
 cx.strokeStyle='#ffd27a';cx.lineWidth=2;cx.setLineDash([6,4]);cx.lineDashOffset=-t*20;cx.strokeRect(x+1,y+1,T-2,T-2);cx.setLineDash([]);cx.lineWidth=1;
 const s='Bongkar '+bName(d.k);cx.font='bold 9px sans-serif';const w=cx.measureText(s).width+26,L=x+16-w/2,Y=top-8+Math.sin(t*5)*1.5;
 cx.fillStyle='rgba(12,18,12,.9)';cx.fillRect(L,Y-8,w,16);cx.fillStyle='#f6f0df';cx.fillRect(L+3,Y-6,12,12);cx.fillStyle='#17200f';cx.textAlign='center';cx.fillText('↵',L+9,Y+3);cx.fillStyle='#fff';cx.textAlign='left';cx.fillText(s,L+19,Y+3);cx.textAlign='center'}

// ---------- animasi mati ----------
const DUR=4.2;
die=function(){if(p.dead)return;p.dead=.001;p.hp=0;p.atk=0;build=null;sleeping=0;panel(null);for(const k in keys)keys[k]=0;document.body.classList.add('cine');burst(p.x,p.y-18,['#c22','#f55','#811'],26,110)};
function respawn(){p.hp=1;const d={};Object.keys(inv).forEach(k=>{if(k.length>6||['axe','ssword','isword','isw2','isw3','iaxe'].includes(k))return;const n=Math.floor(inv[k]/2);if(n){d[k]=n;inv[k]-=n}});pile={x:p.x,y:p.y,inv:d};p.hp=60;p.en=60;p.hu=Math.max(p.hu,50);p.th=Math.max(p.th,50);p.x=HOME.x;p.y=HOME.y+30;p.d=0;en.length=0;flash=0;p.dead=0;p.wake=1.6;camx=p.x-W/Z/2;camy=p.y-14-H/Z/2;document.body.classList.remove('cine');msg('Separuh barangmu tertinggal di tempat kamu tumbang',4500)}
const ch0=ch;
ch=function(x,y,d,ph,m,pal,sc,atk,wp,zb,fl_){if(!(p.dead&&pal.sh=='#3b7dd8'))return ch0(...arguments);const a=p.dead;
 const k=Math.min(1,Math.max(0,(a-.35)/.65)),f=k*k,stagger=a<.35?Math.sin(a*60)*2.5:0;
 cx.fillStyle='rgba(120,0,0,'+.55*Math.min(1,Math.max(0,a-1))+')';cx.beginPath();cx.ellipse(x+14,y,26*Math.min(1,Math.max(0,a-1)),8*Math.min(1,Math.max(0,a-1)),0,0,7);cx.fill();
 cx.save();cx.translate(x+stagger,y-f*4);cx.rotate(f*1.52);cx.translate(-x,-y);ch0(x,y,0,0,0,pal,sc,0,null,0,0);cx.restore();
 if(a>1.3){const g=a-1.3;cx.globalAlpha=Math.max(0,.75-g*.28);cx.fillStyle='#dff4ff';const sy=y-14-g*30,sx=x+Math.sin(g*5)*5;cx.beginPath();cx.arc(sx,sy-10,6,0,7);cx.fill();cx.fillRect(sx-5,sy-6,10,12);for(let i=0;i<3;i++)cx.fillRect(sx-5+i*4,sy+6,2,3+Math.sin(t*9+i)*2);cx.fillStyle='#234';cx.fillRect(sx-3,sy-11,2,2);cx.fillRect(sx+1,sy-11,2,2);cx.globalAlpha=1}};
const CORPSE=[];
function drawCorpse(c){const a=c.a,f=Math.min(1,a/.4);cx.save();cx.globalAlpha=a<.9?1:Math.max(0,1-(a-.9)/.7);cx.translate(c.x,c.y);cx.rotate(c.s*f*f*1.5);cx.translate(-c.x,-c.y);if(c.an)animal({...c.an,mv:0,fl:a<.15?1:0});else ch0(c.x,c.y,0,0,0,c.pal,c.sc,0,null,1,a<.15);cx.restore();cx.globalAlpha=1}
function deathScreen(){cx.setTransform(1,0,0,1,0,0);const a=p.dead;if(a){const k=Math.min(1,a/1.5);cx.globalCompositeOperation='saturation';cx.fillStyle='rgba(128,128,128,'+k+')';cx.fillRect(0,0,W,H);cx.globalCompositeOperation='source-over';
  const g=cx.createRadialGradient(W/2,H/2,H*.12,W/2,H/2,Math.max(W,H)*.7);g.addColorStop(0,'rgba(60,0,0,0)');g.addColorStop(1,'rgba(90,0,0,'+.9*k+')');cx.fillStyle=g;cx.fillRect(0,0,W,H);
  const bar=H*.11*k;cx.fillStyle='#000';cx.fillRect(0,0,W,bar);cx.fillRect(0,H-bar,W,bar);
  if(a>1.5){cx.globalAlpha=Math.min(1,(a-1.5)/.7);cx.textAlign='center';cx.font='bold '+Math.min(58,W/10)+'px Georgia';cx.fillStyle='#000';cx.fillText('KAMU TUMBANG',W/2+3,H*.28+3);cx.fillStyle='#ff6a5a';cx.fillText('KAMU TUMBANG',W/2,H*.28);cx.font='15px sans-serif';cx.fillStyle='#fff';cx.fillText('Rimba belum selesai denganmu...',W/2,H*.28+34);cx.globalAlpha=1}
  if(a>3.2){cx.fillStyle='rgba(0,0,0,'+Math.min(1,(a-3.2)/.8)+')';cx.fillRect(0,0,W,H)}}
 else if(p.wake>0){cx.fillStyle='rgba(0,0,0,'+Math.min(1,p.wake/1.2)+')';cx.fillRect(0,0,W,H)}}

// ---------- dialog dalam game ----------
let DLG=null;const ME={s:'#e0ac82',sh:'#3b7dd8',p:'#3a3f6b',h:'#2a1b12'};
function say(lines,opt={}){for(const k in keys)keys[k]=0;panel(null);DLG={lines,i:0,n:0,opt};document.body.classList.add('cine');$('dlg').style.display='flex';dlgShow()}
function dlgShow(){const[w,s]=DLG.lines[DLG.i],n=w<0?null:NPCS[w];DLG.n=0;DLG.txt=s.replace(/\bNak\b/g,PN||'Nak');$('dnm').textContent=n?n.n:PN||'Kamu';$('dch').innerHTML='';
 const pc=$('dpc'),g=pc.getContext('2d'),old=cx;g.clearRect(0,0,48,56);g.imageSmoothingEnabled=false;cx=g;try{if(n?!hbFaceNpc(pc,n.pal):!hbFace(pc))ch0(24,64,0,0,0,n?n.pal:ME,1.35,0,null)}finally{cx=old}
 clearInterval(DLG.iv);const D=DLG;D.iv=setInterval(()=>{D.n+=2;$('dtt').textContent=D.txt.slice(0,D.n);if(D.n>=D.txt.length){clearInterval(D.iv);dlgDone()}},22);$('dtt').textContent=''}
function dlgDone(){const D=DLG,last=D.i==D.lines.length-1,c=last&&D.opt.choices;$('dch').innerHTML=c?c.map((x,i)=>`<button onclick="event.stopPropagation();dlgPick(${i})">${i+1}. ${x[0]}</button>`).join(''):'';$('dnx').textContent=c?'':last?'E / klik untuk selesai':'E / klik untuk lanjut ▸'}
function dlgNext(){if(!DLG)return;if(DLG.n<DLG.txt.length){DLG.n=DLG.txt.length;$('dtt').textContent=DLG.txt;clearInterval(DLG.iv);dlgDone();return}
 if(DLG.i<DLG.lines.length-1){DLG.i++;dlgShow();return}if(DLG.opt.choices)return;dlgEnd(DLG.opt.end)}
function dlgEnd(fn){clearInterval(DLG.iv);DLG=null;$('dlg').style.display='none';document.body.classList.remove('cine');if(fn)fn()}
window.dlgPick=i=>{if(DLG&&DLG.opt.choices[i])dlgEnd(DLG.opt.choices[i][1])};

const TALK=[
 [[0,'Kamu selamat semalam. Artinya kamu lebih kuat dari kelihatannya.'],[-1,'Makhluk-makhluk tadi malam... mereka dulu manusia?'],[0,'Dua bulan lalu turun hujan merah, tiga hari tanpa henti.'],[0,'Yang meminum air hujan itu demam, matanya memerah, lalu menyerang siapa saja. Kami menyebutnya Lumut Merah.']],
 [[2,'Lihat darah mereka. Bukan merah biasa, berserabut seperti lumut. Rusa di hulu juga mulai aneh.'],[-1,'Dari mana asalnya?'],[2,'Aku menyusuri sungai ke utara. Ada pagar kawat bertuliskan Stasiun Wanara.'],[2,'Hujan merah itu datang dari sana, tepat setelah ledakan besar.']],
 [[1,'Peti itu muatan kapal Kirana yang hanyut. Di dalamnya ada buku harian Dr. Wira.'],[-1,'Dr. Wira? Dia ahli jamur di kapalku!'],[1,'Tulisnya, Perusahaan Argantara mengebor batuan di Stasiun Wanara dan membangunkan jamur purba.'],[1,'Mereka tahu bahayanya, tapi terus mengebor. Kirana dikirim menyelidiki... lalu dihantam badai.']],
 [[0,'Raksasa yang kamu kalahkan... dulu pekerja Stasiun Wanara yang paling lama terpapar.'],[-1,'Apa ada cara menghentikan ini?'],[0,'Catatan Dr. Wira bilang Lumut Merah takut panas. Api yang cukup besar bisa membakar sumbernya di hulu.'],[0,'Tapi sebelum ke sana, kita butuh markas yang benar-benar kuat.']],
 [[1,'Dengan benteng sekuat ini, kita bisa bertahan lama.'],[1,'Dr. Wira menulis resep penawar dari lumut itu sendiri: dipanaskan dalam api, dicampur serat tanaman.'],[-1,'Jadi dia mungkin masih hidup?'],[1,'Aku yakin. Dia di Stasiun Wanara, menunggu bantuan.']],
 [[2,'Lima malam sudah kamu lewati. Zombie-zombie itu hanyalah korban.'],[-1,'Kita akhiri ini. Kapan berangkat?'],[2,'Begitu hujan berikutnya reda. Kita ke hulu, bakar sumber wabah, dan selamatkan pulau ini.'],[2,'BAB 1 TAMAT. Kisah berlanjut...']]];
storyShow=function(){const i=storyI;if(TALK[i])say(TALK[i],{end:storyOk})};
const close_=['Sampai nanti',null];
talk=function(n){const i=NPCS.indexOf(n);if(storyReady(i)){storyShow();return}
 if(i){const tr=tier(rep[i]),c=(i==1?[10,8,6,5]:[6,5,4,3])[tr],gv=(i==1?[4,4,5,6]:[2,2,3,3])[tr],from=i==1?'wood':'stone',to=i==1?'berry':'iron';
  say([[i,i==1?'Hai! Bawakan aku kayu, kutukar dengan buah beri segar.':'Butuh besi? Aku mau menukarnya dengan batu.'],[i,'Tawaranku: '+c+' '+EM[from]+' untuk '+gv+' '+EM[to]+'. Bagaimana?']],{choices:[['Tukar',()=>{if(inv[from]<c){say([[i,'Wah, '+NM[from].toLowerCase()+'mu belum cukup.']]);return}inv[from]-=c;inv[to]+=gv;addRep(i,1);msg('+'+gv+' '+EM[to])}],close_]});return}
 const q=QS[qi];if(!q){say([[0,'Kamu sudah jadi penyintas sejati, Nak.']]);return}
 if(st[q.k]-qb>=q.n){say([[-1,'Pak, tugasnya sudah beres.'],[0,'Bagus sekali! Terimalah ini.']],{end:()=>{const m=[1,1.25,1.5,2][tier(rep[0])],rw={};Object.entries(q.r).forEach(([k,v])=>{rw[k]=Math.ceil(v*m);inv[k]+=rw[k]});addRep(0,8);gainXp(25);ss.quests++;qi++;qb=st[QS[qi]?.k]||0;msg('Hadiah: '+cs(rw),4000)}})}
 else say([[0,'Tugasmu: '+q.t.toLowerCase()+'. Baru '+Math.min(q.n,st[q.k]-qb)+' dari '+q.n+'.'],[0,'Ingat, malam hari mereka menyerbu. Siapkan dinding dan menara.']])};

// ---------- narasi pembuka ----------
const SCN=[['Kapal riset Kirana berlayar menuju Pulau Rimba. Tugasmu sederhana: mencari tahu mengapa pulau itu tiba-tiba berhenti memberi kabar.',0],
 ['Tengah malam, badai datang tanpa peringatan. Ombak mengangkat kapal... lalu membantingnya ke karang.',1],
 ['Dari arah hulu, langit memerah. Hujan yang turun bukan air biasa.',2],
 ['Kamu membuka mata di pulau asing. Sendirian. Dari balik pepohonan, sesuatu menggeram... dan seseorang memanggilmu.',3]];
let IN=null;
function intro(done){IN={i:0,s:0,done};$('intro').style.display='block';document.body.classList.add('cine');introLoop()}
function introLoop(){if(!IN)return;IN.s+=1/60;const c=$('icv'),g=c.getContext('2d'),s=IN.s,[txt,sc]=SCN[IN.i],w=320,h=180,F=(col,x,y,a,b)=>{g.fillStyle=col;g.fillRect(x|0,y|0,a,b)};
 c.width=w;c.height=h;g.imageSmoothingEnabled=false;
 const sky=[['#f0a45a','#6a5a8a'],['#10182c','#26344e'],['#3a0a10','#a0302a'],['#7ec8e8','#d8f0d0']][sc],gr=g.createLinearGradient(0,0,0,120);gr.addColorStop(0,sky[0]);gr.addColorStop(1,sky[1]);g.fillStyle=gr;g.fillRect(0,0,w,h);
 if(sc<3){if(sc==0){g.fillStyle='#ffe08a';g.beginPath();g.arc(240,70,18,0,7);g.fill()}
  if(sc==1&&s%2.3<.12){F('#cfe0ff',0,0,w,h);for(let k=0;k<9;k++)F('#fff',90+(k%2)*6+k*2,k*9,2,10)}
  F(['#1d3c58','#081020','#21070c'][sc],0,104,w,76);const amp=sc==1?9:2;
  g.save();g.translate(sc==0?60+s*9:150,104+Math.sin(s*(sc==1?4:1.5))*amp);g.rotate(sc==1?Math.sin(s*3)*.22:sc==2?.35:0);if(sc==2){F('#0006',-60,2,90,4)}
  F('#4a2c18',-30,-8,60,12);F('#6b4423',-36,-12,72,5);F('#2a180c',-2,-44,3,32);F('#2a180c',16,-34,2,22);F('#e8dcc0',1,-42,18,14);F('#e8dcc0',-20,-36,17,16);F('#ffd27a',-18,-5,3,3);F('#ffd27a',-8,-5,3,3);g.restore();
  for(let y=0;y<6;y++)for(let x=-1;x<12;x++)F(['#4a7aa0','#2a3e60','#6a1c20'][sc],x*32+Math.sin(s*2+y)*10+(y%2)*16,110+y*12+Math.sin(s*3+x)*(sc==1?4:1),16,2);
  if(sc==2){g.fillStyle='#180406';g.beginPath();g.moveTo(180,106);g.lineTo(250,48);g.lineTo(320,106);g.fill();g.fillStyle='#ff4a3a';g.beginPath();g.arc(250,50,6+Math.sin(s*6)*2,0,7);g.fill()}
  if(sc)for(let k=0;k<90;k++)F(sc==2?'#ff5a50':'#9ab8e0',(hs(k,1)*w+s*40)%w,(hs(k,2)*h+s*260)%h,1,sc==2?5:7)}
 else{F('#3f8f2c',0,96,w,40);F('#e0c27a',0,130,w,50);for(let k=0;k<14;k++)g.drawImage(SPR[1][k%2],k*25-12,60+(k%3)*10);F('#5a3a1c',40,158,40,5);F('#4a2c18',232,150,34,8);
  const old=cx;cx=g;try{const up=Math.min(1,Math.max(0,(s-1)/1.2));g.save();g.translate(150,160);g.rotate((1-up)*1.5);ch0(0,0,0,0,0,ME,1,0,null);g.restore();ch0(Math.max(190,300-s*28),152,2,s*6,s<4,NPCS[0].pal,1,0,null)}finally{cx=old}
  g.fillStyle='rgba(0,0,0,'+Math.max(0,1-s*.8)+')';g.fillRect(0,0,w,h)}
 const sh_=g.createLinearGradient(0,100,0,h);sh_.addColorStop(0,'#0000');sh_.addColorStop(1,'#000d');g.fillStyle=sh_;g.fillRect(0,100,w,80);
 $('itx').textContent=txt.slice(0,Math.floor(s*40));requestAnimationFrame(introLoop)}
function introNext(){if(!IN)return;if(IN.s*40<SCN[IN.i][0].length){IN.s=Math.max(IN.s,SCN[IN.i][0].length/40+.05);return}if(IN.i<SCN.length-1){IN.i++;IN.s=0}else introEnd()}
function introEnd(){const d=IN.done;IN=null;$('intro').style.display='none';document.body.classList.remove('cine');d()}
const PROLOG=[[0,'Hei! Pelan-pelan, Nak. Kamu terdampar semalaman. Namaku Pak Tarno.'],[-1,'Di mana ini...? Kapalku, Kirana...'],[0,'Karam di karang utara. Ini Pulau Rimba, dan pulau ini sedang sakit. Kalau malam, orang-orang yang sakit itu berburu.'],[0,'Rumah itu bisa kamu pakai. Kumpulkan kayu, buat kapak, dan bertahanlah. Kalau kamu selamat malam ini, aku ceritakan semuanya.']];

// ---------- panel ----------
const IMG={},img=k=>IMG[k]||(IMG[k]=(k=='fl'?FL:SPR[k][0]).toDataURL());
const CIC=['🪓','🗡️','⚔️','⚔️','🪓','⚔️','🩹'];
const costH=c=>'<span class="cost">'+Object.entries(c).map(([k,v])=>`<span class="${inv[k]>=v?'v':'x'}">${EM[k]} ${inv[k]||0}/${v}</span>`).join('')+'</span>';
const head=s=>`<div class="hd"><h3>${s}</h3><button onclick="panel(null)">✕ Tutup</button></div><div class="have">${['wood','stone','iron','fiber'].map(k=>`<span>${EM[k]} ${inv[k]} ${NM[k]}</span>`).join('')}</div>`;
function card(on,pic,name,c,lock,ok,note){return lock?`<button disabled><div class="pv">🔒</div><strong>${name}</strong><small>${lock}</small></button>`:`<button class="${ok?'':'no'}" onclick="${on}"><div class="pv">${pic}</div><strong>${name}</strong>${c?costH(c):''}${note?'<small>'+note+'</small>':''}</button>`}
const panel0=panel;
panel=function(m){const P=$('pan');if(m=='b'||m=='c'||m=='m'){const sc=P.dataset.m==m?P.scrollTop:0;P.dataset.m=m;P.className='pn x'+m;P.style.display='block';let h;
  if(m=='b'){h=head('Bangun')+'<div class="cards">';BL.forEach((r,i)=>h+=card(`bd(${i})`,r.k==10?"🔥":`<img src="${img(r.k)}">`,r.n,r.c,r.bp&&!bpU[r.bp]?BP[r.bp].req:'',can(r.c)));
   const uc=lv==1?{stone:70}:lv==2?{stone:110,iron:60}:null;h+=card('up()','🏰',uc?'Upgrade: '+(lv==1?'Rumah Batu':'Benteng'):'Rumah level maksimal',uc,'',uc&&can(uc))+'</div>'}
  else if(m=='c'){h=head('Crafting')+'<div class="cards">';CR.forEach((r,i)=>{if(r.x)return;const own=r.h();h+=card(`cr(${i})`,CIC[i],r.n,own?null:r.c,own?'':crLock(r),own||can(r.c),own?'✔ Sudah punya':r.b&&!nearK(12)?'Dekati Workbench':'')});h+='</div>'}
  else h=menuHTML();
  P.innerHTML=sH(h);P.scrollTop=sc;return}panel0(m);if(m)P.scrollTop=0};
delete NP.st;delete NP.dq;delete NP.sy;

// ---------- HUD ----------
const qline=(l,v,n,extra)=>`<div class="l"><span>${l}</span><b>${extra||v+'/'+n}</b></div><div class="t"><i style="width:${Math.min(100,v/n*100)}%"></i></div>`;
function tracker(){const q=QS[qi],c=STORY[storyI];let h='';
 if(c){const v=Math.min(c.m,c.f()),r=v>=c.m;h+='<div class="q"><h5>Cerita · '+c.n+'</h5>'+(r?'<div class="go">❗ Temui '+whoName(c.who)+'</div>':qline(c.g,v,c.m))+'</div>'}
 if(q){const v=Math.min(q.n,st[q.k]-qb);h+='<div class="q"><h5>Misi Pak Tarno</h5>'+(v>=q.n?'<div class="go">❗ Lapor ke Pak Tarno</div>':qline(q.t,v,q.n))+'</div>'}
 const left=dq.list.filter(d=>!d.done);if(left.length){h+='<div class="q"><h5>Harian</h5>';left.forEach(d=>h+=qline(d.l,Math.max(0,Math.min(d.n,st[d.k]-d.b)),d.n));h+='</div>'}return h}
function autoDaily(){dq.list.forEach(d=>{if(d.done||st[d.k]-d.b<d.n)return;d.done=1;const m=[1,1.25,1.5,2][tier(rep[d.g])],rw={};Object.entries(d.r).forEach(([k,v])=>{rw[k]=Math.ceil(v*m);inv[k]=(inv[k]||0)+rw[k]});gainXp(15);addRep(d.g,4);ss.dq++;msg('✔ Misi harian selesai! '+cs(rw),3500)})}
const hud0=hud;
hud=function(){hud0();const h=tracker();if(hud.q!=h){hud.q=h}$('qd').innerHTML=h;
 let a=DLG||p.dead?'':ctxHint();const d=dropTarget();if(d&&!DLG){const dr=KB('X')+' Drop '+bName(d.k);a=a&&a.startsWith('[E]')?a+'  ·  [X] Drop':a&&d.k!=8?a+'  ·  [X] Drop':d.k==8?'[E] Buka / tutup pintu  ·  [X] Drop':'[X] Drop '+bName(d.k)}
 a=a.replace(/\[([^\]]+)\]/g,(m,k)=>KB(k));$('act').innerHTML=a;$('act').style.display=a?'block':'none'};

// ---------- loop ----------
const update0=update;
update=function(dt){if(p.dead){p.dead+=dt;t+=dt*.15;fxUpd(dt);if(p.dead>=DUR)respawn();return}if(DLG){NPCS.forEach(n=>n.mv=0);return}
 if(p.wake>0)p.wake-=dt;const be=[...en],ba=[...an];update0(dt);
 be.forEach(e=>{if(e.hp<=0&&!en.includes(e))CORPSE.push({x:e.x,y:e.y,pal:e.pal,sc:e.sc,s:p.x<e.x?1:-1,a:0})});ba.forEach(q=>{if(q.hp<=0&&!an.includes(q))CORPSE.push({x:q.x,y:q.y,an:q,s:p.x<q.x?1:-1,a:0})});
 dropsUpd(dt);corpseUpd(dt);autoDaily()};
function corpseUpd(dt){for(let i=CORPSE.length-1;i>=0;i--){const c=CORPSE[i],was=c.a;c.a+=dt;if(was<.4&&c.a>=.4)burst(c.x+c.s*14,c.y-4,['#8a8a6a','#a33','#cbb'],10,60);if(c.a>1.6)CORPSE.splice(i,1)}}
function fxUpd(dt){for(let i=pa.length-1;i>=0;i--){const q=pa[i];q.l-=dt;q.x+=q.vx*dt;q.y+=q.vy*dt;q.vy+=200*dt;if(q.l<=0)pa.splice(i,1)}ft.length=0;corpseUpd(dt)}
const render0=render;render=function(){render0();deathScreen()};
const save0=saveGame;saveGame=function(q){if(p.dead)return;save0(q)};window.saveGame=saveGame;

addEventListener('keydown',e=>{const k=e.key.toLowerCase(),adv=k=='e'||k==' '||k=='enter';
 if(IN){e.preventDefault();e.stopImmediatePropagation();if(k=='escape')introEnd();else if(adv&&!e.repeat)introNext()}
 else if(DLG){e.preventDefault();e.stopImmediatePropagation();if(adv&&!e.repeat)dlgNext();else if(/^[1-9]$/.test(k))dlgPick(k-1);else if(k=='escape')dlgEnd(DLG.opt.choices?null:DLG.opt.end)}
 else if(p.dead){e.stopImmediatePropagation()}},true);
$('intro').onclick=introNext;$('isk').onclick=e=>{e.stopPropagation();introEnd()};$('dlg').onclick=dlgNext;
function begin(){started=1;explore()}
$('go').onclick=()=>{$('ov').style.display='none';intro(()=>{begin();p.x=(hx+3.5)*T;p.y=(hy+5.7)*T;explore();NPCS[0].x=p.x+34;NPCS[0].y=p.y+4;NPCS[0].d=2;NPCS[0].wp=[];NPCS[0].w=4;p.d=3;let ins=0;try{window.TARNO_IN=1;window.houseEnter(window.__houseDbg.BH[0]);ins=!!(window.INTR&&window.INTR())}catch(e){}if(!ins)window.TARNO_IN=0;else NPCS[0].w=999;say(PROLOG,{end:()=>{msg('📜 Misi baru: '+TUT[0].n+'\n'+TUT[0].tip,6500);const q=window.TARNO_IN;if(!q){tarnoPulang();return}
  const d=window.INTR&&window.INTR()&&window.INTR().d;if(!d||typeof q!=='object'){window.TARNO_IN=0;NPCS[0].x=(hx+3.5)*T;NPCS[0].y=(hy+5)*T+20;tarnoPulang();return}
  const pts=[{x:(d.dx+1.5)*T,y:(d.h-2.4)*T},{x:(d.dx+1.5)*T,y:(d.h-.7)*T},{x:(d.dx+.5)*T,y:(d.h-.1)*T}];let k=0;
  const tm=setInterval(()=>{const I=window.INTR&&window.INTR();if(!window.TARNO_IN||typeof window.TARNO_IN!=='object'||!I){clearInterval(tm);window.TARNO_IN=0;return}
   const q=window.TARNO_IN,w=pts[k],dx=w.x-q.x,dy=w.y-q.y,l=Math.hypot(dx,dy),sp=62*.033;q.mv=1;q.ph+=sp*.2;
   if(l<=sp){q.x=w.x;q.y=w.y;k++;if(k>=pts.length){clearInterval(tm);window.TARNO_IN=0;NPCS[0].x=(hx+3.5)*T;NPCS[0].y=(hy+5)*T+20;try{SF.open()}catch(e){}tarnoPulang();}return}
   q.x+=dx/l*sp;q.y+=dy/l*sp;q.d=Math.abs(dx)>Math.abs(dy)?(dx<0?2:3):(dy<0?1:0)},33)}})})};
$('cont').onclick=()=>{if(loadGame(1)){$('ov').style.display='none';begin();msg('Selamat datang kembali!',3000)}};

// ================= V3: SUARA, NPC HIDUP, PAGAR NYAMBUNG, PERTAHANAN BERTAHAP, MODE BONGKAR, UI =================
const rnd=Math.random,mf=n=>440*2**((n-69)/12);
const LK={15:[-50,120],20:[-26,100],22:[-60,90]},FLK=new Set([17,21]),MS={on:0,wx:0,wy:0,tx:0,ty:0};let NOARM=0;let DEMO=0,TKH=0,SHK=0,LTN=0,bTab=0,plT=0;
// ---------- audio engine (semua suara dibuat dari kode, tanpa file) ----------
const AU={c:null,v:{m:.8,mu:.6,sf:.8,am:.7},mute:0,trk:'',sw:'',st:0,nx:0,dl:0,cbT:0,sp:0,tm:0,hb:0,fr:0,at:0,hp:100,kl:0,nt:0,sl:0,dn:-1,duck:1,bh:0,dt:new Map()};
try{Object.assign(AU.v,JSON.parse(localStorage.getItem('rimba_audio')||'{}'))}catch(e){}AU.v.m=.8;
function auInit(){if(AU.c){if(AU.c.state=='suspended')AU.c.resume();return}try{const C=AU.c=new(window.AudioContext||window.webkitAudioContext)();AU.mst=C.createGain();AU.mus=C.createGain();AU.sfx=C.createGain();AU.amb=C.createGain();
 const cp=C.createDynamicsCompressor();[AU.mus,AU.sfx,AU.amb].forEach(g=>g.connect(AU.mst));AU.mst.connect(cp);cp.connect(C.destination);
 const b=AU.nb=C.createBuffer(1,C.sampleRate*2,C.sampleRate),d=b.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=rnd()*2-1;
 const lp=(f,q,ty)=>{const s=C.createBufferSource();s.buffer=b;s.loop=true;const fl_=C.createBiquadFilter();fl_.type=ty;fl_.frequency.value=f;fl_.Q.value=q;const g=C.createGain();g.gain.value=0;s.connect(fl_);fl_.connect(g);g.connect(AU.amb);s.start();return g};
 AU.rain=lp(2600,.5,'bandpass');AU.wind=lp(380,.7,'lowpass');AU.water=lp(1200,1.2,'bandpass');auVol()}catch(e){AU.c=null}}
function auVol(s){if(!AU.c)return;const t0=AU.c.currentTime,v=AU.v;AU.mst.gain.setTargetAtTime(AU.mute?0:v.m,t0,.05);if(!AU.sw)AU.mus.gain.setTargetAtTime(v.mu*.5*AU.duck,t0,.2);AU.sfx.gain.setTargetAtTime(v.sf,t0,.05);AU.amb.gain.setTargetAtTime(v.am,t0,.05);if(s)try{localStorage.setItem('rimba_audio',JSON.stringify(v))}catch(e){}}
function out(g,o){const C=AU.c,b=o.b||AU.sfx;if(o.x!=null&&C.createStereoPanner){const sp=C.createStereoPanner();sp.pan.value=Math.max(-1,Math.min(1,(o.x-p.x)/320));g.connect(sp);sp.connect(b)}else g.connect(b)}
function nz(f,d,v,o={}){const C=AU.c;if(!C||v<=.002)return;const t0=C.currentTime+(o.d||0),s=C.createBufferSource();s.buffer=AU.nb;s.loop=true;const fl_=C.createBiquadFilter();fl_.type=o.t||'bandpass';fl_.frequency.setValueAtTime(f,t0);if(o.f2)fl_.frequency.exponentialRampToValueAtTime(o.f2,t0+d);fl_.Q.value=o.q||1;const g=C.createGain();g.gain.setValueAtTime(.0001,t0);g.gain.linearRampToValueAtTime(v,t0+.006);g.gain.exponentialRampToValueAtTime(.0001,t0+d);s.connect(fl_);fl_.connect(g);out(g,o);s.start(t0,rnd());s.stop(t0+d+.05)}
function tn(f,d,v,o={}){const C=AU.c;if(!C||v<=.002)return;const t0=C.currentTime+(o.d||0),os=C.createOscillator();os.type=o.w||'sine';os.frequency.setValueAtTime(f,t0);if(o.s)os.frequency.exponentialRampToValueAtTime(o.s,t0+d);const g=C.createGain();g.gain.setValueAtTime(.0001,t0);g.gain.linearRampToValueAtTime(v,t0+(o.a||.008));g.gain.exponentialRampToValueAtTime(.0001,t0+d);if(o.lp){const fl_=C.createBiquadFilter();fl_.type='lowpass';fl_.frequency.value=o.lp;os.connect(fl_);fl_.connect(g)}else os.connect(g);out(g,o);os.start(t0);os.stop(t0+d+.05)}
// ---------- musik prosedural (generatif, ganti otomatis sesuai kondisi) ----------
const MT={menu:{b:68,r:[57,53,55,52],s:[0,3,5,7,10],w:'triangle',d:.35,p:1},day:{b:96,r:[60,65,67,62],s:[0,2,4,7,9],w:'triangle',d:.55,k:1},dusk:{b:76,r:[57,62,59,55],s:[0,2,3,7,9],w:'triangle',d:.45,p:1},night:{b:58,r:[45,41,43,40],s:[0,3,5,7,10],w:'sine',d:.25,p:1},raid:{b:136,r:[45,45,41,43],s:[0,3,5,6,7,10],w:'sawtooth',d:.6,k:2},death:{b:44,r:[43,41,38,38],s:[0,3,7],w:'sine',d:.2,p:1}};
function auStep(){const M=MT[AU.trk],n=AU.st++,e=30/M.b,r=M.r[(n>>3)%4],bt=n%8,o={b:AU.mus,d:AU.dl};
 if(bt==0&&M.p)[0,7,M.s[1]+12].forEach(x=>tn(mf(r+x),e*8,.05,{...o,a:e*3,lp:1200}));
 if(bt%4==0||(M.k==2&&bt%2==0))tn(mf(r-12),e*3,M.k==2?.2:.13,{...o,w:M.k==2?'sawtooth':'triangle',lp:500});
 if(rnd()<M.d&&(bt%2==0||rnd()<.3))tn(mf(r+12*RI(0,1)+M.s[RI(0,M.s.length-1)]),e*3,.07,{...o,w:M.w,lp:M.k==2?2500:3500});
 if(M.k==2){if(bt%4==0)tn(130,.16,.45,{...o,s:40});if(bt==4)nz(1800,.12,.16,o);nz(7000,.03,.05,{...o,t:'highpass'})}
 if(M.k==1&&bt%2==1)nz(6500,.04,.025,{...o,t:'highpass'})}
function auSched(){const C=AU.c;if(!C||!MT[AU.trk]||C.state!='running')return;const ct=C.currentTime;if(AU.nx<ct-.5)AU.nx=ct+.05;while(AU.nx<ct+.25){AU.dl=Math.max(0,AU.nx-ct);auStep();AU.nx+=30/MT[AU.trk].b}}
function auTrack(n){if(!AU.c||n==AU.trk||AU.sw==n)return;AU.sw=n;AU.mus.gain.setTargetAtTime(0,AU.c.currentTime,.25);setTimeout(()=>{AU.trk=n;AU.st=0;AU.nx=AU.c.currentTime+.05;AU.sw='';auVol()},AU.trk?800:0)}
function auMusic(){if(!AU.c)return;let n='menu';if(started&&!IN){const h=hr();if(p.dead)n='death';else{if(en.some(e=>e.hp>0&&Math.hypot(e.x-p.x,e.y-p.y)<250))AU.cbT=Date.now()+7000;n=Date.now()<AU.cbT?'raid':(h>=20||h<6)?'night':h>=17?'dusk':'day'}}AU.duck=DLG?.4:1;auTrack(n);auVol()}
setInterval(auSched,30);setInterval(auMusic,500);
// ---------- efek suara ----------
const A_=(x,y,r=480)=>x==null?1:Math.max(0,1-Math.hypot(x-p.x,y-p.y)/r),P_=(x,y)=>x==null?{}:{x,y};
const sq=(ns,st,d,v,o={})=>ns.forEach((n,j)=>tn(mf(n),d,v,{...o,d:(o.d||0)+j*st}));
const SF={click:()=>tn(900,.05,.1,{w:'triangle'}),hov:()=>tn(1500,.02,.03),open:()=>nz(900,.2,.12,{f2:2600,q:.7}),close:()=>nz(2400,.16,.1,{f2:700,q:.7}),
 err:()=>{tn(190,.12,.16,{w:'square',lp:900});tn(140,.16,.16,{w:'square',lp:900,d:.1})},
 step:(m=1)=>{const i=Math.floor(p.y/T)*N+Math.floor(p.x/T),s=g[i],v=.09*m;if(fl[i]){nz(380,.07,v*1.8,{q:1.2});tn(150,.08,v*1.3,{s:90})}else nz(s==1?2400:s==3?650:1300,.08,v,{q:.7,t:s==3?'lowpass':'bandpass'})},
 swing:s=>nz(s?1100:600,.16,s?.13:.06,{f2:350,q:.6}),
 hit:(x,y,c)=>{const a=A_(x,y),o=P_(x,y);nz(320,.1,.35*a,{...o,t:'lowpass'});tn(110,.1,.3*a,{...o,s:60});if(c)tn(1400,.12,.15*a,{...o,w:'square',s:700})},
 hurt:()=>{tn(210,.28,.35,{w:'sawtooth',s:80,lp:900});nz(500,.15,.3,{t:'lowpass'})},
 chop:(x,y)=>{const a=A_(x,y,420),o=P_(x,y);nz(520,.1,.4*a,{...o,q:2});tn(120,.12,.3*a,{...o,s:60})},
 fall:(x,y)=>{const o=P_(x,y);nz(220,.6,.35,{...o,t:'lowpass',f2:70});tn(70,.5,.3,{...o,s:35})},
 rock:(x,y,b)=>{const o=P_(x,y);nz(2800,.06,.28,{...o,q:6});tn(900,.08,.12,{...o,w:'square',s:500});if(b)nz(500,.4,.3,{...o,t:'lowpass',f2:120})},
 ore:(x,y)=>{const o=P_(x,y);nz(3200,.05,.25,{...o,q:6});tn(1400,.35,.14,{...o,w:'triangle'});tn(2100,.3,.07,{...o,w:'triangle'})},
 leaf:(x,y)=>nz(4200,.12,.14,{...P_(x,y),t:'highpass'}),
 chest:()=>{tn(150,.3,.12,{w:'sawtooth',s:260,lp:600});sq([79,83,88,91],.08,.25,.1,{w:'triangle'})},
 build:k=>{const s=k==14||k==19||k==22;[0,.1].forEach(d=>{tn(s?110:190,.09,.4,{s:70,d});nz(s?900:1500,.05,.28,{d})})},
 demo:()=>{nz(300,.4,.35,{t:'lowpass',f2:100});for(let i=0;i<4;i++)tn(300+rnd()*400,.05,.12,{w:'square',lp:1500,d:.05+i*.06})},
 door:(op,x,y)=>{const a=A_(x,y,420),o=P_(x,y);if(op){tn(230,.35,.1*a,{...o,w:'sawtooth',s:150,lp:700});nz(400,.25,.08*a,{...o,q:2})}else{tn(110,.12,.35*a,{...o,s:70});nz(300,.1,.2*a,{...o,t:'lowpass'})}},
 craft:()=>[0,.14,.3].forEach(d=>{nz(2400,.05,.25,{d,q:5});tn(1800,.35,.14,{w:'triangle',d})}),
 up:()=>{SF.craft();sq([60,64,67,72],.12,.5,.12,{w:'triangle',d:.4})},
 eat:()=>[0,.1,.2].forEach(d=>nz(1800,.05,.22,{d,q:2})),drink:()=>[0,.14,.28].forEach(d=>tn(320,.1,.18,{s:130,d})),
 heal:()=>sq([72,76,79,84],.07,.2,.1,{w:'triangle'}),lvl:()=>sq([72,76,79,84,88],.09,.4,.14,{w:'triangle'}),ach:()=>sq([67,72,76,79],.11,.45,.12,{w:'triangle'}),quest:()=>sq([67,71,74],.12,.4,.12,{w:'triangle'}),
 horn:()=>[0,.9].forEach(d=>{tn(110,1.2,.35,{w:'sawtooth',lp:500,a:.12,d});tn(165,1.2,.22,{w:'sawtooth',lp:500,a:.12,d})}),
 arrow:(x,y)=>{const a=A_(x,y,520),o=P_(x,y);nz(2500,.15,.2*a,{...o,f2:800});tn(300,.08,.1*a,{...o,w:'triangle'})},
 balista:(x,y)=>{const a=A_(x,y,600),o=P_(x,y);tn(90,.3,.45*a,{...o,w:'sawtooth',s:45,lp:500});nz(2200,.2,.25*a,{...o,f2:600})},
 spike:(x,y)=>nz(3500,.05,.15*A_(x,y,400),P_(x,y)),snap:(x,y)=>{const a=A_(x,y,500),o=P_(x,y);nz(3000,.05,.4*a,o);tn(200,.12,.3*a,{...o,w:'square',lp:900})},
 bhit:(x,y)=>{const a=A_(x,y,450),o=P_(x,y);tn(160,.1,.3*a,{...o,s:80});nz(700,.06,.2*a,o)},
 crumble:()=>{nz(300,.5,.4,{t:'lowpass',f2:90});for(let i=0;i<4;i++)tn(200+rnd()*300,.06,.12,{w:'square',lp:1200,d:.05+i*.07})},
 groan:(x,y)=>{const a=A_(x,y,420),o=P_(x,y),f=80+rnd()*40;tn(f,.9,.18*a,{...o,w:'sawtooth',s:f*.6,lp:420,a:.15})},
 zdie:()=>{tn(100,.5,.25,{w:'sawtooth',s:45,lp:400});nz(250,.2,.25,{t:'lowpass'})},die:()=>{tn(180,1.6,.4,{w:'sawtooth',s:40,lp:600});nz(200,1.5,.3,{t:'lowpass',f2:60})},
 sleep:()=>sq([64,60,57],.35,.8,.07,{a:.1}),wake:()=>sq([72,76,79,84],.12,.5,.1,{w:'triangle'}),dawn:()=>{SF.bird();sq([72,79,84],.25,.7,.08,{w:'triangle',d:.2})},
 bird:()=>{const f=2300+rnd()*900,x=p.x+R(-200,200);for(let i=0;i<3;i++)tn(f+i*180,.09,.04,{s:f*1.25,d:i*.12,x,y:p.y})},
 cricket:()=>[0,.09,.18].forEach(d=>tn(4300,.04,.025,{d})),owl:()=>{tn(430,.3,.08,{s:380,a:.05});tn(380,.5,.08,{s:330,a:.05,d:.4})},
 thunder:()=>nz(130,2.4,.5,{t:'lowpass',f2:40,q:.5}),heart:()=>{tn(55,.14,.45,{s:38});tn(50,.14,.35,{s:36,d:.2})},pick:()=>tn(1200+rnd()*300,.06,.08,{w:'triangle'}),
 voice:(w,x,y)=>tn((w<0?230:[120,330,190][w])*(.9+rnd()*.3),.05,.05*A_(x,y,420),{...P_(x,y),w:'square',lp:1500}),
 shing:(x,y)=>nz(5000,.2,.12*A_(x,y,400),{...P_(x,y),q:6,f2:3000,t:'highpass'}),sweep:(x,y)=>nz(1800,.3,.05*A_(x,y,350),{...P_(x,y),f2:900,q:.5}),
 cook:()=>nz(5500,.9,.12,{t:'highpass',q:.5}),crackle:()=>nz(2000+rnd()*3000,.025,.07,{q:2})};
const SEEN=new WeakSet();
function ftSfx(f){const s=String(f.s);if(f.c=='#f55'&&s[0]=='-')SF.hurt();else if(/^(CRIT )?\d+$/.test(s))SF.hit(f.x,f.y,s[0]=='C');else if(s=='🏹')SF.arrow(f.x,f.y);else if(s=='+Minum')SF.drink();else if(s.startsWith('Nyam'))SF.eat();else if(s=='+35 HP')SF.heal();else if(s=='LEVEL UP!')SF.lvl();else if(f.c=='#ffe9b0'||(f.c=='#fc8'&&s[0]=='+'))SF.pick()}
function auMsg(s){if(/Bangunan hancur|Jebakan rusak/.test(s))SF.crumble();else if(/Prestasi|Blueprint/.test(s))SF.ach();else if(/Misi harian selesai|Hadiah/.test(s))SF.quest();else if(/Bahan kurang|Tidak bisa|Belum|Dekati|Butuh|Ada musuh|Mundur|kosong/.test(s))SF.err();else if(/Memasak/.test(s))SF.cook()}
function audioTick(dt,pz){SHK=Math.max(0,SHK-dt*1.2);LTN=Math.max(0,LTN-dt*1.5);const C=AU.c;if(!C||pz||p.dead)return;const dn=night();
 if(p.mv){const k=Math.floor(p.ph/Math.PI);if(k!=AU.sp){AU.sp=k;SF.step(keys.shift&&p.en>5?1.5:1)}}
 if(p.atk>0&&!AU.at)SF.swing(sel);AU.at=p.atk>0?1:0;if(p.hp<AU.hp-2)SHK=.3;AU.hp=p.hp;
 AU.bh=0;ft.forEach(f=>{if(!SEEN.has(f)){SEEN.add(f);ftSfx(f)}});pa.forEach(q=>{if(!SEEN.has(q)){SEEN.add(q);if(q.c=='#a77'&&!AU.bh){AU.bh=1;SF.bhit(q.x,q.y)}}});
 if((sleeping>0?1:0)!=AU.sl){AU.sl=sleeping>0?1:0;AU.sl?SF.sleep():SF.wake()}
 if(ss.nights>AU.nt)SF.dawn();AU.nt=ss.nights;if(st.kill>AU.kl)SF.zdie();AU.kl=st.kill;
 DR.forEach((d,i)=>{if(AU.dt.get(i)&&!d.t)SF.door(0,(i%N)*T+16,Math.floor(i/N)*T+16);AU.dt.set(i,d.t)});
 if(DLG&&DLG.n!=AU.dn){AU.dn=DLG.n;if(DLG.n%4==0&&DLG.n>0&&DLG.n<=DLG.txt.length)SF.voice(DLG.lines[DLG.i][0])}
 AU.tm-=dt;if(AU.tm<=0){AU.tm=.5;const t0=C.currentTime;AU.rain.gain.setTargetAtTime(rain?.3:0,t0,.8);AU.wind.gain.setTargetAtTime(dn?.06:.035+(rain?.04:0),t0,1.5);let wd=9;const a=Math.floor(p.x/T),b=Math.floor(p.y/T);for(let y=b-6;y<=b+6;y++)for(let x=a-6;x<=a+6;x++)if(x>=0&&y>=0&&x<N&&y<N&&!g[y*N+x])wd=Math.min(wd,Math.hypot(x-a,y-b));AU.water.gain.setTargetAtTime(wd<7?(1-wd/7)*.35:0,t0,.5);AU.fr=nearK(10,7)}
 if(AU.fr&&rnd()<dt*12)SF.crackle();
 if(!dn&&!rain&&rnd()<dt*.25)SF.bird();if(dn&&!rain&&rnd()<dt*.7)SF.cricket();if(dn&&rnd()<dt*.04)SF.owl();if(rain&&rnd()<dt*.025){LTN=.7;setTimeout(SF.thunder,350+rnd()*900)}
 if(p.hp<MH()*.3&&(AU.hb-=dt)<=0){AU.hb=.9;SF.heart()}
 en.forEach(e=>{if(rnd()<dt*.07&&Math.hypot(e.x-p.x,e.y-p.y)<400)SF.groan(e.x,e.y)})}
['pointerdown','keydown'].forEach(v=>addEventListener(v,auInit));
document.addEventListener('click',e=>{if(e.target.closest&&e.target.closest('button,.it,.sl'))SF.click()},true);
document.addEventListener('mouseover',e=>{const b=e.target.closest&&e.target.closest('button:not(:disabled),.it:not(.e)');if(b&&b!=AU.hv){AU.hv=b;SF.hov()}});
// ---------- pesan jadi tumpukan toast ----------
msg=function(s,ms=2600){s=String(s);auMsg(s);const B=$('toasts'),L=B.lastChild;if(L&&L.dataset.s==s){L.dataset.t=Date.now()+ms;L.classList.remove('out');return}const d=document.createElement('div');d.dataset.s=s;d.dataset.t=Date.now()+ms;d.className='to'+(/^⚠|Tidak bisa|kurang|Belum|musuh|hancur|Butuh/.test(s)?' bad':/^(🏆|📘|⭐|📖|✔)/.test(s)?' gd':'');d.textContent=s;B.appendChild(d);while(B.children.length>4)B.firstChild.remove()};
// ---------- pagar menyambung otomatis (lurus, belok, T, silang) ----------
const CN=new Set([13,7,14,8,19,22,15,18]),FSC={};
function fsp(m,v){const key=m*2+v;return FSC[key]||(FSC[key]=mk(32,44,x=>{const c1=v?'#a9743e':'#b07a46',c2=v?'#8a5a2c':'#7a4a26',E=m&2,W=m&8,Nn=m&1,Sn=m&4,iso=!(m&15),j=v?1:0;sh(x,[16,12],31);
 const hz=(a,w,y)=>{rc(x,c1,a,y,w,3);rc(x,'rgba(255,255,255,.22)',a,y,w,1);rc(x,'rgba(0,0,0,.25)',a,y+2,w,1)},vt=(y0,y1,c)=>{rc(x,c,14,y0,4,y1-y0);rc(x,'rgba(255,255,255,.2)',14,y0,1,y1-y0)};
 if(Nn){vt(9,27,c2);vt(3,20,c1)}
 [18,25].forEach(y=>{if(W||iso)hz(W?0:9,W?18:7,y);if(E||iso)hz(14,E?18:9,y)});
 rc(x,c2,14,12+j,4,20);rc(x,c1,14,12+j,1,20);rc(x,'#d9b27a',13,11+j,6,2);rc(x,'rgba(0,0,0,.3)',14,29,4,3);
 if(Sn){vt(25,41,c2);vt(19,35,c1)}}))}
function fmask(i){const x=i%N,y=(i/N)|0,c=q=>CN.has(o[q]);return(y>0&&c(i-N)?1:0)|(x<N-1&&c(i+1)?2:0)|(y<N-1&&c(i+N)?4:0)|(x>0&&c(i-1)?8:0)}
const dO0=drawObj;drawObj=function(i,k,sp,ox,oy,px){if(k==13){sp=fsp(fmask(i),hs(i%N,(i/N)|0)>.5?1:0);ox=px+(T-32)/2;oy=((i/N|0)+1)*T-44}dO0(i,k,sp,ox,oy,px);
 if(k==20){const f=Math.sin(t*14+i)*2,X=px+16,Y=oy+10;cx.fillStyle='#e8501c';cx.fillRect(X-3,Y-6-f,6,8+f);cx.fillStyle='#ffb020';cx.fillRect(X-2,Y-4-f,4,5);cx.fillStyle='#fff3a0';cx.fillRect(X-1,Y-2,2,2)}};
// ---------- bangunan pertahanan baru (dibuka bertahap lewat blueprint) ----------
SPR[18]=[mk(32,36,x=>{sh(x,[16,14],32);rc(x,'#5a3a1c',2,24,28,5);for(let a=0;a<5;a++){x.fillStyle=a%2?'#b07a46':'#a9743e';x.beginPath();x.moveTo(3+a*6,28);x.lineTo(6+a*6,6+(a%2)*4);x.lineTo(9+a*6,28);x.fill();rc(x,'#d9b27a',5+a*6,6+(a%2)*4,2,3)}})];
SPR[19]=[wall('#9fb0c4','#56667c','#3e4b5e')];
SPR[20]=[mk(16,40,x=>{sh(x,[8,6],37);rc(x,'#5a3a1c',6,14,4,24);rc(x,'#3a2a18',4,12,8,5)})];
SPR[21]=[mk(32,32,x=>{x.fillStyle='#6b6b74';x.beginPath();x.ellipse(16,18,13,8,0,0,7);x.fill();x.fillStyle='#a8a8b2';for(let a=0;a<7;a++){x.beginPath();x.moveTo(5+a*3.7,18);x.lineTo(7+a*3.7,10);x.lineTo(9+a*3.7,18);x.fill()}rc(x,'#3a3a40',14,16,4,4)})];
/* Sprite Menara Balista (digambar ulang) */
(function(){try{
const W=60,H=90;
const mkB=ar=>mk(W,H,x=>{
 const O='#141c28',poly=(pts,fill,stroke,lw)=>{x.beginPath();pts.forEach((p,i)=>i?x.lineTo(p[0],p[1]):x.moveTo(p[0],p[1]));x.closePath();if(fill){x.fillStyle=fill;x.fill()}if(stroke){x.lineWidth=lw||1;x.strokeStyle=stroke;x.lineJoin='round';x.stroke()}},
 ell=(cx_,cy,rx,ry,fill,stroke,lw)=>{x.beginPath();x.ellipse(cx_,cy,rx,ry,0,0,7);if(fill){x.fillStyle=fill;x.fill()}if(stroke){x.lineWidth=lw||1;x.strokeStyle=stroke;x.stroke()}},
 lg=(a,b,c0,c1)=>{const g=x.createLinearGradient(0,a,0,b);g.addColorStop(0,c0);g.addColorStop(1,c1);return g},
 steel=(bx,by,w,h)=>{ // blok baja biru gelap
  rc(x,O,bx-1,by-1,w+2,h+2);x.fillStyle=lg(by,by+h,'#4a6078','#1f2e40');x.fillRect(bx,by,w,h);rc(x,'#7b95ae',bx,by,w,2);rc(x,'#162233',bx,by+h-2,w,2);rc(x,'#9fb4c8',bx+1,by+2,1,h-4)};
 sh(x,[30,26],87);
 // --- alas kayu (papan) ---
 poly([[3,70],[30,56],[57,70],[30,85]],'#c99a5e',O,1.4);
 poly([[3,70],[30,85],[30,89],[3,74]],'#7a4a26',O,1.2);poly([[57,70],[30,85],[30,89],[57,74]],'#5a3418',O,1.2);
 x.strokeStyle='rgba(90,52,24,.55)';x.lineWidth=1;[[10,67,34,79],[17,64,41,77],[24,61,48,74],[7,73,26,64],[16,78,40,66],[26,83,50,71]].forEach(l=>{x.beginPath();x.moveTo(l[0],l[1]);x.lineTo(l[2],l[3]);x.stroke()});
 poly([[10,68],[30,59],[40,64],[18,74]],'rgba(255,225,170,.25)');
 // blok baja sudut alas
 steel(1,65,8,7);steel(51,65,8,7);steel(26,79,8,7);steel(26,56,8,5);
 // --- karung batu berduri ---
 const rock=(rx,ry,w,h)=>{poly([[rx,ry+4],[rx+3,ry],[rx+w-3,ry+1],[rx+w,ry+5],[rx+w-1,ry+h-3],[rx+w-5,ry+h],[rx+3,ry+h],[rx,ry+h-4]],lg(ry,ry+h,'#b9b6ac','#7c7a78'),O,1.2);
  x.strokeStyle='rgba(60,58,60,.55)';x.beginPath();x.moveTo(rx+4,ry+4);x.lineTo(rx+8,ry+h-5);x.moveTo(rx+w-6,ry+3);x.lineTo(rx+w-9,ry+h-6);x.stroke();
  [[rx,ry+7,-3,-2],[rx+w,ry+9,3,-2],[rx+w-2,ry+h-6,3,0]].forEach(s=>{poly([[s[0],s[1]-2],[s[0]+s[2],s[1]+s[3]],[s[0],s[1]+2]],'#cfccc2',O,.8)})};
 rock(7,70,16,15);rock(37,71,16,16);
 // --- turntable bundar ---
 ell(30,60,14,6.5,'#26425e',O,1.4);x.fillStyle='#26425e';x.fillRect(16,60,28,4);ell(30,64,14,6.5,'#2f5878',O,1.4);
 ell(30,60,14,6.5,lg(54,70,'#3c6a8c','#2a4c6a'),O,1.2);ell(30,60,11.5,5.3,lg(55,67,'#efe3c4','#cdb98a'),'#1f3a55',1.2);
 x.strokeStyle='rgba(120,90,50,.5)';x.lineWidth=1;x.beginPath();x.moveTo(20,62);x.lineTo(40,62);x.moveTo(24,58);x.lineTo(36,66);x.stroke();
 // lempeng baja tengah + ujung oranye
 poly([[30,54],[39,59],[30,64],[21,59]],lg(54,66,'#c9d6dc','#7f95a2'),O,1.2);poly([[30,56],[35,59],[30,62],[25,59]],'#5d7686');
 poly([[30,61],[33,60],[30,67]],'#f2a226',O,1);
 ell(22,62,2,1.3,'#c8a24a',O,.8);ell(38,62,2,1.3,'#c8a24a',O,.8);
 // --- tiang kayu + dudukan baja ---
 rc(x,O,26,40,8,17);rc(x,'#c89458',27,41,6,15);rc(x,'#e2b878',27,41,2,15);rc(x,'#8a5e2e',32,41,1,15);
 steel(21,34,18,10);ell(30,34,10,3.6,'#2c4560',O,1.1);ell(30,33.4,8,2.6,'#5b7a96');ell(24,39,1,1,'#9fb4c8');ell(36,39,1,1,'#c8a24a');
});
SPR[22]=[mkB(1)];
// ---- bagian atas (busur + panah) digambar terpisah & berputar mengikuti musuh ----
window.BA={}; // sudut bidik tiap balista
const BA0=.8;
window.balAim=dt=>{DEF.l.forEach(i=>{if(o[i]!=22)return;const x=(i%N)*T+16,y=Math.floor(i/N)*T+16,b=BA[i]||(BA[i]={a:BA0,ta:BA0,f:0});let n=null,bd=360;
 en.forEach(e=>{const d=Math.hypot(e.x-x,e.y-y);if(d<bd){bd=d;n=e}});
 if(n)b.ta=Math.atan2(n.y-14-(y-44),n.x-x);
 let d=b.ta-b.a;d=Math.atan2(Math.sin(d),Math.cos(d));const m=dt*5;b.a+=Math.abs(d)<m?d:Math.sign(d)*m})};
window.balTurret=(i,ox,oy)=>{const b=BA[i]||(BA[i]={a:BA0,ta:BA0,f:0}),a=b.a,c=Math.cos(a),sn=Math.sin(a),PX=ox+30,PY=oy+34,now=performance.now(),
 fk=Math.max(0,1-(now-(b.f||0))/320),loaded=(DEF.b[i]||0)<=1.2;
 const P=(f,r,z)=>[PX+f*c-r*sn,PY+(f*sn+r*c)*.55-z],O='#141c28';
 const path=(pts,fill,stroke,lw)=>{cx.beginPath();pts.forEach((p,n)=>n?cx.lineTo(p[0],p[1]):cx.moveTo(p[0],p[1]));cx.closePath();if(fill){cx.fillStyle=fill;cx.fill()}if(stroke){cx.strokeStyle=stroke;cx.lineWidth=lw||1;cx.lineJoin='round';cx.stroke()}};
 const line=(pts,col,w)=>{cx.beginPath();pts.forEach((p,n)=>n?cx.lineTo(p[0],p[1]):cx.moveTo(p[0],p[1]));cx.strokeStyle=col;cx.lineWidth=w;cx.lineCap='round';cx.lineJoin='round';cx.stroke()};
 const ring=(f,r,z,rf,rr,n=18)=>{const q=[];for(let k=0;k<n;k++){const t=k/n*6.2832;q.push(P(f+Math.cos(t)*rf,r+Math.sin(t)*rr,z))}return q};
 const tipOf=sd=>P(5+10+6*fk,sd*27,10);
 const limb=sd=>{const q=[];for(let k=0;k<=9;k++){const t=k/9;q.push(P(5+11*t*t+6*fk*t,sd*(3+24*t),6+7*t*t))}
  line(q,O,7.5);line(q,'#d98c2c',5);line(q.map(p=>[p[0],p[1]-1.3]),'#f6c070',1.6);
  const e=q[9],tp=P(17+6*fk,sd*28.5,13.5);cx.beginPath();cx.arc(tp[0],tp[1],3.6,0,7);cx.fillStyle='#2f4258';cx.fill();cx.strokeStyle=O;cx.lineWidth=1.1;cx.stroke();cx.fillStyle='#8aa4bc';cx.fillRect(tp[0]-1.8,tp[1]-2.4,2.4,1.4);
  const g=P(5,sd*3.5,6);cx.beginPath();cx.arc(g[0],g[1],3.4,0,7);cx.fillStyle='#2a3d52';cx.fill();cx.strokeStyle=O;cx.lineWidth=1;cx.stroke()};
 const string=()=>{const L=P(16+6*fk,-27.5,12.5),R=P(16+6*fk,27.5,12.5),N=loaded?P(-15,0,12):P(16+6*fk,0,12.5);line([L,N,R],'rgba(36,26,20,.9)',.9)};
 const hood=()=>{ // tong putih + tudung baja
  const dr=ring(0,0,0,9,9);cx.save();[0,2,4,6,8,10].forEach((z,n)=>path(ring(0,0,z,9,9),n<5?'#cfd4da':'#ffffff',n==0?O:null,1));cx.restore();
  path(ring(0,0,10,8,8,16),'#ffffff',O,1.1);
  [11,13,15,17,19].forEach((z,n)=>path(ring(1,0,z,13-n*.6,8.5-n*.35),n<4?'#2a3f56':'#4e6680',n==0?O:null,1));
  path(ring(1,0,19,10.4,7.1),lg_(),O,1.2);
  const hl=P(6,-1,19.4);cx.beginPath();cx.ellipse(hl[0],hl[1],4.2,1.5,0,0,7);cx.fillStyle='rgba(180,205,225,.5)';cx.fill();
  const fn=[P(-12,0,19),P(-14,0,26),P(-6,0,19)];path(fn,'#2a3d52',O,1);
  const pl=P(11,0,16);cx.beginPath();cx.arc(pl[0],pl[1],2.3,0,7);cx.fillStyle='#e29a22';cx.fill();cx.strokeStyle=O;cx.lineWidth=.9;cx.stroke()};
 const lg_=()=>{const g=cx.createLinearGradient(0,PY-26,0,PY-12);g.addColorStop(0,'#6c88a2');g.addColorStop(1,'#3a526a');return g};
 const rail=()=>{const A=P(-20,0,13),B=P(24,0,13);line([A,B],O,7.5);line([A,B],'#b07a3c',5.2);line([[A[0],A[1]-1.4],[B[0],B[1]-1.4]],'#dba868',1.5);
  const cp=P(24,0,13);cx.beginPath();cx.arc(cp[0],cp[1],3.2,0,7);cx.fillStyle='#2f4258';cx.fill();cx.strokeStyle=O;cx.lineWidth=1;cx.stroke();
  const cl=P(1,0,13);cx.beginPath();cx.arc(cl[0],cl[1],4.4,0,7);cx.fillStyle='#3c566f';cx.fill();cx.strokeStyle=O;cx.lineWidth=1;cx.stroke();
  if(loaded){const t0=P(-15,0,16),t1=P(21,0,16);line([t0,t1],O,4);line([t0,t1],'#efe9dc',2.4);
   [-1,1].forEach(sd=>path([P(-17,0,16),P(-9,sd*6,16),P(-5,sd*5,16),P(-10,0,16)],'#f4f4f6',O,.9));
   path([P(19,0,16),P(25,-6,16),P(41,0,16),P(25,6,16)],'#e9eef4',O,1.1);
   const m1=P(24,0,16),m2=P(40,0,16);line([m1,m2],'rgba(110,125,145,.8)',.9);
   path([P(19,0,16),P(25,-6,16),P(25,0,16)],'rgba(255,255,255,.7)')}};
 const items=[{d:-13*c+4*sn,f:()=>limb(-1)},{d:13*c+4*sn,f:()=>limb(1)},{d:0,f:()=>hood()},{d:sn*10-.5,f:()=>{rail()}}];
 // tali busur digambar bersama sayap terdepan
 items.sort((p,q)=>p.d-q.d);
 items.forEach(it=>it.f());string()};
// proyeksi bolt: dipakai saat menembak
window.balMuzzle=(i,x,y)=>{const b=BA[i]||(BA[i]={a:BA0,ta:BA0,f:0}),c=Math.cos(b.a),sn=Math.sin(b.a);return[x+c*30,y-40-12+sn*30*.55]};
// panah besar yang melesat saat balista menyerang
window.BOLTS=[];
window.boltDraw=()=>{const now=performance.now();for(let n=BOLTS.length-1;n>=0;n--){const b=BOLTS[n],u=Math.min(1,(now-b.t0)/b.dur),e=u*u*(3-2*u)*.35+u*.65,x=b.x0+(b.x1-b.x0)*e,y=b.y0+(b.y1-b.y0)*e-Math.sin(u*Math.PI)*10,a=Math.atan2(b.y1-b.y0,b.x1-b.x0);
 cx.save();cx.translate(x,y);cx.rotate(a);
 const tr=cx.createLinearGradient(-70,0,-24,0);tr.addColorStop(0,'rgba(255,255,255,0)');tr.addColorStop(1,'rgba(255,255,255,.55)');cx.fillStyle=tr;cx.fillRect(-70,-1.5,46,3);
 cx.lineCap='round';cx.strokeStyle='#141c28';cx.lineWidth=4.6;cx.beginPath();cx.moveTo(-28,0);cx.lineTo(8,0);cx.stroke();cx.strokeStyle='#efe9dc';cx.lineWidth=2.6;cx.beginPath();cx.moveTo(-28,0);cx.lineTo(8,0);cx.stroke();
 cx.fillStyle='#f4f4f6';cx.strokeStyle='#141c28';cx.lineWidth=1;[[-1],[1]].forEach(([sg])=>{cx.beginPath();cx.moveTo(-30,0);cx.lineTo(-22,sg*6);cx.lineTo(-16,sg*5);cx.lineTo(-20,0);cx.closePath();cx.fill();cx.stroke()});
 cx.beginPath();cx.moveTo(4,-6);cx.lineTo(26,0);cx.lineTo(4,6);cx.lineTo(8,0);cx.closePath();const hg=cx.createLinearGradient(4,-6,4,6);hg.addColorStop(0,'#ffffff');hg.addColorStop(1,'#b7c2d0');cx.fillStyle=hg;cx.fill();cx.strokeStyle='#6b7686';cx.stroke();
 cx.restore();
 if(u>=1){burst(b.x1,b.y1,['#ffffff','#cfd6e0','#ffd24a'],12,120);BOLTS.splice(n,1)}}};
}catch(e){console.warn('ballista.js gagal dimuat, sprite lama dipakai',e)}})();

Object.assign(HP,{18:22,19:130,20:1,21:1,22:90});[18,19,22].forEach(k=>{SOL.add(k);BLD.add(k)});
Object.assign(BP,{obor:{n:'Obor',t:'Bangun',d:'Cahaya di sekitar markas malam hari.',req:'Lewati 1 malam',ok:()=>ss.nights>=1,pg:()=>[ss.nights,1]},runcing:{n:'Pagar Runcing',t:'Bangun',d:'Melukai zombie yang menempel.',req:'Kalahkan 10 zombie',ok:()=>st.kill>=10,pg:()=>[st.kill,10]},beruang:{n:'Jebakan Beruang',t:'Bangun',d:'Menjepit dan melumpuhkan zombie.',req:'Lewati 3 malam',ok:()=>ss.nights>=3,pg:()=>[ss.nights,3]},besi:{n:'Dinding Besi',t:'Bangun',d:'Dinding sangat kuat (HP 130).',req:'Capai level pemain 6',ok:()=>plv>=6,pg:()=>[plv,6]},balista:{n:'Menara Balista',t:'Bangun',d:'Menara penembak jarak jauh, damage besar.',req:'Selesaikan 3 misi cerita',ok:()=>storyI>=3,pg:()=>[storyI,3]}});
[['batu',()=>[ss.rocks,12]],['jebakan',()=>[rep[2],15]],['kapak',()=>[storyI,2]],['baja',()=>[rep[0],40]],['perban',()=>[plv,2]]].forEach(([k,f])=>BP[k].pg=f);
BL.push({n:'Pagar Runcing',k:18,c:{wood:5,stone:2},bp:'runcing'},{n:'Obor',k:20,c:{wood:2,fiber:2},bp:'obor'},{n:'Jebakan Beruang',k:21,c:{wood:4,iron:6},bp:'beruang'},{n:'Dinding Besi',k:19,c:{iron:8,wood:2},bp:'besi'},{n:'Menara Balista',k:22,c:{wood:20,stone:25,iron:15},bp:'balista'});
const DS={fl:'Lantai rumah',7:'Dinding dasar',8:'Buka/tutup dengan [E]',9:'Simpan bahan',10:'Masak & penerangan',11:'Tidur dengan [E]',12:'Syarat craft pedang',15:'Menembak zombie otomatis',13:'Menyambung & belok otomatis',14:'Dinding batu kuat',17:'Melukai zombie yang menginjak',18:'Melukai zombie yang menempel',20:'Cahaya di malam hari',21:'Menjepit & melumpuhkan zombie',19:'Sangat kuat (HP 130)',22:'Tembakan jauh, damage besar'};
BL.forEach(r=>r.ds=DS[r.k]||'');
const BCAT=k=>({46:1,fl:0,7:0,8:0,14:0,19:1,13:1,18:1,17:1,21:1,20:1,15:1,22:1,9:2,10:2,11:2,12:2,24:2,23:3,25:3,26:3,29:3})[k]??0,BTN=['Dasar','Pertahanan','Perabot','Kebun','Rumah'];
const DEF={t:0,l:[],b:{}};
function defUpd(dt){DEF.t-=dt;if(DEF.t<=0){DEF.t=1;DEF.l=[];for(let i=0;i<N*N;i++){const k=o[i];if(k==18||k==21||k==22)DEF.l.push(i)}}
 en.forEach(e=>{if(e.stun>0){e.sp0=e.sp0||e.sp;e.sp=0;e.stun-=dt;if(e.stun<=0){e.sp=e.sp0;e.sp0=0}}});
 DEF.l.forEach(i=>{const k=o[i];if(k!=18&&k!=21&&k!=22)return;const x=(i%N)*T+16,y=Math.floor(i/N)*T+16;
  if(k==22&&window.balFire){balFire(i,x,y,dt);return}if(k==22){DEF.b[i]=(DEF.b[i]||0)-dt;if(DEF.b[i]>0)return;let b=null,bd=340;en.forEach(e=>{const d=Math.hypot(e.x-x,e.y-y);if(d<bd){bd=d;b=e}});if(b){DEF.b[i]=2.2;{const ba=BA[i]||(BA[i]={a:BA0,ta:BA0,f:0});ba.ta=Math.atan2(b.y-14-(y-44),b.x-x);let dd=Math.atan2(Math.sin(ba.ta-ba.a),Math.cos(ba.ta-ba.a));ba.a+=dd;ba.f=performance.now()}const mz=balMuzzle(i,x,y);BOLTS.push({x0:mz[0],y0:mz[1],x1:b.x,y1:b.y-14,t0:performance.now(),dur:150+Math.hypot(b.x-x,b.y-y)*.6});b.hp-=48;b.fl=.15;pa.push({x,y:y-50,vx:(b.x-x)*5,vy:(b.y-y+50)*5,l:.2,c:'#fff'});tx_(b.x,b.y-36,'🎯 48','#ffd24a');SF.balista(x,y)}return}
  en.forEach(e=>{const d=Math.hypot(e.x-x,e.y-y);
   if(k==18&&d<30){e.hp-=7*dt;e.fl=Math.max(e.fl,.05);if(rnd()<dt*4){fx(e.x,e.y-8,'#c8ced6',2);SF.spike(x,y)}}
   if(k==21&&d<17&&o[i]==21){e.hp-=30;e.stun=2.5;o[i]=0;pm(i%N,Math.floor(i/N));fx(x,y,'#c8ced6',10);tx_(e.x,e.y-36,'🪤 SNAP!','#ffb060');SF.snap(x,y)}})})}
const pm0=pm;pm=function(x,y){pm0(x,y);const i=y*N+x,cl={18:'#6b4a2a',19:'#8a9ab0',20:'#ffb040',22:'#8a8a96'}[o[i]];if(ex[i]&&cl){mx.fillStyle=cl;mx.fillRect(x,y,1,1)}};
// ---------- penempatan: mouse atau hadap karakter ----------
cv.addEventListener('mousemove',e=>{const cxm=Math.round(camx*Z)/Z,cym=Math.round(camy*Z)/Z;MS.wx=cxm+e.clientX/Z;MS.wy=cym+e.clientY/Z;MS.tx=Math.floor(MS.wx/T);MS.ty=Math.floor(MS.wy/T);MS.on=1});
const mrk=()=>MS.on&&Math.hypot((MS.tx+.5)*T-p.x,(MS.ty+.5)*T-p.y)<=170;
front=function(){if((build||DEMO)&&mrk())return[(MS.tx+.5)*T,(MS.ty+.5)*T];return[p.x+DX[p.d]*22,p.y-6+DY[p.d]*22]};
const pl0=place;place=function(){if(plT>0)return;plT=.16;const b=ss.built;pl0();if(ss.built>b)SF.build(build&&build.k)};
// ---------- mode bongkar: baru aktif setelah tombol X ditekan ----------
const DROPK=new Set([...BLD,17,20,21]),okD=i=>i>=0&&!isNpcHouse(i)&&(DROPK.has(o[i])||(!o[i]&&fl[i]==2));
dropTarget=function(){if(!DEMO||!started||p.dead)return null;if(mrk()){const j=MS.ty*N+MS.tx;return okD(j)?{i:j,k:o[j]||'fl'}:null}let i=-1;const[a,b]=front(),j=Math.floor(b/T)*N+Math.floor(a/T);if(okD(j))i=j;else{const s=scan(k=>DROPK.has(k));if(okD(s))i=s;else{const q=Math.floor((p.y-4)/T)*N+Math.floor(p.x/T);if(okD(q))i=q}}return i>=0?{i,k:o[i]||'fl'}:null};
function setDemo(v){if(v&&(p.dead||DLG))return;DEMO=v?Date.now():0;if(v){build=null;panel(null);SF.open();msg('Mode Bongkar aktif. Pilih bangunan bertanda putus-putus.')}else SF.close()}
const dropBuild0=dropBuild;dropBuild=function(){setDemo(DEMO?0:1)};
function demoGo(){if(Date.now()-DEMO<300)return;if(!dropTarget()){msg('Arahkan ke bangunan bertanda putus-putus');SF.err();return}dropBuild0();setDemo(0);SF.demo()}
const atk0=attack;attack=function(){if(DEMO){if(p.cd<=0){p.cd=.4;demoGo()}return}atk0()};
// ---------- NPC hidup ----------
NPCS.forEach((n,k)=>Object.assign(n,{k,bub:'',bt:0,gc:R(2,8),hide:0,ac:'',at:0,wv:0,lk:0,cs:0}));
const NPAL=new Map(NPCS.map(n=>[n.pal,n])),GRT=[['Halo, Nak! Sehat?','Pagi yang tenang, ya.','Ah, kamu! Syukurlah masih utuh.'],['Hai! Buah beri segar, segar!','Mampir dong, tukar kayu di sini!','Wah, ketemu lagi!'],['Yo! Sudah berburu zombie?','Hei, kawan!','Pisauku sudah tajam, kamu?']],IDL=[['Hm... anginnya beda hari ini.','Kayu bakar masih cukup.','Dulu pulau ini ramai sekali.'],['Lantainya harus disapu...','Hmm hmm hmm~ ♪','Semoga malam ini aman.'],['Jejak rusa menuju utara.','Pisau harus selalu tajam.','Sunyi... terlalu sunyi.']];
function sayB(n,s,sec=3.2){n.bub=s;n.bt=sec;if(Math.hypot(n.x-p.x,n.y-p.y)<300)SF.voice(n.k,n.x,n.y)}
const fc=(n,q)=>{const dx=q.x-n.x,dy=q.y-n.y;return Math.abs(dx)>Math.abs(dy)?(dx<0?2:3):(dy<0?1:0)};
function ctxL_old(n){const h=hr();if(p.hp<MH()*.4)return'Lukamu parah! Makan dan istirahatlah.';if(p.hu<25)return'Perutmu bunyi, ya? Makan dulu.';if(rain)return'Hujannya deras... jangan kehujanan lama.';if(h>=17&&h<19.5)return'Hari mulai gelap. Siapkan dinding!';if(h>=6&&h<9&&ss.nights>0)return'Selamat pagi! Kamu selamat semalam.';return GRT[n.k][RI(0,2)]}
npcUpd=function(n,dt){const s=n.hs,h=hr(),dp=Math.hypot(p.x-n.x,p.y-n.y),i=n.k;n.bt-=dt;n.gc-=dt;n.hide-=dt;n.wv-=dt;n.at-=dt;
 if(n.st!='in'&&en.some(e=>Math.hypot(e.x-n.x,e.y-n.y)<190)){if(n.hide<=0&&n.bt<=0)sayB(n,['Zombie! Masuk, masuk!','Awas, mereka datang!','Tolong! Ada zombie!'][RI(0,2)],2.6);n.hide=12;n.ac=''}
 const nt=h>=19||h<6.5||n.hide>0;
 if(nt&&n.st!='in'&&n.st!='goin'){n.st='goin';n.wp=rt(n,[s.front,s.door,s.in])}
 if(!nt&&(n.st=='in'||n.st=='goin')){n.st='goout';n.wp=rt(n,[s.door,s.front])}
 n.mv=0;{const di=Math.floor(s.door.y/T)*N+Math.floor(s.door.x/T);if(n.wp.length&&Math.hypot(n.x-s.door.x,n.y-s.door.y)<46)openDoor(di,2.5)}
 if(n.wp.length){const q=n.wp[0],dx=q.x-n.x,dy=q.y-n.y,l=Math.hypot(dx,dy);if(l<4){n.wp.shift();if(!n.wp.length){n.st=n.st=='goin'?'in':'out';n.run=0}}else{const sp=(n.st=='out'?(n.run?58:32):n.hide>0?64:44)*dt,m=mv(n,dx/l*sp,dy/l*sp,5);n.mv=1;n.ph+=sp*.2;n.d=Math.abs(dx)>Math.abs(dy)?(dx<0?2:3):(dy<0?1:0);if(!m){n.sk=(n.sk||0)+dt;if(n.sk>.7)stuck(n,q)}else n.sk=0}return}
 if(n.st!='out'){n.d=n.st=='in'&&dp<80?fc(n,p):0;return}
 if(dp<130&&!n.ac)n.d=fc(n,p);
 if(dp<100&&n.gc<=0&&!DLG){n.gc=40;n.ac='';n.wv=1.8;sayB(n,ctxL(n),3.6);n.d=fc(n,p);return}
 if(n.ac){if(n.at<=0){n.ac='';return}const sx=(t*3.2)|0;if(sx!=n.cs){n.cs=sx;if(n.ac=='chop'){SF.chop(n.x+12,n.y);fx(n.x+16,n.y-4,'#c89458',3)}else if(n.ac=='sharp'){SF.shing(n.x+10,n.y);fx(n.x+10,n.y-14,'#ffd24a',2)}else if(n.ac=='sweep')SF.sweep(n.x,n.y)}if(n.ac=='look'&&((t*.9)|0)!=n.lk){n.lk=(t*.9)|0;n.d=[2,0,3,1][RI(0,3)]}return}
 n.w-=dt;if(n.w>0)return;n.w=R(2,5);
 if((storyReady(i)||(i==0&&QS[qi]&&st[QS[qi].k]-qb>=QS[qi].n))&&dp>60&&dp<360){n.wp=rt(n,[{x:p.x+(n.x<p.x?-1:1)*34,y:p.y+4}]);n.run=1;sayB(n,i==0?'Hei, Nak! Aku perlu bicara!':'Sini sebentar, ada kabar!',3);return}
 const r=rnd();if(r<.45)n.wp=rt(n,[{x:R(s.yx0,s.yx1),y:R(s.yy0,s.yy1)}]);else if(r<.8){n.ac=['chop','sweep','sharp'][i];n.at=R(3,6);n.d=n.ac=='sweep'?0:3}else if(r<.9){n.ac='look';n.at=R(3,5)}else{n.ac='stretch';n.at=2.2}
 if(dp<260&&rnd()<.35&&n.bt<=0)sayB(n,idleL(n),3.2)};
const talk3=talk;talk=function(n){n.wp=[];n.ac='';n.bt=0;n.d=fc(n,p);n.mv=0;talk3(n)};
const rep0=addRep;addRep=function(i,v){rep0(i,v);sayB(NPCS[i],'❤',1.8)};
const ch3=ch;ch=function(x,y,d,ph,m,pal,sc,atk,wp,zb,fl_){const n=NPAL.get(pal);if(!n)return ch3(...arguments);const a=n.wv>0&&!n.ac?'wave':n.ac,OV=a=='sweep'||a=='sharp'||a=='stretch'||a=='wave';cx.save();cx.translate(0,n.mv?0:-Math.abs(Math.sin(t*2.1+n.k*2))*.9);
 if(a=='chop')ch3(x,y,3,ph,0,pal,sc,(t*3.2%1)*.28+.001,{a:1,c:'#8a8a94'},0,fl_);else if(OV){NOARM=a=='stretch'?3:2;try{ch3(x,y,0,ph,0,pal,sc,0,null,0,fl_)}finally{NOARM=0}}else ch3(x,y,d,ph,m,pal,sc,atk,wp,zb,fl_);cx.restore();
 cx.save();cx.translate(Math.round(x),Math.round(y));const AR=(px,py,th,len)=>hbArm(pal,px,py,th,len);
 if(a=='sweep'){AR(8,-20,-.25,10);cx.save();cx.translate(10,-12);cx.rotate(Math.sin(t*6.4)*.45);rc(cx,'#8a5a2c',-1,-26,2,28);rc(cx,'#d8c070',-4,0,8,5);cx.restore()}
 else if(a=='sharp'){AR(8,-20,-.2,10);rc(cx,'#7d7d86',9,-12,7,4);rc(cx,'#c8ced6',8+Math.sin(t*20)*3,-17,8,2)}
 else if(a=='stretch'){const u=Math.sin(Math.min(1,n.at/2.2)*3.14);AR(-8,-20,2.6*u+.1,11);AR(8,-20,-2.6*u-.1,11)}
 else if(a=='wave')AR(8,-20,-2.5+Math.sin(t*16)*.35,11);
 cx.restore()};
const dov=drawOverlay;drawOverlay=function(){dov();
 NPCS.forEach(n=>{if(n.bt<=0)return;const s=n.bub,q=s.length>26?s.lastIndexOf(' ',26):-1,ls=q>0?[s.slice(0,q),s.slice(q+1)]:[s];cx.font='bold 10px sans-serif';const w=Math.max(...ls.map(l=>cx.measureText(l).width))+14,hh=ls.length*12+8,x=n.x-w/2,y=n.y-74-hh+Math.sin(t*3)*1.2;cx.globalAlpha=Math.min(1,n.bt*2);cx.fillStyle='rgba(255,250,235,.95)';cx.fillRect(x,y,w,hh);cx.fillRect(n.x-4,y+hh,8,4);cx.fillStyle='#2a1608';cx.textAlign='center';ls.forEach((l,j)=>cx.fillText(l,n.x,y+13+j*12));cx.globalAlpha=1});
 if(DEMO){const a=Math.floor(p.x/T),b=Math.floor(p.y/T);cx.strokeStyle='rgba(255,210,122,.7)';cx.lineWidth=1.5;cx.setLineDash([4,4]);cx.lineDashOffset=-t*15;for(let y=b-5;y<=b+5;y++)for(let x=a-5;x<=a+5;x++)if(x>=0&&y>=0&&x<N&&y<N&&okD(y*N+x))cx.strokeRect(x*T+3,y*T+3,T-6,T-6);cx.setLineDash([]);cx.lineWidth=1}};
// ---------- efek layar: getar, vignette HP rendah, petir ----------
const rd3=render;render=function(){const sx=SHK>0?(rnd()-.5)*10*SHK:0,sy=SHK>0?(rnd()-.5)*10*SHK:0;camx+=sx;camy+=sy;rd3();camx-=sx;camy-=sy;cx.setTransform(1,0,0,1,0,0);
 if(started&&!p.dead&&p.hp<MH()*.3){const g_=cx.createRadialGradient(W/2,H/2,H*.35,W/2,H/2,Math.max(W,H)*.75);g_.addColorStop(0,'rgba(120,0,0,0)');g_.addColorStop(1,'rgba(150,0,0,'+(.35+.15*Math.sin(t*6))+')');cx.fillStyle=g_;cx.fillRect(0,0,W,H)}
 if(LTN>0){cx.fillStyle='rgba(235,240,255,'+LTN*.5+')';cx.fillRect(0,0,W,H)}};
// ---------- panel bangun (tab + shortcut) & craft ----------
function lockC(r,n){const b=BP[r.bp],pg=b.pg?b.pg():null;return`<button disabled><kbd class="hk">${n}</kbd><div class="pv">🔒</div><strong>${r.n}</strong><small>${b.req}</small>${pg?`<div class="lk"><i style="width:${Math.min(100,pg[0]/pg[1]*100)}%"></i></div><small>${Math.min(pg[0],pg[1])}/${pg[1]}</small>`:''}</button>`}
function pBuild(){const P=$('pan'),sc=P.dataset.m=='b'?P.scrollTop:0;P.dataset.m='b';P.className='pn xb';P.style.display='block';let h=head('Bangun')+'<div class="tabs2">'+BTN.map((x,i)=>`<button class="${i==bTab?'on':''}" onclick="bTab=${i};panel('b')">${x}</button>`).join('')+'</div><div class="cards">';
 if(bTab<4){let n=0;BL.forEach((r,i)=>{if(BCAT(r.k)!=bTab)return;n++;h+=r.bp&&!bpU[r.bp]?lockC(r,n):`<button class="${can(r.c)?'':'no'}" onclick="bd(${i})"><kbd class="hk">${n}</kbd><div class="pv">${r.k==10?'🔥':`<img src="${img(r.k)}">`}</div><strong>${r.n}</strong><small>${r.ds}</small>${costH(r.c)}</button>`})}
 else{const uc=lv==1?{stone:70}:lv==2?{stone:110,iron:60}:null;h+=card('up()','🏰',uc?'Upgrade: '+(lv==1?'Rumah Batu':'Benteng'):'Rumah level maksimal',uc,'',uc&&can(uc),'Dinding kayu jadi batu, HP naik')}
 P.innerHTML=h+'</div><small class="foot">'+KB('1-9')+' pilih · '+KB('←')+KB('→')+' ganti tab · '+KB('B')+' / '+KB('Esc')+' tutup</small>';P.scrollTop=sc}
const pn3=panel;panel=function(m){const was=$('pan').dataset.m||'';if(m=='b')pBuild();else{pn3(m);if(m=='c'){const P=$('pan');P.querySelectorAll('.cards button').forEach((b,i)=>{if(i<9)b.insertAdjacentHTML('afterbegin',`<kbd class="hk">${i+1}</kbd>`)});P.insertAdjacentHTML('beforeend','<small class="foot">'+KB('1-9')+' buat · '+KB('C')+' / '+KB('Esc')+' tutup</small>')}}
 const now=$('pan').dataset.m||'';if(was!=now)(!was?SF.open:!now?SF.close:SF.click)()};
NP.ps=()=>`<h3>⏸ Jeda</h3><small>Game berhenti selama menu ini terbuka.</small><button onclick="panel(null)">▶ Lanjutkan ${KB('Esc')}</button><button onclick="panel('so')">🔊 Suara &amp; Musik ${KB('O')}</button><button onclick="panel('h')">❓ Panduan ${KB('H')}</button><button onclick="panel('sv')">💾 Simpan &amp; Muat ${KB('F')}</button><button onclick="panel('sk')">🌳 Skill ${KB('K')}</button>`;
NP.so=()=>{const v=AU.v,sl=(k,l)=>`<div class="row">${l} <b>${Math.round(v[k]*100)}%</b><input type="range" min="0" max="100" value="${Math.round(v[k]*100)}" style="width:100%" oninput="AU.v.${k}=this.value/100;auVol(1);this.previousElementSibling.textContent=this.value+'%'" onchange="SF.click()"></div>`;return'<h3>🔊 Suara &amp; Musik (O)</h3>'+sl('mu','Musik')+sl('sf','Efek suara')+sl('am','Suasana (hujan, angin, hewan)')+`<button onclick="AU.mute^=1;auVol(1);panel('so')">${AU.mute?'🔇 Suara mati — nyalakan':'🔊 Suara menyala — matikan'} ${KB('V')}</button><button onclick="TKH^=1;panel('so')">📜 ${TKH?'Tampilkan':'Sembunyikan'} pelacak misi ${KB('J')}</button><button onclick="panel(null)">Tutup</button>`};
const PZ=new Set(['ps','so','h','sv','sk','ac','bp','rp','m']);
const cr0=window.cr;window.cr=i=>{const c=ss.craft;cr0(i);if(ss.craft>c)SF.craft()};const up0=window.up;window.up=()=>{const l=lv;up0();if(lv>l)SF.up()};
const ht0=hitTile;hitTile=function(i,pw){const k=o[i],b=oh[i],x=(i%N)*T+16,y=Math.floor(i/N)*T+16;ht0(i,pw);if(!k||(k>5&&k!=16)||(oh[i]==b&&o[i]==k))return;const br=o[i]!=k;if(k==1)br?SF.fall(x,y):SF.chop(x,y);else if(k==2)SF.rock(x,y,br);else if(k==3)SF.ore(x,y);else if(k==16)SF.chest();else SF.leaf(x,y)};
const od0=openDoor;openDoor=function(i,c){const d=DR.get(i);if(!d||(!d.t&&d.v<.2))SF.door(1,(i%N)*T+16,Math.floor(i/N)*T+16);od0(i,c)};
const rs0=raidStart;raidStart=function(){rs0();SF.horn();AU.cbT=Date.now()+12000};
const die3=die;die=function(){const w=p.dead;die3();if(!w&&p.dead)SF.die()};
const upd3=update;update=function(dt){if(started&&!p.dead&&PZ.has($('pan').dataset.m)){audioTick(dt,1);return}plT-=dt;upd3(dt);if(started&&!p.dead&&!DLG)defUpd(dt);audioTick(dt)};
// ---------- HUD: banner mode, tombol aktif, peringatan ----------
const hud3=hud;hud=function(){hud3();const dm=$('pan').dataset.m,B=$('bar');
 document.querySelectorAll('#dock button[data-m]').forEach(b=>b.classList.toggle('on',b.dataset.m==dm));$('dbo').classList.toggle('on',!!DEMO);
 if(dm=='b'||dm=='c'){const sg=JSON.stringify([inv,bTab,lv]);if(hud.sb!=sg){hud.sb=sg;panel(dm)}}
 let h='';if(DEMO){const d=dropTarget();h='<b>MODE BONGKAR</b> — '+(d?'bidik: <b>'+bName(d.k)+'</b> · '+KB('Spasi')+KB('Klik')+KB('Enter')+' bongkar':'arahkan mouse / hadap bangunan')+' · '+KB('X')+KB('Esc')+' batal'}
 else if(build)h='<b>'+build.n+'</b>'+costH(build.c)+KB('Spasi')+KB('Klik')+' taruh · '+KB('Esc')+' batal';
 B.className='f pn'+(DEMO?' dm':'');B.innerHTML=h;B.style.display=h?'block':'none';if(h)$('act').style.display='none';
 $('qd').style.display=TKH?'none':'';$('keys').classList.toggle('dim',t>120);
 const lo=[p.hp<MH()*.3,p.en<15,p.hu<20,p.th<20];document.querySelectorAll('#bars .b').forEach((b,i)=>{if(i<4)b.classList.toggle('lo',lo[i])})};
// ---------- tombol keyboard tambahan ----------
addEventListener('keydown',e=>{const k=e.key.toLowerCase();if(!started)return;if(['w','a','s','d','arrowup','arrowdown'].includes(k))MS.on=0;
 if(k=='escape'){e.stopImmediatePropagation();e.preventDefault();if(DEMO)setDemo(0);else if(build){build=null;SF.close()}else if($('pan').dataset.m)panel(null);else panel('ps');return}
 const pm_=$('pan').dataset.m;if(pm_=='b'||pm_=='c'){if(/^[1-9]$/.test(k)){e.stopImmediatePropagation();e.preventDefault();const b=$('pan').querySelectorAll('.cards button')[k-1];if(b&&!b.disabled)b.click();return}
  if(pm_=='b'&&(k=='arrowleft'||k=='arrowright')){e.stopImmediatePropagation();e.preventDefault();bTab=(bTab+(k=='arrowleft'?4:1))%5;SF.click();panel('b');return}}
 if(k=='enter'&&DEMO){e.preventDefault();demoGo()}},true);
addEventListener('keydown',e=>{if(!started||e.repeat)return;const k=e.key.toLowerCase();if(k=='o')tg('so');else if(k=='v'){AU.mute^=1;auVol(1);msg(AU.mute?'🔇 Suara dimatikan':'🔊 Suara menyala')}else if(k=='j')TKH^=1});

// ================= V4: BIOME, PULAU LUAS, TUTORIAL, PENUNJUK ARAH, NPC PINTAR, KERUSAKAN BANGUNAN =================
const pick=a=>a[RI(0,a.length-1)];
const bmAt=(x,y)=>{const tx=Math.floor(x/T),ty=Math.floor(y/T);return tx<0||ty<0||tx>=N||ty>=N?0:bm[ty*N+tx]};
const BMN=['Hutan','Hutan Salju','Gurun Pasir','Rawa Beracun','Hutan Gelap'],BMI=['🌲','❄️','🏜️','🐊','🌑'],BMC=['#3f8f2c','#dfe9f0','#e0b868','#4a6a38','#1f3a26'];
// ---- material & item eksklusif biome ----
Object.assign(EM,{frost:'🧊',cact:'🌵',venom:'🧪',moss:'🍃',dwood:'🪵',shard:'🔮',cure:'💊'});
Object.assign(NM,{frost:'Kristal Es',cact:'Getah Kaktus',venom:'Lendir Racun',moss:'Lumut Rawa',dwood:'Kayu Gelap',shard:'Inti Bayangan',cure:'Penawar Racun'});
['frost','cact','venom','moss','dwood','shard','cure'].forEach(k=>{IK.push(k);inv[k]=0;chestInv[k]=0;prevC[k]=0});inv.coat=0;inv.isw4=0;
CR.push({n:'Jaket Bulu (anti dingin)',c:{fiber:6,frost:3},f:()=>inv.coat=1,h:()=>inv.coat},{n:'Penawar Racun',c:{moss:2,fiber:2},f:()=>{inv.cure=(inv.cure||0)+1},h:()=>0},{n:'Pedang Bayangan (upgrade)',c:{dwood:6,shard:3,iron:10},b:1,r:()=>inv.isword&&!inv.isw4,f:()=>inv.isw4=1,h:()=>inv.isw4});CIC.push('🧥','🧪','🗡️');
// ---- sprite biome ----
const gbx=(b,s,n)=>b.map((c,j)=>v9Ground(c,j+3+Math.round(hs(n,j)*50),'x'));
const GB={1:gbx(['#e8f2f8','#e1eef6','#ebf5fa','#dde9f2'],'#c0d6e6',7),2:gbx(['#dca85a','#d8a252','#e0ae62','#d49c4c'],'#b8843c',9),3:gbx(['#44602f','#3f5b2c','#486633','#3b5629'],'#2c4421',10),4:gbx(['#26402a','#223b26','#2a452e','#1f3623'],'#142616',9)};
const treeX=(cs,tr,o={})=>v9Tree(cs,tr,o);
const palm=mk(40,58,x=>{sh(x,[20,10],54);for(let i=0;i<9;i++)rc(x,i%2?'#8a6a3a':'#a07c46',18+i*.4,16+i*4.6,4,5);[[-13,0],[11,0],[-9,9],[8,8],[-2,-6],[3,-7]].forEach(([a,b])=>{x.fillStyle='#5a9a34';x.beginPath();x.ellipse(21+a,14+b,9,3,a/16,0,7);x.fill();x.fillStyle='#78b844';x.beginPath();x.ellipse(21+a,13+b,6,2,a/16,0,7);x.fill()});rc(x,'#6a4a22',19,15,4,4)});
const rockX=(c1,c2,o,fe)=>v9Rock(c1,c2,o,fe);
const cactus=mk(28,38,x=>{sh(x,[14,9],34);rc(x,'#2f7a3a',10,6,8,28);rc(x,'#3f9a4a',10,6,3,28);rc(x,'#2f7a3a',3,14,8,5);rc(x,'#2f7a3a',3,8,5,10);rc(x,'#2f7a3a',17,18,8,5);rc(x,'#2f7a3a',21,12,5,10);rc(x,'#3f9a4a',3,8,2,10);rc(x,'#f2e8c9',12,10,1,2);rc(x,'#f2e8c9',15,18,1,2);rc(x,'#f2e8c9',11,26,1,2);rc(x,'#e8508a',12,3,5,4)});
const shroom=mk(32,26,x=>{sh(x,[16,13],22);[[10,16,7],[21,13,6],[15,19,5]].forEach(([a,b,r])=>{rc(x,'#d9d2b8',a-1,b,3,8);x.fillStyle='#7a3aa8';x.beginPath();x.ellipse(a,b,r,r*.6,0,Math.PI,0);x.fill();rc(x,'#b8ff6a',a-2,b-3,2,2);rc(x,'#b8ff6a',a+2,b-2,2,2)})});
const tS=treeX(['#2a5a50','#3a7a6a','#9fd0c4'],'#4a3426',{cap:'#f2fbff'}),tW=treeX(['#2c4a28','#3d6330','#587a38'],'#3a2a1c',{moss:'#7a9a40',roots:1}),tD=treeX(['#16241c','#223a2a','#39594a'],'#2a1a2a');
const BS={1:{1:[tS,tS],2:[rockX('#8fb0c8','#cfe6f5','ice')],3:[rockX('#8fb0c8','#cfe6f5','ice',1)]},2:{1:[palm,palm],2:[rockX('#c98f4e','#e8b878','sand')],3:[rockX('#c98f4e','#e8b878','sand',1)],4:[cactus]},3:{1:[tW,tW],2:[rockX('#5c6e52','#7e9470','moss')],3:[rockX('#5c6e52','#7e9470','moss',1)],4:[shroom]},4:{1:[tD,tD],2:[rockX('#4a3e5e','#6a5a88','dark')],3:[rockX('#4a3e5e','#6a5a88','dark',1)]}};
const BSP=(i,k)=>{const b=bm[i];if(!b)return null;const s=BS[b]&&BS[b][k];return s?s[k==1?(hs(i%N,(i/N)|0)>.5?1:0):0]:null};
// ---- musuh eksklusif ----
const EK={f:{hp:48,sp:34,dm:8,sc:1.05,wd:3,pal:{s:'#a8d0e0',sh:'#6a8aa8',p:'#3a4a6a',h:'#dff2ff'}},x:{hp:42,sp:44,dm:6,sc:1,wd:2,pal:{s:'#8ac05a',sh:'#5a7a2a',p:'#2e3a22',h:0}},m:{hp:38,sp:62,dm:8,sc:1,wd:3,pal:{s:'#c8a870',sh:'#e8dcc0',p:'#b09a68',h:0}},s:{hp:70,sp:112,dm:13,sc:1,wd:4,pal:{s:'#6a5a8a',sh:'#2a2038',p:'#1a1428',h:'#120c1c'}},g:{hp:240,sp:40,dm:28,sc:1.6,wd:22,pal:{s:'#5a4a6a',sh:'#2a1a30',p:'#150f1c',h:0}}};
const EN_NM={f:'Zombie Beku',x:'Zombie Racun',m:'Mumi Gurun',s:'Bayangan',g:'Penjagal Kelam'};
function vary(e){const b=bmAt(e.x,e.y);if(!b||e.kind=='b')return;const r=Math.random();let k=null;if(b==1&&r<.55)k='f';else if(b==2&&r<.5)k='m';else if(b==3&&r<.65)k='x';else if(b==4)k=r<.06?'g':r<.46?'s':null;if(!k)return;const K=EK[k];Object.assign(e,K,{kind:k,hp:K.hp,mhp:K.hp})}
const spawn0=spawn;spawn=function(kind,tgt){const n=en.length;spawn0(kind,tgt);if(en.length>n)vary(en[en.length-1])};
const shade=e=>bmAt(e.x,e.y)>=3;
function hitFx(e){const k=e.kind;if(k=='x'){p.pois=Math.max(p.pois||0,7);tx_(p.x,p.y-54,'☠ Racun!','#9d4')}else if(k=='f'){p.slow=3;tx_(p.x,p.y-54,'🥶 Membeku','#9df')}else if(k=='m'){p.th=Math.max(0,p.th-10);tx_(p.x,p.y-54,'🏜 Haus!','#fd8')}else if(k=='s'){p.en=Math.max(0,p.en-18);tx_(p.x,p.y-54,'👁 Lelah','#c9f')}else if(k=='g')SHK=Math.max(SHK,.5)}
function eDrop(e){const d={f:['frost',1,2],x:['venom',1,2],m:['cact',1,2]}[e.kind];if(d){const n=RI(d[1],d[2]);add(d[0],n);tx_(e.x,e.y-44,'+'+n+' '+NM[d[0]],'#fc8')}if(e.kind=='s'&&Math.random()<.35){add('shard',1);tx_(e.x,e.y-44,'+1 inti bayangan','#c9f')}if(e.kind=='g'){const a=RI(2,3),b=RI(2,4);add('shard',a);add('dwood',b);gainXp(40);tx_(e.x,e.y-44,'+'+a+' inti bayangan','#c9f')}if(EN_NM[e.kind])gainXp(10)}
// ---- hasil panen khusus biome ----
const ht4=hitTile;hitTile=function(i,pw){const k=o[i],b=bm[i];if(k==4&&(b==2||b==3)){const X=(i%N)*T+16,Y=Math.floor(i/N)*T,tx=i%N,ty=Math.floor(i/N);o[i]=0;HM.delete(i);pm(tx,ty);burst(X,Y+14,b==2?['#3f9a4a','#2f7a3a','#e8508a']:['#7a3aa8','#b8ff6a','#d9d2b8'],10,70);const n=RI(2,3)+(Math.random()<.08*skl.gth?1:0),it=b==2?'cact':'venom';add(it,n);gainXp(2);tx_(X,Y,'+'+n+' '+NM[it].toLowerCase(),b==2?'#9d6':'#c9f');if(b==2){p.hp-=1.5;tx_(p.x,p.y-40,'-1','#f55')}return}
 ht4(i,pw);if(!k||o[i]!=0||(k>5&&k!=16)||!b)return;const X=(i%N)*T+16,Y=Math.floor(i/N)*T;
 if(b==1&&k==2){const n=RI(1,3);add('frost',n);tx_(X,Y-12,'+'+n+' kristal es','#aee')}else if(b==3&&k==1&&Math.random()<.7){const n=RI(1,2);add('moss',n);tx_(X,Y-12,'+'+n+' lumut rawa','#9d6')}else if(b==4&&k==1){const n=RI(1,3);add('dwood',n);tx_(X,Y-12,'+'+n+' kayu gelap','#c9a')}else if(b==4&&k==2&&Math.random()<.35){add('shard',1);tx_(X,Y-12,'+1 inti bayangan','#c9f')}};
const useI4=window.useI;window.useI=k=>{if(k=='cact'){if(p.th>=99){msg('Kamu belum haus');return}inv.cact--;p.th=Math.min(100,p.th+28);p.hp=Math.min(MH(),p.hp+4);tx_(p.x,p.y-44,'+Minum','#6cf');if($('pan').dataset.m=='i')panel('i');return}useI4(k)};
const useQ4=window.useQ;window.useQ=i=>{if(qs[i]=='cact')useI('cact');else useQ4(i)};
const bag4=bagHTML;bagHTML=function(){let h=bag4();if(selB=='cact')h=h.replace('<button onclick="panel(null)">Tutup</button>','<button onclick="useI(\'cact\')">🌵 Minum Getah Kaktus</button><button onclick="panel(null)">Tutup</button>');return h};
// ---- efek lingkungan ----
const BIO={cur:0};
const BIO_MSG=['🌲 Hutan\nWilayah aman, dekat markasmu.','❄️ Hutan Salju\nSuhu sangat dingin! Dekati api unggun, atau buat Mantel Serigala (kulit binatang + Kristal Es) di Workbench.','🏜️ Gurun Pasir\nPanas terik: kamu jauh lebih cepat haus. Bawa air dan Getah Kaktus.','🐊 Rawa Beracun\nZombie Racun berkeliaran. Siapkan Penawar Racun dari Lumut Rawa.','🌑 Hutan Gelap\nZombie langka berkeliaran, bahkan di siang hari. Hati-hati!'];
const isWarm=()=>fl[Math.floor(p.y/T)*N+Math.floor(p.x/T)]==1||nearK(10,4)||nearK(20,3);
function bioUpd(dt){const b=bmAt(p.x,p.y);BIO.cur=b;
 const w=isWarm();if(b==1&&!inv.coat&&!w)p.chill=Math.min(100,(p.chill||0)+3.2*dt);else p.chill=Math.max(0,(p.chill||0)-(w?9:2)*dt);
 if(p.chill>=100){p.hp-=1.1*dt;p.en=Math.max(0,p.en-3*dt)}if(p.chill>40)p.hu=Math.max(0,p.hu-.15*dt);
 if(b==2&&!sleeping)p.th=Math.max(0,p.th-.55*dt);
 if(p.pois>0){p.pois-=dt;p.hp-=2.2*dt;if(Math.random()<dt*3)fx(p.x,p.y-30,'#8c3',1);if(inv.cure>0){inv.cure--;p.pois=0;msg('💊 Penawar Racun dipakai\nRacun di tubuhmu hilang')}}
 if(p.slow>0)p.slow-=dt;
 if(b==4&&en.length<9&&Math.random()<dt*(night()?.22:.14)){const r=Math.random();spawn(r<.55?'w':r<.8?'r':'b')}}
const upd4=update;update=function(dt){const pz=started&&!p.dead&&PZ.has($('pan').dataset.m);if(started&&!p.dead&&!pz&&!sleeping)bioUpd(dt);const sv=skl.spd;if(p.slow>0)skl.spd=-8;try{upd4(dt)}finally{skl.spd=sv}};
$('bars').insertAdjacentHTML('beforeend','<div class="b" id="chb" style="display:none"><i id="bc" style="background:#7fd0ff"></i><span id="tc"></span></div><div class="b" id="pob" style="display:none"><i id="bp_" style="background:#8c3"></i><span id="tp"></span></div>');
// ---- kerusakan bangunan bertahap ----
function makeDmgB(k,sp,s){const w=sp.width,h=sp.height,c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d');x.drawImage(sp,0,0);const H=(a,b)=>hs(a*3.1+s*7+k,b*5.3+k*1.7),wood=![14,19,22].includes(k)?1:0,top=k==15||k==22?24:12,bot=h-6;
 x.globalCompositeOperation='source-atop';x.fillStyle='rgba(20,10,4,'+(.07*s)+')';x.fillRect(0,0,w,h);
 x.strokeStyle='rgba(18,10,6,.85)';x.lineWidth=1;for(let j=0;j<s*2;j++){let px=3+H(j,1)*(w-6),py=top+H(j,2)*8;x.beginPath();x.moveTo(px,py);for(let m=0;m<3+s;m++){px+=(H(j,m+10)-.5)*7;py+=3+H(m,j)*4;x.lineTo(px,Math.min(py,h-3))}x.stroke()}
 x.globalCompositeOperation='destination-out';for(let j=0;j<s*s+s;j++){const bw=2+H(j,3)*(2+s*1.4),bh=wood?3+H(j,4)*(4+s*2):2+H(j,4)*(2+s*1.5),px=H(j,5)<.5?H(j,6)*5:w-bw-H(j,6)*5,py=top+H(j,7)*Math.max(1,bot-top-bh);if(s>=2||H(j,8)<.5)x.fillRect(px|0,py|0,bw|0,bh|0)}
 if(s>=3){x.beginPath();x.moveTo(0,top);x.lineTo(5+s*2,top);x.lineTo(2,top+10+s*3);x.fill();x.beginPath();x.moveTo(w,top+2);x.lineTo(w-6-s,top+2);x.lineTo(w,top+14+s*3);x.fill()}
 if(s>=4)x.fillRect(w*.35,top-1,w*.3,5+H(1,1)*4);
 x.globalCompositeOperation='source-over';x.fillStyle='rgba(0,0,0,.5)';for(let j=0;j<s;j++)x.fillRect(4+H(j,9)*(w-10),top+3+H(j,2)*Math.max(1,bot-top-6),3,1+s);
 if(wood&&s>=2){x.fillStyle='#d9b27a';for(let j=0;j<s*2;j++)x.fillRect(2+H(j,11)*(w-5),top+H(j,12)*(bot-top),1,2)}return c}
const mxh=k=>k==14?(lv>=3?150:70):HP[k]||1,stg=r=>r>=1?0:r>.75?1:r>.5?2:r>.25?3:4;
function bHit(ti,dm,k){const mx_=mxh(k),r0=oh[ti]/mx_;oh[ti]-=dm;const r1=oh[ti]/mx_,X=(ti%N)*T+16,Y=Math.floor(ti/N)*T+14,wd=![14,19,22].includes(k),cols=wd?['#b08a5a','#6a4a2a','#3a2a18']:['#9a9aa2','#c8c8d0','#6a6a72'];HM.set(ti,{s:.3,b:3.5});burst(X,Y,cols,5,60);tx_(X,Y-26,'-'+dm,'#ffb08a');SHK=Math.max(SHK,.25);if(oh[ti]>0&&stg(r1)>stg(r0)){burst(X,Y,cols,16,120);const L=['','','🔨 Retak!','⚠ Rusak parah!','🆘 Hampir roboh!'][stg(r1)];if(L)tx_(X,Y-42,L,stg(r1)>3?'#ff5a4a':'#ffd24a');SHK=Math.max(SHK,.45)}}
function bBreak(ti,k){const X=(ti%N)*T+16,Y=(Math.floor(ti/N)+1)*T,sp=SPR[k]&&SPR[k][0],wd=![14,19,22].includes(k);burst(X,Y-14,wd?['#b08a5a','#6a4a2a','#3a2a18','#d9b27a']:['#9a9aa2','#c8c8d0','#6a6a72'],28,140);if(sp)FXO.push({sp:dmgSp(k,sp,4),x:X,y:Y,dir:Math.random()<.5?-1:1,l:.9,m:.9});SHK=Math.max(SHK,.7);tx_(X,Y-34,'💥','#fff')}
// ---- pathfinding NPC ----
const PV=new Int32Array(N*N),PS=new Int32Array(N*N),PQ=new Int32Array(N*N),PDX=[1,-1,0,0],PDY=[0,0,1,-1];let pst=0;
const walk=(tx,ty)=>{if(tx<0||ty<0||tx>=N||ty>=N)return 0;const i=ty*N+tx,k=o[i];return g[i]&&(!k||k==8||!SOL.has(k))?1:0};
function pathTo(a,b){const sx=Math.floor(a.x/T),sy=Math.floor((a.y-6)/T),gx=Math.floor(b.x/T),gy=Math.floor((b.y-6)/T);if(sx==gx&&sy==gy)return[b];const R_=70,x0=Math.max(0,Math.min(sx,gx)-R_),x1=Math.min(N-1,Math.max(sx,gx)+R_),y0=Math.max(0,Math.min(sy,gy)-R_),y1=Math.min(N-1,Math.max(sy,gy)+R_),id=++pst,s=sy*N+sx,gl=gy*N+gx;let h=0,tl=0,best=s,bd=1e9;PQ[tl++]=s;PS[s]=id;PV[s]=-1;
 while(h<tl){const c=PQ[h++],ux=c%N,uy=(c/N)|0,d=Math.abs(ux-gx)+Math.abs(uy-gy);if(d<bd){bd=d;best=c}if(c==gl)break;for(let k=0;k<4;k++){const nx=ux+PDX[k],ny=uy+PDY[k];if(nx<x0||nx>x1||ny<y0||ny>y1)continue;const ni=ny*N+nx;if(PS[ni]==id||!walk(nx,ny))continue;PS[ni]=id;PV[ni]=c;PQ[tl++]=ni}}
 const r=[];for(let c=(PS[gl]==id?gl:best);c!=-1&&c!=s;c=PV[c])r.push({x:(c%N)*T+16,y:((c/N)|0)*T+20});r.reverse();if(PS[gl]==id)r.push({x:b.x,y:b.y});return r}
function rt(n,pts,keep){let f={x:n.x,y:n.y};const out=[];pts.forEach(q=>{out.push(...pathTo(f,q));f=q});if(!keep)n.stk=0;return out}
function stuck(n,q){n.sk=0;n.stk=(n.stk||0)+1;const f=n.wp[n.wp.length-1];if(n.stk>2){n.x=q.x;n.y=q.y;n.stk=0;return}n.wp=rt(n,[f],1)}
// ---- dialog sesuai keadaan ----
function ctxL(n){const h=hr(),i=n.k,hurt=p.hp<MH()*.4;
 if(en.some(e=>Math.hypot(e.x-p.x,e.y-p.y)<260))return pick(['Awas, zombie di dekatmu!','Zombie! Siapkan senjatamu!','Mundur ke dekat pagar!']);
 if(p.pois>0)return 'Kamu keracunan! Penawarnya dari lumut rawa.';
 if((p.chill||0)>50)return 'Bibirmu biru. Menghangatlah dekat api!';
 if(hurt)return pick(['Lukamu parah! Makan dan istirahatlah.','Pakai perban dulu, Nak.']);
 if(p.hu<25)return 'Perutmu bunyi, ya? Makan dulu.';if(p.th<25)return 'Kamu pucat. Minumlah di sumur.';
 if(rain)return pick(['Hujannya deras... jangan kehujanan lama.','Hujan merah dulu masih kuingat. Hati-hati.']);
 if(h>=17&&h<19.5)return pick(['Hari mulai gelap. Siapkan pagar dan api!','Sebentar lagi zombie keluar. Sudah siap?']);
 if(i==0&&tuti<TUT.length)return 'Latihan: '+TUT[tuti].g+'.';
 if(i==0&&!inv.axe)return 'Belum punya kapak? Buat di Workbench rumahmu.';
 if(i==1&&inv.wood>=10)return 'Bawa kayu? Kutukar dengan buah beri.';
 if(i==2&&inv.stone>=6)return 'Ada batu? Kutukar dengan besi.';
 if(h>=6&&h<9&&ss.nights>0)return 'Selamat pagi! Kamu selamat semalam.';
 return GRT[i][RI(0,2)]}
function idleL(n){const h=hr(),i=n.k,a=n.ac,L=[];
 if(rain)L.push('Hujannya awet...','Semoga atap tidak bocor.');
 if(h>=17)L.push('Matahari tenggelam. Api harus menyala.','Malam sebentar lagi. Pintu harus dikunci.');
 else if(h<9)L.push('Udara pagi enak, ya.','Embun masih basah di rumput.');
 if(a=='chop')L.push('Kayu bakar harus cukup malam ini.','Satu balok lagi untuk api unggun.');
 if(a=='sweep')L.push('Debu zombie sulit hilang...','Lantainya harus disapu.');
 if(a=='sharp')L.push('Pisau harus selalu tajam.','Sebentar lagi malam, senjata siap.');
 if(ss.nights>0)L.push('Syukurlah markas ini masih berdiri.');else L.push(IDL[i][RI(0,2)]);
 if(en.length)L.push('Aku dengar geraman dari hutan...');return pick(L)}
function ctxTalk(n){const i=n.k;if(en.some(e=>Math.hypot(e.x-n.x,e.y-n.y)<230))return pick(['Zombie dekat! Cepat, pasang pertahanan!','Jangan mengobrol, bersiaplah bertarung!']);if(p.pois>0)return 'Kamu keracunan! Jangan menunggu, cari penawarnya.';if(p.hp<MH()*.35)return 'Wajahmu pucat. Pulih dulu, baru bantu aku.';if((p.chill||0)>60)return 'Kamu menggigil. Dekati api sebelum ngobrol.';if(night()&&n.st!='in')return 'Malam begini masih keluyuran? Hati-hati.';return null}
const talk4=talk;talk=function(n){const i=n.k;n.wp=[];n.ac='';n.d=fc(n,p);n.mv=0;if(storyReady(i)){talk4(n);return}
 if(i==0&&tuti<TUT_CORE){const s=TUT[tuti];say([[0,'Langkah '+(tuti+1)+': '+s.g+'.'],[0,s.tip]]);return}
 const l=ctxTalk(n);if(l){say([[i,l]],{end:()=>talk4(n)});return}talk4(n)};
// ---- tutorial misi awal ----
let tuti=0;const CNT={};
const HB={wb:{x:(hx+3)*T+16,y:(hy+1)*T+22},fire:{x:(hx+5)*T+16,y:(hy+3)*T+22},yard:{x:(hx+3)*T+16,y:(hy+6)*T}};
function nearestT(pred,R_=40){const a=Math.floor(p.x/T),b=Math.floor(p.y/T);let best=null,bd=1e9;for(let y=Math.max(0,b-R_);y<=Math.min(N-1,b+R_);y++)for(let x=Math.max(0,a-R_);x<=Math.min(N-1,a+R_);x++){const i=y*N+x;if(o[i]&&pred(o[i])){const d=(x-a)**2+(y-b)**2;if(d<bd){bd=d;best={x:x*T+16,y:y*T+22}}}}return best}
const nearAn=()=>{let b=null,bd=1e9;an.forEach(a=>{const d=Math.hypot(a.x-p.x,a.y-p.y);if(d<bd){bd=d;b={x:a.x,y:a.y}}});return b};
const TUT=[
{n:'Tebang Pohon',g:'Kumpulkan 10 kayu',f:()=>st.wood,m:10,r:{xp:15,stone:3},tip:'Hadap pohon lalu tekan Spasi atau klik. Tahan sampai tumbang.',tg:()=>nearestT(k=>k==1)},
{n:'Buat Kapak Kayu',g:'Buat Kapak Kayu di Workbench',f:()=>inv.axe?1:0,m:1,r:{xp:20,wood:6},tip:'Dekati Workbench (meja di rumahmu), hadap lalu tekan E, pilih Kapak Kayu (5 kayu + 2 batu).',tg:()=>HB.wb},
{n:'Berburu Daging',g:'Dapatkan 2 daging dari hewan liar',f:()=>st.meat,m:2,r:{xp:20,berry:2},tip:'Hewan kabur kalau didekati. Kejar lalu serang dengan Spasi. Pegang Kapak (tombol 2) biar lebih kuat.',tg:nearAn},
{n:'Masak Daging',g:'Masak daging di Api Unggun',f:()=>ss.cook||0,m:1,r:{xp:25,wood:6,fiber:3},tip:'Hadap Api Unggun di rumahmu lalu tekan E. Makan daging matang dengan R.',tg:()=>HB.fire},
{n:'Bangun Pagar',g:'Pasang 4 Pagar di dekat rumah',f:()=>CNT[13]||0,m:4,r:{xp:30,wood:8},tip:'Tekan B, tab Pertahanan, pilih Pagar. Hadap tanah kosong lalu tekan Spasi. Pagar menyambung otomatis.',tg:()=>HB.yard},
{n:'Perkuat Pertahanan',g:'Pasang 1 Menara Jaga',f:()=>CNT[15]||0,m:1,r:{xp:40,stone:6,wood:8,skp:1},tip:'B, tab Pertahanan, Menara Jaga (15 kayu + 10 batu). Menara menembak zombie otomatis. Malam hari mereka menyerang!',tg:()=>HB.yard}];
function tutDone(){const s=TUT[tuti];give(s.r);addRep(0,3);ss.quests++;msg('✔ Misi selesai: '+s.n+'\nHadiah: '+rewTxt(s.r),4500);tuti++;
 setTimeout(()=>{if(tuti<TUT.length){msg('📜 Misi baru: '+TUT[tuti].n+'\n'+TUT[tuti].tip,6000);sayB(NPCS[0],'Bagus! Selanjutnya: '+TUT[tuti].g+'.',4)}else{msg('🎓 Latihan selesai\nKamu siap bertahan. Misi cerita menantimu!',5000);sayB(NPCS[0],'Kamu sudah siap, Nak. Malam ini kita lihat.',4)}},1800)}
// ---- penunjuk arah ----
const NAV={on:(()=>{try{return localStorage.getItem('rimba_nav')!='0'}catch(e){return true}})(),t:null,lb:''};
const npcPt=i=>{const n=NPCS[i],q=n.st=='in'?n.hs.door:n;NAV.lb=n.n;return{x:q.x,y:q.y}};
function navTarget(){NAV.lb='';if(tuti<TUT.length){NAV.lb=TUT[tuti].n;return TUT[tuti].tg()}
 const c=STORY[storyI];if(c&&c.f()>=c.m)return npcPt(c.who);const q=QS[qi];if(q){if(st[q.k]-qb>=q.n)return npcPt(0);const m={wood:1,stone:2,iron:3}[q.k];if(m){NAV.lb=q.t;return nearestT(k=>k==m)}if(q.k=='kill'||q.k=='brute'){NAV.lb=q.t;let b=null,bd=1e9;en.forEach(e=>{const d=Math.hypot(e.x-p.x,e.y-p.y);if(d<bd){bd=d;b={x:e.x,y:e.y}}});return b}}return null}
setInterval(()=>{if(!started||p.dead)return;CNT[13]=CNT[15]=0;for(let i=0;i<N*N;i++){const k=o[i];if(k==13||k==15)CNT[k]++}NAV.t=navTarget();if(tuti<TUT.length&&!DLG&&!IN){const s=TUT[tuti];if(s.f()>=s.m)tutDone()}},500);
const it4=interact;interact=function(){if(started&&!sleeping&&!DLG&&!p.dead&&!build&&!DEMO&&!NPCS.some(n=>Math.hypot(n.x-p.x,n.y-p.y)<60)&&!(pile&&Math.hypot(pile.x-p.x,pile.y-p.y)<40)){const[a,b]=front(),tx=Math.floor(a/T),ty=Math.floor(b/T),fi=ty*N+tx,j=(tx>=0&&ty>=0&&tx<N&&ty<N&&o[fi]==12)?fi:scan(q=>q==12);if(j>=0&&o[j]==12){panel('c');SF.open();return}}const c0=inv.cooked;it4();if(inv.cooked>c0)ss.cook=(ss.cook||0)+1};
const tracker4=tracker;tracker=function(){let h='';if(tuti<TUT.length){const s=TUT[tuti],v=Math.min(s.m,s.f());h='<div class="q tut"><h5>🎓 Latihan '+(tuti+1)+'/'+TUT.length+' · '+s.n+'</h5>'+qline(s.g,v,s.m)+'<div class="tip">'+s.tip+'</div></div>'}else h=tracker4();return h+'<div class="nvb'+(NAV.on?'':' off')+'" data-nv="1"><span>🧭 Penunjuk arah <kbd>G</kbd></span><b>'+(NAV.on?'ON':'OFF')+'</b></div>'};
function navToggle(){NAV.on=!NAV.on;try{localStorage.setItem('rimba_nav',NAV.on?'1':'0')}catch(x){}msg(NAV.on?'🧭 Penunjuk arah dinyalakan':'🧭 Penunjuk arah dimatikan',1800)}
$('qd').style.pointerEvents='auto';$('qd').addEventListener('pointerdown',e=>{if(e.target.closest('.nvb')){e.preventDefault();navToggle()}});
function navDraw(){const q=NAV.t;if(!NAV.on||!q||!started||p.dead||DLG||IN)return;const cxm=Math.round(camx*Z)/Z,cym=Math.round(camy*Z)/Z;cx.setTransform(Z,0,0,Z,-cxm*Z,-cym*Z);const dx=q.x-p.x,dy=q.y-(p.y-14),d=Math.hypot(dx,dy),pu=Math.sin(t*5)*.5+.5;cx.save();
 cx.strokeStyle='rgba(255,210,100,'+(.9-pu*.45)+')';cx.lineWidth=2;cx.beginPath();cx.ellipse(q.x,q.y+2,12+pu*6,6+pu*3,0,0,7);cx.stroke();const by=q.y-52-Math.abs(Math.sin(t*3))*6;cx.fillStyle='#ffd27a';cx.strokeStyle='#3a2410';cx.beginPath();cx.moveTo(q.x,by+11);cx.lineTo(q.x-8,by);cx.lineTo(q.x+8,by);cx.closePath();cx.stroke();cx.fill();
 if(d>70){const a=Math.atan2(dy,dx),r=46+pu*3,ax=p.x+Math.cos(a)*r,ay=p.y-14+Math.sin(a)*r;cx.translate(ax,ay);cx.rotate(a);cx.fillStyle='#ffd27a';cx.strokeStyle='#3a2410';cx.lineWidth=2;cx.beginPath();cx.moveTo(11,0);cx.lineTo(-6,-8);cx.lineTo(-2,0);cx.lineTo(-6,8);cx.closePath();cx.stroke();cx.fill();cx.rotate(-a);cx.font='bold 10px sans-serif';cx.textAlign='center';const s=Math.round(d/T)+' m';cx.fillStyle='#000';cx.fillText(s,1,-12);cx.fillStyle='#fff3d6';cx.fillText(s,0,-13)}cx.restore();cx.setTransform(1,0,0,1,0,0)}
const rd5=render;render=function(){rd5();navDraw()};
// ---- peta ----
NP.mp=()=>'<div class="hd"><h3>🗺 Peta Pulau Rimba</h3><button onclick="panel(null)">✕ Tutup</button></div><canvas id="bmv" width="560" height="560" style="width:min(520px,84vw,60vh);aspect-ratio:1;display:block;margin:auto;border-radius:14px;image-rendering:pixelated"></canvas><div class="lg">'+BMI.map((e,i)=>'<span>'+e+' '+BMN[i]+'</span>').join('')+'<span>🏠 Markas</span><span>🏡 Rumah warga</span><span>⭐ Tujuan misi</span></div><small class="foot">'+KB('Q')+' / '+KB('Esc')+' tutup · hanya area yang sudah kamu jelajahi yang terlihat</small>';
PZ.add('mp');
function drawBig(){const c=$('bmv');if(!c)return;const g_=c.getContext('2d'),S=c.width,k=S/N;g_.imageSmoothingEnabled=false;g_.fillStyle='#0b120e';g_.fillRect(0,0,S,S);g_.drawImage(mc,0,0,N,N,0,0,S,S);g_.strokeStyle='rgba(255,226,160,.07)';for(let i=1;i<8;i++){g_.beginPath();g_.moveTo(i*S/8,0);g_.lineTo(i*S/8,S);g_.moveTo(0,i*S/8);g_.lineTo(S,i*S/8);g_.stroke()}
 g_.textAlign='center';g_.font='bold 13px sans-serif';[[1,0,-1],[2,1,0],[3,-1,0],[4,0,1]].forEach(([b,ax,ay])=>{const tx=Math.round(C+ax*50),ty=Math.round(C+ay*50);if(ex[ty*N+tx]){const s=BMI[b]+' '+BMN[b];g_.fillStyle='rgba(0,0,0,.7)';g_.fillText(s,tx*k+1,ty*k+1);g_.fillStyle='#fff3d6';g_.fillText(s,tx*k,ty*k)}});
 g_.font='17px sans-serif';g_.fillText('🏠',HOME.x/T*k,HOME.y/T*k+6);HS.forEach(s=>{if(ex[Math.floor(s.door.y/T)*N+Math.floor(s.door.x/T)])g_.fillText('🏡',s.door.x/T*k,s.door.y/T*k+6)});
 if(NAV.on&&NAV.t)g_.fillText('⭐',NAV.t.x/T*k,NAV.t.y/T*k+6);
 g_.save();g_.translate(p.x/T*k,p.y/T*k);g_.rotate([Math.PI/2,-Math.PI/2,Math.PI,0][p.d]);g_.fillStyle='#2fe05a';g_.strokeStyle='#fff';g_.lineWidth=2;g_.beginPath();g_.moveTo(9,0);g_.lineTo(-6,-6);g_.lineTo(-3,0);g_.lineTo(-6,6);g_.closePath();g_.fill();g_.stroke();g_.restore();
 g_.strokeStyle='#ffd27a';g_.lineWidth=4;g_.strokeRect(2,2,S-4,S-4);g_.fillStyle='#ffd27a';g_.font='bold 14px sans-serif';g_.fillText('U',S/2,18)}
function mmOver(){const px=p.x/T,py=p.y/T,g_=mm.createRadialGradient(80,80,54,80,80,82);g_.addColorStop(0,'rgba(0,0,0,0)');g_.addColorStop(1,'rgba(0,0,0,.7)');mm.fillStyle=g_;mm.fillRect(0,0,160,160);mm.strokeStyle='rgba(255,210,120,.6)';mm.lineWidth=2;mm.beginPath();mm.arc(80,80,78,0,7);mm.stroke();mm.font='bold 10px sans-serif';mm.textAlign='center';mm.fillStyle='#ffd27a';mm.fillText('U',80,14);mm.fillText('S',80,153);mm.fillText('T',150,84);mm.fillText('B',10,84);
 mm.save();mm.translate(80,80);mm.rotate([Math.PI/2,-Math.PI/2,Math.PI,0][p.d]);mm.fillStyle='#fff';mm.beginPath();mm.moveTo(12,0);mm.lineTo(6,-4);mm.lineTo(6,4);mm.fill();mm.restore();
 const q=NAV.on&&NAV.t;if(q){let dx=(q.x/T-px)*4,dy=(q.y/T-py)*4;const d=Math.hypot(dx,dy);if(d>68){dx*=68/d;dy*=68/d}mm.save();mm.translate(80+dx,80+dy);mm.rotate(.785);mm.fillStyle='#ffd27a';mm.strokeStyle='#3a2410';mm.lineWidth=2;mm.fillRect(-4,-4,8,8);mm.strokeRect(-4,-4,8,8);mm.restore()}}
$('mmw').style.pointerEvents='auto';$('mmw').style.cursor='pointer';$('mmw').title='Klik: peta lengkap (Q)';$('mmw').addEventListener('click',()=>{if(started&&!DLG)tg('mp')});
const pn4=panel;panel=function(m){pn4(m);if(m=='mp')drawBig();};
const hud4=hud;hud=function(){hud4();const b=bmAt(p.x,p.y);$('clk').innerHTML+='<br><small>'+BMI[b]+' '+BMN[b]+'</small>';
 const c_=p.chill||0,sc=b==1||c_>1;$('chb').style.display=sc?'':'none';if(sc){$('bc').style.width=c_+'%';$('tc').textContent=inv.coat?'🧥 Hangat':'🥶 Suhu '+Math.round(100-c_)+'%'}
 const ps=p.pois>0||p.slow>0;$('pob').style.display=ps?'':'none';if(ps){const a=p.pois>0;$('bp_').style.width=Math.min(100,(a?p.pois:p.slow)*14)+'%';$('tp').textContent=(a?'☠ Racun ':'🥶 Lambat ')+Math.ceil(a?p.pois:p.slow)+'s'}
 $('qd').style.top=Math.round($('bars').getBoundingClientRect().bottom+8)+'px';if($('pan').dataset.m=='c'&&!nearK(12,3))panel(null);if($('pan').dataset.m=='mp')drawBig();mmOver()};
// ---- tombol & kontrol ----
document.querySelectorAll('#dock [data-m="c"],#dock [data-m="i"]').forEach(b=>b.remove());
addEventListener('keydown',e=>{if(!started||e.ctrlKey||e.metaKey)return;if(e.key.toLowerCase()=='c'){e.stopImmediatePropagation();if(!DLG&&!p.dead&&!e.repeat)msg('Crafting hanya di Workbench: dekati meja lalu tekan E',2400)}},true);
addEventListener('keydown',e=>{if(!started||e.repeat||DLG||IN||p.dead)return;const k=e.key.toLowerCase();if(k=='g')navToggle();else if(k=='q')tg('mp')});
GP[2]=['🔨','Crafting',['Dekati <b>Workbench</b> (meja di rumahmu), hadap lalu tekan <b>E</b>','Buat <b>Kapak</b> dulu: 5 kayu + 2 batu','Semua alat, senjata, mantel &amp; zirah dibuat di Workbench','Tekan <b>1-4</b> untuk memilih alat / senjata']];
GP.push(['🧭','Misi &amp; Peta',['Latihan awal: kayu, kapak, berburu, masak, pagar, menara','<b>G</b>: nyalakan / matikan penunjuk arah misi','<b>Q</b> atau klik peta kecil: peta pulau lengkap']],['🌍','Biome',['❄️ <b>Salju</b>: dingin, butuh api / Mantel Serigala (Kulit + Kristal Es)','🏜️ <b>Gurun</b>: cepat haus, panen Getah Kaktus','🐊 <b>Rawa</b>: Zombie Racun, buat Penawar dari Lumut Rawa','🌑 <b>Hutan Gelap</b>: zombie langka, Kayu Gelap &amp; Inti Bayangan','Utara = salju · Timur = gurun · Barat = rawa · Selatan = hutan gelap']]);
// ---- notifikasi baru ----
const TYP=[[/^⚠|^💥|^🆘/,'warn','PERINGATAN'],[/^🏆/,'ach','PRESTASI'],[/^📘/,'bp','BLUEPRINT'],[/^⭐/,'lvl','NAIK LEVEL'],[/^📖/,'story','CERITA'],[/^✔/,'done','MISI SELESAI'],[/^🎓/,'done','LATIHAN'],[/^📜/,'new','MISI BARU'],[/^🤝/,'rep','HUBUNGAN'],[/^(🌲|❄|🏜|🐊|🌑)/,'bio','WILAYAH'],[/^(Pak Tarno|Bu Sari|Dimas)/,'npc','PENDUDUK'],[/^(Tidak bisa|Bahan kurang|Belum|Butuh|Ada musuh|Mundur|Dekati|Crafting)/,'err','']];
const EMRE=new RegExp('(?=['+Object.values(EM).join('')+'])','u'),PICT=/^(\p{Extended_Pictographic}\uFE0F?)\s*/u;
const NQ=[];let NCUR=null;
function toastEl(s){ let ty='info',lb='';for(const[r,c,l]of TYP)if(r.test(s)){ty=c;lb=l;break}
 const ls=s.split('\n');let ic='',tt=ls[0],sb=[],chips=[];const m=tt.match(PICT);if(m){ic=m[1];tt=tt.slice(m[0].length)}
 if(ty=='npc'){const q=tt.match(/^([^:]+):\s*"?(.*?)"?$/);if(q){lb=q[1].toUpperCase();tt=q[2]}ic='💬'}
 if(!ic)ic=ty=='err'?'⚠':'ℹ️';
 const ci=tt.search(EMRE);if(ci>2&&/[A-Za-z!]/.test(tt.slice(0,ci))){chips=tt.slice(ci).trim().split(/\s+/);tt=tt.slice(0,ci).trim()}
 ls.slice(1).forEach(l=>{if(/^Hadiah:/.test(l))chips=l.replace(/^Hadiah:\s*/,'').split(/\s(?=\p{Extended_Pictographic})/u);else sb.push(l)});
 const d=document.createElement('div');d.className='to k-'+ty;
 d.innerHTML='<div class="ic">'+ic+'</div><div class="bd">'+(lb?'<div class="lb">'+lb+'</div>':'')+'<div class="tt"></div>'+(sb.length?'<div class="sb"></div>':'')+(chips.length?'<div class="ch">'+chips.map(c=>'<span>'+c+'</span>').join('')+'</div>':'')+'</div>';
 d.querySelector('.tt').textContent=tt;if(sb.length)d.querySelector('.sb').textContent=sb.join('\n');return{d,ty}}
msg=function(s,ms=2600){s=String(s);if((NCUR&&NCUR.s==s)||NQ.some(q=>q.s==s))return;NQ.push({s,ms});
 if(NQ.length>12){const k=NQ.findIndex(q=>/^(Tidak bisa|Bahan kurang|Belum|Dekati|Mundur|Arahkan)/.test(q.s));NQ.splice(k<0?0:k,1)}};
function toastTick(dt){if(DLG||IN||(started&&p.dead)){if(NCUR)NCUR.d.style.visibility='hidden';return}
 if(NCUR){NCUR.d.style.visibility='';NCUR.left-=dt;if(NCUR.left<=0&&!NCUR.out){NCUR.out=1;NCUR.d.classList.add('out')}if(NCUR.left<=-.35){NCUR.d.remove();NCUR=null}return}
 const q=NQ.shift();if(!q)return;const{d,ty}=toastEl(q.s);const sec=ty=='err'||ty=='info'?1.8:Math.max(2.4,Math.min(4.5,q.ms/1000));$('toasts').replaceChildren(d);NCUR={s:q.s,d,left:sec,out:0};auMsg(q.s)}
setInterval(()=>toastTick(.1),100);
// ---- simpan: tutorial ikut tersimpan, simpanan pulau lama ditolak ----
const snap4=snap;snap=function(){const s=snap4();s.tuti=tuti;return s};
const apply4=applySave;applySave=function(s,boot){try{if(!s||!s.o||dec(s.o).length!==N*N){msg('Simpanan dari pulau lama tidak cocok dengan peta baru');return false}}catch(e){return false}const r=apply4(s,boot);if(r)tuti=s.tuti==null?TUT.length:s.tuti;return r};

// ================= V5: PINTU NPC, MENARA UPGRADE, MISI TUTORIAL =================
// NPC membuka pintu mana pun yang dilewatinya dan tidak berdiam di ambang pintu
const tileAt=q=>Math.floor((q.y-6)/T)*N+Math.floor(q.x/T);
const npcUpd5=npcUpd;npcUpd=function(n,dt){[n,n.wp[0],n.wp[1]].forEach(q=>{if(!q||!n.wp.length)return;const i=tileAt(q);if(o[i]==8&&Math.hypot((i%N)*T+16-n.x,Math.floor(i/N)*T+22-n.y)<52)openDoor(i,2)});
 if(!n.wp.length&&n.st=='out'&&o[tileAt(n)]==8){n.wp=rt(n,[n.hs.front]);n.run=1}
 const inHome=fl[tileAt(p)]==1,w=n.w;if(inHome&&n.st=='out'&&!n.wp.length&&n.w<=dt&&(storyReady(n.k)||(n.k==0&&QS[qi]&&st[QS[qi].k]-qb>=QS[qi].n))){n.w=R(2,5);n.wp=rt(n,[{x:R(n.hs.yx0,n.hs.yx1),y:R(n.hs.yy0,n.hs.yy1)}])}
 npcUpd5(n,dt)};
function tarnoPulang(){const n=NPCS[0],dx=(hx+3.5)*T;n.st='out';n.ac='';n.run=1;n.w=6;n.wp=rt(n,[{x:dx,y:(hy+3)*T+20},{x:dx,y:(hy+4)*T+20},{x:dx,y:(hy+5)*T+20},n.hs.front]);openDoor((hy+4)*N+hx+3,3);sayB(n,'Aku pulang dulu, Nak. Mampir ke rumahku!',4)}
// ---------- upgrade menara ----------
const TWT={};
const TW={0:{n:'Menara Jaga',i:'🗼',r:230,dm:10,cd:1,col:'#ffe'},
 archer:{n:'Archer Tower',i:'🏹',r:280,dm:13,cd:.65,col:'#bfe08a',c:{wood:12,fiber:6},d:'Cepat menembak, jangkauan jauh'},
 cross:{n:'Crossbow Tower',i:'🎯',r:340,dm:38,cd:1.6,col:'#cfe4ff',c:{wood:14,iron:5},d:'Jangkauan terjauh, tembakan menusuk'},
 fire:{n:'Fire Tower',i:'🔥',r:210,dm:10,cd:1.2,col:'#ff8a30',c:{wood:10,stone:8,iron:3},d:'Membakar musuh (8 damage/detik, 3 detik)'},
 cannon:{n:'Cannon Tower',i:'💣',r:250,dm:40,cd:2.6,col:'#444',c:{stone:20,iron:10},d:'Ledakan mengenai banyak musuh'}};
const twSp=(top,mark)=>mk(36,76,x=>{x.drawImage(SPR[15][0],0,0);rc(x,top,0,5,36,7);rc(x,top,2,24,32,3);mark(x)});
const TSP={archer:twSp('#4f8a3a',x=>{rc(x,'#e8d2a8',17,0,2,8);rc(x,'#9fd06a',19,0,8,5)}),cross:twSp('#4a6a9a',x=>{rc(x,'#c8ced6',8,3,20,2);rc(x,'#5a3a1c',17,0,3,12)}),fire:twSp('#a83a20',x=>{rc(x,'#ff7a20',13,0,10,7);rc(x,'#ffd040',16,2,4,5)}),cannon:twSp('#55555e',x=>{rc(x,'#222228',10,14,22,9);rc(x,'#77777f',28,13,5,11)})};
const drawObj5=drawObj;drawObj=function(i,k,sp,ox,oy,px){if(k==15&&TWT[i])sp=TSP[TWT[i]];drawObj5(i,k,sp,ox,oy,px)};
let twSel=-1;
function towerUpd(dt){en.forEach(e=>{if(e.burn>0){e.burn-=dt;e.hp-=8*dt;if(Math.random()<dt*10)fx(e.x,e.y-14,'#ff8a30',1)}});
 for(const i in TWT)if(o[i]!=15)delete TWT[i];
 for(let n=tw.length-1;n>=0;n--){const i=tw[n];if(o[i]!=15){tw.splice(n,1);DEF.b['t'+i]=0;continue}const k='t'+i;DEF.b[k]=(DEF.b[k]||0)-dt;if(DEF.b[k]>0)continue;const ty=TWT[i],w=TW[ty||0],x=(i%N)*T+16,y=Math.floor(i/N)*T;let b=null,bd=w.r;en.forEach(e=>{const d=Math.hypot(e.x-x,e.y-y);if(e.hp>0&&d<bd){bd=d;b=e}});if(!b)continue;DEF.b[k]=w.cd;const dm=w.dm+(lv-1)*4;
  pa.push({x,y:y-30,vx:(b.x-x)*4,vy:(b.y-y+30)*4,l:.25,c:w.col});b.hp-=dm;b.fl=.12;tx_(b.x,b.y-36,w.i+' '+dm,'#ffd24a');
  if(ty=='fire')b.burn=3;if(ty=='cannon'){en.forEach(e=>{if(e!==b&&Math.hypot(e.x-b.x,e.y-b.y)<70){e.hp-=dm*.7;e.fl=.12}});burst(b.x,b.y-12,['#ffb020','#e8501c','#555'],18,90);SF.balista(x,y)}}}
const facedTower=()=>{const[a,b]=front(),j=Math.floor(b/T)*N+Math.floor(a/T);if(o[j]==15)return j;const k=scan(q=>q==15);return k>=0&&o[k]==15?k:-1};
NP.tw=()=>{const cur=TWT[twSel],w=TW[cur||0];return'<div class="hd"><h3>'+w.i+' '+w.n+'</h3><button onclick="panel(null)">✕ Tutup</button></div><small>Damage '+(w.dm+(lv-1)*4)+' · Jangkauan '+w.r+' · Tembak tiap '+w.cd+' dtk</small><div class="cards" style="margin-top:10px">'+['archer','cross','fire','cannon'].map(k=>{const u=TW[k],own=cur==k;return`<button class="${own||can(u.c)?'':'no'}" ${own?'disabled':''} onclick="twUp('${k}')"><div class="pv"><img src="${TSP[k].toDataURL()}"></div><strong>${u.i} ${u.n}</strong><small>${u.d}<br>Damage ${u.dm+(lv-1)*4} · Jangkauan ${u.r} · ${u.cd} dtk</small>${own?'<small>✔ Terpasang</small>':costH(u.c)}</button>`}).join('')+'</div>'};
window.twUp=k=>{const u=TW[k];if(o[twSel]!=15||TWT[twSel]==k)return;if(!can(u.c)){msg('Bahan kurang untuk '+u.n);return}pay(u.c);TWT[twSel]=k;SF.up();msg('✔ Menara di-upgrade: '+u.n);panel('tw')};
PZ.add('tw');
const dov5=drawOverlay;drawOverlay=function(){dov5();if(!started||build||DEMO||p.dead)return;const i=$('pan').dataset.m=='tw'?twSel:facedTower();if(i<0||o[i]!=15)return;cx.strokeStyle='rgba(255,210,122,.55)';cx.lineWidth=1.5;cx.setLineDash([6,6]);cx.beginPath();cx.arc((i%N)*T+16,Math.floor(i/N)*T,TW[TWT[i]||0].r,0,7);cx.stroke();cx.setLineDash([]);cx.lineWidth=1};
/* Lingkaran jangkauan Menara Balista saat didekati / dihadapi (sama seperti pemanah) */
{const dovB=drawOverlay;drawOverlay=function(){dovB();if(!started||build||DEMO||p.dead)return;const f=front();let i=Math.floor(f[1]/T)*N+Math.floor(f[0]/T);if(!(i>=0&&i<N*N&&o[i]==22))i=scan(q=>q==22);
 if(i<0||o[i]!=22){i=-1;const a=Math.floor(p.x/T),b=Math.floor(p.y/T);for(let y=b-3;y<=b+3&&i<0;y++)for(let x=a-3;x<=a+3;x++)if(x>=0&&y>=0&&x<N&&y<N&&o[y*N+x]==22){i=y*N+x;break}}
 if(i<0)return;const X=(i%N)*T+16,Y=Math.floor(i/N)*T+16;cx.save();cx.fillStyle='rgba(255,210,122,.09)';cx.beginPath();cx.arc(X,Y,(window.balRange?balRange(i):340),0,7);cx.fill();cx.setLineDash([8,7]);cx.strokeStyle='rgba(20,28,40,.45)';cx.lineWidth=4;cx.beginPath();cx.arc(X,Y,(window.balRange?balRange(i):340),0,7);cx.stroke();cx.strokeStyle='rgba(255,214,120,.95)';cx.lineWidth=2;cx.stroke();cx.restore()}}
const ctxHint5=ctxHint;ctxHint=function(){const h=ctxHint5();if(started&&!build&&!(h&&h.startsWith('[E] Bicara'))&&facedTower()>=0)return'[E] Upgrade menara';return h};
// ---------- misi tutorial untuk semua fitur ----------
let TF={};window.TFset=k=>{TF[k]=1};
const flag=k=>()=>TF[k]?1:0,at=(x,y)=>()=>({x,y}),biomePt=(ax,ay)=>at((C+ax*50)*T,(C+ay*50)*T),tile=k=>()=>nearestT(q=>q==k,80),M=(n,g,tip,f,m,r,tg)=>({n,g,tip,f,m,r,tg:tg||(()=>null)});
const[T_wood,T_axe,T_meat,T_cook,T_fence,T_tower]=TUT;
const pnl=(n,g,key,tip,r)=>M(n,g,tip,flag(key),1,r||{xp:10});
TUT.length=0;
TUT.push(
 M('Keluar Rumah','Buka pintu dan keluar rumah','Hadap pintu, tekan E, lalu jalan ke luar dengan WASD.',flag('out'),1,{xp:10},at((hx+3.5)*T,(hy+5)*T+20)),
 T_wood,
 pnl('Buka Tas','Buka Tas','p_i','Tekan Tab. Di sana kamu bisa mengatur slot cepat.'),
 T_axe,
 M('Petik Beri','Petik 2 buah beri','Hadap semak berbuah merah lalu tekan E.',()=>st.berry,2,{xp:10},tile(4)),
 M('Makan','Makan sesuatu','Tekan R, atau tekan 5-7 untuk makanan di slot cepat.',flag('eat'),1,{xp:10,berry:2}),
 M('Ambil Serat','Kumpulkan 3 serat','Hadap bunga kuning lalu tekan E.',()=>st.fiber,3,{xp:10,fiber:3},tile(5)),
 M('Minum','Minum di Sumur','Hadap Sumur (dekat rumahmu) lalu tekan E. Air sungai tidak bisa diminum.',flag('drink'),1,{xp:10},tile(29)),
 pnl('Buka Peta','Buka peta lengkap','p_mp','Tekan Q atau klik peta kecil di kanan atas.'),
 M('Penunjuk Arah','Matikan lalu nyalakan penunjuk arah','Tekan G dua kali.',()=>TF.nav||0,2,{xp:10}),
 M('Mode 3D','Ganti tampilan ke 3D','Game dimulai dalam 2D. Tekan F3 (atau klik tombol 2D/3D di pojok kanan bawah) untuk beralih ke 3D. Tekan F3 lagi untuk kembali ke 2D.',flag('m3d'),1,{xp:10}),
 M('Putar Kamera','Putar kamera 3D','Di mode 3D: tekan [ atau ] untuk memutar kamera, atau tahan klik kanan lalu geser mouse. Roda mouse untuk zoom.',flag('cam'),1,{xp:10}),
 T_meat,T_cook,
 M('Peti Penyimpanan','Buka peti di rumahmu','Hadap peti lalu tekan E.',flag('p_k'),1,{xp:10,wood:5},at((hx+5.5)*T,(hy+1)*T+22)),
 M('Kenalan: Bu Sari','Bicara dengan Bu Sari','Dekati Bu Sari lalu tekan E. Ia menukar kayu dengan buah beri.',flag('sari'),1,{xp:15,wood:10},()=>npcPt(1)),
 M('Kenalan: Dimas','Bicara dengan Dimas','Dekati Dimas lalu tekan E. Ia menukar batu dengan besi.',flag('dimas'),1,{xp:15,stone:6},()=>npcPt(2)),
 T_fence,T_tower,
 M('Upgrade Menara','Upgrade 1 Menara Jaga','Hadap menara, tekan E, pilih Archer, Crossbow, Fire, atau Cannon.',()=>Object.keys(TWT).length||TF.twup?1:0,1,{xp:40,wood:8,iron:3},tile(15)),
 M('Mode Bongkar','Bongkar 1 bangunan','Tekan X, bidik bangunan, lalu Spasi atau klik. Bahannya kembali.',flag('demo'),1,{xp:15,wood:4},at(HB.yard.x,HB.yard.y)));
const TUT_CORE=TUT.length;
TUT.push(
 M('Menambang Batu','Kumpulkan 12 batu','Hadap batu lalu tekan Spasi.',()=>st.stone,12,{xp:20},tile(2)),
 M('Menambang Besi','Kumpulkan 3 bijih besi','Pegang Kapak (tombol 2), pukul batu berbintik oranye.',()=>st.iron,3,{xp:25,iron:2},tile(3)),
 M('Buat Pedang','Buat Pedang Batu','Di Workbench tekan E, pilih Pedang Batu.',()=>inv.ssword?1:0,1,{xp:30,cooked:2},()=>HB.wb),
 M('Bertarung','Kalahkan 3 zombie','Zombie muncul saat malam. Tekan 3 untuk pedang, lalu Spasi.',()=>st.kill,3,{xp:40,med:1}),
 M('Tidur','Tidur di kasur','Hadap kasur di rumahmu lalu tekan E. Tidak bisa jika ada musuh dekat.',flag('sleep'),1,{xp:20},at((hx+1.5)*T,(hy+1)*T+22)),
 pnl('Skill','Buka menu Skill','p_sk','Tekan K. Pakai poin skill untuk memperkuat karakter.',{xp:15,skp:1}),
 pnl('Prestasi','Buka daftar Prestasi','p_ac','Tekan T.'),
 pnl('Blueprint','Buka daftar Blueprint','p_bp','Tekan N untuk melihat resep yang masih terkunci.'),
 pnl('Reputasi','Buka Reputasi','p_rp','Tekan P untuk melihat hubunganmu dengan warga.'),
 pnl('Simpan','Simpan progresmu','saved','Tekan F lalu pilih Simpan sekarang.'),
 pnl('Panduan','Buka Panduan','p_h','Tekan H.'),
 pnl('Suara','Buka pengaturan Suara','p_so','Tekan O.'),
 M('Hutan Salju','Jelajahi Hutan Salju (utara)','Bawa makanan. Dekat api unggun tubuhmu hangat.',flag('b1'),1,{xp:50,cooked:2},biomePt(0,-1)),
 M('Gurun Pasir','Jelajahi Gurun Pasir (timur)','Di gurun kamu cepat haus. Minum dulu sebelum berangkat.',flag('b2'),1,{xp:50,berry:4},biomePt(1,0)),
 M('Rawa Beracun','Jelajahi Rawa (barat)','Awas Zombie Racun.',flag('b3'),1,{xp:50,med:1},biomePt(-1,0)),
 M('Hutan Gelap','Jelajahi Hutan Gelap (selatan)','Zombie langka berkeliaran. Siapkan pedang dan perban.',flag('b4'),1,{xp:60,iron:5},biomePt(0,1)),
 M('Peti Harta','Buka 1 peti harta','Cari peti emas di pulau, lalu pukul dengan Spasi.',()=>ss.chests,1,{xp:60,stone:10},tile(16)),
 M('Upgrade Rumah','Upgrade rumah ke Rumah Batu','Tekan B, tab Rumah, pilih Upgrade (70 batu).',()=>lv>=2?1:0,1,{xp:80,skp:1},at(HOME.x,HOME.y)));
tutDone=function(){const s=TUT[tuti];give(s.r);addRep(0,1);ss.quests++;msg('✔ Misi selesai: '+s.n+'\nHadiah: '+rewTxt(s.r),3000);tuti++;
 if(tuti>=TUT.length)msg('🎓 Tutorial selesai\nSemua fitur sudah kamu kuasai.',4500);else if(TUT[tuti].f()<TUT[tuti].m)msg('📜 Misi baru: '+TUT[tuti].n+'\n'+TUT[tuti].tip,4500)};
const panel5=panel;panel=function(m){if(m){TF['p_'+m]=1}panel5(m)};
const it5=interact;interact=function(){if(!started||p.dead||DLG||sleeping||build||DEMO){it5();return}
 const[a,b]=front(),j=Math.floor(b/T)*N+Math.floor(a/T);
 if(o[j]==8&&!(DR.get(j)||{}).t){openDoor(j,4);return}
 const nn=NPCS.find(n=>Math.hypot(n.x-p.x,n.y-p.y)<60);
 if(!nn){const i=facedTower();if(i>=0){twSel=i;panel('tw');return}}
 const th=p.th,water=0;it5();if(water&&p.th>=th)TF.drink=1;if(sleeping>0)TF.sleep=1};
const talk5=talk;talk=function(n){if(n.k==1)TF.sari=1;if(n.k==2)TF.dimas=1;talk5(n)};
const eat5=eat;eat=function(){const h=p.hu;eat5();if(p.hu>h)TF.eat=1};
const use5=window.useI;window.useI=k=>{const h=p.hu;use5(k);if(p.hu>h)TF.eat=1};
const nav5=navToggle;navToggle=function(){nav5();TF.nav=(TF.nav||0)+1};
const demo5=demoGo;demoGo=function(){const d=dropTarget(),i=d?d.i:-1,k=i>=0?o[i]:0,f=i>=0?fl[i]:0,ty=TWT[i];demo5();if(i>=0&&(o[i]!=k||fl[i]!=f)){TF.demo=1;if(ty){Object.entries(TW[ty].c).forEach(([m,v])=>inv[m]+=v);delete TWT[i]}}};
const save5=saveGame;saveGame=function(q){save5(q);if(!q)TF.saved=1};window.saveGame=saveGame;
setInterval(()=>{if(!started||p.dead||DLG||IN)return;if(Math.floor((p.y-6)/T)>hy+4)TF.out=1;const b=bmAt(p.x,p.y);if(b)TF['b'+b]=1;if(Object.keys(TWT).length)TF.twup=1;
 if($('pan').dataset.m=='tw'&&(o[twSel]!=15||Math.hypot((twSel%N)*T+16-p.x,Math.floor(twSel/N)*T+16-p.y)>90))panel(null)},300);
const snap5=snap;snap=function(){const s=snap5();s.tv=2;s.tf=TF;s.twt=TWT;return s};
const apply5=applySave;applySave=function(s,boot){const r=apply5(s,boot);if(r){TF={...(s.tf||{})};for(const i in TWT)delete TWT[i];Object.assign(TWT,s.twt||{});if(s.tv!=2)tuti=0;NQ.length=0}return r};window.applySave=applySave;
const hud5=hud;hud=function(){hud5();const k=$('mmk');k.style.top=Math.round($('mmw').getBoundingClientRect().bottom+8)+'px';$('clk').style.top=Math.round(k.getBoundingClientRect().bottom+8)+'px'};
GP.forEach(g=>{if(g[1].startsWith('Misi'))g[2]=['Misi tutorial mengenalkan setiap fitur satu per satu','<b>G</b>: nyalakan / matikan penunjuk arah misi','<b>Q</b> atau klik peta kecil: peta pulau lengkap']});
GP[4][2].push('Hadap Menara Jaga lalu <b>E</b>: upgrade ke Archer, Crossbow, Fire, atau Cannon');

// ================= V6: NAMA KARAKTER =================
let PN='';
const go6=$('go').onclick;
$('go').onclick=()=>{const w=$('nmw'),i=$('nm');if(w.style.display=='none'){w.style.display='block';$('cont').style.display='none';$('go').textContent='▶ Mulai';i.focus();return}
 const v=i.value.trim().replace(/\s+/g,' ');if(!v){$('nme').textContent='Isi nama dulu, ya.';i.focus();return}PN=v;i.blur();go6()};
$('nm').addEventListener('keydown',e=>{e.stopPropagation();if(e.key=='Enter'&&!e.repeat){e.preventDefault();$('go').click()}});
$('nm').addEventListener('input',()=>$('nme').textContent='');
PROLOG[0][1]='Hei! Pelan-pelan. Kamu terdampar semalaman. Namaku Pak Tarno. Siapa namamu?';
PROLOG.splice(1,1,[-1,'Namaku {nama}... Di mana ini? Kapalku, Kirana...']);
PROLOG[2][1]='{nama}, ya. Kapalmu karam di karang utara. Ini Pulau Rimba, dan pulau ini sedang sakit. Kalau malam, orang-orang yang sakit itu berburu.';
const say6=say;say=function(lines,opt){say6(lines.map(([w,x])=>[w,x.replace(/\{nama\}/g,()=>PN||'aku')]),opt)};
const rd6=render;render=function(){rd6();if(!started||!PN||p.dead)return;const cxm=Math.round(camx*Z)/Z,cym=Math.round(camy*Z)/Z;cx.setTransform(Z,0,0,Z,-cxm*Z,-cym*Z);cx.textAlign='center';cx.font='bold 10px sans-serif';cx.fillStyle='#000';cx.fillText(PN,p.x+1,p.y-47);cx.fillStyle='#ffd27a';cx.fillText(PN,p.x,p.y-48);cx.setTransform(1,0,0,1,0,0)};
const snap6=snap;snap=function(){const s=snap6();s.pn=PN;s.hs=HS_;return s};
const apply6=applySave;applySave=function(s,boot){const r=apply6(s,boot);if(r){PN=s.pn||PN;if(!s.hs)t*=HS_/10}return r};window.applySave=applySave;
// simpanan lama tanpa nama: minta nama sebelum melanjutkan
const cont6=$('cont').onclick;$('cont').onclick=()=>{let d=null;try{d=JSON.parse(localStorage.getItem(SKEY))}catch(e){}if(d&&!d.pn){const w=$('nmw'),i=$('nm');if(w.style.display=='none'){w.style.display='block';$('go').style.display='none';i.focus();return}const v=i.value.trim();if(!v){$('nme').textContent='Isi nama dulu, ya.';i.focus();return}PN=v;i.blur()}cont6()};
$('nm').addEventListener('keydown',e=>{if(e.key=='Enter'&&$('go').style.display=='none')$('cont').click()});


// ================= V7: DESA PENYINTAS · KEBUN · MEMANCING · PERANGKAP · MEMASAK · UI BARU =================
const V7S={intro:0,pop:0};
const tileOf=(x,y)=>Math.floor(y/T)*N+Math.floor(x/T),tcen=i=>({x:(i%N)*T+16,y:Math.floor(i/N)*T+16});
const inMap=(x,y)=>x>=0&&y>=0&&x<N&&y<N;
function facedOf(pred){const[a,b]=front(),tx=Math.floor(a/T),ty=Math.floor(b/T);if(inMap(tx,ty)){const j=ty*N+tx;if(o[j]&&pred(o[j]))return j}const q=tileOf(p.x,p.y-4);if(o[q]&&pred(o[q]))return q;return scan(pred)}
const mmss=s=>{s=Math.ceil(s);return s>=60?Math.floor(s/60)+' mnt '+(s%60?s%60+' dtk':''):s+' dtk'};

// ---------- item baru ----------
const NI={sdcar:['🌱','Bibit Wortel'],sdpot:['🌱','Bibit Kentang'],sdcor:['🌱','Bibit Jagung'],sdwhe:['🌱','Bibit Gandum'],
carrot:['🥕','Wortel'],potato:['🥔','Kentang'],corn:['🌽','Jagung'],wheat:['🌾','Gandum'],
fishc:['🐟','Ikan Umum'],fishr:['🐠','Ikan Langka'],fishe:['🐡','Ikan Epik'],fishl:['🦈','Ikan Legendaris'],
cfc:['🍤','Ikan Bakar'],cfr:['🍣','Ikan Bakar Rempah'],cfe:['🍱','Ikan Panggang Istimewa'],cfl:['🥘','Hidangan Raja Laut'],
ccar:['🍲','Sup Wortel'],cpot:['🍠','Kentang Bakar'],ccor:['🍢','Jagung Bakar'],bread:['🍞','Roti Gandum'],
coin:['🪙','Koin'],fishrod:['🎣','Pancing'],bucket:['🪣','Ember']};
Object.entries(NI).forEach(([k,[e,n]])=>{EM[k]=e;NM[k]=n;if(!IK.includes(k))IK.push(k);inv[k]=inv[k]||0;chestInv[k]=chestInv[k]||0;prevC[k]=0});
['harv','fishc','ckd'].forEach(k=>{st[k]=st[k]||0});['fishn','traps','sold'].forEach(k=>{ss[k]=ss[k]||0});
const IORD=['wood','stone','iron','fiber','frost','cact','venom','moss','dwood','shard','coin','fishrod','bucket','med','cure','sdcar','sdpot','sdcor','sdwhe','carrot','potato','corn','wheat','berry','meat','fishc','fishr','fishe','fishl','cooked','cfc','cfr','cfe','cfl','ccar','cpot','ccor','bread'];
const ordK=k=>{const i=IORD.indexOf(k);return i<0?99:i};
const sortK=a=>a.sort((x,y)=>ordK(x)-ordK(y));

// ---------- jenis objek baru ----------
const K_PLOT=23,K_STOVE=24,K_TRAP=25,K_SPR=26,K_SITE=27,K_HUT=28,K_WELL=29,K_BARN=30,K_HALL=31;
Object.assign(HP,{23:1,24:22,25:6,26:14,27:99,28:60,29:45,30:55,31:90});
[24,26,27,28,29,30,31].forEach(k=>SOL.add(k));[24,26].forEach(k=>BLD.add(k));FLK.add(23);
[23,24,25,26,29].forEach(k=>DROPK.add(k));
Object.assign(LK,{24:[-10,120],28:[-14,70],29:[-14,60],30:[-16,60],31:[-24,120]});

const dk=(x,c,a,b,w,h)=>rc(x,c,a,b,w,h);
SPR[23]=[mk(32,32,x=>{dk(x,'#6a4526',0,0,32,32);dk(x,'#59391d',0,0,32,2);dk(x,'#7a5230',0,30,32,2);for(let r=0;r<4;r++){dk(x,'#4e3018',2,5+r*7,28,3);dk(x,'#85592e',2,4+r*7,28,1)}for(let i=0;i<9;i++)dk(x,'#7a5230',(i*11)%30,(i*7)%28+1,2,1)})];
SPR[24]=[mk(32,42,x=>{sh(x,[16,14],38);dk(x,'#6a6a74',3,18,26,20);dk(x,'#8e8e98',3,18,26,4);dk(x,'#4e4e58',3,34,26,4);for(let r=0;r<3;r++){dk(x,'#555560',3,23+r*5,26,1)}for(let c=0;c<4;c++)dk(x,'#555560',6+c*6,24+(c%2)*5,1,5);dk(x,'#2e2e36',9,24,14,14);dk(x,'#17171b',11,26,10,12);dk(x,'#7a7a84',11,6,10,14);dk(x,'#9a9aa4',11,6,10,3);dk(x,'#55555f',13,3,6,4)})];
const trapSp=full=>mk(32,28,x=>{sh(x,[16,12],25);dk(x,'#6b4423',3,19,26,5);dk(x,'#8a5a2c',3,19,26,2);if(!full){for(let a=0;a<5;a++)dk(x,'#a9743e',4+a*6,8+(a%2)*3,3,12);dk(x,'#c8ced6',6,16,20,2);dk(x,'#6b4423',4,6,24,2)}else{dk(x,'#a9743e',4,6,24,14);for(let a=0;a<5;a++)dk(x,'#6b4423',5+a*5,6,2,14);dk(x,'#6b4423',4,6,24,2);dk(x,'#b8a090',9,11,11,7);dk(x,'#c9b4a0',18,8,6,6);dk(x,'#222',21,10,1,1)}});
SPR[25]=[trapSp(0)];const TRPF=trapSp(1);
SPR[26]=[mk(24,36,x=>{sh(x,[12,8],33);dk(x,'#5a5a64',10,12,4,20);dk(x,'#8a8a94',10,12,2,20);dk(x,'#4a8ac8',5,7,14,6);dk(x,'#7ac0f0',7,7,10,2);dk(x,'#3a3a42',8,30,8,3)})];
SPR[27]=[mk(40,46,x=>{dk(x,'#000',0,0,1,1)})];
SPR[28]=[mk(42,48,x=>{sh(x,[21,17],44);dk(x,'#8a5a2c',7,24,28,20);dk(x,'#6b4423',7,24,28,3);for(let r=0;r<4;r++)dk(x,'#7a4a26',7,28+r*4,28,1);dk(x,'#3a2410',17,30,9,14);dk(x,'#5a3a1c',17,30,9,2);dk(x,'#ffd27a',28,29,5,5);dk(x,'#8a5a2c',29,31,3,1);x.fillStyle='#c9a24a';x.beginPath();x.moveTo(1,26);x.lineTo(21,3);x.lineTo(41,26);x.closePath();x.fill();x.fillStyle='#a9822e';x.beginPath();x.moveTo(5,26);x.lineTo(21,8);x.lineTo(37,26);x.lineTo(33,26);x.lineTo(21,13);x.lineTo(9,26);x.fill();for(let i=0;i<5;i++)dk(x,'#8a6a22',6+i*6,17+(i%2)*3,3,1);dk(x,'#6a4a18',1,25,40,2)})];
SPR[29]=[mk(34,42,x=>{sh(x,[17,14],38);dk(x,'#8a8a94',5,24,24,14);dk(x,'#a9a9b4',5,24,24,3);dk(x,'#4a8ac8',9,26,16,5);for(let r=0;r<2;r++)for(let c=0;c<4;c++)dk(x,'#6a6a74',5+c*6+(r%2)*3,32+r*3,5,1);dk(x,'#6b4423',6,10,3,16);dk(x,'#6b4423',25,10,3,16);dk(x,'#8a5a2c',3,6,28,5);dk(x,'#a9743e',5,3,24,4);dk(x,'#c9a063',14,12,1,10);dk(x,'#7a4a26',12,21,6,5)})];
SPR[30]=[mk(44,50,x=>{sh(x,[22,18],46);dk(x,'#a23a2a',5,22,34,24);dk(x,'#7a2a1e',5,22,34,3);for(let c=0;c<6;c++)dk(x,'#8a2e22',8+c*5,25,1,21);dk(x,'#e0b84a',15,31,14,15);dk(x,'#c9962a',15,31,14,2);dk(x,'#6a4a18',21,31,2,15);x.fillStyle='#6b4a2a';x.beginPath();x.moveTo(1,24);x.lineTo(22,5);x.lineTo(43,24);x.closePath();x.fill();x.fillStyle='#8a6038';x.beginPath();x.moveTo(6,24);x.lineTo(22,10);x.lineTo(38,24);x.fill();dk(x,'#e0b84a',17,13,10,6)})];
SPR[31]=[mk(56,64,x=>{sh(x,[28,22],60);dk(x,'#b0824a',6,28,44,30);dk(x,'#8a6030',6,28,44,3);for(let r=0;r<5;r++)dk(x,'#9a7038',6,33+r*5,44,1);dk(x,'#3a2410',22,42,12,16);dk(x,'#5a3a1c',22,42,12,2);dk(x,'#ffd27a',10,36,7,7);dk(x,'#ffd27a',39,36,7,7);x.fillStyle='#8a2e22';x.beginPath();x.moveTo(0,30);x.lineTo(28,6);x.lineTo(56,30);x.closePath();x.fill();x.fillStyle='#a23a2a';x.beginPath();x.moveTo(6,30);x.lineTo(28,12);x.lineTo(50,30);x.fill();dk(x,'#e8c060',24,2,2,12);dk(x,'#c8281e',26,2,10,6);dk(x,'#6a4a18',3,29,50,3)})];

// ---------- air: laut vs danau ----------
let WK=null;
function wkind(i){if(!WK){WK=new Uint8Array(N*N);const q=[];for(let y=0;y<N;y++)for(let x=0;x<N;x++){const j=y*N+x;if(!g[j]){WK[j]=2;if(x==0||y==0||x==N-1||y==N-1){WK[j]=1;q.push(j)}}}
 while(q.length){const c=q.pop(),x=c%N,y=(c/N)|0;for(let k=0;k<4;k++){const nx=x+PDX[k],ny=y+PDY[k];if(!inMap(nx,ny))continue;const nj=ny*N+nx;if(WK[nj]==2){WK[nj]=1;q.push(nj)}}}}return WK[i]}
function waterAhead(){const ax=DX[p.d],ay=DY[p.d],pts=[];let first=-1;for(let d=12;d<=130;d+=6){const x=p.x+ax*d,y=p.y-6+ay*d,tx=Math.floor(x/T),ty=Math.floor(y/T);if(!inMap(tx,ty))break;const i=ty*N+tx;if(!g[i]){if(first<0)first=d;pts.push({x:tx*T+16,y:ty*T+16,i})}else if(first>=0)break}
 if(first<0||first>72)return null;return pts[Math.min(pts.length-1,3)]}
const isWaterFront=()=>{const[a,b]=front(),tx=Math.floor(a/T),ty=Math.floor(b/T);return inMap(tx,ty)&&!g[ty*N+tx]};

// ---------- cache objek (dipindai tiap 1,5 dtk) ----------
const OBJ={plot:[],stv:[],spr:[],hut:[],trap:[],tree:[],t:0};
function objScan(){const L={plot:[],stv:[],spr:[],hut:[],trap:[],tree:[]};const x0=Math.max(0,C-45),x1=Math.min(N-1,C+45);for(let y=Math.max(0,C-45);y<=Math.min(N-1,C+45);y++)for(let x=x0;x<=x1;x++){const i=y*N+x,k=o[i];if(!k)continue;if(k==23)L.plot.push(i);else if(k==10||k==24)L.stv.push(i);else if(k==26)L.spr.push(i);else if(k==28)L.hut.push(i);else if(k==25)L.trap.push(i);else if(k==1&&Math.hypot(x-C,y-C)<30)L.tree.push(i)}Object.assign(OBJ,L)}

// ---------- sprite tanaman ----------
const CSP={};
function cropSp(c,s){const key=c+s;return CSP[key]||(CSP[key]=mk(32,40,x=>{const G1='#3f9a3a',G2='#5ab84a',G3='#2f7a2a',by=37;
 const blade=(a,h,w,col)=>dk(x,col,a,by-h,w,h);
 if(s==1){blade(13,5,2,G2);blade(17,4,2,G1);blade(15,3,2,G2);return}
 if(c=='carrot'){const n=s==2?4:s==3?6:7,hh=s==2?9:s==3?14:17;for(let i=0;i<n;i++){blade(9+i*2.3,hh-(i%3)*3,2,i%2?G1:G2);dk(x,i%2?G1:G2,8+i*2.3,by-hh+(i%3)*3-1,4,2)}if(s>=3)dk(x,'#f08a2a',13,by-1,6,3);if(s==4){dk(x,'#f08a2a',8,by-1,5,3);dk(x,'#f08a2a',19,by-1,5,3);dk(x,'#c8601a',13,by+1,6,1)}}
 else if(c=='potato'){const r=s==2?7:s==3?10:12;x.fillStyle=G3;x.beginPath();x.arc(16,by-r*.7,r,0,7);x.fill();x.fillStyle=G1;x.beginPath();x.arc(14,by-r*.9,r*.7,0,7);x.fill();x.fillStyle=G2;x.beginPath();x.arc(19,by-r*.8,r*.5,0,7);x.fill();if(s>=3){dk(x,'#fff',10,by-r-2,2,2);dk(x,'#fff',20,by-r+1,2,2);dk(x,'#f3e8ff',15,by-r-4,2,2)}if(s==4){dk(x,'#b88a52',6,by-1,6,4);dk(x,'#c89a62',20,by-1,7,4);dk(x,'#a8783e',13,by,5,3)}}
 else if(c=='wheat'){const n=s==2?6:s==3?8:9,hh=s==2?12:s==3?19:25;for(let i=0;i<n;i++){const a=5+i*2.8,hv=hh-(i%3)*3;dk(x,s==4?'#c8a43a':s==3?'#8aae3a':G2,a,by-hv,1.5,hv);if(s>=3)dk(x,s==4?'#e8c34a':'#a8c84a',a-1,by-hv-5,3.5,6);if(s==4)dk(x,'#f0d060',a-1,by-hv-5,1.5,5)}}
 else{const hh=s==2?16:s==3?27:33;dk(x,'#4a9a3a',15,by-hh,3,hh);dk(x,'#5ab84a',15,by-hh,1,hh);const nl=s==2?2:3;for(let i=0;i<nl;i++){const ly=by-hh+6+i*7;dk(x,G1,6,ly,10,2);dk(x,G2,6,ly,10,1);dk(x,G1,18,ly+3,10,2);dk(x,G2,18,ly+3,10,1)}if(s>=3){dk(x,'#e8d040',13,by-hh-3,2,5);dk(x,'#e8d040',17,by-hh-3,2,5)}if(s==4){dk(x,'#6aae3a',10,by-18,5,11);dk(x,'#f2d84a',11,by-17,3,8);dk(x,'#6aae3a',19,by-14,5,11);dk(x,'#f2d84a',20,by-13,3,8)}}
}))}

// ---------- kebun ----------
const CROP={carrot:{s:'sdcar',n:'Wortel',t:150,y:[2,4],r:'Cepat tumbuh'},potato:{s:'sdpot',n:'Kentang',t:210,y:[2,4],r:'Hasil melimpah'},wheat:{s:'sdwhe',n:'Gandum',t:240,y:[3,5],r:'Untuk roti'},corn:{s:'sdcor',n:'Jagung',t:300,y:[2,3],r:'Tumbuh lama, mahal'}};
const CK=Object.keys(CROP);
let FARM={},FST={wat:0,dawn:0},SPRAY={},FMI=-1;
const cropStage=f=>{const r=f.g/CROP[f.c].t;return r>=1?4:r>.66?3:r>.28?2:1};
const dawnN=()=>Math.floor((2+t/HS_)/24);
const SPR_R=3;
function cropDraw(i,px,py){const f=FARM[i];if(!f||!f.c)return;if(f.w){cx.fillStyle='rgba(18,8,0,.3)';cx.fillRect(px,py,T,T)}const s=cropStage(f),sp=cropSp(f.c,s);cx.drawImage(sp,px,py+32-sp.height);
 if(s==4){cx.fillStyle='#ffe066';const yy=py-8+Math.sin(t*4+i)*2;cx.fillRect(px+14,yy,4,4);cx.fillRect(px+15,yy-2,2,8);cx.fillRect(px+12,yy+1,8,2)}
 else if(!f.w){cx.font='10px sans-serif';cx.textAlign='center';cx.globalAlpha=.7+Math.sin(t*5+i)*.2;cx.fillText('💧',px+16,py+8);cx.globalAlpha=1}}
function plantSeed(i,ck,by){const c=CROP[ck];if(!c||o[i]!=23||(FARM[i]&&FARM[i].c))return 0;if(!inv[c.s]){msg('Bibit '+c.n+' habis. Beli di Bu Sari atau dari hasil panen.');SF.err();return 0}
 inv[c.s]--;FARM[i]={c:ck,g:0,w:rain?1:0,dry:0};const q=tcen(i);burst(q.x,q.y,['#6a4526','#8a6038','#4a8a3a'],8,50);tx_(q.x,q.y-14,c.n+' ditanam','#9d6');SF.plant();TF.plant=1;if(!by)msg(c.n+' ditanam\nSiram setiap hari sampai tumbuh dewasa.');return 1}
function waterPlot(i,src){const f=FARM[i];if(!f||!f.c||f.w)return 0;f.w=1;const q=tcen(i);for(let n=0;n<8;n++)pa.push({x:q.x+R(-9,9),y:q.y-16,vx:R(-12,12),vy:R(20,60),l:.5,c:'#6cf'});if(src!='spr'){SF.water();TF.water=1}return 1}
function harvestPlot(i,by){const f=FARM[i];if(!f||!f.c||cropStage(f)<4)return 0;const c=CROP[f.c],bn=Math.random()<.08*skl.gth?1:0,n=RI(c.y[0],c.y[1])+bn,sd=Math.random()<.65?RI(1,2):0,q=tcen(i);
 if(by){chestInv[f.c]+=n;chestInv[c.s]+=sd}else{inv[f.c]+=n;inv[c.s]+=sd;st.harv+=n;ss.harv=(ss.harv||0)+1;gainXp(4);tx_(q.x,q.y-20,'+'+n+' '+c.n.toLowerCase(),'#ffe066');if(sd)tx_(q.x,q.y-32,'+'+sd+' bibit','#9d6')}
 if(by)st.harv+=n;burst(q.x,q.y-8,[CROP[f.c].c||'#fc6','#4a9a3a','#ffe066'],12,70);SF.harvest();delete FARM[i];return 1}
let lastDawn=-1;
function farmUpd(dt){const dn=dawnN();
 if(lastDawn<0)lastDawn=dn;
 if(dn!=lastDawn){lastDawn=dn;for(const k in FARM){const f=FARM[k];if(!f.c)continue;if(cropStage(f)<4){f.dry=f.w?0:(f.dry||0)+1;if(f.dry>=3){delete FARM[k];const q=tcen(+k);tx_(q.x,q.y-16,'Layu...','#c96');if(started)msg('Tanaman layu karena tidak disiram 3 hari')}}f.w=rain?1:0}msg('Pagi hari: siram tanamanmu hari ini',2600)}
 for(const k in FARM){const f=FARM[k];if(o[k]!=23){delete FARM[k];continue}if(!f.c)continue;if(rain&&!f.w)f.w=1;const m=CROP[f.c].t;if(f.w&&f.g<m)f.g=Math.min(m,f.g+dt*(rain?1.25:1))}
 for(const k in SPRAY){SPRAY[k]-=dt;if(SPRAY[k]<=0||o[k]!=26)delete SPRAY[k]}
 OBJ.spr.forEach(i=>{const a=i%N,b=(i/N)|0;let did=0;for(const k of OBJ.plot){const x=k%N,y=(k/N)|0;if(Math.abs(x-a)<=SPR_R&&Math.abs(y-b)<=SPR_R){const f=FARM[k];if(f&&f.c&&!f.w){waterPlot(k,'spr');did=1}}}if(did){SPRAY[i]=4;SF.water()}})}
// panel tanam
NP.fm=()=>{const i=FMI;let h='<div class="hd"><h3>Tanam di Petak Kebun</h3><button onclick="panel(null)">Tutup</button></div><p class="sub">Pilih bibit. Siram setiap hari; tanaman tumbuh hanya saat tanahnya basah.</p><div class="cards">';
 CK.forEach((k,n)=>{const c=CROP[k],have=inv[c.s]||0;h+=`<button ${have?'':'disabled'} onclick="fmGo('${k}')"><kbd class="hk">${n+1}</kbd><div class="pv">${EM[k]}</div><strong>${c.n}</strong><small>${c.r} · tumbuh ±${mmss(c.t)}</small><span class="cost"><span class="${have?'v':'x'}">Bibit: ${have}</span></span></button>`});
 return h+'</div>'};
window.fmGo=k=>{if(plantSeed(FMI,k))panel(null)};
const sH=h=>String(h).replace(/(<h3[^>]*>)(?:\s|\p{Extended_Pictographic}|\uFE0F)+/gu,'$1');

// ---------- suara baru ----------
Object.assign(SF,{cast:()=>{nz(1400,.25,.12,{f2:400,q:.6,t:'highpass'})},splash:()=>nz(900,.25,.18,{f2:300,q:.8}),bite:()=>{tn(880,.08,.22,{w:'square'});tn(1320,.1,.22,{d:.08,w:'square'})},
 ding:()=>sq([84,88,91],.1,.25,.14,{w:'triangle'}),harvest:()=>{sq([67,72,76],.07,.2,.14,{w:'triangle'});nz(2500,.08,.12,{q:3})},water:()=>nz(1800,.4,.14,{t:'bandpass',q:1.5}),
 plant:()=>{tn(180,.1,.25,{s:80});nz(500,.1,.2,{t:'lowpass'})},coin:()=>sq([88,95],.08,.15,.16,{w:'triangle'}),join:()=>sq([67,72,76,79,84],.1,.5,.14,{w:'triangle'}),fish:()=>sq([72,79,84,88,91],.09,.4,.14,{w:'triangle'})});

// ---------- makanan ----------
const FOOD={cooked:{hu:38,hp:6},cfc:{hu:30,hp:10},cfr:{hu:38,hp:18},cfe:{hu:46,hp:28,en:10},cfl:{hu:60,hp:45,en:25,th:10},ccar:{hu:24,hp:12,th:8},cpot:{hu:32,hp:6},ccor:{hu:28,hp:4,th:10},bread:{hu:42,hp:8,en:6},carrot:{hu:10,hp:0,th:4},corn:{hu:8,hp:0}};
const RAWNO={potato:'Kentang mentah, masak dulu',wheat:'Gandum harus dibuat roti',fishc:'Ikan mentah, masak dulu',fishr:'Ikan mentah, masak dulu',fishe:'Ikan mentah, masak dulu',fishl:'Ikan mentah, masak dulu'};
const useI7=window.useI;
window.useI=k=>{if(RAWNO[k]){msg(RAWNO[k]);return}const f=FOOD[k];if(!f){useI7(k);return}if(!inv[k])return;if(p.hu>=99&&!(f.hp&&p.hp<MH()-1)){msg('Kamu belum lapar');return}inv[k]--;p.hu=Math.min(100,p.hu+f.hu);p.hp=Math.min(MH(),p.hp+f.hp);if(f.en)p.en=Math.min(100,p.en+f.en);if(f.th)p.th=Math.min(100,p.th+f.th);tx_(p.x,p.y-44,'Nyam! +'+f.hu+(f.hp?' / +'+f.hp+' HP':''),'#fc8');TF.eat=1;SF.eat();if(['i','k'].includes($('pan').dataset.m))panel($('pan').dataset.m)};
const eat7=eat;eat=function(){if(p.hu>=99){eat7();return}let best=null,bs=-1;for(const k in FOOD){if(inv[k]>0&&k!='carrot'&&k!='corn'){const s=FOOD[k].hu+FOOD[k].hp*.6;if(s>bs){bs=s;best=k}}}if(best&&bs>44){useI(best);return}eat7()};
const useQ7=window.useQ;window.useQ=i=>{const k=qs[i];if(k&&(FOOD[k]||RAWNO[k])){useI(k);return}if(k=='fishrod'){msg('Hadap air lalu tekan Spasi untuk memancing');return}if(k=='bucket'){msg('Ember '+FST.wat+'/6 · isi di air atau sumur, siram tanaman dengan E');return}if(k=='coin'){msg('Koin: '+inv.coin+' · jual hasil panen & ikan ke Bu Sari / Dimas');return}useQ7(i)};

// ---------- memasak ----------
const RECIPES=[{in:'meat',n:1,out:'cooked',t:18},{in:'fishc',n:1,out:'cfc',t:14},{in:'fishr',n:1,out:'cfr',t:18},{in:'fishe',n:1,out:'cfe',t:24},{in:'fishl',n:1,out:'cfl',t:32},{in:'carrot',n:1,out:'ccar',t:16},{in:'potato',n:1,out:'cpot',t:26},{in:'corn',n:1,out:'ccor',t:20},{in:'wheat',n:2,out:'bread',t:30}];
const RBY={};RECIPES.forEach(r=>RBY[r.in]=r);
const STN={};let CKS=-1,ckDragT=0;
const VST=N*N;const stnInfo=i=>i>=VST?{n:'Perapian Rumah',sl:3,sp:1}:o[i]==24?{n:'Tungku Masak',sl:4,sp:1.4}:{n:'Api Unggun',sl:3,sp:1};
function stn(i){let s=STN[i];if(!s){s=STN[i]={sl:[]};}const m=stnInfo(i).sl;while(s.sl.length<m)s.sl.push({in:'',n:0,out:'',m:0,p:0});return s}
function cookUpd(dt,mult){for(const k in STN){const i=+k;if(i<VST&&o[i]!=10&&o[i]!=24){delete STN[k];continue}const s=STN[k],sp=stnInfo(i).sp;s.sl.forEach(sl=>{const r=RBY[sl.in];if(!r||sl.n<r.n||sl.m>=12||(sl.out&&sl.out!=r.out)){if(sl.n<=0)sl.in='';sl.p=0;return}sl.p+=dt*sp;if(sl.p>=r.t){sl.p=0;sl.n-=r.n;sl.out=r.out;sl.m++;ss.cook=(ss.cook||0)+1;st.ckd++;if(i>=VST){if(window.INTR&&window.INTR()){SF.ding();msg('Matang! '+EM[r.out]+' '+NM[r.out],1800)}}else{const q=tcen(i);if(Math.hypot(q.x-p.x,q.y-p.y)<420){SF.ding();tx_(q.x,q.y-34,'Matang! '+EM[r.out],'#ffe066')}fx(q.x,q.y-16,'#ddd',4)}if(sl.n<=0)sl.in=''}})}}
function ckPut(k,slot){if(Date.now()-ckDragT<250&&slot===undefined)return;const r=RBY[k];if(!r||!(inv[k]>0)||CKS<0)return;const s=stn(CKS);let sl=slot!=null?s.sl[slot]:s.sl.find(a=>a.in==k&&a.n<6)||s.sl.find(a=>!a.in&&!a.n&&(!a.out||a.out==r.out));
 if(!sl){msg('Semua kotak masak penuh');SF.err();return}if(sl.in&&sl.in!=k&&sl.n>0){msg('Kotak ini sedang memasak bahan lain');SF.err();return}if(sl.out&&sl.out!=r.out&&sl.m>0){msg('Ambil dulu hasil masakan di kotak ini');SF.err();return}
 const room=6-sl.n;if(room<=0){msg('Kotak penuh (maks 6)');return}const n=Math.min(inv[k],room);inv[k]-=n;sl.in=k;sl.n+=n;SF.click();ckRender()}
function ckTake(slot){const sl=stn(CKS).sl[slot];if(!sl||!sl.m)return;inv[sl.out]+=sl.m;if(/^cf/.test(sl.out))TF.cookfish=1;tx_(p.x,p.y-40,'+'+sl.m+' '+NM[sl.out],'#ffe066');sl.m=0;sl.out='';SF.click();ckRender()}
function ckBack(slot){const sl=stn(CKS).sl[slot];if(!sl||!sl.n)return;inv[sl.in]+=sl.n;sl.n=0;sl.in='';sl.p=0;ckRender()}
window.ckPut=ckPut;window.ckTake=ckTake;window.ckBack=ckBack;
window.ckAll=()=>{stn(CKS).sl.forEach((_,i)=>ckTake(i))};
function ckRender(){if($('pan').dataset.m=='ck')panel('ck')}
const ckSig=()=>CKS<0?'':JSON.stringify([stn(CKS).sl.map(a=>[a.in,a.n,a.out,a.m]),RECIPES.map(r=>inv[r.in]|0)]);
NP.ck=()=>{const i=CKS,inf=stnInfo(i),s=stn(i);let h='<div class="hd"><h3>Memasak · '+inf.n+'</h3><button onclick="panel(null)">Tutup</button></div><p class="sub">Seret bahan ke kotak masak (atau klik bahan). Masakan matang pelan-pelan dan tetap diproses walau panel ditutup.</p><div class="ckw"><div><h4>Bahan di tasmu</h4><div class="bag b3">';
 const ks=RECIPES.map(r=>r.in).filter(k=>inv[k]>0);ks.forEach(k=>h+=`<div class="it" data-drag="${k}" onclick="ckPut('${k}')" title="${NM[k]}"><i>${EM[k]}</i><b>${inv[k]}</b><u>${NM[k]}</u></div>`);
 for(let n=ks.length;n<6;n++)h+='<div class="it e"></div>';h+='</div>'+(ks.length?'':'<small>Belum ada bahan. Berburu, memancing, atau panen kebun dulu.</small>')+'<h4>Resep</h4><div class="rcp">'+RECIPES.map(r=>`<div><span>${r.n>1?r.n+'× ':''}${NM[r.in]}</span><span>${NM[r.out]} · ${r.t}s</span></div>`).join('')+'</div></div><div><h4>Kotak masak</h4>';
 s.sl.forEach((sl,n)=>{const r=RBY[sl.in],busy=r&&sl.n>=r.n;h+=`<div class="slotc ${busy?'busy':''}"><div class="sc-h">Kotak ${n+1}${busy?'<em>memasak</em>':''}</div><div class="sc-r"><div class="drop" data-slot="${n}" onclick="ckBack(${n})" title="Klik untuk mengembalikan bahan">${sl.in?`<i>${EM[sl.in]}</i><b>${sl.n}</b>`:'<small>Seret bahan ke sini</small>'}</div><span class="arr">›</span><div class="out ${sl.m?'rdy':''}" onclick="ckTake(${n})" title="Klik untuk mengambil">${sl.m?`<i>${EM[sl.out]}</i><b>${sl.m}</b>`:'<small>Hasil</small>'}</div></div><div class="pbar"><i id="ckp${n}" style="width:${r?Math.min(100,sl.p/r.t*100):0}%"></i></div><small id="ckt${n}">${busy?'Sisa '+mmss((r.t-sl.p)/inf.sp)+(sl.n>r.n?' · antre '+Math.floor(sl.n/r.n)+' porsi':''):sl.m?'Siap diambil':'Kosong'}</small></div>`});
 return h+'<button onclick="ckAll()">Ambil semua hasil</button></div></div>'};
function ckTick(){if($('pan').dataset.m!='ck'||CKS<0)return;const inf=stnInfo(CKS);stn(CKS).sl.forEach((sl,n)=>{const r=RBY[sl.in],busy=r&&sl.n>=r.n,b=$('ckp'+n),tt=$('ckt'+n);if(b)b.style.width=(busy?Math.min(100,sl.p/r.t*100):0)+'%';if(tt)tt.textContent=busy?'Sisa '+mmss((r.t-sl.p)/inf.sp)+(sl.n>r.n?' · antre '+Math.floor(sl.n/r.n)+' porsi':''):sl.m?'Siap diambil':'Kosong'})}
RECIPES.forEach(r=>{r.n=r.n||1});
// seret & lepas (pointer, jalan di mouse & layar sentuh)
let DRG=null,GH=null;
$('pan').addEventListener('pointerdown',e=>{const t_=e.target.closest&&e.target.closest('[data-drag]');if(!t_||(e.button>0))return;DRG={k:t_.dataset.drag,x:e.clientX,y:e.clientY,on:0}});
addEventListener('pointermove',e=>{if(!DRG)return;if(!DRG.on&&Math.hypot(e.clientX-DRG.x,e.clientY-DRG.y)>7){DRG.on=1;GH=document.createElement('div');GH.className='ghost';GH.textContent=EM[DRG.k];document.body.appendChild(GH)}if(DRG.on&&GH){GH.style.left=e.clientX+'px';GH.style.top=e.clientY+'px'}});
addEventListener('pointerup',e=>{if(!DRG)return;const d=DRG;DRG=null;if(GH){GH.remove();GH=null}if(d.on){ckDragT=Date.now();const el=document.elementFromPoint(e.clientX,e.clientY),sl=el&&el.closest&&el.closest('[data-slot]');if(sl)ckPut(d.k,+sl.dataset.slot)}});

// ---------- memancing ----------
const RAR=['Umum','Langka','Epik','Legendaris'],RCOL=['#ccc','#5aa0ff','#c07aff','#ffb020'],RK=['fishc','fishr','fishe','fishl'];
const SPEC={1:[['Teri Pantai','Kembung'],['Kerapu','Kakap Merah'],['Tuna Sirip Biru'],['Hiu Karang']],2:[['Mujair','Lele'],['Nila Merah','Gurame'],['Arwana Super Red'],['Koi Emas']]};
const FSH={st:0,t:0,bt:0,rar:0,bx:0,by:0,wk:1,pos:0,dir:1,ctr:.5,zw:.3,sp:1,hold:0,edge:0,ac:0,hp:0,to:0};
document.body.insertAdjacentHTML('beforeend','<div id="fb" class="f pn"><div id="fbt"></div><div id="fbr"><i id="fbz"></i><b id="fbm"></b></div></div>');
function rollRar(){const h=hr(),nt=(h<7||h>=17)?1.5:1,lk=1+Math.min(1,(ss.fishn||0)/60)*.6,w=[62,25*lk*(rain?1.3:1),10*lk*nt,3*lk*nt];let r=Math.random()*(w[0]+w[1]+w[2]+w[3]);for(let i=0;i<4;i++){if((r-=w[i])<0)return i}return 0}
function fishCast(){const w=waterAhead();if(!w){msg('Hadap air lalu tekan Spasi untuk memancing');return}Object.assign(FSH,{st:1,bx:w.x,by:w.y,wk:wkind(w.i),t:R(3,8)*(rain?.7:1),hp:p.hp,ac:.35});SF.cast();msg('Kail dilempar... tunggu ikan menyambar',2000)}
function fishStop(m){FSH.st=0;$('fb').style.display='none';if(m)msg(m,1800)}
function fishPress(){if(FSH.ac>0)return;FSH.ac=.3;if(FSH.st==2){const r=FSH.rar;FSH.st=3;FSH.pos=0;FSH.dir=1;FSH.sp=.8+r*.32;FSH.zw=[.36,.28,.2,.14][r];FSH.ctr=FSH.zw/2+.08+Math.random()*(.84-FSH.zw);FSH.to=6;SF.click();const z=$('fbz');z.style.left=(FSH.ctr-FSH.zw/2)*100+'%';z.style.width=FSH.zw*100+'%'}
 else if(FSH.st==3){const ok=Math.abs(FSH.pos-FSH.ctr)<=FSH.zw/2;if(ok)fishCatch();else fishStop('Ikan lepas! Tekan tepat di zona hijau');if(!ok)SF.err()}
 else if(FSH.st==1){fishStop('Kail ditarik')}}
function fishCatch(){const r=FSH.rar,sp=pick(SPEC[FSH.wk][r]);inv[RK[r]]++;st.fishc++;ss.fishn++;gainXp([5,12,28,80][r]);TF.fish=1;fishStop();const q={x:FSH.bx,y:FSH.by};burst(q.x,q.y,['#cfe8ff','#fff','#7ac0f0'],14,80);SF.fish();tx_(p.x,p.y-48,sp+' · '+RAR[r],RCOL[r]);msg((r>=3?'✨ ':'')+EM[RK[r]]+' '+sp+'\n'+RAR[r]+' · '+(FSH.wk==1?'ikan laut':'ikan danau'),r>=2?4200:2600)}
function fishUpd(dt){FSH.ac-=dt;if(!FSH.st)return;const mvk=keys.w||keys.a||keys.s||keys.d||keys.arrowup||keys.arrowdown||keys.arrowleft||keys.arrowright;
 if(mvk||p.hp<FSH.hp-1||p.dead||sleeping||build||DEMO){fishStop(mvk?'Pancing ditarik':'');return}FSH.hp=Math.max(FSH.hp,p.hp);
 if(FSH.st==1){FSH.t-=dt;if(FSH.t<=0){FSH.rar=rollRar();FSH.st=2;FSH.bt=1.2;SF.bite();SF.splash()}}
 else if(FSH.st==2){FSH.bt-=dt;if(FSH.bt<=0)fishStop('Ikan kabur: terlalu lambat')}
 else{FSH.pos+=FSH.dir*FSH.sp*dt;if(FSH.pos>=1){FSH.pos=1;FSH.dir=-1}if(FSH.pos<=0){FSH.pos=0;FSH.dir=1}FSH.to-=dt;if(FSH.to<=0)fishStop('Ikan lepas...')}
 const b=$('fb');b.style.display='block';const tt=$('fbt');tt.textContent=FSH.st==1?'Menunggu ikan...':FSH.st==2?'Ikan menyambar! Tekan Spasi / E sekarang':'Tarik saat penanda di zona hijau · '+RAR[FSH.rar];tt.style.color=FSH.st==3?RCOL[FSH.rar]:'';$('fbr').style.display=FSH.st==3?'block':'none';$('fbm').style.left=FSH.pos*100+'%'}
function fishDraw(){if(!FSH.st)return;const hx=p.x+DX[p.d]*9,hy=p.y-24,bob=Math.sin(t*3)*1.2+(FSH.st==2?Math.sin(t*40)*2.5+3:0);cx.strokeStyle='rgba(255,255,255,.85)';cx.lineWidth=1;cx.beginPath();cx.moveTo(hx,hy);cx.quadraticCurveTo((hx+FSH.bx)/2,Math.min(hy,FSH.by)-20,FSH.bx,FSH.by+bob);cx.stroke();cx.strokeStyle='rgba(255,255,255,.35)';cx.beginPath();cx.ellipse(FSH.bx,FSH.by+3,6+(t*10)%8,3+((t*10)%8)/3,0,0,7);cx.stroke();cx.fillStyle='#e23';cx.fillRect(FSH.bx-2,FSH.by-3+bob,5,4);cx.fillStyle='#fff';cx.fillRect(FSH.bx-2,FSH.by+1+bob,5,3);
 if(FSH.st==2){cx.font='bold 16px sans-serif';cx.textAlign='center';cx.fillStyle='#000';cx.fillText('!',FSH.bx+1,FSH.by-15);cx.fillStyle='#ffd24a';cx.fillText('!',FSH.bx,FSH.by-16)}}
const atk7=attack;attack=function(){if(FSH.st)return;if(FSH.edge&&inv.fishrod&&!build&&!DEMO&&!DLG&&!$('pan').dataset.m&&waterAhead()&&!en.some(e=>Math.hypot(e.x-p.x,e.y-p.y)<80)){fishCast();return}atk7()};

// ---------- perangkap hewan & hewan hidup kembali ----------
let TRAPS={};let anT=0;
function trapUpd(dt){OBJ.trap.forEach(i=>{const tr=TRAPS[i]||(TRAPS[i]={s:0});if(tr.s==2)return;const q=tcen(i);for(let k=an.length-1;k>=0;k--){const a=an[k],d=Math.hypot(a.x-q.x,a.y-q.y);
 if(tr.s==1&&d<150&&d>=20&&Math.hypot(a.x-p.x,a.y-p.y)>=110){a.tx=Math.sign(q.x-a.x);a.ty=Math.sign(q.y-a.y);a.w=.8}
 if(d<22&&Math.random()<dt*(tr.s==1?.9:.15)){tr.s=2;tr.loot=a.dr?3:1;tr.dr=a.dr?1:0;an.splice(k,1);SF.snap(q.x,q.y);burst(q.x,q.y-8,['#c9b4a0','#8a5a2c'],10,70);tx_(q.x,q.y-26,'Perangkap kena!','#fc8');ss.traps++;break}}});
 for(const k in TRAPS)if(o[k]!=25)delete TRAPS[k];
 anT-=dt;if(anT<=0){anT=22;if(an.length<230){for(let n=0;n<12;n++){const x=RI(5,N-6),y=RI(5,N-6),i=y*N+x;if(g[i]==2&&!o[i]&&!fl[i]&&Math.hypot(x*T-p.x,y*T-p.y)>520){const dr=Math.random()<.3;an.push({x:x*T+16,y:y*T+16,dr,hp:dr?24:5,d:0,ph:0,tx:0,ty:0,w:0,mv:0,fl:0});break}}}}}
function trapUse(i){const tr=TRAPS[i]||(TRAPS[i]={s:0});if(tr.s==2){inv.meat+=tr.loot;st.meat+=tr.loot;if(tr.dr){inv.fiber+=1;tx_(p.x,p.y-52,'+1 serat','#9d6')}tx_(p.x,p.y-40,'+'+tr.loot+' daging','#f99');gainXp(4);tr.s=0;tr.loot=0;SF.click();return}
 if(tr.s==1){msg('Perangkap sudah diberi umpan. Tunggu hewan lewat.');return}
 if(inv.berry>0){inv.berry--;tr.s=1;TF.trap=1;msg('Umpan dipasang. Hewan di sekitar akan mendekat');SF.click()}else msg('Beri umpan (1 buah beri) agar lebih sering kena',3000)}

// ---------- pasar: jual hasil, beli bibit ----------
const SELLP={carrot:3,potato:4,corn:5,wheat:3,meat:4,fishc:5,fishr:14,fishe:34,fishl:110,cooked:9,cfc:12,cfr:26,cfe:58,cfl:160,ccar:8,cpot:10,ccor:11,bread:14};
const BUYP={1:[['sdcar',6],['sdpot',8],['sdcor',10],['sdwhe',7],['fiber',4],['med',25]],2:[['iron',18],['stone',5],['wood',3],['bucket',20]]};
let MKV=1,MKT=0;
const mkM=()=>1+.05*tier(rep[MKV]);
const priceS=k=>Math.max(1,Math.round(SELLP[k]*mkM())),priceB=k=>{const b=BUYP[MKV].find(x=>x[0]==k);return Math.max(1,Math.round(b[1]*(2-mkM())))};
function openMk(i){MKV=i;MKT=0;TF['mk'+i]=1;panel('mk')}
NP.mk=()=>{const n=NPCS[MKV];let h='<div class="hd"><h3>Pasar · '+n.n+'</h3><button onclick="panel(null)">Tutup</button></div><div class="have"><span>Koin: '+(inv.coin|0)+'</span></div><div class="tabs2"><button class="'+(MKT?'':'on')+'" onclick="MKT=0;panel(\'mk\')">Jual</button><button class="'+(MKT?'on':'')+'" onclick="MKT=1;panel(\'mk\')">Beli</button></div>';
 if(!MKT){const ks=sortK(Object.keys(SELLP).filter(k=>inv[k]>0));if(!ks.length)h+='<p class="sub">Belum ada yang bisa dijual. Panen kebun, tangkap ikan, atau masak makanan.</p>';ks.forEach(k=>h+=`<div class="row mk"><span><i>${EM[k]}</i> ${NM[k]} <em>×${inv[k]}</em></span><span class="pr">${priceS(k)} koin</span><button onclick="mkSell('${k}',1)">Jual 1</button><button onclick="mkSell('${k}',${inv[k]})">Semua</button></div>`)}
 else BUYP[MKV].forEach(([k])=>{const c=priceB(k);h+=`<div class="row mk"><span><i>${EM[k]}</i> ${NM[k]} <em>punya ${inv[k]|0}</em></span><span class="pr">${c} koin</span><button ${inv.coin>=c?'':'disabled'} onclick="mkBuy('${k}',1)">Beli 1</button><button ${inv.coin>=c*5?'':'disabled'} onclick="mkBuy('${k}',5)">Beli 5</button></div>`});
 return h+'<small class="foot">Reputasi tinggi memberi harga lebih baik.</small>'};
window.mkSell=(k,n)=>{n=Math.min(n,inv[k]|0);if(n<=0)return;inv.coin+=priceS(k)*n;inv[k]-=n;ss.sold+=n;SF.coin();tx_(p.x,p.y-44,'+'+priceS(k)*n+' koin','#ffd24a');TF.sell=1;panel('mk')};
window.mkBuy=(k,n)=>{const c=priceB(k)*n;if(inv.coin<c){msg('Koin kurang');return}inv.coin-=c;inv[k]+=n;SF.coin();panel('mk')};

// ================= DESA PENYINTAS =================
const VLN=['Markas','Pondok','Dusun','Desa','Pemukiman'],vlevel=n=>n>=8?5:n>=5?4:n>=3?3:n>=1?2:1;
const ROLES={bebas:'Bebas',kayu:'Penebang',masak:'Juru Masak',jaga:'Penjaga',tani:'Petani',ikan:'Nelayan'};
const RDESC={bebas:'Berkeliling & mengobrol',kayu:'Menebang pohon, kayu ke peti',masak:'Memasak bahan dari peti',jaga:'Jaga malam, lawan zombie',tani:'Siram, panen & tanam ulang',ikan:'Memancing, ikan ke peti'};
const SD=[
 {nm:'Budi',role:'kayu',dx:15,dy:-14,need:'axe',area:'timur laut',pal:{s:'#c8946a',sh:'#8a6a2a',p:'#4a3a2a',h:'#2a1a10'},story:'Batang pohon besar menimpa kakinya. Ia butuh orang yang membawa kapak.'},
 {nm:'Wulan',role:'masak',dx:-6,dy:34,need:'food',area:'selatan',pal:{s:'#e0b088',sh:'#c04a6a',p:'#5a3a4a',h:'#1a1010'},story:'Tersesat dan sudah dua hari tak makan. Tubuhnya lemas, tak sanggup berjalan.'},
 {nm:'Ayu',role:'tani',dx:6,dy:-62,bio:1,need:'med',area:'utara (salju)',pal:{s:'#e8c0a0',sh:'#4a8aa8',p:'#3a3a5a',h:'#5a3a22'},story:'Kakinya terluka parah karena jatuh di es. Ia perlu perban.'},
 {nm:'Bima',role:'jaga',dx:62,dy:4,bio:2,need:'cact',area:'timur (gurun)',pal:{s:'#b8845a',sh:'#7a5a3a',p:'#3a3020',h:'#1a1208'},story:'Kehausan di tengah gurun. Getah kaktus bisa menyelamatkannya.'},
 {nm:'Joko',role:'ikan',dx:54,dy:38,coast:1,need:'wood',area:'pesisir tenggara',pal:{s:'#c8946a',sh:'#3a7a9a',p:'#4a4a3a',h:'#3a2a1a'},story:'Rakitnya hancur dihantam badai. Ia butuh 10 kayu untuk menyusunnya kembali.'},
 {nm:'Lestari',role:'masak',dx:-62,dy:2,bio:3,need:'cure',area:'barat (rawa)',pal:{s:'#e0b088',sh:'#6a9a4a',p:'#4a3a2a',h:'#2a1a22'},story:'Terperosok ke lumpur rawa beracun dan tak bisa bergerak. Hanya Penawar Racun yang bisa menolongnya.'},
 {nm:'Rahmat',role:'jaga',dx:-4,dy:58,bio:4,need:'guard',area:'selatan (hutan gelap)',pal:{s:'#c8946a',sh:'#8a2a2a',p:'#2a2a3a',h:'#1a1a1a'},story:'Dikepung zombie di tengah hutan gelap. Kalahkan mereka dulu.'},
 {nm:'Siti',role:'tani',dx:16,dy:70,bio:4,need:'guard',area:'selatan (hutan gelap)',pal:{s:'#e8c0a0',sh:'#a07a2a',p:'#3a4a3a',h:'#3a2218'},story:'Bersembunyi di balik pagar rusak sementara zombie berkeliaran di luar.'}];
const SITES=[],SITE_AT={};let REACH=null;
function reachInit(){REACH=new Uint8Array(N*N);const s=tileOf(HOME.x,HOME.y+30),q=[s];REACH[s]=1;while(q.length){const c=q.pop(),x=c%N,y=(c/N)|0;for(let k=0;k<4;k++){const nx=x+PDX[k],ny=y+PDY[k];if(!inMap(nx,ny))continue;const j=ny*N+nx;if(!REACH[j]&&g[j]){REACH[j]=1;q.push(j)}}}}
function siteSpot(tx,ty){for(let r=0;r<16;r++)for(let dy=-r;dy<=r;dy++)for(let dx=-r;dx<=r;dx++){if(Math.max(Math.abs(dx),Math.abs(dy))!=r)continue;const x=tx+dx,y=ty+dy;if(x<3||y<3||x>N-4||y>N-4)continue;let ok=1;for(let yy=-1;yy<=1&&ok;yy++)for(let xx=-1;xx<=1;xx++){const j=(y+yy)*N+x+xx;if(g[j]!=2||!REACH[j]||fl[j]){ok=0;break}}if(ok)return y*N+x}return -1}
let RB=null;function reachB(){RB=new Uint8Array(N*N);const s0=tileOf(HOME.x,HOME.y+30),q=[s0];RB[s0]=1;while(q.length){const c=q.pop(),x=c%N,y=(c/N)|0;for(let k=0;k<4;k++){const nx=x+PDX[k],ny=y+PDY[k];if(!inMap(nx,ny))continue;const j=ny*N+nx;if(!RB[j]&&(g[j]||rv[j])){RB[j]=1;q.push(j)}}}}
function siteSpotB(tx,ty,bio,coast){if(!RB)reachB();for(let r=0;r<34;r++)for(let dy=-r;dy<=r;dy++)for(let dx=-r;dx<=r;dx++){if(Math.max(Math.abs(dx),Math.abs(dy))!=r)continue;const x=tx+dx,y=ty+dy;if(x<8||y<8||x>N-9||y>N-9)continue;let ok=1;for(let yy=-2;yy<=2&&ok;yy++)for(let xx=-2;xx<=2;xx++){const j=(y+yy)*N+x+xx;if(g[j]!=2||!RB[j]||fl[j]||(bio&&bm[j]!=bio)){ok=0;break}}if(ok&&coast){ok=0;for(let yy=-5;yy<=5&&!ok;yy++)for(let xx=-5;xx<=5;xx++){const j=(y+yy)*N+x+xx;if(!g[j]){ok=1;break}}}if(ok)return y*N+x}return -1}
reachInit();
SD.forEach((d,n)=>{let i=(d.bio||d.coast)?siteSpotB(C+d.dx,C+d.dy,d.bio,d.coast):-1;if(i<0)i=siteSpot(C+d.dx,C+d.dy);if(i<0)return;const s={...d,id:n,i,cx:(i%N)*T+16,cy:Math.floor(i/N)*T+16,st:0,gs:0,gl:[],found:0};SITES.push(s);SITE_AT[i]=s});
function placeSites(){for(let q=0;q<N*N;q++)if(o[q]==27&&!SITE_AT[q]){o[q]=0;oh[q]=0}SITES.forEach(s=>{if(s.st){if(o[s.i]==27){o[s.i]=0;oh[s.i]=0}return}const x0=s.i%N,y0=(s.i/N)|0;for(let yy=-1;yy<=1;yy++)for(let xx=-1;xx<=1;xx++){const j=(y0+yy)*N+x0+xx;if(o[j]&&o[j]<=5||o[j]==16){o[j]=0;oh[j]=0}}o[s.i]=27;oh[s.i]=99})}
placeSites();

// ---------- kebutuhan penyelamatan ----------
const COOKED=['cooked','cfc','cfr','cfe','cfl','ccar','cpot','ccor','bread'];
function needInfo(s){const n=s.need;let ok=0,txt='',pay=()=>{};
 if(n=='axe'){ok=!!inv.axe;txt='Kapak (alat, tidak habis)'}
 else if(n=='food'){const c=COOKED.find(k=>inv[k]>0);ok=inv.berry>=4||!!c;txt='1 masakan matang atau 4 buah beri';pay=()=>{const c2=COOKED.find(k=>inv[k]>0);if(c2)inv[c2]--;else inv.berry-=4}}
 else if(n=='med'){ok=inv.med>=1;txt='1 Perban';pay=()=>inv.med--}
 else if(n=='wood'){ok=inv.wood>=10;txt='10 Kayu';pay=()=>inv.wood-=10}
 else if(n=='cact'){ok=inv.cact>=2;txt='2 Getah Kaktus (dari kaktus di gurun)';pay=()=>inv.cact-=2}
 else if(n=='cure'){ok=inv.cure>=1;txt='1 Penawar Racun (Craft: lumut rawa + serat)';pay=()=>inv.cure--}
 else{const alive=s.gl.filter(e=>e.hp>0).length;ok=s.gs&&alive==0;txt=s.gs?(alive?'Kalahkan '+alive+' zombie penjaga':'Zombie penjaga sudah dikalahkan'):'Dekati lokasi: zombie penjaga akan muncul'}
 return{ok,txt,pay}}
let RSI=-1;
NP.rs=()=>{const s=SITES[RSI];if(!s)return'';const ni=needInfo(s);return`<div class="hd"><h3>${s.nm} butuh bantuan</h3><button onclick="panel(null)">Tutup</button></div><p class="sub">${s.story}</p><div class="row ${ni.ok?'':'dn'}"><b>Syarat menolong</b><small>${ni.ok?'✔ ':'✖ '}${ni.txt}</small></div><p class="sub">Keahlian: <b>${ROLES[s.role]}</b> · Asal: ${s.area}</p><button ${ni.ok?'':'disabled'} onclick="rescue(${RSI})">Selamatkan &amp; ajak ke markas</button>`};
window.rescue=si=>{const s=SITES[si];if(!s||s.st)return;const ni=needInfo(s);if(!ni.ok){SF.err();return}ni.pay();s.st=1;o[s.i]=0;oh[s.i]=0;pm(s.i%N,(s.i/N)|0);const v=mkVil(s);v.x=s.cx;v.y=s.cy+22;VIL.push(v);v.hr=hutSpot();v.hf=hutFront(v.hr);v.wp=rt(v,[v.hf||{x:HOME.x,y:HOME.y+90}]);burst(s.cx,s.cy-10,['#ffe066','#fff','#9d6'],20,90);SF.join();TF.rescue=1;gainXp(40);addRep(0,3);panel(null);
 msg('🏡 '+s.nm+' bergabung ke desa!\nIa berjalan menuju markasmu · keahlian '+ROLES[s.role],4500);popChanged()};

// ---------- warga ----------
const VIL=[],PRODS={wood:0,cook:0,fish:0,harv:0};let VSEL=0;
function mkVil(s){const v={sid:s.id,name:s.nm,role:'bebas',talent:s.role,pal:s.pal,x:s.cx,y:s.cy,d:0,ph:0,mv:0,st:'travel',wp:[],w:R(1,3),ac:'',at:0,wv:0,k:10+s.id,hut:-1,hr:-1,hf:null,bub:'',bt:0,gc:R(15,40),cd:0,atk:0,tg:null,fe:0};NPAL.set(v.pal,v);return v}
const HSLOT=[[-6,5],[3,5],[-9,8],[-3,8],[3,9],[-6,11],[0,12],[-12,10],[6,11],[-9,13],[-3,14],[3,14]];
const hutFront=i=>i>=0?{x:(i%N)*T+16,y:(Math.floor(i/N)+1)*T+12}:null;
const spotOk=i=>{if(!inMap(i%N,(i/N)|0))return 0;const x=i%N,y=(i/N)|0;return(g[i]==2||g[i]==3)&&!fl[i]&&(!o[i]||o[i]<=5)&&!isNpcHouse(i)&&REACH[i]&&!VIL.some(v=>v.hr==i)};
function hutSpot(){for(const[dx,dy]of HSLOT){const i=(C+dy)*N+C+dx;if(spotOk(i))return i}for(let r=3;r<16;r++)for(let a=0;a<24;a++){const x=C+Math.round(Math.cos(a/24*6.283)*r),y=C+8+Math.round(Math.sin(a/24*6.283)*r),i=y*N+x;if(inMap(x,y)&&spotOk(i)&&!o[i])return i}return -1}
function placeHut(v){let i=v.hr;if(i<0||!spotOk2(i))i=hutSpot();if(i<0)return;o[i]=28;oh[i]=HP[28];v.hut=i;v.hr=i;v.hf=hutFront(i);pm(i%N,(i/N)|0);const q=tcen(i);burst(q.x,q.y-6,['#c9a24a','#8a5a2c','#ddd'],16,80);SF.build(28)}
const spotOk2=i=>(g[i]==2||g[i]==3)&&!fl[i]&&(!o[i]||o[i]<=5||o[i]==28);
let VLG={lv:1,d:{}};
function decorAt(k,dx,dy,key,nm){if(VLG.d[key])return;for(let r=0;r<5;r++)for(let yy=-r;yy<=r;yy++)for(let xx=-r;xx<=r;xx++){if(Math.max(Math.abs(xx),Math.abs(yy))!=r)continue;const x=C+dx+xx,y=C+dy+yy,i=y*N+x;if(inMap(x,y)&&spotOk(i)&&!HSLOT.some(([a,b])=>a==dx+xx&&b==dy+yy)){o[i]=k;oh[i]=HP[k];pm(x,y);VLG.d[key]=i;const q=tcen(i);burst(q.x,q.y-8,['#ddd','#c9a24a'],14,80);SF.build(k);msg('🏘 Desa berkembang: '+nm+' dibangun',3600);return}}}
function popChanged(){const n=VIL.length,lv=vlevel(n);V7S.pop=n;if(lv>VLG.lv){VLG.lv=lv;SF.up();gainXp(30*lv);msg('🏘 Markas naik menjadi '+VLN[lv-1]+'!\nTingkat '+lv+' · produksi warga +'+(lv-1)*10+'%',5000)}
 if(lv>=3)decorAt(K_WELL,0,8,'well','Sumur Desa');if(lv>=4){decorAt(K_STOVE,-2,6,'stove','Tungku Dapur Desa');decorAt(K_BARN,-10,5,'barn','Lumbung')}if(lv>=5)decorAt(K_HALL,0,15,'hall','Balai Desa')}
const vmul=()=>1+.1*(VLG.lv-1);
const nearVil=r=>{let b=null,bd=r||52;VIL.forEach(v=>{if(v.st=='in'||v.st=='travel')return;const d=Math.hypot(v.x-p.x,v.y-p.y);if(d<bd){bd=d;b=v}});return b};

// pergerakan
function vWalk(v,dt,spd){if(!v.wp.length){v.mv=0;return 0}[v,v.wp[0],v.wp[1]].forEach(q=>{if(!q)return;const i=tileAt(q);if(o[i]==8&&Math.hypot((i%N)*T+16-v.x,Math.floor(i/N)*T+22-v.y)<52)openDoor(i,2)});const q=v.wp[0],dx=q.x-v.x,dy=q.y-v.y,l=Math.hypot(dx,dy);if(l<4){v.wp.shift();v.mv=0;return v.wp.length?1:2}const sp=spd*dt,m=mv(v,dx/l*sp,dy/l*sp,5);v.mv=1;v.ph+=sp*.2;v.d=Math.abs(dx)>Math.abs(dy)?(dx<0?2:3):(dy<0?1:0);if(!m){v.sk=(v.sk||0)+dt;if(v.sk>.7)stuck(v,q)}else v.sk=0;return 1}
const faceTo=(v,x,y)=>{const dx=x-v.x,dy=y-v.y;v.d=Math.abs(dx)>Math.abs(dy)?(dx<0?2:3):(dy<0?1:0)};
const enemyNear=(x,y,r)=>{let b=null,bd=r;en.forEach(e=>{if(e.hp<=0)return;const d=Math.hypot(e.x-x,e.y-y);if(d<bd){bd=d;b=e}});return b};
function restV(v){const h=hr();if(v.role=='jaga')return(h>=7.5&&h<16.5)&&!enemyNear(HOME.x,HOME.y,420);return h>=19||h<6.5||rain}
function standNear(i,pref){let best=null,bd=1e9;for(const[dx,dy]of[[0,1],[0,-1],[-1,0],[1,0]]){const x=(i%N)+dx,y=((i/N)|0)+dy;if(!inMap(x,y)||!walk(x,y))continue;const d=Math.hypot(x*T+16-pref.x,y*T+16-pref.y);if(d<bd){bd=d;best={x:x*T+16,y:y*T+20}}}return best}
const GW={l:16,c:'#b0b0b8'};
const LINES={kayu:['Kayu bakar harus cukup malam ini.','Pohon di sini kokoh-kokoh.','Kapak ini setia menemaniku.'],masak:['Aroma masakan menenangkan, ya.','Bahan apa lagi hari ini?','Jangan sampai gosong!'],jaga:['Malam ini kujaga markas.','Zombie tak akan lewat di sini.','Aku siap berjaga.'],tani:['Tanaman butuh air tiap hari.','Panen kali ini bagus.','Tanah di sini subur.'],ikan:['Ikan-ikan sedang rajin hari ini.','Sabar, kunci memancing.','Semoga dapat yang besar.'],bebas:['Terima kasih sudah menyelamatkanku.','Beri aku tugas, ya!','Desa ini mulai ramai.']};
const vsay=(v,s,sec=3.2)=>{v.bub=s;v.bt=sec};
function vilUpd(dt){VIL.forEach(v=>{v.bt-=dt;v.at-=dt;v.wv-=dt;v.cd-=dt;if(v.atk>0){v.atk+=dt;if(v.atk>.28)v.atk=0}
 if(v.st=='travel'){const r=vWalk(v,dt,62);if(r==2||(!v.wp.length&&Math.hypot(v.x-(v.hf?v.hf.x:HOME.x),v.y-(v.hf?v.hf.y:HOME.y+90))<30)||(r==0)){placeHut(v);v.st='out';v.w=2;if(v.hut>=0)msg('🏠 '+v.name+' membangun pondok di desa',3000);vsay(v,'Akhirnya sampai! Terima kasih!',4)}return}
 const rest=restV(v);
 if(v.st=='in'){if(!rest){v.st='out';v.wp=[];if(v.hf){v.x=v.hf.x;v.y=v.hf.y}v.w=R(.5,2)}return}
 if(v.st=='goin'){const r=vWalk(v,dt,v.run?66:48);if(r!=1){v.st='in';v.wp=[];v.at=0;v.ac=''}return}
 if(rest){if(v.hf&&v.hut>=0){v.st='goin';v.ac='';v.at=0;v.tg=null;v.wp=rt(v,[v.hf]);v.run=rain?1:0;if(!v.wp.length){v.st='in'}}else{v.mv=0}return}
 if(v.role=='jaga'&&vGuard(v,dt))return;
 if(v.wp.length){const r=vWalk(v,dt,v.run?66:46);if(r==2){v.run=0;vArrive(v)}return}
 v.mv=0;if(v.ac){vWork(v,dt);return}
 v.w-=dt;if(v.w>0)return;vPick(v)});
 chatTick(dt)}
function chatTick(dt){VIL.forEach(v=>{if(v.st=='in'||v.st=='travel')return;v.gc-=dt;if(v.gc<=0&&Math.hypot(v.x-p.x,v.y-p.y)<220&&v.bt<=0){v.gc=R(30,70);vsay(v,pick(LINES[v.role]||LINES.bebas),3.4)}})}
function vGuard(v,dt){const e=enemyNear(v.x,v.y,270)||enemyNear(HOME.x,HOME.y,360);if(!e){if(v.fe){v.fe=0;v.wp=[]}return 0}v.fe=1;v.ac='';const dx=e.x-v.x,dy=e.y-v.y,l=Math.hypot(dx,dy)||1;
 if(l>26){v.wp=[];const sp=80*dt;mv(v,dx/l*sp,dy/l*sp,5);v.mv=1;v.ph+=sp*.2;v.d=Math.abs(dx)>Math.abs(dy)?(dx<0?2:3):(dy<0?1:0)}
 else{v.mv=0;faceTo(v,e.x,e.y);if(v.cd<=0){v.cd=1;v.atk=.001;const dm=Math.round(9*vmul()*(v.talent=='jaga'?1.3:1));e.hp-=dm;e.fl=.12;tx_(e.x,e.y-34,'-'+dm,'#9df');SF.hit(e.x,e.y,0);fx(e.x,e.y-14,'#fff',3)}}return 1}
function vPick(v){const r=v.role;v.w=R(1.5,4);v.tg=null;
 if(r=='kayu'){const L=OBJ.tree;if(!L.length)return;let best=null,bd=1e9;for(let n=0;n<10;n++){const i=L[RI(0,L.length-1)],q=tcen(i),d=Math.hypot(q.x-v.x,q.y-v.y);if(d<bd){bd=d;best=i}}const sp=standNear(best,v);if(!sp)return;v.tg={k:'tree',i:best};v.wp=rt(v,[sp]);if(!v.wp.length&&Math.hypot(sp.x-v.x,sp.y-v.y)>8)v.tg=null}
 else if(r=='masak'){const L=OBJ.stv.filter(i=>Math.hypot((i%N)-C,((i/N)|0)-C)<25);if(!L.length)return;const i=L.sort((a,b)=>Math.hypot(tcen(a).x-v.x,tcen(a).y-v.y)-Math.hypot(tcen(b).x-v.x,tcen(b).y-v.y)).find(i=>{const s=stn(i);return s.sl.some(a=>a.m>0)||(s.sl.some(a=>!a.n&&!a.m)&&RECIPES.some(r=>chestInv[r.in]>=r.n))});if(i==null)return;const sp=standNear(i,v);if(!sp)return;v.tg={k:'stove',i};v.wp=rt(v,[sp])}
 else if(r=='tani'){let best=null,bd=1e9,act='';const seeds=CK.find(c=>chestInv[CROP[c].s]>0);OBJ.plot.forEach(i=>{const f=FARM[i],q=tcen(i),d=Math.hypot(q.x-v.x,q.y-v.y);let a='';if(f&&f.c){if(cropStage(f)>=4)a='harvest';else if(!f.w)a='water'}else if(seeds)a='plant';if(a&&d<bd){bd=d;best=i;act=a}});if(best==null)return;const q=tcen(best);v.tg={k:'plot',i:best,a:act};v.wp=rt(v,[{x:q.x,y:q.y+4}])}
 else if(r=='ikan'){if(!SHORE.length)shoreInit();if(!SHORE.length)return;const s=pick(SHORE.slice(0,Math.min(20,SHORE.length)));v.tg={k:'shore',s};v.wp=rt(v,[{x:s.x,y:s.y}])}
 else if(r=='jaga'){const a=R(0,6.28),rr=R(110,170);v.wp=rt(v,[{x:HOME.x+Math.cos(a)*rr,y:HOME.y+70+Math.sin(a)*rr*.7}]);v.w=R(3,7)}
 else{v.wp=rt(v,[{x:HOME.x+R(-150,150),y:HOME.y+R(70,260)}]);v.w=R(3,8)}}
let SHORE=[];
function shoreInit(){const L=[];for(let y=C-35;y<=C+35;y++)for(let x=C-35;x<=C+35;x++){const i=y*N+x;if(!inMap(x,y)||!g[i]||o[i]||fl[i]||!REACH[i])continue;for(const[dx,dy]of[[0,-1],[0,1],[-1,0],[1,0]]){const j=(y+dy)*N+x+dx;if(inMap(x+dx,y+dy)&&!g[j]){L.push({x:x*T+16,y:y*T+20,wx:(x+dx)*T+16,wy:(y+dy)*T+16,wi:j,d:Math.hypot(x-C,y-C-5)});break}}}SHORE=L.sort((a,b)=>a.d-b.d)}
function vArrive(v){const tg=v.tg;if(!tg)return;
 if(tg.k=='tree'){const q=tcen(tg.i);if(o[tg.i]!=1){v.tg=null;return}faceTo(v,q.x,q.y);v.ac='chop';v.at=R(6,9);v.cs=0}
 else if(tg.k=='stove'){if(o[tg.i]!=10&&o[tg.i]!=24){v.tg=null;return}const q=tcen(tg.i);faceTo(v,q.x,q.y);v.ac='sweep';v.at=3}
 else if(tg.k=='plot'){const q=tcen(tg.i);v.ac=tg.a;v.at=tg.a=='harvest'?2:2.5;v.d=0}
 else if(tg.k=='shore'){faceTo(v,tg.s.wx,tg.s.wy);v.ac='fish';v.at=R(14,24)/(v.talent=='ikan'?1.3:1)}}
function vWork(v,dt){const tg=v.tg;if(!tg){v.at=0;v.ac='';return}
 if(v.ac=='chop'){const sx=(t*3.2)|0;if(sx!=v.cs){v.cs=sx;const q=tcen(tg.i);SF.chop(q.x,q.y);fx(q.x,q.y-4,'#c89458',3);HM.set(tg.i,{s:.3,b:2})}}
 if(v.at<=0)vDone(v)}
function vDone(v){const tg=v.tg;v.ac='';v.tg=null;v.w=R(1,3);if(!tg)return;const f=vmul();
 if(tg.k=='tree'){if(o[tg.i]!=1)return;const n=Math.round(RI(2,4)*f*(v.talent=='kayu'?1.25:1));chestInv.wood+=n;PRODS.wood+=n;const q=tcen(tg.i);tx_(q.x,q.y-34,'+'+n+' kayu','#e8b46a');if(Math.random()<.12){o[tg.i]=0;oh[tg.i]=0;pm(tg.i%N,(tg.i/N)|0);burst(q.x,q.y-10,['#4aae40','#7a5230'],14,90);SF.fall(q.x,q.y)}}
 else if(tg.k=='stove'){if(o[tg.i]!=10&&o[tg.i]!=24)return;const s=stn(tg.i),q=tcen(tg.i);let got=0;s.sl.forEach(sl=>{if(sl.m>0){chestInv[sl.out]+=sl.m;got+=sl.m;PRODS.cook+=sl.m;sl.m=0;sl.out=''}});
  const order=RECIPES.slice().sort((a,b)=>(SELLP[b.out]||0)-(SELLP[a.out]||0));s.sl.forEach(sl=>{if(sl.n||sl.m)return;const r=order.find(r=>chestInv[r.in]>=r.n);if(!r)return;const n=Math.min(chestInv[r.in],v.talent=='masak'?6:5),u=Math.floor(n/r.n)*r.n;if(u<r.n)return;chestInv[r.in]-=u;sl.in=r.in;sl.n=u;sl.p=0});if(got)tx_(q.x,q.y-40,'+'+got+' masakan','#ffe066')}
 else if(tg.k=='plot'){const i=tg.i,q=tcen(i);if(tg.a=='harvest'){if(harvestPlot(i,1))PRODS.harv++}else if(tg.a=='water')waterPlot(i,'vil');else{const c=CK.find(c=>chestInv[CROP[c].s]>0);if(c&&o[i]==23&&!(FARM[i]&&FARM[i].c)){chestInv[CROP[c].s]--;FARM[i]={c,g:0,w:rain?1:0,dry:0};SF.plant();burst(q.x,q.y,['#6a4526','#4a8a3a'],6,40)}}}
 else if(tg.k=='shore'){const r=Math.random()*(70+22+7+1),rar=r<70?0:r<92?1:r<99?2:3,wk=wkind(tg.s.wi);if(Math.random()<.85){chestInv[RK[rar]]++;PRODS.fish++;tx_(v.x,v.y-44,EM[RK[rar]]+' '+RAR[rar],RCOL[rar]);SF.splash()}}}
function vilPush(L){VIL.forEach(v=>{if(v.st=='in')return;L.push({y:v.y,f:()=>{ch(v.x,v.y,v.d,v.ph,v.mv,v.pal,1,v.atk,v.role=='jaga'?GW:null);vilExtra(v);cx.textAlign='center';cx.font='bold 10px sans-serif';cx.fillStyle='#000';cx.fillText(v.name,v.x+1,v.y-47);cx.fillStyle='#bfe8a8';cx.fillText(v.name,v.x,v.y-48)}})})}
function vilExtra(v){const a=v.ac;if(a=='fish'){const bx=v.x+(v.d==2?-26:v.d==3?26:0),by=v.y-(v.d==1?26:v.d==0?-18:6);cx.strokeStyle='rgba(255,255,255,.8)';cx.lineWidth=1;cx.beginPath();cx.moveTo(v.x+(v.d==2?-8:8),v.y-22);cx.lineTo(bx,by);cx.stroke();cx.fillStyle='#e23';cx.fillRect(bx-2,by+Math.sin(t*3)*1.5,4,4)}
 else if(a=='water'||a=='plant'){cx.fillStyle='#6cf';for(let n=0;n<3;n++)cx.fillRect(v.x+6+n*3,v.y-12+((t*30+n*7)%14),2,3)}
 else if(a=='harvest'){cx.font='11px sans-serif';cx.fillText('🧺',v.x,v.y-38-Math.abs(Math.sin(t*8))*3)}}
function vilBubbles(){VIL.forEach(v=>{if(v.bt<=0||v.st=='in')return;const s=v.bub,q=s.length>26?s.lastIndexOf(' ',26):-1,ls=q>0?[s.slice(0,q),s.slice(q+1)]:[s];cx.font='bold 10px sans-serif';const w=Math.max(...ls.map(l=>cx.measureText(l).width))+14,hh=ls.length*12+8,x=v.x-w/2,y=v.y-74-hh+Math.sin(t*3)*1.2;cx.globalAlpha=Math.min(1,v.bt*2);cx.fillStyle='rgba(255,250,235,.95)';cx.fillRect(x,y,w,hh);cx.fillRect(v.x-4,y+hh,8,4);cx.fillStyle='#2a1608';cx.textAlign='center';ls.forEach((l,j)=>cx.fillText(l,v.x,y+13+j*12));cx.globalAlpha=1})}
// ---------- lokasi penyintas: gambar & penjaga ----------
const NEEDI={axe:'🪓',food:'🍖',med:'🩹',wood:'🪵',cact:'🌵',cure:'🧪',guard:'⚔'};
const TKS={
Budi:[[0,'Aduh... Tolong! Tolong aku!'],[-1,'Tenang, aku di sini. Apa yang terjadi?'],[0,'Pohon besar ini roboh menimpa kakiku. Aku tak sanggup menggesernya sendirian.'],[0,'Kalau kamu membawa kapak, batangnya bisa dipotong.']],
Wulan:[[0,'Tolong... aku lemas sekali.'],[-1,'Kamu kenapa? Ada yang terluka?'],[0,'Aku tersesat dan sudah dua hari tidak makan apa pun.'],[0,'Sedikit makanan saja sudah cukup membuatku kuat berjalan lagi.']],
Ayu:[[0,'Aww... Tolong! Hati-hati, esnya licin!'],[-1,'Kakimu berdarah! Apa yang terjadi?'],[0,'Aku terpeleset di es dan kakiku terluka parah. Aku tak bisa berdiri.'],[0,'Lukanya harus dibalut dulu supaya aku bisa ikut denganmu.']],
Bima:[[0,'Air... tolong... tenggorokanku kering sekali.'],[-1,'Bertahanlah! Sudah berapa lama kamu di sini?'],[0,'Bekalku habis di tengah gurun. Mataharinya hampir membunuhku.'],[0,'Kata orang tua, getah kaktus gurun bisa menyelamatkan orang yang kehausan.']],
Joko:[[0,'Hei! Tolong! Di sini!'],[-1,'Itu rakitmu? Hancur begitu...'],[0,'Dihantam badai semalam. Papannya berserakan, talinya putus semua.'],[0,'Aku bisa menyusunnya lagi kalau ada kayu yang cukup.']],
Lestari:[[0,'Tolong... aku tak bisa bergerak!'],[-1,'Kamu terjebak di lumpur? Tahan, jangan banyak bergerak!'],[0,'Aku terperosok ke lumpur rawa. Uapnya beracun, kepalaku pusing sekali.'],[0,'Tubuhku makin lemah. Racunnya harus dinetralkan dulu.']],
Rahmat:[[0,'Tolong! Mereka terlalu banyak!'],[-1,'Zombie-zombie itu mengepungmu?'],[0,'Sudah semalaman aku bertahan di sini. Tenagaku hampir habis.'],[0,'Singkirkan mereka dulu, baru aku berani keluar.']],
Siti:[[0,'Ssst... tolong aku. Jangan berisik.'],[-1,'Kamu bersembunyi di sini?'],[0,'Pagar ini sudah rusak, tapi cuma ini yang melindungiku dari zombie di luar.'],[0,'Kalau mereka sudah pergi, aku bisa ikut denganmu.']]};
function siteTalk(s,after){const k='s_'+s.nm;if(!CAST[k])CAST[k]={n:s.nm,pal:s.pal};if(s.talked||!TKS[s.nm]){after();return}s.talked=1;say(TKS[s.nm].map(([w,x])=>[w===0?k:-1,x]),{end:after})}
function drawSite(s,i,ox,oy,px){const b=oy+46,c=ox+20,n=s.need,tm=t,siti=s.nm=='Siti';
 const ddx=p.x-s.cx,ddy=p.y-s.cy,dist=Math.hypot(ddx,ddy),near=dist<300,fd=!near?0:Math.abs(ddx)>Math.abs(ddy)?(ddx<0?2:3):(ddy<0?1:0);
 const F=(x,y,w,h,col)=>{cx.fillStyle=col;cx.fillRect(Math.round(x),Math.round(y),w,h)};
 const E=(x,y,rx,ry,col,a)=>{cx.fillStyle=col;cx.beginPath();cx.ellipse(x,y,rx,ry,a||0,0,7);cx.fill()};
 const TR=(x,y,w,h,col)=>{cx.fillStyle=col;cx.beginPath();cx.moveTo(x,y);cx.lineTo(x+w/2,y-h);cx.lineTo(x+w,y);cx.closePath();cx.fill()};
 const G=(y0,y1,st)=>{const g=cx.createLinearGradient(0,y0,0,y1);st.forEach(([o,k])=>g.addColorStop(o,k));return g};
 const LN=(pts,col,w)=>{cx.strokeStyle=col;cx.lineWidth=w||1;cx.beginPath();pts.forEach(([x,y],k)=>k?cx.lineTo(x,y):cx.moveTo(x,y));cx.stroke()};
 const PL=(x,y,w,a,h)=>{h=h||4;cx.save();cx.translate(x,y);cx.rotate(a);F(-w/2,-h/2,w,h,G(-h/2,h/2,[[0,'#b0803f'],[.5,'#8a5e30'],[1,'#523418']]));F(-w/2+3,0,w-8,1,'rgba(50,28,10,.45)');F(-w/2+2,-1,2,2,'#2a2a2a');F(w/2-4,-1,2,2,'#2a2a2a');F(-w/2-1,-h/2+1,2,2,'#6a4522');F(w/2-1,h/2-2,2,2,'#6a4522');cx.restore()};
 // keringat menetes
 const SW=(dx,dy,k)=>{const ph=(tm*1.2+k)%1,y=b+dy+ph*18;cx.globalAlpha=(1-ph)*.95;cx.fillStyle='#d6eeff';cx.beginPath();cx.arc(c+dx,y,1.7,0,7);cx.fill();TR(c+dx-1.7,y-.6,3.4,4,'#d6eeff');cx.globalAlpha=1};
 // kepulan debu
 const DP=(x,y,k,col)=>{const ph=(tm*.55+k)%1;cx.globalAlpha=(1-ph)*.5;E(x+ph*8,y-ph*12,2+ph*6,1.5+ph*4,col);cx.globalAlpha=1};
 cx.save();
 // ================= latar =================
 if(n=='axe'){E(c,b-6,28,8,'rgba(40,25,10,.45)');E(c+22,b-4,7,2.4,'#6a4a2a');E(c-20,b-3,4,1.6,'#5a3a1e');for(let k=0;k<4;k++)E(c-30+k*19,b-2+(k%2)*2,3,1.3,k%2?'#8a6a2a':'#a8842e',k)}
 else if(n=='food'){E(c,b-6,20,6,'rgba(50,35,15,.4)');E(c,b-5,26,8,'#9a845a');for(let k=0;k<9;k++){const x=c-24+k*6;LN([[x,b-3],[x+(k%2?2:-2),b-12-k%3*3]],k%2?'#a89a4a':'#8a7a32',1)}LN([[c-18,b-5],[c-10,b-8],[c-6,b-3]],'#6a5632',1)}
 else if(n=='med'){E(c,b-6,28,10,'#9cc4dc');E(c,b-7,23,8,G(b-15,b,[[0,'#f4fbff'],[1,'#b8dcee']]));LN([[c+8,b-5],[c-4,b-9],[c-14,b-7],[c-24,b-10]],'#6a9ab8',1);LN([[c-4,b-9],[c-8,b-3]],'#6a9ab8',1);LN([[c+8,b-5],[c+18,b-9],[c+25,b-6]],'#6a9ab8',1);F(c-16,b-11,10,1,'rgba(255,255,255,.8)');for(let k=0;k<7;k++){const ph=(tm*.35+k*.143)%1;cx.globalAlpha=.9;F(c-30+k*9+Math.sin(tm+k)*3,b-60+ph*56,2,2,'#fff')}cx.globalAlpha=1}
 else if(n=='cact'){E(c,b-6,30,10,'#c9a566');E(c,b-7,25,8,G(b-15,b,[[0,'#ecd49c'],[1,'#c8a462']]));[[[c-24,b-5],[c-14,b-9],[c-9,b-4],[c-1,b-8]],[[c-9,b-4],[c-12,b+1]],[[c+6,b-9],[c+13,b-4],[c+24,b-8],[c+27,b-4]],[[c+13,b-4],[c+10,b+1]]].forEach(l=>LN(l,'#8a6a32',1));const bx=c+Math.cos(tm*.7)*34,by=b-2+Math.sin(tm*.7)*3;E(bx,by,6,1.8,'rgba(0,0,0,.22)');E(bx-5,by,4,1.2,'rgba(0,0,0,.22)',-.4);E(bx+5,by,4,1.2,'rgba(0,0,0,.22)',.4)}
 else if(n=='cure'){E(c,b-8,30,12,'#25230f');E(c,b-9,26,10,G(b-20,b,[[0,'#4a4628'],[1,'#2a2812']]));E(c-12,b-12,7,2,'#5e5a30');E(c+14,b-7,6,1.8,'#55512a');for(let k=0;k<2;k++){const ph=(tm*.5+k*.5)%1;cx.globalAlpha=1-ph;cx.strokeStyle='#6a6a38';cx.lineWidth=1;cx.beginPath();cx.ellipse(c,b-13,12+ph*16,3+ph*5,0,0,7);cx.stroke();cx.globalAlpha=1}
  [[-28,26],[-34,32],[30,28],[36,22]].forEach(([dx,h],k)=>{LN([[c+dx,b-6],[c+dx+(k%2?2:-2),b-6-h]],'#4a5c2a',1.5);if(k%2==0){F(c+dx-1,b-6-h-5,3,6,'#6a4526')}});LN([[c-40,b-4],[c-34,b-20],[c-28,b-34]],'#3a2a18',2)}
 else if(n=='wood'){E(c,b-6,30,10,'rgba(40,100,140,.5)');E(c,b-6,24,7,'rgba(110,175,205,.4)');for(let k=0;k<3;k++){const ph=(tm*.5+k*.33)%1;cx.globalAlpha=(1-ph)*.8;cx.strokeStyle='#e6f6ff';cx.lineWidth=1;cx.beginPath();cx.ellipse(c-8+k*10,b-5,4+ph*14,1.5+ph*5,0,0,7);cx.stroke();cx.globalAlpha=1}}
 else if(siti){E(c,b-6,22,6,'rgba(40,30,15,.4)');F(c-26,b-3,3,1,'#2a1c10')}
 else{E(c,b-6,20,6,'rgba(40,30,15,.4)');E(c-14,b-5,7,2.6,'rgba(110,18,18,.7)');E(c-17,b-6,3,1.2,'rgba(160,30,30,.6)');E(c+16,b-3,5,1.8,'rgba(110,18,18,.6)');for(let k=0;k<3;k++)LN([[c+20+k*3,b-12],[c+24+k*3,b-6],[c+22+k*3,b]],'#2e2010',1)}
 // ================= karakter =================
 let trem=0,sway=0,dy=0;
 if(n=='guard'){trem=Math.sin(tm*30)*(siti?.5:.9);sway=siti?.1:.12}
 else if(n=='med'){trem=Math.sin(tm*22)*.5;sway=.22}
 else if(n=='food'){sway=-.1+Math.sin(tm*1.4)*.06;dy=Math.abs(Math.sin(tm*1.4))*.8}
 else if(n=='axe'){sway=Math.sin(tm*4)*.045;trem=Math.sin(tm*17)*.3}
 else if(n=='cure'){dy=3+Math.sin(tm*2.6)*1.2;sway=Math.sin(tm*2.1)*.08}
 else if(n=='cact'){sway=Math.sin(tm*1.8)*.05+.05;dy=Math.abs(Math.sin(tm*1.8))*.8}
 else if(n=='wood'){sway=Math.sin(tm*2.2)*.03}
 cx.save();
 if(n=='cure'){cx.beginPath();cx.rect(c-45,b-120,90,100);cx.clip()}
 cx.translate(c+trem,b-8+dy);cx.rotate(sway);ch(0,0,fd,0,0,s.pal,1,0);cx.restore();
 // ================= benda & efek di depan karakter =================
 if(n=='axe'){
  cx.fillStyle=G(b-29,b-9,[[0,'#b08848'],[.3,'#82592f'],[1,'#35210e']]);cx.beginPath();cx.moveTo(c-31,b-25);cx.lineTo(c+28,b-28);cx.lineTo(c+28,b-12);cx.lineTo(c-31,b-10);cx.closePath();cx.fill();
  for(let k=0;k<12;k++){const x=c-29+k*4.8;F(x,b-26+(k%2),1,13-(k%3),'rgba(28,16,6,.55)');F(x+1,b-26,1,3,'rgba(255,225,165,.35)')}
  E(c-8,b-18,3.4,2.4,'#4a2f16');E(c-8,b-18,1.6,1,'#22140a');E(c+8,b-22,2.4,1.6,'#4a2f16');
  [[-31,-25],[-34,-21],[-31,-17],[-35,-13],[-31,-10]].forEach(([dx,dy2],k)=>{if(k%2==0)TR(c+dx,b+dy2+5,3,6,'#caa060')});
  E(c+28,b-20,4.2,8,'#dcb070');cx.strokeStyle='#a8743c';cx.lineWidth=1;cx.beginPath();cx.ellipse(c+28,b-20,2.8,5.4,0,0,7);cx.stroke();cx.beginPath();cx.ellipse(c+28,b-20,1.2,2.6,0,0,7);cx.stroke();
  LN([[c-33,b-19],[c-44,b-26],[c-52,b-24]],'#4a3018',2);[[-46,-30],[-52,-27],[-44,-22],[-50,-20]].forEach(([dx,dy2],k)=>{E(c+dx,b+dy2,6,3.6,k%2?'#3a7a32':'#4a8f3c',.5);E(c+dx-1,b+dy2-1,2.6,1.2,'rgba(190,240,150,.5)',.5)});
  E(c+3,b-8,4.5,1.6,'rgba(150,18,18,.8)');const dr=(tm*1.3)%1;cx.globalAlpha=1-dr;F(c+3,b-9+dr*6,1.5,2.5,'#b01c1c');cx.globalAlpha=1;
  const j=Math.sin(tm*17)>0?1:-1;[[14,-30,18,-35],[19,-27,25,-29],[17,-23,23,-21]].forEach(([a,b2,c2,d2])=>LN([[c+a,b+b2],[c+c2+j*.6,b+d2]],'#ffd860',1.4));
  SW(-13,-50,0);SW(13,-48,.5);DP(c-26,b-8,0,'#b89a6a');DP(c+26,b-6,.5,'#b89a6a')}
 else if(n=='food'){
  cx.save();cx.translate(c+20,b-7);cx.rotate(-.35);E(0,0,9,4.4,'#7a5a2e');E(0,-1,6.5,2.8,'#2a1c0e');for(let k=-3;k<=3;k++)LN([[k*2.4,-4],[k*2.4+1,4]],'rgba(40,24,8,.5)',1);cx.restore();
  E(c+30,b-3,2.2,1.8,'#4a1e2c');E(c+30,b-4,1,.7,'#8a4a5a');PL(c-22,b-3,12,.1,2);F(c+13,b-4,5,2,'#8a6a3a');
  E(c-18,b-6,7,2.4,'#6b4a2a');E(c-18,b-7,5.4,1.7,'#241608');
  for(let k=0;k<3;k++){const a=tm*2.3+k*2.09,x=c+Math.cos(a)*15,y=b-46+Math.sin(a)*4;cx.globalAlpha=Math.sin(a)>0?1:.45;F(x-1,y-2,2,5,'#ffd84a');F(x-2,y-1,5,2,'#ffd84a');cx.globalAlpha=1}
  cx.globalAlpha=.55;LN([[c-9,b-24],[c-7,b-26],[c-5,b-24],[c-3,b-26]],'#e8e0c0',1);cx.globalAlpha=1;SW(-13,-46,.2)}
 else if(n=='med'){
  E(c+9,b-4,8,3,'rgba(150,12,20,.8)');E(c+7,b-5,4,1.2,'rgba(230,60,60,.6)');LN([[c+10,b-4],[c+18,b-2],[c+27,b-3]],'rgba(140,14,20,.75)',2);const dr=(tm*1.1)%1;cx.globalAlpha=1-dr;F(c+8,b-8+dr*5,1.5,2.5,'#c01c24');cx.globalAlpha=1;
  TR(c-26,b-3,6,10,'#e0f4ff');TR(c-20,b-3,4,6,'#c4e4f6');TR(c+22,b-3,6,9,'#d6eeff');TR(c+27,b-3,4,5,'#bfe0f2');
  F(c+14,b-7,5,3,'#6a4526');F(c+16,b-8,3,1,'#c8b070');
  for(let k=0;k<3;k++){const ph=(tm*.6+k*.33)%1;cx.globalAlpha=(1-ph)*.6;E(c+(fd==3?7:fd==2?-7:0)+Math.sin(tm*2+k)*3+ph*4,b-38-ph*16,2+ph*4,1.6+ph*3,'#fff');cx.globalAlpha=1}
  [[17,-8,22,-12],[20,-4,27,-4]].forEach(([a,b2,c2,d2])=>LN([[c+a,b+b2],[c+c2,b+d2]],'#ff9a8a',1.3));SW(-12,-45,0);SW(12,-47,.55)}
 else if(n=='cact'){
  cx.save();cx.translate(c-24,b-8);cx.rotate(-.5);E(0,0,5.5,4,'#5e7e3e');F(-4,-5,8,2,'#8a6a3a');F(-5,-1,10,1,'#3a5222');LN([[-4,-2],[-14,3]],'#7a5a2a',1.2);cx.restore();
  for(let k=0;k<5;k++)LN([[c+26,b-5],[c+22+k*3,b-16+k%2*3]],'#a89060',1);
  LN([[c+20,b-6],[c+24,b-14],[c+30,b-12]],'#e8dcc0',1.3);LN([[c+22,b-8],[c+29,b-9]],'#e8dcc0',1.3);E(c+33,b-12,3,2.4,'#e8dcc0');
  cx.strokeStyle='rgba(255,255,255,.3)';cx.lineWidth=1.5;for(let k=0;k<2;k++){cx.beginPath();for(let y=0;y<34;y++){const xx=c+(k?30:-30)+Math.sin(tm*3+y*.35+k*2)*2.4;y?cx.lineTo(xx,b-8-y):cx.moveTo(xx,b-8)}cx.stroke()}
  DP(c-22,b-5,0,'#d8be8a');DP(c+14,b-4,.5,'#d8be8a');SW(-12,-46,0);SW(12,-45,.4)}
 else if(n=='cure'){
  const lip=(x,y,rx,ry)=>{E(x,y,rx,ry,'#3a3720');E(x,y-ry*.4,rx*.8,ry*.4,'#524e2a')};
  lip(c-12,b-18,13,5.5);lip(c+11,b-19,14,5.5);lip(c,b-15,20,6);
  E(c-6,b-25,3,1.8,'#3a3720');E(c+7,b-23,2.6,1.6,'#3a3720');E(c+1,b-28,2,1.2,'#46421f');
  LN([[c-20,b-16],[c-14,b-19]],'#6c683a',1);LN([[c+8,b-14],[c+16,b-17]],'#6c683a',1);
  for(let k=0;k<5;k++){const ph=(tm*.7+k*.2)%1;cx.globalAlpha=Math.min(1,(1-ph)*1.6);cx.fillStyle='#a6ec62';cx.beginPath();cx.arc(c-18+k*9,b-14-ph*12,1+Math.sin(ph*3.14)*2.8,0,7);cx.fill();cx.globalAlpha=1}
  for(let k=0;k<4;k++){const ph=(tm*.35+k*.25)%1;cx.globalAlpha=Math.sin(ph*3.14)*.28;E(c-22+k*14+Math.sin(tm+k)*4,b-16-ph*44,7+ph*5,4+ph*4,'#9be85a');cx.globalAlpha=1}
  const sp=(tm*.8)%1;cx.globalAlpha=1-sp;for(let k=0;k<3;k++)F(c-16+k*16+(k-1)*sp*6,b-16-Math.sin(sp*3.14)*14,2,2,'#4a4624');cx.globalAlpha=1;SW(-11,-44,.3)}
 else if(n=='wood'){
  PL(c-22,b-7,24,.12,4);PL(c+21,b-5,22,-.4,4);PL(c+5,b-2,18,.95,4);PL(c-10,b-1,15,-.15,3);
  LN([[c-10,b-5],[c-2,b+1],[c+9,b-4]],'#cdb878',1.6);LN([[c-22,b-2],[c-27,b+1]],'#cdb878',1.4);
  cx.save();cx.translate(c+30,b-13);cx.rotate(.6);F(-1,-14,2,22,'#7a5230');E(0,-14,3,4,'#8a6038');cx.restore();
  cx.save();cx.translate(c-24,b-18);cx.rotate(Math.sin(tm*1.5)*.08);F(0,0,10,7,'#d8cca8');F(0,0,10,2,'#b82a2a');F(0,4,10,2,'#b82a2a');F(8,2,3,3,'#c8bc98');cx.restore();
  E(c+34,b-3,5,3,'#7a5a30');E(c+34,b-4,3.4,1.6,'#a88050');for(let k=0;k<2;k++){const ph=(tm*1.1+k*.5)%1;cx.globalAlpha=1-ph;F(c-6+k*12,b-24+ph*18,1.5,2.5,'#7fc0e8');cx.globalAlpha=1}SW(-12,-46,.1)}
 else if(!siti){
  cx.save();cx.translate(c+17,b-5);cx.rotate(.5);F(-10,-2,20,4,G(-2,2,[[0,'#a07040'],[1,'#523418']]));F(-11,-1,3,3,'#3a2210');F(-6,-3,2,2,'#2a1a0c');cx.restore();
  F(c-26,b-14,9,6,'#5a4a3a');F(c-25,b-13,7,1,'#7a6a58');
  for(let k=0;k<5;k++){const a=k*1.256+.4,j=Math.sin(tm*26+k)*.8;LN([[c+Math.cos(a)*17+j,b-42+Math.sin(a)*8],[c+Math.cos(a)*22+j,b-42+Math.sin(a)*11]],'rgba(255,255,255,.75)',1.2)}
  SW(-13,-44,0);SW(14,-42,.35);SW(0,-52,.7);DP(c-18,b-3,0,'#a89060')}
 else{
  const hs=[22,16,26,13,20],tl=[0,.12,-.1,.28,-.05],xs=[-23,-12,-1,10,21];
  for(let k=0;k<5;k++){cx.save();cx.translate(c+xs[k],b-4);cx.rotate(tl[k]);F(-2.5,-hs[k],5,hs[k],G(0,1,[[0,'#8a5e34'],[1,'#8a5e34']]));F(-2.5,-hs[k],2,hs[k],'#a87c46');F(1,-hs[k],2,hs[k],'#4e3218');TR(-3,-hs[k]+1,6,4,'#3a2210');F(1,-hs[k]-3,2,3,'#5a3a1c');LN([[-1,-hs[k]+4],[1,-hs[k]+12]],'rgba(20,10,4,.6)',1);cx.restore()}
  cx.save();cx.translate(c-24,b-18);cx.rotate(.18+Math.sin(tm*1.7)*.03);F(0,-1.5,26,4,G(-1.5,2.5,[[0,'#9a6c3c'],[1,'#523418']]));F(1,-1,3,3,'#2a2a2a');F(22,-1,3,3,'#2a2a2a');cx.restore();
  LN([[c-14,b-12],[c-9,b-17]],'rgba(255,225,170,.8)',1);LN([[c-12,b-9],[c-7,b-14]],'rgba(255,225,170,.8)',1);LN([[c-10,b-7],[c-6,b-11]],'rgba(255,225,170,.8)',1);
  F(c+1,b-14,5,5,'rgba(150,18,24,.8)');for(let k=0;k<4;k++)F(c+k*1.5,b-17+(k%2),1,3,'rgba(150,18,24,.8)');
  cx.fillStyle='rgba(0,0,0,.5)';cx.fillRect(c+11-1,b-9,2,3);
  for(let k=0;k<4;k++){const a=k*1.4+.2,j=Math.sin(tm*26+k)*.7;LN([[c+Math.cos(a)*16+j,b-42-Math.sin(a)*6],[c+Math.cos(a)*21+j,b-42-Math.sin(a)*9]],'rgba(255,255,255,.75)',1.2)}
  SW(-12,-44,0);SW(13,-43,.45)}
 // ================= teks minta tolong =================
 const txt=near&&dist<130?'Tolong aku!':'Tolong!',bob=Math.sin(tm*4)*2;
 cx.font='bold 10px sans-serif';cx.textAlign='center';
 const w=Math.ceil(cx.measureText(txt).width)+12,bx=Math.round(c-w/2),by=Math.round(b-76+bob);
 cx.fillStyle='rgba(0,0,0,.35)';cx.fillRect(bx+1,by+1,w,15);cx.fillStyle='rgba(255,250,235,.96)';cx.fillRect(bx,by,w,15);cx.fillRect(c-3,by+15,6,4);
 cx.fillStyle='#b3261e';cx.fillText(txt,c,by+11);
 cx.fillStyle='#000';cx.fillText(s.nm,c+1,b-83);cx.fillStyle='#ffd27a';cx.fillText(s.nm,c,b-84);
 cx.restore()}
function siteUpd(dt){SITES.forEach(s=>{if(s.st)return;const d=Math.hypot(p.x-s.cx,p.y-s.cy);if(d<420&&!s.found){s.found=1;msg('Ada yang minta tolong di dekat sini!\n'+s.nm+' · hadap dia lalu tekan E',4200);SF.horn&&SF.chest()}
 if(s.need=='guard'){if(d<450&&!s.gs){s.gs=1;s.gl=[];const ks=['w','w','r',SITES.filter(q=>q.need=='guard').indexOf(s)?'b':'w'];ks.forEach((k,n)=>{const before=en.length;spawn(k);if(en.length>before){const e=en[en.length-1];for(let tr=0;tr<8;tr++){const a=R(0,6.28),r=R(80,140),x=s.cx+Math.cos(a)*r,y=s.cy+Math.sin(a)*r;if(!bx(x,y,8,0)){e.x=x;e.y=y;e.wx=x;e.wy=y;e.tg=0;break}}s.gl.push(e)}});if(s.gl.length)msg('⚠ Zombie mengepung '+s.nm+'!',2600)}else if(d>800&&s.gs&&s.gl.some(e=>e.hp>0)){s.gs=0;s.gl=[]}}})}

// ================= PEMBANGUNAN, CRAFT, MISI =================
BL.push({n:'Petak Kebun',k:23,c:{wood:2,fiber:1}},{n:'Perangkap Hewan',k:25,c:{wood:4,fiber:3}},{n:'Sumur',k:29,c:{stone:14,wood:6}},{n:'Tungku Masak',k:24,c:{stone:12,wood:6}},{n:'Sprinkler',k:26,c:{iron:4,wood:4,stone:2},bp:'sprinkler'});
Object.assign(DS,{23:'Tanah untuk menanam',25:'Menangkap hewan liar',29:'Air minum & isi ember',24:'Memasak 4 kotak, lebih cepat',26:'Menyiram petak sekitar otomatis'});
BL.forEach(r=>{if(!r.ds)r.ds=DS[r.k]||''});
BP.sprinkler={n:'Sprinkler',t:'Bangun',d:'Menyiram petak kebun otomatis.',req:'Panen 8 tanaman',ok:()=>st.harv>=8,pg:()=>[st.harv,8]};
CR.push({n:'Pancing',c:{wood:4,fiber:3},f:()=>inv.fishrod=1,h:()=>inv.fishrod},{n:'Ember',c:{wood:3,iron:1},f:()=>inv.bucket=1,h:()=>inv.bucket});CIC.push('🎣','🪣');
const NEWK=new Set([23,24,25,26,29]);
const pl7=place;place=function(){if(!build||!NEWK.has(build.k)){pl7();return}if(plT>0)return;plT=.16;const[a,b]=front(),tx=Math.floor(a/T),ty=Math.floor(b/T),i=ty*N+tx;
 if(!inMap(tx,ty)||!g[i]||o[i]||(fl[i]&&build.k!=24)){msg('Tidak bisa dibangun di sini');return}
 if(build.k!=23&&build.k!=25&&tx==Math.floor(p.x/T)&&ty==Math.floor((p.y-6)/T)){msg('Mundur dulu');return}
 if(!can(build.c)){msg('Bahan kurang');return}pay(build.c);S(tx,ty,build.k);pm(tx,ty);ss.built++;gainXp(2);SF.build(build.k);
 if(build.k==23){TF.plot=1;if(!FST.seeded){FST.seeded=1;CK.forEach(c=>inv[CROP[c].s]+=2);msg('Bu Sari menitipkan bibit: 2 untuk tiap jenis\nHadap petak lalu tekan E untuk menanam',4800)}}
 if(build.k==25)TRAPS[i]={s:0}};
const pm7=pm;pm=function(x,y){pm7(x,y);const i=y*N+x,cl={23:'#5a3a1c',24:'#8a8a94',25:'#8a5a2c',26:'#8ac8e8',28:'#c8a060',29:'#4a8ac8',30:'#b08a50',31:'#d8b070'}[o[i]];if(ex[i]&&cl){mx.fillStyle=cl;mx.fillRect(x,y,1,1)}};
PZ.add('mk');PZ.add('vl');
DT.push({k:'harv',l:'Panen {n} tanaman',n:[4,8],r:{coin:12}},{k:'fishc',l:'Tangkap {n} ikan',n:[2,5],r:{coin:14}},{k:'ckd',l:'Masak {n} hidangan',n:[3,6],r:{coin:10}});
ACH.push({id:'farm',n:'Petani Muda',d:'Panen 10 tanaman',f:()=>st.harv,m:10,r:{xp:30,coin:15}},{id:'fish',n:'Pemancing',d:'Tangkap 10 ikan',f:()=>ss.fishn,m:10,r:{xp:30,coin:15}},{id:'chef',n:'Koki Pulau',d:'Masak 10 hidangan',f:()=>st.ckd,m:10,r:{xp:30,coin:15}},{id:'vil',n:'Kepala Desa',d:'Selamatkan 4 warga',f:()=>VIL.length,m:4,r:{skp:1,xp:50}});
const navSite=()=>{let b=null,bd=1e9;SITES.forEach(s=>{if(!s.st){const d=Math.hypot(s.cx-p.x,s.cy-p.y);if(d<bd){bd=d;b={x:s.cx,y:s.cy}}}});return b};
TUT.push(M('Petak Kebun','Pasang 1 Petak Kebun','Tekan B, tab Kebun, pilih Petak Kebun lalu taruh di tanah kosong.',flag('plot'),1,{xp:20,fiber:2}),
 M('Menanam','Tanam 1 bibit','Hadap petak lalu tekan E dan pilih bibit.',flag('plant'),1,{xp:15}),
 M('Menyiram','Siram tanaman','Buat Ember di Workbench, isi di air, lalu hadap tanaman dan tekan E.',flag('water'),1,{xp:20,iron:1}),
 M('Panen Pertama','Panen 1 tanaman','Tanaman siap saat ada kilau kuning. Hadap lalu tekan E.',()=>st.harv,1,{xp:30,coin:10}),
 M('Buat Pancing','Buat Pancing di Workbench','Butuh 4 kayu dan 3 serat.',()=>inv.fishrod?1:0,1,{xp:15,fiber:3}),
 M('Memancing','Tangkap 1 ikan','Hadap air, tekan Spasi, tunggu tanda seru lalu tekan lagi tepat di zona hijau.',()=>st.fishc,1,{xp:30,coin:10}),
 M('Masak Ikan','Masak ikan di Api Unggun','Hadap api, seret ikan ke kotak masak, tunggu matang lalu ambil.',flag('cookfish'),1,{xp:30}),
 M('Perangkap','Pasang & beri umpan Perangkap Hewan','B, tab Kebun, Perangkap Hewan. Hadap lalu E untuk memberi umpan beri.',flag('trap'),1,{xp:25}),
 M('Selamatkan Warga','Selamatkan 1 penyintas','Cari orang yang minta tolong di pulau. Penunjuk arah (G) menunjukkan lokasinya.',()=>VIL.length,1,{xp:60,coin:20},navSite),
 M('Beri Tugas','Beri tugas pada warga','Tekan U atau Menu, Desa, lalu pilih tugas.',flag('job'),1,{xp:30}),
 M('Jual Hasil','Jual sesuatu ke Bu Sari atau Dimas','Bicara dengan mereka lalu pilih Jual / Beli.',flag('sell'),1,{xp:20}));
GP.push(['','Desa',['Cari orang yang <b>minta tolong</b> di pulau. Hadap dia lalu tekan <b>E</b>, dengarkan ceritanya, lalu penuhi syaratnya','Tiap penyintas punya syarat: kapak, makanan, perban, kayu, kaktus, penawar, atau kalahkan zombie penjaga','Warga membangun <b>pondok</b> sendiri di dekat markas','<b>U</b>: atur tugas warga (Penebang, Juru Masak, Penjaga, Petani, Nelayan)','Warga bertambah: markas naik jadi Pondok, Dusun, Desa, lalu Pemukiman dan membangun sumur, dapur, lumbung, balai']],
 ['','Kebun',['<b>B</b> tab Kebun: pasang <b>Petak Kebun</b>, hadap lalu <b>E</b> untuk menanam','Bibit dibeli dari Bu Sari atau didapat dari panen','Siram tiap hari memakai <b>Ember</b> (isi di air atau sumur). Hujan menyiram otomatis','Tanaman hanya tumbuh saat tanah basah; 3 hari kering = layu','<b>Sprinkler</b> menyiram petak sekitar otomatis (buka lewat Blueprint)','Hasil panen bisa dimasak atau dijual']],
 ['','Pancing & Masak',['Buat <b>Pancing</b> di Workbench. Hadap air, <b>Spasi</b> untuk melempar kail','Saat tanda seru muncul, tekan lagi, lalu tekan tepat di <b>zona hijau</b>','Ikan punya kelangkaan: Umum, Langka, Epik, Legendaris','<b>Perangkap Hewan</b>: beri umpan beri, hewan yang lewat akan terjebak','Hadap <b>Api Unggun</b> atau <b>Tungku</b> lalu <b>E</b>: seret bahan ke kotak masak','Masakan butuh waktu dan tetap matang walau panel ditutup']]);
// ================= INTERAKSI =================
function plotUse(i){const f=FARM[i];if(!f||!f.c){FMI=i;if(CK.some(c=>inv[CROP[c].s]>0))panel('fm');else msg('Belum punya bibit. Beli di Bu Sari atau dapatkan dari hasil panen');return}
 if(cropStage(f)>=4){harvestPlot(i);return}if(f.w){const c=CROP[f.c];msg(c.n+': tumbuh '+Math.floor(f.g/c.t*100)+'% · tanah basah',2200);return}
 if(!window.bkt()){msg(inv.bucket?'🪣 Ember belum ada di kotak cepat (hotbar)\nBuka Tas (Tab), pilih Ember lalu klik slot cepat 5-7.':'Tanaman kering. Butuh Ember untuk menyiram (Craft di Workbench)',3600);return}if(FST.wat<=0){msg('Ember kosong. Isi di air atau sumur: hadap lalu tekan E',3000);return}FST.wat--;waterPlot(i);msg('Disiram · sisa air ember '+FST.wat+'/6',1600)}
const it7=interact;interact=function(){if(!started||p.dead||DLG||IN||sleeping){it7();return}if(FSH.st){fishPress();return}if(build||DEMO){it7();return}
 const nn=NPCS.find(n=>n.st!='in'&&Math.hypot(n.x-p.x,n.y-p.y)<60),vn=nearVil(52);
 if(vn&&(!nn||Math.hypot(vn.x-p.x,vn.y-p.y)<Math.hypot(nn.x-p.x,nn.y-p.y))){VSEL=VIL.indexOf(vn);vn.wp=[];vn.ac='';faceTo(vn,p.x,p.y);vsay(vn,'Ada yang bisa kubantu, '+(PN||'Nak')+'?',3);panel('vl');return}
 if(nn||(pile&&Math.hypot(pile.x-p.x,pile.y-p.y)<40)){it7();return}
 let j=facedOf(k=>k==27);if(j>=0&&SITE_AT[j]){const si=SITES.indexOf(SITE_AT[j]),sq=SITES[si];RSI=si;SF.open();siteTalk(sq,()=>{if(sq.st)return;RSI=si;panel('rs')});return}
 j=facedOf(k=>k==23);if(j>=0){plotUse(j);return}
 j=facedOf(k=>k==10||k==24);if(j>=0){CKS=j;stn(j);panel('ck');return}
 j=facedOf(k=>k==25);if(j>=0){trapUse(j);return}
 j=facedOf(k=>k==29);if(j>=0){p.th=Math.min(100,p.th+30);tx_(p.x,p.y-40,'+Minum','#6cf');if(window.bkt()&&FST.wat<6){FST.wat=6;msg('Ember terisi penuh (6/6)',1800)}SF.water();TF.drink=1;return}
 if(isWaterFront()&&window.bkt()&&FST.wat<6){FST.wat=6;msg('Ember terisi penuh (6/6)',1800);SF.water()}
 it7()};
const ch7=ctxHint;ctxHint=function(){if(!started||build||DEMO)return ch7();if(FSH.st)return FSH.st==1?'Menunggu ikan... · [E] tarik kail':FSH.st==2?'[Spasi] atau [E] sekarang!':'[Spasi] atau [E] di zona hijau';
 const nn=NPCS.find(n=>n.st!='in'&&Math.hypot(n.x-p.x,n.y-p.y)<60),vn=nearVil(52);if(vn&&!nn)return'[E] Bicara dengan '+vn.name+' · atur tugas';if(nn)return ch7();
 let j=facedOf(k=>k==27);if(j>=0&&SITE_AT[j])return'[E] Tolong '+SITE_AT[j].nm;
 j=facedOf(k=>k==23);if(j>=0){const f=FARM[j];return!f||!f.c?'[E] Tanam bibit':cropStage(f)>=4?'[E] Panen '+CROP[f.c].n:f.w?'[E] Cek '+CROP[f.c].n+' (tanah basah)':'[E] Siram '+CROP[f.c].n+(!window.bkt()?' · pasang ember di hotbar':FST.wat?'':' · ember kosong')}
 j=facedOf(k=>k==10||k==24);if(j>=0)return'[E] Masak makanan';j=facedOf(k=>k==25);if(j>=0){const t_=TRAPS[j];return t_&&t_.s==2?'[E] Ambil hasil perangkap':t_&&t_.s==1?'Perangkap siap (sudah diumpan)':'[E] Beri umpan (1 buah beri)'}
 j=facedOf(k=>k==29);if(j>=0)return'[E] Minum & isi ember';
 if(waterAhead()&&inv.fishrod)return'[Spasi] Memancing';if(isWaterFront()&&inv.bucket)return window.bkt()?'[E] Isi ember (bukan untuk diminum)':'Pasang Ember ke hotbar dulu (Tab)';return ch7()};
const talk7=talk;talk=function(n){const i=n.k;if(i<1||i>2||storyReady(i)){talk7(n);return}n.wp=[];n.ac='';n.d=fc(n,p);n.mv=0;if(i==1)TF.sari=1;if(i==2)TF.dimas=1;
 say([[i,i==1?'Halo! Mau tukar kayu, jual hasil kebun, atau beli bibit?':'Butuh sesuatu? Aku beli ikan dan hasil panen, jual besi dan batu.']],{choices:[['Tukar barang',()=>talk7(n)],['Jual / Beli',()=>openMk(i)],close_]})};
// ================= UPDATE & GAMBAR =================
const upd7=update;update=function(dt){const pz=started&&!p.dead&&PZ.has($('pan').dataset.m);
 if(started&&p.dead&&FSH.st)fishStop();
 const run=started&&!p.dead&&!pz&&!DLG&&!IN;
 if(run){const down=!!(keys[' ']||keys.mouse);FSH.edge=down&&!FSH.hold;FSH.hold=down;if(FSH.edge&&FSH.st>=2)fishPress();fishUpd(dt);OBJ.t-=dt;if(OBJ.t<=0){OBJ.t=1.5;objScan()}farmUpd(dt);cookUpd(dt);trapUpd(dt);siteUpd(dt);vilUpd(dt);if(!V7S.intro&&t>25){V7S.intro=1;msg('Fitur baru: Desa Penyintas, Kebun, Memancing & Memasak\nTekan H untuk panduan · U untuk Desa',6500)}}
 upd7(dt);FSH.edge=0};
function stoveDraw(){OBJ.stv.forEach(i=>{const s=STN[i];if(!s||!s.sl.some(a=>{const r=RBY[a.in];return r&&a.n>=r.n}))return;const x=(i%N)*T+16,b=(Math.floor(i/N)+1)*T;if(o[i]==10){cx.fillStyle='#4a4a52';cx.fillRect(x-7,b-30,14,9);cx.fillStyle='#2a2a30';cx.fillRect(x-8,b-31,16,3)}else{cx.fillStyle='rgba(255,170,60,.85)';const f=Math.sin(t*14+i)*2;cx.fillRect(x-4,b-18-f,8,8+f)}
 for(let n=0;n<3;n++){const ph=(t*.8+n/3)%1;cx.globalAlpha=(1-ph)*.55;cx.fillStyle='#eee';cx.beginPath();cx.arc(x+Math.sin(ph*6+n)*4,b-(o[i]==10?36:44)-ph*24,2+ph*3,0,7);cx.fill()}cx.globalAlpha=1})}
function sprayDraw(){for(const k in SPRAY){const x=(k%N)*T+12,y=Math.floor(k/N)*T+10;cx.fillStyle='rgba(120,200,255,.8)';for(let n=0;n<14;n++){const a=n/14*6.283,ph=(t*1.8+n*.13)%1,r=ph*SPR_R*T*.8;cx.fillRect(x+Math.cos(a)*r,y+Math.sin(a)*r*.8-Math.sin(ph*3.14)*16,2,2)}}}
const dov7=drawOverlay;drawOverlay=function(){dov7();if(!started)return;stoveDraw();sprayDraw();fishDraw();vilBubbles()};
const dO7=drawObj;drawObj=function(i,k,sp,ox,oy,px){if(k==27){const s=SITE_AT[i];if(s){drawSite(s,i,ox,oy,px);return}}
 if(k==25){const tr=TRAPS[i];if(tr&&tr.s==2){sp=TRPF;ox=px+(T-32)/2;oy=((i/N|0)+1)*T-28}dO7(i,k,sp,ox,oy,px);if(tr&&tr.s==1){cx.fillStyle='#d33';cx.fillRect(ox+14,oy+13,4,4)}return}
 dO7(i,k,sp,ox,oy,px)};
const rdr7=render;render=function(){rdr7()};
// ================= TAS & PETI (tanpa batas 9 kotak) =================
function head7(t_){return`<div class="hd"><h3>${t_}</h3><button onclick="panel(null)">Tutup</button></div>`}
const bagList=()=>sortK(IK.filter(k=>inv[k]>0&&!qs.includes(k)));
const tile7=(k,n,onc,cls,tt)=>`<div class="it ${cls||''}" title="${NM[k]}" onclick="${onc}"><i>${EM[k]}</i><b>${n}</b><u>${NM[k]}</u></div>`;
function grid7(src,min,fn){const ks=sortK(IK.filter(k=>src[k]>0)),n=Math.max(min,Math.ceil(ks.length/4)*4);let h='<div class="bag">';for(let i=0;i<n;i++){const k=ks[i];h+=k?tile7(k,src[k],`${fn}('${k}')`):'<div class="it e"></div>'}return h+'</div>'}
bagHTML=function(){if(selB&&!inv[selB])selB=null;const bi=bagList();let h=head7('Tas')+'<h4>Slot cepat · tombol 5 6 7</h4><div class="bag b3">'+qs.map((k,i)=>k?tile7(k,inv[k],`qC(${i})`,'q'+(selB==k?' sel':'')):`<div class="it e q" onclick="qC(${i})"></div>`).join('')+'</div><h4>Isi tas</h4><div class="bag">';
 const n=Math.max(12,Math.ceil(bi.length/4)*4);for(let i=0;i<n;i++){const k=bi[i];h+=k?tile7(k,inv[k],`bC(${i})`,selB==k?'sel':''):`<div class="it e" onclick="bC(${i})"></div>`}h+='</div>';
 h+=selB?`<small>Terpilih: <b>${NM[selB]}</b>. Klik slot cepat atau kotak tas untuk memindahkan.</small>`:'<small>Klik barang untuk memilih, lalu klik slot tujuan.</small>';if(selB&&(FOOD[selB]||RAWNO[selB]||['berry','meat','med','cact'].includes(selB)))h+=`<button onclick="useI('${selB}')">Pakai / makan ${NM[selB]}</button>`;return h};
window.bC=i=>{const bi=bagList(),k=bi[i],j=selB?qs.indexOf(selB):-1;if(j>=0){qs[j]=k||null;selB=null}else selB=k&&k!=selB?k:null;panel('i')};
chestHTML=function(){return head7('Peti Penyimpanan')+'<div class="two"><div><h4>Tasmu · klik untuk simpan</h4>'+grid7(inv,12,'toC')+'</div><div><h4>Peti · klik untuk ambil</h4>'+grid7(chestInv,16,'toB')+'</div></div><div class="nv"><button onclick="allC(1)">Simpan semua</button><button onclick="allC(0)">Ambil semua</button></div>'};
// ================= MENU TANPA IKON =================
const MENU=[['sk','Skill','Poin dan kekuatan','K'],['ac','Prestasi','Capaian permainan','T'],['bp','Blueprint','Resep yang terkunci','N'],['rp','Reputasi','Hubungan dengan warga','P'],['vl','Desa','Warga dan tugas mereka','U'],['sv','Simpan &amp; Muat','Progres permainan','F'],['h','Panduan','Cara bermain','H'],['so','Suara &amp; Musik','Volume dan pengaturan','O']];
function menuHTML(){return'<div class="hd"><h3>Menu</h3><button onclick="panel(null)">Tutup</button></div><div class="mlist">'+MENU.map(x=>`<button onclick="panel('${x[0]}')"><span class="mt">${x[1]}</span><span class="md">${x[2]}</span><kbd>${x[3]}</kbd></button>`).join('')+'</div>'}
// ================= PANEL DESA =================
const vstatus=v=>v.st=='in'?'sedang di pondok':v.st=='travel'?'dalam perjalanan':v.fe?'bertarung':({chop:'menebang',sweep:'memasak',water:'menyiram',harvest:'memanen',plant:'menanam',fish:'memancing'})[v.ac]||'senggang';
NP.vl=()=>{const n=VIL.length,lv=VLG.lv,nxt=[1,3,5,8].find(x=>x>n);let h=head7('Desa Penyintas')+`<div class="have"><span>${VLN[lv-1]} · Tingkat ${lv}</span><span>Warga ${n}/${SITES.length}</span><span>Pondok ${VIL.filter(v=>v.hut>=0).length}</span></div><p class="sub">${nxt?'Selamatkan '+(nxt-n)+' warga lagi untuk naik tingkat.':'Desa sudah mencapai tingkat tertinggi.'} Hasil kerja warga masuk ke Peti Penyimpanan di rumahmu.</p><div class="have"><span>Kayu ${PRODS.wood}</span><span>Masakan ${PRODS.cook}</span><span>Ikan ${PRODS.fish}</span><span>Panen ${PRODS.harv}</span></div>`;
 if(!n)h+='<p class="sub">Belum ada warga. Jelajahi pulau dan cari orang yang minta tolong. Penyintas terjebak di berbagai biome.</p>';
 VIL.forEach((v,i)=>{h+=`<div class="row vrow ${i==VSEL?'sel':''}"><div class="vh"><b>${v.name}</b><span>Ahli ${ROLES[v.talent]} · ${vstatus(v)}</span></div><div class="jobs">`+Object.keys(ROLES).map(r=>`<button class="${v.role==r?'on':''}" onclick="vJob(${i},'${r}')">${ROLES[r]}</button>`).join('')+`</div><small>${RDESC[v.role]}${v.role=='masak'&&!OBJ.stv.length?' · butuh Api Unggun / Tungku':''}</small></div>`});
 h+='<h4>Penyintas di pulau</h4>';SITES.forEach(s=>h+=`<div class="row mk"><span>${s.st||s.found?s.nm:'???'}</span><span class="pr">${s.st?'Sudah bergabung':s.found?'Menunggu · '+s.area:'Belum ditemukan'}</span></div>`);return h};
window.vJob=(i,r)=>{const v=VIL[i];if(!v)return;v.role=r;v.wp=[];v.at=0;v.ac='';v.tg=null;v.w=.5;v.fe=0;VSEL=i;TF.job=1;SF.click();msg(v.name+' sekarang bertugas sebagai '+ROLES[r],2200);panel('vl')};
// ================= HUD =================
const hud7=hud;hud=function(){hud7();const dm=$('pan').dataset.m;
 if(dm=='ck'){const sg=ckSig();if(hud.ck!=sg){hud.ck=sg;ckRender()}ckTick();if(CKS<0||(CKS>=VST?!(window.INTR&&window.INTR()&&window.INTR().nearI&&window.INTR().nearI.kind=='fire'):Math.hypot(tcen(CKS).x-p.x,tcen(CKS).y-p.y)>130))panel(null)}
 else if(dm=='mk'||dm=='vl'||dm=='rs'||dm=='fm'){const sg=JSON.stringify([dm,inv,VIL.map(v=>[v.role,v.hut,v.st=='in']),VLG.lv,RSI,SITES.map(s=>needInfo(s).ok)]);if(hud.v7!=sg){hud.v7=sg;panel(dm)}if(dm=='fm'&&(o[FMI]!=23||Math.hypot(tcen(FMI).x-p.x,tcen(FMI).y-p.y)>110))panel(null);if(dm=='rs'&&(!SITES[RSI]||SITES[RSI].st||Math.hypot(SITES[RSI].cx-p.x,SITES[RSI].cy-p.y)>110))panel(null)}
 if(inv.bucket)$('clk').innerHTML+='<br><small>Ember air '+FST.wat+'/6</small>';
 const px=p.x/T,py=p.y/T;mm.font='13px sans-serif';mm.textAlign='center';SITES.forEach(s=>{if(s.st||!s.found)return;const sx=(s.i%N+.5-px+20)*4,sy=((s.i/N|0)+.5-py+20)*4;if(sx>8&&sx<152&&sy>8&&sy<152)mm.fillText('❗',sx,sy+5)});
 const n7=NAV.on&&NAV.t;};
const dB0=drawBig;drawBig=function(){dB0();const c=$('bmv');if(!c)return;const g_=c.getContext('2d'),k=c.width/N;g_.font='15px sans-serif';g_.textAlign='center';SITES.forEach(s=>{if(!s.st&&s.found)g_.fillText('❗',s.cx/T*k,s.cy/T*k+5)});VIL.forEach(v=>{if(v.hut>=0)g_.fillText('🏠',(v.hut%N+.5)*k,((v.hut/N|0)+.5)*k+5)})};
addEventListener('keydown',e=>{if(!started||e.repeat||DLG||IN||p.dead||e.ctrlKey||e.metaKey)return;const kk=e.key.toLowerCase();if(kk=='u')tg('vl');if(kk=='z'){document.body.classList.toggle('hudmin');msg(document.body.classList.contains('hudmin')?'Tampilan ringkas aktif · Z untuk kembali':'Tampilan lengkap',1600)}});
// ================= SIMPAN & MUAT =================
const snap7=snap;snap=function(){const s=snap7();s.v7={farm:FARM,trap:TRAPS,stn:STN,fst:FST,vlg:VLG,prods:PRODS,intro:V7S.intro,sites:SITES.map(q=>q.st),found:SITES.map(q=>q.found),vil:VIL.map(v=>({sid:v.sid,role:v.role,hut:v.hut,hr:v.hr,x:v.x,y:v.y,st:v.st}))};return s};
const apply7=applySave;applySave=function(s,boot){const r=apply7(s,boot);if(!r)return r;const v=s.v7||{};
 FARM=v.farm||{};TRAPS=v.trap||{};for(const k in STN)delete STN[k];Object.assign(STN,v.stn||{});FST=Object.assign({wat:0,dawn:0,seeded:0},v.fst||{});VLG=v.vlg||{lv:1,d:{}};Object.assign(PRODS,{wood:0,cook:0,fish:0,harv:0},v.prods||{});V7S.intro=v.intro||0;
 SITES.forEach((q,n)=>{q.st=v.sites&&v.sites[n]?1:0;q.found=v.found&&v.found[n]?1:0;q.gs=0;q.gl=[]});
 VIL.length=0;(v.vil||[]).forEach(d=>{const site=SITES.find(q=>q.id==d.sid);if(!site)return;const nv=mkVil(site);Object.assign(nv,{role:d.role,hut:d.hut,hr:d.hr,x:d.x,y:d.y,st:d.st=='travel'?'travel':d.st=='in'?'in':'out'});nv.hf=hutFront(nv.hr>=0?nv.hr:nv.hut);if(nv.st=='travel')nv.wp=rt(nv,[nv.hf||{x:HOME.x,y:HOME.y+90}]);VIL.push(nv)});
 placeSites();SITES.forEach(q=>pm(q.i%N,(q.i/N)|0));objScan();WK=null;lastDawn=-1;FSH.st=0;$('fb').style.display='none';CKS=-1;V7S.pop=VIL.length;return r};
window.applySave=applySave;
objScan();

// =================== V8: MAP 2 PULAU, RAKIT, UPGRADE MENARA BERTINGKAT ===================
// ---------- rakit ----------
let RF={g:0};
CR.push({n:'Rakit (menyeberang pulau)',c:{wood:60,fiber:40,iron:12},b:1,bp:'rakit',r:()=>lv>=3&&!inv.raft,f:()=>inv.raft=1,h:()=>inv.raft});CIC.push('🛶');
const RAFT_I=CR.length-1,cr8=window.cr;window.cr=i=>{if(i==RAFT_I&&lv<3){msg('Rakit besar butuh Benteng dulu\n(upgrade rumah ke Lv 3 di menu Bangun)',3500);return}cr8(i)};
const facingWater=()=>{const[a,b]=front(),tx=Math.floor(a/T),ty=Math.floor(b/T);return tx>=0&&ty>=0&&tx<N&&ty<N&&!g[ty*N+tx]&&seaOK(ty*N+tx)};   // hanya laut lepas (bukan danau / sungai)
const interact8=interact;interact=function(){if(started&&inv.raft&&!p.raft&&!p.dead&&!sleeping&&!NPCS.some(n=>n.st!='in'&&Math.hypot(n.x-p.x,n.y-p.y)<60)&&facingWater()){p.raft=1;p.pl=7;RF.g=1.6;msg('🛶 Kamu naik rakit!\nLayar ke seberang, mendaratlah di pantai untuk turun.',3200);return}interact8()};
const ctx8=ctxHint;ctxHint=function(){if(started&&!build&&!p.dead){if(p.raft)return'🛶 Berlayar · WASD untuk mendayung · mendarat di pantai untuk turun';if(inv.raft&&facingWater()&&!NPCS.some(n=>Math.hypot(n.x-p.x,n.y-p.y)<60))return'[E] 🛶 Naik Rakit'}return ctx8()};
const ch8=ch;ch=function(x,y,d,ph,m,pal,sc,atk,wp,zb,fl_){if(p.raft&&pal&&pal.sh=='#3b7dd8'&&!p.dead){const bob=Math.sin(t*3)*1.5;cx.save();cx.translate(x,y);
 cx.strokeStyle='rgba(255,255,255,.35)';cx.lineWidth=1;for(let k=0;k<2;k++){const r=(t*.8+k*.5)%1;cx.globalAlpha=.5*(1-r);cx.beginPath();cx.ellipse(0,6,30+r*14,11+r*5,0,0,7);cx.stroke()}cx.globalAlpha=1;
 cx.fillStyle='rgba(0,30,60,.3)';cx.beginPath();cx.ellipse(0,7,30,10,0,0,7);cx.fill();
 for(let k=-3;k<=3;k++){cx.fillStyle=k%2?'#8f5f2e':'#a8743a';cx.fillRect(k*8-4,-8+bob,8,20);cx.fillStyle='#5a3a18';cx.fillRect(k*8-4,-8+bob,1,20)}
 cx.fillStyle='#d8c58a';cx.fillRect(-28,-4+bob,56,2);cx.fillRect(-28,6+bob,56,2);cx.fillStyle='#3a2410';cx.fillRect(-28,-9+bob,56,1);cx.fillRect(-28,12+bob,56,1);cx.restore();
 ch8(x,y-4+bob,d,ph,m,pal,sc,atk,wp,zb,fl_);return}
 return ch8(x,y,d,ph,m,pal,sc,atk,wp,zb,fl_)};
const upd8=update;update=function(dt){upd8(dt);if(!started)return;
 if(p.dead&&p.raft){p.raft=0;p.pl=0}
 const lnd=(x,y)=>[[x-6,y],[x+6,y],[x-6,y-6],[x+6,y-6]].every(([a,b])=>{const tx=Math.floor(a/T),ty=Math.floor(b/T);return tx>=0&&ty>=0&&tx<N&&ty<N&&(g[ty*N+tx]||o[ty*N+tx]==47)});
 if(p.raft){RF.g-=dt;if(RF.g<=0&&lnd(p.x,p.y)){p.raft=0;p.pl=0;msg(onI2(p.x,p.y)?'🏝 Kamu mendarat di Pulau Seberang':'🏠 Kamu kembali ke Pulau Utama',2500)}}
 else if(!p.dead&&!lnd(p.x,p.y)&&(!g[Math.floor((p.y-6)/T)*N+Math.floor(p.x/T)]&&o[Math.floor((p.y-6)/T)*N+Math.floor(p.x/T)]!=47)+(!g[Math.floor(p.y/T)*N+Math.floor(p.x/T)]&&o[Math.floor(p.y/T)*N+Math.floor(p.x/T)]!=47)>0){p.raft=1;p.pl=7;RF.g=.5}
 if(!TF.isl2&&!p.dead&&onI2(p.x,p.y)&&g[Math.floor((p.y-6)/T)*N+Math.floor(p.x/T)]){TF.isl2=1;gainXp(200);skp+=2;msg('🏝 PULAU SEBERANG DITEMUKAN!\nZombie di sini lebih kuat, tetapi bijih besi lebih melimpah.\n+200 XP · +2 poin skill',5200)}};
const spawn8=spawn;spawn=function(kind,tgt){const n=en.length;spawn8(kind,tgt);for(let k=n;k<en.length;k++){const e=en[k];if(onI2(e.x,e.y)){e.hp*=1.7;e.mhp*=1.7;if(e.dm)e.dm*=1.35}}};
GP.push(['🛶','Rakit & Pulau',['Rakit dibuat di Workbench setelah rumah menjadi <b>Benteng (Lv 3)</b>','Hadap laut lalu tekan <b>E</b> untuk naik rakit','Pulau Seberang ada <b>jauh di timur</b> (±140 m dari pantai); ikuti <b>pelampung &amp; mercusuar</b> atau panah di layar, mendarat di pantai untuk turun','Zombie di Pulau Seberang lebih kuat, bijih besi lebih banyak']]);
// ---------- menara: upgrade bertingkat ----------
const TIERS=[0,'archer','cross','fire','cannon'],TWS={};
TW.archer.c={wood:40,fiber:20,stone:10};TW.cross.c={wood:70,iron:25,fiber:20};TW.fire.c={wood:90,stone:60,iron:40};TW.cannon.c={stone:140,iron:90,wood:60};
const tws=i=>TWS[i]||(TWS[i]={d:0,s:0,r:0,c:0}),twDm=i=>Math.round((TW[TWT[i]||0].dm+(lv-1)*4)*(1+.1*tws(i).d));
function twCost(k,L,ti){const m=1+.35*ti,c={};if(k=='c'){c.iron=Math.ceil((L+1)*2*m);c.fiber=Math.ceil((3+L)*m);if(L>=3)c.stone=Math.ceil(L*2*m)}else{c.wood=Math.ceil((4+2*L)*m);if(k!='s'&&L>=2)c.stone=Math.ceil((2+2*L)*m);if(k=='s'){c.fiber=Math.ceil((3+L)*m);if(L>=3)c.iron=Math.ceil((L-2)*2*m)}else if(L>=4)c.iron=Math.ceil((L-3)*2*m)}return c}
towerUpd=function(dt){en.forEach(e=>{if(e.burn>0){e.burn-=dt;e.hp-=(e.bd||8)*dt;if(Math.random()<dt*10)fx(e.x,e.y-14,'#ff8a30',1)}});
 for(const i in TWT)if(o[i]!=15)delete TWT[i];for(const i in TWS)if(o[i]!=15)delete TWS[i];
 for(let n=tw.length-1;n>=0;n--){const i=tw[n];if(o[i]!=15){tw.splice(n,1);DEF.b['t'+i]=0;continue}const k='t'+i;DEF.b[k]=(DEF.b[k]||0)-dt;if(DEF.b[k]>0)continue;
  const ty=TWT[i],w=TW[ty||0],st=tws(i),x=(i%N)*T+16,y=Math.floor(i/N)*T;let b=null,bd=w.r*(1+.04*st.r);en.forEach(e=>{const d=Math.hypot(e.x-x,e.y-y);if(e.hp>0&&d<bd){bd=d;b=e}});if(!b)continue;
  DEF.b[k]=w.cd*(1-.045*st.s);let dm=twDm(i);const cr=Math.random()<.03*st.c;if(cr)dm*=2;
  pa.push({x,y:y-30,vx:(b.x-x)*4,vy:(b.y-y+30)*4,l:.25,c:w.col});b.hp-=dm;b.fl=.12;tx_(b.x,b.y-36,w.i+' '+dm+(cr?'!':''),cr?'#ff6a3a':'#ffd24a');
  if(ty=='fire'){b.burn=3;b.bd=8*(1+.1*st.d)}if(ty=='cannon'){en.forEach(e=>{if(e!==b&&Math.hypot(e.x-b.x,e.y-b.y)<70){e.hp-=dm*.7;e.fl=.12}});burst(b.x,b.y-12,['#ffb020','#e8501c','#555'],18,90);SF.balista(x,y)}}};
NP.tw=()=>{const i=twSel,cur=TWT[i]||0,ti=TIERS.indexOf(cur),w=TW[cur],s=tws(i),nx=TIERS[ti+1],full=s.d>=10&&s.s>=10&&s.r>=10&&s.c>=10;
 const ST=[['d','⚔️','Damage','+10% damage per level'],['s','⚡','Kecepatan tembak','−4.5% jeda tembak per level'],['r','🎯','Jangkauan','+4% jangkauan per level'],['c','💥','Kritikal','+3% peluang damage ×2 per level']];
 let h='<div class="hd"><h3>'+w.i+' '+w.n+' · Tingkat '+(ti+1)+'/5</h3><button onclick="panel(null)">✕ Tutup</button></div><small>Damage '+twDm(i)+' · Jangkauan '+Math.round(w.r*(1+.04*s.r))+' · Tembak tiap '+(w.cd*(1-.045*s.s)).toFixed(2)+' dtk · Kritikal '+3*s.c+'%</small><div class="cards" style="margin-top:10px">';
 ST.forEach(([k,e,n,d])=>{const L_=s[k],mx=L_>=10,c=mx?null:twCost(k,L_,ti);h+=`<button class="${mx||can(c)?'':'no'}" ${mx?'disabled':''} onclick="twS('${k}')"><strong>${e} ${n} Lv ${L_}/10</strong><small>${d}</small>${mx?'<small>✔ Maksimal</small>':costH(c)}</button>`});
 if(nx){const u=TW[nx];h+=`<button class="${full&&can(u.c)?'':'no'}" ${full?'':'disabled'} onclick="twUp('${nx}')"><div class="pv"><img src="${TSP[nx].toDataURL()}"></div><strong>${u.i} Naik ke ${u.n}</strong><small>${u.d}${full?'':'<br>🔒 Maksimalkan semua statistik ke Lv 10 dulu'}</small>${costH(u.c)}</button>`}else h+='<small>🏆 Menara sudah di tingkat tertinggi</small>';
 return h+'</div>'};
window.twS=k=>{const i=twSel;if(o[i]!=15)return;const s=tws(i),ti=TIERS.indexOf(TWT[i]||0);if(s[k]>=10)return;const c=twCost(k,s[k],ti);if(!can(c)){msg('Bahan kurang');return}pay(c);s[k]++;TF.twup=1;SF.up();msg('✔ Menara naik: Lv '+s[k]+'/10');panel('tw')};
window.twUp=k=>{const i=twSel,s=tws(i),u=TW[k];if(o[i]!=15||TIERS[TIERS.indexOf(TWT[i]||0)+1]!=k)return;if(!(s.d>=10&&s.s>=10&&s.r>=10&&s.c>=10)){msg('Semua statistik harus Lv 10 dulu');return}if(!can(u.c)){msg('Bahan kurang untuk '+u.n);return}pay(u.c);TWT[i]=k;TWS[i]={d:0,s:0,r:0,c:0};TF.twup=1;SF.up();msg('✔ Menara berubah jadi '+u.n+'!\nStatistik mulai dari Lv 0 lagi.',3200);panel('tw')};
const snap8=snap;snap=function(){const s=snap8();s.tws=TWS;return s};
const apply8=applySave;applySave=function(s,boot){const r=apply8(s,boot);if(r){for(const i in TWS)delete TWS[i];Object.assign(TWS,s.tws||{})}return r};window.applySave=applySave;
GP.push(['🗼','Menara',['Hadap menara, tekan <b>E</b>: naikkan Damage, Kecepatan, Jangkauan, Kritikal','Semua statistik harus <b>Lv 10</b> dulu sebelum naik jenis','Urutan: Menara Jaga → Archer → Crossbow → Fire → Cannon (statistik mulai Lv 0 lagi)']]);

// =================== V9: DAYA TAHAN SENJATA ===================
var WD={1:0,2:0,3:0},WL={1:0,2:0,3:0};
const WNAME=['Tangan','Kapak','Pedang Batu','Pedang Besi'];
function wLvl(k){return k==1?(inv.iaxe?2:inv.axe?1:0):k==2?(inv.ssword?1:0):k==3?(inv.isword?1+(inv.isw2?1:0)+(inv.isw3?1:0)+(inv.isw4?1:0)+(inv.isw5?1:0):0):0}
function wMax(k){return k==1?(inv.iaxe?110:65):k==2?45:85+18*(wLvl(3)-1)}
function durBar(i){if(i<1||i>3||!WD||!wLvl(i))return'';const r=Math.max(0,Math.min(1,WD[i]/wMax(i)));return'<span class="du"><i style="width:'+Math.round(r*100)+'%;background:'+(r>.5?'#6c6':r>.25?'#ec4':'#e55')+'"></i></span>'}
const WW={};
function wearW(k){if(!started||k<1||k>3||!wLvl(k))return;WD[k]-=1;const r=WD[k]/wMax(k);
 if(WD[k]<=0){if(k==1){inv.axe=0;inv.iaxe=0}else if(k==2)inv.ssword=0;else{inv.isword=0;inv.isw2=0;inv.isw3=0;inv.isw4=0;inv.isw5=0}WL[k]=0;WD[k]=0;WW[k]=0;sel=0;burst(p.x,p.y-20,['#c8a070','#8a8a94','#fff'],16,90);tx_(p.x,p.y-52,'PATAH!','#ff6a5a');msg('💥 '+WNAME[k]+' rusak dan hilang!\nBuat ulang di menu Crafting (C).',3600);return}
 if(r<=.2&&!WW[k]){WW[k]=1;msg('⚠ '+WNAME[k]+' hampir rusak!',2200)}else if(r>.3)WW[k]=0}
function wdSync(){for(let k=1;k<=3;k++){const l=wLvl(k);if(l>WL[k])WD[k]=wMax(k);else if(!l)WD[k]=0;WL[k]=l}}
const upd9=update;update=function(dt){upd9(dt);if(started)wdSync()};
const snap9=snap;snap=function(){const s=snap9();s.wd=WD;return s};
const apply9=applySave;applySave=function(s,boot){const r=apply9(s,boot);if(r){WD={1:0,2:0,3:0};WL={1:0,2:0,3:0};for(let k=1;k<=3;k++){if(wLvl(k)){WD[k]=Math.min(wMax(k),(s.wd&&s.wd[k])||wMax(k));WL[k]=wLvl(k)}}}return r};window.applySave=applySave;
GP.push(['🔧','Daya Tahan Senjata',['Kapak &amp; pedang punya <b>bar daya tahan</b> di slot tas bawah layar','Setiap pukulan yang kena musuh / bahan mengurangi bar','Bar habis = senjata <b>hilang</b> (pedang besi juga kehilangan upgrade-nya) dan harus dibuat ulang','Meng-upgrade senjata mengisi ulang barnya']]);

// =================== V10: IKON = VISUAL YANG DIPEGANG KARAKTER ===================
// Menggambar ulang bentuk yang sama persis dengan W_() / arm() pada fungsi ch()
const WICO={};
function wIcon(wp){const key=wp?[wp.a?1:0,wp.c,wp.l||0].join('|'):'fist';if(WICO[key])return WICO[key];
 const S=56,c=document.createElement('canvas');c.width=c.height=S;const g_=c.getContext('2d');g_.imageSmoothingEnabled=false;const sk='#e0ac82';
 g_.translate(S/2,S/2);
 if(!wp){g_.scale(3.2,3.2);g_.translate(0,-6);const F=(col,a,b,w,h)=>{g_.fillStyle=col;g_.fillRect(a,b,w,h)};F('#3b7dd8',-2.5,-1,5,5);F(sk,-1.5,4,3,5);F(sk,-2,7,4,4)}
 else{const maxX=wp.a?21:11+wp.l,k=wp.a?1.9:Math.min(1.9,34/(maxX+1));g_.rotate(-Math.PI/4);g_.scale(k,k);g_.translate(-(maxX-1)/2,0);
  rc(g_,sk,-1,-2,9,4);
  if(wp.a){rc(g_,'#6b4423',6,-1,12,3);rc(g_,wp.c,14,-5,7,9)}else{rc(g_,'#5a3a1c',7,-1,3,3);rc(g_,'#aaa',9,-3,2,7);rc(g_,wp.c,11,-2,wp.l,4)}}
 return WICO[key]=c.toDataURL()}
const wImg=wp=>'<img class="wi" alt="" src="'+wIcon(wp)+'">';
function slotIcon(i){return wImg(i?dmgW()[i]:null)}
const WI_MAP={'Kapak Kayu':{a:1,c:'#8a8a94'},'Kapak Besi (upgrade)':{a:1,c:'#c8d0d8'},'Pedang Batu':{l:16,c:'#b0b0b8'},'Pedang Besi':{l:20,c:'#dfe6ee'},'Pedang Besi II (upgrade)':{l:20,c:'#dfe6ee'},'Pedang Baja (upgrade)':{l:20,c:'#9fd0ff'},'Pedang Bayangan (upgrade)':{l:20,c:'#b070ff'}};
CR.forEach((r,i)=>{const m=WI_MAP[r.n];if(m)CIC[i]=wImg(m)});

// =================== V11: CERITA BAB 2+, PULAU SEBERANG BARU, SINEMATIK, BOSS ===================
// ---------- item & biome baru ----------
Object.assign(EM,{spore:'🍄',petal:'🌸',leafg:'🍂',ember:'🔴',cureL:'🧴',pass:'🪪'});
Object.assign(NM,{spore:'Spora Cahaya',petal:'Kelopak Semi',leafg:'Daun Emas',ember:'Inti Merah',cureL:'Penawar Lumut',pass:'Kartu Akses'});
['spore','petal','leafg','ember','cureL','pass'].forEach(k=>{IK.push(k);inv[k]=0;chestInv[k]=0;prevC[k]=0;st[k]=0});inv.isw5=0;
BMN.push('Hutan Musim Gugur','Padang Musim Semi','Rawa Jamur Cahaya','Padang Lumut Merah','Zona Stasiun');BMI.push('🍂','🌸','🍄','🔴','🏭');BMC.push('#d9822a','#f0a0c0','#30c0a0','#b02020','#8a8a92');
const BIO_NEW=['','','','','','🍂 Hutan Musim Gugur\nDaun emas berguguran. Tebang pohon untuk Daun Emas.','🌸 Padang Musim Semi\nUdara segar memulihkan tubuhmu pelan-pelan. Tebang pohon bunga untuk Kelopak Semi.','🍄 Rawa Jamur Cahaya\nSpora melayang, tenagamu cepat terkuras. Panen jamur untuk Spora Cahaya.','🔴 Padang Lumut Merah\nSumber wabah! Zombie Lumut berkeliaran. Kristal Merah menyimpan Inti Merah.','🏭 Zona Stasiun\nStasiun Wanara. Hati-hati, penjaga zombie berpatroli.'];
// ---------- tanah & pohon musim ----------
GB[5]=gbx(['#b8702e','#b06828','#c27a34','#a96024'],'#7a3f14',10);GB[6]=gbx(['#8fd070','#88c868','#98d878','#80c060'],'#f6b0cc',9);GB[7]=gbx(['#1c4a48','#1a4442','#205250','#183e3c'],'#48f0c8',9);GB[8]=gbx(['#6a2018','#601c14','#74261c','#5a1810'],'#e0402e',10);GB[9]=gbx(['#8c8c92','#868690','#92929a','#7e7e86'],'#686870',7);
const tA=treeX(['#a8441a','#dc8a2c','#f4c050'],'#4a3020',{round:1}),tSp=treeX(['#dc78a2','#f4a8c6','#ffd8e8'],'#5a3a2a',{round:1}),tM=treeX(['#14806e','#2cc0a0','#a8ffe4'],'#3a2a4a',{round:1}),tR=treeX(['#3a0e0c','#5a1814','#7e2a22'],'#2a1010',{roots:1});
const bloom=mk(32,26,x=>{sh(x,[16,13],22);[[9,14],[20,11],[15,18]].forEach(([a,b],i)=>{rc(x,'#3f8a2a',a,b,2,8);x.fillStyle=['#ff7ab0','#ffd24a','#fff'][i];x.beginPath();x.arc(a+1,b,5,0,7);x.fill();rc(x,'#ffe066',a,b-1,3,3)})});
const gshroom=mk(32,26,x=>{sh(x,[16,13],22);[[9,17,7],[21,14,6],[15,20,5]].forEach(([a,b,r])=>{rc(x,'#d8fff0',a-1,b,3,8);x.fillStyle='#17a98a';x.beginPath();x.ellipse(a,b,r,r*.6,0,Math.PI,0);x.fill();rc(x,'#b8ffe6',a-2,b-3,2,2);rc(x,'#b8ffe6',a+2,b-2,2,2)})});
const redc=fe=>mk(32,34,x=>{sh(x,[16,16],30);x.fillStyle='#7a1010';x.beginPath();x.moveTo(5,30);x.lineTo(9,8);x.lineTo(13,26);x.lineTo(17,2);x.lineTo(22,24);x.lineTo(26,11);x.lineTo(29,30);x.fill();x.fillStyle='#e03a2a';x.beginPath();x.moveTo(11,28);x.lineTo(17,4);x.lineTo(22,26);x.fill();x.fillStyle='#ff9a80';x.fillRect(16,8,2,12)});
BS[5]={1:[tA,tA],2:[rockX('#8a7a6a','#b8a890')],3:[rockX('#8a7a6a','#b8a890',null,1)]};
BS[6]={1:[tSp,tSp],2:[rockX('#a8a8b8','#d8d8e8')],3:[rockX('#a8a8b8','#d8d8e8',null,1)],4:[bloom]};
BS[7]={1:[tM,tM],2:[rockX('#2a6a66','#48a89e','moss')],3:[rockX('#2a6a66','#48a89e','moss',1)],4:[gshroom]};
BS[8]={1:[tR,tR],2:[rockX('#5a2828','#8a3c3c')],3:[redc()]};
// ---------- objek landmark (kind 60+) ----------
const LM={};let lmk=60;const lmDef=(id,w,h,draw,opt={})=>{const k=lmk++;LM[id]=k;SPR[k]=[mk(w,h,draw)];HP[k]=900;SOL.add(k);if(opt.light)LK[k]=opt.light;return k};
const KF=lmDef('fence',32,34,x=>{
 x.fillStyle='rgba(0,0,0,.25)';x.fillRect(0,30,32,3);
 x.fillStyle='rgba(200,210,225,.08)';x.fillRect(0,9,32,21);
 x.strokeStyle='rgba(208,216,228,.8)';x.lineWidth=.9;
 for(let i=-24;i<32;i+=4){x.beginPath();x.moveTo(i,9);x.lineTo(i+21,30);x.stroke();x.beginPath();x.moveTo(i+21,9);x.lineTo(i,30);x.stroke()}
 [[7,'#aeb6c2'],[29,'#8a929e']].forEach(([y,c])=>{x.fillStyle=c;x.fillRect(0,y,32,2.4);x.fillStyle='rgba(255,255,255,.5)';x.fillRect(0,y,32,.8)});
 const pg=x.createLinearGradient(14,0,18,0);pg.addColorStop(0,'#c0c7d1');pg.addColorStop(1,'#5d646e');x.fillStyle=pg;x.fillRect(14,3,4,29);x.fillStyle='#454b54';x.fillRect(13,2,6,2);
 x.strokeStyle='#9aa2ae';x.lineWidth=1;for(let a=0;a<32;a+=4){x.beginPath();x.ellipse(a+2,4.5,2.5,2.2,0,0,7);x.stroke()}
 x.strokeStyle='#707884';x.beginPath();x.moveTo(0,4.5);x.lineTo(32,4.5);x.stroke()});
const KG=lmDef('gate',32,38,x=>{
 sh(x,[16,14],35);
 [0,27].forEach(a=>{const g=x.createLinearGradient(a,0,a+5,0);g.addColorStop(0,'#5a606a');g.addColorStop(1,'#2a2e36');x.fillStyle=g;x.fillRect(a,3,5,32);x.fillStyle='#d9a82a';x.fillRect(a,3,5,3);x.fillStyle='#1c1f25';x.fillRect(a-1,33,7,3)});
 x.fillStyle='#9aa2ae';for(let i=0;i<5;i++)x.fillRect(7+i*4.6,10,2,22);
 [8,26].forEach(y=>{x.fillStyle='#1c1f25';x.fillRect(5,y,22,4);x.fillStyle='#e8c02a';for(let i=0;i<6;i++){x.beginPath();x.moveTo(5+i*4,y+4);x.lineTo(8+i*4,y);x.lineTo(10+i*4,y);x.lineTo(7+i*4,y+4);x.closePath();x.fill()}});
 x.fillStyle='#b02020';v9rr(x,9,14,14,9,1.5);x.fill();x.strokeStyle='#fff';x.lineWidth=1;x.stroke();
 x.fillStyle='#fff';x.beginPath();x.moveTo(16,15.5);x.lineTo(20,21.5);x.lineTo(12,21.5);x.closePath();x.fill();x.fillStyle='#b02020';x.fillRect(15.4,17.5,1.2,2.2);x.fillRect(15.4,20,1.2,1.1)});
const KR=lmDef('radio',40,100,x=>{
 sh(x,[20,12],96);
 x.strokeStyle='#c4cad4';x.lineWidth=1.8;[-1,1].forEach(s=>{x.beginPath();x.moveTo(20+s*1.2,6);x.lineTo(20+s*12,94);x.stroke()});
 x.strokeStyle='#7b838f';x.lineWidth=1.2;x.beginPath();x.moveTo(20,6);x.lineTo(20,94);x.stroke();
 x.strokeStyle='#aab1bc';x.lineWidth=1;
 for(let j=0;j<9;j++){const y0=6+j/9*88,y1=6+(j+1)/9*88,w0=1.2+j/9*10.8,w1=1.2+(j+1)/9*10.8;x.beginPath();x.moveTo(20-w0,y0);x.lineTo(20+w1,y1);x.moveTo(20+w0,y0);x.lineTo(20-w1,y1);x.moveTo(20-w1,y1);x.lineTo(20+w1,y1);x.stroke()}
 x.fillStyle='#656c78';x.fillRect(12,38,16,3);
 const dg=x.createRadialGradient(30,34,1,31,36,8);dg.addColorStop(0,'#fff');dg.addColorStop(1,'#aab3bd');x.fillStyle=dg;x.beginPath();x.ellipse(31,36,6,7,-.4,0,7);x.fill();x.strokeStyle='#6b727d';x.lineWidth=1;x.stroke();x.fillStyle='#6b727d';x.fillRect(26,35,5,1.4);
 x.strokeStyle='#c4cad4';x.lineWidth=1.4;x.beginPath();x.moveTo(20,6);x.lineTo(20,1);x.stroke();
 const lg=x.createRadialGradient(20,4,0,20,4,7);lg.addColorStop(0,'rgba(255,60,40,.9)');lg.addColorStop(1,'rgba(255,60,40,0)');x.fillStyle=lg;x.fillRect(13,-3,14,14);x.fillStyle='#ff4a3a';x.beginPath();x.arc(20,4,2.2,0,7);x.fill();x.fillStyle='#ffd0c0';x.fillRect(19,3,1.2,1.2);
 x.fillStyle='#4a4f58';x.fillRect(5,93,8,3);x.fillRect(27,93,8,3)},{light:[-70,110]});
const KW=lmDef('wall',32,40,x=>{
 sh(x,[16,14],37);
 const fg=x.createLinearGradient(0,6,0,36);fg.addColorStop(0,'#9aa0aa');fg.addColorStop(1,'#666b75');x.fillStyle=fg;x.fillRect(0,6,32,30);
 x.fillStyle='rgba(0,0,0,.18)';x.fillRect(0,20,32,1);x.fillRect(15,13,1,23);x.fillRect(31,13,1,23);x.fillStyle='rgba(255,255,255,.12)';x.fillRect(0,21,32,1);
 [3,19].forEach(a=>{x.fillStyle='#2a323c';x.fillRect(a-1,13,12,9);const wg=x.createLinearGradient(a,14,a+10,21);wg.addColorStop(0,'#7fb4d8');wg.addColorStop(.5,'#3c6a90');wg.addColorStop(1,'#1f3a55');x.fillStyle=wg;x.fillRect(a,14,10,7);x.fillStyle='rgba(255,255,255,.35)';x.beginPath();x.moveTo(a+1,21);x.lineTo(a+5,14);x.lineTo(a+7,14);x.lineTo(a+3,21);x.closePath();x.fill();x.fillStyle='#d0d4da';x.fillRect(a-1,22,12,1.5)});
 const cg=x.createLinearGradient(0,0,0,12);cg.addColorStop(0,'#c4c8d0');cg.addColorStop(1,'#8d929c');x.fillStyle=cg;x.fillRect(0,0,32,12);
 x.fillStyle='rgba(255,255,255,.45)';x.fillRect(0,0,32,1.5);x.fillStyle='rgba(0,0,0,.25)';x.fillRect(0,10,32,2);x.fillStyle='#585d66';x.fillRect(0,12,32,1.5);
 x.fillStyle='#6c717b';x.fillRect(6,3,8,4);x.fillStyle='#434852';for(let i=0;i<4;i++)x.fillRect(7+i*2,4,1,2);
 x.fillStyle='rgba(0,0,0,.28)';x.fillRect(0,31,32,5)});
const KT=lmDef('term',32,34,x=>{
 sh(x,[16,13],31);
 const dg=x.createLinearGradient(0,20,0,31);dg.addColorStop(0,'#59606c');dg.addColorStop(1,'#2e333b');x.fillStyle=dg;x.fillRect(2,19,28,12);x.fillStyle='#7a8290';x.fillRect(2,19,28,2);
 x.fillStyle='#22262d';v9rr(x,6,3,20,16,1.5);x.fill();
 const sg=x.createLinearGradient(8,5,24,17);sg.addColorStop(0,'#1f7a50');sg.addColorStop(1,'#0c3a28');x.fillStyle=sg;x.fillRect(8,5,16,12);
 x.fillStyle='#43ff9a';[[9,7,10],[9,10,7],[9,13,12]].forEach(([a,b,w])=>x.fillRect(a,b,w,1.4));
 x.fillStyle='rgba(255,255,255,.12)';x.beginPath();x.moveTo(8,5);x.lineTo(16,5);x.lineTo(10,17);x.lineTo(8,17);x.closePath();x.fill();
 x.fillStyle='#3a3f48';x.fillRect(14,19,4,2);x.fillStyle='#1a1d22';x.fillRect(7,23,18,5);x.fillStyle='#8d95a2';for(let i=0;i<6;i++)for(let j=0;j<2;j++)x.fillRect(8+i*3,24+j*2,2,1.2);
 const gl=x.createRadialGradient(16,11,1,16,11,16);gl.addColorStop(0,'rgba(60,255,150,.25)');gl.addColorStop(1,'rgba(60,255,150,0)');x.fillStyle=gl;x.fillRect(0,0,32,30)},{light:[-18,70]});
const KC=lmDef('cont',32,44,x=>{
 sh(x,[16,15],41);
 const bg=x.createLinearGradient(0,14,0,38);bg.addColorStop(0,'#3d93b8');bg.addColorStop(1,'#1f5873');x.fillStyle=bg;x.fillRect(0,14,32,24);
 for(let i=0;i<32;i+=3){x.fillStyle=i%6?'rgba(0,0,0,.18)':'rgba(255,255,255,.12)';x.fillRect(i,14,1.5,24)}
 const tg=x.createLinearGradient(0,8,0,15);tg.addColorStop(0,'#6fc0e0');tg.addColorStop(1,'#3d93b8');x.fillStyle=tg;x.fillRect(0,8,32,7);x.fillStyle='rgba(0,0,0,.2)';for(let i=0;i<32;i+=4)x.fillRect(i,9,1,5);
 x.fillStyle='rgba(255,255,255,.5)';x.fillRect(0,8,32,1);
 x.fillStyle='#22272e';x.fillRect(0,13,4,5);x.fillRect(28,13,4,5);x.fillRect(0,34,4,4);x.fillRect(28,34,4,4);
 x.fillStyle='rgba(0,0,0,.45)';x.fillRect(15.5,15,1.2,22);
 x.fillStyle='#b9c1cc';[8,12,20,24].forEach(a=>x.fillRect(a,17,1.2,18));x.fillStyle='#d9c24a';[7,11,19,23].forEach(a=>x.fillRect(a,24,3,2));
 x.fillStyle='#e8e8e8';x.fillRect(6,36,20,1.2);x.fillStyle='rgba(150,70,30,.35)';x.fillRect(4,28,3,10);x.fillRect(22,30,2,8);
 x.fillStyle='rgba(0,0,0,.3)';x.fillRect(0,38,32,3)});
const KRN=lmDef('rune',32,48,x=>{
 sh(x,[16,13],44);
 const sg=x.createLinearGradient(6,0,26,0);sg.addColorStop(0,'#7a8392');sg.addColorStop(.5,'#58606d');sg.addColorStop(1,'#2e343e');x.fillStyle=sg;
 x.beginPath();x.moveTo(7,44);x.lineTo(5,20);x.lineTo(9,9);x.lineTo(15,5);x.lineTo(22,8);x.lineTo(26,17);x.lineTo(25,44);x.closePath();x.fill();
 x.strokeStyle='rgba(255,255,255,.25)';x.lineWidth=1;x.beginPath();x.moveTo(5,20);x.lineTo(9,9);x.lineTo(15,5);x.stroke();
 x.fillStyle='#4f7a34';x.beginPath();x.ellipse(11,43,6,3,0,0,7);x.fill();x.beginPath();x.ellipse(21,42,4,2.5,0,0,7);x.fill();
 x.save();x.shadowColor='#4aa8ff';x.shadowBlur=7;x.strokeStyle='#8ad0ff';x.lineWidth=1.6;x.beginPath();x.arc(16,20,5,0,7);x.moveTo(16,13);x.lineTo(16,35);x.moveTo(10,28);x.lineTo(16,32);x.lineTo(22,28);x.moveTo(11,36);x.lineTo(21,36);x.stroke();x.restore()},{light:[-20,90]});
const KGM=lmDef('gmush',48,64,x=>{
 sh(x,[24,16],60);
 const gg=x.createRadialGradient(24,58,2,24,58,22);gg.addColorStop(0,'rgba(60,255,200,.28)');gg.addColorStop(1,'rgba(60,255,200,0)');x.fillStyle=gg;x.fillRect(0,40,48,24);
 const st=x.createLinearGradient(18,0,31,0);st.addColorStop(0,'#fff3e0');st.addColorStop(1,'#b8cdbd');x.fillStyle=st;x.beginPath();x.moveTo(19,58);x.quadraticCurveTo(21,46,20,30);x.lineTo(29,30);x.quadraticCurveTo(28,46,30,58);x.closePath();x.fill();
 x.fillStyle='#d7efe0';x.beginPath();x.ellipse(24.5,40,6.5,2.2,0,0,7);x.fill();
 x.fillStyle='#0d6a56';x.beginPath();x.ellipse(24,31,21,5,0,0,Math.PI);x.fill();
 x.strokeStyle='rgba(120,255,220,.5)';x.lineWidth=.7;for(let i=0;i<10;i++){x.beginPath();x.moveTo(24,30);x.lineTo(5+i*4.2,33+(i%2));x.stroke()}
 const cg=x.createRadialGradient(18,16,2,24,28,24);cg.addColorStop(0,'#5af0cc');cg.addColorStop(.55,'#17a98a');cg.addColorStop(1,'#0b5f55');x.fillStyle=cg;x.beginPath();x.ellipse(24,30,23,19,0,Math.PI,0);x.closePath();x.fill();
 x.fillStyle='rgba(220,255,245,.9)';[[11,24,2.6],[22,14,3.2],[34,22,2.6],[17,27,1.8],[30,28,2],[26,20,1.6]].forEach(([a,b,r])=>{x.beginPath();x.arc(a,b,r,0,7);x.fill()});
 x.strokeStyle='rgba(180,255,235,.6)';x.lineWidth=1;x.beginPath();x.ellipse(24,30,22,18,0,Math.PI*1.1,Math.PI*1.5);x.stroke()},{light:[-30,120]});
const KWR=lmDef('wreck',96,56,x=>{
 x.fillStyle='rgba(0,0,0,.3)';x.beginPath();x.ellipse(64,51,33,5,0,0,7);x.fill();
 const hg=x.createLinearGradient(0,18,0,50);hg.addColorStop(0,'#6a4c2e');hg.addColorStop(1,'#2a1c10');
 x.fillStyle=hg;x.beginPath();x.moveTo(32,34);x.quadraticCurveTo(34,24,44,20);x.lineTo(84,17);x.quadraticCurveTo(92,18,94,28);x.lineTo(90,44);x.quadraticCurveTo(64,54,38,48);x.quadraticCurveTo(32,44,32,34);x.closePath();x.fill();
 x.strokeStyle='rgba(0,0,0,.4)';x.lineWidth=1;for(let i=0;i<5;i++){x.beginPath();x.moveTo(34+i*.6,26+i*4.5);x.quadraticCurveTo(64,22+i*5.2,92-i*.6,24+i*4.2);x.stroke()}
 x.fillStyle='#8c2a24';x.beginPath();x.moveTo(36,40);x.quadraticCurveTo(64,47,91,37);x.lineTo(91,40);x.quadraticCurveTo(64,51,36,44);x.closePath();x.fill();
 x.fillStyle='#d8d0b0';x.fillRect(50,8,26,10);x.fillStyle='#8a7e5a';x.fillRect(50,8,26,2);x.fillStyle='#2a3a48';[53,61,69].forEach(a=>x.fillRect(a,11,5,4));
 x.fillStyle='#1a1410';[[44,30,3],[58,36,2.4],[76,32,3.4],[86,40,2]].forEach(([a,b,r])=>{x.beginPath();x.arc(a,b,r,0,7);x.fill()});
 x.strokeStyle='#2a1c10';x.lineWidth=3;x.beginPath();x.moveTo(60,18);x.lineTo(56,-1);x.stroke();x.lineWidth=1;x.strokeStyle='#5a4630';x.beginPath();x.moveTo(56,2);x.lineTo(78,20);x.moveTo(56,2);x.lineTo(40,24);x.stroke();
 x.fillStyle='rgba(230,222,196,.92)';x.beginPath();x.moveTo(57,3);x.lineTo(70,5);x.lineTo(68,12);x.lineTo(72,15);x.lineTo(58,17);x.closePath();x.fill();
 x.strokeStyle='#5a4630';x.lineWidth=2;[[34,31,40,21],[38,36,43,24]].forEach(([a,b,c,d])=>{x.beginPath();x.moveTo(a,b);x.lineTo(c,d);x.stroke()});
 const sg=x.createLinearGradient(0,44,0,54);sg.addColorStop(0,'#e0c98a');sg.addColorStop(1,'#c7ab68');x.fillStyle=sg;x.beginPath();x.moveTo(30,50);x.quadraticCurveTo(46,40,64,46);x.quadraticCurveTo(84,40,98,50);x.lineTo(98,54);x.lineTo(30,54);x.closePath();x.fill()});
const KWI=lmDef('wnone',1,1,x=>{});
const KCR=lmDef('crater',96,60,x=>{
 x.fillStyle='rgba(0,0,0,.35)';x.beginPath();x.ellipse(64,45,34,13,0,0,7);x.fill();
 const rg=x.createLinearGradient(0,26,0,50);rg.addColorStop(0,'#6a2a20');rg.addColorStop(1,'#2a0c0a');x.fillStyle=rg;x.beginPath();x.ellipse(64,40,31,14,0,0,7);x.fill();
 x.strokeStyle='rgba(255,120,80,.35)';x.lineWidth=1;x.beginPath();x.ellipse(64,40,31,14,0,Math.PI*1.1,Math.PI*1.8);x.stroke();
 x.fillStyle='#1c0606';x.beginPath();x.ellipse(64,41,23,9,0,0,7);x.fill();
 const lv=x.createRadialGradient(64,42,1,64,42,16);lv.addColorStop(0,'#ffe09a');lv.addColorStop(.35,'#ff7a2a');lv.addColorStop(1,'rgba(160,20,10,0)');x.fillStyle=lv;x.beginPath();x.ellipse(64,42,18,6.5,0,0,7);x.fill();
 x.strokeStyle='#ffb050';x.lineWidth=1;x.beginPath();x.moveTo(52,42);x.quadraticCurveTo(58,40,62,43);x.moveTo(66,41);x.quadraticCurveTo(72,44,77,41);x.stroke();
 x.fillStyle='#4a1810';[[36,38,5],[92,36,5],[44,28,4],[84,28,4.5]].forEach(([a,b,r])=>{x.beginPath();x.moveTo(a-r,b+3);x.lineTo(a-r*.4,b-r);x.lineTo(a+r*.6,b-r*.7);x.lineTo(a+r,b+3);x.closePath();x.fill()})},{light:[-18,170]});
const KGT=lmDef('gtree',80,120,x=>{
 x.fillStyle='rgba(0,0,0,.3)';x.beginPath();x.ellipse(40,114,30,7,0,0,7);x.fill();
 const tg=x.createLinearGradient(22,0,58,0);tg.addColorStop(0,'#6a4a2e');tg.addColorStop(.5,'#4a3020');tg.addColorStop(1,'#2a1a10');x.fillStyle=tg;
 x.beginPath();x.moveTo(12,116);x.quadraticCurveTo(26,106,28,90);x.lineTo(28,52);x.lineTo(52,52);x.lineTo(52,90);x.quadraticCurveTo(54,106,68,116);x.quadraticCurveTo(54,112,40,112);x.quadraticCurveTo(26,112,12,116);x.closePath();x.fill();
 x.strokeStyle='rgba(0,0,0,.3)';x.lineWidth=1;for(let i=0;i<6;i++){x.beginPath();x.moveTo(30+i*4,54);x.quadraticCurveTo(29+i*4.4,86,28+i*5,110);x.stroke()}
 x.fillStyle='#120a06';x.beginPath();x.ellipse(40,100,6,10,0,Math.PI,0);x.lineTo(46,110);x.lineTo(34,110);x.closePath();x.fill();
 [[40,34,38,32,'#7a2c10'],[22,40,20,18,'#9a3c14'],[58,40,20,18,'#9a3c14'],[40,28,30,24,'#c0561c'],[36,24,22,16,'#e0902e'],[56,26,12,10,'#d27a28'],[28,18,12,8,'#f6c860']].forEach(([a,b,rx,ry,c])=>{const g=x.createRadialGradient(a-rx*.3,b-ry*.4,2,a,b,Math.max(rx,ry));g.addColorStop(0,v9s(c,.3));g.addColorStop(1,c);x.fillStyle=g;x.beginPath();x.ellipse(a,b,rx,ry,0,0,7);x.fill()});
 x.fillStyle='rgba(255,230,140,.6)';[[20,24],[34,14],[50,22],[62,34],[30,40],[48,38],[14,38]].forEach(([a,b])=>{x.beginPath();x.arc(a,b,1.8,0,7);x.fill()})});
const KCT=lmDef('crate',32,32,x=>{
 x.fillStyle='rgba(0,0,0,.28)';x.beginPath();x.ellipse(16,29,14,3.4,0,0,7);x.fill();
 const fg=x.createLinearGradient(0,14,0,28);fg.addColorStop(0,'#a67e44');fg.addColorStop(1,'#6a4c24');x.fillStyle=fg;x.fillRect(3,14,26,14);
 const tg=x.createLinearGradient(0,6,0,14);tg.addColorStop(0,'#c49a58');tg.addColorStop(1,'#a67e44');x.fillStyle=tg;x.fillRect(3,6,26,8);
 x.fillStyle='rgba(0,0,0,.3)';[11,17,23].forEach(a=>x.fillRect(a,6,1,22));x.fillRect(3,14,26,1.2);
 x.fillStyle='#3a3f48';x.fillRect(3,6,3,22);x.fillRect(26,6,3,22);x.fillStyle='#8a8f98';[[4,8],[4,24],[27,8],[27,24]].forEach(([a,b])=>x.fillRect(a,b,1.2,1.2));
 x.fillStyle='#e8d8a0';x.fillRect(11,17,10,7);x.fillStyle='#b02020';x.fillRect(15,18.5,2,4);x.fillRect(13,20,6,1.2)},{light:[-8,60]});
const LMK=new Set(Object.values(LM));
// ---------- posisi landmark ----------
const l2w=(u,v)=>[Math.round(I2X+u*cR-v*sR),Math.round(I2Y+u*sR+v*cR)];
const [SX,SY]=l2w(-4,2),[CRX,CRY]=l2w(0,-72),[RNX,RNY]=l2w(42,-4),[GTX,GTY]=l2w(-40,-6);
const put=(x,y,k,hp)=>{const i=y*N+x;if(x<2||y<2||x>=N-2||y>=N-2||SITE_AT[i])return;o[i]=k;oh[i]=hp||HP[k]||1;fl[i]=0};
const land=(x,y,b)=>{const i=y*N+x;if(x<2||y<2||x>=N-2||y>=N-2)return;if(g[i]!=2){g[i]=2;}o[i]=0;oh[i]=0;fl[i]=0;if(b!=null)bm[i]=b};
const disc=(cx_,cy_,r,b)=>{for(let y=cy_-r;y<=cy_+r;y++)for(let x=cx_-r;x<=cx_+r;x++)if((x-cx_)**2+(y-cy_)**2<=r*r)land(x,y,b)};
// stasiun
const SRC={x0:SX-14,x1:SX+14,y0:SY-10,y1:SY+10},GATE={x:SRC.x0,y:SY};
disc(SX,SY,17,9);for(let y=SRC.y0-1;y<=SRC.y1+1;y++)for(let x=SRC.x0-1;x<=SRC.x1+1;x++)land(x,y,9);
for(let x=SRC.x0;x<=SRC.x1;x++){put(x,SRC.y0,KF);put(x,SRC.y1,KF)}for(let y=SRC.y0;y<=SRC.y1;y++){put(SRC.x0,y,KF);put(SRC.x1,y,KF)}
put(GATE.x,GATE.y,KG);
const LAB={x0:SX-4,x1:SX+6,y0:SY-8,y1:SY-2};
for(let x=LAB.x0;x<=LAB.x1;x++){put(x,LAB.y0,KW);put(x,LAB.y1,KW)}for(let y=LAB.y0;y<=LAB.y1;y++){put(LAB.x0,y,KW);put(LAB.x1,y,KW)}
{const dx=SX+1;const i=LAB.y1*N+dx;o[i]=0;oh[i]=0}
put(LAB.x0+1,LAB.y0+1,KT);put(LAB.x0+3,LAB.y0+1,12,HP[12]);put(LAB.x1-1,LAB.y0+1,16,HP[16]);put(LAB.x1-1,LAB.y1-1,KT);
put(SX+11,SY+5,KR);[[SX-10,SY+5],[SX-8,SY+5],[SX+9,SY-7],[SX-10,SY-6],[SX-3,SY+7],[SX+4,SY+8]].forEach(([x,y])=>put(x,y,KC));
const WIRA_P={x:(SX+1.5)*T,y:(LAB.y0+4.3)*T},LAB_FRONT={x:(SX+1.5)*T,y:(LAB.y1+1.6)*T},GATE_P={x:(GATE.x+1.6)*T,y:(GATE.y+.8)*T};
// kawah + kristal
disc(CRX,CRY,12,8);put(CRX,CRY,KCR);for(let a=0;a<16;a++){const x=Math.round(CRX+Math.cos(a/16*6.283)*(6+(a%3))),y=Math.round(CRY+Math.sin(a/16*6.283)*(4+(a%3)));if(!(x==CRX&&y==CRY))put(x,y,3,HP[3])}
// lingkaran batu + jamur raksasa
disc(RNX,RNY,7,7);for(let a=0;a<6;a++)put(Math.round(RNX+Math.cos(a/6*6.283)*5),Math.round(RNY+Math.sin(a/6*6.283)*4),KRN);
for(let n=0;n<70;n++){const[u,v]=[R(8,62),R(-48,34)],[x,y]=l2w(u,v),i=y*N+x;if(g[i]==2&&bm[i]==7&&!o[i]&&Math.hypot(x-RNX,y-RNY)>9)put(x,y,KGM)}
// pohon raksasa
disc(GTX,GTY,4,5);put(GTX,GTY,KGT);
// bangkai kapal di pantai barat pulau seberang
let WRX=0,WRY=0;{const[x0_,y0_]=l2w(-70,12);let bx_=-1,by_=-1,bd=1e9;for(let y=y0_-30;y<=y0_+30;y++)for(let x=I2X-110;x<I2X-20;x++){const i=y*N+x;if(g[i]==2&&g[i+1]==2&&g[i-N]==2&&g[i+N]==2&&Math.hypot(x-x0_,y-y0_)<bd&&bm[i]==5){bd=Math.hypot(x-x0_,y-y0_);bx_=x;by_=y}}WRX=bx_+4;WRY=by_;disc(WRX+1,WRY,5,5);disc(WRX-3,WRY+3,3,5);put(WRX,WRY,KWR);put(WRX+1,WRY,KWI)}
// pos pantau (pantai utara pulau utama) & dermaga timur (peta laut)
let POSX=0,POSY=0,DMX=0,DMY=0;{const px=C+12;let y=4;while(y<C&&!g[y*N+px])y++;POSX=px;POSY=y+4;disc(POSX,POSY,3,null);put(POSX,POSY,KR);
 const ry=C-6;let x=C+100;while(x>C&&!g[ry*N+x])x--;DMX=x-2;DMY=ry;disc(DMX,DMY,2,null);put(DMX,DMY,KCT)}
const O0=o.slice(),OH0=oh.slice(),FL0=fl.slice(),BM0=bm.slice();
// peta & jejak
const LMP={station:()=>({x:(SX+.5)*T,y:(SY+.5)*T}),wreck:()=>({x:(WRX+.5)*T,y:(WRY+1.4)*T}),crater:()=>({x:(CRX+.5)*T,y:(CRY+2.4)*T}),pos:()=>({x:(POSX+.5)*T,y:(POSY+1.6)*T}),dock:()=>({x:(DMX+.5)*T,y:(DMY+1.6)*T}),gate:()=>({x:GATE_P.x,y:GATE_P.y})};
for(let y=0;y<N;y++)for(let x=0;x<N;x++)if(ex[y*N+x])pm(x,y);

// ---------- tokoh cerita di Pulau Seberang ----------
const sv0=SF.voice;SF.voice=w=>sv0(typeof w=='string'?(w=='wira'?2:1):w);
const CAST={wira:{n:'Dr. Wira',pal:{s:'#d8b090',sh:'#e8ecef',p:'#3a4a5a',h:'#c8c8c8'}},laras:{n:'Laras',pal:{s:'#e0b088',sh:'#d0702a',p:'#2a2a3a',h:'#1a1010'}}};
function whoName(w){return typeof w=='number'?NPCS[w].n:CAST[w]?CAST[w].n:'penduduk'}
dlgShow=function(){const[w,s]=DLG.lines[DLG.i],n=typeof w=='string'?CAST[w]:w<0?null:NPCS[w];DLG.n=0;DLG.txt=s.replace(/\bNak\b/g,PN||'Nak');$('dnm').textContent=n?n.n:PN||'Kamu';$('dch').innerHTML='';
 const pc=$('dpc'),g_=pc.getContext('2d'),old=cx;g_.clearRect(0,0,48,56);g_.imageSmoothingEnabled=false;cx=g_;try{if(n?!hbFaceNpc(pc,n.pal):!hbFace(pc))ch0(24,64,0,0,0,n?n.pal:ME,1.35,0,null)}finally{cx=old}
 clearInterval(DLG.iv);const D=DLG;D.iv=setInterval(()=>{D.n+=2;$('dtt').textContent=D.txt.slice(0,D.n);if(D.n>=D.txt.length){clearInterval(D.iv);dlgDone()}},22);$('dtt').textContent=''};
const wreckP=()=>({x:(WRX+.5)*T,y:(WRY+1.7)*T}),labIn={x:(SX+3.4)*T,y:(LAB.y0+4.5)*T};
const FIG=[
 {id:'laras',vis:()=>!!TF.land2||storyI>=SI(10),pos:()=>storyI<SI(12)?wreckP():storyI==SI(12)?GATE_P:labIn},
 {id:'wira',vis:()=>true,pos:()=>WIRA_P}];
FIG.forEach(f=>{f.x=()=>f.pos().x;f.y=()=>f.pos().y});
const vilPush0=vilPush;vilPush=function(L){vilPush0(L);const c=STORY[storyI];FIG.forEach(f=>{if(!f.vis())return;const q=f.pos(),dx=p.x-q.x,dy=p.y-q.y,d=Math.abs(dx)>Math.abs(dy)?(dx<0?3:2):(dy<0?1:0),m=CAST[f.id];
 L.push({y:q.y,f:()=>{ch0(q.x,q.y,d,t*2,0,m.pal,1,0,null);cx.textAlign='center';cx.font='bold 10px sans-serif';cx.fillStyle='#000';cx.fillText(m.n,q.x+1,q.y-47);cx.fillStyle='#ffe9a8';cx.fillText(m.n,q.x,q.y-48);
  if(c&&c.who==f.id&&c.f()>=c.m){cx.font='bold 13px sans-serif';cx.fillStyle='#ffd24a';cx.fillText('📖',q.x,q.y-60+Math.sin(t*5)*2)}}})})};
// ---------- data cerita: Bab 1 diberi nomor bab, Bab 2-4 ditambah ----------
const CHN=['','Hujan Merah','Seberang Lautan','Gerbang Wanara','Lubang Bor'];
STORY.forEach(c=>c.ch=1);
STORY[5].txt=STORY[5].txt.replace('<br><br><b>BAB 1 TAMAT. Kisah berlanjut...</b>','<br><br><b>Hujan Merah belum selesai. Bab 2 menunggumu di seberang lautan.</b>');
TALK[5][3]=[2,'Tapi kita tidak bisa berjalan ke Wanara. Stasiunnya berdiri di pulau seberang. Pak Tarno menyimpan petunjuknya.'];
TALK[5][2]=[2,'Begitu kita siap, kita menyeberang. Kita selamatkan pulau ini.'];
const cardCap=(n,t,s)=>({n,t,s});
const S2=(o_)=>{o_.ch=o_.ch;STORY.push(o_)};
S2({ch:2,n:'Mata di Utara',who:'auto',g:'Capai Pos Pantau di pantai utara (lewati Hutan Salju) dan kalahkan total 60 zombie',f:()=>Math.min(50,st.kill)+(TF.pos?10:0),m:60,pt:()=>TF.pos?null:LMP.pos(),r:{xp:60,fiber:4},ub:['batu'],
 cap:cardCap('BAB 2','Seberang Lautan','Wabah ini berasal dari seberang lautan'),
 brief:[[0,'Kamu sudah membuktikan diri, Nak. Tapi wabah ini tidak berhenti hanya karena kita bertahan.'],[2,'Dermaga lama Stasiun Wanara ada di tebing utara. Kalau cuaca cerah, dari sana tampak pulau tempat stasiunnya berdiri.'],[-1,'Jadi stasiunnya tidak ada di pulau ini?'],[2,'Bukan. Stasiun Wanara ada di pulau seberang. Pergilah ke Pos Pantau di pantai utara dan lihat sendiri.'],[0,'Hutan Salju sangat dingin. Buat Jaket Bulu dan ikuti penunjuk arah di kiri atas (G).']],
 txt:'Dari Pos Pantau di tebing utara, kamu melihat menara radio Stasiun Wanara berkedip merah di pulau seberang. Pulau itu seperti terbagi beberapa musim, dan kabut merah menggantung di sisi utaranya.'});
TALK.push([[-1,'(Dari ujung tebing, selat membentang. Jauh di seberang, sebuah menara radio berkedip merah.)'],[-1,'Itu Stasiun Wanara. Pulau di sekelilingnya tampak berbeda-beda: kuning, merah muda, hijau menyala.'],[-1,'Kabut merah menggantung di sisi utaranya. Itu pasti sumber hujan merah. Aku harus ke sana.']]);
S2({ch:2,n:'Peta Laut',who:'auto',g:'Ambil Peta Laut di Dermaga Timur (pantai gurun) dan bertahan sampai malam ke-15',f:()=>Math.min(15,ss.nights)+(TF.peta?1:0),m:16,pt:()=>TF.peta?null:LMP.dock(),r:{xp:70,wood:10},ub:['rakit','runcing'],
 brief:[[2,'Untuk menyeberang kita butuh rakit besar. Argantara menyimpan rancangannya di sebuah peti tua di dermaga timur.'],[2,'Dermaga itu ada di pantai Gurun Pasir, sebelah timur markasmu. Bawa air, di sana panas.']],
 txt:'Di peti tua dermaga timur, kamu menemukan Peta Laut dan lembar rancangan rakit besar bercap Argantara. Rakit itu bisa dibuat di Workbench.'});
TALK.push([[-1,'(Peti tua itu berisi gulungan Peta Laut dan lembar rancangan rakit besar bercap Argantara.)'],[-1,'Lautnya luas, pulau itu jauh di timur. Dengan rakit dari Workbench dan dayung, aku bisa menyeberang.']]);
S2({ch:2,n:'Rakit Penyeberangan',who:0,g:'Buat Rakit besar di Workbench dan bertahan sampai malam ke-18',f:()=>Math.min(18,ss.nights)+(inv.raft?1:0),m:19,r:{xp:90,iron:8,med:2},ub:['jebakan'],
 txt:'Pak Tarno memeriksa rakitmu. "Kayu, serat, dan besi, persis seperti rancangan Argantara." Kamu siap menyeberang dari pantai timur, tetapi pastikan perbekalanmu cukup.'});
TALK.push([[0,'Rakit sudah jadi. Kayu, serat, besi, persis seperti rancangan Argantara.'],[0,'Bawalah perban, makanan, dan senjata terbaikmu. Zombie di seberang lebih kuat dari yang di sini.'],[2,'Aku dan Bu Sari menjaga markas. Pulang kapan saja kamu butuh, rakitmu menunggu di pantai.'],[0,'Naiklah dari pantai timur: hadap laut, tekan E. Semoga selamat, Nak.']]);
S2({ch:2,n:'Menyeberang',who:'auto',g:'Naik rakit dari pantai dan mendarat di Pulau Seberang',f:()=>TF.land2?1:0,m:1,pt:()=>LMP.dock(),r:{xp:150,skp:1},ub:['beruang'],
 brief:[[1,'Satu hal lagi. Perjalanannya lama dan berbahaya. Laut lepas di sana luas dan menyimpan arus kuat. Ikuti pelampung ke timur.'],[1,'Kalau sudah siap, naik rakit dari pantai timur. Hadap laut, tekan E. Kami menunggumu di sini.']],
 txt:'Kamu menyeberangi selat dengan rakit dan mendarat di Pulau Seberang, pulau dengan musim berbeda-beda. Di pantai barat, bangkai sebuah kapal besar tersangkut di karang.'});
TALK.push([[-1,'(Kakimu menjejak pantai. Pulau ini seperti dilukis dengan empat musim sekaligus.)'],[-1,'Daun emas di barat, kelopak merah muda di selatan, cahaya hijau aneh di timur. Di utara, tanahnya memerah dan berkabut.'],[-1,'Dan di pantai itu, ada bangkai kapal besar. Mungkin ada yang selamat.']]);
S2({ch:2,n:'Bangkai Kapal',who:'laras',g:'Temui penyintas di bangkai kapal',f:()=>TF.land2?1:0,m:1,pt:()=>LMP.wreck(),r:{xp:100,iron:10},ub:['baja','besi'],
 txt:'Di bangkai kapal Argantara, kamu bertemu Laras, insinyur yang menyesali pekerjaannya. Gerbang Stasiun Wanara terkunci dan kartu aksesnya dipegang para penjaga yang sudah berubah menjadi zombie.'});
TALK.push([[ 'laras','Berhenti! ...Kamu bukan salah satu dari mereka. Kamu manusia?'],[-1,'Aku dari kapal riset Kirana. Aku mencari Dr. Wira.'],['laras','Dr. Wira masih hidup, terkurung di laboratorium Stasiun Wanara. Namaku Laras, insinyur Argantara.'],['laras','Aku ikut membangun bor itu. Mereka mengabaikan peringatan, dan aku menyesalinya setiap hari.'],['laras','Gerbang stasiun dikunci sistem. Kartu aksesnya ada pada para penjaga yang sudah berubah.'],['laras','Kalahkan dua belas zombie di pulau ini. Kartu mereka akan kukumpulkan. Temui aku lagi di sini.']]);
S2({ch:3,n:'Kartu Akses',who:'laras',g:'Kalahkan 40 zombie di Pulau Seberang',f:()=>Math.min(40,rb('n3a',TF.k2||0)),m:40,r:{xp:140,pass:1,iron:15},end:()=>openGate(),
 cap:cardCap('BAB 3','Gerbang Wanara','Rahasia di balik pagar kawat'),
 brief:[['laras','Hati-hati. Zombie di pulau ini lebih kuat, apalagi di Padang Lumut Merah dan sekitar stasiun.'],['laras','Bawa perban. Kalau terdesak, mundur ke pantai dan bangun menara jaga.']],
 txt:'Laras mengumpulkan kartu akses dari para penjaga zombie dan memprogram ulang gerbang. Gerbang Stasiun Wanara kini terbuka.'});
TALK.push([['laras','Kamu kembali! Dan kartu-kartu penjaga itu... bagus sekali.'],['laras','Kuprogram ulang sistemnya. Selesai. Gerbang Wanara terbuka sekarang.'],['laras','Laboratorium Dr. Wira ada di tengah stasiun. Aku menunggu di gerbang.'],[-1,'Terima kasih, Laras.']]);
S2({ch:3,n:'Masuk Stasiun',who:'auto',g:'Masuki gerbang Stasiun Wanara',f:()=>TF.stasiun?1:0,m:1,pt:()=>LMP.station(),r:{xp:100},
 txt:'Kamu melewati gerbang Stasiun Wanara. Radio-radio tua masih mengulang peringatan terakhir. Laboratorium Dr. Wira ada di tengah kompleks.'});
TALK.push([['laras','Kita di dalam. Dengar? Radio-radio itu masih mengulang peringatan terakhir.'],[-1,'Siapa yang masih menyalakannya?'],['laras','Tidak ada. Listriknya dari generator cadangan. Laboratorium ada di utara terminal. Dr. Wira pasti di sana.']]);
S2({ch:3,n:'Dr. Wira',who:'wira',g:'Temui Dr. Wira di laboratorium',f:()=>TF.stasiun?1:0,m:1,pt:()=>WIRA_P,r:{xp:150,skp:1},ub:['penawar'],
 txt:'Dr. Wira selamat. Ia menjelaskan bahwa sumber wabah adalah Inang Lumut di Lubang Bor. Penawarnya dibuat dari tiga bahan musim: Spora Cahaya, Kelopak Semi, dan Daun Emas.'});
TALK.push([['wira','Kamu... dari Kirana? Syukurlah. Kupikir semua orang di kapal itu sudah tiada.'],[-1,'Dr. Wira! Kami menemukan buku harianmu. Kamu menulis soal penawar.'],['wira','Benar. Lumut Merah adalah jamur purba yang bangkit saat Argantara mengebor terlalu dalam. Sumbernya Inang Lumut di Lubang Bor, di utara.'],['wira','Penawar kubuat dari tiga bahan musim: Spora Cahaya dari Rawa Jamur, Kelopak Semi dari Padang Semi, dan Daun Emas dari Hutan Gugur.'],['wira','Kumpulkan masing-masing empat. Kakiku terluka dan aku tidak bisa keluar. Racik di Workbench di sini.']]);
S2({ch:3,n:'Tiga Musim',who:'wira',g:'Kumpulkan 8 Spora Cahaya, 8 Kelopak Semi, 8 Daun Emas',f:()=>Math.min(8,st.spore)+Math.min(8,st.petal)+Math.min(8,st.leafg),m:24,
 pt:()=>st.spore<8?{x:(RNX+.5)*T,y:(RNY+1)*T}:st.petal<8?(()=>{const[x,y]=l2w(2,62);return{x:x*T,y:y*T}})():(()=>{const[x,y]=l2w(-30,-22);return{x:x*T,y:y*T}})(),r:{xp:200,skp:1,med:2},
 txt:'Kamu mengumpulkan bahan dari tiga musim Pulau Seberang: spora jamur bercahaya, kelopak bunga musim semi, dan daun emas musim gugur.'});
TALK.push([['wira','Tiga musim dalam satu pulau. Argantara menyebutnya anomali iklim. Aku menyebutnya keajaiban yang mereka rusak.'],['wira','Resepnya ada di menu Craft (C). Racik di Workbench, di sebelahku.']]);
S2({ch:3,n:'Racik Penawar',who:'wira',g:'Racik 1 Penawar Lumut di Workbench laboratorium',f:()=>ss.cureL||0,m:1,pt:()=>({x:(LAB.x0+3.5)*T,y:(LAB.y0+2.6)*T}),r:{xp:250,skp:1,med:3},
 txt:'Penawar Lumut berhasil diracik. Dr. Wira mengatakan penawar saja tidak cukup: Inang Lumut di Lubang Bor harus dibakar sampai habis.'});
TALK.push([['wira','Berhasil! Cairan ini melarutkan Lumut Merah dari tubuh korban. Sudah kucoba pada tikus lab: sembuh.'],[-1,'Jadi tinggal sumbernya.'],['wira','Ya. Penawar saja tidak cukup. Inang Lumut harus dibakar.'],['wira','Lumut Merah takut panas. Kristal Merah di utara menyimpan panas bumi. Ambil intinya.']]);
S2({ch:4,n:'Inti Merah',who:'wira',g:'Kumpulkan 12 Inti Merah dari Kristal Merah / zombie Lumut',f:()=>Math.min(12,st.ember),m:12,pt:()=>({x:(CRX+.5)*T,y:(CRY+9)*T}),r:{xp:300,skp:2,ember:6},ub:['bara'],
 cap:cardCap('BAB 4','Lubang Bor','Sumber hujan merah'),
 brief:[['wira','Pergilah ke Padang Lumut Merah di utara. Pecahkan Kristal Merah di sana. Itu memancarkan panas.'],['wira','Zombie Lumut juga membawa inti panas, tapi jumlah mereka banyak. Berhati-hatilah.']],
 txt:'Kamu mengumpulkan Inti Merah, bahan untuk menempa Pedang Bara. Senjata ini akan melemahkan Inang Lumut.'});
TALK.push([['wira','Inti Merah! Hangat sekali. Ini cukup.'],['wira','Tempa Pedang Bara di Workbench, dari pedang besimu. Resepnya sudah terbuka di menu Craft.'],['wira','Menara Api juga ampuh melawan Lumut. Api membuat Inang melemah.']]);
S2({ch:4,n:'Menuju Lubang Bor',who:'auto',g:'Capai Lubang Bor di utara pulau',f:()=>TF.crater?1:0,m:1,pt:()=>LMP.crater(),r:{xp:120},
 txt:'Kamu tiba di tepi Lubang Bor. Uap panas naik berdenyut dari dasar lubang, tempat Inang Lumut tumbuh.'});
TALK.push([[-1,'(Tanah merah bergetar. Dari lubang raksasa itu, uap panas naik berdenyut seperti napas.)'],[-1,'Di dasar lubang, gumpalan lumut merah sebesar rumah bergerak pelan. Itu Inang Lumut.'],[-1,'Kalau aku membakarnya, hujan merah berhenti. Siapkan senjata, tinggal selangkah lagi.']]);
S2({ch:4,n:'Inang Lumut',who:'auto',g:'Kalahkan Inang Lumut di Lubang Bor',f:()=>TF.boss?1:0,m:1,pt:()=>LMP.crater(),r:{xp:600,skp:3,ember:10,iron:30},
 txt:'Inang Lumut meledak menjadi abu merah. Awan merah di langit mulai pecah.'});
TALK.push([[-1,'(Inang Lumut meledak menjadi abu merah. Awan merah di langit mulai pecah.)'],[-1,'Selesai... atau belum? Aku harus kembali ke Dr. Wira.']]);
S2({ch:4,n:'Hujan Terakhir',who:'wira',g:'Kembali ke Dr. Wira di laboratorium',f:()=>TF.boss?1:0,m:1,pt:()=>WIRA_P,r:{xp:500,skp:3,cureL:3},end:()=>setTimeout(()=>cine('finale',()=>{}),900),
 txt:'Hujan merah berhenti. Dr. Wira dan Laras akan menyebarkan penawar ke seluruh pulau, dan rekaman bor Argantara akan diserahkan kepada pihak berwenang.'});
TALK.push([['wira','Aku melihat langit dari jendela lab. Merah itu memudar.'],[-1,'Inang Lumut sudah padam, Dr. Wira.'],['wira','Terima kasih. Penawarnya akan kubawa dan kusebarkan ke seluruh pulau.'],['laras','Aku akan membuka rekaman bor Argantara dan menyerahkannya ke pihak berwenang. Mereka harus bertanggung jawab.'],['wira','Pulanglah ke Pak Tarno dan yang lain. Pulau Rimba akan sembuh.']]);
STORY.forEach((c,j)=>{if(!c.pt)c.pt=null});
// =================== V15: CERITA BAB 2-4 DIPERPANJANG (langkah cerita baru) ===================
const KPC={};function kNear(k){if(!KPC[k]){KPC[k]=[];for(let i=0;i<N*N;i++)if(o[i]==k)KPC[k].push(i)}let b=null,bd=1e9;KPC[k].forEach(i=>{if(o[i]!=k)return;const x=((i%N)+.5)*T,y=(Math.floor(i/N)+1.5)*T,d=Math.hypot(x-p.x,y-p.y);if(d<bd){bd=d;b={x,y}}});return b}
const rb=(k,v)=>{if(TF[k]==null)TF[k]=v;return Math.max(0,v-TF[k])};
const cnt=(...a)=>a.reduce((s,[v,m])=>s+Math.min(m,v||0),0);
const VPT=[()=>({x:(RNX+.5)*T,y:(RNY+1)*T}),()=>{const[x,y]=l2w(2,62);return{x:x*T,y:y*T}},()=>{const[x,y]=l2w(-30,-22);return{x:x*T,y:y*T}},()=>({x:(WRX+.5)*T,y:(WRY+1.7)*T})];
const vCount=()=>(TF.uA?1:0)+(TF.uB?1:0)+(TF.uC?1:0)+(TF.uD?1:0);
const NEWS={
'Mata di Utara':[
{ch:2,n:'Perbekalan Jauh',who:0,g:'Siapkan perbekalan di markas: 8 daging matang, 4 perban, 30 kayu',f:()=>cnt([inv.cooked,8],[inv.med,4],[inv.wood,30]),m:42,pt:null,r:{xp:80,iron:6,fiber:4},
 brief:[[0,'Kamu sudah melihat sendiri pulau di seberang itu. Sebelum memikirkan rakit, siapkan perbekalan dulu.'],[1,'Daging matang, perban, dan kayu cadangan. Perjalanan laut tidak punya warung di tengahnya.'],[2,'Kami yang menjaga markas saat kamu pergi. Jadi pastikan semuanya cukup dulu.']],
 txt:'Pak Tarno memeriksa tumpukan perbekalanmu satu per satu dan mengangguk puas. "Kamu belajar cepat, Nak."',
 tk:[[0,'Daging matang, perban, kayu. Lengkap. Kamu belajar cepat, Nak.'],[1,'Laut tidak kenal ampun. Bawa pulang dirimu dengan selamat.'],[0,'Sekarang kita pikirkan cara menyeberang.']]}],
'Rakit Penyeberangan':[
{ch:2,n:'Malam Sebelum Berlayar',who:2,g:'Pertahankan markas: lewati 3 malam lagi dan kalahkan 20 zombie',f:()=>Math.min(3,rb('n2n',ss.nights))+Math.min(20,rb('n2k',st.kill)),m:23,pt:null,r:{xp:130,iron:10,med:2},
 brief:[[2,'Rakitmu sudah jadi, tapi zombie makin ganas tiap malam. Sebelum pergi, buktikan markas ini sanggup bertahan.'],[2,'Perkuat dinding, jaga api tetap menyala, dan habisi yang datang. Tiga malam lagi saja.'],[1,'Kalau markas jebol saat kamu pergi, tidak ada yang bisa menolong kami.']],
 txt:'Tiga malam berlalu dan semua dinding tetap berdiri. Dimas tersenyum lega: kamu boleh berangkat.',
 tk:[[2,'Tiga malam, dan tidak satu pun dinding jebol. Aku tenang sekarang.'],[1,'Pergilah. Kami menjaga rumah ini sampai kamu pulang.'],[-1,'Terima kasih. Aku akan kembali.']]}],
'Bangkai Kapal':[
{ch:2,n:'Kemah Pantai Barat',who:'laras',g:'Dirikan kemah di pantai: bertahan 2 malam dan kalahkan 15 zombie di Pulau Seberang',f:()=>Math.min(2,rb('n3n',ss.nights))+Math.min(15,rb('n3k',TF.k2||0)),m:17,pt:()=>LMP.wreck(),r:{xp:120,iron:8,med:2},
 brief:[['laras','Sebelum bicara soal gerbang, kamu harus bertahan di pulau ini dulu. Zombie di sini tidak seperti di pulaumu.'],['laras','Bangun api dan dinding di dekat bangkai kapal, lalu lewati dua malam. Aku akan mengamati caramu bertarung.']],
 txt:'Dua malam di pantai barat Pulau Seberang terlewati. Laras mulai percaya kamu mampu menghadapi stasiun itu.',
 tk:[['laras','Dua malam di pulau ini dan kamu masih berdiri. Tidak banyak yang bisa.'],['laras','Baik. Sekarang aku percaya kamu sanggup. Dengarkan rencanaku soal gerbang.']]}],
'Dr. Wira':[
{ch:3,n:'Jejak Argantara',who:'wira',g:'Periksa terminal stasiun, batu rune, dan pohon raksasa',f:()=>(TF.term?1:0)+(TF.rune?1:0)+(TF.gtree?1:0),m:3,
 pt:()=>!TF.term?kNear(KT):!TF.rune?kNear(KRN):kNear(KGT),r:{xp:160,skp:1,iron:10},
 brief:[['wira','Sebelum meracik apa pun, aku ingin tahu seberapa banyak Argantara menyembunyikan dari kita.'],['wira','Periksa terminal di stasiun, batu berukir di pulau ini, dan pohon raksasa di hutan gugur. Semuanya mungkin menyimpan petunjuk.']],
 txt:'Terminal, batu rune, dan pohon raksasa memberi potongan teka-teki: pulau ini sudah ada jauh sebelum Argantara datang.',
 tk:[['wira','Terminal, batu rune, pohon raksasa. Semuanya menunjuk ke arah yang sama.'],['wira','Jamur purba itu hidup di sini jauh sebelum Argantara datang. Mereka hanya membangunkannya.'],[-1,'Berarti kita harus menghentikannya dari sumbernya.']]}],
'Tiga Musim':[
{ch:3,n:'Jaga Laboratorium',who:'wira',g:'Lindungi laboratorium: bertahan 3 malam dan kalahkan 25 zombie di Pulau Seberang',f:()=>Math.min(3,rb('n4n',ss.nights))+Math.min(25,rb('n4k',TF.k2||0)),m:28,pt:()=>WIRA_P,r:{xp:200,skp:1,med:3},
 brief:[['wira','Bahan sudah terkumpul, tapi meracik penawar butuh ketenangan. Zombie mencium bau bahan-bahan ini.'],['wira','Jaga laboratorium selama tiga malam sementara aku mempersiapkan peralatan.'],['laras','Aku bantu memasang kawat di sekitar gerbang. Tapi yang paling banyak bekerja tetap kamu.']],
 txt:'Tiga malam menjaga laboratorium Wanara. Dr. Wira berhasil menyiapkan semua peralatan tanpa gangguan.',
 tk:[['wira','Peralatan siap. Terima kasih sudah menjaga tempat ini, malam demi malam.'],['wira','Sekarang kita bisa meracik dengan tenang.']]}],
'Racik Penawar':[
{ch:3,n:'Uji Penawar',who:'wira',g:'Sebarkan kabar baik dan periksa 4 titik: Rawa Jamur, Padang Semi, Hutan Gugur, Pantai Barat',f:vCount,m:4,pt:()=>{const i=[TF.uA,TF.uB,TF.uC,TF.uD].findIndex(v=>!v);return VPT[i<0?0:i]()},r:{xp:260,skp:2,med:3},
 brief:[['wira','Penawarnya berhasil di tikus lab. Tapi aku harus yakin cara kerjanya di alam liar.'],['wira','Datangi empat tempat tumbuhnya jamur: Rawa Jamur, Padang Semi, Hutan Gugur, dan pantai barat. Lihat apakah ada korban yang masih sadar, dan bawa kabar.']],
 txt:'Kamu menyusuri empat penjuru Pulau Seberang. Beberapa penyintas bersembunyi, ketakutan, tetapi masih hidup.',
 tk:[['wira','Jadi masih ada yang bertahan di keempat penjuru. Bagus sekali.'],['wira','Penawar ini akan sampai ke mereka semua. Tapi sumbernya harus dibakar lebih dulu.']]}],
'Inti Merah':[
{ch:4,n:'Tempa Pedang Bara',who:'wira',g:'Tempa Pedang Bara di Workbench laboratorium (dari Pedang Besi)',f:()=>inv.isw5?1:0,m:1,pt:()=>({x:(LAB.x0+3.5)*T,y:(LAB.y0+2.6)*T}),r:{xp:250,skp:1,ember:4},
 brief:[['wira','Inti Merah sudah cukup. Sekarang tempa senjatamu. Pedang besi biasa tidak mempan melawan Inang Lumut.'],['wira','Workbench di laboratorium ini sudah kupanaskan. Butuh besi, batu, dan Inti Merah.']],
 txt:'Pedang Bara menyala hangat di tanganmu. Api dari perut bumi kini menyatu dengan bajanya.',
 tk:[['wira','Pedang Bara. Rasakan panasnya. Lumut tidak akan tahan.'],['wira','Tinggal persiapan terakhir sebelum kita ke lubang itu.']]},
{ch:4,n:'Pasukan Terakhir',who:'laras',g:'Siapkan perang: 10 perban, 12 daging matang, 20 besi',f:()=>cnt([inv.med,10],[inv.cooked,12],[inv.iron,20]),m:42,pt:()=>labIn,r:{xp:250,skp:1,med:3},
 brief:[['laras','Lubang Bor bukan tempat untuk nekat. Aku sudah dua kali hampir mati di sana.'],['laras','Siapkan perban, makanan, dan besi untuk perbaikan. Kita akan bertahan lama di sekitar lubang.']],
 txt:'Perbekalan perang siap. Laras memeriksa setiap barang dengan wajah tegang.',
 tk:[['laras','Semuanya lengkap. Kalau kamu yakin, kita berangkat.'],['laras','Aku menunggu di sini. Jangan mati di sana.']]}],
'Menuju Lubang Bor':[
{ch:4,n:'Pengepungan Lubang Bor',who:'auto',g:'Bertahan di sekitar Lubang Bor: kalahkan 30 zombie Lumut dan penjaga',f:()=>Math.min(30,TF.k5||0),m:30,pt:()=>LMP.crater(),r:{xp:350,skp:1,ember:4},
 brief:[[-1,'(Lubang Bor berdenyut. Dari kabut merah, bayangan-bayangan menyeret langkah ke arahmu.)'],[-1,'Inang Lumut memanggil pengikutnya. Aku harus menghabisi mereka dulu sebelum mendekati dasar lubang.']],
 txt:'Puluhan zombie Lumut tumbang di tepi lubang. Denyut di dasar lubang semakin cepat: Inang Lumut tahu kamu datang.',
 tk:[[-1,'(Zombie terakhir tumbang. Tanah bergetar pelan di bawah kakimu.)'],[-1,'Inang Lumut sudah menunggu. Ini saatnya.']]}],
'Inang Lumut':[
{ch:4,n:'Abu Merah',who:'wira',g:'Bersihkan sisa Lumut: kalahkan 25 zombie dan bertahan 2 malam',f:()=>Math.min(25,rb('n6k',TF.k2||0))+Math.min(2,rb('n6n',ss.nights)),m:27,pt:()=>LMP.crater(),r:{xp:300,skp:1,med:3},
 brief:[[-1,'(Abu merah beterbangan. Zombie-zombie yang selamat kehilangan arah dan mengamuk.)'],[-1,'Kalau dibiarkan, mereka akan menyerbu desa. Aku harus membersihkan semuanya.']],
 txt:'Sisa-sisa Lumut dibersihkan dari sekitar lubang. Abu merah mulai hanyut oleh angin.',
 tk:[['wira','Sisa-sisa Lumut sudah bersih. Aku bisa melihat langit dari jendela lab, merahnya memudar.'],[-1,'Masih ada pekerjaan yang harus diselesaikan, Dr. Wira.']]},
{ch:4,n:'Segel Lubang Bor',who:'laras',g:'Kumpulkan 30 batu, 20 kayu, dan 15 besi untuk menyegel Lubang Bor',f:()=>cnt([inv.stone,30],[inv.wood,20],[inv.iron,15]),m:65,pt:()=>labIn,r:{xp:350,skp:1,iron:15},
 brief:[['laras','Lubang itu akan terus mengeluarkan spora kalau dibiarkan terbuka. Kita harus menyegelnya.'],['laras','Bawakan batu, kayu, dan besi. Aku akan merancang penutupnya dari bahan sisa kapalku.']],
 txt:'Bahan penyegel terkumpul. Laras merancang tutup baja yang akan membungkus Lubang Bor selamanya.',
 tk:[['laras','Cukup. Dengan ini aku bisa membuat tutup baja untuk lubang itu.'],['laras','Satu hal lagi. Rekaman bor di terminal, kita harus menyelamatkannya.']]},
{ch:4,n:'Rekaman Bor',who:'laras',g:'Ambil rekaman bor di terminal stasiun (periksa 2 kali)',f:()=>Math.min(2,rb('n7t',TF.term||0)),m:2,pt:()=>kNear(KT),r:{xp:300,skp:1},
 brief:[['laras','Terminal utama menyimpan rekaman suara dan data bor. Itu bukti bahwa Argantara tahu bahayanya.'],['laras','Periksa terminal itu dua kali agar rekamannya tersalin. Aku tidak mau ada satu detik pun yang hilang.']],
 txt:'Rekaman bor tersalin utuh: suara teknisi, peringatan yang diabaikan, dan perintah manajemen untuk terus mengebor.',
 tk:[['laras','Tersalin semuanya. Argantara tidak bisa menyangkal lagi.'],['laras','Terima kasih. Aku tidak akan melupakan ini.']]},
{ch:4,n:'Malam Pemulihan',who:'wira',g:'Jaga laboratorium saat penyintas dirawat: bertahan 3 malam',f:()=>Math.min(3,rb('n8n',ss.nights)),m:3,pt:()=>WIRA_P,r:{xp:350,skp:1,cureL:1},
 brief:[['wira','Penyintas mulai berdatangan ke laboratorium, demam tinggi. Penawar bekerja, tapi mereka butuh waktu.'],['wira','Tiga malam. Jaga gerbang dan jangan biarkan zombie masuk selagi aku merawat mereka.']],
 txt:'Tiga malam yang panjang. Satu per satu penyintas sadar dan menangis lega.',
 tk:[['wira','Semua sadar. Tidak ada yang hilang malam ini.'],['wira','Aku tidak akan pernah melupakan apa yang kamu lakukan.']]}],
'Hujan Terakhir':[
{ch:4,n:'Pulang ke Pulau Rimba',who:0,g:'Naik rakit pulang ke Pulau Utama dan temui Pak Tarno',f:()=>Math.hypot(p.x-HOME.x,p.y-HOME.y)<900?1:0,m:1,pt:()=>onI2(p.x,p.y)||p.x>v14Mid()?{x:ISL.bx,y:ISL.by+10}:LMP.dock(),r:{xp:800,skp:3,cureL:3},
 end:()=>setTimeout(()=>cine('finale',()=>{}),900),
 brief:[['wira','Pulanglah sekarang. Rakitmu menunggu di pantai barat. Mereka pasti cemas.'],['laras','Aku akan menyiarkan rekaman bor ke dunia. Hati-hati di laut.'],[-1,'Terima kasih, kalian berdua. Sampai jumpa lagi.']],
 txt:'Kamu berlayar pulang melintasi laut luas. Di pantai timur, Pak Tarno, Bu Sari, dan Dimas menunggu dengan lega.',
 tk:[[0,'Kamu pulang. Kami sudah mendengar hujan merah berhenti.'],[1,'Kami menyalakan api di pantai tiap malam. Menunggumu.'],[2,'Kamu benar-benar menyelamatkan pulau ini.'],[0,'Pulau Rimba akan sembuh. Dan kamu alasannya, Nak.']]}]
};
const OLD_S=STORY.slice(),OLD_T=TALK.slice(),OM=[];
STORY.length=0;TALK.length=0;
OLD_S.forEach((c,i)=>{STORY.push(c);TALK.push(OLD_T[i]);OM[i]=STORY.length-1;
 (NEWS[c.n]||[]).forEach(s=>{STORY.push(s);TALK.push(s.tk)})});
OM[OLD_S.length]=STORY.length;
const SI=n=>OM[n]!=null?OM[n]:n;
STORY.forEach(c=>{if(!c.pt)c.pt=null});
{const hp=STORY.find(c=>c.n=='Hujan Terakhir');if(hp)delete hp.end}
// tanda kunjungan & hitungan zombie di sekitar lubang
const upd15=update;update=function(dt){upd15(dt);if(!started||p.dead||IN)return;const c=STORY[storyI];if(!c)return;
 if(c.n=='Uji Penawar'){const px=p.x/T,py=p.y/T;VPT.forEach((f,i)=>{const q=f(),k='uABCD'[i+1]==null?'':('u'+'ABCD'[i]);if(!TF[k]&&Math.hypot(px-q.x/T,py-q.y/T)<4.5){TF[k]=1;msg('✅ Titik diperiksa ('+vCount()+'/4)',2200)}})}};
const ed15=eDrop;eDrop=function(e){ed15(e);const c=STORY[storyI];if(c&&c.n=='Pengepungan Lubang Bor'&&Math.hypot(e.x/T-CRX,e.y/T-CRY)<30)TF.k5=(TF.k5||0)+1};
// ---- simpanan lama: indeks cerita dipindahkan ----
const snap15=snap;snap=function(){const s=snap15();s.sv2=1;return s};
const apply15=applySave;applySave=function(s,boot){
 try{if(s&&!s.sv2&&typeof s.storyI=='number'){const old=s.storyI,tf={...(s.tf||{})};
   Object.keys(tf).forEach(k=>{if(/^br\d+$/.test(k))delete tf[k]});
   Object.keys(s.tf||{}).forEach(k=>{const m=/^br(\d+)$/.exec(k);if(m&&s.tf[k])tf['br'+SI(+m[1])]=s.tf[k]});
   s={...s,storyI:SI(old),tf}}}catch(e){}
 return apply15(s,boot)};window.applySave=applySave;
const STORY_CROSS=SI(9);
// ---------- mesin cerita ----------
storyOk=function(){const c=STORY[storyI];if(!c)return;give(c.r);if(typeof c.who=='number')addRep(c.who,5);const last=!STORY[storyI+1]||STORY[storyI+1].ch!=c.ch;storyI++;BRT=0;panel(null);
 (c.ub||[]).forEach(id=>{if(BP[id]&&!bpU[id]){bpU[id]=1;setTimeout(()=>msg('📘 Blueprint terbuka: '+BP[id].n+'!\nCek menu Craft (C) / Bangun (B)',4200),2000)}});
 msg((last?'🏁 BAB '+c.ch+' TAMAT: '+CHN[c.ch]+'\n':'📖 Misi cerita selesai: '+c.n+'\n')+'Hadiah: '+rewTxt(c.r),5200);if(c.end)c.end()};
let BRT=0,BOSS=null,BIOL=-1;
function openGate(){const i=GATE.y*N+GATE.x;o[i]=0;oh[i]=0;pm(GATE.x,GATE.y);burst((GATE.x+.5)*T,(GATE.y+.5)*T,['#c8a02a','#8a909a','#fff'],24,110)}
function bpSync(){STORY.forEach((c,j)=>{if(j<storyI)(c.ub||[]).forEach(id=>{if(BP[id]&&!bpU[id])bpU[id]=1})});if(storyI>=SI(12)&&o[GATE.y*N+GATE.x]==KG)openGate()}
function visit(){const px=p.x/T,py=p.y/T;
 if(storyI>=6&&!TF.pos&&Math.hypot(px-(POSX+.5),py-(POSY+1.6))<3.4)TF.pos=1;
 if(!TF.land2&&!p.raft&&onI2(p.x,p.y)&&g[Math.floor((p.y-6)/T)*N+Math.floor(p.x/T)])TF.land2=1;
 if(storyI>=SI(12)&&!TF.stasiun&&px>SRC.x0+1&&px<SRC.x1&&py>SRC.y0+1&&py<SRC.y1)TF.stasiun=1;
 if(storyI>=SI(17)&&!TF.crater&&Math.hypot(px-CRX,py-CRY)<10)TF.crater=1}
function spawnBoss(){const n=en.length;spawn('b');if(en.length==n)return;const e=en[en.length-1],bx_=(CRX+.5)*T,by_=(CRY+3.2)*T;
 Object.assign(e,{kind:'B',boss:1,x:bx_,y:by_,wx:bx_,wy:by_,hp:1300,mhp:1300,sc:2.3,sp:54,dm:30,wd:30,summ:8,pal:{s:'#b02020',sh:'#4a0a0a',p:'#1a0606',h:0}});BOSS=e;SHK=Math.max(SHK,.9);msg('🔴 INANG LUMUT bangkit dari Lubang Bor!\nApi membuatnya lemah: serang dengan Pedang Bara atau bangun Menara Api.',5600)}
function bossTick(dt){if(storyI==SI(18)&&!TF.boss&&(!BOSS||!en.includes(BOSS))&&Math.hypot(p.x-(CRX+.5)*T,p.y-(CRY+3)*T)<460){BOSS=null;spawnBoss()}
 if(BOSS&&en.includes(BOSS)){const e=BOSS;if(e.burn>0)e.hp-=12*dt;e.summ-=dt;if(e.summ<=0&&en.length<16){e.summ=13;for(let k=0;k<2;k++){const n=en.length;spawn('w');if(en.length>n){const z=en[en.length-1];const K=EK.l;Object.assign(z,K,{kind:'l',hp:K.hp,mhp:K.hp,x:e.x+R(-60,60),y:e.y+R(30,70)})}}fx(e.x,e.y-30,'#ff4a2a',10);SHK=Math.max(SHK,.35)}}}
function bossDead(e){BOSS=null;burst(e.x,e.y-30,['#ff4a2a','#ffb090','#4a1410','#fff'],70,200);SHK=Math.max(SHK,1.2);gainXp(300);msg('🔥 INANG LUMUT TUMBANG!\nAwan merah di langit mulai pecah.',5200);for(let k=0;k<5;k++)setTimeout(()=>burst(e.x+R(-40,40),e.y-R(10,60),['#ff4a2a','#ffb090','#fff'],30,160),k*350)}
function storyTick(dt){if(DLG||IN||sleeping||p.raft||build)return;visit();bossTick(dt);const c=STORY[storyI];if(!c||$('pan').dataset.m)return;
 if(BRT<1.6){BRT+=dt;return}
 if(c.brief&&!TF['br'+storyI]){TF['br'+storyI]=1;const go=()=>say(c.brief);if(c.cap)cine('card',go,c.cap);else go();return}
 if(c.who=='auto'&&c.f()>=c.m)say(TALK[storyI],{end:storyOk})}
let bpT=0;
const upd11=update;update=function(dt){upd11(dt);if(!started||p.dead)return;storyTick(dt);bpT-=dt;if(bpT<=0){bpT=2;bpSync()}};
// ---------- interaksi: tokoh cerita & landmark ----------
const LOGS=[
 ['(Terminal menyala. Rekaman suara teknisi: "Bor sudah menembus lapisan jamur. Suhu naik. Manajemen minta lanjut.")'],
 ['(Catatan terakhir: "Hujan merah turun malam ini. Jangan minum air hujan. Aku ulangi, jangan minum air hujan...")']];
function lmAct(l){const k=l.k;
 if(k==KT){if(storyI<SI(12)){say([[-1,'(Layar terminal menampilkan: AKSES DITOLAK.)']]);return}const n=(TF.term||0);TF.term=n+1;if(!n){gainXp(30);tx_(p.x,p.y-44,'+30 XP','#ffd24a')}say(LOGS[n%2].map(s=>[-1,s]));return}
 if(k==KRN){if(!TF.rune){TF.rune=1;gainXp(40);tx_(p.x,p.y-44,'+40 XP','#ffd24a')}say([[-1,'(Batu itu berdenyut pelan, cahaya biru mengalir di ukirannya. Tidak ada ukiran buatan manusia.)'],[-1,'Seperti pulau ini sudah ada sebelum Argantara datang.']]);return}
 if(k==KGT){if(!TF.gtree){TF.gtree=1;add('leafg',2);gainXp(40);tx_(p.x,p.y-44,'+2 daun emas','#fc8')}say([[-1,'(Di rongga pohon raksasa itu terselip catatan Dr. Wira: "Daun musim gugur Wanara menolak jamur merah. Mungkin kunci penawar.")']]);return}
 if(k==KWR){if(!TF.wreckI){TF.wreckI=1;add('med',1);gainXp(20);tx_(p.x,p.y-44,'+1 perban','#fc8')}say([[-1,'(Papan nama di lambung kapal: MV ARGANTARA-3. Kotak P3K masih utuh di dalamnya.)']]);return}
 if(k==KCT){if(storyI==SI(7)){TF.peta=1;return}say([[-1,'(Peti tua bercap Argantara. Isinya hanya paku berkarat.)']]);return}
 if(k==KG){say([[-1,'(Gerbang Stasiun Wanara terkunci. Panel menyala: AKSES DITOLAK.)']])}}
function nearLM(){const a=Math.floor(p.x/T),b=Math.floor((p.y-6)/T);let best=null,bd=1e9;for(let y=b-2;y<=b+2;y++)for(let x=a-2;x<=a+2;x++){if(x<0||y<0||x>=N||y>=N)continue;const k=o[y*N+x];if(k==KT||k==KRN||k==KGT||k==KWR||k==KCT||k==KG){const d=Math.hypot((x+.5)*T-p.x,(y+.5)*T-(p.y-6));if(d<bd&&d<78){bd=d;best={k,x,y}}}}return best}
function figTalk(f){const c=STORY[storyI];if(c&&c.who==f.id&&c.f()>=c.m){say(TALK[storyI],{end:storyOk});return}
 const gg=c?c.g.toLowerCase():'',pr=c?Math.min(c.m,c.f())+'/'+c.m:'';
 if(f.id=='laras')say(storyI>=SI(13)?[['laras','Aku menjaga gerbang dan memeriksa rekaman bor. Dr. Wira butuh bantuanmu.']]:storyI<SI(12)?[['laras','Tujuanmu: '+gg+' ('+pr+'). Temui aku lagi kalau sudah selesai.'],['laras','Zombie di pulau ini lebih kuat. Jangan ceroboh.']]:[['laras','Gerbang sudah terbuka. Masuklah, aku menyusul.']]);
 else say([['wira',c&&c.ch>=3?'Tujuanmu: '+gg+' ('+pr+').':'Gerbang itu terkunci. Mintalah bantuan Laras dulu.'],['wira','Hati-hati. Lumut Merah takut panas.']])}
const it11=interact;interact=function(){
 if(started&&!p.dead&&!sleeping&&!DLG&&!IN&&!build&&!DEMO){
  if(inv.raft&&!p.raft&&facingWater()&&!NPCS.some(n=>n.st!='in'&&Math.hypot(n.x-p.x,n.y-p.y)<60)){
   if(storyI<STORY_CROSS){msg('🛶 Rakit belum boleh berangkat.\nSelesaikan misi cerita lebih dulu (J = Jurnal).',3600);return}
   if(storyI==STORY_CROSS&&!TF.cinD&&!CINBUSY){CINBUSY=1;cine('depart',()=>{CINBUSY=0;TF.cinD=1;interact()});return}}
  const f=FIG.find(q=>q.vis()&&Math.hypot(q.x()-p.x,q.y()-p.y)<58);if(f){figTalk(f);return}
  const l=nearLM();if(l){lmAct(l);return}}
 it11()};
let CINBUSY=0;
// ---------- panen khusus bioma musim ----------
const ht11=hitTile;hitTile=function(i,pw){const k=o[i],b=bm[i];ht11(i,pw);if(!k||o[i]!=0||(k>5&&k!=16)||b<5)return;const X=(i%N)*T+16,Y=Math.floor(i/N)*T;
 if(b==5&&k==1&&Math.random()<.8){const n=RI(1,2);add('leafg',n);tx_(X,Y-12,'+'+n+' daun emas','#f0b04a')}
 else if(b==6&&k==1&&Math.random()<.8){const n=RI(1,2);add('petal',n);tx_(X,Y-12,'+'+n+' kelopak semi','#ffb0d0')}
 else if(b==7&&(k==4||(k==1&&Math.random()<.45))){const n=RI(1,2);add('spore',n);tx_(X,Y-12,'+'+n+' spora cahaya','#8ff0d8')}
 else if(b==8&&k==3){const n=RI(1,2);add('ember',n);burst(X,Y+14,['#ff4a2a','#ffb090','#fff'],12,90);tx_(X,Y-12,'+'+n+' inti merah','#ff8a6a')}};

// ---------- sinematik panjang (mesin adegan) ----------
const CINES={};
function cine(name,done,arg){const sc=typeof CINES[name]=='function'?CINES[name](arg):CINES[name];for(const k in keys)keys[k]=0;panel(null);IN={i:0,s:0,done,cin:sc};$('intro').style.display='block';document.body.classList.add('cine');introLoop()}
const il0=introLoop;introLoop=function(){if(IN&&IN.cin)cinLoop();else il0()};
const in0=introNext;introNext=function(){if(IN&&IN.cin)cinNext();else in0()};$('intro').onclick=()=>introNext();
const CINSP=34;
function cinLoop(){if(!IN||!IN.cin)return;IN.s+=1/60;const sc=IN.cin[IN.i],c=$('icv'),g_=c.getContext('2d'),s=IN.s,w=320,h=180,F=(col,x,y,a,b)=>{g_.fillStyle=col;g_.fillRect(x|0,y|0,a,b)};c.width=w;c.height=h;g_.imageSmoothingEnabled=false;
 sc.f(g_,s,F,w,h);const sh_=g_.createLinearGradient(0,110,0,h);sh_.addColorStop(0,'#0000');sh_.addColorStop(1,'#000c');g_.fillStyle=sh_;g_.fillRect(0,110,w,70);
 const fi=Math.min(1,s/.8),fo=Math.min(1,Math.max(0,(sc.d-s)/.8));g_.fillStyle='rgba(0,0,0,'+(1-Math.min(fi,fo))+')';g_.fillRect(0,0,w,h);
 $('itx').textContent=(sc.t||'').slice(0,Math.floor(s*CINSP));if(s>=sc.d){if(IN.i<IN.cin.length-1){IN.i++;IN.s=0}else{introEnd();return}}requestAnimationFrame(introLoop)}
function cinNext(){const sc=IN.cin[IN.i];if(IN.s*CINSP<(sc.t||'').length){IN.s=Math.max(IN.s,(sc.t||'').length/CINSP+.05);return}if(IN.i<IN.cin.length-1){IN.i++;IN.s=0}else introEnd()}
const gr_=(g_,c1,c2,y1)=>{const q=g_.createLinearGradient(0,0,0,y1);q.addColorStop(0,c1);q.addColorStop(1,c2);g_.fillStyle=q;g_.fillRect(0,0,320,y1)};
const sea_=(g_,F,s,y0,cs,amp=2)=>{F(cs[0],0,y0,320,180-y0);for(let y=0;y<8;y++)for(let x=-1;x<12;x++)F(cs[1],x*32+Math.sin(s*2+y)*10+(y%2)*16,y0+4+y*10+Math.sin(s*3+x)*amp*.5,16,2)};
const man_=(g_,x,y,d,ph,mvv,pal,sc=1)=>{const o_=cx;cx=g_;try{ch0(x,y,d,ph,mvv,pal,sc,0,null)}finally{cx=o_}};
const raft_=(g_,F,x,y,s,tilt=0)=>{g_.save();g_.translate(x,y+Math.sin(s*2.2)*1.5);g_.rotate(tilt);g_.scale(.9,.9);v9RaftShape(g_,false,1,s,0);g_.restore()};
const isl_=(g_,F,x,y,w,col,tw)=>{g_.fillStyle=col;g_.beginPath();g_.moveTo(x-w,y);g_.lineTo(x-w*.6,y-14);g_.lineTo(x-w*.2,y-8);g_.lineTo(x+w*.2,y-18);g_.lineTo(x+w*.7,y-9);g_.lineTo(x+w,y);g_.fill();if(tw){F('#222',x+w*.3,y-46,2,30);F(Math.sin(performance.now()/300)>0?'#ff4a3a':'#5a1410',x+w*.3-1,y-48,4,4)}};
const stars_=(g_,F,n,a=1)=>{for(let k=0;k<n;k++)F('rgba(255,255,255,'+(.4+.5*Math.abs(Math.sin(k+performance.now()/900)))*a+')',hs(k,5)*320,hs(k,6)*90,1,1)};
const rain_=(g_,F,s,col,n=90)=>{for(let k=0;k<n;k++)F(col,(hs(k,1)*320+s*40)%320,(hs(k,2)*180+s*260)%180,1,6)};
const gulls_=(g_,s)=>{g_.strokeStyle='#fff';g_.lineWidth=1;for(let k=0;k<4;k++){const x=(s*14+k*70)%360-20,y=24+k*9+Math.sin(s*3+k)*3,f=Math.sin(s*10+k)*3;g_.beginPath();g_.moveTo(x-5,y+f);g_.lineTo(x,y);g_.lineTo(x+5,y+f);g_.stroke()}};
const T_=(d,t,f)=>({d,t,f});
CINES.depart=[
 T_(10,'Fajar di pantai timur. Rakit besar sudah siap. Pak Tarno, Bu Sari, dan Dimas melepasmu dengan wajah cemas. Perjalanan ini tidak boleh gagal.',(g_,s,F)=>{gr_(g_,'#f0a45a','#7a5a8a',110);g_.fillStyle='#ffe08a';g_.beginPath();g_.arc(250,92-s*1.5,16,0,7);g_.fill();sea_(g_,F,s,104,['#2c5a80','#4a86b0']);F('#e0c27a',0,128,190,52);F('#cdb068',0,150,190,30);raft_(g_,F,208,138,s);gulls_(g_,s);
  man_(g_,40,158,3,s*2,0,NPCS[0].pal);man_(g_,66,160,3,s*2,0,NPCS[1].pal);man_(g_,92,158,3,s*2,0,NPCS[2].pal);const px=Math.min(200,110+s*10);man_(g_,px,160,3,s*7,px<200?1:0,ME)}),
 T_(11,'Peta Laut terbentang di tanganmu. Dua pulau, dipisahkan laut luas. Jauh di seberang, ke arah timur, berdiri Stasiun Wanara, sumber hujan merah.',(g_,s,F)=>{F('#2a1a10',0,0,320,180);F('#d8c28a',50,20,220,130);F('#b09a64',50,20,220,4);F('#b09a64',50,146,220,4);g_.fillStyle='#7a9a5a';g_.beginPath();g_.ellipse(110,90,40,32,0,0,7);g_.fill();g_.fillStyle='#c08a3a';g_.beginPath();g_.ellipse(215,80,34,44,.4,0,7);g_.fill();g_.strokeStyle='#8a2a1a';g_.setLineDash([4,4]);g_.lineDashOffset=-s*10;g_.lineWidth=2;g_.beginPath();g_.moveTo(145,92);g_.quadraticCurveTo(170,60,190,76);g_.stroke();g_.setLineDash([]);F('#222',212,50,2,16);F(Math.sin(s*5)>0?'#ff4a3a':'#5a1410',211,48,4,4);g_.fillStyle='#3a2a1a';g_.font='bold 9px Georgia';g_.fillText('P. RIMBA',84,94);g_.fillText('WANARA',194,110);F('#2fa04a',142,88,6,6)}),
 T_(9,'Rakit mendorong lepas dari pantai. Di belakangmu, Pulau Rimba perlahan mengecil. Kamu tidak menoleh lagi.',(g_,s,F)=>{gr_(g_,'#f4b46a','#8a6a9a',110);g_.fillStyle='#ffe08a';g_.beginPath();g_.arc(250,86,16,0,7);g_.fill();sea_(g_,F,s,104,['#2c5a80','#4a86b0']);F('#e0c27a',-s*8,126,150,54);raft_(g_,F,150+s*3,128,s);rowMan_(g_,150+s*3,128,3,s,1,ME);man_(g_,24-s*8,150,3,0,0,NPCS[0].pal)}),
 T_(9,'Selat ini menyimpan arus kuat. Kamu harus terus mendayung dan tidak boleh lengah. Jauh di depan, kabut tipis mulai turun.',(g_,s,F)=>{gr_(g_,'#7ec8e8','#d8f0d0',110);sea_(g_,F,s,100,['#2a6a9a','#5aa0d0'],5);gulls_(g_,s);isl_(g_,F,270,100,50,'#5a6a7a');raft_(g_,F,130,118,s,Math.sin(s*1.5)*.05);rowMan_(g_,130,116,3,s,1,ME)}),
 T_(11,'Kabut tebal turun. Di ujung langit, cahaya merah berdenyut. Radio tua di rakit berdesis: "Wanara... jangan... minum air hujan..."',(g_,s,F)=>{gr_(g_,'#9aa8b0','#6a7078',110);sea_(g_,F,s,100,['#3a4a58','#5a6a78'],4);isl_(g_,F,260,100,46,'#3a424a',1);g_.fillStyle='rgba(220,40,30,'+(.15+.1*Math.sin(s*3))+')';g_.beginPath();g_.arc(262,70,60,0,7);g_.fill();raft_(g_,F,120,120,s,Math.sin(s*1.5)*.06);rowMan_(g_,120,118,3,s,1,ME);g_.fillStyle='rgba(200,208,214,'+Math.min(.5,s*.06)+')';g_.fillRect(0,40,320,110)}),
 T_(10,'Hujan merah turun. Kamu menutup mulut dan hidungmu dengan kain. Jangan sampai setetes pun tertelan. Ombak mengangkat rakit seperti mainan.',(g_,s,F)=>{gr_(g_,'#3a0a10','#a0302a',110);sea_(g_,F,s,100,['#4a0a10','#7a1c20'],8);rain_(g_,F,s,'#ff5a50');if(Math.sin(s*1.3)>.97)F('#ffd0d0',0,0,320,180);raft_(g_,F,150,120,s,Math.sin(s*3)*.18);rowMan_(g_,150,116,3,s,1,ME)}),
 T_(12,'Malam tiba. Pulau Seberang muncul dari kegelapan: menara radio berkedip merah, hutan yang bercahaya hijau, dan di utara, sebuah kawah yang berdenyut merah.',(g_,s,F)=>{gr_(g_,'#050a18','#1a2a40',110);stars_(g_,F,50);sea_(g_,F,s,104,['#0a1a2c','#1c3a58'],2);isl_(g_,F,240,104,80,'#10161e',1);for(let k=0;k<14;k++)F('rgba(60,255,200,'+(.4+.4*Math.sin(s*3+k))+')',180+hs(k,3)*50,96+hs(k,4)*6,2,2);g_.fillStyle='rgba(255,60,40,'+(.3+.2*Math.sin(s*2))+')';g_.beginPath();g_.arc(262,62,22,0,7);g_.fill();raft_(g_,F,90,126,s);rowMan_(g_,90,124,3,s,1,ME)}),
 T_(10,'Rakitmu menabrak pasir. Di pantai, bangkai kapal besar tersangkut di karang, dan sebuah lentera kecil bergerak di dekatnya. Seseorang masih hidup di pulau ini.',(g_,s,F)=>{gr_(g_,'#0a1224','#243650',110);stars_(g_,F,40);sea_(g_,F,s,100,['#0c2038','#1e4260']);F('#6a5a3c',140,126,180,54);F('#4a3e2a',140,150,180,30);g_.fillStyle='#1a1410';g_.beginPath();g_.moveTo(190,128);g_.lineTo(200,100);g_.lineTo(290,96);g_.lineTo(300,128);g_.fill();F('#2a1c10',240,70,3,30);const lx=252+Math.sin(s)*16;g_.fillStyle='rgba(255,210,120,.35)';g_.beginPath();g_.arc(lx,138,18,0,7);g_.fill();F('#ffd27a',lx-1,136,3,3);raft_(g_,F,80+Math.min(40,s*6),128,s);rowMan_(g_,100+Math.min(40,s*6),126,3,s,s<6?1:0,ME)}),
 T_(13,'Misimu di sini: temukan Dr. Wira, racik penawar dari tiga musim pulau ini, lalu bakar Inang Lumut di Lubang Bor. Seluruh Pulau Rimba menunggumu.',(g_,s,F)=>{gr_(g_,'#050810','#101828',180);stars_(g_,F,60);g_.fillStyle='rgba(255,60,40,'+(.2+.1*Math.sin(s*2))+')';g_.beginPath();g_.arc(160,100,60+s*3,0,7);g_.fill();g_.fillStyle='#ffe9a8';g_.font='bold 20px Georgia';g_.textAlign='center';g_.fillText('PULAU WANARA',160,92);g_.font='11px Georgia';g_.fillStyle='#fff';g_.fillText('Bab 2 · Seberang Lautan',160,112);g_.textAlign='left'})];
CINES.card=c=>[T_(5.5,'',(g_,s,F)=>{gr_(g_,'#06080f','#1a2236',180);stars_(g_,F,50);g_.textAlign='center';g_.fillStyle='#ffd27a';g_.font='bold 12px Georgia';g_.fillText(c.n,160,72);g_.fillStyle='#fff';g_.font='bold 24px Georgia';g_.fillText(c.t,160,100);g_.fillStyle='#b8c4d8';g_.font='italic 10px Georgia';g_.fillText(c.s,160,120);g_.textAlign='left'})];
CINES.finale=[
 T_(10,'Dr. Wira menyebarkan penawar ke seluruh pulau. Satu per satu, orang yang terinfeksi sadar, bingung, lalu menangis lega.',(g_,s,F)=>{gr_(g_,'#c8e0f0','#f4e8c0',110);sea_(g_,F,s,104,['#2c6a9a','#5aa8d8']);F('#6aa84a',0,120,320,60);for(let k=0;k<6;k++)man_(g_,50+k*42,150+(k%2)*4,k%2?2:3,s*2,0,k<3?NPCS[k].pal:CAST[k%2?'wira':'laras'].pal)}),
 T_(10,'Di atas Lubang Bor, awan merah pecah. Untuk pertama kalinya setelah dua bulan, langit pulau itu biru kembali.',(g_,s,F)=>{const k=Math.min(1,s/8);gr_(g_,'rgb('+Math.round(160-100*k)+','+Math.round(40+120*k)+','+Math.round(40+190*k)+')','rgb('+Math.round(200+30*k)+','+Math.round(80+130*k)+','+Math.round(60+130*k)+')',110);sea_(g_,F,s,104,['#2c6a9a','#5aa8d8']);isl_(g_,F,160,104,90,'#304a3a',1);if(k<1)rain_(g_,F,s,'rgba(255,90,80,'+(1-k)+')',60)}),
 T_(11,'Rakit pulang membawa penawar. Pak Tarno, Bu Sari, dan Dimas menunggu di pantai. Pulau Rimba akan sembuh, dan kamu adalah alasannya.',(g_,s,F)=>{gr_(g_,'#f0a45a','#f8d8a0',110);g_.fillStyle='#ffe08a';g_.beginPath();g_.arc(80,84-s*2,16,0,7);g_.fill();sea_(g_,F,s,104,['#2c6a9a','#5aa8d8']);F('#e0c27a',180,128,140,52);raft_(g_,F,Math.min(170,40+s*14),126,s);rowMan_(g_,Math.min(170,40+s*14),124,3,s,1,ME);for(let k=0;k<3;k++)man_(g_,200+k*28,152,2,s*2,0,NPCS[k].pal)}),
 T_(11,'Tetapi di cakrawala, sebuah kapal besar berbendera Argantara mendekat pelan. Mereka datang untuk menghapus bukti. Kisahmu belum selesai.',(g_,s,F)=>{gr_(g_,'#1a2a4a','#e08a5a',110);sea_(g_,F,s,104,['#1c3a58','#2c5a80']);const x=330-s*14;F('#10141c',x-40,84,80,20);F('#10141c',x-20,72,30,14);F('#b02020',x-14,76,10,3);F('#222',x+10,60,2,16);F('#e8e0c0',100,128,120,52)}),
 T_(10,'TAMAT · Bab 4 selesai. Terima kasih sudah bermain. Pulau Rimba dan Pulau Wanara masih bisa kamu jelajahi.',(g_,s,F)=>{gr_(g_,'#06080f','#1a2236',180);stars_(g_,F,70);g_.textAlign='center';g_.fillStyle='#ffd27a';g_.font='bold 26px Georgia';g_.fillText('RIMBA BERTAHAN',160,86);g_.fillStyle='#fff';g_.font='11px Georgia';g_.fillText('Bersambung...',160,110);g_.textAlign='left'})];

// ---------- bioma musim: efek, musuh, partikel ----------
Object.assign(EK,{a:{hp:56,sp:48,dm:9,sc:1.05,wd:3,pal:{s:'#c89a5a',sh:'#9a4a1a',p:'#4a2a14',h:'#f0b04a'}},e:{hp:36,sp:52,dm:6,sc:.95,wd:2,pal:{s:'#e8b8c8',sh:'#c070a0',p:'#6a3a5a',h:'#ffd0e0'}},j:{hp:52,sp:40,dm:8,sc:1.05,wd:3,pal:{s:'#60e0c0',sh:'#17806e',p:'#0a3a34',h:'#b8ffe6'}},l:{hp:64,sp:60,dm:11,sc:1.05,wd:4,pal:{s:'#c04a3a',sh:'#7a1410',p:'#2a0808',h:0}},q:{hp:90,sp:44,dm:14,sc:1.15,wd:6,pal:{s:'#a0a0a8',sh:'#e8c030',p:'#3a3e46',h:'#5a5e66'}}});
Object.assign(EN_NM,{a:'Zombie Gugur',e:'Zombie Kelopak',j:'Zombie Jamur',l:'Zombie Lumut',q:'Penjaga Wanara',B:'Inang Lumut'});
const vary0=vary;vary=function(e){const b=bmAt(e.x,e.y);if(b>=5&&e.kind!='b'&&e.kind!='B'){const r=Math.random(),k=b==5?(r<.55?'a':null):b==6?(r<.3?'e':null):b==7?(r<.65?'j':null):b==8?(r<.75?'l':null):(r<.55?'q':null);if(!k)return;const K=EK[k];Object.assign(e,K,{kind:k,hp:K.hp,mhp:K.hp});return}vary0(e)};
const hf0=hitFx;hitFx=function(e){hf0(e);const k=e.kind;if(k=='j'){p.slow=Math.max(p.slow||0,2.5);tx_(p.x,p.y-54,'🍄 Spora!','#8ff0d8')}else if(k=='l'||k=='B'){p.pois=Math.max(p.pois||0,5);tx_(p.x,p.y-54,'☠ Lumut!','#ff8a6a');if(k=='B')SHK=Math.max(SHK,.5)}else if(k=='q')SHK=Math.max(SHK,.3)};
const ed0=eDrop;eDrop=function(e){ed0(e);const k=e.kind;if(onI2(e.x,e.y))TF.k2=(TF.k2||0)+1;const d={a:['leafg',1,1],e:['petal',1,1],j:['spore',1,2],l:['ember',1,1],q:['ember',1,2]}[k];if(d&&Math.random()<(k=='l'||k=='q'?.5:.6)){const n=RI(d[1],d[2]);add(d[0],n);tx_(e.x,e.y-44,'+'+n+' '+NM[d[0]].toLowerCase(),'#fc8')}if(e.boss){TF.boss=1;bossDead(e)}};
const bioUpd0=bioUpd;bioUpd=function(dt){bioUpd0(dt);const b=BIO.cur;
 if(b==6&&p.hp<MH())p.hp=Math.min(MH(),p.hp+.35*dt);
 if(b==7)p.en=Math.max(0,p.en-.6*dt);
 if(b==8&&en.length<10&&Math.random()<dt*.2)spawn(Math.random()<.2?'r':'w');
 if(b==9&&en.length<6&&Math.random()<dt*.06)spawn('w');
 if(b==5&&en.length<8&&Math.random()<dt*.08)spawn('w');
 if(b!=BIOL){BIOL=b;if(b>=5&&!TF['e'+b]){TF['e'+b]=1;msg(BIO_NEW[b],5400)}}};
const AMB=[];
const rd11=render;render=function(){rd11();if(!started||p.dead||IN)return;const b=BIO.cur,spec={5:['#d9822a','#f0b04a','#b8501c'],6:['#ffb0d0','#fff','#ff8ab8'],7:['#48f0c8','#b8ffe6'],8:['#ff4a2a','#4a1410','#ff9a60']}[b];
 if(spec&&AMB.length<70&&Math.random()<.5)AMB.push({x:R(0,W),y:b==7?H+6:-6,vx:R(-20,20),vy:b==7?R(-30,-8):R(25,60),l:R(4,9),c:spec[RI(0,spec.length-1)],s:RI(2,4)});
 cx.setTransform(1,0,0,1,0,0);for(let i=AMB.length-1;i>=0;i--){const a=AMB[i];a.x+=(a.vx+Math.sin(t*2+i)*14)*.016;a.y+=a.vy*.016;a.l-=.016;if(a.l<=0||a.y>H+10||a.y<-10){AMB.splice(i,1);continue}cx.fillStyle=a.c;cx.fillRect(a.x,a.y,a.s,a.s)}
 if(b==8){cx.fillStyle='rgba(120,10,10,'+(.1+.04*Math.sin(t*2))+')';cx.fillRect(0,0,W,H)}else if(b==7){cx.fillStyle='rgba(20,160,140,.07)';cx.fillRect(0,0,W,H)}};
// ---------- craft & blueprint baru ----------
Object.assign(BP,{rakit:{n:'Rakit Besar',t:'Craft',d:'Rakit untuk menyeberang ke Pulau Seberang.',req:'Ambil Peta Laut di Dermaga Timur (Bab 2)',ok:()=>false,pg:()=>[Math.max(0,Math.min(2,storyI-6)),2]},
 penawar:{n:'Penawar Lumut',t:'Craft',d:'Obat dari spora, kelopak, dan daun tiga musim.',req:'Temui Dr. Wira di Stasiun Wanara (Bab 3)',ok:()=>false,pg:()=>[storyI>=SI(14)?1:0,1]},
 bara:{n:'Pedang Bara',t:'Craft',d:'Upgrade pedang dengan Inti Merah (+18 damage).',req:'Kumpulkan Inti Merah untuk Dr. Wira (Bab 4)',ok:()=>false,pg:()=>[storyI>=SI(17)?1:0,1]}});
BP.baja.ok=()=>rep[0]>=40||storyI>=SI(11);BP.baja.req='Reputasi Pak Tarno 40+ atau selesaikan Bab 2';
CR.push({n:'Penawar Lumut',c:{spore:4,petal:4,leafg:4,fiber:4},b:1,bp:'penawar',f:()=>{inv.cureL=(inv.cureL||0)+1;ss.cureL=(ss.cureL||0)+1},h:()=>0},
 {n:'Pedang Bara (upgrade)',c:{iron:20,stone:10,ember:6},b:1,bp:'bara',r:()=>inv.isword&&!inv.isw5,f:()=>inv.isw5=1,h:()=>inv.isw5});
WI_MAP['Pedang Bara (upgrade)']={l:20,c:'#ff6a3a'};CIC.push('🧴',wImg(WI_MAP['Pedang Bara (upgrade)']));
const ui11=window.useI;window.useI=k=>{if(k=='cureL'){if(!(inv.cureL>0))return;inv.cureL--;p.hp=MH();p.pois=0;p.chill=0;p.slow=0;tx_(p.x,p.y-44,'+Pulih penuh','#9f9');burst(p.x,p.y-20,['#9f9','#fff'],14,80);if($('pan').dataset.m=='i')panel('i');return}ui11(k)};
const uq11=window.useQ;window.useQ=i=>{if(qs[i]=='cureL')useI('cureL');else uq11(i)};
const bag11=bagHTML;bagHTML=function(){let h=bag11();if(selB=='cureL')h=h.replace('<button onclick="panel(null)">Tutup</button>','<button onclick="useI(\'cureL\')">🧴 Minum Penawar Lumut</button><button onclick="panel(null)">Tutup</button>');return h};
// ---------- jurnal, penunjuk arah, peta ----------
NP.st=()=>{let h='<h3>📖 Jurnal Cerita (J = tutup)</h3><div class="row"><b>Prolog</b><small>Kapal riset Kirana karam di karang utara Pulau Rimba. Kamu terdampar di pulau yang diserang wabah zombie. Apa penyebabnya? Tanyakan pada para penduduk.</small></div>';
 for(let c_=1;c_<=4;c_++){const ix=STORY.map((c,j)=>[c,j]).filter(([c])=>c.ch==c_),open_=ix.some(([,j])=>j<=storyI);h+='<h4>Bab '+c_+': '+(open_?CHN[c_]:'???')+'</h4>';
  ix.forEach(([c,j])=>{if(j<storyI)h+=`<div class="row dn"><b>✔ ${c.n}</b><small>${c.txt}</small></div>`;else if(j==storyI){const pr=Math.min(c.m,c.f()),rdy=pr>=c.m,nm=whoName(c.who);h+=`<div class="row"><b>${c.n}</b><small>Tujuan: ${c.g} (${pr}/${c.m})<br>${c.who=='auto'?(rdy?'➡ Lanjutkan, cerita akan berlanjut':'Ikuti penunjuk arah (G)'):rdy?'➡ Bicara dengan <b>'+nm+'</b> (tekan E)':'Setelah selesai, bicara dengan '+nm}</small></div>`}else if(open_)h+='<div class="row dn"><b>???</b></div>'})}
 if(storyI>=STORY.length)h+='<div class="row">🎉 Kisah utama tamat! Pulau Rimba dan Pulau Wanara masih bisa dijelajahi.</div>';return h+'<button onclick="panel(null)">Tutup</button>'};
const nav11=navTarget;navTarget=function(){if(tuti<TUT.length)return nav11();const c=STORY[storyI];if(c){const rdy=c.f()>=c.m;if(!rdy&&c.pt){NAV.lb=c.n;return c.pt()}if(rdy&&typeof c.who=='string'&&c.who!='auto'){const f=FIG.find(q=>q.id==c.who);NAV.lb=CAST[c.who].n;return f?{x:f.x(),y:f.y()}:null}if(rdy&&c.who=='auto')return null}return nav11()};
const db11=drawBig;drawBig=function(){db11();const c=$('bmv');if(!c)return;const g_=c.getContext('2d'),k=c.width/N;g_.textAlign='center';g_.font='15px sans-serif';[['🏭',SX,SY],['🕳',CRX,CRY],['🚢',WRX,WRY],['🗼',POSX,POSY],['📦',DMX,DMY]].forEach(([e,x,y])=>{if(ex[y*N+x]){g_.fillStyle='#fff';g_.fillText(e,x*k,y*k+5)}})};
// ---------- bar bos ----------
const hud11=hud;hud=function(){hud11();const b=$('bossb');if(!b)return;const on=BOSS&&en.includes(BOSS)&&BOSS.hp>0;b.style.display=on?'block':'none';if(on)b.querySelector('i').style.width=Math.max(0,BOSS.hp/BOSS.mhp*100)+'%'};
// ---------- simpan & muat: peta baru, simpanan lama dipindahkan ----------
const snap11=snap;snap=function(){const s=snap11();s.mv=2;return s};
function ensureLM(){[[POSX,POSY,KR],[DMX,DMY,KCT]].forEach(([x,y,k])=>{const i=y*N+x;if(!o[i]){o[i]=k;oh[i]=HP[k]}pm(x,y)})}
const apply11=applySave;applySave=function(s,boot){
 try{if(s&&s.o&&dec(s.o).length===352*352){const O=352,cp8=(str,fr)=>{const od=dec(str),a=fr.slice();for(let y=0;y<O;y++)for(let x=0;x<O;x++)if(Math.hypot(x-C,y-C)<MR1+16)a[y*N+x]=od[y*O+x];return a},ex_=new Uint8Array(N*N),oe=dec(s.ex);for(let y=0;y<O;y++)for(let x=0;x<O;x++)ex_[y*N+x]=oe[y*O+x];
  const oa=cp8(s.o,O0),fa=cp8(s.fl,FL0);for(let i=0;i<N*N;i++)if(!g[i]&&oa[i]&&oa[i]<60)oa[i]=0;
  const ohOld=new Uint16Array(dec(s.oh).buffer),oh16=Uint16Array.from(OH0,v=>Math.round(v*8));for(let y=0;y<O;y++)for(let x=0;x<O;x++)if(Math.hypot(x-C,y-C)<MR1+16)oh16[y*N+x]=ohOld[y*O+x];
  s={...s,o:enc(oa),fl:enc(fa),ex:enc(ex_),oh:enc(new Uint8Array(oh16.buffer))}}}catch(e){msg('Gagal memindahkan simpanan lama');return false}
 const r=apply11(s,boot);if(r){ensureLM();BOSS=null;BIOL=-1;const q=g[Math.floor((p.y-6)/T)*N+Math.floor(p.x/T)];if(!q&&!p.raft){p.x=HOME.x;p.y=HOME.y+70}bpSync()}return r};window.applySave=applySave;


// =====================================================================
// V9: TAMPILAN LEBIH NYATA, RAKIT REALISTIS + ANIMASI DAYUNG, ZOOM SCROLL,
//     MINUM HANYA DI SUMUR
// =====================================================================
// ---------- tanah lebih natural ----------
GS[1]=[0,1].map(v=>v9Ground(v?'#e3c987':'#dfc380',v+1,'sand'));
GS[2]=[0,1,2,3].map(v=>v9Ground(['#4e9a2e','#53a031','#4a9229','#559c33'][v],v+7,'grass'));
GS[3]=[0,1].map(v=>v9Ground(v?'#8a5a2c':'#935f30',v+31,'path'));
// lantai beton Zona Stasiun
GB[9]=[0,1,2,3].map(v=>mk(32,32,x=>{
 const g=x.createLinearGradient(0,0,32,32);g.addColorStop(0,'#9a9aa2');g.addColorStop(1,'#82828a');x.fillStyle=g;x.fillRect(0,0,32,32);
 for(let i=0;i<40;i++){x.fillStyle=i%2?'rgba(255,255,255,.07)':'rgba(0,0,0,.08)';x.fillRect(hs(v*9+i,3)*31,hs(i,v*7+5)*31,1+(i%3==0),1)}
 x.fillStyle='rgba(0,0,0,.28)';x.fillRect(31,0,1,32);x.fillRect(0,31,32,1);x.fillStyle='rgba(255,255,255,.18)';x.fillRect(0,0,32,1);x.fillRect(0,0,1,32);
 if(v==1){x.strokeStyle='rgba(0,0,0,.3)';x.lineWidth=1;x.beginPath();x.moveTo(6,0);x.lineTo(10,9);x.lineTo(8,15);x.lineTo(14,24);x.stroke()}
 if(v==2){const g2=x.createRadialGradient(18,16,1,18,16,9);g2.addColorStop(0,'rgba(20,20,26,.35)');g2.addColorStop(1,'rgba(20,20,26,0)');x.fillStyle=g2;x.fillRect(8,6,20,20)}
 if(v==3){x.fillStyle='rgba(240,200,40,.5)';x.fillRect(4,14,10,2)}}));

// ---------- air laut/sungai: kedalaman, ombak, busa pantai ----------
let WDS=null;
function v9WD(){WDS=new Uint8Array(N*N).fill(9);const q=[];for(let i=0;i<N*N;i++)if(g[i]){WDS[i]=0;q.push(i)}
 for(let h=0;h<q.length;h++){const i=q[h],d=WDS[i];if(d>=5)continue;const x=i%N,y=(i/N)|0;
  if(x>0&&WDS[i-1]>d+1){WDS[i-1]=d+1;q.push(i-1)}if(x<N-1&&WDS[i+1]>d+1){WDS[i+1]=d+1;q.push(i+1)}
  if(y>0&&WDS[i-N]>d+1){WDS[i-N]=d+1;q.push(i-N)}if(y<N-1&&WDS[i+N]>d+1){WDS[i+N]=d+1;q.push(i+N)}}}
const WCOL=['','#5cc2e2','#48a9da','#3a92ce','#3081c2','#2a72b4'];
function v9Water(x,y,px,py,i){
 if(!WDS)v9WD();const d=WDS[i];cx.fillStyle=WCOL[Math.min(5,d)];cx.fillRect(px,py,T,T);
 const ph=t*1.1+x*.7+y*.5;
 cx.fillStyle='rgba(0,40,90,.10)';cx.fillRect(px+((x*11+y*5)%16),py+((x*3+y*9)%26),15,2);
 cx.fillStyle='rgba(255,255,255,.17)';
 for(let k=0;k<2;k++){const wy=py+4+((k*13+(x*7+y*3)*5)%22)+Math.sin(ph+k*2)*1.6;cx.fillRect(px+((t*9+x*9+y*5+k*15)%24),wy,8,1.4)}
 if(d==1){const w=Math.sin(t*2.2+x*1.3+y)*1.3+2.6;cx.fillStyle='rgba(255,255,255,.5)';
  if(y>0&&g[i-N])cx.fillRect(px,py,T,w);if(y<N-1&&g[i+N])cx.fillRect(px,py+T-w,T,w);
  if(x>0&&g[i-1])cx.fillRect(px,py,w,T);if(x<N-1&&g[i+1])cx.fillRect(px+T-w,py,w,T);
  cx.fillStyle='rgba(255,255,255,.22)';
  if(y>0&&g[i-N])cx.fillRect(px,py+w,T,2);if(y<N-1&&g[i+N])cx.fillRect(px,py+T-w-2,T,2);
  if(x>0&&g[i-1])cx.fillRect(px+w,py,2,T);if(x<N-1&&g[i+1])cx.fillRect(px+T-w-2,py,2,T)}}

// ---------- KAMERA TETAP (zoom dikunci) ----------
// Ubah ZLOCK kalau mau tampilan lebih dekat/jauh. 55/32 = 172% (ukuran asli game)
const ZLOCK=55/32;
try{localStorage.removeItem('rb_zoom')}catch(e){}
ZT=ZC=ZLOCK;Z=ZLOCK;
addEventListener('wheel',e=>{
 if(!started||DLG||IN||$('pan').dataset.m)return;
 if(e.target.closest&&e.target.closest('#pan,#dlg,#ov,#intro'))return;
 e.preventDefault()},{passive:false});
const rd9=render;render=function(){ZT=ZC=ZLOCK;Z=ZLOCK;rd9()};

// ---------- RAKIT REALISTIS ----------
const RW={u:0,lt:0,mv:0};
function v9RaftShape(c,vert,f,tm,sp){
 const LC='#b98a4e',LD='#7a5028',ROPE='#ddc88c',P=[-11,-5.5,0,5.5,11],ext=[0,3,6,3,0];
 c.fillStyle='rgba(0,28,60,.30)';c.beginPath();if(vert)c.ellipse(0,6,21,27,0,0,7);else c.ellipse(0,7,41,16,0,0,7);c.fill();
 c.lineJoin='round';
 P.forEach((q,i)=>{
  let a0,a1;if(vert){const bow=f*(17+ext[i]*.6+(i==2?2:0)),st=-f*(17+(i%2?1.2:0));a0=Math.min(st,bow);a1=Math.max(st,bow)}
  else{const bow=f*(30+ext[i]+(i==2?4:0)),st=-f*(30+(i%2?1.5:0));a0=Math.min(st,bow);a1=Math.max(st,bow)}
  const h=6.4,w=a1-a0;
  const g=vert?c.createLinearGradient(q-h/2,0,q+h/2,0):c.createLinearGradient(0,q-h/2,0,q+h/2);
  g.addColorStop(0,v9s(LC,.32));g.addColorStop(.45,LC);g.addColorStop(1,v9s(LD,-.2));
  c.fillStyle=g;if(vert)v9rr(c,q-h/2,a0,h,w,3.2);else v9rr(c,a0,q-h/2,w,h,3.2);c.fill();c.strokeStyle='rgba(40,22,8,.55)';c.lineWidth=.8;c.stroke();
  c.strokeStyle='rgba(60,36,14,.5)';for(let k=a0+7;k<a1-3;k+=11+(i%2)*2){c.beginPath();if(vert){c.moveTo(q-h/2+.6,k);c.lineTo(q+h/2-.6,k)}else{c.moveTo(k,q-h/2+.6);c.lineTo(k,q+h/2-.6)}c.stroke()}
  c.fillStyle='rgba(255,240,200,.45)';if(vert)c.fillRect(q-h/2+1,a0+3,1,w-6);else c.fillRect(a0+3,q-h/2+1,w-6,1);
  c.fillStyle='#d9b878';c.beginPath();if(vert)c.ellipse(q,a1-.8,h/2-.5,1.7,0,0,7);else c.ellipse(f>0?a1-.8:a0+.8,q,1.6,h/2-.5,0,0,7);c.fill();c.strokeStyle='rgba(60,36,14,.6)';c.lineWidth=.7;c.stroke()});
 [-14,14].forEach(s=>{
  const g=vert?c.createLinearGradient(0,s-2.5,0,s+2.5):c.createLinearGradient(s-2.5,0,s+2.5,0);g.addColorStop(0,'#8a5c2c');g.addColorStop(1,'#4a2e14');
  c.fillStyle=g;if(vert)v9rr(c,-14.5,s*.58-2.5,29,5,2);else v9rr(c,s-2.5,-14.5,5,29,2);c.fill();c.strokeStyle='rgba(30,16,4,.6)';c.lineWidth=.8;c.stroke();
  P.forEach(q=>{const cxp=vert?q:s,cyp=vert?s*.58:q;c.fillStyle=ROPE;c.fillRect(cxp-3.4,cyp-1.8,6.8,3.6);c.strokeStyle='rgba(110,84,36,.9)';c.lineWidth=.8;c.beginPath();c.moveTo(cxp-3,cyp-1.5);c.lineTo(cxp+1,cyp+1.6);c.moveTo(cxp-1,cyp-1.6);c.lineTo(cxp+3,cyp+1.5);c.stroke()})});
 const rx=vert?9:-f*23,ry=vert?-f*10:5;c.strokeStyle='#cdb77a';c.lineWidth=1.6;for(let k=0;k<3;k++){c.beginPath();c.ellipse(rx,ry,5-k*1.1,2.4-k*.5,0,0,7);c.stroke()}
 if(sp>.15){c.fillStyle='rgba(255,255,255,'+(.5*sp)+')';const bx=vert?0:f*(40+Math.sin(tm*14)),by=vert?f*(24+Math.sin(tm*14)):0;for(let k=-1;k<=1;k++){c.beginPath();c.arc(bx+(vert?k*7:0),by+(vert?0:k*6),2.4-Math.abs(k)*.5,0,7);c.fill()}}
 c.lineJoin='miter'}
function v9ik(S,H,a,b){let dx=H[0]-S[0],dy=H[1]-S[1],D=Math.hypot(dx,dy);const mx_=a+b-.4;if(D>mx_){dx*=mx_/D;dy*=mx_/D;D=mx_}
 const hnd=[S[0]+dx,S[1]+dy];if(D<.5)return{e:[S[0]+a,S[1]],h:hnd};
 const an=(a*a-b*b+D*D)/(2*D),hh=Math.sqrt(Math.max(0,a*a-an*an)),ux=dx/D,uy=dy/D,e1=[S[0]+ux*an-uy*hh,S[1]+uy*an+ux*hh],e2=[S[0]+ux*an+uy*hh,S[1]+uy*an-ux*hh];
 return{e:e1[1]>e2[1]?e1:e2,h:hnd}}
function v9arm(S,Hh,pal,far){const K=HBP,OL=K.OL,r=v9ik(S,Hh,7.2,6.4),E=r.e,Hd=r.h,lp=(A,B,u)=>[A[0]+(B[0]-A[0])*u,A[1]+(B[1]-A[1])*u];
 const sk=far?K.skD:K.sk,sl=far?K.shD:K.sh,rl=far?K.shD:K.shL,br=far?'#35201c':'#53301f';
 const seg=(A,B,w,col)=>{cx.strokeStyle=col;cx.lineWidth=w;cx.beginPath();cx.moveTo(A[0],A[1]);cx.lineTo(B[0],B[1]);cx.stroke()};
 cx.lineCap='round';cx.lineJoin='round';
 const W=lp(E,Hd,.86),b1=lp(E,Hd,.3);
 seg(E,W,3.6,OL);seg(E,W,2.5,sk);                         // lengan bawah (kulit)
 seg(b1,W,3.9,OL);seg(b1,W,2.9,br);                        // pelindung lengan
 cx.beginPath();cx.arc(Hd[0],Hd[1],1.75,0,7);cx.fillStyle=OL;cx.fill();cx.beginPath();cx.arc(Hd[0],Hd[1],1.15,0,7);cx.fillStyle=sk;cx.fill(); // tangan
 seg(S,E,5.3,OL);seg(S,E,4.1,sl);                          // lengan baju
 const r1=lp(S,E,.8),r2=lp(E,Hd,.1);seg(r1,r2,4.5,OL);seg(r1,r2,3.5,rl); // gulungan lengan baju
 cx.lineCap='butt'}
const v9ez=q=>q*q*(3-2*q);
function v9Paddle(ox,oy,d,vert,f,pal){
 const mv=RW.mv,u=RW.u,n=Math.floor(u),s=u-n,side=(n%2)?-1:1;
 const prog=s<.55?v9ez(s/.55):1-v9ez((s-.55)/.45),lift=s<.55?0:Math.sin(Math.PI*(s-.55)/.45);
 let Ps,Ts,Pr,Tr;
 if(!vert){Ps=[f*4,-29];Ts=[f*(20-40*prog),10-8*lift];Pr=[f*4,-29];Tr=[f*11,9+Math.sin(t*2)*.6]}
 else{Ps=[-side*2,-29];Ts=[side*(17+4*lift),3+f*(10-20*prog)-8*lift];Pr=[-2,-29];Tr=[14,6+Math.sin(t*2)*.6]}
 const L=(a,b)=>a+(b-a)*mv,Pm=[L(Pr[0],Ps[0]),L(Pr[1],Ps[1])],Tm=[L(Tr[0],Ts[0]),L(Tr[1],Ts[1])];
 let vx=Tm[0]-Pm[0],vy=Tm[1]-Pm[1];const ln=Math.hypot(vx,vy)||1;vx/=ln;vy/=ln;
 const H2=[Pm[0]+vx*5.2,Pm[1]+vy*5.2];   // tangan bawah menggenggam gagang, masih terjangkau dari bahu
 cx.save();cx.translate(ox,oy);
 const sd=vert?(mv>.2?side:1):1;
 const S1=vert?[sd*5.7,-35.4]:[f*.3,-35],S2=vert?[-sd*5.7,-35.4]:[-f*.6,-35];   // posisi bahu karakter asli
 if(mv>.25&&s<.5){const a=.55*(1-s/.5);cx.strokeStyle='rgba(255,255,255,'+a+')';cx.lineWidth=1.2;cx.beginPath();cx.ellipse(Tm[0],Tm[1]+3,4+s*18,2+s*6,0,0,7);cx.stroke();if(s<.14){cx.beginPath();for(let k=-2;k<=2;k++){cx.moveTo(Tm[0]+k*2.4,Tm[1]+2);cx.lineTo(Tm[0]+k*3.4,Tm[1]-3-Math.abs(k)*-.6)}cx.stroke()}}
 cx.lineCap='round';
 const sx0=Pm[0]-vx*3,sy0=Pm[1]-vy*3,sx1=Tm[0]-vx*5,sy1=Tm[1]-vy*5;
 cx.strokeStyle='#3e2610';cx.lineWidth=3.4;cx.beginPath();cx.moveTo(sx0,sy0);cx.lineTo(sx1,sy1);cx.stroke();
 cx.strokeStyle='#b27c40';cx.lineWidth=2;cx.beginPath();cx.moveTo(sx0,sy0);cx.lineTo(sx1,sy1);cx.stroke();
 cx.strokeStyle='#4a2e14';cx.lineWidth=2.4;cx.beginPath();cx.moveTo(Pm[0]-vy*3.2,Pm[1]+vx*3.2);cx.lineTo(Pm[0]+vy*3.2,Pm[1]-vx*3.2);cx.stroke();cx.lineCap='butt';
 cx.save();cx.translate(Tm[0],Tm[1]);cx.rotate(Math.atan2(vy,vx));
 const bg=cx.createLinearGradient(0,-3.4,0,3.4);bg.addColorStop(0,'#d6a866');bg.addColorStop(1,'#8a5a2c');cx.fillStyle=bg;v9rr(cx,-6,-3.4,12.5,6.8,3);cx.fill();cx.strokeStyle='#3e2610';cx.lineWidth=.9;cx.stroke();cx.fillStyle='rgba(255,235,190,.5)';cx.fillRect(-4,-1.9,8,.9);cx.restore();
 v9arm(S2,Pm,pal,!vert);v9arm(S1,H2,pal,false);
 if(lift>.15&&mv>.25){cx.fillStyle='rgba(190,225,255,'+(.8*lift)+')';for(let k=-1;k<=1;k++){cx.beginPath();cx.arc(Tm[0]+k*3,Tm[1]+3+(1-lift)*8+Math.abs(k)*1.5,1,0,7);cx.fill()}}
 cx.restore()}
function v9Row(prev,x,y,d,ph,m,pal,sc,atk,wp,zb,fl_){
 let dt=t-RW.lt;if(dt<0||dt>.2)dt=0;RW.lt=t;
 const mvOld=RW.mv;RW.mv+=((m?1:0)-RW.mv)*Math.min(1,dt*7);
 const n0=Math.floor(RW.u);if(m)RW.u+=dt*1.25;
 if(Math.floor(RW.u)!=n0&&RW.mv>.3){try{nz(1700,.24,.09,{f2:480,q:.7})}catch(e){}}
 const vert=d<2,f=(d==0||d==3)?1:-1,bob=Math.sin(t*3)*1.1+Math.sin(RW.u*Math.PI*2)*.5*RW.mv,fight=atk>0;
 cx.save();cx.translate(Math.round(x),Math.round(y)+2);
 for(let k=0;k<2;k++){const r=(t*.8+k*.5)%1;cx.strokeStyle='rgba(255,255,255,'+(.45*(1-r))+')';cx.lineWidth=1;cx.beginPath();cx.ellipse(0,6,(vert?26:46)+r*14,(vert?30:17)+r*6,0,0,7);cx.stroke()}
 if(RW.mv>.1){const ux=vert?0:f,uy=vert?f:0;for(let k=0;k<5;k++){const q=(t*1.6+k/5)%1,dist=(vert?26:38)+q*42;cx.strokeStyle='rgba(255,255,255,'+((1-q)*.5*RW.mv)+')';cx.lineWidth=1.3;cx.beginPath();cx.ellipse(-ux*dist,-uy*dist*(vert?.75:.5)+5,vert?10+q*9:4+q*5,vert?4+q*3:8+q*9,0,0,7);cx.stroke()}}
 cx.translate(0,1+bob*.6);v9RaftShape(cx,vert,f,t,RW.mv);cx.restore();
 const oy=y-2+bob,pr=p.raft,na=NOARM;p.raft=0;NOARM=fight?0:3;
 try{prev(x,oy,d,ph,0,pal,sc,atk,fight?wp:null,zb,fl_)}finally{p.raft=pr;NOARM=na}
 if(!fight)v9Paddle(Math.round(x),Math.round(oy),d,vert,f,pal)}
const ch9=ch;ch=function(x,y,d,ph,m,pal,sc,atk,wp,zb,fl_){
 if(p.raft&&pal&&pal.sh=='#3b7dd8'&&!p.dead){v9Row(ch9,x,y,d,ph,m,pal,sc,atk,wp,zb,fl_);return}
 return ch9(x,y,d,ph,m,pal,sc,atk,wp,zb,fl_)};

// ---------- dermaga timur + rakit tertambat ----------
const DK={ok:0,wx:0};
(function(){if(!DMX)return;let x=DMX+1;while(x<N-2&&g[DMY*N+x])x++;DK.wx=x;DK.ok=1})();
function v9Pier(){
 if(!DK.ok)return;const y0=DMY*T+7,h=18,xa=(DMX+1)*T,xb=(DK.wx+2)*T;
 cx.fillStyle='rgba(0,30,60,.28)';cx.fillRect(DK.wx*T,y0+h-1,2*T,9);
 for(let X=xa;X<xb;X+=8){cx.fillStyle=((X/8)&1)?'#a47c42':'#8f6a36';cx.fillRect(X,y0,8,h);cx.fillStyle='rgba(0,0,0,.35)';cx.fillRect(X+7,y0,1,h);cx.fillStyle='rgba(255,255,255,.14)';cx.fillRect(X,y0,8,1.5)}
 cx.fillStyle='#5a3a1c';cx.fillRect(xa,y0-2,xb-xa,3);cx.fillRect(xa,y0+h-1,xb-xa,3)}
function v9PierFront(){
 if(!DK.ok)return;const y0=DMY*T+7,h=18;
 [DK.wx*T+3,(DK.wx+1)*T+3,(DK.wx+2)*T-6].forEach(px=>{const g2=cx.createLinearGradient(px,0,px+5,0);g2.addColorStop(0,'#7a5230');g2.addColorStop(1,'#3a2410');cx.fillStyle=g2;cx.fillRect(px,y0+h-8,5,16);cx.fillStyle='#d9c58a';cx.fillRect(px-1,y0+h-6,7,2);cx.fillStyle='rgba(255,255,255,.3)';cx.fillRect(px,y0+h-8,5,1.4)});
 const sx=(DMX+1)*T+2,sy=y0-18;cx.fillStyle='#3a2410';cx.fillRect(sx+10,sy+10,3,14);cx.fillStyle='#8a5a2c';v9rr(cx,sx-6,sy-2,30,13,2);cx.fill();cx.strokeStyle='#3a2410';cx.lineWidth=1;cx.stroke();cx.fillStyle='#fff3d0';cx.font='bold 7px sans-serif';cx.textAlign='center';cx.fillText('DERMAGA',sx+9,sy+7.5);
 if(inv.raft&&!p.raft){const rx=(DK.wx+1)*T+14,ry=y0+h+16+Math.sin(t*1.6)*1.2;cx.save();cx.translate(rx,ry);cx.rotate(Math.sin(t*1.3)*.02);v9RaftShape(cx,false,1,t,0);cx.restore();
  cx.strokeStyle='#cdb77a';cx.lineWidth=1.3;cx.beginPath();cx.moveTo(rx-26,ry-6);cx.quadraticCurveTo(rx-30,y0+h-2,(DK.wx+1)*T+5,y0+h-4);cx.stroke()}}
const vp9=vilPush;vilPush=function(L){vp9(L);if(DK.ok&&Math.abs(p.x-(DMX*T))<640&&Math.abs(p.y-DMY*T)<420){L.push({y:-1e9,f:v9Pier});L.push({y:(DMY+1)*T+30,f:v9PierFront})}};

// ---------- SUMUR: tampilan nyata + sumur awal di dekat rumah ----------
SPR[29]=[mk(34,42,x=>{
 x.fillStyle='rgba(0,0,0,.28)';x.beginPath();x.ellipse(17,38.5,15,4,0,0,7);x.fill();
 const bg=x.createLinearGradient(3,0,31,0);bg.addColorStop(0,'#cfcfd8');bg.addColorStop(.45,'#9d9daa');bg.addColorStop(1,'#5a5a66');
 x.fillStyle=bg;x.beginPath();x.moveTo(3,26);x.lineTo(3,34);x.quadraticCurveTo(17,42,31,34);x.lineTo(31,26);x.closePath();x.fill();
 x.save();x.clip();x.strokeStyle='rgba(0,0,0,.3)';x.lineWidth=1;[30,34].forEach(y=>{x.beginPath();x.moveTo(0,y);x.quadraticCurveTo(17,y+7,34,y);x.stroke()});
 for(let i=0;i<8;i++){const a=3+i*3.6;x.beginPath();x.moveTo(a,26);x.lineTo(a+(i%2?1:-1),30);x.moveTo(a+1.8,30);x.lineTo(a+1.8+(i%2?-1:1),35);x.stroke()}x.restore();
 x.fillStyle='#bcbcc8';x.beginPath();x.ellipse(17,26,14.5,6.8,0,0,7);x.fill();x.strokeStyle='rgba(0,0,0,.4)';x.lineWidth=1;x.stroke();
 const wg=x.createRadialGradient(15,25,1,17,26,11);wg.addColorStop(0,'#5aa8e8');wg.addColorStop(1,'#14365e');x.fillStyle=wg;x.beginPath();x.ellipse(17,26.4,11.5,5,0,0,7);x.fill();
 x.fillStyle='rgba(255,255,255,.5)';x.beginPath();x.ellipse(13,25,3.5,1,0,0,7);x.fill();
 [5,26].forEach(a=>{const pg=x.createLinearGradient(a,0,a+4,0);pg.addColorStop(0,'#9a6a38');pg.addColorStop(1,'#5a3a1c');x.fillStyle=pg;x.fillRect(a,9,4,20)});
 x.fillStyle='#5a3a1c';x.fillRect(3,8,28,3);x.fillStyle='rgba(255,255,255,.25)';x.fillRect(3,8,28,1);
 const rg=x.createLinearGradient(0,0,0,10);rg.addColorStop(0,'#c9944a');rg.addColorStop(1,'#8a5a2c');x.fillStyle=rg;x.beginPath();x.moveTo(0,10);x.lineTo(17,0);x.lineTo(34,10);x.closePath();x.fill();
 x.strokeStyle='rgba(0,0,0,.3)';x.lineWidth=1;[3,6.5].forEach(y=>{x.beginPath();x.moveTo(17-(10-y)*1.7,y);x.lineTo(17+(10-y)*1.7,y);x.stroke()});
 x.strokeStyle='#d9c58a';x.lineWidth=1;x.beginPath();x.moveTo(17,11);x.lineTo(17,17);x.stroke();
 x.fillStyle='#7a4a26';x.beginPath();x.moveTo(13.5,17);x.lineTo(20.5,17);x.lineTo(19.5,23);x.lineTo(14.5,23);x.closePath();x.fill();x.fillStyle='#3a3f48';x.fillRect(13.8,19,6.4,1);x.fillStyle='#4a8ac8';x.fillRect(15,17.4,4,1)})];
function ensureWell(){
 for(let y=C-30;y<=C+30;y++)for(let x=C-30;x<=C+30;x++)if(o[y*N+x]==29)return;
 for(let r=0;r<8;r++)for(let yy=-r;yy<=r;yy++)for(let xx=-r;xx<=r;xx++){if(Math.max(Math.abs(xx),Math.abs(yy))!=r)continue;const x=C-5+xx,y=C+2+yy,i=y*N+x;
  if(g[i]==2&&!o[i]&&!fl[i]){S(x,y,29);try{pm(x,y)}catch(e){}return}}}
ensureWell();
const as9=applySave;applySave=function(s,boot){const r=as9(s,boot);if(r){try{ensureWell()}catch(e){}}return r};window.applySave=applySave;

// ================= V11: RUMAH WARGA & NPC BISA DIBONGKAR + DIBANGUN ULANG, PENJAGA BERJAGA DI SEKELILING RUMAH =================
// 1) Rumah NPC (Pak Tarno, Bu Sari, Dimas), pondok warga, sumur/tungku/lumbung/balai desa kini bisa dibongkar (X).
// 2) Pondok Warga bisa dibangun sendiri (menu Bangun). Warga tanpa pondok pindah ke pondok kosong terdekat.
// 3) NPC yang rumahnya hilang akan pindah ke rumah baru buatanmu (dinding + Pintu + Kasur di luar rumah utamamu).
// 4) Warga bertugas "Penjaga" tidak pernah masuk rumah: mereka berpatroli di sekeliling pondoknya.
NPCH.length=0;
[23,24,25,26,28,29,30,31].forEach(k=>DROPK.add(k));
NEWK.add(28);
BL.push({n:'Pondok Warga',k:28,c:{wood:10,fiber:2},ds:'Rumah kecil untuk warga yang kamu selamatkan'});
RDESC.jaga='Berjaga di sekeliling rumah, lawan zombie';

const RMH={dirty:1,st:-9,doors:[],huts:[],seen:new Map(),orig:new Map(),first:1},
 RMH_REFUND={30:{n:'Lumbung',c:{wood:10,stone:4}},31:{n:'Balai Desa',c:{wood:14,stone:8}}},
 rmhNow=()=>performance.now()/1000,
 rmhRegion=(x,y)=>x>=hx-1&&x<=hx+7&&y>=hy-1&&y<=hy+5;

// kasur terdekat (radius 5 petak) dari sebuah pintu
function rmhBed(x,y){let b=null,bd=1e9;for(let yy=y-5;yy<=y+5;yy++)for(let xx=x-5;xx<=x+5;xx++){if(!inMap(xx,yy)||o[yy*N+xx]!=11)continue;const d=(xx-x)*(xx-x)+(yy-y)*(yy-y);if(d<bd){bd=d;b={x:xx,y:yy}}}return b}
// rumah yang sah = ada Pintu + Kasur di dekatnya
const rmhValid=d=>d>=0&&o[d]==8&&!!rmhBed(d%N,(d/N)|0);

// cari semua rumah (pintu+kasur) dan pondok kosong di peta
function rmhScan(){const now=rmhFirst(),doors=[],huts=[],cur=new Set();
 for(let i=0;i<N*N;i++){const k=o[i];if(k!=8&&k!=28)continue;if(REACH&&!REACH[i])continue;
  if(k==28){huts.push(i);continue}
  const x=i%N,y=(i/N)|0;if(rmhRegion(x,y)||!rmhBed(x,y))continue;
  doors.push(i);cur.add(i);if(!RMH.seen.has(i))RMH.seen.set(i,now)}
 [...RMH.seen.keys()].forEach(k=>{if(!cur.has(k))RMH.seen.delete(k)});
 RMH.doors=doors;RMH.huts=huts;RMH.dirty=0;RMH.st=rmhNow()}
function rmhFirst(){const f=RMH.first;RMH.first=0;return f?0:rmhNow()}
const rmhFresh=()=>{if(RMH.dirty||rmhNow()-RMH.st>2)rmhScan()};

// susun data rumah (pintu, depan, dalam, halaman) dari sebuah pintu buatan pemain
function rmhMakeHS(d){
 const o_=RMH.orig.get(d);if(o_)return JSON.parse(JSON.stringify(o_));
 const tx=d%N,ty=(d/N)|0,sol=(x,y)=>{if(!inMap(x,y))return 1;const k=o[y*N+x];return k&&k!=8&&SOL.has(k)?1:0};
 const hz=sol(tx-1,ty)&&sol(tx+1,ty),vt=sol(tx,ty-1)&&sol(tx,ty+1),b=rmhBed(tx,ty);
 const ax=hz&&!vt?'v':vt&&!hz?'h':(b&&Math.abs(b.x-tx)>Math.abs(b.y-ty)?'h':'v');
 let ux=0,uy=0;
 if(ax=='v')uy=(b&&b.y!=ty)?Math.sign(b.y-ty):(fl[(ty-1)*N+tx]?-1:fl[(ty+1)*N+tx]?1:-1);
 else ux=(b&&b.x!=tx)?Math.sign(b.x-tx):(fl[ty*N+tx-1]?-1:fl[ty*N+tx+1]?1:-1);
 const dx=(tx+.5)*T,dy=(ty+.5)*T,fx=dx-ux*1.2*T,fy=dy-uy*1.2*T,ix=dx+ux*.9*T,iy=dy+uy*.9*T,c0x=fx-ux*.8*T,c0y=fy-uy*.8*T;
 return{door:{x:dx,y:dy},front:{x:fx,y:fy},in:{x:ix,y:iy},yx0:c0x-2.2*T,yx1:c0x+2.2*T,yy0:c0y-1.5*T,yy1:c0y+1.8*T}}

// awal: catat pintu rumah asli tiap NPC
NPCS.forEach(n=>{n.hd=Math.floor(n.hs.door.y/T)*N+Math.floor(n.hs.door.x/T);n.hbad=0;n.hless=0;n.hct=0;RMH.orig.set(n.hd,JSON.parse(JSON.stringify(n.hs)))});
try{rmhScan()}catch(e){}

function rmhSetHS(n,hs){const keep=n.hs;Object.keys(hs).forEach(k=>keep[k]=hs[k]);if(!HS.includes(keep))HS.push(keep)}
function rmhLose(n,quiet){
 const old=n.hs,inside=n.st=='in'||n.st=='goin',c=inside?{x:old.front.x,y:old.front.y}:{x:n.x,y:n.y};
 n.hless=1;n.hbad=0;n.hct=.5;RMH.dirty=1;
 const camp={door:{x:c.x,y:c.y},front:{x:c.x,y:c.y},in:{x:c.x,y:c.y},yx0:c.x-70,yx1:c.x+70,yy0:c.y-50,yy1:c.y+50};
 Object.keys(camp).forEach(k=>old[k]=camp[k]);
 const j=HS.indexOf(old);if(j>=0)HS.splice(j,1);
 if(inside){n.st='out';n.wp=[];n.w=1}
 n.ac='';
 if(!quiet){msg('🏚 '+n.n+' kehilangan rumahnya.\nBangun rumah baru (dinding, Pintu, dan Kasur di luar rumah utamamu), lalu ia pindah ke sana.',5200);if(Math.hypot(n.x-p.x,n.y-p.y)<320)sayB(n,'Rumahku... hilang. Semoga ada tempat baru.',4)}}
function rmhMove(n,d){
 rmhSetHS(n,rmhMakeHS(d));n.hd=d;n.hless=0;n.hbad=0;n.st='out';n.wp=[];n.w=1;n.ac='';
 msg('🏡 '+n.n+' pindah ke rumah barumu!',3800);sayB(n,'Rumah baru! Terima kasih, Nak.',4);try{SF.build(11)}catch(e){}}
function rmhFindDoor(n){rmhFresh();let best=-1,bt=-1,bd=1e9;
 for(const d of RMH.doors){if(!rmhValid(d)||NPCS.some(m=>m!==n&&!m.hless&&m.hd==d))continue;const tt=RMH.seen.get(d)||0,q={x:(d%N)*T+16,y:((d/N)|0)*T+16},ds=Math.hypot(q.x-n.x,q.y-n.y);
  if(tt>bt||(tt==bt&&ds<bd)){bt=tt;bd=ds;best=d}}
 return best}

// pondok kosong terdekat untuk seorang warga
function rmhFreeHut(v){rmhFresh();let best=-1,bd=1e9;
 for(const i of RMH.huts){if(o[i]!=28||VIL.some(w=>w!==v&&w.hut==i))continue;const q=tcen(i),d=Math.hypot(q.x-v.x,q.y-v.y);if(d<bd){bd=d;best=i}}
 return best}
function rmhVilHome(v,dt){
 if(v.st=='travel')return;
 if(v.hut>=0&&o[v.hut]!=28){
  v.hut=-1;v.hr=-1;v.hf=null;v.tg=null;v.ac='';v.lostT=R(6,14);
  if(v.st=='in'||v.st=='goin'){v.st='out';v.wp=[];v.w=1}
  msg('🏚 Pondok '+v.name+' hilang.\nBangun Pondok Warga baru lewat menu Bangun agar ia punya tempat tinggal.',4600);RMH.dirty=1}
 if(v.hut<0){
  v.hct=(v.hct||0)-dt;
  if(v.hct<=0){v.hct=1.5;const f=rmhFreeHut(v);if(f>=0){v.hut=f;v.hr=f;v.hf=hutFront(f);msg('🏠 '+v.name+' pindah ke pondok baru',3200);vsay(v,'Terima kasih, pondok baru!',3.6);return}}
  v.lostT=(v.lostT||R(10,25))-dt;
  if(v.lostT<=0&&Math.hypot(v.x-p.x,v.y-p.y)<260&&v.bt<=0){v.lostT=R(45,80);vsay(v,pick(['Aku belum punya pondok...','Kalau ada pondok kosong, aku mau tinggal.']),4)}}}
function rmhTick(dt){
 if(!started)return;
 NPCS.forEach(n=>{
  if(!n.hless){if(!rmhValid(n.hd)){n.hbad+=dt;if(n.hbad>2.5)rmhLose(n)}else n.hbad=0}
  else{n.hct-=dt;if(n.hct<=0){n.hct=1.5;const d=rmhFindDoor(n);if(d>=0)rmhMove(n,d)}}});
 VIL.forEach(v=>rmhVilHome(v,dt))}
const vilUpdR=vilUpd;vilUpd=function(dt){rmhTick(dt);vilUpdR(dt)};

// pondok baru dari pemain: warga tanpa pondok langsung dapat tempat
const placeHutR=placeHut;placeHut=function(v){const f=v.hr<0?rmhFreeHut(v):-1;if(f>=0){v.hut=f;v.hr=f;v.hf=hutFront(f);return}placeHutR(v)};
const plR=place;place=function(){const b=ss.built;plR();if(ss.built>b)RMH.dirty=1};

// ---------- bongkar: rumah NPC, pondok & bangunan desa ----------
function rmhSpill(i,c){const x=(i%N)*T+16,y=Math.floor(i/N)*T+20;
 Object.entries(c).forEach(([m,n])=>{const k=Math.min(n,6);for(let q=0;q<k;q++)DROPS.push({x,y,vx:R(-70,70),vy:R(-40,50),z:4,vz:R(90,170),a:0,m,n:Math.floor(n/k)+(q<n%k?1:0)})});
 burst(x,y-12,['#c89458','#e8d2a8','#7a4a26'],16,90)}
const demoR=demoGo;demoGo=function(){
 const d=dropTarget(),i=d?d.i:-1,k=d?d.k:0;
 if(d&&Date.now()-DEMO>=300&&RMH_REFUND[k]){
  o[i]=0;oh[i]=0;HM.delete(i);pm(i%N,(i/N)|0);rmhSpill(i,RMH_REFUND[k].c);msg('📦 '+RMH_REFUND[k].n+' di-drop, bahan kembali');
  TF.demo=1;RMH.dirty=1;try{objScan()}catch(e){}setDemo(0);SF.demo();return}
 demoR();
 if(i>=0&&typeof k=='number'&&o[i]!=k){
  if(k==23&&FARM)delete FARM[i];
  if(k==25&&TRAPS)delete TRAPS[i];
  try{objScan()}catch(e){}RMH.dirty=1}};

// ---------- penjaga: tidak pernah masuk rumah, berpatroli di sekeliling rumahnya ----------
const restVR=restV;restV=function(v){if(v.role=='jaga')return false;return restVR(v)};
const vPickR=vPick;vPick=function(v){
 if(v.role!='jaga'){vPickR(v);return}
 v.tg=null;const h=hr(),night=h>=19||h<6.5,home=v.hut>=0&&o[v.hut]==28;
 let ox,oy,r0,r1;
 if(home){const q=tcen(v.hut);ox=q.x;oy=q.y+10;r0=44;r1=night?96:70}
 else{ox=HOME.x;oy=HOME.y+70;r0=110;r1=170}
 for(let tr=0;tr<8;tr++){
  const a=R(0,6.28),rr=R(r0,r1),x=ox+Math.cos(a)*rr,y=oy+Math.sin(a)*rr*(home?.8:.7),tx=Math.floor(x/T),ty=Math.floor((y-6)/T);
  if(!walk(tx,ty)||(home&&ty*N+tx==v.hut))continue;
  v.wp=rt(v,[{x,y}]);break}
 v.w=night?R(2.5,5):R(6,11)};

// ---------- panduan ----------
try{GP[4][2].push('Bongkar rumah NPC, pondok warga, atau bangunan desa: tekan <b>X</b>, lalu pilih bangunan bertanda putus-putus','NPC yang rumahnya hilang pindah ke rumah baru buatanmu: dinding + <b>Pintu</b> + <b>Kasur</b> (di luar rumah utamamu)','Menu Bangun, tab Dasar: <b>Pondok Warga</b> untuk warga yang kamu selamatkan','Warga bertugas <b>Penjaga</b> tidak masuk rumah, mereka berpatroli di sekeliling pondoknya')}catch(e){}

// ---------- simpan & muat ----------
const snapR=snap;snap=function(){const s=snapR();s.nh=NPCS.map(n=>({hd:n.hd,hl:n.hless?1:0,hs:n.hless?JSON.parse(JSON.stringify(n.hs)):null}));return s};
const asR=applySave;applySave=function(s,boot){const r=asR(s,boot);
 if(r){try{
  rmhScan();
  (s.nh||[]).forEach((e,i)=>{const n=NPCS[i];if(!n||!e)return;
   if(e.hl&&e.hs){n.hless=1;n.hd=e.hd;n.hbad=0;n.hct=.5;Object.keys(e.hs).forEach(k=>n.hs[k]=e.hs[k]);const j=HS.indexOf(n.hs);if(j>=0)HS.splice(j,1);if(n.st=='in'||n.st=='goin'){n.st='out';n.wp=[]}}
   else if(e.hd!=null){n.hless=0;n.hbad=0;n.hd=e.hd;rmhSetHS(n,rmhMakeHS(e.hd))}});
 }catch(err){}}
 return r};window.applySave=applySave;

// ================= V12: bangunan baru selalu mulus (tanpa bekas retak/goresan lama) =================
// Penyebab: HP bangunan baru diisi dari HP[k] tetap, padahal tampilan retak dihitung dari mxh(k)
// (contoh: Dinding Batu di level Benteng maks 150, tapi dibangun dengan HP 70 sehingga langsung tampak retak).
function freshTile(i){const k=o[i];if(!k)return;oh[i]=mxh(k);HM.delete(i);if(k==8)DR.set(i,{v:0,t:0,c:0})}
function clearTile(i){oh[i]=0;HM.delete(i)}
const placeV12=place;place=function(){const[a,b]=front(),tx=Math.floor(a/T),ty=Math.floor(b/T);
 if(tx<0||ty<0||tx>=N||ty>=N){placeV12();return}
 const i=ty*N+tx,was=o[i];placeV12();
 if(o[i]&&o[i]!=was)freshTile(i)};
// Bongkar (X): sisa data kerusakan ikut dihapus
const demoV12=demoGo;demoGo=function(){const d=dropTarget(),i=d&&typeof d.i=='number'?d.i:-1,k=i>=0?o[i]:0;demoV12();if(i>=0&&k&&!o[i])clearTile(i)};
// Hancur diserang zombie: data kerusakan dihapus
const bBreakV12=bBreak;bBreak=function(ti,k){bBreakV12(ti,k);clearTile(ti)};
// Upgrade rumah: bangunan hasil upgrade juga mulus
const upV12=window.up;window.up=function(){const l=lv;upV12();if(lv>l)for(let i=0;i<N*N;i++)if(o[i]==14||o[i]==7)freshTile(i)};

// ================= V13: saat sinematik/prolog berjalan, game benar-benar berhenti =================
// Sebelumnya update() tetap jalan di belakang layar sinematik, sehingga zombie bisa membunuh pemain.
// Sekarang: dunia dibekukan selama IN aktif, dan musuh biasa di sekitar disingkirkan saat sinematik dimulai.
const cineV13=cine;cine=function(name,done,arg){
 for(let i=en.length-1;i>=0;i--)if(!en[i].boss)en.splice(i,1);
 if(p.hp<1)p.hp=1;
 cineV13(name,done,arg)};
const updV13=update;update=function(dt){
 if(IN){NPCS.forEach(n=>n.mv=0);VIL.forEach(v=>v.mv=0);return}
 updV13(dt)};

// Sinematik naik rakit: pemain mendayung pakai dayung yang sama seperti di gameplay (bukan tangan kosong)
function rowMan_(g_,x,y,d,s,mv,pal){const oc=cx,na=NOARM,ou=RW.u,om=RW.mv;cx=g_;
 try{RW.u=s*1.25;RW.mv=mv?1:0;NOARM=3;ch0(x,y,d,0,0,pal,1,0,null,0,0);NOARM=0;v9Paddle(Math.round(x),Math.round(y),d,d<2,(d==0||d==3)?1:-1,pal)}
 finally{cx=oc;NOARM=na;RW.u=ou;RW.mv=om}}

// =================== V14: PULAU SEBERANG JAUH + PENANDA PELAYARAN ===================
const ISL={ok:0,x:0,y:0,bx:0,by:0};
(function(){if(!DK.ok)return;const row=DMY;let x=DK.wx+3;while(x<N-3&&!g[row*N+x])x++;if(x>=N-3)return;
 ISL.x=x;ISL.y=row;ISL.bx=(x+2.5)*T;ISL.by=(row+.5)*T;ISL.ok=1})();
const v14Mid=()=>(DK.wx+ISL.x)/2*T;
let v14Dest=0,v14Was=0;
function v14Tgt(){if(!ISL.ok)return null;if((v14Dest||(p.x<v14Mid()?1:2))==1)return{x:ISL.bx,y:ISL.by+10,n:'Pulau Seberang',e:'🏝'};const d=LMP.dock();return{x:d.x,y:d.y,n:'Pulau Utama',e:'🏠'}}
function v14Known(){return p.raft||storyI>=STORY_CROSS||!!TF.land2}
// ---- pelampung + mercusuar di dunia ----
function v14World(){if(!started||!ISL.ok||!DK.ok||DLG||IN)return;
 const cxm=Math.round(camx*Z)/Z,cym=Math.round(camy*Z)/Z,vw=W/Z,vh=H/Z;
 cx.setTransform(Z,0,0,Z,-cxm*Z,-cym*Z);
 const xa=(DK.wx+4)*T,xb=(ISL.x-1)*T,by=(DMY+1)*T+4;
 if(cym<by+80&&cym+vh>by-80){
  for(let k=0,bx=xa;bx<=xb;k++,bx+=8*T){if(bx<cxm-40||bx>cxm+vw+40)continue;
   const bob=Math.sin(t*2+k*1.3)*2,y=by+bob;
   cx.fillStyle='rgba(0,30,60,.25)';cx.beginPath();cx.ellipse(bx,by+10,13,4,0,0,7);cx.fill();
   cx.strokeStyle='rgba(255,255,255,.45)';cx.lineWidth=1.5;cx.beginPath();cx.ellipse(bx,by+9,15+Math.sin(t*2+k)*1.5,5,0,0,7);cx.stroke();
   cx.fillStyle='#e8f0f4';cx.fillRect(bx-6,y-4,12,10);cx.fillStyle='#d83a2a';cx.fillRect(bx-6,y-4,12,4);cx.fillRect(bx-6,y+3,12,3);
   cx.fillStyle='#555';cx.fillRect(bx-1,y-14,2,10);
   const on=(Math.floor(t*1.4+k)%2)==0;cx.fillStyle=on?'#ffd24a':'#7a5a20';cx.beginPath();cx.arc(bx,y-15,3,0,7);cx.fill();
   if(on){cx.fillStyle='rgba(255,210,74,.28)';cx.beginPath();cx.arc(bx,y-15,10,0,7);cx.fill()}
   if(k%3==0){const s=Math.round((bx-(DK.wx+2)*T)/T)+' m';cx.font='bold 9px sans-serif';cx.textAlign='center';cx.fillStyle='rgba(0,0,0,.6)';cx.fillText(s,bx+1,y-24);cx.fillStyle='#fff3d6';cx.fillText(s,bx,y-25)}}}
 const bx=ISL.bx,bY=ISL.by;
 if(Math.abs(bx-(cxm+vw/2))<vw/2+260&&Math.abs(bY-(cym+vh/2))<vh/2+260){
  const pu=Math.sin(t*2)*.5+.5;
  cx.save();cx.translate(bx,bY);
  cx.globalCompositeOperation='lighter';
  [0,Math.PI].forEach(o_=>{const a=t*1.1+o_;const gr=cx.createLinearGradient(0,-50,Math.cos(a)*240,-50+Math.sin(a)*60);gr.addColorStop(0,'rgba(255,220,120,.4)');gr.addColorStop(1,'rgba(255,220,120,0)');cx.fillStyle=gr;cx.beginPath();cx.moveTo(0,-50);cx.lineTo(Math.cos(a-.12)*240,-50+Math.sin(a-.12)*60);cx.lineTo(Math.cos(a+.12)*240,-50+Math.sin(a+.12)*60);cx.closePath();cx.fill()});
  const rg=cx.createRadialGradient(0,-50,2,0,-50,46+pu*10);rg.addColorStop(0,'rgba(255,230,140,.75)');rg.addColorStop(1,'rgba(255,200,80,0)');cx.fillStyle=rg;cx.beginPath();cx.arc(0,-50,56,0,7);cx.fill();
  cx.globalCompositeOperation='source-over';
  cx.fillStyle='rgba(0,0,0,.25)';cx.beginPath();cx.ellipse(0,6,18,6,0,0,7);cx.fill();
  cx.fillStyle='#d9d2c2';cx.beginPath();cx.moveTo(-11,4);cx.lineTo(-7,-40);cx.lineTo(7,-40);cx.lineTo(11,4);cx.closePath();cx.fill();
  cx.fillStyle='#c8392b';[[-26,8],[-14,8]].forEach(([y0,h])=>cx.fillRect(-9+(y0+26)*.07,y0,18-(y0+26)*.14,h));
  cx.fillStyle='#3a3a44';cx.fillRect(-9,-46,18,6);cx.fillStyle='#ffe08a';cx.fillRect(-6,-56,12,10);cx.fillStyle='#fff';cx.fillRect(-3,-54,6,6);
  cx.fillStyle='#c8392b';cx.beginPath();cx.moveTo(-9,-56);cx.lineTo(0,-64);cx.lineTo(9,-56);cx.closePath();cx.fill();
  cx.restore()}
 cx.setTransform(1,0,0,1,0,0)}
// ---- panah di tepi layar ----
function v14Edge(){if(!started||p.dead||DLG||IN||!p.raft)return;const q=v14Tgt();if(!q)return;
 const cxm=Math.round(camx*Z)/Z,cym=Math.round(camy*Z)/Z,sx=(q.x-cxm)*Z,sy=(q.y-cym)*Z,m=64;
 if(sx>m&&sx<W-m&&sy>m&&sy<H-m)return;
 const mx_=W/2,my_=H/2,dx=sx-mx_,dy=sy-my_,sc=Math.min((W/2-m)/Math.max(1e-6,Math.abs(dx)),(H/2-m)/Math.max(1e-6,Math.abs(dy)));
 const ex_=mx_+dx*sc,ey_=my_+dy*sc,a=Math.atan2(dy,dx),pu=Math.sin(t*5)*.5+.5,d=Math.round(Math.hypot(q.x-p.x,q.y-p.y)/T);
 cx.save();cx.setTransform(1,0,0,1,0,0);cx.translate(ex_,ey_);
 cx.fillStyle='rgba(8,24,40,.72)';cx.strokeStyle='rgba(255,210,100,'+(.95-pu*.4)+')';cx.lineWidth=3;cx.beginPath();cx.arc(0,0,19,0,7);cx.fill();cx.stroke();
 cx.font='20px sans-serif';cx.textAlign='center';cx.textBaseline='middle';cx.fillStyle='#fff';cx.fillText(q.e,0,1);
 cx.save();cx.rotate(a);cx.translate(26+pu*3,0);cx.fillStyle='#ffd27a';cx.strokeStyle='#3a2410';cx.lineWidth=2;cx.beginPath();cx.moveTo(10,0);cx.lineTo(-7,-8);cx.lineTo(-3,0);cx.lineTo(-7,8);cx.closePath();cx.stroke();cx.fill();cx.restore();
 const s=q.n+' · '+d+' m';cx.font='bold 12px sans-serif';const w=cx.measureText(s).width+16,ly=ey_<H/2?34:-34,lx=Math.max(w/2+8-ex_,Math.min(W-w/2-8-ex_,0));
 cx.fillStyle='rgba(8,24,40,.75)';cx.fillRect(lx-w/2,ly-10,w,20);cx.fillStyle='#fff3d6';cx.fillText(s,lx,ly+1);
 cx.restore()}
const rd14=render;render=function(){rd14();v14World();v14Edge()};
// ---- petunjuk bawah layar ----
const ctx14=ctxHint;ctxHint=function(){if(started&&!build&&!p.dead&&p.raft){const q=v14Tgt();if(q)return'🛶 Berlayar ke '+q.n+' · '+Math.round(Math.hypot(q.x-p.x,q.y-p.y)/T)+' m · ikuti pelampung · WASD mendayung'}return ctx14()};
// ---- panah penunjuk arah: saat berlayar, tunjuk pulau ----
const nav14=navTarget;navTarget=function(){if(started&&p.raft){const q=v14Tgt();if(q){NAV.lb=q.n;return{x:q.x,y:q.y}}}return nav14()};
// ---- minimap + peta besar ----
const mm14=mmOver;mmOver=function(){mm14();if(!ISL.ok||!v14Known())return;const q=v14Tgt();if(!q)return;
 const px=p.x/T,py=p.y/T;let dx=(q.x/T-px)*4,dy=(q.y/T-py)*4;const d=Math.hypot(dx,dy),far=d>66;if(far){dx*=66/d;dy*=66/d}
 const pu=Math.sin(t*4)*.5+.5;mm.save();mm.translate(80+dx,80+dy);mm.fillStyle='rgba(8,24,40,.8)';mm.strokeStyle='rgba(120,220,255,'+(.95-pu*.4)+')';mm.lineWidth=2;mm.beginPath();mm.arc(0,0,8,0,7);mm.fill();mm.stroke();
 mm.font='10px sans-serif';mm.textAlign='center';mm.textBaseline='middle';mm.fillStyle='#fff';mm.fillText(q.e,0,1);mm.textBaseline='alphabetic';mm.restore()};
const bg14=drawBig;drawBig=function(){bg14();const c=$('bmv');if(!c||!ISL.ok||!v14Known())return;const g_=c.getContext('2d'),k=c.width/N;
 const x0=(DK.wx+2)*k,x1=ISL.x*k,y_=(DMY+.5)*k;
 g_.save();g_.strokeStyle='rgba(255,226,160,.9)';g_.lineWidth=2;g_.setLineDash([6,5]);g_.lineDashOffset=-t*18;g_.beginPath();g_.moveTo(x0,y_);g_.lineTo(x1,y_);g_.stroke();g_.setLineDash([]);
 g_.textAlign='center';g_.font='15px sans-serif';g_.fillStyle='#fff';g_.fillText('⚓',x0,y_-6);g_.fillText('🗼',x1+4,y_-6);
 const lab='Pulau Seberang';g_.font='bold 13px sans-serif';const lx=Math.min(c.width-50,I2X*k+10),ly=I2Y*k;g_.fillStyle='rgba(0,0,0,.7)';g_.fillText('🏝 '+lab,lx+1,ly+1);g_.fillStyle='#bfefff';g_.fillText('🏝 '+lab,lx,ly);
 const mid=(x0+x1)/2,dm=Math.round((ISL.x-DK.wx-2));g_.font='bold 11px sans-serif';g_.fillStyle='rgba(0,0,0,.7)';g_.fillText('≈ '+dm+' m berlayar',mid+1,y_+17);g_.fillStyle='#ffe9b0';g_.fillText('≈ '+dm+' m berlayar',mid,y_+16);g_.restore()};
// ---- tips pelayaran pertama ----
const upd14=update;update=function(dt){upd14(dt);if(p.raft&&!v14Was)v14Dest=p.x<v14Mid()?1:2;v14Was=p.raft?1:0;if(started&&p.raft&&!TF.sailTip&&!IN&&!DLG&&!p.dead){TF.sailTip=1;msg('🧭 Pulau Seberang jauh di timur. Ikuti pelampung merah-putih; mercusuar di pantainya menyala dari kejauhan. Panah di tepi layar menunjuk arahnya.',6500)}};
// ---- simpanan lama (peta 490) dipindahkan ke peta baru ----
const apply14=applySave;applySave=function(s,boot){let moved=0;
 try{if(s&&s.o&&dec(s.o).length===490*490){const O=490,rr=MR1+16,inR=(x,y)=>Math.hypot(x-C,y-C)<rr,
   cp=(str,fr)=>{const od=dec(str),a=fr.slice();for(let y=0;y<O;y++)for(let x=0;x<O;x++)if(inR(x,y))a[y*N+x]=od[y*O+x];return a},
   ri=i=>Math.floor(i/O)*N+i%O,keep=i=>inR(i%O,Math.floor(i/O)),
   ro=ob=>{const r={};if(ob)for(const k in ob){const i=+k;if(Number.isInteger(i)&&keep(i))r[ri(i)]=ob[k]}return r},
   rn=v=>typeof v=='number'&&v>=0?ri(v):v;
   const oa=cp(s.o,O0),fa=cp(s.fl,FL0);for(let i=0;i<N*N;i++)if(!g[i]&&oa[i]&&oa[i]<60)oa[i]=0;
   const oe=dec(s.ex),ex_=new Uint8Array(N*N);for(let y=0;y<O;y++)for(let x=0;x<O;x++)if(inR(x,y))ex_[y*N+x]=oe[y*O+x];
   const ohOld=new Uint16Array(dec(s.oh).buffer),oh16=Uint16Array.from(OH0,v=>Math.round(v*8));for(let y=0;y<O;y++)for(let x=0;x<O;x++)if(inR(x,y))oh16[y*N+x]=ohOld[y*O+x];
   const n={...s,o:enc(oa),fl:enc(fa),ex:enc(ex_),oh:enc(new Uint8Array(oh16.buffer))};
   if(s.twt)n.twt=ro(s.twt);if(s.tws)n.tws=ro(s.tws);
   if(s.v7){const v=s.v7;n.v7={...v,farm:ro(v.farm),trap:ro(v.trap),stn:ro(v.stn),vlg:v.vlg?{...v.vlg,d:ro(v.vlg.d)}:v.vlg,vil:(v.vil||[]).map(q=>({...q,hut:rn(q.hut),hr:rn(q.hr)}))}}
   if(s.nh)n.nh=s.nh.map(q=>q?{...q,hd:rn(q.hd)}:q);
   if(s.p&&!inR(s.p.x/T,s.p.y/T))n.p={...s.p,x:HOME.x,y:HOME.y+70};
   s=n;moved=1}}catch(e){msg('Gagal memindahkan simpanan lama');return false}
 const r=apply14(s,boot);if(r&&moved)setTimeout(()=>msg('🗺 Peta diperluas: Pulau Seberang kini jauh di timur. Ikuti pelampung untuk berlayar.',5200),600);return r};window.applySave=applySave;
// ---- syarat upgrade senjata: terkunci + tampilkan syarat ----
(function(){const P={'Pedang Besi II (upgrade)':{ok:()=>!!inv.isword,t:'Syarat: buat Pedang Besi dulu'},
 'Kapak Besi (upgrade)':{ok:()=>!!inv.axe,t:'Syarat: buat Kapak Kayu dulu'},
 'Pedang Baja (upgrade)':{ok:()=>!!inv.isw2,t:'Syarat: buat Pedang Besi II dulu'},
 'Pedang Bayangan (upgrade)':{ok:()=>!!inv.isword,t:'Syarat: buat Pedang Besi dulu'},
 'Pedang Bara (upgrade)':{ok:()=>!!inv.isword,t:'Syarat: buat Pedang Besi dulu'},
 'Rakit (menyeberang pulau)':{ok:()=>lv>=3,t:'Syarat: upgrade rumah ke Benteng (Lv 3)'}};
 CR.forEach(r=>{if(P[r.n])r.pre=P[r.n]})})();
// =================== V16: ZOOM & GESER PETA ===================
const MZ={c:null,z:1,tx:0,ty:0,drag:null};
function mzClamp(S){MZ.z=Math.max(1,Math.min(8,MZ.z));MZ.tx=Math.min(0,Math.max(S-S*MZ.z,MZ.tx));MZ.ty=Math.min(0,Math.max(S-S*MZ.z,MZ.ty))}
const bg16=drawBig;drawBig=function(){const c=$('bmv');if(!c)return;const g_=c.getContext('2d'),S=c.width;
 if(MZ.c!==c){MZ.c=c;MZ.z=2;const k=S/N;MZ.tx=S/2-p.x/T*k*MZ.z;MZ.ty=S/2-p.y/T*k*MZ.z;MZ.drag=null;
  c.style.touchAction='none';c.style.cursor='grab';
  c.addEventListener('wheel',e=>{e.preventDefault();const r=c.getBoundingClientRect(),mx=(e.clientX-r.left)*S/r.width,my=(e.clientY-r.top)*S/r.height,wx=(mx-MZ.tx)/MZ.z,wy=(my-MZ.ty)/MZ.z;
   MZ.z*=Math.exp(-e.deltaY*(e.deltaMode==1?.05:.0016));MZ.z=Math.max(1,Math.min(8,MZ.z));MZ.tx=mx-wx*MZ.z;MZ.ty=my-wy*MZ.z;mzClamp(S);drawBig()},{passive:false});
  c.addEventListener('pointerdown',e=>{MZ.drag={x:e.clientX,y:e.clientY,tx:MZ.tx,ty:MZ.ty};c.setPointerCapture(e.pointerId);c.style.cursor='grabbing'});
  c.addEventListener('pointermove',e=>{if(!MZ.drag)return;const r=c.getBoundingClientRect(),f=S/r.width;MZ.tx=MZ.drag.tx+(e.clientX-MZ.drag.x)*f;MZ.ty=MZ.drag.ty+(e.clientY-MZ.drag.y)*f;mzClamp(S);drawBig()});
  const up_=()=>{MZ.drag=null;c.style.cursor='grab'};c.addEventListener('pointerup',up_);c.addEventListener('pointercancel',up_);
  c.addEventListener('dblclick',()=>{MZ.z=1;MZ.tx=MZ.ty=0;drawBig()})}
 mzClamp(S);g_.setTransform(1,0,0,1,0,0);g_.clearRect(0,0,S,S);g_.setTransform(MZ.z,0,0,MZ.z,MZ.tx,MZ.ty);
 const P_=CanvasRenderingContext2D.prototype,ft=P_.fillText,st_=P_.stroke,sr=P_.strokeRect,tr=P_.translate,di=P_.drawImage,z_=MZ.z;
 g_.fillText=function(t_,x,y){this.save();tr.call(this,x,y);this.scale(1/z_,1/z_);ft.call(this,t_,0,0);this.restore()};
 g_.translate=function(x,y){tr.call(this,x,y);this.scale(.85/z_,.85/z_)};
 g_.stroke=function(){const w=this.lineWidth;this.lineWidth=w/Math.hypot(this.getTransform().a,this.getTransform().b);st_.call(this);this.lineWidth=w};
 g_.strokeRect=function(a,b,c_,d_){const w=this.lineWidth;this.lineWidth=w/Math.hypot(this.getTransform().a,this.getTransform().b);sr.call(this,a,b,c_,d_);this.lineWidth=w};
 g_.drawImage=function(im){di.apply(this,arguments);if(im===mc){mapDetail(this,S);mapLabels(this,S)}};
 try{bg16()}finally{delete g_.fillText;delete g_.translate;delete g_.stroke;delete g_.strokeRect;delete g_.drawImage}
 g_.setTransform(1,0,0,1,0,0);mapRuler(g_,S);
 g_.strokeStyle='#ffd27a';g_.lineWidth=4;g_.strokeRect(2,2,S-4,S-4);g_.fillStyle='rgba(8,24,40,.75)';g_.fillRect(8,8,64,22);g_.fillStyle='#ffe9b0';g_.font='bold 12px sans-serif';g_.textAlign='left';g_.fillText('🔍 '+MZ.z.toFixed(1)+'x',14,24)};

// detail peta: makin di-zoom makin rinci
const MOBJ={1:['#1f6a1b','c'],2:['#9a9aa2','r'],3:['#c8a070','r'],4:['#e0502a','c'],16:['#ffd24a','r'],13:['#3a7a2a','c'],14:['#8a6a3a','b'],15:['#7a5a2a','b'],8:['#c89a5a','b'],9:['#8a6a3a','b'],10:['#e8802a','c'],11:['#b04a4a','b'],12:['#a07a4a','b'],7:['#7a5a3a','b']};
function mapDetail(g_,S){const z=MZ.z;if(z<2.4)return;const k=S/N,x0=Math.max(0,Math.floor(-MZ.tx/z/k)),x1=Math.min(N-1,Math.ceil((S-MZ.tx)/z/k)),y0=Math.max(0,Math.floor(-MZ.ty/z/k)),y1=Math.min(N-1,Math.ceil((S-MZ.ty)/z/k));
 for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++){const i=y*N+x;if(!ex[i])continue;const m=MOBJ[o[i]];if(!m)continue;const cxp=(x+.5)*k,cyp=(y+.5)*k;g_.fillStyle=m[0];
  if(m[1]=='c'){g_.beginPath();g_.arc(cxp,cyp,k*.42,0,7);g_.fill()}else if(m[1]=='r'){g_.fillRect(cxp-k*.3,cyp-k*.3,k*.6,k*.6)}else{g_.fillRect(x*k+k*.06,y*k+k*.06,k*.88,k*.88);if(z>=4){g_.fillStyle='rgba(255,230,170,.35)';g_.fillRect(x*k+k*.06,y*k+k*.06,k*.88,k*.2)}}}
 if(z>=5){g_.strokeStyle='rgba(255,255,255,.06)';g_.lineWidth=1/z;g_.beginPath();for(let x=x0;x<=x1+1;x++){g_.moveTo(x*k,y0*k);g_.lineTo(x*k,(y1+1)*k)}for(let y=y0;y<=y1+1;y++){g_.moveTo(x0*k,y*k);g_.lineTo((x1+1)*k,y*k)}CanvasRenderingContext2D.prototype.stroke.call(g_)}}
function mapLabels(g_,S){const z=MZ.z;if(z<2)return;const k=S/N,L=[['Markas',HOME.x/T,HOME.y/T],['Stasiun Wanara',SX,SY],['Lubang Bor',CRX,CRY],['Bangkai Kapal',WRX,WRY],['Pos Pantau',POSX,POSY],['Dermaga Timur',DMX,DMY],['Rawa Jamur',RNX,RNY]];
 if(ISL.ok)L.push(['Mercusuar',ISL.x+2.5,ISL.y]);if(z>=3.5)HS.forEach(h=>{if(h.door)L.push([h.n||'Rumah',h.door.x/T,h.door.y/T])});
 g_.save();g_.textAlign='center';g_.font='bold 11px sans-serif';L.forEach(([n,x,y])=>{const tx=Math.floor(x),ty=Math.floor(y);if(tx<0||ty<0||tx>=N||ty>=N||!ex[ty*N+tx])return;const px=x*k*z+MZ.tx,py=y*k*z+MZ.ty;if(px<-40||py<-20||px>S+40||py>S+20)return;g_.save();g_.setTransform(1,0,0,1,0,0);const w=g_.measureText(n).width+10;g_.fillStyle='rgba(8,24,40,.72)';g_.fillRect(px-w/2,py+9,w,16);g_.fillStyle='#ffe9b0';CanvasRenderingContext2D.prototype.fillText.call(g_,n,px,py+21);g_.restore()});g_.restore()}
function mapRuler(g_,S){const z=MZ.z,k=S/N;g_.save();g_.font='10px sans-serif';g_.fillStyle='rgba(255,233,176,.9)';g_.strokeStyle='rgba(255,233,176,.9)';g_.lineWidth=1;
 if(z>=2){const step=z>=6?10:20;g_.textAlign='center';for(let t_=0;t_<=N;t_+=step){const px=t_*k*z+MZ.tx,py=t_*k*z+MZ.ty;if(px>14&&px<S-14){g_.fillText(t_,px,S-6);g_.beginPath();g_.moveTo(px,S-4);g_.lineTo(px,S);g_.stroke()}if(py>14&&py<S-14){g_.textAlign='left';g_.fillText(t_,5,py+3);g_.textAlign='center'}}}
 const len=(z>=6?10:z>=2.5?20:50),w=len*k*z;g_.fillStyle='rgba(8,24,40,.75)';g_.fillRect(S-w-26,S-44,w+18,20);g_.fillStyle='#ffe9b0';g_.fillRect(S-w-17,S-28,w,3);g_.textAlign='center';g_.fillText('≈ '+len+' m',S-w/2-17,S-33);g_.restore()}
const mp16=NP.mp;NP.mp=()=>mp16().replace('hanya area yang sudah','scroll mouse = zoom · seret = geser · klik 2x = reset · hanya area yang sudah');

// =====================================================================
// EKSPLORASI DUNIA: hewan liar sesuai wilayah & musim, gua / bunker /
// reruntuhan / kamp terbengkalai, penemuan lokasi (jurnal + minimap),
// sumber daya langka khusus lokasi.
// =====================================================================
(function(){
const TAU=Math.PI*2,PO=CanvasRenderingContext2D.prototype;
const mulb=a=>()=>{a|=0;a=a+0x6D2B79F5|0;let q=Math.imul(a^a>>>15,1|a);q=q+Math.imul(q^q>>>7,61|q)^q;return((q^q>>>14)>>>0)/4294967296};
const hstr=s=>{let h=2166136261;for(let i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619)}return h>>>0};
const $$=id=>document.getElementById(id);

// ---------- item baru ----------
const NEWI={pelt:['🧣','Kulit Binatang',8],fang:['🦷','Taring & Cakar',10],sting:['🦂','Sengat Kalajengking',9],gcrys:['💎','Kristal Gua',40],chip:['💾','Chip Elektronik',55],relic:['🏺','Relik Kuno',90],lens:['🔭','Lensa Teropong',25]};
Object.keys(NEWI).forEach(k=>{EM[k]=NEWI[k][0];NM[k]=NEWI[k][1];SELLP[k]=NEWI[k][2];if(!IK.includes(k))IK.push(k);if(inv[k]==null)inv[k]=0;if(chestInv[k]==null)chestInv[k]=0;prevC[k]=0});
['zk','zt','kmp'].forEach(k=>{if(inv[k]==null)inv[k]=0});
IORD.splice(IORD.indexOf('shard')+1,0,'pelt','fang','sting','gcrys','chip','relic','lens');

// ---------- musim (kalender: tiap 2 hari ganti musim) ----------
const SEAS=[{n:'Musim Semi',e:'🌸'},{n:'Musim Panas',e:'☀️'},{n:'Musim Gugur',e:'🍂'},{n:'Musim Dingin',e:'❄️'}];
const seasonI=()=>Math.floor(dayN()/2)%4;
const SEAS_MSG=['🌸 Musim Semi tiba\nBabi hutan beranak dan menjaga wilayahnya. Hati-hati di padang dan hutan.','☀️ Musim Panas tiba\nKalajengking dan buaya lebih aktif. Bawa air dan jauhi tepi rawa.','🍂 Musim Gugur tiba\nBeruang mencari makan sebelum musim dingin dan jauh lebih agresif.','❄️ Musim Dingin tiba\nSerigala turun berkelompok dari wilayah salju. Beruang mulai tidur di gua.'];

// ---------- hewan liar ----------
const SP={
 wolf:{n:'Serigala',e:'🐺',hp:38,sp:104,dm:7,sc:1,reach:30,cd:.95,ag:250,cap:6,
  hab:'Hutan Salju, hutan biasa, Hutan Gelap, Hutan Musim Gugur',
  bhv:'Berburu berkelompok dan mengepung dari samping. Menyerang lalu mundur. Kabur kalau sendirian dan terluka parah.',
  sea:'Paling ganas malam hari dan saat Musim Dingin, ketika kawanan turun ke hutan biasa.',drop:'Daging, Kulit Binatang, Taring'},
 bear:{n:'Beruang',e:'🐻',hp:140,sp:58,dm:18,sc:1.4,reach:46,cd:1.7,ag:165,cap:2,
  hab:'Hutan biasa, Hutan Gelap, Hutan Musim Gugur',
  bhv:'Lambat tetapi berbahaya. Berdiri mengaum sebentar lalu menyeruduk lurus. Punya sarang di gua.',
  sea:'Sangat agresif saat Musim Gugur. Saat Musim Dingin ia cenderung tidur di sarang.',drop:'Banyak Daging, Kulit Binatang, Taring & Cakar'},
 croc:{n:'Buaya Rawa',e:'🐊',hp:95,sp:96,dm:15,sc:1.2,reach:42,cd:2,ag:125,cap:3,
  hab:'Kolam di Rawa Beracun dan Rawa Jamur Cahaya',
  bhv:'Mengintai di bawah air, hanya mata yang terlihat. Menerkam sangat cepat dari air lalu mundur. Lambat di darat.',
  sea:'Lebih aktif saat Musim Panas dan saat hujan.',drop:'Daging, Kulit Binatang, Taring'},
 scorp:{n:'Kalajengking Gurun',e:'🦂',hp:22,sp:78,dm:5,sc:.75,reach:24,cd:1.1,ag:105,cap:4,
  hab:'Gurun Pasir',
  bhv:'Bersembunyi di bawah pasir, lalu muncul tiba-tiba. Sengatnya meracuni.',
  sea:'Berkeliaran lebih banyak saat Musim Panas dan malam hari.',drop:'Sengat Kalajengking'},
 boar:{n:'Babi Hutan',e:'🐗',hp:58,sp:72,dm:11,sc:1.05,reach:32,cd:1.4,ag:95,cap:3,
  hab:'Hutan, Padang Musim Semi, Hutan Musim Gugur, Hutan Gelap',
  bhv:'Merumput tenang sampai kamu mendekat atau menyerangnya. Menyeruduk lurus lalu kelelahan sebentar.',
  sea:'Paling galak saat Musim Semi karena menjaga anaknya.',drop:'Daging, Kulit Binatang, kadang Taring'}
};

// ---------- jenis lokasi ----------
const TP={
 gua:{e:'⛰️',n:'Gua',hz:'Gelap pekat dan dihuni hewan buas',rare:'gcrys',rn:'Kristal Gua'},
 bunker:{e:'🛡️',n:'Bunker',hz:'Udara beracun dan alarm yang memanggil zombie',rare:'chip',rn:'Chip Elektronik'},
 ruins:{e:'🏚️',n:'Reruntuhan',hz:'Lantai rapuh yang bisa runtuh',rare:'relic',rn:'Relik Kuno'},
 camp:{e:'⛺',n:'Kamp Terbengkalai',hz:'Jerat beruang tersembunyi dan hewan liar',rare:'lens',rn:'Lensa Teropong'}
};
// ---------- daftar lokasi + catatan cerita ----------
const SD=[
 {id:'gua_beruang',tp:'gua',n:'Gua Beruang Sunyi',isl:1,bio:[4,0],gd:[['bear',1]],nt:[
  {t:'Catatan Pemburu Hendra',x:'Hari ke-9. Beruang itu tidak tidur seperti biasanya. Ada lumut merah di bulunya dan matanya tak lagi mengenali jejak manusia. Kristal di dinding belakang gua berpendar setiap ia mengaum. Aku tidak berani mengambilnya.',h:'camp_pemburu'},
  {t:'Goresan di Dinding',x:'Seseorang menggores batu dengan pisau: "Yang masuk lewat mulut gua jarang keluar lewat jalan yang sama. Jangan percaya gelap, percayalah pada cahaya kristal."'}]},
 {id:'gua_es',tp:'gua',n:'Gua Es Berbisik',isl:1,bio:[1],gd:[['wolf',3]],nt:[
  {t:'Buku Lapangan Dr. Sekar',x:'Kristal di gua es ini bergetar mengikuti suara. Kami menyebutnya kristal gema. Serigala di sini berburu berkelompok dan baru turun ke hutan ketika musim dingin tiba. Aku mencatat ini sebelum badai datang.',h:'bunker_7'},
  {t:'Jejak Terakhir',x:'Sisa tenda dan satu sepatu bot membeku dekat mulut gua. Tidak ada tubuh, hanya jejak cakar yang berputar mengelilingi tempat ini.'}]},
 {id:'bunker_7',tp:'bunker',n:'Bunker Argantara 7',isl:1,bio:[2,0],gd:[],nt:[
  {t:'Memo Internal Argantara',x:'KEPADA SELURUH STAF: Pulau Rimba resmi berstatus karantina. Jangan menyebut kata "lumut" dalam komunikasi radio. Semua sampel dipindahkan ke Stasiun Wanara. Bunker ini disegel mulai pukul 02.00.',h:'ruin_menara'},
  {t:'Log Alarm Brankas',x:'Membuka brankas akan membunyikan alarm yang memanggil unit di permukaan. Penjaga terakhir menulis: "Kalau kau membaca ini, ambil chipnya lalu lari. Jangan menunggu alarm selesai."'}]},
 {id:'ruin_kuil',tp:'ruins',n:'Reruntuhan Kuil Penjaga',isl:1,bio:[0,4],gd:[['boar',2]],nt:[
  {t:'Prasasti Lapuk',x:'Pulau ini dahulu bernama Rimba Sakti. Para penjaga menaruh relik di altar tiap musim gugur supaya hutan tetap tenang. Setelah altar ditinggalkan, hutan mulai gelisah.',h:'camp_karavan'},
  {t:'Peringatan Pemburu',x:'Lantai bagian tengah retak dan rapuh. Injak hanya batu yang ditumbuhi lumut tebal, dan perhatikan retakan di bawah kakimu.'}]},
 {id:'ruin_menara',tp:'ruins',n:'Reruntuhan Menara Radio Tua',isl:1,bio:[2],gd:[['scorp',3]],nt:[
  {t:'Catatan Operator Radio',x:'Tiga minggu aku mengirim SOS ke daratan, tetapi hanya statis yang menjawab. Suatu malam ada balasan, suara perempuan menyebut nama kapal Kirana. Setelah itu radioku mati selamanya.',h:'camp_kirana'}]},
 {id:'camp_pemburu',tp:'camp',n:'Kamp Pemburu Hendra',isl:1,bio:[0,1],gd:[['wolf',2]],nt:[
  {t:'Surat untuk Istri',x:'Aku tidak pulang bulan ini. Hutan terlalu ramai oleh sesuatu yang bukan hewan. Kalau surat ini sampai, jual perangkapku dan jangan cari aku di gua beruang.',h:'gua_beruang'}]},
 {id:'camp_kirana',tp:'camp',n:'Kamp Survei Kirana',isl:1,bio:[3],gd:[],nt:[
  {t:'Jurnal Dewi, Botanis Kirana',x:'Kami membuka kamp survei di tepi rawa sementara kapten memperbaiki lambung kapal. Buaya di sini jauh lebih besar daripada yang tercatat. Lumut rawa menyerap suara radio. Jika ada yang membaca ini, Dr. Wira mungkin masih hidup di Pulau Seberang.',h:'bunker_b2'}]},
 {id:'camp_karavan',tp:'camp',n:'Kamp Karavan Gurun',isl:1,bio:[2],gd:[['scorp',2]],nt:[
  {t:'Peta Pedagang',x:'Kami berhenti karena unta kehabisan air. Pedagang tua bercerita tentang kuil di hutan tempat orang menaruh benda berharga untuk dewa hutan. Kami tidak berani mendekat sebelum Musim Gugur.',h:'ruin_kuil'}]},
 {id:'gua_kristal',tp:'gua',n:'Gua Kristal Wanara',isl:2,bio:[5,6,7],gd:[['bear',1]],nt:[
  {t:'Catatan Dr. Wira',x:'Kristal gua ini memantulkan cahaya jamur rawa hingga spora tampak seperti bintang. Aku curiga Lumut Merah tidak menyukai cahaya kristal. Aku menyimpan sampel di sini sebelum mereka mengejarku.',h:'bunker_b2'}]},
 {id:'bunker_b2',tp:'bunker',n:'Bunker Karantina B-2',isl:2,bio:[6,5],gd:[],nt:[
  {t:'Rekaman Teks Argantara',x:'Pulau Wanara dipakai sebagai laboratorium terbuka. Setiap musim punya spora berbeda, dan itulah alasan mereka memilih tempat ini. Penawarnya sudah ada. Kami hanya terlambat merilisnya.',h:'ruin_dermaga'}]},
 {id:'ruin_dermaga',tp:'ruins',n:'Reruntuhan Dermaga Lama',isl:2,bio:[5,6,7],gd:[['wolf',2]],nt:[
  {t:'Papan Nama Retak',x:'Dermaga ini dibangun untuk kapal pengangkut spora. Tidak ada yang pernah menurunkan muatannya. Di bawah papan lantai ada pondasi batu yang jauh lebih tua daripada Argantara.',h:'camp_penyintas'}]},
 {id:'camp_penyintas',tp:'camp',n:'Kamp Penyintas Pulau',isl:2,bio:[6,5],gd:[['boar',2]],nt:[
  {t:'Catatan Laras',x:'Kami menandai pohon dengan pita merah supaya tidak tersesat. Babi hutan di padang semi menyerang siapa pun yang lewat saat musim ini. Jangan lari lurus. Lari menyamping dan mereka akan kehabisan tenaga.',h:'gua_kristal'}]}
];

// ---------- sprite tile lokasi ----------
const K={};
function defK(id,w,h,draw,solid,light,floor){const k=lmDef(id,w,h,draw,light?{light}:{});if(!solid){SOL.delete(k);HP[k]=1}if(floor)FLK.add(k);return k}
K.rock=defK('x_rock',32,40,x=>{sh(x,[16,14],37);x.fillStyle='#3b3731';x.beginPath();x.moveTo(1,37);x.lineTo(3,18);x.lineTo(9,8);x.lineTo(18,3);x.lineTo(26,9);x.lineTo(31,22);x.lineTo(30,37);x.closePath();x.fill();
 x.fillStyle='#4d4740';x.beginPath();x.moveTo(4,34);x.lineTo(6,19);x.lineTo(12,10);x.lineTo(19,7);x.lineTo(17,20);x.lineTo(12,30);x.closePath();x.fill();
 x.fillStyle='#625b51';x.beginPath();x.moveTo(10,12);x.lineTo(18,5);x.lineTo(21,9);x.lineTo(14,14);x.closePath();x.fill();
 rc(x,'#2a2723',22,20,2,12);rc(x,'#2a2723',14,24,6,2);rc(x,'#5f7f3a',3,32,6,3);rc(x,'#5f7f3a',22,33,5,2)},1);
K.rwall=defK('x_rwall',32,36,x=>{sh(x,[16,14],33);rc(x,'#85806f',0,12,32,22);rc(x,'#6a6656',0,33,32,1);
 [[0,7],[7,4],[14,9],[20,5],[27,10]].forEach(([a,b])=>{rc(x,'#85806f',a,b,6,13-b+3);rc(x,'#a59f8c',a,b,6,2)});
 for(let r=0;r<4;r++){rc(x,'#6a6656',0,16+r*5,32,1);for(let c=0;c<4;c++)rc(x,'#6a6656',(c*8+(r%2?4:0))%32,16+r*5,1,5)}
 rc(x,'#5f7f3a',2,10,7,3);rc(x,'#4f6f30',20,28,9,5);rc(x,'#5f7f3a',12,32,6,2)},1);
K.rpill=defK('x_rpill',32,46,x=>{sh(x,[16,12],43);rc(x,'#7d7968',7,39,18,5);rc(x,'#9a9686',10,14,12,26);rc(x,'#b3ae9b',10,14,3,26);rc(x,'#7d7968',19,14,3,26);
 x.fillStyle='#9a9686';x.beginPath();x.moveTo(9,14);x.lineTo(12,6);x.lineTo(16,11);x.lineTo(20,4);x.lineTo(23,14);x.closePath();x.fill();rc(x,'#b3ae9b',12,6,4,5);
 rc(x,'#5f7f3a',9,24,3,12);rc(x,'#4f6f30',20,18,3,10);rc(x,'#5f7f3a',12,32,8,2)},1);
K.bwall=defK('x_bwall',32,36,x=>{sh(x,[16,14],33);rc(x,'#7b838d',0,10,32,24);rc(x,'#9aa3ad',0,6,32,5);rc(x,'#5a626c',0,10,32,1);rc(x,'#686f79',0,22,32,1);rc(x,'#686f79',16,11,1,11);rc(x,'#686f79',8,23,1,10);rc(x,'#686f79',24,23,1,10);
 for(let i=0;i<4;i++){rc(x,i%2?'#20242a':'#d8b020',i*8,30,4,4);rc(x,i%2?'#d8b020':'#20242a',i*8+4,30,4,4)}rc(x,'#8a5a3a',5,12,2,10);rc(x,'#8a5a3a',22,12,3,8)},1);
K.lamp=defK('x_lamp',16,38,x=>{sh(x,[8,6],35);rc(x,'#4a4f58',7,12,2,23);rc(x,'#2a2f36',4,34,8,2);rc(x,'#3a3f48',3,6,10,8);rc(x,'#ff3a2a',4,7,8,6);rc(x,'#ffb0a0',5,8,3,3)},0,[-26,95]);
K.tent=defK('x_tent',32,36,x=>{sh(x,[16,14],33);x.fillStyle='#8f8056';x.beginPath();x.moveTo(1,33);x.lineTo(16,5);x.lineTo(31,33);x.closePath();x.fill();x.fillStyle='#a9996a';x.beginPath();x.moveTo(16,5);x.lineTo(31,33);x.lineTo(20,33);x.closePath();x.fill();
 x.fillStyle='#1b150c';x.beginPath();x.moveTo(12,33);x.lineTo(16,17);x.lineTo(20,33);x.closePath();x.fill();rc(x,'#6a5a3a',15,2,2,5);rc(x,'#3a2e1c',3,31,2,4);rc(x,'#3a2e1c',27,31,2,4);rc(x,'#6a6a54',6,24,4,1);rc(x,'#6a6a54',22,18,4,1)},1);
K.crate=defK('x_crate',32,30,x=>{sh(x,[16,13],27);rc(x,'#8a6a3a',3,10,16,16);rc(x,'#a98a52',3,10,16,3);rc(x,'#5a4224',3,17,16,1);rc(x,'#5a4224',10,10,1,16);rc(x,'#7a5a30',16,16,13,10);rc(x,'#a98a52',16,16,13,3);rc(x,'#5a4224',22,16,1,10);rc(x,'#6a4a2a',8,6,10,4);rc(x,'#3a2a14',20,24,6,2)},1);
K.crys=defK('x_crys',28,38,x=>{sh(x,[14,11],35);[[8,34,6,18,'#38c8d8','#8af0ff'],[16,35,7,26,'#5a8af0','#a8c4ff'],[22,34,5,14,'#38c8d8','#8af0ff'],[3,33,4,10,'#9a5af0','#d0a8ff']].forEach(([a,b,w,h,c1,c2])=>{x.fillStyle=c1;x.beginPath();x.moveTo(a-w/2,b);x.lineTo(a,b-h);x.lineTo(a+w/2,b);x.closePath();x.fill();x.fillStyle=c2;x.beginPath();x.moveTo(a-w/2,b);x.lineTo(a,b-h);x.lineTo(a,b);x.closePath();x.fill()})},1,[-20,85]);
K.stal=defK('x_stal',24,34,x=>{sh(x,[12,9],31);x.fillStyle='#4a443c';x.beginPath();x.moveTo(3,31);x.lineTo(9,7);x.lineTo(12,2);x.lineTo(15,8);x.lineTo(21,31);x.closePath();x.fill();x.fillStyle='#66604f';x.beginPath();x.moveTo(3,31);x.lineTo(9,7);x.lineTo(12,2);x.lineTo(11,31);x.closePath();x.fill()},1);
K.crack=defK('x_crack',32,32,x=>{rc(x,'#8d877a',2,2,28,28);rc(x,'#a39d8d',2,2,28,2);rc(x,'#6e685b',2,28,28,2);x.strokeStyle='#2b2620';x.lineWidth=1.6;x.beginPath();x.moveTo(16,2);x.lineTo(14,9);x.lineTo(19,15);x.lineTo(13,21);x.lineTo(17,30);x.moveTo(14,9);x.lineTo(5,12);x.moveTo(19,15);x.lineTo(29,14);x.stroke();rc(x,'#5f7f3a',22,22,5,4)},0,null,1);
K.pit=defK('x_pit',32,32,x=>{x.fillStyle='#6a6456';x.beginPath();x.ellipse(16,17,14,11,0,0,7);x.fill();x.fillStyle='#14110d';x.beginPath();x.ellipse(16,18,11,8,0,0,7);x.fill();rc(x,'#3a342a',9,15,5,2);rc(x,'#3a342a',18,19,6,2)},0,null,1);
K.trap=defK('x_trap',32,32,x=>{[[6,8],[11,22],[22,10],[20,24],[14,14],[25,17],[8,16]].forEach(([a,b],i)=>{x.fillStyle=i%2?'#6a7a3a':'#8a6a3a';x.beginPath();x.ellipse(a+2,b+2,4,2.4,i,0,7);x.fill()});rc(x,'#9aa0a8',12,16,8,1.5);rc(x,'#9aa0a8',13,13,1,3);rc(x,'#9aa0a8',17,13,1,3)},0,null,1);
K.trapx=defK('x_trapx',32,32,x=>{rc(x,'#5a6068',9,15,14,3);rc(x,'#9aa0a8',9,14,14,1.5);for(let i=0;i<5;i++)rc(x,'#c8ced6',10+i*3,17,1.5,3);x.strokeStyle='#4a4f58';x.lineWidth=1.5;x.beginPath();x.moveTo(23,17);x.lineTo(29,23);x.stroke()},0,null,1);
K.bones=defK('x_bones',32,32,x=>{x.fillStyle='#e8e0c8';x.beginPath();x.ellipse(11,19,4,3.5,0,0,7);x.fill();rc(x,'#2a2418',9,18,2,2);rc(x,'#2a2418',12,18,2,2);for(let i=0;i<4;i++)rc(x,'#d8d0b8',16+i*3,14+i,1.6,9);rc(x,'#d8d0b8',15,19,13,1.4)},0,null,1);
K.ash=defK('x_ash',32,32,x=>{x.fillStyle='#2a2622';x.beginPath();x.ellipse(16,18,12,8,0,0,7);x.fill();x.fillStyle='#4a443c';x.beginPath();x.ellipse(16,17,8,5,0,0,7);x.fill();x.strokeStyle='#3a2a18';x.lineWidth=3;x.beginPath();x.moveTo(8,22);x.lineTo(23,13);x.moveTo(9,13);x.lineTo(24,22);x.stroke()},0,null,1);
K.hatch=defK('x_hatch',32,32,x=>{rc(x,'#59616b',2,6,28,20);rc(x,'#7b838d',2,6,28,3);for(let i=0;i<4;i++){rc(x,'#d8b020',3+i*7,24,3,2)}[[4,9],[26,9],[4,20],[26,20]].forEach(([a,b])=>rc(x,'#2a2f36',a,b,2,2));rc(x,'#2a2f36',8,13,16,1)},0,null,1);
const GROUND_K=new Set([K.crack,K.pit,K.trap,K.trapx,K.bones,K.ash,K.hatch]);

// ---------- sprite benda lokasi (peti, loker, catatan, dll) ----------
const SOS={};
(function(){
 const dk='#1a0f06';
 SOS.chest=[mk(30,26,x=>{sh(x,[15,12],24);rc(x,'#7a5230',3,11,24,12);rc(x,'#8d6238',2,6,26,6);rc(x,'#3d3d46',8,6,3,17);rc(x,'#3d3d46',19,6,3,17);rc(x,'#e0b040',13,12,4,4);rc(x,'#5a3a1c',3,21,24,2)}),
  mk(30,26,x=>{sh(x,[15,12],24);rc(x,'#7a5230',3,11,24,12);rc(x,dk,4,11,22,4);rc(x,'#8d6238',2,0,26,5);rc(x,'#3d3d46',8,0,3,5);rc(x,'#3d3d46',19,0,3,5);rc(x,'#5a3a1c',3,21,24,2)})];
 SOS.locker=[mk(22,34,x=>{sh(x,[11,9],32);rc(x,'#7c8794',2,2,18,29);rc(x,'#9aa5b1',2,2,18,3);rc(x,'#5a6470',10,3,1,28);rc(x,'#3a4048',4,10,4,1);rc(x,'#3a4048',4,13,4,1);rc(x,'#3a4048',13,10,4,1);rc(x,'#3a4048',13,13,4,1);rc(x,'#d8d0b0',8,18,2,4);rc(x,'#d8d0b0',13,18,2,4);rc(x,'#8a5a3a',4,24,4,5)}),
  mk(22,34,x=>{sh(x,[11,9],32);rc(x,'#7c8794',2,2,18,29);rc(x,dk,4,5,14,24);rc(x,'#5a6470',2,2,3,29);rc(x,'#9aa5b1',-4,4,6,26);rc(x,'#7c8794',-4,4,2,26)})];
 SOS.pack=[mk(24,24,x=>{sh(x,[12,10],22);rc(x,'#5a6a3a',3,6,18,15);rc(x,'#6e8046',3,6,18,6);rc(x,'#3a4424',3,13,18,1);rc(x,'#d8b040',10,10,4,3);rc(x,'#3a3020',2,10,2,10);rc(x,'#3a3020',20,10,2,10)}),
  mk(24,24,x=>{sh(x,[12,10],22);rc(x,'#5a6a3a',3,10,18,11);rc(x,dk,5,10,14,4);rc(x,'#6e8046',3,4,18,5);rc(x,'#3a3020',2,10,2,10)})];
 SOS.safe=[mk(30,32,x=>{sh(x,[15,12],30);rc(x,'#4a5058',2,3,26,26);rc(x,'#6a727c',2,3,26,3);rc(x,'#363b42',5,8,20,18);x.fillStyle='#c8ced6';x.beginPath();x.arc(15,17,5,0,7);x.fill();x.fillStyle='#363b42';x.beginPath();x.arc(15,17,2.5,0,7);x.fill();rc(x,'#d8b020',14,10,2,3);rc(x,'#2a2f36',3,28,5,3);rc(x,'#2a2f36',22,28,5,3)}),
  mk(30,32,x=>{sh(x,[15,12],30);rc(x,'#4a5058',2,3,26,26);rc(x,dk,5,8,20,18);rc(x,'#6a727c',2,3,26,3);rc(x,'#5a6068',-6,8,10,18);rc(x,'#2a2f36',3,28,5,3);rc(x,'#2a2f36',22,28,5,3)})];
 SOS.altar=[mk(30,38,x=>{sh(x,[15,12],36);rc(x,'#85806f',4,22,22,13);rc(x,'#a59f8c',3,20,24,4);rc(x,'#6a6656',4,33,22,2);x.fillStyle='#ffd24a';x.beginPath();x.ellipse(15,14,6,7,0,0,7);x.fill();rc(x,'#b8861e',11,8,8,3);rc(x,'#fff0a0',11,11,3,6)}),
  mk(30,38,x=>{sh(x,[15,12],36);rc(x,'#85806f',4,22,22,13);rc(x,'#a59f8c',3,20,24,4);rc(x,'#6a6656',4,33,22,2);rc(x,'#4a463a',10,17,10,3)})];
 SOS.note=[mk(20,22,x=>{sh(x,[10,7],20);rc(x,'#e8dcb8',3,5,14,14);rc(x,'#f4ead0',3,5,14,3);for(let i=0;i<4;i++)rc(x,'#5a4a30',5,10+i*2,10,1);rc(x,'#b04a3a',13,14,3,3)}),
  mk(20,22,x=>{sh(x,[10,7],20);rc(x,'#b0a584',3,6,14,13);for(let i=0;i<3;i++)rc(x,'#6a5a40',5,10+i*2,10,1)})];
 SOS.term=[mk(24,34,x=>{sh(x,[12,9],32);rc(x,'#4a5058',3,16,18,15);rc(x,'#363b42',5,5,14,13);rc(x,'#1e3a2a',6,6,12,10);rc(x,'#4aff8a',7,8,6,1);rc(x,'#4aff8a',7,11,9,1);rc(x,'#4aff8a',7,14,4,1);rc(x,'#6a727c',6,20,12,4)}),
  mk(24,34,x=>{sh(x,[12,9],32);rc(x,'#4a5058',3,16,18,15);rc(x,'#363b42',5,5,14,13);rc(x,'#14201a',6,6,12,10);rc(x,'#6a727c',6,20,12,4)})];
})();
const SOT={chest:'Peti Usang',locker:'Loker Besi',pack:'Ransel Tertinggal',safe:'Brankas Bunker',altar:'Altar Relik',note:'Catatan',term:'Terminal Rusak'};

// ---------- penempatan lokasi ----------
const S2=[],XS={ds:{},bst:{},kill:{},trk:null,rd:0,sg:0,cl:{}};
const dsOf=s=>XS.ds[s.id]||(XS.ds[s.id]={d:0,r:0,op:[],n:[],c:0,al:0});
const FOOT={gua:[7,6],bunker:[7,6],ruins:[8,6],camp:[6,6]};
const idx_=(x,y)=>y*N+x;
function landOK(cx0,cy0,hw,hh){for(let y=cy0-hh;y<=cy0+hh;y++)for(let x=cx0-hw;x<=cx0+hw;x++){if(x<3||y<3||x>=N-3||y>=N-3)return 0;const i=idx_(x,y);if((g[i]!=2&&g[i]!=3)||SITE_AT[i])return 0;const k=o[i];if((k>=7&&k<=15)||k>=60)return 0}return 1}
function pickSpot(sd){
 const R_=mulb(hstr(sd.id)^1337),lm=[[SX,SY],[CRX,CRY],[RNX,RNY],[GTX,GTY],[WRX,WRY],[POSX,POSY],[DMX,DMY],[C,C],[HOME.x/T,HOME.y/T]],[hw,hh]=FOOT[sd.tp];
 for(let pass=0;pass<2;pass++)for(let n=0;n<6000;n++){
  let tx,ty;
  if(sd.isl==1){const a=R_()*TAU,r=24+R_()*(MR1-36);tx=Math.round(C+Math.cos(a)*r);ty=Math.round(C+Math.sin(a)*r);if(onI2(tx*T,ty*T))continue}
  else{tx=Math.round(I2X+(R_()-.5)*200);ty=Math.round(I2Y+(R_()-.5)*200);if(tx<4||ty<4||tx>=N-4||ty>=N-4||!onI2(tx*T,ty*T))continue}
  const b=bm[idx_(tx,ty)];if(pass==0&&!sd.bio.includes(b))continue;if(pass==1&&(sd.isl==2?b<5||b>7:b>4))continue;
  if(!landOK(tx,ty,hw,hh))continue;if(lm.some(q=>Math.hypot(tx-q[0],ty-q[1])<(sd.isl==1&&q[0]==C?27:22)))continue;if(S2.some(s=>Math.hypot(tx-s.tx,ty-s.ty)<26))continue;
  return[tx,ty]}
 return null}
function addSO(s,type,x,y,lt){s.so.push({type,tx:x,ty:y,x:(x+.5)*T,y:(y+1)*T-5,lt:lt||'min',i:s.so.length})}
function buildSite(s){
 const cx0=s.tx,cy0=s.ty,[hw,hh]=FOOT[s.tp],put_=(x,y,k)=>{const i=idx_(x,y);o[i]=k;oh[i]=HP[k]||1;fl[i]=0},flr=(x,y)=>{g[idx_(x,y)]=3};
 for(let y=cy0-hh;y<=cy0+hh;y++)for(let x=cx0-hw;x<=cx0+hw;x++){const i=idx_(x,y);o[i]=0;oh[i]=0;fl[i]=0}
 s.so=[];s.zone=null;
 if(s.tp=='gua'){const rx=6,ry=4.6;
  for(let y=cy0-6;y<=cy0+6;y++)for(let x=cx0-8;x<=cx0+8;x++){const dx=(x-cx0)/rx,dy=(y-cy0)/ry,d=dx*dx+dy*dy;if(d<=.62)flr(x,y);else if(d<=1.25){if(y>cy0+1&&Math.abs(x-cx0)<=1)flr(x,y);else put_(x,y,K.rock)}}
  [[-3,-2],[3,-2],[1,-3]].forEach(([a,b])=>put_(cx0+a,cy0+b,K.crys));[[-4,0],[4,1],[-3,2]].forEach(([a,b])=>put_(cx0+a,cy0+b,K.stal));
  addSO(s,'chest',cx0,cy0-2,'vault');addSO(s,'pack',cx0-3,cy0+1,'min');addSO(s,'note',cx0+3,cy0+1,'note');
  s.zone={k:'e',rx,ry};
 }else if(s.tp=='bunker'){
  const x0=cx0-5,x1=cx0+5,y0=cy0-4,y1=cy0+3;
  for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++){const wall=y==y0||y==y1||x==x0||x==x1;if(wall&&!(y==y1&&x==cx0))put_(x,y,K.bwall);else flr(x,y)}
  for(let y=cy0-3;y<=cy0-1;y++)put_(cx0+2,y,K.bwall);
  put_(cx0,cy0+4,K.hatch);flr(cx0,cy0+4);put_(cx0,cy0+4,K.hatch);
  [[-4,-3],[-4,2],[4,2]].forEach(([a,b])=>put_(cx0+a,cy0+b,K.lamp));[[-3,1],[1,1]].forEach(([a,b])=>put_(cx0+a,cy0+b,K.crate));
  addSO(s,'locker',cx0-3,cy0-3,'min');addSO(s,'locker',cx0-1,cy0-3,'min');addSO(s,'safe',cx0+3,cy0-2,'vault');addSO(s,'term',cx0-4,cy0,'note');
  s.zone={k:'r',x0:x0+1,x1:x1-1,y0:y0+1,y1:y1-1};
 }else if(s.tp=='ruins'){
  const x0=cx0-7,x1=cx0+7,y0=cy0-5,y1=cy0+4;
  for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++){const wall=y==y0||y==y1||x==x0||x==x1;if(wall){if(!(y==y1&&Math.abs(x-cx0)<=1)&&hs(x*7+s.tx,y*13+s.ty)>.34)put_(x,y,K.rwall);else flr(x,y)}else flr(x,y)}
  [[-4,-2],[4,-2],[-4,1],[4,1]].forEach(([a,b])=>put_(cx0+a,cy0+b,K.rpill));
  [[0,1],[-1,-1],[2,-1],[-3,2]].forEach(([a,b])=>put_(cx0+a,cy0+b,K.crack));
  addSO(s,'altar',cx0,cy0-3,'vault');addSO(s,'chest',cx0-6,cy0-3,'min');addSO(s,'chest',cx0+6,cy0-3,'min');addSO(s,'note',cx0+5,cy0+2,'note');
  s.zone={k:'r',x0:x0+1,x1:x1-1,y0:y0+1,y1:y1-1};
 }else{
  for(let y=cy0-5;y<=cy0+5;y++)for(let x=cx0-6;x<=cx0+6;x++)if((x-cx0)**2+(y-cy0)**2<=17)flr(x,y);
  put_(cx0-3,cy0-2,K.tent);put_(cx0+3,cy0-2,K.tent);put_(cx0,cy0,K.ash);put_(cx0-4,cy0+2,K.crate);put_(cx0+4,cy0+2,K.crate);put_(cx0-1,cy0+2,K.bones);
  [[-2,3],[2,3],[5,0],[-5,-1]].forEach(([a,b])=>put_(cx0+a,cy0+b,K.trap));
  addSO(s,'chest',cx0+3,cy0-1,'min');addSO(s,'pack',cx0-3,cy0-1,'min');addSO(s,'pack',cx0,cy0-2,'rare');addSO(s,'note',cx0+1,cy0+2,'note');
  s.zone={k:'c',r:5.5};
 }
 // catatan: satu objek 'note' per catatan; objek lain tetap seperti semula
}
SD.forEach(sd=>{const p_=pickSpot(sd);if(!p_)return;const s={...sd,tx:p_[0],ty:p_[1],x:(p_[0]+.5)*T,y:(p_[1]+.5)*T,so:[],zone:null,bio_:bm[idx_(p_[0],p_[1])]};S2.push(s);buildSite(s)});

// ---------- suara ----------
function sfx(k){try{
 if(k=='growl'){tn(92,.55,.2,{w:'sawtooth',lp:600});nz(320,.35,.1,{f2:900,q:1})}
 else if(k=='howl'){tn(380,1.1,.09,{w:'sine',s:560,a:.3})}
 else if(k=='splash'){nz(800,.4,.16,{f2:220,q:.5})}
 else if(k=='hit'){tn(140,.16,.14,{w:'square',lp:500})}
 else if(k=='found'){tn(660,.12,.1);tn(880,.16,.1,{d:.11});tn(1320,.3,.09,{d:.24})}
 else if(k=='open'){nz(900,.2,.12,{f2:2600,q:.7})}
 else if(k=='alarm'){for(let i=0;i<6;i++)tn(i%2?620:880,.22,.12,{w:'square',lp:2200,d:i*.24})}
 else if(k=='crack'){nz(500,.3,.16,{f2:120,q:.4})}
}catch(e){}}

// ---------- hewan liar ----------
const wl=[];window.WL_=wl;let PKID=0;
const cntSp=sp=>{let n=0;for(const e of wl)if(e.sp==sp)n++;return n};
const seenSp=sp=>{if(!XS.bst[sp]){XS.bst[sp]=1;msg('🐾 Catatan hewan baru: '+SP[sp].n+'\nLihat sifat dan kelemahannya di Jurnal Penjelajah (L)',4200)}};
const wat=(tx,ty)=>tx>=0&&ty>=0&&tx<N&&ty<N&&!g[ty*N+tx];
function nearWater(x,y,r){const tx=Math.floor(x/T),ty=Math.floor(y/T);for(let j=-r;j<=r;j++)for(let i=-r;i<=r;i++)if(wat(tx+i,ty+j))return 1;return 0}
const pond=(tx,ty)=>{let c=0;for(let j=-4;j<=4;j++)for(let i=-4;i<=4;i++){const x=tx+i,y=ty+j;if(x>=0&&y>=0&&x<N&&y<N&&g[y*N+x])c++}return c>=34};
window.mkWl=mkWl;function mkWl(sp,x,y,o_){const D=SP[sp],e={sp,x,y,d:Math.random()<.5?2:3,ph:R(0,6),hp:D.hp,mhp:D.hp,lastHp:D.hp,sc:D.sc,fl:0,mv:0,st:'idle',cd:R(0,1.2),at:0,pend:0,tx:x,ty:y,w:R(.5,3),agro:0,pk:0,ang:R(0,TAU),pl:sp=='croc'?7:0,sub:sp=='croc'||sp=='scorp'?1:0,t1:0,t2:R(0,3),back:0,home:null,lair:null,cx:x,cy:y,sdir:0};if(sp=='scorp')e.st='hide';if(sp=='croc')e.st='lurk';Object.assign(e,o_||{});if(sp=='wolf'){const f=wEaseF();e.hp=e.mhp=e.lastHp=Math.max(8,Math.round(D.hp*f))}wl.push(e);return e}
function wEaseF(){return plv<=3?.5:plv<=5?.75:1}/* kemudahan pemain baru: serigala lebih lemah & sedikit di awal */
function armorF(){const E=window.EQ,J=window.JKP,k=E&&E.c;return k&&J&&J[k]&&inv[k]>0?(J[k].arm||0):0}
function hurtP(n,e,kb){n=Math.max(1,Math.round(n*(1-armorF())));p.hp-=n;flash=.25;tx_(p.x,p.y-40,'-'+n,'#f55');SHK=Math.max(SHK,.35);sfx('hit');if(kb){const a=Math.atan2(p.y-e.y,p.x-e.x);mv(p,Math.cos(a)*kb,Math.sin(a)*kb,6)}}
function crocOK(e,dx,dy){const nx=e.x+dx,ny=e.y+dy,tx=Math.floor(nx/T),ty=Math.floor(ny/T);if(tx<1||ty<1||tx>=N-1||ty>=N-1)return 0;return !g[ty*N+tx]||nearWater(nx,ny,2)}
function wMove(e,tx,ty,spd,dt){
 const dx=tx-e.x,dy=ty-e.y,dl=Math.hypot(dx,dy);if(dl<2){e.mv=0;return 0}
 const ux=dx/dl,uy=dy/dl,s_=spd*dt,r=6*e.sc;let m=0;
 if(e.sp!='croc'){const nv=navStep(e,tx,ty,s_,r,dt,0);e.mv=nv.m;if(nv.m){e.ph+=spd*dt*.11;if(Math.abs(nv.ux)>.15)e.d=nv.ux<0?2:3}return nv.m}
 if(crocOK(e,ux*s_,uy*s_))m=mv(e,ux*s_,uy*s_,r);
 if(!m){const sd=e.sdir||(e.sdir=Math.random()<.5?1:-1),ax=ux*.35-uy*sd,ay=uy*.35+ux*sd;if(e.sp!='croc'||crocOK(e,ax*s_,ay*s_))m=mv(e,ax*s_,ay*s_,r);if(!m)e.sdir=-sd}
 e.mv=m;if(m){e.ph+=spd*dt*.11;if(Math.abs(dx)>3)e.d=dx<0?2:3}return m}
function idleW(e,dt,f){e.w-=dt;if(e.w<=0){e.w=R(2,5);const hx=e.home?e.home.x:e.x,hy=e.home?e.home.y:e.y,rr=e.home?150:130;e.tx=hx+R(-rr,rr);e.ty=hy+R(-rr,rr);if(Math.random()<.35){e.tx=e.x;e.ty=e.y}}
 if(Math.hypot(e.tx-e.x,e.ty-e.y)>8)wMove(e,e.tx,e.ty,SP[e.sp].sp*f,dt);else e.mv=0}
const faceP=e=>{e.d=e.T.x<e.x?2:3};
function startAtk(e){e.at=.001;e.pend=1;e.cd=SP[e.sp].cd;faceP(e)}
function dealBite(e){const D=SP[e.sp],T_=e.T,hit=(n,kb)=>T_===p?hurtP(n,e,kb):hurtV(T_,n,e,kb);
 if(e.sp=='wolf'){hit(Math.max(1,Math.round(D.dm*(plv<=3?.55:plv<=5?.8:1))),0);e.back=.6}
 else if(e.sp=='bear'){hit(D.dm,46);SHK=Math.max(SHK,.3)}
 else if(e.sp=='croc'){hit(D.dm,0);e.st='back';e.t1=1.5;sfx('splash')}
 else if(e.sp=='scorp'){hit(D.dm,0);if(T_===p){p.pois=Math.max(p.pois||0,6);tx_(p.x,p.y-54,'☠ Sengatan!','#9d4')}e.back=.7}
 else{hit(D.dm,36)}}
function wake(e){if(e.sp=='scorp'){e.sub=0;e.st='chase';fx(e.x,e.y-4,'#d8b878',8)}else if(e.sp=='croc'){if(e.st=='lurk')e.st='stalk'}else if(e.st=='sleep'||e.st=='idle')e.st=e.sp=='bear'?'rear':'chase';if(e.st=='rear'){e.t1=.55}}

function wolfAI(e,dt,dp,hunt){const D=SP.wolf,nt=night(),grp=e.pk?wl.filter(q=>q.pk==e.pk).length:1;
 if(e.st=='flee'){e.t1-=dt;const a=Math.atan2(e.y-e.T.y,e.x-e.T.x);wMove(e,e.x+Math.cos(a)*100,e.y+Math.sin(a)*100,D.sp*1.1,dt);if(e.t1<=0||dp>620){e.st='idle';e.agro=0}return}
 if(hunt){
  if(e.hp<e.mhp*(grp>1?.18:.35)){e.st='flee';e.t1=6;tx_(e.x,e.y-34,'🐺 kabur','#cde');return}
  e.st='chase';
  if(e.back>0){const a=Math.atan2(e.y-e.T.y,e.x-e.T.x);wMove(e,e.x+Math.cos(a)*80,e.y+Math.sin(a)*80,D.sp*.9,dt);return}
  let tx=e.T.x,ty=e.T.y;if(dp>175){tx=e.T.x+Math.cos(e.ang)*125;ty=e.T.y+Math.sin(e.ang)*125}
  if(dp>D.reach*e.sc*.8)wMove(e,tx,ty,D.sp*(nt?1.08:1),dt);else e.mv=0;
  if(dp<D.reach*e.sc&&e.cd<=0&&!e.at)startAtk(e);
 }else{e.st='idle';idleW(e,dt,.35)}}
function bearAI(e,dt,dp,hunt){const D=SP.bear,S=seasonI();e.t2-=dt;
 if(e.st=='sleep'){e.mv=0;if(dp<125||e.agro>0){e.st='rear';e.t1=.55;faceP(e);tx_(e.x,e.y-52,'🐻 GRAAAH!','#f96');sfx('growl')}return}
 if(e.st=='rear'){e.t1-=dt;e.mv=0;faceP(e);if(e.t1<=0){e.st='charge';e.t1=.85;e.cx=e.T.x;e.cy=e.T.y;e.t2=S==2?3:4.5}return}
 if(e.st=='charge'){e.t1-=dt;const a=Math.atan2(e.cy-e.y,e.cx-e.x);wMove(e,e.x+Math.cos(a)*100,e.y+Math.sin(a)*100,D.sp*2.3,dt);if(dp<D.reach*e.sc&&e.cd<=0&&!e.at){startAtk(e);e.t1=0}if(e.t1<=0){e.st='chase';e.back=.4}return}
 if(hunt){
  if(e.home&&Math.hypot(e.x-e.home.x,e.y-e.home.y)>440){e.agro=0;e.st='idle';return}
  e.st='chase';
  if(dp<240&&dp>85&&e.t2<=0){e.st='rear';e.t1=.55;faceP(e);tx_(e.x,e.y-52,'🐻 GRAAAH!','#f96');sfx('growl');return}
  if(dp>D.reach*e.sc*.8&&e.back<=0)wMove(e,e.T.x,e.T.y,D.sp*(S==2?1.15:1),dt);else e.mv=0;
  if(dp<D.reach*e.sc&&e.cd<=0&&!e.at)startAtk(e);
 }else{
  if(e.home){const dh=Math.hypot(e.x-e.home.x,e.y-e.home.y);if(dh<26){e.st='sleep';e.mv=0;return}else{e.st='idle';wMove(e,e.home.x,e.home.y,D.sp*.7,dt);return}}
  e.st='idle';idleW(e,dt,S==3?.15:.4)}}
function crocAI(e,dt,dp,hunt){const D=SP.croc;
 if(e.st=='lunge'){e.t1-=dt;const a=Math.atan2(e.cy-e.y,e.cx-e.x);e.sub=0;wMove(e,e.x+Math.cos(a)*100,e.y+Math.sin(a)*100,D.sp*2.1,dt);if(dp<D.reach*e.sc&&e.cd<=0&&!e.at)startAtk(e);if(e.t1<=0){e.st='back';e.t1=1.4}return}
 if(e.st=='back'){e.t1-=dt;e.sub=0;const a=Math.atan2(e.y-e.T.y,e.x-e.T.x);wMove(e,e.x+Math.cos(a)*80,e.y+Math.sin(a)*80,D.sp*.8,dt);if(e.t1<=0){e.st='lurk';e.sub=1}return}
 e.sub=1;
 if(hunt){
  if(dp>D.ag*2.4&&e.agro<=0){e.st='lurk';idleW(e,dt,.25);return}
  e.st='stalk';
  if(dp<D.ag*.62&&e.cd<=0){e.st='lunge';e.t1=.42;e.cx=e.T.x;e.cy=e.T.y;e.sub=0;sfx('splash');tx_(e.x,e.y-34,'🐊 !','#fd8');return}
  wMove(e,e.T.x,e.T.y,D.sp*.6,dt);
 }else{e.st='lurk';idleW(e,dt,.22)}}
function scorpAI(e,dt,dp,hunt){const D=SP.scorp;
 if(e.st=='hide'){e.mv=0;e.sub=1;if(hunt){wake(e)}return}
 if(e.back>0){const a=Math.atan2(e.y-e.T.y,e.x-e.T.x);wMove(e,e.x+Math.cos(a)*60,e.y+Math.sin(a)*60,D.sp*.8,dt);return}
 if(hunt){e.st='chase';e.sub=0;if(dp>D.reach*e.sc*.8)wMove(e,e.T.x,e.T.y,D.sp,dt);else e.mv=0;if(dp<D.reach*e.sc&&e.cd<=0&&!e.at)startAtk(e)}
 else{e.agro=0;if(dp>260){e.st='hide';e.sub=1;e.mv=0;fx(e.x,e.y-2,'#d8b878',4)}else idleW(e,dt,.5)}}
function boarAI(e,dt,dp,hunt){const D=SP.boar;
 if(e.st=='tired'){e.t1-=dt;e.mv=0;if(e.t1<=0)e.st=e.agro>0?'chase':'idle';return}
 if(e.st=='paw'){e.t1-=dt;e.mv=0;faceP(e);if(e.t1<=0){e.st='charge';e.t1=.9;e.cx=e.T.x;e.cy=e.T.y}return}
 if(e.st=='charge'){e.t1-=dt;const a=Math.atan2(e.cy-e.y,e.cx-e.x);wMove(e,e.x+Math.cos(a)*100,e.y+Math.sin(a)*100,D.sp*2.3,dt);if(dp<D.reach*e.sc&&e.cd<=0&&!e.at)startAtk(e);if(e.t1<=0){e.st='tired';e.t1=1.4}return}
 if(hunt){faceP(e);if(e.cd<=0){e.st='paw';e.t1=.5;tx_(e.x,e.y-38,'🐗 !','#fd8')}else{e.st='chase';e.mv=0}}
 else{e.st='idle';idleW(e,dt,.3)}}

function pickT(e){const L=e.lock;if(L&&L.t>0&&L.o&&(L.o===p||(L.o.hp>0&&L.o.st!='in')))return L.o;let T_=p,best=Math.hypot(p.x-e.x,p.y-e.y);
 VIL.forEach(v=>{if(v.st=='in'||!(v.hp>0))return;const d=Math.hypot(v.x-e.x,v.y-e.y);if(d<best){best=d;T_=v}});return T_}
function wlThink(e,dt,dp){
 const D=SP[e.sp],S=seasonI(),nt=night(),dpP=dp;
 e.cd-=dt;if(e.fl>0)e.fl-=dt;if(e.agro>0)e.agro-=dt;if(e.back>0)e.back-=dt;
 if(e.hp<e.lastHp-.01){if(!e.gh)e.foe=1;e.agro=14;e.hit=.4;if(e.gh==='t'){}else if(e.gh)e.lock={o:e.gh,t:10};else e.lock={o:p,t:10};e.gh=null;if(e.st=='sleep'||e.st=='lurk'||e.st=='hide')wake(e)}
 e.lastHp=e.hp;if(e.lock)e.lock.t-=dt;if(dpP<460)seenSp(e.sp);
 e.T=pickT(e);dp=e.T===p?dpP:Math.hypot(e.T.x-e.x,e.T.y-e.y);
 let ag=D.ag;
 if(e.sp=='wolf')ag*=(nt?1.35:1)*(S==3?1.25:1);else if(e.sp=='bear')ag*=(S==2?1.45:S==3?.7:1);else if(e.sp=='croc')ag*=(S==1?1.3:1)*(rain?1.25:1);else if(e.sp=='scorp')ag*=(S==1?1.35:1)*(nt?1.2:1);else if(e.sp=='boar')ag*=(S==0?1.45:1);
 let hunt=e.agro>0||dp<ag;if(e.home&&e.sp!='bear'&&Math.hypot(e.x-e.home.x,e.y-e.home.y)>560){e.agro=0;hunt=false}
 const FJ=window.EQ&&window.JKP&&EQ.c&&inv[EQ.c]>0?JKP[EQ.c]:null;
 if(FJ&&FJ.fr&&e.T===p&&!e.foe){ // Jubah Rimba: hewan buas jadi teman
  e.agro=0;hunt=false;e.lock=null;e.at=0;e.pend=0;
  if(['chase','stalk','charge','rear','lunge','paw','back','tired','flee'].includes(e.st))e.st='idle';
  e.hrT=(e.hrT||0)-dt;if(dp<210&&e.hrT<=0&&e.st!='hide'&&!e.sub){e.hrT=R(7,14);tx_(e.x,e.y-34,'💚','#8f8')}
  if(e.sp=='bear'&&e.st=='sleep'){e.mv=0;return}}
 if(e.sp=='wolf'&&e.agro>0&&e.pk)wl.forEach(q=>{if(q.pk==e.pk&&q.agro<4)q.agro=8});
 if(e.at>0){e.at+=dt;if(e.at>.2&&e.pend){e.pend=0;if(Math.hypot(e.T.x-e.x,e.T.y-e.y)<D.reach*e.sc*1.35)dealBite(e)}if(e.at>.42)e.at=0}
 if(e.sp=='wolf')wolfAI(e,dt,dp,hunt);else if(e.sp=='bear')bearAI(e,dt,dp,hunt);else if(e.sp=='croc')crocAI(e,dt,dp,hunt);else if(e.sp=='scorp')scorpAI(e,dt,dp,hunt);else boarAI(e,dt,dp,hunt);
 if(e.sp=='wolf'&&!e.howl&&dp<520&&dp>260&&nt&&Math.random()<dt*.05){e.howl=1;sfx('howl');tx_(e.x,e.y-34,'🐺 Auuu…','#cde')}
}
function wlDie(e){const D=SP[e.sp];XS.kill[e.sp]=(XS.kill[e.sp]||0)+1;
 const dr={wolf:[['meat',1,2],['pelt',1,1,.8],['fang',1,2,.45]],bear:[['meat',3,5],['pelt',2,3],['fang',1,3,.7]],croc:[['meat',2,3],['pelt',1,2,.8],['fang',1,2,.5]],scorp:[['sting',1,2,.8]],boar:[['meat',2,3],['pelt',1,1,.7],['fang',1,1,.35]]}[e.sp],got=[];
 const far=Math.hypot(p.x-e.x,p.y-e.y)>520;dr.forEach(([k,a,b,pr])=>{if(pr&&Math.random()>pr)return;const n=RI(a,b);if(far)chestInv[k]=(chestInv[k]|0)+n;else add(k,n);got.push('+'+n+' '+NM[k].toLowerCase())});
 tx_(e.x,e.y-34,got.join(' · ')||'—','#fc8');if(!far)gainXp({bear:35,croc:30,wolf:14,boar:12,scorp:8}[e.sp]);fx(e.x,e.y-12,'#a33',8);
 if(e.lair){const s=S2.find(q=>q.id==e.lair);if(s&&!wl.some(q=>q!==e&&q.lair==e.lair)){const d=dsOf(s);if(!d.c){d.c=1;msg('🏁 Penghuni '+s.n+' sudah tumbang\nSekarang tempat ini lebih aman untuk dijarah.',4200);gainXp(30)}}}}

// ---------- spawn dinamis sesuai wilayah, musim, waktu ----------
function wWeight(sp,b,gt,ok,tx,ty){const S=seasonI(),nt=night();
 if(sp=='croc'){if((b!=3&&b!=7)||gt!=0||!pond(tx,ty))return 0;return (S==1?1.4:1)*(rain?1.3:1)}
 if(gt!=2||ok)return 0;
 if(sp=='wolf'){const base={1:1,0:.45,4:.7,5:.6,6:.2}[b]||0;if(!base&&S==3&&(b==2))return 0;return base*(nt?1.6:.7)*(S==3?1.8:1)}
 if(sp=='bear'){const base={0:.35,4:.5,5:.7}[b]||0;return base*(S==0?1:S==1?.7:S==2?1.7:.2)*(nt?.6:1)}
 if(sp=='scorp'){return b==2?.8*(nt?1.3:1)*(S==1?1.6:1):0}
 if(sp=='boar'){const base={0:.5,6:.9,5:.4,4:.3}[b]||0;return base*(S==0?1.3:1)}
 return 0}
const nearSite=(x,y,r)=>S2.some(s=>Math.hypot(x-s.x,y-s.y)<r);
let spT=0;
function wlSpawnTick(dt){spT-=dt;if(spT>0)return;spT=1.5;
 const dyn=wl.filter(e=>!e.lair).length;if(dyn>=(plv<=3?(night()?4:3):plv<=5?(night()?7:5):(night()?10:8)))return;
 for(let n=0;n<16;n++){const a=R(0,TAU),d=R(340,560),x=p.x+Math.cos(a)*d,y=p.y+Math.sin(a)*d,tx=Math.floor(x/T),ty=Math.floor(y/T);
  if(tx<3||ty<3||tx>=N-3||ty>=N-3||Math.hypot(x-HOME.x,y-HOME.y)<(plv<=3?1000:plv<=5?760:560)||nearSite(x,y,260))continue;
  const i=ty*N+tx,b=bm[i],c=[];let tot=0;
  Object.keys(SP).forEach(sp=>{if(cntSp(sp)>=SP[sp].cap)return;const w=wWeight(sp,b,g[i],o[i],tx,ty);if(w>0){c.push([sp,w]);tot+=w}});
  if(!c.length)continue;let r=Math.random()*tot,sp=c[0][0];for(const q of c){r-=q[1];if(r<=0){sp=q[0];break}}
  if(sp=='wolf'){const nn=Math.min(SP.wolf.cap-cntSp('wolf'),plv<=3?RI(1,2):plv<=5?RI(1,3):seasonI()==3?RI(3,4):RI(2,3)),pk=++PKID;for(let j=0;j<nn;j++){const px=x+R(-40,40),py=y+R(-40,40);if(!bx(px,py,7,0))mkWl('wolf',px,py,{pk})}}
  else if(!bx(x,y,7,sp=='croc'?7:0))mkWl(sp,x,y);
  return}}
function guardSpawn(s){const d=dsOf(s);if(d.c||wl.some(e=>e.lair==s.id))return;
 s.gd.forEach(([sp,n])=>{if(sp=='wolf'&&plv<=3)n=Math.max(1,Math.ceil(n/2));const pk=sp=='wolf'?++PKID:0;for(let j=0;j<n;j++){
  let x=s.x,y=s.y;for(let t_=0;t_<30;t_++){const a=R(0,TAU),rr=sp=='bear'&&s.tp=='gua'?R(0,40):R(90,200);x=s.x+Math.cos(a)*rr;y=s.y+Math.sin(a)*rr;if(sp=='bear'&&s.tp=='gua'){y=s.y-T*1.3+R(-10,10);x=s.x+R(-30,30)}if(!bx(x,y,8,0)&&g[Math.floor(y/T)*N+Math.floor(x/T)]==2)break}
  mkWl(sp,x,y,{lair:s.id,home:{x:s.x,y:s.y+(sp=='bear'&&s.tp=='gua'?-T*1.3:0)},pk,st:sp=='bear'?'sleep':sp=='scorp'?'hide':'idle'})}})}

// ---------- gambar hewan ----------
const ART={
 wolf(F,e,lg){const gr='#80858f',gl='#a6abb5',gd='#5d616a';F(gd,-9-lg*.5,-7,2.5,7);F(gd,-5+lg*.5,-7,2.5,7);F(gd,4-lg*.5,-7,2.5,7);F(gd,8+lg*.5,-7,2.5,7);F(gr,-15,-17-(e.st=='chase'?1:0),6,3);F(gd,-17,-16,3,2);F(gr,-10,-17,21,9);F(gl,-9,-18,19,3);F('#c9ccd2',-8,-10,17,2);F(gr,9,-21,7,8);F(gl,10,-22,5,2);F(gr,14,-19,7,5);F('#222',20,-19,2,2);F(gd,10,-25,2,4);F(gd,13,-25,2,4);F(e.agro>0||e.st=='chase'?'#ff4a3a':'#f0d060',14,-19,1.4,1.4);if(e.at>0){F('#fff',17,-14,1,2);F('#fff',19,-14,1,2)}},
 bear(F,e,lg){const br='#5b3d26',bl='#7a5535',bd='#3b2616',up=e.st=='rear'?-5:0,sl=e.st=='sleep';if(sl){F(br,-14,-16,30,13);F(bl,-13,-17,27,3);F(br,13,-14,10,9);F('#8a6a4a',21,-11,5,4);F('#1b1b1b',25,-11,2,2);F(bd,13,-17,3,3);F('#3a2a1a',17,-10,3,1);return}
  F(bd,-12-lg*.4,-9,6,9);F(bd,-4+lg*.4,-9,6,9);F(bd,5-lg*.4,-9,6,9);F(bd,11+lg*.4,-9,5,9);F(br,-15,-27+(up?2:0),31,19);F(bl,-14,-28+(up?2:0),28,4);F(br,-5,-32,16,6);F(bl,-4,-33,13,2);F(br,11,-31+up,11,12);F(bl,12,-32+up,9,2);F('#8a6a4a',20,-26+up,6,6);F('#1b1b1b',25,-26+up,2,2);F(bd,12,-35+up,3,4);F(bd,18,-35+up,3,4);F(e.agro>0||e.st!='idle'?'#ff4a3a':'#e0c060',17,-29+up,1.6,1.6);if(e.at>0||e.st=='rear'){F('#eee',24,-21+up,1.4,3);F('#eee',21,-21+up,1.4,3);F('#eee',17,-15,1.5,3);F('#eee',20,-15,1.5,3)}},
 croc(F,e,lg){if(e.sub){cx.strokeStyle='rgba(210,235,255,.55)';cx.lineWidth=1;const r=(Math.sin(t*3+e.x)*.5+.5)*4;cx.beginPath();cx.ellipse(6,-2,10+r,3+r*.3,0,0,7);cx.stroke();cx.beginPath();cx.ellipse(6,-2,16+r,5+r*.4,0,0,7);cx.stroke();F('#2f4a1f',3,-6,4,3);F('#2f4a1f',10,-6,4,3);F('#ffe060',4,-5,1.5,1.5);F('#ffe060',11,-5,1.5,1.5);return}
  F('#3a5224',-8+lg*.3,-3,4,4);F('#3a5224',5-lg*.3,-3,4,4);F('#4d6b2e',-17,-8,30,7);F('#5f8038',-17,-9,30,2);for(let i=0;i<6;i++)F('#2f4a1f',-14+i*4.5,-11,2,3);F('#46602a',-27,-6,11,4);F('#46602a',-31,-5,5,2);F('#4d6b2e',12,-9,15,6);F('#5f8038',12,-10,15,2);if(e.at>0||e.st=='lunge'){F('#c04040',14,-5,12,2);F('#fff',15,-6,1,2);F('#fff',18,-6,1,2);F('#fff',21,-6,1,2);F('#fff',24,-6,1,2)}else F('#3a5224',13,-4,13,2);F('#ffe060',14,-11,2,2)},
 scorp(F,e,lg){if(e.sub){F('#d8b878',-6,-3,12,3);F('#c8a868',-4,-5,8,3);F('#a88848',-2,-6,4,1);return}
  const c='#c28a3c',d='#8a5a22';F(d,-6,-2,2,2);F(d,-2,-2,2,2);F(d,3,-2,2,2);F(c,-5,-5,10,4);F('#d9a050',-5,-5,10,1.4);F(c,5,-6,4,2);F(c,8,-8,3,3);F(d,10,-6,2,2);F(c,-7,-7,2,3);F(c,-9,-10,2,3);F(c,-9,-13,2,3);F(c,-6,-15,3,2);F('#e03a2a',-4,-15,1.5,3);F('#2a1a0a',4,-5,1,1)},
 boar(F,e,lg){const br='#6b5440',bd='#3a2c20',pw=e.st=='paw'?1:0;F(bd,-8-lg*.5,-6,3,6);F(bd,-3+lg*.5,-6,3,6);F(bd,4-lg*.5,-6,3,6);F(bd,8+lg*.5-(pw?2:0),-6-(pw?2:0),3,6);F(br,-11,-15,22,10);F(bd,-9,-17,16,3);F('#8a7058',-10,-15,20,2);F(br,10,-15+(e.st=='tired'?3:0),8,8);F('#a08060',17,-11+(e.st=='tired'?3:0),4,4);F('#222',20,-11,1.5,1.5);F('#f4efe0',17,-9+(e.st=='tired'?3:0),1.4,3);F(bd,11,-18+(e.st=='tired'?3:0),3,3);F(bd,-13,-13,2,4);F(e.agro>0||e.st=='charge'?'#ff4a3a':'#f0d060',14,-13,1.4,1.4)}
};
function drawWl(e){const D=SP[e.sp];cx.save();cx.translate(Math.round(e.x),Math.round(e.y));const f=e.d==2?-1:1;
 cx.fillStyle='rgba(0,0,0,.25)';cx.beginPath();cx.ellipse(0,1,e.sp=='bear'?14:e.sp=='croc'?(e.sub?5:14):e.sp=='scorp'?5:9,3,0,0,7);if(!(e.sub&&e.sp=='croc'))cx.fill();
 cx.scale(f,1);const lg=e.mv?Math.sin(e.ph)*3:0,F=(c,a,b,w,h)=>{cx.fillStyle=e.fl>0?'#fff':c;cx.fillRect(a,b,w,h)};
 cx.translate(0,e.mv&&!e.sub?-Math.abs(Math.sin(e.ph))*1.5:0);ART[e.sp](F,e,lg);cx.restore();
 if(e.hp<e.mhp&&!(e.sub&&e.sp!='scorp')){const w=Math.max(18,22*e.sc),y=e.y-(e.sp=='bear'?42:e.sp=='croc'?18:30)*e.sc;cx.fillStyle='#000';cx.fillRect(e.x-w/2,y,w,4);cx.fillStyle='#d33';cx.fillRect(e.x-w/2+1,y+1,(w-2)*Math.max(0,e.hp/e.mhp),2)}
 if(e.st=='rear'||e.st=='paw'){cx.font='bold 14px sans-serif';cx.textAlign='center';cx.fillStyle='#000';cx.fillText('!',e.x+1,e.y-48*e.sc+1);cx.fillStyle='#ff5a3a';cx.fillText('!',e.x,e.y-48*e.sc)}}

// ---------- catatan, loot, alarm ----------
function finishSite(s){
 let ni=0;s.so.forEach(q=>{if(q.type=='note'||q.type=='term')q.ni=ni++});
 const off={gua:[-2,0],bunker:[2,1],ruins:[-5,2],camp:[-2,1]}[s.tp];
 while(ni<s.nt.length){addSO(s,'note',s.tx+off[0],s.ty+off[1]+(ni-1),'note');s.so[s.so.length-1].ni=ni++}
 s.so=s.so.filter(q=>!(q.ni>=s.nt.length));s.so.forEach((q,i)=>q.i=i)}
S2.forEach(finishSite);
const isBox=q=>q.type!='note'&&q.type!='term';
const lootedAll=s=>{const d=dsOf(s);return s.so.every(q=>!isBox(q)||d.op[q.i])};
const notesRead=s=>{const d=dsOf(s);return s.nt.filter((_,i)=>d.n[i]).length};
const siteDone=s=>{const d=dsOf(s);return d.d&&lootedAll(s)&&notesRead(s)>=s.nt.length};
function revealArea(s,r){r=r||11;for(let y=s.ty-r;y<=s.ty+r;y++)for(let x=s.tx-r;x<=s.tx+r;x++){if(x<0||y<0||x>=N||y>=N||(x-s.tx)**2+(y-s.ty)**2>r*r)continue;const i=y*N+x;if(!ex[i]){ex[i]=1;pm(x,y)}else pm(x,y)}}
function discover(s){const d=dsOf(s);if(d.d)return;d.d=1;revealArea(s);const T_=TP[s.tp];
 msg('📍 Lokasi ditemukan: '+s.n+'\n'+T_.n+' · '+BMN[s.bio_]+'\nBahaya: '+T_.hz+'\nHadiah langka: '+T_.rn+' · tercatat di Jurnal (L) dan peta',6500);sfx('found');gainXp(25);}
function readNote(s,so){const d=dsOf(s),nt=s.nt[so.ni];if(!nt)return;const first=!d.n[so.ni];d.n[so.ni]=1;
 const lines=[[-1,'📜 '+nt.t],[-1,nt.x]];
 if(first){gainXp(15);if(nt.h){const hs_=S2.find(q=>q.id==nt.h);if(hs_){const e2=dsOf(hs_);if(!e2.d&&!e2.r){e2.r=1;lines.push([-1,'(Catatan ini menyebut sebuah tempat di wilayah '+BMN[hs_.bio_]+'. Tanda tanya muncul di petamu.)'])}}}}
 say(lines)}
function alarm(s){const d=dsOf(s);if(d.al)return;d.al=1;sfx('alarm');msg('⚠ ALARM BUNKER BERBUNYI!\nZombie dan hewan buas tertarik oleh bunyinya. Bersiaplah atau lari!',5200);
 for(let i=0;i<3;i++){const n=en.length;spawn(Math.random()<.35?'r':'w',0);if(en.length>n){const e=en[en.length-1];e.wx=p.x;e.wy=p.y;e.wt=10}}
 wl.forEach(e=>{if(e.sp!='croc'&&Math.hypot(e.x-p.x,e.y-p.y)<760){e.agro=12;if(e.st=='sleep'||e.st=='hide')wake(e)}})}
function lootSO(s,so){const tp=s.tp,got=[];
 const g_=(k,a,b)=>{const n=RI(a,b);if(n>0){add(k,n);got.push(EM[k]+' +'+n+' '+NM[k])}};
 const coin=(a,b)=>{const n=RI(a,b);inv.coin=(inv.coin|0)+n;got.push('🪙 +'+n+' koin');try{SF.coin()}catch(e){}};
 if(so.lt=='vault'){
  if(tp=='gua'){g_('gcrys',2,3);g_('iron',4,8);coin(25,55)}
  else if(tp=='bunker'){g_('chip',1,2);g_('med',1,2);g_('iron',6,12);coin(40,80)}
  else{g_('relic',1,1);if(Math.random()<.33)g_('relic',1,1);g_('iron',5,10);coin(40,90)}
  if(tp!='camp'){const lk=Object.keys(BP).filter(k=>!bpU[k]);if(lk.length&&Math.random()<.4){const id=lk[RI(0,lk.length-1)];bpU[id]=1;setTimeout(()=>msg('📘 Blueprint ditemukan: '+BP[id].n+'!',3800),1800)}}
  gainXp(45)}
 else if(so.lt=='rare'){g_('lens',1,1);g_('cooked',1,2);g_('fiber',2,4);coin(10,20);gainXp(25)}
 else{
  if(tp=='gua'){g_('stone',3,6);g_('iron',2,5);g_('fiber',2,4)}
  else if(tp=='bunker'){g_('med',1,2);g_('iron',3,6);g_('cooked',1,2);coin(8,20)}
  else if(tp=='ruins'){g_('stone',4,8);g_('iron',3,6);g_('fiber',2,3);coin(10,25)}
  else{g_('cooked',1,3);g_('berry',2,4);g_('fiber',3,5);if(Math.random()<.6)g_('med',1,1);g_('iron',1,4);coin(6,14)}
  gainXp(10)}
 if(got.some(x=>x.indexOf(NM.relic)>0))XS.rl=(XS.rl||0)+(parseInt((got.find(x=>x.indexOf(NM.relic)>0).match(/\+(\d+)/)||[0,1])[1])||1);
 msg('🧰 '+SOT[so.type]+' dibuka\nHadiah: '+got.join(' '),4200);
 if(so.type=='safe')alarm(s)}
function nearSO(){let best=null,bd=1e9;S2.forEach(s=>{if(Math.abs(p.x-s.x)>420||Math.abs(p.y-s.y)>420)return;s.so.forEach(q=>{const d=Math.hypot(p.x-q.x,p.y-q.y+12);if(d<46&&d<bd){bd=d;best=[s,q]}})});return best}
function useSO(s,so){const d=dsOf(s);if(so.type=='note'||so.type=='term'){readNote(s,so);return}if(d.op[so.i]){msg('Sudah kosong.',1400);return}d.op[so.i]=1;sfx('open');lootSO(s,so)}
function drawSO(s,so,d){const done=isBox(so)?!!d.op[so.i]:!!d.n[so.ni],sp=SOS[so.type][done?1:0];
 cx.drawImage(sp,Math.round(so.x-sp.width/2),Math.round(so.y-sp.height+2));
 if(!done){const a=Math.sin(t*3+so.x*.1)*.5+.5;cx.fillStyle='rgba(255,240,160,'+(.3+.6*a)+')';const gx=so.x+sp.width/2-6,gy=so.y-sp.height+6;cx.fillRect(gx-1,gy-3,2,6);cx.fillRect(gx-3,gy-1,6,2)}}

// ---------- zona & bahaya ----------
function zoneD(s){const z=s.zone;if(!z)return 0;const px=p.x/T,py=p.y/T;
 if(z.k=='e'){const d=((px-s.tx-.5)/z.rx)**2+((py-s.ty-.5)/z.ry)**2;return d>1.15?0:d<.65?1:(1.15-d)/.5}
 if(z.k=='r')return px>=z.x0&&px<z.x1+1&&py>=z.y0&&py<z.y1+1?1:0;
 return Math.hypot(px-s.tx-.5,py-s.ty-.5)<z.r?1:0}
let cave=0,gas=0,gasMsgT=0;
function siteTick(dt){let caveT=0,gasT=0;
 S2.forEach(s=>{const d=dsOf(s),dist=Math.hypot(p.x-s.x,p.y-s.y);if(!d.d&&dist<330)discover(s);if(dist>520)return;const z=zoneD(s);if(s.tp=='gua'&&z>caveT)caveT=z;if(s.tp=='bunker'&&z>0)gasT=1});
 cave+=(caveT-cave)*Math.min(1,dt*3);gas+=(gasT-gas)*Math.min(1,dt*2.5);gasMsgT-=dt;
 if(gasT){p.hp-=1.4*dt;p.en=Math.max(0,p.en-1.2*dt);if(Math.random()<dt*6)fx(p.x+R(-60,60),p.y-R(10,60),'#9c4',1);if(gasMsgT<=0){gasMsgT=25;msg('⚠ Udara bunker beracun\nAmbil barang lalu segera keluar.',3800)}}
 const ti=Math.floor(p.y/T)*N+Math.floor(p.x/T),k=o[ti];
 if(k==K.crack){o[ti]=K.pit;oh[ti]=1;pm(ti%N,Math.floor(ti/N));hurtP(12,p,0);p.slow=Math.max(p.slow||0,2.5);sfx('crack');SHK=Math.max(SHK,.6);fx(p.x,p.y-8,'#8d877a',10);msg('⚠ Lantai runtuh!\nLantai rapuh retak dan jatuh di bawah kakimu.',3400)}
 else if(k==K.trap){o[ti]=K.trapx;oh[ti]=1;hurtP(9,p,0);p.slow=Math.max(p.slow||0,4);sfx('hit');SHK=Math.max(SHK,.5);msg('⚠ Terjepit jerat beruang!\nGerakmu melambat beberapa saat.',3400)}}

// ---------- kerangka update ----------
const upX=update;let lastSeason=-1;
update=function(dt){const h0=p.hp;upX(dt);if(!started||p.dead)return;
 const pz=PZ.has($$('pan').dataset.m)||DLG||IN||(typeof CINBUSY!='undefined'&&CINBUSY)||sleeping>0;if(pz)return;
 const ar=armorF();if(ar>0&&p.hp<h0-2.4&&p.hp>0)p.hp+=(h0-p.hp)*ar;
 if(p.raft){return}
 const S=seasonI();if(lastSeason<0)lastSeason=S;else if(S!=lastSeason){lastSeason=S;msg(SEAS_MSG[S],5600)}
 wlSpawnTick(dt);S2.forEach(s=>{if(s.gd.length&&Math.hypot(p.x-s.x,p.y-s.y)<720)guardSpawn(s)});
 for(let i=wl.length-1;i>=0;i--){const e=wl[i];if(e.hp<=0){wl.splice(i,1);wlDie(e);continue}const dp=Math.hypot(p.x-e.x,p.y-e.y);if((!e.lair&&dp>1000)||(e.lair&&dp>1500)){wl.splice(i,1);continue}wlThink(e,dt,dp)}
 siteTick(dt)};
const atX=attack;attack=function(){const n=wl.length;if(n)an.push(...wl);try{return atX()}finally{if(n)an.splice(an.length-n,n)}};
const dieX=die;die=function(){dieX();wl.forEach(e=>{e.agro=0;if(e.st=='chase'||e.st=='stalk'||e.st=='charge'||e.st=='rear')e.st='idle'})};
const itX=interact;interact=function(){if(started&&!p.dead&&!DLG&&!sleeping&&!build&&!DEMO&&!$$('pan').dataset.m){const q=nearSO();if(q){useSO(q[0],q[1]);return}}itX()};
const chX=ctxHint;ctxHint=function(){if(started&&!build&&!p.dead&&!DLG&&!IN){const q=nearSO();if(q){const[s,so]=q,d=dsOf(s);if(so.type=='note'||so.type=='term')return'E: '+(d.n[so.ni]?'Baca lagi ':'Baca ')+SOT[so.type].toLowerCase();return d.op[so.i]?SOT[so.type]+' · sudah kosong':'E: Buka '+SOT[so.type]}}return chX()};

// ---------- gambar: hewan, benda lokasi, overlay ----------
const vpX=vilPush;vilPush=function(L){vpX(L);const x0=camx-60,x1=camx+W/Z+60,y0=camy-80,y1=camy+H/Z+80;
 S2.forEach(s=>{if(s.x<x0-320||s.x>x1+320||s.y<y0-320||s.y>y1+320)return;const d=dsOf(s);s.so.forEach(q=>{if(q.x<x0||q.x>x1||q.y<y0||q.y>y1+60)return;L.push({y:q.y,f:()=>drawSO(s,q,d)})})});
 wl.forEach(e=>{if(e.x<x0||e.x>x1||e.y<y0||e.y>y1)return;L.push({y:e.y,f:()=>drawWl(e)})})};
const rdX=render;render=function(){rdX();if(!started||p.dead)return;const S=seasonI();cx.setTransform(1,0,0,1,0,0);
 cx.fillStyle=['rgba(255,170,200,.035)','rgba(255,210,90,.04)','rgba(220,120,40,.06)','rgba(150,190,255,.07)'][S];cx.fillRect(0,0,W,H);
 if(cave>.02){const sx=(p.x-camx)*Z,sy=(p.y-14-camy)*Z,gr=cx.createRadialGradient(sx,sy,45*Z,sx,sy,190*Z);gr.addColorStop(0,'rgba(3,4,12,0)');gr.addColorStop(1,'rgba(3,4,12,'+(.92*cave)+')');cx.fillStyle=gr;cx.fillRect(0,0,W,H);
  cx.globalCompositeOperation='lighter';S2.forEach(s=>{if(s.tp!='gua'||Math.hypot(p.x-s.x,p.y-s.y)>520)return;[[-3,-2],[3,-2],[1,-3]].forEach(([a,b])=>{const gx=(((s.tx+a+.5)*T)-camx)*Z,gy=(((s.ty+b+1)*T-20)-camy)*Z,g2=cx.createRadialGradient(gx,gy,0,gx,gy,80*Z);g2.addColorStop(0,'rgba(80,200,255,'+(.32*cave)+')');g2.addColorStop(1,'rgba(80,200,255,0)');cx.fillStyle=g2;cx.fillRect(gx-80*Z,gy-80*Z,160*Z,160*Z)})});cx.globalCompositeOperation='source-over'}
 if(gas>.02){cx.fillStyle='rgba(110,190,50,'+(.15*gas)+')';cx.fillRect(0,0,W,H);const sx=(p.x-camx)*Z,sy=(p.y-14-camy)*Z,g3=cx.createRadialGradient(sx,sy,90*Z,sx,sy,360*Z);g3.addColorStop(0,'rgba(60,110,20,0)');g3.addColorStop(1,'rgba(60,110,20,'+(.35*gas)+')');cx.fillStyle=g3;cx.fillRect(0,0,W,H)}};
const hdX=hud;hud=function(){hdX();if(!started)return;const c=$$('clk');if(c){const S=seasonI();c.innerHTML+='<br><small>'+SEAS[S].e+' '+SEAS[S].n+'</small>'}};
const pmX=pm;const PMC={[K.rock]:'#5a544c',[K.rwall]:'#8a8574',[K.rpill]:'#a39e8c',[K.bwall]:'#7b838d',[K.tent]:'#b3a373',[K.crate]:'#8a6a3a',[K.crys]:'#38c8d8',[K.stal]:'#66604f'};
pm=function(x,y){pmX(x,y);const i=y*N+x;if(!ex[i])return;const c=PMC[o[i]];if(c){mx.fillStyle=c;mx.fillRect(x,y,1,1)}};

// ---------- minimap & peta besar ----------
function mapMark(s){const d=dsOf(s);
 if(d.d)return{x:s.tx+.5,y:s.ty+.5,e:TP[s.tp].e,st:lootedAll(s)?'done':'new'};
 if(inv.kmp&&Math.hypot(p.x/T-s.tx,p.y/T-s.ty)<85)return{x:s.tx+.5,y:s.ty+.5,e:'❓',st:'comp'};
 if(d.r){if(s.jx==null){const R_=mulb(hstr(s.id)+7);s.jx=(R_()*2-1)*7;s.jy=(R_()*2-1)*7}return{x:s.tx+.5+s.jx,y:s.ty+.5+s.jy,e:'❓',st:'rumor'}}
 return null}
const stCol={done:'rgba(170,170,170,.85)',new:'rgba(255,210,100,.98)',rumor:'rgba(120,220,255,.9)',comp:'rgba(190,150,255,.95)'};
const mmX=mmOver;mmOver=function(){mmX();if(!started)return;const px=p.x/T,py=p.y/T;
 S2.forEach(s=>{const m=mapMark(s);if(!m)return;const dx=(m.x-px)*4,dy=(m.y-py)*4;if(Math.abs(dx)>71||Math.abs(dy)>71)return;
  mm.save();mm.fillStyle='rgba(8,24,40,.85)';mm.strokeStyle=stCol[m.st];mm.lineWidth=1.6;mm.beginPath();mm.arc(80+dx,80+dy,7,0,7);mm.fill();mm.stroke();mm.font='9px sans-serif';mm.textAlign='center';mm.textBaseline='middle';mm.fillStyle='#fff';mm.fillText(m.e,80+dx,80+dy+.5);mm.restore()});
 const tr=XS.trk&&S2.find(q=>q.id==XS.trk);if(tr){let dx=(tr.tx+.5-px)*4,dy=(tr.ty+.5-py)*4;const d=Math.hypot(dx,dy);if(d>66){dx*=66/d;dy*=66/d}const pu=Math.sin(t*4)*.5+.5;
  mm.save();mm.strokeStyle='rgba(255,226,140,'+(.95-pu*.4)+')';mm.lineWidth=2;mm.beginPath();mm.arc(80+dx,80+dy,9+pu*2,0,7);mm.stroke();mm.restore()}};
const mlX=mapLabels;mapLabels=function(g_,S){mlX(g_,S);const z=MZ.z,k=S/N;g_.save();g_.setTransform(1,0,0,1,0,0);
 S2.forEach(s=>{const m=mapMark(s);if(!m)return;const px=m.x*k*z+MZ.tx,py=m.y*k*z+MZ.ty;if(px<-20||py<-20||px>S+20||py>S+20)return;
  g_.fillStyle='rgba(8,24,40,.88)';g_.strokeStyle=stCol[m.st];g_.lineWidth=2;g_.beginPath();g_.arc(px,py,10,0,7);g_.fill();g_.stroke();
  g_.font='13px sans-serif';g_.textAlign='center';g_.textBaseline='middle';g_.fillStyle='#fff';PO.fillText.call(g_,m.e,px,py+1);
  if(z>=1.5&&(m.st=='new'||m.st=='done')){g_.font='bold 11px sans-serif';g_.textBaseline='alphabetic';const w=g_.measureText(s.n).width+10;g_.fillStyle='rgba(8,24,40,.74)';g_.fillRect(px-w/2,py+12,w,16);g_.fillStyle=m.st=='done'?'#bbb':'#ffe9b0';PO.fillText.call(g_,s.n,px,py+24)}});
 g_.restore()};
const mpX=NP.mp;NP.mp=()=>mpX().replace('<span>⭐ Tujuan misi</span>','<span>⭐ Tujuan misi</span><span>⛰️🛡️🏚️⛺ Lokasi tersembunyi</span><span>❓ Kabar / kompas</span>');
window.EXPL={get list(){return S2},mark:mapMark,ds:dsOf,col:stCol,get trk(){return XS.trk}};

// ---------- penunjuk arah: lacak lokasi ----------
const nvX=navTarget;navTarget=function(){const r=nvX();if(started&&XS.trk&&!(typeof tuti!='undefined'&&tuti<TUT.length)){const s=S2.find(q=>q.id==XS.trk);if(s&&!siteDone(s)){NAV.lb=s.n;return{x:s.x,y:s.y}}XS.trk=null}return r};
window.dsTrack=id=>{XS.trk=XS.trk==id?null:id;if(XS.trk){NAV.on=true;msg('📍 Melacak: '+S2.find(q=>q.id==id).n+'\nIkuti panah di layar dan lingkaran di minimap.',3200)}else msg('📍 Pelacakan dimatikan',1800);panel('dj')};

// ---------- jurnal penjelajah ----------
const tabsH=cur=>'<div class="tabs2"><button class="'+(cur=='st'?'on':'')+'" onclick="panel(\'st\')">📖 Cerita</button><button class="'+(cur=='dj'?'on':'')+'" onclick="panel(\'dj\')">🧭 Penjelajah</button></div>';
const stX=NP.st;NP.st=()=>{const h=stX();return tabsH('st')+h};
function siteRowH(s){const d=dsOf(s),T_=TP[s.tp],bx_=s.so.filter(isBox),op=bx_.filter(q=>d.op[q.i]).length,nr=notesRead(s),guard=s.gd.length?(d.c?'<span class="ok">Penghuni tumbang</span>':'<span class="warn">Dijaga '+s.gd.map(q=>SP[q[0]].n+' ×'+q[1]).join(', ')+'</span>'):'';
 return'<div class="row dss"><div class="dsh"><b>'+T_.e+' '+s.n+'</b><span>'+T_.n+' · '+BMI[s.bio_]+' '+BMN[s.bio_]+'</span></div><small>Bahaya: '+T_.hz+'<br>Hadiah langka: '+EM[T_.rare]+' '+T_.rn+'</small><div class="dsc">'+guard+'<span class="'+(op>=bx_.length?'ok':'')+'">Kontainer '+op+'/'+bx_.length+'</span><span class="'+(nr>=s.nt.length?'ok':'')+'">Catatan '+nr+'/'+s.nt.length+'</span></div>'+(siteDone(s)?'':'<button onclick="dsTrack(\''+s.id+'\')">'+(XS.trk==s.id?'✖ Berhenti melacak':'📍 Lacak di penunjuk arah (G)')+'</button>')+'</div>'}
NP.dj=()=>{const S=seasonI(),all=S2.length,dd=S2.filter(s=>dsOf(s).d),nb=dd.reduce((a,s)=>a+s.so.filter(isBox).length,0),ob=dd.reduce((a,s)=>a+s.so.filter(q=>isBox(q)&&dsOf(s).op[q.i]).length,0),nn=S2.reduce((a,s)=>a+s.nt.length,0),nr=S2.reduce((a,s)=>a+notesRead(s),0),bs=Object.keys(SP).filter(k=>XS.bst[k]).length;
 let h='<div class="hd"><h3>Jurnal Penjelajah</h3><button onclick="panel(null)">Tutup</button></div>'+tabsH('dj')+'<div class="have"><span>📍 Lokasi '+dd.length+'/'+all+'</span><span>🧰 Kontainer '+ob+'/'+nb+'</span><span>📜 Catatan '+nr+'/'+nn+'</span><span>🐾 Hewan '+bs+'/'+Object.keys(SP).length+'</span><span>'+SEAS[S].e+' '+SEAS[S].n+'</span>'+(inv.kmp?'<span>🧭 Kompas aktif</span>':'')+'</div>';
 h+='<p class="sub">Jelajahi gua, bunker, reruntuhan, dan kamp terbengkalai. Tiap tempat punya bahaya, hadiah langka, dan catatan cerita yang membuka petunjuk lokasi lain. Tekan G untuk panah penunjuk arah.</p>';
 h+='<h4>Lokasi ditemukan</h4>';if(!dd.length)h+='<p class="sub">Belum ada lokasi yang ditemukan. Jelajahi pulau, jauh dari markas, atau cari petunjuk di catatan para penyintas.</p>';dd.forEach(s=>h+=siteRowH(s));
 const rm=S2.filter(s=>{const d=dsOf(s);return !d.d&&d.r});h+='<h4>Kabar & petunjuk</h4>';
 rm.forEach(s=>h+='<div class="row"><b>❓ Kabar tentang '+TP[s.tp].n.toLowerCase()+'</b><small>Ada sebuah '+TP[s.tp].n.toLowerCase()+' di sekitar wilayah '+BMI[s.bio_]+' '+BMN[s.bio_]+' (tanda tanya di peta, posisi kira-kira).</small></div>');
 const unk=all-dd.length-rm.length;h+='<p class="sub">'+(unk>0?unk+' lokasi lain belum diketahui. Baca catatan di tiap tempat atau racik Kompas Penjelajah di Workbench untuk menampilkan lokasi tersembunyi di dekatmu.':'Semua lokasi sudah kamu ketahui.')+'</p>';
 h+='<h4>Catatan terkumpul</h4>';let any=0;S2.forEach(s=>{const d=dsOf(s);s.nt.forEach((q,i)=>{if(d.n[i]){any=1;h+='<div class="dsn"><b>'+q.t+' · '+s.n+'</b>'+q.x+'</div>'}})});if(!any)h+='<p class="sub">Belum ada catatan yang dibaca.</p>';
 h+='<h4>Sumber daya langka</h4>';[['gcrys','Gua','Kompas, Zirah Taring'],['chip','Bunker (brankas)','Kompas'],['relic','Reruntuhan (altar)','dijual mahal, Kolektor Relik'],['lens','Kamp terbengkalai','Kompas'],['pelt','Hewan buas','Mantel & Zirah Kulit'],['fang','Hewan buas','Zirah Taring'],['sting','Kalajengking','dijual / bahan racun']].forEach(([k,w,u])=>h+='<div class="row mk"><span><i>'+EM[k]+'</i> '+NM[k]+' <em>×'+(inv[k]|0)+'</em></span><span class="pr">'+w+' · '+u+'</span></div>');
 h+='<h4>Hewan buas</h4><div class="dsb">';Object.keys(SP).forEach(k=>{const D=SP[k];if(XS.bst[k])h+='<div class="row"><b>'+D.e+' '+D.n+' <em>dikalahkan '+(XS.kill[k]|0)+'</em></b><small>Habitat: '+D.hab+'<br>Sifat: '+D.bhv+'<br>Musim: '+D.sea+'<br>Hasil: '+D.drop+'</small></div>';else h+='<div class="row dn"><b>❔ Hewan belum dikenal</b><small>Temui di alam liar untuk mencatatnya.</small></div>'});
 return h+'</div>'};
PZ.add('dj');MENU.push(['dj','Penjelajah','Lokasi, catatan, hewan buas','L']);
addEventListener('keydown',e=>{if(!started||e.repeat||DLG||IN||p.dead||e.ctrlKey||e.metaKey)return;if(e.key.toLowerCase()=='l')tg('dj')});
TYP.unshift([/^📍/,'bio','LOKASI DITEMUKAN'],[/^🏁/,'done','PENGHUNI TUMBANG'],[/^🐾/,'new','CATATAN HEWAN'],[/^🧰/,'new','HADIAH']);

// ---------- resep: hadiah dari berburu & menjelajah ----------
while(CIC.length<CR.length)CIC.push('🛠️');
CR.push({n:'Mantel Serigala (anti dingin)',c:{pelt:4,fiber:3},r:()=>!inv.coat,f:()=>inv.coat=1,h:()=>inv.coat},
 {n:'Zirah Kulit (-22% kerusakan)',c:{pelt:5,fiber:4},r:()=>!inv.zk,f:()=>inv.zk=1,h:()=>inv.zk},
 {n:'Zirah Taring (upgrade, -40% kerusakan)',c:{pelt:6,fang:4,gcrys:2},b:1,r:()=>inv.zk&&!inv.zt,f:()=>inv.zt=1,h:()=>inv.zt},
 {n:'Kompas Penjelajah (menampilkan lokasi tersembunyi)',c:{gcrys:2,chip:1,lens:1,iron:4},b:1,r:()=>!inv.kmp,f:()=>inv.kmp=1,h:()=>inv.kmp});
CIC.push('🧥','🦺','🛡️','🧭');

// ---------- prestasi ----------
ACH.push({id:'xp_disc3',n:'Penjelajah Pulau',d:'Temukan 3 lokasi tersembunyi',f:()=>S2.filter(s=>dsOf(s).d).length,m:3,r:{iron:6,xp:40}},
 {id:'xp_discall',n:'Peta Lengkap',d:'Temukan semua lokasi tersembunyi',f:()=>S2.filter(s=>dsOf(s).d).length,m:S2.length,r:{skp:1,xp:120}},
 {id:'xp_hunt',n:'Pemburu Liar',d:'Kalahkan 10 hewan buas',f:()=>Object.values(XS.kill).reduce((a,b)=>a+b,0),m:10,r:{iron:5,xp:40}},
 {id:'xp_relic',n:'Kolektor Relik',d:'Dapatkan 3 Relik Kuno',f:()=>XS.rl||0,m:3,r:{iron:10,xp:80}});
SELLP.sting=SELLP.sting||9;

// ---------- simpan & muat ----------
const snX=snap;snap=function(){const s=snX();s.xp2={ds:XS.ds,bst:XS.bst,kill:XS.kill,trk:XS.trk,rl:XS.rl||0};return s};
const apX=applySave;applySave=function(s,boot){const r=apX(s,boot);if(!r)return r;
 XS.ds={};XS.bst={};XS.kill={};XS.trk=null;XS.rl=0;wl.length=0;lastSeason=-1;cave=gas=0;
 if(s&&s.xp2){XS.ds=s.xp2.ds||{};XS.bst=s.xp2.bst||{};XS.kill=s.xp2.kill||{};XS.trk=s.xp2.trk||null;XS.rl=s.xp2.rl||0}
 else{S2.forEach(s2=>{const keep=s2.so;buildSite(s2);finishSite(s2);const[hw,hh]=FOOT[s2.tp];for(let y=s2.ty-hh;y<=s2.ty+hh;y++)for(let x=s2.tx-hw;x<=s2.tx+hw;x++)if(ex[y*N+x])pm(x,y)})}
 return r};

// ---------- pintu masuk ----------
{const mk_=$$('mmk');if(mk_)mk_.innerHTML+='<br><kbd>L</kbd> Jurnal penjelajah';
 ['go','cont'].forEach(id=>{const b=$$(id),old=b&&b.onclick;if(!old)return;b.onclick=function(){const r=old.apply(this,arguments);setTimeout(()=>{if(!TF.xhint){TF.xhint=1;msg('🧭 Pulau ini menyimpan gua, bunker, reruntuhan, dan kamp terbengkalai.\nTekan L untuk Jurnal Penjelajah. Hewan buas berkeliaran sesuai wilayah dan musim.',7500)}},16000);return r}})}

// =====================================================================
// NPC: darah, diserang hewan buas, penjaga & menara melawan hewan, role Penambang
// =====================================================================
const THR=['chase','stalk','charge','rear','lunge','paw'];
const isThreat=e=>e.hp>0&&(e.agro>0||THR.includes(e.st));
function wlThreat(x,y,r){let b=null,bd=r;wl.forEach(e=>{if(!isThreat(e))return;const d=Math.hypot(e.x-x,e.y-y);if(d<bd){bd=d;b=e}});return b}
const vMhp=v=>(v.role=='jaga'?90:60)+(VLG.lv-1)*10;
function hurtV(v,n,e,kb){n=Math.max(1,Math.round(n*(v.role=='jaga'?.85:1)));v.hp-=n;tx_(v.x,v.y-44,'-'+n,'#f88');sfx('hit');fx(v.x,v.y-18,'#a33',4);
 if(kb&&e){const a=Math.atan2(v.y-e.y,v.x-e.x);mv(v,Math.cos(a)*kb,Math.sin(a)*kb,5)}
 if(v.hp<=0){v.hp=0;v.hurt=1;v.ac='';v.tg=null;v.wp=[];if(v.st!='travel')v.st='in';msg('🩹 '+v.name+' terluka parah dan dibawa ke pondoknya\nIa beristirahat sampai pulih sebelum bekerja lagi.',4600)}
 else if(!v.hurt&&v.hp<=v.mhp*.5){v.hurt=1;v.ac='';v.tg=null;v.wp=[];v.fe=0;vsay(v,'Darahku tinggal separuh! Mundur dulu!',3)}}

// ---------- tick NPC: darah, takut, penyembuhan, menambang ----------
const vlX=vilUpd;let oreT=0,ORE=[];
function oreScan(){if(t<oreT)return ORE;oreT=t+4;const L=[],hx=Math.floor(HOME.x/T),hy=Math.floor(HOME.y/T);for(let y=hy-32;y<=hy+32;y++)for(let x=hx-32;x<=hx+32;x++){if(x<2||y<2||x>=N-2||y>=N-2)continue;const i=y*N+x,k=o[i];if(k==2||k==3)L.push(i)}ORE=L;return L}
vilUpd=function(dt){
 VIL.forEach(v=>{const m=vMhp(v);if(v.hp==null){v.hp=m;v.hurt=0;v.fear=0}v.mhp=m;if(v.hp>m)v.hp=m;
  if(v.fear>0)v.fear-=dt;
  if(v.hp<v.mhp){v.hp=Math.min(v.mhp,v.hp+dt*(v.st=='in'?4:.35))}
  if(v.hurt&&v.hp>=v.mhp*.7){v.hurt=0;if(v.st!='in')vsay(v,'Sudah pulih, siap kerja lagi!',3)}
  
  if(v.ac=='mine'){const sx=(t*3.2)|0;if(sx!=v.cs){v.cs=sx;const q=tcen(v.tg?v.tg.i:0);if(v.tg){SF.chop(q.x,q.y);fx(q.x,q.y-6,'#ccd',3);HM.set(v.tg.i,{s:.3,b:2})}}}});
 vlX(dt)};
const rsX=restV;restV=function(v){if(v.hurt||v.fear>0)return true;return rsX(v)};

// ---------- penjaga melawan hewan buas ----------
const vgX=vGuard;vGuard=function(v,dt){
 const w=wlThreat(v.x,v.y,270)||wlThreat(HOME.x,HOME.y,360);if(!w)return vgX(v,dt);
 const z=enemyNear(v.x,v.y,270)||enemyNear(HOME.x,HOME.y,360);if(z&&Math.hypot(z.x-v.x,z.y-v.y)<Math.hypot(w.x-v.x,w.y-v.y))return vgX(v,dt);
 v.fe=1;v.ac='';const dx=w.x-v.x,dy=w.y-v.y,l=Math.hypot(dx,dy)||1;
 if(l>32){v.wp=[];const sp=80*dt;mv(v,dx/l*sp,dy/l*sp,5);v.mv=1;v.ph+=sp*.2;v.d=Math.abs(dx)>Math.abs(dy)?(dx<0?2:3):(dy<0?1:0)}
 else{v.mv=0;faceTo(v,w.x,w.y);if(v.cd<=0){v.cd=1;v.atk=.001;const dm=Math.round(9*vmul()*(v.talent=='jaga'?1.3:1));w.hp-=dm;w.fl=.15;w.agro=14;w.gh=v;tx_(w.x,w.y-34,'-'+dm,'#9df');SF.hit(w.x,w.y,0);fx(w.x,w.y-14,'#fff',3)}}
 return 1};

// ---------- menara & pertahanan menembak hewan buas ----------
const twX=towerUpd;towerUpd=function(dt){const thr=wl.filter(isThreat);if(!thr.length)return twX(dt);const hp0=thr.map(e=>e.hp);en.push(...thr);try{twX(dt)}finally{en.splice(en.length-thr.length,thr.length)}
 thr.forEach((e,i)=>{if(e.hp<hp0[i]-.01){e.agro=Math.max(e.agro,10);e.gh='t'}})};

// Menara Balista & jebakan juga menyerang hewan buas yang mengancam
const dfX=defUpd;defUpd=function(dt){const thr=wl.filter(isThreat),hp0=thr.map(e=>e.hp);en.push(...thr);try{dfX(dt);if(window.balAim)balAim(dt)}finally{en.splice(en.length-thr.length,thr.length)}
 thr.forEach((e,i)=>{if(e.hp<hp0[i]-.01){e.agro=Math.max(e.agro,10);e.gh='t'}})};

// ---------- role Penambang ----------
ROLES.tambang='Penambang';RDESC.tambang='Menambang batu & besi, hasil ke peti';LINES.tambang=['Batu di sini keras tapi bagus.','Besi ini cukup untuk perkakas.','Dentang kapak batu, irama pekerjaanku.'];
const vpX2=vPick;vPick=function(v){if(v.role!='tambang')return vpX2(v);v.w=R(1.5,4);v.tg=null;
 const L=oreScan();if(!L.length)return;let best=null,bd=1e9;const wantIron=chestInv.iron<chestInv.stone*.6||Math.random()<.3;
 for(let n=0;n<14;n++){const i=L[RI(0,L.length-1)];if(wantIron&&o[i]!=3&&n<8)continue;const q=tcen(i),d=Math.hypot(q.x-v.x,q.y-v.y);if(d<bd&&!wlThreat(q.x,q.y,260)){bd=d;best=i}}
 if(best==null)return;const sp=standNear(best,v);if(!sp)return;v.tg={k:'ore',i:best};v.wp=rt(v,[sp]);if(!v.wp.length&&Math.hypot(sp.x-v.x,sp.y-v.y)>8)v.tg=null};
const vaX=vArrive;vArrive=function(v){const tg=v.tg;if(tg&&tg.k=='ore'){const q=tcen(tg.i);if(o[tg.i]!=2&&o[tg.i]!=3){v.tg=null;return}faceTo(v,q.x,q.y);v.ac='mine';v.at=R(7,11);v.cs=0;return}vaX(v)};
const vdX=vDone;vDone=function(v){const tg=v.tg;if(!(tg&&tg.k=='ore'))return vdX(v);v.ac='';v.tg=null;v.w=R(1,3);const k=o[tg.i];if(k!=2&&k!=3)return;
 const f=vmul(),q=tcen(tg.i);let n,it;if(k==3){it='iron';n=Math.max(1,Math.round(RI(1,3)*f))}else{it='stone';n=Math.round(RI(2,4)*f)}
 chestInv[it]+=n;PRODS.ore=(PRODS.ore|0)+n;tx_(q.x,q.y-34,'+'+n+' '+(it=='iron'?'besi':'batu'),it=='iron'?'#cfd6e0':'#b8b8c0');
 if(Math.random()<(k==3?.1:.08)){o[tg.i]=0;oh[tg.i]=0;pm(tg.i%N,(tg.i/N)|0);burst(q.x,q.y-10,['#9a9aa2','#6a6a72'],14,90);SF.fall(q.x,q.y)}};
// menampilkan HP & status di panel Desa
const vlP=NP.vl;NP.vl=()=>{let h=vlP();VIL.forEach(v=>{if(v.hp==null)return;h=h.replace('<b>'+v.name+'</b><span>Ahli','<b>'+v.name+'</b><span>❤ '+Math.ceil(v.hp)+'/'+v.mhp+' · Ahli');if(v.ac=='mine')h=h.replace(new RegExp('(<b>'+v.name+'</b><span>[^<]*?)senggang'),'$1menambang');else if(v.hurt)h=h.replace(new RegExp('(<b>'+v.name+'</b><span>[^<]*?)(senggang|sedang di pondok)'),'$1$2 (terluka)')});return h};
// gambar: bar darah NPC + kapak batu penambang
const vp3=vilPush;vilPush=function(L){vp3(L);VIL.forEach(v=>{if(v.st=='in')return;
 if(v.hp!=null&&(v.hp<v.mhp-.5))L.push({y:v.y+.1,f:()=>{const w=30,r=Math.max(0,v.hp/v.mhp);cx.fillStyle='rgba(0,0,0,.65)';cx.fillRect(v.x-w/2-1,v.y-46,w+2,5);cx.fillStyle=r>.5?'#4ac05a':r>.25?'#e0b030':'#d33';cx.fillRect(v.x-w/2,v.y-45,w*r,3)}});
 if(v.ac=='mine')L.push({y:v.y+.2,f:()=>{const s=v.d==2?-1:1;cx.save();cx.translate(v.x+s*9,v.y-20);cx.rotate(s*(Math.sin(t*12)*.9-.2));cx.fillStyle='#7a5230';cx.fillRect(-1,-13,2,15);cx.fillStyle='#b8bcc4';cx.fillRect(-7,-15,14,3);cx.fillRect(-7,-15,3,5);cx.restore()}})})};

// ---------- zombie juga menyerang NPC ----------
const upZ=update;update=function(dt){
 const sn=started?en.map(e=>[e,e.x,e.y]):null;upZ(dt);
 if(!sn||p.dead||PZ.has($$('pan').dataset.m)||DLG||IN||sleeping>0||(typeof CINBUSY!='undefined'&&CINBUSY))return;
 const nt=night();
 sn.forEach(([e,ox,oy])=>{if(e.hp<=0||!(e.sp>0)||en.indexOf(e)<0)return;
  const dp=Math.hypot(p.x-e.x,p.y-e.y),ag=(e.kind=='r'?330:230)*(nt?1.4:1);if(dp<30*e.sc)return;
  let V=null,bd=Math.min(ag,dp);VIL.forEach(v=>{if(v.st=='in'||v.st=='travel'||!(v.hp>0))return;const d=Math.hypot(v.x-e.x,v.y-e.y);if(d<bd){bd=d;V=v}});
  if(!V)return;
  e.x=ox;e.y=oy;const dx=V.x-e.x,dy=V.y-e.y,dl=Math.hypot(dx,dy)||1;
  if(dl>26*e.sc){const s_=e.sp*dt;mv(e,dx/dl*s_,dy/dl*s_,7*e.sc);e.ph+=e.sp*dt*.1;e.d=Math.abs(dx)>Math.abs(dy)?(dx<0?2:3):(dy<0?1:0)}
  else if(e.cd<=0){e.cd=1;e.at=.001;e.pend=0;e.d=Math.abs(dx)>Math.abs(dy)?(dx<0?2:3):(dy<0?1:0);hurtV(V,e.dm||8,e,18)}})};
window.wlThreatNear=(x,y,r)=>!!wlThreat(x,y,r);

// =====================================================================
// EMBER: harus dipasang di hotbar, garis air, dipegang pemain, animasi isi & siram
// =====================================================================
const BK={a:null,t:0,dur:1,tx:0,ty:0,hold:false,disp:0,lastSel:0};
window.bkt=()=>!!(inv.bucket&&qs.includes('bucket'));
window.bkHold=()=>BK.hold&&window.bkt();
window.bkBar=()=>{const w=Math.max(0,Math.min(6,BK.disp));return'<span class="du wt"><i style="width:'+(w/6*100).toFixed(1)+'%"></i></span>'};
BK.disp=FST.wat||0;
const uqB=window.useQ;window.useQ=i=>{if(qs[i]=='bucket'){BK.hold=!BK.hold;msg('🪣 Ember '+(BK.hold?'dipegang':'disimpan')+' · air '+FST.wat+'/6\nIsi di air atau sumur, siram tanaman dengan E',2200);return}uqB(i)};
// animasi dipicu dari perubahan air ember setelah E ditekan
const itB=interact;interact=function(){if(!started||p.dead||sleeping){return itB()}
 const w0=FST.wat,fr=front(),pj=facedOf(k=>k==23),wj=facedOf(k=>k==29),pt=pj>=0?tcen(pj):wj>=0?tcen(wj):{x:fr[0],y:fr[1]};
 itB();
 if(window.bkt()&&FST.wat>w0){BK.a='fill';BK.t=0;BK.dur=1.15;BK.tx=pt.x;BK.ty=pt.y;BK.hold=true}
 else if(window.bkt()&&FST.wat<w0){BK.a='water';BK.t=0;BK.dur=1.3;BK.tx=pt.x;BK.ty=pt.y;BK.hold=true}};
const upB=update;update=function(dt){
 let sv=null;if(BK.a){sv={};['w','a','s','d','arrowup','arrowdown','arrowleft','arrowright'].forEach(k=>{sv[k]=keys[k];keys[k]=0})}
 upB(dt);if(sv)for(const k in sv)keys[k]=sv[k];
 if(!started)return;
 if(BK.a){BK.t+=dt;if(BK.a=='water'&&BK.t>.35&&BK.t<1.05&&Math.random()<dt*22)fx(BK.tx+R(-8,8),BK.ty+R(-4,6),'#8cf',2);if(BK.a=='fill'&&Math.random()<dt*10)fx(BK.tx+R(-10,10),BK.ty+R(-3,3),'#cdf',1);if(BK.t>=BK.dur)BK.a=null}
 if(BK.lastSel!==sel){BK.lastSel=sel;BK.hold=false}
 if(!window.bkt())BK.hold=false;
 BK.disp+=(FST.wat-BK.disp)*Math.min(1,dt*(BK.a=='fill'?2.2:4))};
// gambar ember di tangan pemain
function drawBucketHand(){const d=p.d,s=d==2?-1:1,hx=[[8,-15],[-8,-17],[-9,-15],[9,-15]][d];let ox=hx[0],oy=hx[1],rot=0,pr=BK.a?Math.min(1,BK.t/BK.dur):0;
 if(BK.a=='fill'){const dip=Math.sin(Math.PI*pr);ox+=DX[d]*dip*15;oy+=DY[d]*dip*9+dip*7;rot=s*dip*.45}
 else if(BK.a=='water'){const tl=pr<.25?pr/.25:pr<.85?1:(1-pr)/.15;ox+=DX[d]*tl*8;oy+=DY[d]*tl*5;rot=(d>=2?s:1)*tl*(d>=2?1.25:.5)}
 else oy+=Math.sin(t*3)*.6;
 const wat=Math.max(0,Math.min(1,BK.disp/6));
 if(BK.a=='fill'&&pr>.2&&pr<.9){const r=(pr*3)%1;cx.strokeStyle='rgba(170,220,255,'+(.8-r*.7)+')';cx.lineWidth=1;cx.beginPath();cx.ellipse(BK.tx,BK.ty+2,4+r*12,1.5+r*4,0,0,7);cx.stroke()}
 cx.save();cx.translate(Math.round(p.x+ox),Math.round(p.y+oy));cx.rotate(rot);
 cx.strokeStyle='#4a525e';cx.lineWidth=1.2;cx.beginPath();cx.arc(0,-6,5,Math.PI,0);cx.stroke();
 cx.fillStyle='#8a92a0';cx.beginPath();cx.moveTo(-5,-6);cx.lineTo(5,-6);cx.lineTo(3.8,3);cx.lineTo(-3.8,3);cx.closePath();cx.fill();
 cx.fillStyle='#6a727e';cx.fillRect(-4.6,-2,9.2,1.4);cx.fillStyle='#b4bcc8';cx.fillRect(-5.5,-7,11,2);
 if(wat>0&&!(BK.a=='water'&&pr>.25&&pr<.85&&FST.wat<=0)){cx.fillStyle='#58b8ff';cx.fillRect(-4.3,-6.2+(1-wat)*4.4,8.6,1.6+wat*2)}
 cx.restore();
 if(BK.a=='water'&&pr>.22&&pr<.88){const lx=p.x+ox+DX[d]*(d>=2?6:2),ly=p.y+oy-4,ex=BK.tx,ey=BK.ty+4;for(let i=0;i<10;i++){const f=((i/10)+t*3)%1,x=lx+(ex-lx)*f,y=ly+(ey-ly)*f+Math.sin(Math.PI*f)*-5+f*f*8;cx.fillStyle='rgba(130,210,255,'+(.95-f*.35)+')';cx.fillRect(Math.round(x),Math.round(y),2,3)}
  cx.strokeStyle='rgba(170,225,255,.7)';cx.lineWidth=1;const r=(t*4)%1;cx.beginPath();cx.ellipse(ex,ey+2,3+r*9,1+r*3,0,0,7);cx.stroke()}}
const vpB=vilPush;vilPush=function(L){vpB(L);if(started&&!p.dead&&(BK.a||window.bkHold()))L.push({y:p.y+(p.d==1?-.5:.5),f:drawBucketHand})};
window.BK=BK;

window.XPL={S2,wl,XS,SP,dsOf,discover,seasonI,K,mkWl,useSO,nearSO,lootSO,wlThreat,hurtV};
})();

let last=0,fr=0;function loop(ts){requestAnimationFrame(loop);const dt=Math.min(.05,(ts-last)/1000||0);last=ts;if(started)update(dt);render();if(++fr%4==0)hud()}requestAnimationFrame(loop);

/* ===== Ikon item gambar manual ===== */
// icons.js — ikon item buatan sendiri (pixel/vektor, tanpa emoji), mengikuti bentuk sprite di dalam game.
// Dimuat setelah script.js. Mengganti emoji item di semua tempat: panel HTML, toast, hotbar, dan teks canvas.
(function(){try{
const SZ=64,PI2=Math.PI*2;
const mkI=f=>{const c=document.createElement('canvas');c.width=c.height=SZ;const x=c.getContext('2d');x.scale(2,2);x.lineJoin='round';x.lineCap='round';f(x);return c};
const lin=(x,x0,y0,x1,y1,st)=>{const g=x.createLinearGradient(x0,y0,x1,y1);st.forEach(([o,c])=>g.addColorStop(o,c));return g};
const rad=(x,a,b,r0,r1,st)=>{const g=x.createRadialGradient(a,b,r0,a,b,r1);st.forEach(([o,c])=>g.addColorStop(o,c));return g};
const S=(c,f)=>v9s(c,f);
const shd=(x,rx)=>{x.fillStyle='rgba(0,0,0,.28)';x.beginPath();x.ellipse(16,28.6,rx||11,2.8,0,0,PI2);x.fill()};
const poly=(x,p,f,s,lw)=>{x.beginPath();p.forEach(([a,b],i)=>i?x.lineTo(a,b):x.moveTo(a,b));x.closePath();if(f){x.fillStyle=f;x.fill()}if(s){x.strokeStyle=s;x.lineWidth=lw||.8;x.stroke()}};
const ell=(x,a,b,rx,ry,f,rot,s,lw)=>{x.beginPath();x.ellipse(a,b,rx,ry,rot||0,0,PI2);if(f){x.fillStyle=f;x.fill()}if(s){x.strokeStyle=s;x.lineWidth=lw||.8;x.stroke()}};
const rr=(x,a,b,w,h,r,f,s,lw)=>{x.beginPath();x.moveTo(a+r,b);x.arcTo(a+w,b,a+w,b+h,r);x.arcTo(a+w,b+h,a,b+h,r);x.arcTo(a,b+h,a,b,r);x.arcTo(a,b,a+w,b,r);x.closePath();if(f){x.fillStyle=f;x.fill()}if(s){x.strokeStyle=s;x.lineWidth=lw||.8;x.stroke()}};
const line=(x,pts,c,lw)=>{x.strokeStyle=c;x.lineWidth=lw;x.beginPath();pts.forEach(([a,b],i)=>i?x.lineTo(a,b):x.moveTo(a,b));x.stroke()};
const star=(x,a,b,R,r,n,f,s)=>{const p=[];for(let i=0;i<n*2;i++){const q=i%2?r:R,an=-Math.PI/2+i*Math.PI/n;p.push([a+Math.cos(an)*q,b+Math.sin(an)*q])}poly(x,p,f,s)};
const fit=(x,src,box,cy)=>{if(!src)return;box=box||30;cy=cy==null?16:cy;const s=Math.min(1,box/Math.max(src.width,src.height)),w=src.width*s,h=src.height*s;x.imageSmoothingEnabled=s<1;x.drawImage(src,16-w/2,cy-h/2,w,h);x.imageSmoothingEnabled=true};

// salinan bentuk ikon senjata di hotbar (sama persis dengan yang dipegang karakter)
function wCan(wp){const S_=56,c=document.createElement('canvas');c.width=c.height=S_;const g_=c.getContext('2d');g_.imageSmoothingEnabled=false;const sk='#e0ac82',R_=(col,a,b,w,h)=>{g_.fillStyle=col;g_.fillRect(a,b,w,h)};g_.translate(S_/2,S_/2);
 const maxX=wp.a?21:11+wp.l,k=wp.a?1.9:Math.min(1.9,34/(maxX+1));g_.rotate(-Math.PI/4);g_.scale(k,k);g_.translate(-(maxX-1)/2,0);
 R_(sk,-1,-2,9,4);if(wp.a){R_('#6b4423',6,-1,12,3);R_(wp.c,14,-5,7,9)}else{R_('#5a3a1c',7,-1,3,3);R_('#aaa',9,-3,2,7);R_(wp.c,11,-2,wp.l,4)}return c}

const D={};
// ---------- bahan ----------
const logI=(b1,b2,cap,ring)=>x=>{shd(x,12);
 const L=(x0,y,w,h)=>{x.fillStyle=lin(x,0,y,0,y+h,[[0,S(b1,.2)],[.5,b1],[1,b2]]);x.fillRect(x0+3,y,w-3,h);
  x.strokeStyle='rgba(0,0,0,.28)';x.lineWidth=.7;for(let i=0;i<3;i++){const yy=y+h*(.25+i*.25);x.beginPath();x.moveTo(x0+5,yy);x.lineTo(x0+w-1,yy);x.stroke()}
  ell(x,x0+w,y+h/2,2.2,h/2,b2);ell(x,x0+3,y+h/2,3.2,h/2,cap);
  x.strokeStyle=ring;x.lineWidth=.8;x.beginPath();x.ellipse(x0+3,y+h/2,2,h/2-1.8,0,0,PI2);x.stroke();x.beginPath();x.ellipse(x0+3,y+h/2,.8,1.2,0,0,PI2);x.stroke()};
 L(3,17,22,9);L(6,8,19,8.5)};
D.wood=logI('#5a3a1c','#3a2410','#d9b27a','#a9743e');
D.dwood=logI('#2e1e2e','#1a1020','#6a8a7a','#39594a');
D.stone=x=>fit(x,SPR[2][0],30);
D.iron=x=>fit(x,SPR[3][0],30);
D.fiber=x=>fit(x,SPR[5][0],30);
D.cact=x=>fit(x,cactus,30);
D.spore=x=>fit(x,gshroom,30);
D.ember=x=>fit(x,redc(),30);
const crys=(x,list,glow)=>{shd(x,10);list.forEach(([a,b,w,h,c1,c2])=>{if(glow){x.save();x.shadowColor=glow;x.shadowBlur=5}poly(x,[[a-w/2,b],[a-w*.3,b-h*.7],[a,b-h],[a+w*.3,b-h*.7],[a+w/2,b]],c1);if(glow)x.restore();poly(x,[[a-w/2,b],[a-w*.3,b-h*.7],[a,b-h],[a,b]],c2);x.strokeStyle='rgba(255,255,255,.55)';x.lineWidth=.6;x.beginPath();x.moveTo(a-w*.3,b-h*.7);x.lineTo(a,b-h);x.stroke()})};
D.frost=x=>crys(x,[[9,27,7,13,'#8fd0f0','#e8f8ff'],[22.5,27,7,15,'#8fd0f0','#e8f8ff'],[15.5,28,9,22,'#bfeaff','#ffffff']],'#bfeaff');
D.shard=x=>crys(x,[[9,27,6,12,'#7a3ad0','#b070ff'],[22.5,27,6,14,'#7a3ad0','#b070ff'],[15.5,28,9,22,'#9a5af0','#e0c0ff']],'#b070ff');
D.gcrys=x=>{const K_=window.XPL&&window.XPL.K;if(K_&&SPR[K_.crys])fit(x,SPR[K_.crys][0],30);else crys(x,[[9,27,6,14,'#38c8d8','#8af0ff'],[16,28,7,24,'#5a8af0','#a8c4ff'],[23,27,6,16,'#9a5af0','#d0a8ff']],'#8af0ff')};
D.berry=x=>{shd(x,10);
 poly(x,[[16,8],[11,3.5],[9,7],[13,9]],'#2f7d2a');poly(x,[[16,8],[21,4],[23,8],[18,9.5]],'#3f9a38');
 [[16,11.5,6],[10.5,19,6],[21.5,19,6]].forEach(([a,b,r])=>{ell(x,a,b,r,r,'#a8162a');x.fillStyle=rad(x,a-r*.3,b-r*.35,.5,r,[[0,'#ff7a86'],[.6,'#ef3a4c'],[1,'#b01c30']]);x.beginPath();x.arc(a-.3,b-.4,r*.9,0,PI2);x.fill();x.fillStyle='rgba(255,255,255,.9)';x.fillRect(a-2.4,b-2.8,1.8,1.8)})};
const drum=(m1,m2,m3,cooked)=>x=>{shd(x,11);
 line(x,[[14,18],[26,6.5]],'#f0e8d0',3.2);ell(x,26.8,5.2,2.4,2.4,'#f0e8d0');ell(x,29,7.6,2.2,2.2,'#f0e8d0');
 x.save();x.translate(12.5,19);x.rotate(-.7);
 x.fillStyle=rad(x,-2,-3,1,10,[[0,m3],[.5,m1],[1,m2]]);x.beginPath();x.ellipse(0,0,9.5,7.4,0,0,PI2);x.fill();x.strokeStyle=S(m2,-.3);x.lineWidth=.9;x.stroke();
 if(cooked){x.strokeStyle='rgba(60,28,10,.7)';x.lineWidth=1;for(let i=-1;i<=1;i++){x.beginPath();x.moveTo(-6+i*3,-5);x.lineTo(-2+i*3,5);x.stroke()}x.fillStyle='rgba(255,230,160,.5)';x.beginPath();x.ellipse(-2,-3,4,1.6,0,0,PI2);x.fill()}
 else{x.strokeStyle='rgba(255,215,215,.75)';x.lineWidth=1.1;x.beginPath();x.moveTo(-5,-1);x.quadraticCurveTo(-1,-4,3,-1);x.moveTo(-4,3);x.quadraticCurveTo(0,1,4,4);x.stroke();x.fillStyle='rgba(255,255,255,.35)';x.beginPath();x.ellipse(-3,-4,3,1.3,0,0,PI2);x.fill()}
 x.restore()};
D.meat=drum('#c84a4a','#8a2626','#e87878',0);
D.cooked=drum('#b8702e','#6a3a14','#e0a050',1);
D.med=x=>{shd(x,10);ell(x,15,17,10,10,'#e9dfc4');x.strokeStyle='#bfb392';x.lineWidth=.8;[8,6,4].forEach(r=>{x.beginPath();x.arc(15,17,r,0,PI2);x.stroke()});ell(x,15,17,2,2,'#7a6a48');ell(x,12,12.5,5,2,'rgba(255,255,255,.45)',-.5);
 rr(x,17,23,12,5,1,'#f4ecd8','#bfb392');rr(x,19,6,10,10,1.5,'#fff','#c8c0a8');x.fillStyle='#d83a3a';x.fillRect(23,8,2,6);x.fillRect(21,10,6,2)};
D.venom=x=>{shd(x,10);x.fillStyle=lin(x,0,8,0,28,[[0,'#b8e870'],[.5,'#8ac05a'],[1,'#4f7a26']]);x.beginPath();x.moveTo(5,26);x.bezierCurveTo(3,16,10,13,12,8);x.bezierCurveTo(14,4,18,4,20,8);x.bezierCurveTo(23,13,29,16,27,26);x.bezierCurveTo(22,29,10,29,5,26);x.closePath();x.fill();x.strokeStyle='#3a5a1c';x.lineWidth=.9;x.stroke();
 ell(x,12,13,2.8,4.5,'rgba(255,255,255,.5)',.3);[[19,19,2.2],[14,22,1.6],[22,14,1.2]].forEach(([a,b,r])=>{ell(x,a,b,r,r,'rgba(30,70,10,.55)');ell(x,a-.5,b-.5,r*.4,r*.4,'rgba(255,255,255,.6)')})};
D.moss=x=>{shd(x,11);[[9,23,9,5,'#4f7a32'],[21,22,9,5.5,'#4f7a32'],[15.5,18,11,7,'#5f9a38']].forEach(([a,b,rx,ry,c])=>ell(x,a,b,rx,ry,c));
 x.strokeStyle='#86c25a';x.lineWidth=1;for(let i=0;i<12;i++){const a=7+i*1.8,b=22-(i%3)*3;x.beginPath();x.moveTo(a,b+3);x.quadraticCurveTo(a+(i%2?1.5:-1.5),b,a+(i%2?.6:-.6),b-3.5);x.stroke()}
 x.fillStyle='#a8dc78';[[11,15],[20,13],[16,17]].forEach(([a,b])=>x.fillRect(a,b,1.4,1.4))};
const potion=(liq,glow,label)=>x=>{shd(x,9);
 x.save();if(glow){x.shadowColor=glow;x.shadowBlur=6}
 x.fillStyle=lin(x,0,12,0,28,[[0,S(liq,.3)],[1,liq]]);x.beginPath();x.moveTo(12,12);x.lineTo(7,21);x.quadraticCurveTo(6,28,12,28);x.lineTo(20,28);x.quadraticCurveTo(26,28,25,21);x.lineTo(20,12);x.closePath();x.fill();x.restore();
 x.strokeStyle='rgba(255,255,255,.75)';x.lineWidth=1;x.stroke();
 rr(x,13,5,6,8,1,'#d8e6ee','#8aa0ac');rr(x,12.4,3,7.2,3.4,1,'#a9743e','#5a3a1c');
 x.fillStyle='rgba(255,255,255,.45)';x.fillRect(9.5,20,1.6,5);
 rr(x,11,19,10,6,1,'#f4ead0');x.fillStyle=label;x.fillRect(13,21,6,2)};
D.cure=potion('#6aae3a','#99ff99','#3a8a2a');
D.cureL=potion('#17c8a8','#48f0c8','#0b7a68');
D.petal=x=>{shd(x,9);[[-.9,'#dc78a2'],[.9,'#dc78a2'],[0,'#f4a8c6']].forEach(([r,c])=>{x.save();x.translate(16,22);x.rotate(r);x.fillStyle=lin(x,0,-18,0,0,[[0,'#ffe0ec'],[.6,c],[1,S(c,-.3)]]);x.beginPath();x.moveTo(0,0);x.bezierCurveTo(-9,-6,-7,-17,0,-19);x.bezierCurveTo(7,-17,9,-6,0,0);x.fill();x.strokeStyle='rgba(120,30,70,.4)';x.lineWidth=.7;x.stroke();x.restore()});ell(x,16,22,1.6,1.6,'#ffd24a')};
D.leafg=x=>{shd(x,9);x.save();x.translate(16,16);x.rotate(.5);x.fillStyle=lin(x,0,-13,0,13,[[0,'#f6c860'],[.5,'#dc8a2c'],[1,'#a8441a']]);x.beginPath();x.moveTo(0,-14);x.bezierCurveTo(10,-8,10,6,0,14);x.bezierCurveTo(-10,6,-10,-8,0,-14);x.fill();x.strokeStyle='#7a2c10';x.lineWidth=.9;x.stroke();
 line(x,[[0,-12],[0,17]],'#7a2c10',1);[-6,-1,4].forEach(y=>{line(x,[[0,y],[5,y-3]],'rgba(122,44,16,.8)',.7);line(x,[[0,y],[-5,y-3]],'rgba(122,44,16,.8)',.7)});x.restore()};
D.pass=x=>{shd(x,11);x.save();x.translate(16,16);x.rotate(-.2);rr(x,-12,-8,24,17,2,lin(x,0,-8,0,9,[[0,'#f0f3f6'],[1,'#c4ccd4']]),'#7a838d',1);
 x.fillStyle='#b02020';x.fillRect(-11,-7,22,4.5);poly(x,[[-9,-3.4],[-7,-6.4],[-5,-3.4]],'#fff');
 rr(x,-10,-1,7,7,1,'#2a323c');ell(x,-6.5,1.6,1.4,1.4,'#c8a080');x.fillStyle='#7a838d';x.fillRect(-1,0,9,1.2);x.fillRect(-1,3,6,1.2);rr(x,6,3,4,3.6,.6,'#d8b020');x.restore()};
// ---------- bibit ----------
const seedI=c=>x=>{shd(x,10);
 x.fillStyle=lin(x,5,10,27,29,[[0,'#d0a050'],[1,'#7a4a26']]);x.beginPath();x.moveTo(10,12);x.quadraticCurveTo(2,19,6,26.5);x.quadraticCurveTo(16,30,26,26.5);x.quadraticCurveTo(30,19,22,12);x.closePath();x.fill();x.strokeStyle='#4a2e14';x.lineWidth=.9;x.stroke();
 line(x,[[16,11],[16,5]],'#3f9a3a',1.2);poly(x,[[16,6.5],[11,4],[13,8.5]],'#5ab84a');poly(x,[[16,6.5],[21,3.5],[19,8.5]],'#5ab84a');
 ell(x,16,12,6.5,2.6,'#e6d29a',0,'#8a6a30',.9);
 rr(x,10,17,12,8,1,'#f4ead0','#a9895a');[[13,21],[16,19.5],[19,21.5]].forEach(([a,b])=>ell(x,a,b,1.7,1.1,c,.5))};
D.sdcar=seedI('#f08a2a');D.sdpot=seedI('#c89a62');D.sdcor=seedI('#f2d84a');D.sdwhe=seedI('#e8c34a');
// ---------- hasil panen ----------
D.carrot=x=>{shd(x,9);x.save();x.translate(16,17);x.rotate(.5);
 [-.5,0,.5].forEach(a=>{x.save();x.rotate(a);poly(x,[[0,-8],[-2.2,-15],[0,-17],[2.2,-15]],'#4aae40','#2f7d2a',.7);x.restore()});
 x.fillStyle=lin(x,-5,0,5,0,[[0,'#f8a24a'],[.6,'#f08a2a'],[1,'#c8601a']]);x.beginPath();x.moveTo(-5,-8);x.quadraticCurveTo(-6,3,0,16);x.quadraticCurveTo(6,3,5,-8);x.closePath();x.fill();x.strokeStyle='#a8501a';x.lineWidth=.8;x.stroke();
 x.strokeStyle='#c8601a';x.lineWidth=.8;[-4,0,4].forEach(y=>{x.beginPath();x.moveTo(-3.2,y);x.lineTo(1,y+1);x.stroke()});x.restore()};
D.potato=x=>{shd(x,11);[[10.5,19,9,6.6,-.3],[21,16,8,6,.35]].forEach(([a,b,rx,ry,r])=>{ell(x,a,b,rx,ry,rad(x,a-2,b-2,1,rx,[[0,'#dbb47a'],[.7,'#b88a52'],[1,'#8a6234']]),r,'#6a4a22',.9);[[-3,-1],[3,1],[0,3]].forEach(([dx,dy])=>ell(x,a+dx,b+dy,.9,.7,'#7a5428'))})};
D.corn=x=>{shd(x,9);x.save();x.translate(16,16);x.rotate(.45);
 x.fillStyle=lin(x,-6,0,6,0,[[0,'#f6e070'],[1,'#e0b020']]);x.beginPath();x.moveTo(-5,-14);x.bezierCurveTo(-8,-6,-7,4,-4,10);x.lineTo(4,10);x.bezierCurveTo(7,4,8,-6,5,-14);x.bezierCurveTo(2,-17,-2,-17,-5,-14);x.fill();x.strokeStyle='#b88a10';x.lineWidth=.7;x.stroke();
 x.strokeStyle='rgba(160,110,10,.55)';x.lineWidth=.6;for(let i=-4;i<=4;i+=2)line(x,[[i,-14],[i*.9,10]],'rgba(160,110,10,.55)',.6);for(let y=-12;y<=8;y+=3)line(x,[[-6,y],[6,y]],'rgba(160,110,10,.55)',.6);
 x.fillStyle='#6aae3a';x.beginPath();x.moveTo(0,11);x.bezierCurveTo(-10,9,-9,-1,-6,-4);x.bezierCurveTo(-5,2,-3,7,0,11);x.fill();x.beginPath();x.moveTo(0,11);x.bezierCurveTo(10,9,9,-1,6,-4);x.bezierCurveTo(5,2,3,7,0,11);x.fill();
 x.strokeStyle='#3f7a22';x.lineWidth=.7;x.beginPath();x.moveTo(0,11);x.lineTo(-5,-1);x.moveTo(0,11);x.lineTo(5,-1);x.stroke();x.restore()};
D.wheat=x=>{shd(x,10);[-.4,-.13,.13,.4].forEach(a=>{x.save();x.translate(16,28);x.rotate(a);line(x,[[0,0],[0,-22]],'#c8a43a',1.1);for(let j=0;j<5;j++)ell(x,j%2?-1.6:1.6,-13-j*2.6,1.7,2.4,'#e8c34a',j%2?-.5:.5,'#a8841a',.5);ell(x,0,-26.5,1.2,2,'#f0d060');x.restore()});rr(x,12,18,8,3,1.4,'#ddc88c','#8a6a30')};
// ---------- ikan mentah ----------
const fishB=(x,c1,c2,c3,o)=>{o=o||{};const ry=o.ry||5.6,rx=o.rx||10;
 poly(x,[[8,16],[1.5,8.5],[3.6,16],[1.5,23.5]],c3,S(c3,-.4),.7);
 poly(x,[[13,16-ry+1],[17,16-ry-4.5],[21,16-ry+1]],c3,S(c3,-.4),.7);
 poly(x,[[14,16+ry-1],[17.5,16+ry+3.2],[20,16+ry-1]],c3,S(c3,-.4),.7);
 ell(x,16.5,16,rx,ry,lin(x,0,16-ry,0,16+ry,[[0,c1],[.55,c2],[1,S(c2,.45)]]),0,S(c1,-.35),.8);
 if(o.st){x.strokeStyle=o.st;x.lineWidth=1;for(let i=0;i<3;i++){x.beginPath();x.moveTo(11+i*3.3,16-ry+1);x.quadraticCurveTo(12+i*3.3,16,11+i*3.3,16+ry-1);x.stroke()}}
 line(x,[[21.5,16-ry+1.6],[20,16],[21.5,16+ry-1.6]],'rgba(0,0,0,.3)',.8);
 ell(x,23.6,14.4,1.7,1.7,'#fff');ell(x,24,14.4,.9,.9,'#111');
 ell(x,14,12.2,5,1.2,'rgba(255,255,255,.4)',-.05)};
D.fishc=x=>{shd(x,10);fishB(x,'#7f93a3','#b9c9d6','#6f8294')};
D.fishr=x=>{shd(x,10);fishB(x,'#2f5fc0','#5aa0ff','#2a4fa0',{ry:7.4,rx:9.6,st:'rgba(20,40,120,.55)'})};
D.fishe=x=>{shd(x,9);poly(x,[[7,16],[2,11],[3.5,16],[2,21]],'#8a4ad0','#5a2a98',.7);
 for(let i=0;i<14;i++){const a=i/14*PI2;line(x,[[17+Math.cos(a)*8,16+Math.sin(a)*8],[17+Math.cos(a)*11.4,16+Math.sin(a)*11.4]],'#5a2a98',1.2)}
 ell(x,17,16,8.4,8.2,rad(x,15,12,1,10,[[0,'#e0b8ff'],[.6,'#c07aff'],[1,'#8a4ad0']]),0,'#5a2a98',.9);
 ell(x,17,20.5,6,3.6,'rgba(255,240,255,.75)');poly(x,[[15,9],[18,5.5],[20.5,9.5]],'#8a4ad0','#5a2a98',.7);
 ell(x,22.5,13,2.4,2.4,'#fff','#222',0,.7);ell(x,22.9,13,1,1,'#111');line(x,[[24,19],[25.5,19.6]],'#5a2a98',1)};
D.fishl=x=>{shd(x,11);poly(x,[[7,16],[1,7],[4,15.5],[1,25]],'#e08a10','#8a5008',.7);poly(x,[[12,11],[16.5,2.5],[21,11.5]],'#ffb020','#8a5008',.8);poly(x,[[15,21],[19,27.5],[22,21]],'#e08a10','#8a5008',.7);
 ell(x,16.5,16.2,10.8,5.6,lin(x,0,10.5,0,22,[[0,'#ffd86a'],[.5,'#ffb020'],[1,'#fff0b0']]),0,'#8a5008',.9);
 line(x,[[21,12],[19.5,16.2],[21,20.4]],'rgba(110,60,0,.45)',.8);ell(x,24,14.6,1.6,1.6,'#fff');ell(x,24.3,14.6,.8,.8,'#111');star(x,12,15,2.8,1,4,'#fff')};
// ---------- ikan masak ----------
const stickF=spice=>x=>{shd(x,11);line(x,[[2,29],[30,3]],'#8a5a2c',1.6);
 x.save();x.translate(16,16);x.rotate(-.55);x.scale(.92,.92);x.translate(-16.5,-16);fishB(x,'#8a4a1c','#c8843a','#6a3612');
 x.strokeStyle='rgba(50,26,10,.7)';x.lineWidth=1.1;for(let i=0;i<4;i++){x.beginPath();x.moveTo(11+i*3.2,11.6);x.lineTo(13+i*3.2,20.4);x.stroke()}
 if(spice)[[12,14],[17,17],[21,13],[15,19],[19,15]].forEach(([a,b],i)=>ell(x,a,b,.9,.9,i%2?'#d83a2a':'#5ab84a'));
 x.restore()};
D.cfc=stickF(0);D.cfr=stickF(1);
D.cfe=x=>{shd(x,12);ell(x,16,19,13,7,lin(x,0,12,0,26,[[0,'#ffffff'],[1,'#d4d4dc']]),0,'#a8a8b4',.9);ell(x,16,19,9.5,5,'#e4e4ea');
 x.save();x.translate(16,17.5);x.scale(.62,.62);x.translate(-16.5,-16);fishB(x,'#8a4a1c','#d89a4a','#6a3612');x.strokeStyle='rgba(50,26,10,.7)';x.lineWidth=1.2;for(let i=0;i<4;i++){x.beginPath();x.moveTo(11+i*3.2,11.6);x.lineTo(13+i*3.2,20.4);x.stroke()}x.restore();
 x.fillStyle='#ffe066';x.beginPath();x.arc(25,22.5,3.6,Math.PI,0);x.closePath();x.fill();x.strokeStyle='#b8a020';x.lineWidth=.7;x.stroke();line(x,[[25,22.5],[25,19]],'#b8a020',.6);poly(x,[[5,21],[9,18.5],[9,23]],'#5ab84a')};
D.cfl=x=>{shd(x,12);
 x.strokeStyle='rgba(255,255,255,.75)';x.lineWidth=1.2;[10,16,22].forEach((a,i)=>{x.beginPath();x.moveTo(a,10);x.quadraticCurveTo(a-3,6,a,3+i);x.stroke()});
 x.fillStyle=lin(x,0,13,0,29,[[0,'#b07a3a'],[1,'#5a3a1c']]);x.beginPath();x.moveTo(3,14);x.bezierCurveTo(3,26,10,29,16,29);x.bezierCurveTo(22,29,29,26,29,14);x.closePath();x.fill();x.strokeStyle='#3a2410';x.lineWidth=.9;x.stroke();
 ell(x,16,14,13,3.8,'#ffd24a','#b8861e',0,1);ell(x,16,14.3,10.6,2.8,'#f08a2a');
 x.save();x.translate(16,13.4);x.scale(.5,.5);x.translate(-16.5,-16);fishB(x,'#c8643a','#f0a060','#a8441a');x.restore();
 x.fillStyle='#ffd24a';x.fillRect(8,22,16,1.6);star(x,24.5,13.5,2.4,1,5,'#fff0a0')};
// ---------- olahan ----------
D.ccar=x=>{shd(x,11);x.strokeStyle='rgba(255,255,255,.7)';x.lineWidth=1.1;[11,17,22].forEach((a,i)=>{x.beginPath();x.moveTo(a,10);x.quadraticCurveTo(a-3,6,a,3+i);x.stroke()});
 x.fillStyle=lin(x,0,13,0,29,[[0,'#a9743e'],[1,'#5a3a1c']]);x.beginPath();x.moveTo(4,14);x.bezierCurveTo(4,26,10,29,16,29);x.bezierCurveTo(22,29,28,26,28,14);x.closePath();x.fill();x.strokeStyle='#3a2410';x.lineWidth=.9;x.stroke();
 ell(x,16,14,12,3.6,'#c89458','#7a4a26',0,.9);ell(x,16,14.3,10,2.7,'#f08a2a');[[11,14,1.5],[16,15,1.5],[21,14,1.5],[13.5,13.2,1.1],[18.5,13.4,1.1]].forEach(([a,b,r])=>ell(x,a,b,r,r*.6,'#ffb040','#c8601a',0,.4));poly(x,[[15,12],[17.5,11.5],[16.5,13.8]],'#5ab84a')};
D.cpot=x=>{shd(x,11);x.strokeStyle='rgba(255,255,255,.7)';x.lineWidth=1.1;[12,17,21].forEach((a,i)=>{x.beginPath();x.moveTo(a,11);x.quadraticCurveTo(a-3,7,a,4+i);x.stroke()});
 ell(x,16,20,11,7.6,rad(x,13,17,1,11,[[0,'#d8a868'],[.7,'#a8783e'],[1,'#6a4a22']]),0,'#4a3012',.9);
 ell(x,16,17.5,7.8,3.8,'#f6e8a0','#c8a840',0,.8);rr(x,13.5,15.6,5,3,1,'#ffd24a');line(x,[[10,22],[13,24]],'#5a3a12',.8);line(x,[[20,23],[23,21]],'#5a3a12',.8)};
D.ccor=x=>{shd(x,11);line(x,[[3,27],[29,5]],'#8a5a2c',1.6);x.save();x.translate(16,16);x.rotate(-.75);
 rr(x,-13,-4.6,26,9.2,4.4,lin(x,0,-4.6,0,4.6,[[0,'#f8e060'],[1,'#d8a820']]),'#8a6a10',.9);
 for(let i=-11;i<=11;i+=3)line(x,[[i,-4.4],[i,4.4]],'rgba(160,110,10,.5)',.5);for(let y=-2.5;y<=3;y+=2.5)line(x,[[-12,y],[12,y]],'rgba(160,110,10,.5)',.5);
 x.fillStyle='rgba(90,48,14,.75)';[[-8,-3],[-3,1],[2,-2.5],[6,2],[10,-1],[-5,3]].forEach(([a,b])=>x.fillRect(a,b,2.2,1.4));x.restore()};
D.bread=x=>{shd(x,12);x.fillStyle=lin(x,0,6,0,27,[[0,'#e8aa56'],[.5,'#c8893a'],[1,'#8a5a22']]);x.beginPath();x.moveTo(4,20);x.bezierCurveTo(1,12,7,6,16,6);x.bezierCurveTo(25,6,31,12,28,20);x.bezierCurveTo(28,25,24,27,16,27);x.bezierCurveTo(8,27,4,25,4,20);x.fill();x.strokeStyle='#6a3e12';x.lineWidth=.9;x.stroke();
 x.strokeStyle='#f6dca0';x.lineWidth=1.8;[[9,12,11,18],[15,10,17,17],[21,11,22,18]].forEach(([a,b,c,d])=>{x.beginPath();x.moveTo(a,b);x.quadraticCurveTo(a+2.5,(b+d)/2,c,d);x.stroke()});ell(x,11,10,5,1.6,'rgba(255,240,200,.4)',-.4)};
// ---------- alat & lainnya ----------
D.coin=x=>{shd(x,9);ell(x,16,16,11,11,rad(x,13,12,1,13,[[0,'#fff6b0'],[.55,'#ffd24a'],[1,'#c8901a']]),0,'#8a5a10',1);ell(x,16,16,8,8,0,0,'#b8861e',1);star(x,16,16,5,2.2,5,'#f2b82a','#b8861e');x.strokeStyle='rgba(255,255,255,.7)';x.lineWidth=1.2;x.beginPath();x.arc(16,16,9.6,3.6,4.7);x.stroke()};
D.fishrod=x=>{shd(x,10);line(x,[[4,28],[26,5]],'#3e2610',3.2);line(x,[[4,28],[26,5]],'#b27c40',1.9);line(x,[[4,28],[26,5]],'rgba(255,235,190,.5)',.5);
 ell(x,10.5,22.4,3.4,3.4,'#8a929e',0,'#4a525e',1);ell(x,10.5,22.4,1,1,'#4a525e');[[15,16.8],[20,11]].forEach(([a,b])=>ell(x,a,b,1.1,1.1,0,0,'#4a525e',.8));
 x.strokeStyle='rgba(255,255,255,.85)';x.lineWidth=.7;x.beginPath();x.moveTo(26,5);x.quadraticCurveTo(30,12,26.5,20);x.stroke();
 ell(x,26.5,22.5,2.9,3,'#fff');x.fillStyle='#e23';x.beginPath();x.arc(26.5,22.5,2.9,Math.PI,0);x.closePath();x.fill()};
D.bucket=x=>{shd(x,9);x.save();x.translate(16,20);x.scale(1.7,1.7);
 x.strokeStyle='#4a525e';x.lineWidth=1.2;x.beginPath();x.arc(0,-6,5,Math.PI,0);x.stroke();
 x.fillStyle='#8a92a0';x.beginPath();x.moveTo(-5,-6);x.lineTo(5,-6);x.lineTo(3.8,3);x.lineTo(-3.8,3);x.closePath();x.fill();
 x.fillStyle='#6a727e';x.fillRect(-4.6,-2,9.2,1.4);x.fillStyle='#b4bcc8';x.fillRect(-5.5,-7,11,2);x.fillStyle='#58b8ff';x.fillRect(-4.3,-5.2,8.6,3.4);x.restore()};
D.pelt=x=>{shd(x,12);poly(x,[[9,5],[15,8],[17,8],[23,5],[28,10],[25,15],[29,21],[24,27],[19,23],[13,23],[8,27],[3,21],[7,15],[4,10]],lin(x,4,5,28,27,[[0,'#8a6038'],[.5,'#7a5535'],[1,'#4e3220']]),'#3b2616',1);
 line(x,[[16,8],[16,23]],'rgba(40,24,12,.55)',.8);x.fillStyle='rgba(255,230,190,.3)';[[10,10],[22,10],[11,19],[21,19],[16,13]].forEach(([a,b])=>x.fillRect(a,b,1.6,1.6));
 x.strokeStyle='rgba(255,230,190,.45)';x.lineWidth=.8;x.setLineDash([1.4,1.4]);x.beginPath();x.moveTo(8,12);x.lineTo(12,21);x.moveTo(24,12);x.lineTo(20,21);x.stroke();x.setLineDash([])};
D.fang=x=>{shd(x,10);x.fillStyle=lin(x,6,6,26,26,[[0,'#fffbe8'],[1,'#cfc6a4']]);
 x.beginPath();x.moveTo(7,5);x.bezierCurveTo(21,3,28,14,24,28);x.bezierCurveTo(21,20,15,15,7,14);x.closePath();x.fill();x.strokeStyle='#8a826a';x.lineWidth=.9;x.stroke();ell(x,8,9.5,2.6,4.6,'#b8b098','#8a826a');
 x.beginPath();x.moveTo(4,19);x.bezierCurveTo(11,19,14,23,13,29);x.bezierCurveTo(10,25,7,24,4,24);x.closePath();x.fill();x.stroke()};
D.sting=x=>{shd(x,10);[[7,26,3.8],[9.5,20.5,3.5],[13.5,16,3.1],[18.5,13,2.7],[22.5,9.5,2.3]].forEach(([a,b,r])=>{ell(x,a,b,r,r,rad(x,a-r*.3,b-r*.3,.5,r,[[0,'#e0a858'],[1,'#a86a28']]),0,'#6a4010',.8);line(x,[[a-r*.7,b+r*.3],[a+r*.7,b+r*.3]],'rgba(80,40,8,.5)',.5)});
 poly(x,[[22.5,7.8],[28,2.5],[25.5,10]],'#e03a2a','#8a1a10',.7);ell(x,21.8,8.4,.9,.9,'rgba(255,255,255,.6)')};
D.chip=x=>{shd(x,10);x.save();x.translate(16,16);x.rotate(-.18);rr(x,-10,-12,20,24,2,lin(x,0,-12,0,12,[[0,'#2a9a62'],[1,'#146a42']]),'#0a3a24',1);
 for(let i=0;i<5;i++){x.fillStyle='#e0b830';x.fillRect(-12,-9+i*4.4,3,1.8);x.fillRect(9,-9+i*4.4,3,1.8)}
 rr(x,-5,-6,10,10,1,'#202428','#000',.6);x.fillStyle='#8a929e';x.fillRect(-3.4,-4.4,2,1);
 line(x,[[-8,8],[-2,8],[0,10],[8,10]],'#7ad8a0',.8);line(x,[[-8,-10],[-6,-8]],'#7ad8a0',.8);x.fillStyle='#d8b020';x.fillRect(-8,5,2,2);x.fillRect(5,6.5,2,2);x.restore()};
D.lens=x=>{shd(x,10);ell(x,16,16,11.5,11.5,lin(x,5,5,27,27,[[0,'#ffe9a8'],[.5,'#b8861e'],[1,'#6a4a10']]),0,'#3a2808',1);ell(x,16,16,8.6,8.6,rad(x,13,12,1,9,[[0,'#bfe4ff'],[.5,'#5a8fc0'],[1,'#1f3a55']]),0,'#2a323c',1);
 ell(x,13,12.5,3.2,1.8,'rgba(255,255,255,.55)',-.6);x.strokeStyle='rgba(255,255,255,.35)';x.lineWidth=1;x.beginPath();x.arc(16,16,6,.3,1.2);x.stroke()};
D.relic=x=>{shd(x,10);x.fillStyle=lin(x,6,4,26,28,[[0,'#fff0a0'],[.5,'#ffd24a'],[1,'#a8741a']]);x.beginPath();x.moveTo(12,5);x.lineTo(20,5);x.lineTo(19,8.5);x.bezierCurveTo(28,11,28,22,20,27.5);x.lineTo(12,27.5);x.bezierCurveTo(4,22,4,11,13,8.5);x.closePath();x.fill();x.strokeStyle='#7a5008';x.lineWidth=.9;x.stroke();
 rr(x,11,3,10,3,1.2,'#e0a828','#7a5008',.8);line(x,[[7,14],[25,14]],'#b8861e',1.4);line(x,[[6.5,20],[25.5,20]],'#b8861e',1.1);
 x.strokeStyle='rgba(120,70,8,.7)';x.lineWidth=.8;[[11,16.5],[16,16.5],[21,16.5]].forEach(([a,b])=>{x.beginPath();x.moveTo(a-1.4,b+1.6);x.lineTo(a,b-1.6);x.lineTo(a+1.4,b+1.6);x.stroke()});ell(x,12,10.5,1.6,3.2,'rgba(255,255,255,.4)',.2)};
const torso=(body,fn)=>x=>{shd(x,11);x.fillStyle=lin(x,0,5,0,28,[[0,S(body,.18)],[1,S(body,-.25)]]);x.beginPath();[[11,6],[21,6],[25,9],[28,15],[25,18],[22,16],[22,28],[10,28],[10,16],[7,18],[4,15],[7,9]].forEach(([a,b],i)=>i?x.lineTo(a,b):x.moveTo(a,b));x.closePath();x.fill();x.strokeStyle=S(body,-.55);x.lineWidth=.9;x.stroke();fn(x)};
const furCoat=t=>x=>{ell(x,16,6.5,7.2,3.2,t,0,'#a8bccc',.8);ell(x,7,16.5,3.6,2.6,t);ell(x,25,16.5,3.6,2.6,t);x.fillStyle=t;x.fillRect(10,26,12,2.4);line(x,[[16,9],[16,26]],'#c8d0d8',1);[12,16,20].forEach(y=>ell(x,16,y,.8,.8,'#8a929e'))};
D.coat=torso('#5a82a6',furCoat('#eaf5ff'));
D.coatW=torso('#80858f',furCoat('#c9ccd2'));
D.zk=torso('#7a5535',x=>{line(x,[[11,6],[22,28]],'#3a2410',2);line(x,[[21,6],[10,28]],'#3a2410',2);rr(x,10,20.5,12,3.4,1,'#3a2410');rr(x,14.2,20.6,3.6,3.2,.6,'#d8b040');x.fillStyle='#d8b040';[[8,12],[24,12],[13,9],[19,9]].forEach(([a,b])=>x.fillRect(a,b,1.4,1.4))});
D.zt=torso('#4e3220',x=>{const t='#f2ecd8';poly(x,[[5,12],[3,5.5],[9,10]],t,'#8a826a',.6);poly(x,[[27,12],[29,5.5],[23,10]],t,'#8a826a',.6);for(let i=0;i<4;i++)poly(x,[[10.5+i*3.2,9],[12.1+i*3.2,15],[13.7+i*3.2,9]],t,'#8a826a',.5);rr(x,10,20.5,12,3.4,1,'#2a1a10');x.fillStyle='#f2ecd8';x.fillRect(15,20.8,2,2.8)});
D.raft=x=>{x.save();x.translate(16,16.5);x.scale(.56,.56);v9RaftShape(x,true,1,0,0);x.restore()};
D.compass=x=>{shd(x,10);ell(x,16,16.5,12,12,lin(x,4,4,28,28,[[0,'#ffe9a8'],[.5,'#b8861e'],[1,'#6a4a10']]),0,'#3a2808',1);ell(x,16,16.5,9.2,9.2,'#f4ead0','#8a6a30',0,.9);
 for(let i=0;i<8;i++){const a=i*Math.PI/4;line(x,[[16+Math.cos(a)*7.6,16.5+Math.sin(a)*7.6],[16+Math.cos(a)*8.8,16.5+Math.sin(a)*8.8]],'#6a4a18',i%2?.6:1)}
 x.save();x.translate(16,16.5);x.rotate(.7);poly(x,[[0,-8],[2.2,0],[-2.2,0]],'#d83a2a');poly(x,[[0,8],[2.2,0],[-2.2,0]],'#e8e8ee','#7a838d',.5);x.restore();ell(x,16,16.5,1.2,1.2,'#3a2808');ell(x,16,3.6,2.4,1.8,0,0,'#8a6a18',1.2)};
D.bow=x=>{shd(x,10);x.strokeStyle='#8a5a2c';x.lineWidth=2.2;x.beginPath();x.moveTo(8,4);x.quadraticCurveTo(26,16,8,28);x.stroke();line(x,[[8,4],[8,28]],'#e8e8e8',.8);line(x,[[3,16],[26,16]],'#c8ced6',1.2);poly(x,[[29,16],[24,13.2],[24,18.8]],'#9aa2ae');poly(x,[[3,16],[7,13],[8.5,16],[7,19]],'#d83a2a')};
D.cross=x=>{shd(x,11);line(x,[[16,8],[16,28]],'#6a4423',3.4);line(x,[[16,8],[16,28]],'rgba(255,235,190,.3)',.7);x.strokeStyle='#3a2410';x.lineWidth=2.4;x.beginPath();x.moveTo(3,10);x.quadraticCurveTo(16,3,29,10);x.stroke();line(x,[[3,10],[16,19],[29,10]],'#e8e8e8',.8);line(x,[[16,4],[16,19]],'#c8ced6',1.2);poly(x,[[16,1.5],[13.5,6],[18.5,6]],'#9aa2ae')};
D.fire=x=>{shd(x,11);ell(x,16,25,11,4,'#555560');for(let a=0;a<8;a++)ell(x,16+Math.cos(a*.785)*10,25+Math.sin(a*.785)*3.2,2.6,2,a%2?'#8a8a94':'#777');
 line(x,[[7,26],[25,21]],'#5a3a1c',3);line(x,[[8,21],[26,26]],'#6b4423',3);
 x.save();x.shadowColor='#ff8a30';x.shadowBlur=5;x.fillStyle='#e8501c';x.beginPath();x.moveTo(16,3);x.bezierCurveTo(19,10,25,13,22.5,20);x.bezierCurveTo(21,25,11,25,9.5,20);x.bezierCurveTo(8,14,13,11,16,3);x.fill();x.restore();
 x.fillStyle='#ffb020';x.beginPath();x.moveTo(16,9);x.bezierCurveTo(18,14,21,16,19.5,21);x.bezierCurveTo(18,24,13,24,12,21);x.bezierCurveTo(11,17,15,15,16,9);x.fill();
 x.fillStyle='#fff3a0';x.beginPath();x.moveTo(16,15);x.bezierCurveTo(17.5,18,18.5,19.5,17,22);x.bezierCurveTo(15.5,23.5,13.5,22,14,20);x.bezierCurveTo(14.5,18,15.5,17,16,15);x.fill()};
D.bomb=x=>{shd(x,10);ell(x,15,19,9.5,9.5,rad(x,12,15,1,11,[[0,'#6a6a76'],[.5,'#2a2a30'],[1,'#0e0e12']]),0,'#000',.8);rr(x,12,8.2,7,3.2,1,'#555a64','#2a2a30',.7);x.strokeStyle='#a9743e';x.lineWidth=1.6;x.beginPath();x.moveTo(17,9);x.quadraticCurveTo(22,4,26,6);x.stroke();star(x,27,5.5,3.4,1.2,6,'#ffd24a','#e8501c');ell(x,11.5,15.5,2.4,1.5,'rgba(255,255,255,.35)',-.6)};
D.basket=x=>{shd(x,11);x.strokeStyle='#8a6a22';x.lineWidth=1.6;x.beginPath();x.arc(16,13,8.5,Math.PI,0);x.stroke();poly(x,[[5,14],[27,14],[24,27],[8,27]],lin(x,0,14,0,27,[[0,'#d8b45a'],[1,'#a9822e']]),'#6a4a14',.9);
 for(let i=0;i<4;i++)line(x,[[6+i*.6,17+i*2.6],[26-i*.6,17+i*2.6]],'rgba(90,60,10,.55)',.8);for(let i=0;i<6;i++)line(x,[[7+i*3.6,14],[8.5+i*2.8,27]],'rgba(90,60,10,.45)',.7);rr(x,4,12.5,24,3,1.5,'#e0c070','#6a4a14',.9)};
D.lock=x=>{shd(x,9);x.strokeStyle='#aab2bc';x.lineWidth=2.6;x.beginPath();x.arc(16,12,6,Math.PI,0);x.lineTo(22,15);x.moveTo(10,12);x.lineTo(10,15);x.stroke();rr(x,6,14,20,14,2.5,lin(x,0,14,0,28,[[0,'#c8d0d8'],[1,'#6a727c']]),'#3a4048',1);ell(x,16,20.2,2.4,2.4,'#2a2f36');poly(x,[[15,21],[17,21],[17.8,25],[14.2,25]],'#2a2f36')};
D.star=x=>{star(x,16,16.5,13.5,5.6,5,lin(x,0,3,0,28,[[0,'#fff0a0'],[1,'#f2b82a']]),'#b8861e');line(x,[[11,11],[16,6]],'rgba(255,255,255,.6)',1)};
D.heart=x=>{shd(x,9);x.fillStyle=lin(x,0,6,0,27,[[0,'#ff6a6a'],[1,'#b81e1e']]);x.beginPath();x.moveTo(16,27);x.bezierCurveTo(3,18,4,6,11,6);x.bezierCurveTo(14,6,16,9,16,10);x.bezierCurveTo(16,9,18,6,21,6);x.bezierCurveTo(28,6,29,18,16,27);x.closePath();x.fill();x.strokeStyle='#7a1010';x.lineWidth=.9;x.stroke();ell(x,10.5,11,2.6,1.6,'rgba(255,255,255,.55)',-.6)};
D.bolt=x=>{poly(x,[[19,2],[7,18],[14,18],[11,30],[25,13],[17.5,13],[22,2]],lin(x,0,2,0,30,[[0,'#fff3a0'],[1,'#ffb020']]),'#a8741a',1)};
D.drop=x=>{x.fillStyle=lin(x,0,3,0,30,[[0,'#8be0ee'],[1,'#2a9ad6']]);x.beginPath();x.moveTo(16,3);x.bezierCurveTo(16,3,6,15,6,20);x.arc(16,20,10,Math.PI,0,true);x.bezierCurveTo(26,15,16,3,16,3);x.closePath();x.fill();x.strokeStyle='#1a6aa0';x.lineWidth=.9;x.stroke();ell(x,11.5,19,1.8,3.6,'rgba(255,255,255,.55)',.3)};
D.skull=x=>{shd(x,9);ell(x,16,13,9.5,9,lin(x,0,4,0,22,[[0,'#ffffff'],[1,'#cfd4da']]),0,'#6a727c',.9);rr(x,11,19,10,6,1.5,'#e8ecef','#6a727c',.9);ell(x,12.4,13.4,2.6,3,'#1a1f26');ell(x,19.6,13.4,2.6,3,'#1a1f26');poly(x,[[16,16.5],[14.6,19],[17.4,19]],'#1a1f26');[13.5,16,18.5].forEach(a=>line(x,[[a,20],[a,24]],'#6a727c',.6))};
D.castle=x=>fit(x,SPR[14][0],30);
D.axe=x=>{x.drawImage(wCan({a:1,c:'#8a8a94'}),0,0,32,32)};
D.sword=x=>{x.drawImage(wCan({l:20,c:'#dfe6ee'}),0,0,32,32)};
D.dagger=x=>{x.drawImage(wCan({l:16,c:'#b0b0b8'}),0,0,32,32)};

// ---------- pemetaan emoji lama -> ikon ----------
const Z1='\u200B',Z2='\u200C',Z3='\u2060';
const G={'🪵':'wood',['🪵'+Z1]:'dwood','🪨':'stone','🔩':'iron','🌿':'fiber','🥩':'meat','🍖':'cooked','🫐':'berry','🩹':'med','🧊':'frost','🌵':'cact','🧪':'venom','🍃':'moss','🔮':'shard','💊':'cure',
 ['🍄'+Z1]:'spore',['🌸'+Z1]:'petal',['🍂'+Z1]:'leafg',['🔴'+Z1]:'ember','🧴':'cureL','🪪':'pass',
 '🌱':'sdwhe',['🌱'+Z1]:'sdcar',['🌱'+Z2]:'sdpot',['🌱'+Z3]:'sdcor',
 '🥕':'carrot','🥔':'potato','🌽':'corn','🌾':'wheat','🐟':'fishc','🐠':'fishr','🐡':'fishe','🦈':'fishl','🍤':'cfc','🍣':'cfr','🍱':'cfe','🥘':'cfl','🍲':'ccar','🍠':'cpot','🍢':'ccor','🍞':'bread',
 '🪙':'coin','🎣':'fishrod','🪣':'bucket','🧣':'pelt','🦷':'fang','🦂':'sting','💎':'gcrys','💾':'chip','🏺':'relic','🔭':'lens','🧥':'coat','🦺':'zk','🛶':'raft','🧭':'compass',
 '🪓':'axe','⚔':'sword','🗡':'dagger','🏹':'bow','🎯':'cross','🔥':'fire','💣':'bomb','🧺':'basket','🔒':'lock','⭐':'star','❤':'heart','⚡':'bolt','💧':'drop','☠':'skull','🏰':'castle'};
// emoji item di game dibuat unik supaya tiap item punya ikon sendiri
try{EM.dwood='🪵'+Z1;EM.sdcar='🌱'+Z1;EM.sdpot='🌱'+Z2;EM.sdcor='🌱'+Z3;EM.sdwhe='🌱';EM.spore='🍄'+Z1;EM.petal='🌸'+Z1;EM.leafg='🍂'+Z1;EM.ember='🔴'+Z1;if(typeof NEEDI!=='undefined')NEEDI.cure='💊'}catch(e){}

const CV={},UR={};window.GI_ERR=[];
function gcv(k){if(k in CV)return CV[k];let c=null;try{if(D[k])c=mkI(D[k])}catch(e){c=null;window.GI_ERR.push(k+': '+(e&&e.message))}return CV[k]=c}
function gurl(k){if(k in UR)return UR[k];let u=null;try{const c=gcv(k);u=c?c.toDataURL():null}catch(e){u=null}return UR[k]=u}
window.giImg=k=>{const u=gurl(k);return u?'<img class="gi" alt="" draggable="false" src="'+u+'">':''};
window.giCanvas=gcv;

const keys=Object.keys(G).sort((a,b)=>b.length-a.length),esc=s=>s.replace(/[.*+?^${}()|[\]\\]/g,'\\$&'),alt=keys.map(esc).join('|');
const GIRE=new RegExp('('+alt+')\\uFE0F?','gu'),GIQ=new RegExp(alt,'u');

// ---------- ikon di teks canvas (angka melayang, label di dunia, minimap, dll) ----------
const PO=CanvasRenderingContext2D.prototype,_ft=PO.fillText;
PO.fillText=function(s,x,y,mw){
 if(typeof s!=='string'||!GIQ.test(s))return _ft.apply(this,arguments);
 const parts=s.split(GIRE);let sz=12;const m=/(\d+(?:\.\d+)?)px/.exec(this.font);if(m)sz=+m[1];const is=Math.round(sz*1.2);
 const segs=[];let tot=0;
 for(let i=0;i<parts.length;i++){const p=parts[i];if(i%2){const c=gcv(G[p]);if(c){segs.push({c,w:is+1});tot+=is+1;continue}}if(p){const w=this.measureText(p).width;segs.push({t:p,w});tot+=w}}
 const al=this.textAlign,bl=this.textBaseline,fs=String(this.fillStyle),shadow=fs==='#000000'||fs.indexOf('rgba(0, 0, 0')==0;
 let px=al==='center'?x-tot/2:(al==='right'||al==='end')?x-tot:x;
 const top=bl==='middle'?y-is/2:(bl==='top'||bl==='hanging')?y:bl==='bottom'?y-is:y-is*.82,sm=this.imageSmoothingEnabled;
 this.textAlign='left';this.imageSmoothingEnabled=true;
 for(const g of segs){if(g.t)_ft.call(this,g.t,px,y);else if(!shadow)this.drawImage(g.c,px,top,is,is);px+=g.w}
 this.textAlign=al;this.imageSmoothingEnabled=sm};

// ---------- ikon di teks HTML (panel, toast, hotbar, hud) ----------
const SKIP={SCRIPT:1,STYLE:1,TEXTAREA:1,TITLE:1,INPUT:1,OPTION:1};
function fixText(n){const s=n.nodeValue;if(!s||!GIQ.test(s))return;const p=n.parentNode;if(!p||SKIP[p.nodeName])return;
 const parts=s.split(GIRE),fr=document.createDocumentFragment();let ch=0;
 parts.forEach((t_,i)=>{if(i%2){const u=gurl(G[t_]);if(u){const im=new Image();im.className='gi';im.alt='';im.draggable=false;im.src=u;fr.appendChild(im);ch=1;return}}if(t_)fr.appendChild(document.createTextNode(t_))});
 if(ch)p.replaceChild(fr,n)}
function fixTree(root){if(!root)return;if(root.nodeType===3){fixText(root);return}if(root.nodeType!==1)return;
 const w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT),L=[];let n;while(n=w.nextNode())if(GIQ.test(n.nodeValue))L.push(n);L.forEach(fixText)}
const OPT={childList:true,subtree:true,characterData:true};
const obs=new MutationObserver(ms=>{obs.disconnect();try{for(const m of ms){if(m.type==='characterData')fixText(m.target);else m.addedNodes.forEach(fixTree)}}catch(e){}obs.observe(document.body,OPT)});
fixTree(document.body);obs.observe(document.body,OPT);

// ---------- ikon di kartu Crafting ----------
try{CR.forEach((r,i)=>{const n=r.n||'';let k=null;
 if(/^Perban/.test(n))k='med';else if(/^Jaket Bulu/.test(n))k='coat';else if(/^Mantel Serigala/.test(n))k='coatW';else if(/^Penawar Racun/.test(n))k='cure';else if(/^Penawar Lumut/.test(n))k='cureL';else if(/^Pancing/.test(n))k='fishrod';else if(/^Ember/.test(n))k='bucket';else if(/^Rakit/.test(n))k='raft';else if(/^Zirah Kulit/.test(n))k='zk';else if(/^Zirah Taring/.test(n))k='zt';else if(/^Kompas/.test(n))k='compass';
 if(k){const h=window.giImg(k);if(h)CIC[i]=h}})}catch(e){}
}catch(e){console.warn('icons.js gagal dimuat, ikon emoji dipakai',e)}})();

/* ===== Peti penyimpanan terpisah ===== */
// chests.js — setiap Peti Penyimpanan punya isi sendiri (Peti Utama + Peti 2, 3, ...)
(function(){try{
const CHS={};let CHM=-1,CUR=-1;window.CHS=CHS;
const zero=()=>{const r={};IK.forEach(k=>r[k]=0);return r};
const homeChest=()=>{for(let y=hy;y<=hy+4;y++)for(let x=hx;x<=hx+6;x++)if(o[y*N+x]==9)return y*N+x;return -1};
const store=i=>(i<0||i==CHM)?chestInv:(CHS[i]||(CHS[i]={n:'Peti '+(Object.keys(CHS).length+2),inv:zero()})).inv;
const title=i=>(i<0||i==CHM)?'Peti Utama':(CHS[i]?CHS[i].n:'Peti');
function sweep(){ // peti yang sudah dibongkar: isinya kembali ke tas
  Object.keys(CHS).forEach(i=>{if(o[i]!=9){IK.forEach(k=>{inv[k]+=CHS[i].inv[k]||0});delete CHS[i];if(CUR==+i)CUR=-1}});
  if(CHM>=0&&o[CHM]!=9)CHM=-1}
setInterval(()=>{try{sweep()}catch(e){}},1000);
const tg0=window.tg;
window.tg=function(m){
  if(m=='k'&&$('pan').dataset.m!='k'){
    sweep();const f=front();let i=Math.floor(f[1]/T)*N+Math.floor(f[0]/T);
    if(!(i>=0&&o[i]==9))i=scan(q=>q==9);
    if(CHM<0||o[CHM]!=9){CHM=homeChest();if(CHM<0)CHM=i}
    CUR=(i>=0&&o[i]==9)?i:CHM;store(CUR)}
  return tg0(m)};
window.toC=k=>{const s=store(CUR);s[k]+=inv[k];inv[k]=0;panel('k')};
window.toB=k=>{const s=store(CUR);inv[k]+=s[k];s[k]=0;panel('k')};
window.allC=d=>{const s=store(CUR);IK.forEach(k=>{if(d){s[k]+=inv[k];inv[k]=0}else{inv[k]+=s[k];s[k]=0}});panel('k')};
chestHTML=function(){const s=store(CUR),n=Object.keys(CHS).length,main=(CUR<0||CUR==CHM);
  return head7(title(CUR))+'<small style="display:block;margin:-4px 0 8px;opacity:.75">'+(main?'Dipakai warga desa (kayu, masakan, ikan).':'Isi peti ini terpisah dari peti lain.')+(n?' · Ada '+(n+1)+' peti di pulau.':'')+'</small><div class="two"><div><h4>Tasmu · klik untuk simpan</h4>'+grid7(inv,12,'toC')+'</div><div><h4>'+title(CUR)+' · klik untuk ambil</h4>'+grid7(s,16,'toB')+'</div></div><div class="nv"><button onclick="allC(1)">Simpan semua</button><button onclick="allC(0)">Ambil semua</button></div>'};
const sn0=snap;snap=function(){const s=sn0();s.chs=CHS;s.chm=CHM;return s};
const ap0=applySave;applySave=function(s,boot){const r=ap0(s,boot);
  Object.keys(CHS).forEach(k=>delete CHS[k]);CHM=-1;CUR=-1;
  if(s&&s.chs)Object.entries(s.chs).forEach(([i,c])=>{CHS[i]={n:c.n,inv:Object.assign(zero(),c.inv||{})}});
  if(s&&typeof s.chm=='number')CHM=s.chm;return r};
}catch(e){console.warn('chests.js gagal dimuat, peti memakai satu isi bersama',e)}})();
// ===== Tesla Tower =====
// tesla.js — TESLA TOWER: menara listrik yang menembakkan sambaran berantai.
// Muat SETELAH script.js. Kepala menara berputar mengikuti musuh (musuh di kanan -> menengok ke kanan).
// Jarak 8 tile · Damage 20 per sambaran · Melompat ke maks. 4 musuh · Reload 2 detik
(function(){try{
const KT_=45,RANGE=8*T,JUMP=4.5*T,DMG=20,MAXJ=4,RELOAD=2,TAU=Math.PI*2,OL='#141c28';

// ---------- alat gambar ----------
const LG=(x,x0,y0,x1,y1,st)=>{const q=x.createLinearGradient(x0,y0,x1,y1);st.forEach(([o_,c])=>q.addColorStop(o_,c));return q};
function ln(x,a,b,c,w){x.strokeStyle=c;x.lineWidth=w;x.lineCap='round';x.beginPath();x.moveTo(a[0],a[1]);x.lineTo(b[0],b[1]);x.stroke()}
function el(x,X,Y,rx,ry,f,s,lw,rot){x.beginPath();x.ellipse(X,Y,Math.max(.1,rx),Math.max(.1,ry),rot||0,0,TAU);if(f){x.fillStyle=f;x.fill()}if(s){x.strokeStyle=s;x.lineWidth=lw||1;x.stroke()}}
function pgn(x,pts,f,s,lw){x.beginPath();pts.forEach((p_,i)=>i?x.lineTo(p_[0],p_[1]):x.moveTo(p_[0],p_[1]));x.closePath();if(f){x.fillStyle=f;x.fill()}if(s){x.strokeStyle=s;x.lineWidth=lw||1;x.lineJoin='round';x.stroke()}}

// ---------- badan menara (cincin baja, kaki tripod, kumparan tembaga, leher kuning) ----------
function drawBase(x){
 el(x,28,77,25,6,'rgba(0,0,0,.32)');
 el(x,28,70.5,26,12,'#4a3418',OL,1.2);
 el(x,28,68,26,12,LG(x,0,56,0,80,[[0,'#e8c878'],[.5,'#b8904a'],[1,'#6a4a20']]),OL,1.2);
 el(x,28,67.6,21,8.8,'#10141a');
 x.strokeStyle='#2a3a4c';x.lineWidth=1.2;for(let k=0;k<10;k++){const a=k/10*TAU;x.beginPath();x.moveTo(28+Math.cos(a)*6,67.6+Math.sin(a)*2.6);x.lineTo(28+Math.cos(a)*19.5,67.6+Math.sin(a)*8.2);x.stroke()}
 el(x,28,67.6,21,8.8,null,'#2a1c0c',1);
 [.35,1.4,2.9,3.9,5.2].forEach(a=>{const bx=28+Math.cos(a)*23.5,by=68+Math.sin(a)*10.8;x.fillStyle='#b8c6d2';x.fillRect(bx-3.5,by-2.2,7,4.4);x.strokeStyle=OL;x.lineWidth=.8;x.strokeRect(bx-3.5,by-2.2,7,4.4);x.fillStyle='#eef4f8';x.fillRect(bx-3.5,by-2.2,7,1)});
 const steel=LG(x,0,50,0,76,[[0,'#d8e4ec'],[1,'#6a8496']]);
 pgn(x,[[7,67],[12,69],[22,54],[18,52]],steel,OL,1);
 pgn(x,[[49,67],[44,69],[34,54],[38,52]],steel,OL,1);
 x.fillStyle=LG(x,18,0,38,0,[[0,'#ffc65a'],[.45,'#e8901e'],[1,'#7a3e0c']]);x.fillRect(18,42,20,23);
 x.strokeStyle=OL;x.lineWidth=1;x.strokeRect(18,42,20,23);el(x,28,65,10,3.4,'#7a3e0c',OL,1);
 for(let k=0;k<7;k++){x.fillStyle=k%2?'#8a4a18':'#e0944a';x.fillRect(16,45+k*1.6,24,1.6)}
 x.fillStyle='rgba(255,230,180,.35)';x.fillRect(19,45,3,11.2);x.strokeStyle=OL;x.strokeRect(16,45,24,11.2);
 x.fillStyle='#163040';x.fillRect(23,58,10,4.5);x.fillStyle='#5af0ff';x.fillRect(24,59,8,2.5);
 el(x,41,59,4.6,4.6,'#dfe6ec',OL,1);ln(x,[41,59],[43,57],'#c02020',1);
 pgn(x,[[23,76],[33,76],[31.5,60],[24.5,60]],steel,OL,1);pgn(x,[[26,72],[30,72],[29.4,63],[26.6,63]],'#3a4c5c');
 x.fillStyle=LG(x,23,0,33,0,[[0,'#ffe070'],[.5,'#e8a820'],[1,'#7a4c08']]);x.fillRect(23,22,10,21);x.strokeStyle=OL;x.strokeRect(23,22,10,21);
 for(let k=0;k<4;k++){x.fillStyle='rgba(90,50,8,.7)';x.fillRect(23,26+k*4.6,10,1.2)}
 el(x,28,42.5,8,2.8,'#b8c4cc',OL,1);el(x,28,23,7,2.5,'#9aa8b4',OL,1);
 x.lineCap='round';x.strokeStyle='#1a1a1a';x.lineWidth=1.6;x.beginPath();x.moveTo(23,33);x.quadraticCurveTo(15,38,17,47);x.stroke();
 x.strokeStyle='#3a9a4a';x.lineWidth=1.2;x.beginPath();x.moveTo(33,30);x.quadraticCurveTo(41,36,38,46);x.stroke();
 x.strokeStyle='#c04040';x.lineWidth=1;x.beginPath();x.moveTo(33,36);x.quadraticCurveTo(38,40,36,45);x.stroke()}

// ---------- kepala berputar (bola oranye + pemancar baja + kumparan belakang) ----------
// a = arah bidik di bidang tanah (0 = kanan, PI/2 = bawah/menghadap kamera)
function drawHead(x,X,Y,a,glow){
 const c=Math.cos(a),s=Math.sin(a),P=(f,z)=>[X+f*c,Y+f*s*.55-(z||0)],th=Math.atan2(s*.55,c);
 const coil=()=>{const p0=P(-4),p1=P(-12);ln(x,p0,p1,OL,8.5);ln(x,p0,p1,'#2a323e',6.5);ln(x,[p0[0],p0[1]-1.5],[p1[0],p1[1]-1.5],'#6a7480',1.3);el(x,p1[0],p1[1],2.6*(.35+.6*Math.max(0,-s))+.4,3.6,'#3a4450',OL,.8,th)};
 const sphere=()=>{const g_=x.createRadialGradient(X-3,Y-4,1,X,Y,10);g_.addColorStop(0,'#ffe28a');g_.addColorStop(.5,'#f0a020');g_.addColorStop(1,'#8a4a0c');el(x,X,Y,9.5,9,g_,OL,1.2);
  el(x,X,Y+1,9.3,3,null,'rgba(70,40,10,.75)',1.4);for(let k=0;k<6;k++){const q=k/6*TAU+a;if(Math.sin(q)>0)el(x,X+Math.cos(q)*8.4,Y+1+Math.sin(q)*2.6,.8,.8,'#5a3208')}
  ln(x,[X,Y-8],[X,Y-14.5],OL,3.2);ln(x,[X,Y-8],[X,Y-14.5],'#c8d2da',1.8);el(x,X,Y-15,1.7,1.7,'#e8eef4',OL,.8);
  el(x,X,Y-7.6,3.6,1.4,'#9aa8b4',OL,.8);el(x,X-3.4,Y-4.4,3,1.8,'rgba(255,255,255,.5)',null,0,-.5)};
 const barrel=()=>{const p0=P(4),p1=P(14),k=.35+.6*Math.max(0,s),m=P(6);
  el(x,m[0],m[1],8*k+.6,8,'#c8d2da',OL,1,th);el(x,m[0],m[1],5.5*k+.4,5.5,'#7a8794',null,0,th);
  ln(x,p0,p1,OL,9);ln(x,p0,p1,'#aab6c0',7);ln(x,[p0[0],p0[1]-1.8],[p1[0],p1[1]-1.8],'#eef4f8',1.4);
  el(x,p1[0],p1[1],4.6*k+.4,4.6,'#d0d8e0',OL,1,th);el(x,p1[0],p1[1],3*k+.3,3,'rgba(120,230,255,'+(.45+.55*glow)+')',null,0,th);
  if(glow>.05){x.save();x.globalCompositeOperation='lighter';const r=x.createRadialGradient(p1[0],p1[1],0,p1[0],p1[1],16);r.addColorStop(0,'rgba(170,240,255,'+(.85*glow)+')');r.addColorStop(1,'rgba(80,180,255,0)');x.fillStyle=r;x.fillRect(p1[0]-16,p1[1]-16,32,32);x.restore()}};
 if(s<0){barrel();sphere();coil()}else{coil();sphere();barrel()}}

const BASE=mk(56,84,drawBase);
SPR[KT_]=[mk(56,84,x=>{drawBase(x);drawHead(x,28,18,.75,.5)})];
Object.assign(HP,{[KT_]:110});SOL.add(KT_);BLD.add(KT_);DROPK.add(KT_);DMGK.add(KT_);LK[KT_]=[-60,64];

// ---------- blueprint, biaya, syarat ----------
const chipSeen=()=>!!(TF.tchip||(inv.chip|0)>0||(chestInv.chip|0)>0);
BP.tesla={n:'Tesla Tower',t:'Bangun',d:'Menara listrik: sambaran berantai ke 4 musuh.',req:'Blueprint Menara Balista terbuka + temukan Chip Elektronik (brankas bunker)',ok:()=>!!bpU.balista&&chipSeen(),pg:()=>[(bpU.balista?1:0)+(chipSeen()?1:0),2]};
const COST={iron:25,stone:20,chip:2,gcrys:3};
BL.push({n:'Tesla Tower',k:KT_,c:COST,bp:'tesla',ds:'Sambaran listrik melompat ke 4 musuh · butuh Rumah Batu (Lv 2)'});
try{BUYP[2].push(['chip',70],['gcrys',45])}catch(e){}
setInterval(()=>{try{if(started&&((inv.chip|0)>0||(chestInv.chip|0)>0))TF.tchip=1}catch(e){}},1000);
const lvMsg=()=>{msg('Tesla Tower butuh Rumah Batu (Lv 2)\nUpgrade rumah di menu Bangun, tab Rumah.',3600);try{SF.err()}catch(e){}};
const bd0=window.bd;window.bd=i=>{const r=BL[i];if(r&&r.k===KT_&&lv<2){lvMsg();return}bd0(i)};
const pl0=place;place=function(){if(build&&build.k===KT_&&lv<2){if(plT>0)return;plT=.4;lvMsg();return}pl0()};

// Tesla masuk tab "Pertahanan" di menu Bangun
const TCAT=k=>k===KT_?1:BCAT(k);
pBuild=function(){const P_=$('pan'),sc=P_.dataset.m=='b'?P_.scrollTop:0;P_.dataset.m='b';P_.className='pn xb';P_.style.display='block';let h=head('Bangun')+'<div class="tabs2">'+BTN.map((x,i)=>`<button class="${i==bTab?'on':''}" onclick="bTab=${i};panel('b')">${x}</button>`).join('')+'</div><div class="cards">';
 if(bTab<4){let n=0;BL.forEach((r,i)=>{if(TCAT(r.k)!=bTab)return;n++;const ok=can(r.c)&&(r.k!==KT_||lv>=2);h+=r.bp&&!bpU[r.bp]?lockC(r,n):`<button class="${ok?'':'no'}" onclick="bd(${i})"><kbd class="hk">${n}</kbd><div class="pv">${r.k==10?'🔥':`<img src="${img(r.k)}">`}</div><strong>${r.n}</strong><small>${r.ds}</small>${costH(r.c)}</button>`})}
 else{const uc=lv==1?{stone:70}:lv==2?{stone:110,iron:60}:null;h+=card('up()','🏰',uc?'Upgrade: '+(lv==1?'Rumah Batu':'Benteng'):'Rumah level maksimal',uc,'',uc&&can(uc),'Dinding kayu jadi batu, HP naik')}
 P_.innerHTML=h+'</div><small class="foot">'+KB('1-9')+' pilih · '+KB('←')+KB('→')+' ganti tab · '+KB('B')+' / '+KB('Esc')+' tutup</small>';P_.scrollTop=sc};

// ---------- logika menara ----------
const TS={},TL=[],BT=[];let scanT=0;
function targets(){const L=en.filter(e=>e.hp>0);try{const TH=['chase','stalk','charge','rear','lunge','paw'];window.XPL.wl.forEach(e=>{if(e.hp>0&&(e.agro>0||TH.includes(e.st))&&!L.includes(e))L.push(e)})}catch(_){}return L}
const headPos=i=>[(i%N)*T+16,(Math.floor(i/N)+1)*T-66];
const muzzle=(i,a)=>{const[h0,h1]=headPos(i);return[h0+Math.cos(a)*14,h1+Math.sin(a)*14*.55]};
function zap(p_){try{const a=A_(p_[0],p_[1],560),o_=P_(p_[0],p_[1]);nz(5200,.22,.3*a,{...o_,t:'highpass',q:.6});nz(1800,.3,.2*a,{...o_,f2:500,q:1.4});tn(140,.25,.18*a,{...o_,w:'sawtooth',s:900,lp:3000});tn(2400,.12,.06*a,{...o_,w:'square',s:600,lp:5000,d:.05})}catch(e){}}
function fire(i,st,t0,L){const hit=[t0];let cur=t0;
 while(hit.length<MAXJ){let b=null,bd=JUMP;for(const e of L){if(e.hp<=0||hit.includes(e))continue;const d=Math.hypot(e.x-cur.x,e.y-cur.y);if(d<bd){bd=d;b=e}}if(!b)break;hit.push(b);cur=b}
 const tip=muzzle(i,st.a),pts=[tip];
 hit.forEach(e=>{const sc=e.sc||1;e.hp-=DMG;e.fl=.18;pts.push([e.x,e.y-14*sc]);tx_(e.x,e.y-36*sc,'⚡ '+DMG,'#a8f0ff');burst(e.x,e.y-14*sc,['#bff','#6cf','#fff'],7,80);
  if(typeof e.sp=='string'){e.agro=Math.max(e.agro||0,10);e.gh='t'}else e.stun=Math.max(e.stun||0,.35)});
 BT.push({pts,t0:performance.now(),d:340,seed:Math.random()*1e4});st.cd=RELOAD;st.f=performance.now();zap(tip)}
function teslaUpd(dt){scanT-=dt;if(scanT<=0){scanT=1;TL.length=0;for(let i=0;i<N*N;i++)if(o[i]===KT_)TL.push(i);for(const k in TS)if(o[k]!==KT_)delete TS[k]}
 if(!TL.length)return;const L=targets();
 TL.forEach(i=>{if(o[i]!==KT_)return;const st=TS[i]||(TS[i]={a:.75,a0:.75,cd:.5,f:0,ph:Math.random()*6});st.cd-=dt;
  const cxp=(i%N+.5)*T,cyp=(Math.floor(i/N)+.5)*T;let b=null,bd=RANGE;
  for(const e of L){if(e.hp<=0)continue;const d=Math.hypot(e.x-cxp,e.y-cyp);if(d<bd){bd=d;b=e}}
  let ta;if(b){ta=Math.atan2(b.y-cyp,b.x-cxp);st.a0=ta;st.ph=0}else{st.ph+=dt;ta=st.a0+Math.sin(st.ph*.7)*1.1}
  const d=Math.atan2(Math.sin(ta-st.a),Math.cos(ta-st.a)),m=dt*(b?7:1.6);st.a+=Math.abs(d)<m?d:Math.sign(d)*m;
  if(b&&st.cd<=0&&Math.abs(d)<.35)fire(i,st,b,L)})}
const dU=defUpd;defUpd=function(dt){dU(dt);try{teslaUpd(dt)}catch(e){}};

// ---------- gambar: kepala hidup, percikan kumparan, sambaran, jangkauan ----------
const dO=drawObj;drawObj=function(i,k,sp,ox,oy,px){if(k!==KT_)return dO(i,k,sp,ox,oy,px);dO(i,k,BASE,ox,oy,px);
 const st=TS[i],now=performance.now(),fl=st?Math.max(0,1-(now-st.f)/320):0,rdy=st&&st.cd<=0?.25+.15*Math.sin(now/180):0;
 drawHead(cx,ox+28,oy+18,st?st.a:.75,Math.max(fl,rdy));
 if(Math.random()<.14){cx.save();cx.globalCompositeOperation='lighter';cx.strokeStyle='rgba(150,230,255,.85)';cx.lineWidth=1;cx.beginPath();let x_=ox+15+Math.random()*4,y_=oy+46+Math.random()*10;cx.moveTo(x_,y_);for(let n=0;n<4;n++){x_+=3+Math.random()*3;y_+=(Math.random()-.5)*6;cx.lineTo(x_,y_)}cx.stroke();cx.restore()}};
function jag(a,b,seed,amp){const dx=b[0]-a[0],dy=b[1]-a[1],L=Math.hypot(dx,dy)||1,n=Math.max(3,Math.round(L/12)),nx=-dy/L,ny=dx/L,out=[a];
 for(let k=1;k<n;k++){const f=k/n,off=(hs(seed+k*3.7,f*9.1)-.5)*2*amp*Math.sin(f*Math.PI);out.push([a[0]+dx*f+nx*off,a[1]+dy*f+ny*off])}out.push(b);return out}
const path=P=>{cx.beginPath();P.forEach((p_,j)=>j?cx.lineTo(p_[0],p_[1]):cx.moveTo(p_[0],p_[1]))};
function drawBolts(){const now=performance.now();for(let n=BT.length-1;n>=0;n--){const b=BT[n],u=(now-b.t0)/b.d;if(u>=1){BT.splice(n,1);continue}const al=1-u*u,sd=b.seed+Math.floor(now/45);
 cx.save();cx.globalCompositeOperation='lighter';cx.lineJoin='round';cx.lineCap='round';
 for(let k=0;k<b.pts.length-1;k++){const P=jag(b.pts[k],b.pts[k+1],sd+k*17,9);
  [[8,'rgba(60,160,255,'+(.3*al)+')'],[3.4,'rgba(130,220,255,'+(.75*al)+')'],[1.3,'rgba(255,255,255,'+al+')']].forEach(([w,c])=>{cx.strokeStyle=c;cx.lineWidth=w;path(P);cx.stroke()});
  const m=P[Math.floor(P.length/2)],bb=[m[0]+(hs(sd,k)-.5)*40,m[1]+(hs(k,sd)-.5)*30];cx.strokeStyle='rgba(150,225,255,'+(.6*al)+')';cx.lineWidth=1.1;path(jag(m,bb,sd+99+k,5));cx.stroke();
  const h=b.pts[k+1],r=cx.createRadialGradient(h[0],h[1],0,h[0],h[1],16);r.addColorStop(0,'rgba(200,245,255,'+(.85*al)+')');r.addColorStop(1,'rgba(80,180,255,0)');cx.fillStyle=r;cx.fillRect(h[0]-16,h[1]-16,32,32);
  lights.push([h[0],h[1],80*al])}
 lights.push([b.pts[0][0],b.pts[0][1],90*al]);cx.restore()}}
function ring(X,Y){cx.save();cx.fillStyle='rgba(90,200,255,.08)';cx.beginPath();cx.arc(X,Y,RANGE,0,TAU);cx.fill();cx.setLineDash([8,7]);cx.lineDashOffset=-t*20;cx.strokeStyle='rgba(20,28,40,.45)';cx.lineWidth=4;cx.stroke();cx.strokeStyle='rgba(120,220,255,.95)';cx.lineWidth=2;cx.stroke();cx.restore()}
function nearTesla(r){const a=Math.floor(p.x/T),b=Math.floor(p.y/T);for(let y=b-r;y<=b+r;y++)for(let x=a-r;x<=a+r;x++)if(x>=0&&y>=0&&x<N&&y<N&&o[y*N+x]===KT_)return y*N+x;return -1}
const dOv=drawOverlay;drawOverlay=function(){dOv();if(!started)return;try{
 if(build&&build.k===KT_){const[a,b]=front();ring((Math.floor(a/T)+.5)*T,(Math.floor(b/T)+.5)*T)}
 else if(!build&&!DEMO&&!p.dead){const i=nearTesla(3);if(i>=0)ring((i%N+.5)*T,(Math.floor(i/N)+.5)*T)}
 drawBolts()}catch(e){}};
const ch0_=ctxHint;ctxHint=function(){const h=ch0_();if(h||!started||build||p.dead)return h;const i=nearTesla(1);if(i<0)return h;const st=TS[i];return'⚡ Tesla Tower · '+(st&&st.cd>0?'mengisi daya '+st.cd.toFixed(1)+' dtk':'siap menembak')+' · jangkauan 8 tile'};
const pmT=pm;pm=function(x,y){pmT(x,y);const i=y*N+x;if(ex[i]&&o[i]===KT_){mx.fillStyle='#5af0ff';mx.fillRect(x,y,1,1)}};
GP.push(['⚡','Tesla Tower',['Blueprint terbuka setelah Blueprint <b>Menara Balista</b> dan kamu menemukan <b>Chip Elektronik</b> (brankas bunker)','Bahan: 25 besi, 20 batu, 2 Chip Elektronik, 3 Kristal Gua (gua). Dimas juga menjual keduanya, mahal','Hanya bisa dibangun kalau rumah sudah <b>Rumah Batu (Lv 2)</b>','Jarak 8 tile · 20 damage · sambaran melompat ke maks. 4 musuh · isi ulang 2 detik','Kepala menara berputar mengikuti musuh terdekat; zombie yang tersetrum berhenti sesaat']]);
window.TESLA={KT_,TS,BT};
}catch(e){console.warn('tesla.js gagal dimuat',e)}})();
// =================== MENARA BALISTA: NAIK LEVEL & EVOLUSI ===================
(function(){try{
// tingkat evolusi balista (efek bertumpuk: tingkat atas tetap punya efek tingkat bawah)
const BTR=[
 {n:'Menara Balista',i:'🎯',dm:48,cd:2.2,r:340,d:'Bolt besar jarak jauh, damage tinggi.',f:'',c:null},
 {n:'Balista Berat',i:'🔩',dm:70,cd:2.15,r:360,d:'Bolt baja: musuh yang kena pingsan 0.6 dtk.',f:'saturate(.25) brightness(.95)',hs:[0,.25,.95],c:{wood:80,stone:60,iron:40}},
 {n:'Balista Penembus',i:'🏹',dm:82,cd:2.0,r:380,d:'Bolt menembus semua musuh di jalurnya (75% damage).',f:'hue-rotate(250deg) saturate(1.1)',hs:[250,1.1,1],c:{wood:100,stone:90,iron:70}},
 {n:'Balista Kembar',i:'🔱',dm:90,cd:1.85,r:400,d:'Menembak 2 bolt sekaligus ke 2 musuh berbeda.',f:'hue-rotate(60deg) saturate(1.15)',hs:[60,1.15,1],c:{stone:150,iron:110,wood:80,fiber:40}},
 {n:'Balista Naga',i:'🐉',dm:120,cd:1.7,r:430,d:'Bolt meledak (radius 70) & membakar musuh 3 dtk.',f:'hue-rotate(160deg) saturate(1.35)',hs:[160,1.35,1],c:{stone:200,iron:160,wood:100,gcrys:4}}];
const BLS={},BLT={};let blSel=-1;
const bls=i=>BLS[i]||(BLS[i]={d:0,s:0,r:0,c:0}),bti=i=>BLT[i]|0,tr=i=>BTR[bti(i)];
const balDm=i=>Math.round((tr(i).dm+(lv-1)*6)*(1+.1*bls(i).d)),balCd=i=>tr(i).cd*(1-.045*bls(i).s);
window.balRange=i=>Math.round(tr(i).r*(1+.04*bls(i).r));
function blCost(k,L,ti){const m=1+.4*ti,c={},C=v=>Math.ceil(v*m);
 if(k=='d'){c.wood=C(6+2*L);c.iron=C(2+L);if(L>=2)c.stone=C(3+2*L)}
 else if(k=='s'){c.wood=C(5+2*L);c.fiber=C(3+L);if(L>=3)c.iron=C((L-1)*2)}
 else if(k=='r'){c.wood=C(6+2*L);c.stone=C(3+2*L);if(L>=4)c.iron=C((L-3)*3)}
 else{c.iron=C((L+2)*2);c.fiber=C(3+L);if(L>=3)c.stone=C(L*2)}return c}

// ---- sprite dasar tiap tingkat (warna diubah dari sprite asli) ----
const BSP={},BURL={};
function rgb2hsl(r,g,b){r/=255;g/=255;b/=255;const M=Math.max(r,g,b),m=Math.min(r,g,b),l=(M+m)/2;let h=0,s=0;if(M!=m){const d=M-m;s=l>.5?d/(2-M-m):d/(M+m);h=M==r?(g-b)/d+(g<b?6:0):M==g?(b-r)/d+2:(r-g)/d+4;h/=6}return[h,s,l]}
function hsl2rgb(h,s,l){if(!s)return[l*255,l*255,l*255];const f=(p,q,t)=>{if(t<0)t+=1;if(t>1)t-=1;return t<1/6?p+(q-p)*6*t:t<.5?q:t<2/3?p+(q-p)*(2/3-t)*6:p},q=l<.5?l*(1+s):l+s-l*s,p=2*l-q;return[f(p,q,h+1/3)*255,f(p,q,h)*255,f(p,q,h-1/3)*255]}
function bSprite(t){if(BSP[t])return BSP[t];const src=SPR[22]&&SPR[22][0];if(!src)return null;if(!t)return BSP[0]=src;
 const c=document.createElement('canvas');c.width=src.width;c.height=src.height;const x=c.getContext('2d');x.drawImage(src,0,0);
 const im=x.getImageData(0,0,c.width,c.height),D=im.data,[hr,sm,lm]=BTR[t].hs;
 for(let n=0;n<D.length;n+=4){if(!D[n+3])continue;const[h,s,l]=rgb2hsl(D[n],D[n+1],D[n+2]);if(s<.12)continue;const o_=hsl2rgb((h+hr/360)%1,Math.min(1,s*sm),Math.min(1,l*lm));D[n]=o_[0];D[n+1]=o_[1];D[n+2]=o_[2]}
 x.putImageData(im,0,0);return BSP[t]=c}
const bUrl=t=>BURL[t]||(BURL[t]=(bSprite(t)||document.createElement('canvas')).toDataURL());

// ---- gambar: badan & kepala balista mengikuti warna tingkat ----
const dOB=drawObj;drawObj=function(i,k,sp,ox,oy,px){if(k==22&&bti(i)){const s=bSprite(bti(i));if(s)sp=s}dOB(i,k,sp,ox,oy,px);
 if(k==22&&bti(i)==4){try{lights.push([ox+30,oy+30,70])}catch(e){}}};
if(window.balTurret){const bT=balTurret;window.balTurret=(i,ox,oy)=>{const f=BTR[bti(i)].f;if(!f)return bT(i,ox,oy);cx.save();cx.filter=f;try{bT(i,ox,oy)}finally{cx.filter='none';cx.restore()}}}

// ---- bidikan: ikut jangkauan balista ----
window.balAim=dt=>{DEF.l.forEach(i=>{if(o[i]!=22)return;const x=(i%N)*T+16,y=Math.floor(i/N)*T+16,b=BA[i]||(BA[i]={a:.8,ta:.8,f:0});let n=null,bd=balRange(i)+20;
 en.forEach(e=>{const d=Math.hypot(e.x-x,e.y-y);if(e.hp>0&&d<bd){bd=d;n=e}});
 if(n)b.ta=Math.atan2(n.y-14-(y-44),n.x-x);
 let d=b.ta-b.a;d=Math.atan2(Math.sin(d),Math.cos(d));const m=dt*5;b.a+=Math.abs(d)<m?d:Math.sign(d)*m})};

// ---- menembak (dipanggil dari defUpd) ----
function hitE(e,dm,col,ic,cr){e.hp-=dm;e.fl=.15;tx_(e.x,e.y-36,ic+' '+dm+(cr?'!':''),cr?'#ff6a3a':col)}
window.balFire=(i,x,y,dt)=>{DEF.b[i]=(DEF.b[i]||0)-dt;if(DEF.b[i]>0)return;
 const ti=bti(i),w=BTR[ti],R=balRange(i),tg=en.filter(e=>e.hp>0&&Math.hypot(e.x-x,e.y-y)<R).sort((a,b)=>Math.hypot(a.x-x,a.y-y)-Math.hypot(b.x-x,b.y-y));
 if(!tg.length)return;DEF.b[i]=balCd(i);
 const ba=BA[i]||(BA[i]={a:.8,ta:.8,f:0});ba.ta=Math.atan2(tg[0].y-14-(y-44),tg[0].x-x);ba.a=ba.ta;ba.f=performance.now();
 const shots=ti>=3?Math.min(2,tg.length):1,crP=.03*bls(i).c;
 for(let n=0;n<shots;n++){const b=tg[n],mz=balMuzzle(i,x,y);
  BOLTS.push({x0:mz[0]+(n?6:0),y0:mz[1]+(n?4:0),x1:b.x,y1:b.y-14,t0:performance.now()+n*90,dur:150+Math.hypot(b.x-x,b.y-y)*.6});
  let dm=balDm(i);const cr=Math.random()<crP;if(cr)dm*=2;
  hitE(b,dm,'#ffd24a',w.i,cr);pa.push({x,y:y-50,vx:(b.x-x)*5,vy:(b.y-y+50)*5,l:.2,c:'#fff'});
  if(ti>=1)b.stun=Math.max(b.stun||0,.6);
  if(ti>=2){const ux=(b.x-x),uy=(b.y-y),L=Math.hypot(ux,uy)||1;en.forEach(e=>{if(e===b||e.hp<=0)return;const vx=e.x-x,vy=e.y-y,pr=(vx*ux+vy*uy)/L;if(pr<0||pr>R)return;const pd=Math.abs(vx*uy-vy*ux)/L;if(pd<20){hitE(e,Math.round(dm*.75),'#9fe8a0',w.i,0);if(ti>=1)e.stun=Math.max(e.stun||0,.6)}})}
  if(ti>=4){en.forEach(e=>{if(e!==b&&e.hp>0&&Math.hypot(e.x-b.x,e.y-b.y)<70){e.hp-=Math.round(dm*.6);e.fl=.12}});[b,...en.filter(e=>e!==b&&Math.hypot(e.x-b.x,e.y-b.y)<70)].forEach(e=>{e.burn=3;e.bd=10*(1+.1*bls(i).d)});burst(b.x,b.y-12,['#ff5a20','#ffb020','#5a1a10'],22,110)}}
 SF.balista(x,y)};

// bersihkan data balista yang sudah dibongkar/hancur
let blClean=0;const dUB=defUpd;defUpd=function(dt){dUB(dt);blClean-=dt;if(blClean<=0){blClean=1;for(const i in BLS)if(o[i]!=22)delete BLS[i];for(const i in BLT)if(o[i]!=22)delete BLT[i]}};

// ---- interaksi: hadap balista, tekan E ----
const facedBal=()=>{const[a,b]=front(),j=Math.floor(b/T)*N+Math.floor(a/T);if(o[j]==22)return j;if(facedTower()>=0)return -1;const k=scan(q=>q==22);return k>=0&&o[k]==22?k:-1};
const itBL=interact;interact=function(){try{if(started&&!p.dead&&!DLG&&!sleeping&&!build&&!DEMO&&!$('pan').dataset.m&&!NPCS.some(n=>Math.hypot(n.x-p.x,n.y-p.y)<60)){const i=facedBal();if(i>=0){blSel=i;panel('bl');return}}}catch(e){}itBL()};
const chBL=ctxHint;ctxHint=function(){const h=chBL();try{if(started&&!build&&!p.dead&&!(h&&h.startsWith('[E] Bicara'))){const i=facedBal();if(i>=0)return'[E] Upgrade '+tr(i).n+' · Tingkat '+(bti(i)+1)+'/5'}}catch(e){}return h};

// ---- panel upgrade (sama seperti menara pemanah) ----
NP.bl=()=>{const i=blSel,ti=bti(i),w=BTR[ti],s=bls(i),nx=BTR[ti+1],full=s.d>=10&&s.s>=10&&s.r>=10&&s.c>=10;
 const ST=[['d','⚔️','Damage','+10% damage per level'],['s','⚡','Kecepatan tembak','−4.5% jeda tembak per level'],['r','🎯','Jangkauan','+4% jangkauan per level'],['c','💥','Kritikal','+3% peluang damage ×2 per level']];
 let h='<div class="hd"><h3>'+w.i+' '+w.n+' · Tingkat '+(ti+1)+'/5</h3><button onclick="panel(null)">✕ Tutup</button></div><small>'+w.d+'<br>Damage '+balDm(i)+' · Jangkauan '+balRange(i)+' · Tembak tiap '+balCd(i).toFixed(2)+' dtk · Kritikal '+3*s.c+'%</small><div class="cards" style="margin-top:10px">';
 ST.forEach(([k,e,n,d])=>{const L_=s[k],mx=L_>=10,c=mx?null:blCost(k,L_,ti);h+=`<button class="${mx||can(c)?'':'no'}" ${mx?'disabled':''} onclick="blS('${k}')"><strong>${e} ${n} Lv ${L_}/10</strong><small>${d}</small>${mx?'<small>✔ Maksimal</small>':costH(c)}</button>`});
 if(nx)h+=`<button class="${full&&can(nx.c)?'':'no'}" ${full?'':'disabled'} onclick="blUp()"><div class="pv"><img src="${bUrl(ti+1)}"></div><strong>${nx.i} Evolusi: ${nx.n}</strong><small>${nx.d}<br>Damage dasar ${nx.dm} · Jangkauan ${nx.r} · ${nx.cd} dtk${full?'':'<br>🔒 Maksimalkan semua statistik ke Lv 10 dulu'}</small>${costH(nx.c)}</button>`;
 else h+='<small>🏆 Balista sudah di evolusi tertinggi</small>';
 return h+'</div>'};
window.blS=k=>{const i=blSel;if(o[i]!=22)return;const s=bls(i);if(s[k]>=10)return;const c=blCost(k,s[k],bti(i));if(!can(c)){msg('Bahan kurang');return}pay(c);s[k]++;TF.blup=1;SF.up();msg('✔ Balista naik: Lv '+s[k]+'/10');panel('bl')};
window.blUp=()=>{const i=blSel;if(o[i]!=22)return;const s=bls(i),ti=bti(i),nx=BTR[ti+1];if(!nx)return;if(!(s.d>=10&&s.s>=10&&s.r>=10&&s.c>=10)){msg('Semua statistik harus Lv 10 dulu');return}if(!can(nx.c)){msg('Bahan kurang untuk '+nx.n);return}pay(nx.c);BLT[i]=ti+1;BLS[i]={d:0,s:0,r:0,c:0};TF.blup=1;SF.up();msg('✔ Balista berevolusi jadi '+nx.n+'!\nStatistik mulai dari Lv 0 lagi.',3200);panel('bl')};
PZ.add('bl');

// ---- simpan / muat ----
const snapB=snap;snap=function(){const s=snapB();s.bls=BLS;s.blt=BLT;return s};
const applyB=applySave;applySave=function(s,boot){const r=applyB(s,boot);if(r){for(const i in BLS)delete BLS[i];for(const i in BLT)delete BLT[i];Object.assign(BLS,s.bls||{});Object.assign(BLT,s.blt||{})}return r};window.applySave=applySave;

GP.push(['🎯','Menara Balista',['Hadap balista, tekan <b>E</b>: naikkan Damage, Kecepatan, Jangkauan, Kritikal (maks. Lv 10)','Semua statistik harus <b>Lv 10</b> dulu sebelum evolusi (statistik mulai Lv 0 lagi)','Evolusi: Menara Balista → <b>Balista Berat</b> (pingsan) → <b>Balista Penembus</b> (tembus jalur) → <b>Balista Kembar</b> (2 bolt) → <b>Balista Naga</b> (ledakan + bakar)','Efek evolusi bertumpuk: tingkat atas tetap punya efek tingkat sebelumnya']]);
window.BALISTA={BLS,BLT,BTR};
}catch(e){console.warn('upgrade balista gagal dimuat',e)}})();

// =================== FLAME TURRET: menara penyembur api ===================
// Jarak 5 tile · 12 damage/detik di area kerucut · membakar musuh 4 detik · reload 3 detik
// Kepala berputar mengikuti musuh terdekat (seperti Menara Balista).
(function(){try{
const KF=46,SPRAY=2,TAU=Math.PI*2,OL='#141c28';
// 3 tingkat = menara dasar + 2 evolusi. rg dalam tile, cone = setengah sudut kerucut (radian)
const FT=[
 {n:'Flame Turret',i:'🔥',dps:12,rg:5,burn:4,bd:6,rl:3,cone:.5,d:'Semburan api kerucut, membakar musuh.',c:null},
 {n:'Inferno Turret',i:'🌋',dps:18,rg:5.5,burn:5,bd:9,rl:2.7,cone:.6,d:'Api lebih panas & kerucut lebih lebar.',c:{wood:70,stone:60,iron:60,cact:20}},
 {n:'Naga Api Biru',i:'🐉',dps:26,rg:6.5,burn:6,bd:12,rl:2.4,cone:.7,d:'Api biru: api menjalar ke musuh di dekat target yang terbakar.',c:{stone:120,iron:110,cact:35,gcrys:3}}];
const FLS={},FLT={};let flSel=-1;
const fls=i=>FLS[i]||(FLS[i]={d:0,s:0,r:0,b:0}),fti=i=>FLT[i]|0,ft=i=>FT[fti(i)];
const fDps=i=>Math.round(ft(i).dps*(1+.1*fls(i).d)*10)/10,fRl=i=>ft(i).rl*(1-.045*fls(i).s),fRange=i=>Math.round(ft(i).rg*T*(1+.04*fls(i).r)),
 fBurn=i=>ft(i).burn+.2*fls(i).b,fBd=i=>Math.round(ft(i).bd*(1+.08*fls(i).b)*10)/10;
function flCost(k,L,ti){const m=1+.45*ti,c={},C=v=>Math.ceil(v*m);
 if(k=='d'){c.wood=C(5+2*L);c.iron=C(2+L);if(L>=3)c.cact=C(L-1)}
 else if(k=='s'){c.wood=C(5+2*L);c.fiber=C(3+L);if(L>=3)c.iron=C((L-1)*2)}
 else if(k=='r'){c.wood=C(6+2*L);c.stone=C(3+2*L);if(L>=4)c.iron=C((L-3)*3)}
 else{c.cact=C(1+L);c.stone=C(2+L);if(L>=3)c.iron=C(L*2)}return c}
const LG=(x,x0,y0,x1,y1,st)=>{const q=x.createLinearGradient(x0,y0,x1,y1);st.forEach(([o_,c])=>q.addColorStop(o_,c));return q};
function el(x,X,Y,rx,ry,f,s,lw,rot){x.beginPath();x.ellipse(X,Y,Math.max(.1,rx),Math.max(.1,ry),rot||0,0,TAU);if(f){x.fillStyle=f;x.fill()}if(s){x.strokeStyle=s;x.lineWidth=lw||1;x.stroke()}}
function pg(x,pts,f,s,lw){x.beginPath();pts.forEach((p_,i)=>i?x.lineTo(p_[0],p_[1]):x.moveTo(p_[0],p_[1]));x.closePath();if(f){x.fillStyle=f;x.fill()}if(s){x.strokeStyle=s;x.lineWidth=lw||1;x.lineJoin='round';x.stroke()}}
function ln(x,pts,c,w){x.beginPath();pts.forEach((p_,i)=>i?x.lineTo(p_[0],p_[1]):x.moveTo(p_[0],p_[1]));x.strokeStyle=c;x.lineWidth=w;x.lineCap='round';x.lineJoin='round';x.stroke()}
// tabung tegak (tong kayu / cincin batu)
function cyl(x,X,y0,y1,rx,ry,side,top){x.beginPath();x.moveTo(X-rx,y0);x.lineTo(X-rx,y1);x.ellipse(X,y1,rx,ry,0,Math.PI,0,true);x.lineTo(X+rx,y0);x.ellipse(X,y0,rx,ry,0,0,Math.PI,true);x.closePath();x.fillStyle=side;x.fill();x.strokeStyle=OL;x.lineWidth=1.1;x.stroke();if(top)el(x,X,y0,rx,ry,top,OL,1.1)}
const WOOD=(x,X,r)=>LG(x,X-r,0,X+r,0,[[0,'#6a3c18'],[.35,'#d0904a'],[.7,'#a8682e'],[1,'#4a2810']]),
 STONE=(x,X,r)=>LG(x,X-r,0,X+r,0,[[0,'#5a5f66'],[.35,'#c4cad0'],[.75,'#8a9098'],[1,'#454a50']]),
 IRON=(x,X,r)=>LG(x,X-r,0,X+r,0,[[0,'#3a3634'],[.4,'#8a8480'],[1,'#2a2624']]);
function planks(x,X,y0,y1,rx,ry,n){x.strokeStyle='rgba(60,30,10,.55)';x.lineWidth=1;for(let k=1;k<n;k++){const a=Math.PI*k/n,xx=X-rx*Math.cos(a),yo=ry*Math.sin(a);x.beginPath();x.moveTo(xx,y0+yo);x.lineTo(xx,y1+yo);x.stroke()}}
function rivets(x,X,Y,rx,ry,n){for(let k=0;k<n;k++){const a=.25+k*(Math.PI-.5)/(n-1);el(x,X-rx*Math.cos(a),Y+ry*Math.sin(a),1.3,1.3,'#d8dde2','#2a2e34',.6)}}
function leg(x,pts){pg(x,pts,LG(x,pts[0][0],0,pts[2][0],0,[[0,'#e0a050'],[1,'#7a4618']]),OL,1.1);const m=[(pts[0][0]+pts[3][0])/2,(pts[0][1]+pts[3][1])/2],b=[(pts[1][0]+pts[2][0])/2,(pts[1][1]+pts[2][1])/2];ln(x,[[m[0]*.6+b[0]*.4,m[1]*.6+b[1]*.4],[m[0]*.2+b[0]*.8,m[1]*.2+b[1]*.8]],'rgba(70,35,10,.5)',1);el(x,m[0]*.75+b[0]*.25,m[1]*.75+b[1]*.25,1.3,1.3,'#d8dde2','#2a2e34',.6)}
// ---------- badan: tong kayu bersabuk batu + 4 kaki kayu ----------
function drawBase(x){const X=30;
 el(x,X,78,27,6.5,'rgba(0,0,0,.3)');
 leg(x,[[X-12,56],[X-7,57],[X-20,71],[X-27,69]]);leg(x,[[X+7,57],[X+12,56],[X+27,69],[X+20,71]]);
 cyl(x,X,66,74,19,6.5,STONE(x,X,19));rivets(x,X,70,19,6.5,5);
 cyl(x,X,56,66,18,6,WOOD(x,X,18));planks(x,X,56,66,18,6,7);
 cyl(x,X,47,56,22,7.5,STONE(x,X,22));rivets(x,X,51.5,22,7.5,6);
 cyl(x,X,37,47,17,6,WOOD(x,X,17));planks(x,X,37,47,17,6,6);
 x.strokeStyle='rgba(90,140,40,.55)';x.lineWidth=1.6;[[X-14,46],[X-6,48],[X+9,47.5]].forEach(([a,b])=>{x.beginPath();x.moveTo(a,b);x.quadraticCurveTo(a+3,b-3,a+6,b);x.stroke()});
 cyl(x,X,33,37,18.5,6.5,IRON(x,X,18.5),LG(x,0,27,0,40,[[0,'#a8a29a'],[1,'#6a645c']]));rivets(x,X,35,18.5,6.5,6);
 leg(x,[[X-15,60],[X-9,62],[X-16,81],[X-24,79]]);leg(x,[[X+9,62],[X+15,60],[X+24,79],[X+16,81]])}
// ---------- kepala berputar: kubah baja, nosel corong, tangki bahan bakar & sirip ----------
// a = arah bidik (0 = kanan, PI/2 = bawah). fl = nyala api di nosel (0..1)
function drawHead(x,X,Y,a,fl,t){t=t|0;const RIM=['#f0a030','#ff5a2a','#60c8ff'][t],TK=[['#c88a38','#f4d080','#a86c28'],['#b84a28','#f09060','#7a2a14'],['#4a5a6a','#a8c0d4','#2a3644']][t],FN=[['#e8c040','#8a6a10'],['#e87030','#7a3010'],['#8ad8ff','#2a6a8a']][t],BS=1+.15*t;
 const c=Math.cos(a),s=Math.sin(a),P=(f,z)=>[X+f*c,Y+f*s*.55-(z||0)],th=Math.atan2(s*.55,c),k=.25+.75*Math.abs(s);
 const nozzle=()=>{const a0=P(2,3),a1=P(15,3);ln(x,[a0,a1],OL,7);ln(x,[a0,a1],'#2e2a28',5);ln(x,[[a0[0],a0[1]-1.4],[a1[0],a1[1]-1.4]],'#7a7470',1.2);
  [6,11].forEach(f=>{const q=P(f,3);el(x,q[0],q[1],3.6*k+.6,3.6,'#d8a838',OL,.8,th)});
  const b0=P(15,3),b1=P(22,3);pg(x,[[b0[0],b0[1]-2.6],[b1[0],b1[1]-7*BS],[b1[0],b1[1]+7*BS],[b0[0],b0[1]+2.6]],'#26221f',OL,1);
  el(x,b1[0],b1[1],7*BS*k+.8,7*BS,'#1a1614',null,0,th);
  if(fl>.02){const g=x.createRadialGradient(b1[0],b1[1],0,b1[0],b1[1],7);g.addColorStop(0,t==2?'rgba(220,245,255,'+fl+')':'rgba(255,240,170,'+fl+')');g.addColorStop(1,t==2?'rgba(60,150,255,'+(fl*.6)+')':'rgba(255,120,20,'+(fl*.6)+')');el(x,b1[0],b1[1],6*BS*k+.6,6*BS,g,null,0,th)}
  el(x,b1[0],b1[1],7*BS*k+.8,7*BS,null,RIM,1.8,th);el(x,b1[0],b1[1],7*BS*k+.8,7*BS,null,OL,.6,th)};
 const hub=()=>{el(x,X,Y+3,10,4.2,'#2a2624',OL,1);cyl(x,X,Y-5,Y+2,8.5,3.6,IRON(x,X,8.5),'#5a5450');
  for(let n=0;n<6;n++){const q=n/6*TAU+a;if(Math.sin(q)>-.2)el(x,X+Math.cos(q)*7.4,Y-1.5+Math.sin(q)*3,1,1,'#c8a040',OL,.5)}
  const g=x.createRadialGradient(X-2.5,Y-12,1,X,Y-9,8);g.addColorStop(0,'#ffffff');g.addColorStop(.45,'#b8bcc2');g.addColorStop(1,'#4a4e54');
  x.beginPath();x.ellipse(X,Y-5,7,3,0,0,Math.PI);x.ellipse(X,Y-6,7,7.5,0,0,Math.PI,true);x.closePath();x.fillStyle=g;x.fill();x.strokeStyle=OL;x.lineWidth=1;x.stroke();
  const lid=P(-1.5,14.5);el(x,lid[0],lid[1],4.2,1.8,'#c8ccd0',OL,.8,-.35);el(x,X,Y-13.4,1.4,1.4,'#e8c860',OL,.6)};
 const tank=()=>{const t0=P(-3,1),t1=P(-13,1);ln(x,[t0,t1],OL,10);ln(x,[t0,t1],TK[0],8);ln(x,[[t0[0],t0[1]-2.2],[t1[0],t1[1]-2.2]],TK[1],1.6);
  el(x,t1[0],t1[1],4.6*k+.5,4.6,TK[2],OL,.9,th);
  const Q=(f,r,z)=>[X+f*c-r*s,Y+(f*s+r*c)*.55-z],fin=[];for(let j=0;j<=6;j++)fin.push(Q(-18,-7+j*14/6,14));for(let j=6;j>=0;j--)fin.push(Q(-15,-7+j*14/6,j%2?4:8));
  pg(x,fin,FN[0],FN[1],.9);for(let j=1;j<6;j+=2){const q0=Q(-18,-7+j*14/6,14),q1=Q(-15,-7+j*14/6,4);ln(x,[q0,q1],'rgba(140,100,20,.7)',.8)}
  pg(x,[Q(-5,-4,9),Q(-20,-7.5,15),Q(-20,7.5,15),Q(-5,4,9)],LG(x,0,Y-22,0,Y-6,[[0,'#c07a3c'],[1,'#6a3a14']]),OL,1);
  ln(x,[Q(-6,0,9.5),Q(-19,0,14.5)],'rgba(70,35,10,.5)',1);
  const pa_=P(-2,-1),pb=P(-9,-3),pc=P(-12,2);x.beginPath();x.moveTo(pa_[0],pa_[1]);x.quadraticCurveTo(pb[0],pb[1]+6,pc[0],pc[1]);x.strokeStyle=OL;x.lineWidth=3.4;x.stroke();x.strokeStyle='#6a5040';x.lineWidth=2;x.stroke()};
 if(s<0){nozzle();hub();tank()}else{tank();hub();nozzle()}}

const BASE=mk(60,84,drawBase);
SPR[KF]=[mk(60,84,x=>{drawBase(x);drawHead(x,30,30,.75,0)})];
const FPV={},fUrl=t=>FPV[t]||(FPV[t]=mk(60,84,x=>{drawBase(x);drawHead(x,30,30,.75,0,t)}).toDataURL());
Object.assign(HP,{[KF]:100});SOL.add(KF);BLD.add(KF);DROPK.add(KF);DMGK.add(KF);

// ---------- blueprint & bahan ----------
// kayu: tong & kaki · batu: sabuk tong · besi: kepala, nosel, tangki · Getah Kaktus: bahan bakar (getahnya mudah terbakar)
const cactN=()=>Math.max(st.cact|0,inv.cact|0);
BP.api={n:'Flame Turret',t:'Bangun',d:'Menara penyembur api: membakar musuh di area kerucut.',req:'Blueprint Menara Balista terbuka + kumpulkan 5 Getah Kaktus',ok:()=>!!bpU.balista&&cactN()>=5,pg:()=>[Math.min(5,cactN())+(bpU.balista?1:0),6]};
BL.push({n:'Flame Turret',k:KF,c:{wood:30,stone:20,iron:20,cact:8},bp:'api',ds:'Semburan api kerucut 5 tile · 12 dmg/dtk · bakar 4 dtk'});

// ---------- logika ----------
const FS={},FL=[],FP=[];let scanF=0;
function targets(){const L=en.filter(e=>e.hp>0);try{const X_=window.XPL;X_.wl.forEach(e=>{if(e.hp>0&&!e.sub&&X_.SP[e.sp]&&!L.includes(e))L.push(e)})}catch(_){}return L}
const ctr=i=>[(i%N+.5)*T,(Math.floor(i/N)+.5)*T],headXY=i=>[(i%N)*T+16,(Math.floor(i/N)+1)*T-54];
const muzzle=(i,a)=>{const[X,Y]=headXY(i);return[X+Math.cos(a)*22,Y+Math.sin(a)*22*.55-3]};
function whoosh(x,y){try{const a=A_(x,y,520),o_=P_(x,y);nz(700,.32,.24*a,{...o_,f2:260});nz(2600,.2,.08*a,{...o_,t:'highpass'})}catch(e){}}
function spawn(i,st,dt){const CONE=ft(i).cone,t_=fti(i);const[cx_,cy_]=ctr(i),m=muzzle(i,st.a),n=Math.ceil(dt*70);
 for(let j=0;j<n&&FP.length<500;j++){const sp=(Math.random()-.5)*CONE*1.6,a=st.a+sp,v=200+Math.random()*70,gx=cx_+Math.cos(st.a)*22,gy=cy_+Math.sin(st.a)*22;
  const k_=fRange(i)/(5*T);FP.push({x:gx,y:gy,vx:Math.cos(a)*v*k_,vy:Math.sin(a)*v*k_,z0:gy-m[1],l:0,ml:.5+Math.random()*.25,r:2+Math.random()*2+t_*.6,t:t_})}}
function flameUpd(dt){scanF-=dt;if(scanF<=0){scanF=1;FL.length=0;for(let i=0;i<N*N;i++)if(o[i]===KF)FL.push(i);for(const k in FS)if(o[k]!==KF)delete FS[k];for(const k in FLS)if(o[k]!==KF)delete FLS[k];for(const k in FLT)if(o[k]!==KF)delete FLT[k]}
 for(let n=FP.length-1;n>=0;n--){const q=FP[n];q.l+=dt;if(q.l>=q.ml){FP.splice(n,1);continue}q.x+=q.vx*dt;q.y+=q.vy*dt;q.vx*=1-dt*.8;q.vy*=1-dt*.8}
 if(!FL.length)return;const L=targets();
 FL.forEach(i=>{if(o[i]!==KF)return;const st=FS[i]||(FS[i]={a:.75,a0:.75,cd:.5,fire:0,tk:0,sn:0,ph:Math.random()*6});st.cd-=dt;
  const[cx_,cy_]=ctr(i),RANGE=fRange(i),CONE=ft(i).cone,ti=fti(i);let b=null,bd=RANGE;for(const e of L){const d=Math.hypot(e.x-cx_,e.y-cy_);if(d<bd){bd=d;b=e}}
  let ta;if(b){ta=Math.atan2(b.y-cy_,b.x-cx_);st.a0=ta;st.ph=0}else{st.ph+=dt;ta=st.a0+Math.sin(st.ph*.6)*.9}
  const d=Math.atan2(Math.sin(ta-st.a),Math.cos(ta-st.a)),m=dt*(st.fire>0?2.2:b?5:1.4);st.a+=Math.abs(d)<m?d:Math.sign(d)*m;
  if(st.fire<=0&&b&&st.cd<=0&&Math.abs(d)<.3){st.fire=SPRAY;st.cd=SPRAY+fRl(i);st.tk=0;st.sn=0}
  if(st.fire>0){st.fire-=dt;spawn(i,st,dt);st.sn-=dt;if(st.sn<=0){st.sn=.22;whoosh(cx_,cy_)}
   st.tk-=dt;if(st.tk<=0){st.tk=.25;st.sh=!st.sh;
    for(const e of L){if(e.hp<=0)continue;const dx=e.x-cx_,dy=e.y-cy_,dd=Math.hypot(dx,dy);if(dd>RANGE)continue;const da=Math.abs(Math.atan2(Math.sin(Math.atan2(dy,dx)-st.a),Math.cos(Math.atan2(dy,dx)-st.a)));if(da>CONE&&dd>26)continue;
     const sc=e.sc||1,dps=fDps(i),bu=fBurn(i),bdv=fBd(i),ign=q=>{q.burn=Math.max(q.burn||0,bu);if(!(q.bd>bdv))q.bd=bdv};
     e.hp-=dps*.25;e.fl=.12;ign(e);if(st.sh)tx_(e.x,e.y-36*sc,ft(i).i+' '+Math.round(dps/2),ti==2?'#8ad8ff':'#ff9a3a');
     if(ti>=2)L.forEach(q=>{if(q!==e&&q.hp>0&&!(q.burn>0)&&Math.hypot(q.x-e.x,q.y-e.y)<40){ign(q);fx(q.x,q.y-14,'#8ad8ff',4)}});
     if(typeof e.sp=='string'){e.agro=Math.max(e.agro||0,10);e.gh='t'}}}}})}
const dUF=defUpd;defUpd=function(dt){dUF(dt);try{flameUpd(dt)}catch(e){}};

// ---------- gambar ----------
const dOF=drawObj;drawObj=function(i,k,sp,ox,oy,px){if(k!==KF)return dOF(i,k,sp,ox,oy,px);dOF(i,k,BASE,ox,oy,px);
 const st=FS[i],fl=st&&st.fire>0?.7+.3*Math.sin(performance.now()/40):0;drawHead(cx,ox+30,oy+30,st?st.a:.75,fl,fti(i));
 if(fl){const m=muzzle(i,st.a);lights.push([m[0],m[1],120])}};
function drawFlames(){if(!FP.length)return;cx.save();
 FP.forEach(q=>{const u=q.l/q.ml;if(u<.78)return;const z=q.z0*(1-u)+12*u,r=q.r+16*u;cx.fillStyle='rgba(60,50,45,'+(.35*(1-u)/.22)+')';cx.beginPath();cx.arc(q.x,q.y-z,r,0,TAU);cx.fill()});
 cx.globalCompositeOperation='lighter';
 FP.forEach(q=>{const u=q.l/q.ml;if(u>=.85)return;const z=q.z0*(1-u)+12*u,r=q.r+12*u,X=q.x,Y=q.y-z,al=1-u;
  cx.fillStyle=q.t==2?(u<.4?'rgba(120,190,255,'+(.24*al)+')':'rgba(60,110,255,'+(.22*al)+')'):q.t==1?(u<.3?'rgba(255,120,40,'+(.25*al)+')':'rgba(230,50,15,'+(.25*al)+')'):u<.3?'rgba(255,150,50,'+(.22*al)+')':u<.6?'rgba(255,95,25,'+(.24*al)+')':'rgba(200,45,15,'+(.22*al)+')';cx.beginPath();cx.arc(X,Y,r*1.7,0,TAU);cx.fill();
  cx.fillStyle=q.t==2?(u<.3?'rgba(170,225,255,'+(.5*al)+')':'rgba(80,160,255,'+(.4*al)+')'):u<.3?'rgba(255,235,170,'+(.55*al)+')':'rgba(255,160,60,'+(.4*al)+')';cx.beginPath();cx.arc(X,Y,r*.7,0,TAU);cx.fill()});
 cx.restore()}
function ring(X,Y,RANGE){cx.save();cx.fillStyle='rgba(255,140,60,.08)';cx.beginPath();cx.arc(X,Y,RANGE,0,TAU);cx.fill();cx.setLineDash([8,7]);cx.strokeStyle='rgba(20,28,40,.45)';cx.lineWidth=4;cx.stroke();cx.strokeStyle='rgba(255,160,80,.95)';cx.lineWidth=2;cx.stroke();cx.restore()}
function nearFlame(r){const a=Math.floor(p.x/T),b=Math.floor(p.y/T);for(let y=b-r;y<=b+r;y++)for(let x=a-r;x<=a+r;x++)if(x>=0&&y>=0&&x<N&&y<N&&o[y*N+x]===KF)return y*N+x;return -1}
const dOvF=drawOverlay;drawOverlay=function(){dOvF();if(!started)return;try{
 if(build&&build.k===KF){const[a,b]=front();ring((Math.floor(a/T)+.5)*T,(Math.floor(b/T)+.5)*T,5*T)}
 else if(!build&&!DEMO&&!p.dead){const i=nearFlame(3);if(i>=0){const[X,Y]=ctr(i);ring(X,Y,fRange(i))}}
 drawFlames()}catch(e){}};
const chF=ctxHint;ctxHint=function(){const h=chF();if(h||!started||build||p.dead)return h;const i=nearFlame(1);if(i<0)return h;const st=FS[i];
 return ft(i).i+' '+ft(i).n+' · '+(st&&st.fire>0?'menyembur api!':st&&st.cd>0?'isi ulang '+st.cd.toFixed(1)+' dtk':'siap menyembur')+' · [E] Upgrade'};
const pmF=pm;pm=function(x,y){pmF(x,y);const i=y*N+x;if(ex[i]&&o[i]===KF){mx.fillStyle='#ff7a2a';mx.fillRect(x,y,1,1)}};
// ---------- interaksi & panel upgrade ----------
const facedFlame=()=>{const[a,b]=front(),j=Math.floor(b/T)*N+Math.floor(a/T);if(o[j]==KF)return j;if(facedTower()>=0||o[j]==22)return -1;const k=scan(q=>q==KF);return k>=0&&o[k]==KF?k:-1};
const itF=interact;interact=function(){try{if(started&&!p.dead&&!DLG&&!sleeping&&!build&&!DEMO&&!$('pan').dataset.m&&!NPCS.some(n=>Math.hypot(n.x-p.x,n.y-p.y)<60)){const i=facedFlame();if(i>=0){flSel=i;panel('fl');return}}}catch(e){}itF()};
const chF2=ctxHint;ctxHint=function(){const h=chF2();try{if(started&&!build&&!p.dead&&!(h&&h.startsWith('[E] Bicara'))){const i=facedFlame();if(i>=0)return'[E] Upgrade '+ft(i).n+' · Tingkat '+(fti(i)+1)+'/3'}}catch(e){}return h};
NP.fl=()=>{const i=flSel,ti=fti(i),w=FT[ti],s=fls(i),nx=FT[ti+1],full=s.d>=10&&s.s>=10&&s.r>=10&&s.b>=10;
 const ST=[['d','⚔️','Damage','+10% damage api per level'],['s','⚡','Reload','−4.5% waktu reload per level'],['r','🎯','Jangkauan','+4% jangkauan per level'],['b','♨️','Bakar','+8% damage bakar & +0.2 dtk per level']];
 let h='<div class="hd"><h3>'+w.i+' '+w.n+' · Tingkat '+(ti+1)+'/3</h3><button onclick="panel(null)">✕ Tutup</button></div><small>'+w.d+'<br>Damage '+fDps(i)+'/dtk · Jangkauan '+(fRange(i)/T).toFixed(1)+' tile · Reload '+fRl(i).toFixed(2)+' dtk · Bakar '+fBd(i)+'/dtk selama '+fBurn(i).toFixed(1)+' dtk</small><div class="cards" style="margin-top:10px">';
 ST.forEach(([k,e,n,d])=>{const L_=s[k],mx=L_>=10,c=mx?null:flCost(k,L_,ti);h+=`<button class="${mx||can(c)?'':'no'}" ${mx?'disabled':''} onclick="flS('${k}')"><strong>${e} ${n} Lv ${L_}/10</strong><small>${d}</small>${mx?'<small>✔ Maksimal</small>':costH(c)}</button>`});
 if(nx)h+=`<button class="${full&&can(nx.c)?'':'no'}" ${full?'':'disabled'} onclick="flUp()"><div class="pv"><img src="${fUrl(ti+1)}"></div><strong>${nx.i} Evolusi: ${nx.n}</strong><small>${nx.d}<br>${nx.dps} dmg/dtk · ${nx.rg} tile · reload ${nx.rl} dtk · bakar ${nx.burn} dtk${full?'':'<br>🔒 Maksimalkan semua statistik ke Lv 10 dulu'}</small>${costH(nx.c)}</button>`;
 else h+='<small>🏆 Sudah di evolusi tertinggi</small>';return h+'</div>'};
window.flS=k=>{const i=flSel;if(o[i]!==KF)return;const s=fls(i);if(s[k]>=10)return;const c=flCost(k,s[k],fti(i));if(!can(c)){msg('Bahan kurang');return}pay(c);s[k]++;TF.flup=1;SF.up();msg('✔ '+ft(i).n+' naik: Lv '+s[k]+'/10');panel('fl')};
window.flUp=()=>{const i=flSel;if(o[i]!==KF)return;const s=fls(i),nx=FT[fti(i)+1];if(!nx)return;if(!(s.d>=10&&s.s>=10&&s.r>=10&&s.b>=10)){msg('Semua statistik harus Lv 10 dulu');return}if(!can(nx.c)){msg('Bahan kurang untuk '+nx.n);return}pay(nx.c);FLT[i]=fti(i)+1;FLS[i]={d:0,s:0,r:0,b:0};TF.flup=1;SF.up();msg('✔ Berevolusi jadi '+nx.n+'!\nStatistik mulai dari Lv 0 lagi.',3200);panel('fl')};
PZ.add('fl');
const snapF=snap;snap=function(){const s=snapF();s.fls=FLS;s.flt=FLT;return s};
const applyF=applySave;applySave=function(s,boot){const r=applyF(s,boot);if(r){for(const i in FLS)delete FLS[i];for(const i in FLT)delete FLT[i];Object.assign(FLS,s.fls||{});Object.assign(FLT,s.flt||{})}return r};window.applySave=applySave;
GP.push(['🔥','Flame Turret',['Blueprint terbuka setelah Blueprint <b>Menara Balista</b> dan kamu mengumpulkan <b>5 Getah Kaktus</b>','Bahan: 30 kayu, 20 batu, 20 besi, 8 Getah Kaktus (bahan bakar)','Menyembur api kerucut: 5 tile, 12 damage/detik selama 2 detik, bakar 4 detik, reload 3 detik','Menyerang zombie dan <b>semua hewan agresif</b> (serigala, beruang, buaya, kalajengking, babi hutan) di jangkauan, kecuali yang bersembunyi di air/pasir','Hadap menara, tekan <b>E</b>: naikkan Damage, Reload, Jangkauan, Bakar (maks. Lv 10)','Evolusi (semua statistik Lv 10): Flame Turret → <b>Inferno Turret</b> → <b>Naga Api Biru</b> (api menjalar)']]);
window.FLAME={KF,FS,FP,FLS,FLT,FT};
}catch(e){console.warn('Flame Turret gagal dimuat',e)}})();

/* =====================================================================
   SERBUAN ZOMBIE — event malam langka
   - Peluang serangan naik tiap malam yang tenang, reset setelah serbuan (tidak tiap malam)
   - Gerombolan dipimpin Panglima, datang bergelombang 20:00 sampai 03:00
   - Warga berlindung otomatis, Penjaga melawan, menara menembak
   - Hadiah diberikan bila desa bertahan (Ketahanan Desa > 0 sampai pukul 03:00)
   Konsol (untuk uji coba): SERBUAN.paksa()  SERBUAN.ancaman(90)  SERBUAN.status()
   ===================================================================== */
(function(){try{
const $e=id=>document.getElementById(id);
const SG={thr:5,quiet:0,ev:-1,cool:0,tonight:0,fin:1,on:0,over:0,wave:0,assault:0,broken:0,ldKilled:0,ldAlive:0,ldH:1,ld:null,
 integ:100,lost:0,down:0,k0:0,ang:0,stx:0,sty:0,q:[],qT:0,seen:new Set(),resume:0,shelter:0,cry:'',cryT:0,peak:0};
const dayN=()=>Math.floor((8+t/HS_)/24);
const sgT=()=>{const h=hr();return h>=20?h-20:h<3?h+4:-1};   // 0..7 selama jendela serbuan, -1 di luar
const WT=[0,1.1,2.2,3.3,4.4,5.5],NW=WT.length,FINAL=4.4;     // jam permainan (dari 20:00) tiap gelombang
const thrEff=()=>Math.min(85,Math.round(SG.thr+2*((VLG&&VLG.lv)||1)-2));
const snd=k=>{try{SF[k]&&SF[k]()}catch(e){}};
const DIRS=['→ Timur','↘ Tenggara','↓ Selatan','↙ Barat Daya','← Barat','↖ Barat Laut','↑ Utara','↗ Timur Laut'];
const dirOf=a=>DIRS[((Math.round(a/(Math.PI/4))%8)+8)%8];
const alive=()=>en.filter(e=>e.sg&&e.hp>0);
const leaderOn=()=>SG.ld&&SG.ld.hp>0&&en.includes(SG.ld)?SG.ld:null;

/* ---------- elemen tampilan ---------- */
function buildUI(){
 if($e('sgz'))return;
 const cv=document.getElementById('g');
 const v=document.createElement('div');v.id='sgv';(cv&&cv.parentNode)?cv.parentNode.insertBefore(v,cv.nextSibling):document.body.appendChild(v);
 const P=document.createElement('div');P.id='sgz';P.className='f pn';P.style.display='none';
 P.innerHTML='<div class="sgh"><b id="sgn"></b><span id="sgk"></span></div>'
  +'<div class="sgx" id="sgx"></div>'
  +'<div class="sgr" id="sgir"><label>🛡 Ketahanan Desa</label><span class="bar"><i id="sgi"></i></span><em id="sgit"></em></div>'
  +'<div class="sgr ld" id="sgldr"><label id="sgln"></label><span class="bar"><i id="sgl"></i></span><em id="sglt"></em></div>'
  +'<div class="sgs" id="sgs"></div>'
  +'<div class="sgp" id="sgpw"><i id="sgp"></i></div><div class="sgt"><span>20:00</span><span>03:00</span></div>';
 document.body.appendChild(P);
 const B=document.createElement('div');B.id='sgb';document.body.appendChild(B);
 const R_=document.createElement('div');R_.id='sgr';R_.style.display='none';document.body.appendChild(R_);
}
function banner(title,sub,cls){
 const B=$e('sgb');if(!B)return;B.className='';void B.offsetWidth;
 B.innerHTML='<h2>'+title+'</h2>'+(sub?'<p>'+sub+'</p>':'');B.className='on '+(cls||'');
 clearTimeout(banner.h);banner.h=setTimeout(()=>{B.className=''},4200)}

/* ---------- jadwal peluang serbuan ---------- */
function quietNight(){SG.quiet++;SG.thr=Math.min(85,SG.thr+14)}
function evalNight(){
 SG.ev=dayN();SG.fin=0;SG.tonight=0;SG.shelter=0;
 if(SG.cool>0){SG.cool=0;quietNight();return}                 // malam setelah serbuan selalu tenang
 if(SG.ev<2){quietNight();return}                              // dua malam pertama aman
 if(Math.random()*100<thrEff()){
  SG.tonight=1;
  banner('⚠ FIRASAT BURUK','Gerombolan zombie akan menyerbu desa malam ini','warn');
  msg('🌫 Kabut pekat turun dari hutan\nGerombolan zombie dipimpin seorang Panglima akan menyerbu desa pukul 20:00.\nPerkuat pagar, bangun menara, dan tugaskan Penjaga di menu Desa.',7000);
  snd('horn');
 }else quietNight()}
function callShelter(){
 if(SG.shelter)return;SG.shelter=1;
 msg('🔔 Lonceng desa berbunyi!\nWarga berlindung di pondok, para Penjaga bersiaga.',4200);
 const vs=VIL.filter(v=>v.st!='travel'&&v.hp!=0);
 if(vs[0])vsay(vs[0],'Semua ke pondok! Cepat!',4);
 const gd=VIL.find(v=>v.role=='jaga');if(gd)vsay(gd,'Aku jaga garis depan. Bertahan!',5)}

/* ---------- membuat zombie serbuan ---------- */
function pickStage(){
 for(let n=0;n<50;n++){const a=R(0,6.283),d=R(400,470),x=HOME.x+Math.cos(a)*d,y=HOME.y+Math.sin(a)*d;
  if(!bx(x,y,10,0)&&!bx(x+60,y,10,0)&&!bx(x-60,y,10,0)&&!bx(x,y+60,10,0)&&!bx(x,y-60,10,0)){SG.ang=a;SG.stx=x;SG.sty=y;return}}
 SG.ang=0;SG.stx=HOME.x+420;SG.sty=HOME.y}
function sgSpawn(kind){
 const n0=en.length;spawn(kind,1);if(en.length<=n0)return null;
 const e=en[en.length-1];e.sg=1;e.tg=1;
 for(let k=0;k<12;k++){const a=R(0,6.283),r=R(20,130),x=SG.stx+Math.cos(a)*r,y=SG.sty+Math.sin(a)*r;if(!bx(x,y,8,0)){e.x=x;e.y=y;e.wx=x;e.wy=y;break}}
 e.sp0=e.sp;return e}
function spawnLeader(ratio){
 const e=sgSpawn('w');if(!e)return;
 const H=Math.min(950,480+70*(VLG.lv-1)+12*(plv-1));
 Object.assign(e,{kind:'L',hp:Math.max(10,H*(ratio||1)),mhp:H,sp:46,sp0:46,dm:24,sc:1.75,wd:30,ld:1,
  pal:{s:'#9a2f2f',sh:'#220c12',p:'#14080b',h:'#5a1014'}});
 e.tg=SG.assault?1:0;e.wx=e.x;e.wy=e.y;e.wt=1e9;
 SG.ld=e;SG.ldAlive=1}
function doWave(i){
 const L=VLG.lv,k=Math.min(1.5,1+(plv-1)*.035+(L-1)*.07);
 let n=Math.min(17,Math.round((4+i*1.3)*k+L-1));
 for(let j=0;j<n;j++){const r=Math.random();SG.q.push(i>=1&&r<.07+.025*i?'b':r<.40?'r':'w')}
 if(i==NW-1)SG.q.push('b','b');
 if(i>0){
  msg('🧟 Gelombang '+(i+1)+'/'+NW+'\n'+(n+(i==NW-1?2:0))+' zombie datang dari arah '+dirOf(SG.ang).replace(/^\S+\s/,'')+(leaderOn()?'\nPanglima menyemangati pasukannya':''),3600);
  snd('groan')}
 const C_=['Hancurkan desa mereka!','Tak ada yang selamat malam ini!','Maju! Jangan beri ampun!','Serbu! Serbu!','Rrraaagh!'];
 SG.cry=pick(C_);SG.cryT=3.2}

/* ---------- mulai & akhir serbuan ---------- */
function startSiege(){
 SG.on=1;SG.over=0;SG.fin=0;SG.wave=0;SG.assault=0;SG.broken=0;SG.ldKilled=0;SG.integ=100;SG.lost=0;SG.down=0;SG.peak=0;
 SG.q.length=0;SG.k0=st.kill;SG.seen.clear();raid.done=1;
 pickStage();spawnLeader(1);
 banner('🧟 SERBUAN ZOMBIE','Pertahankan desa sampai pukul 03:00','war');
 msg('🧟 Serbuan zombie dimulai!\nPanglima Gerombolan memimpin pasukan dari arah '+dirOf(SG.ang).replace(/^\S+\s/,'')+'.',5200);
 snd('horn');try{SHK=Math.max(SHK,.5)}catch(e){}
 const gd=VIL.find(v=>v.role=='jaga'&&!v.hurt);if(gd)vsay(gd,'Mereka datang! Siap tempur!',4)}
function assaultNow(){
 SG.assault=1;const ld=leaderOn();if(ld){ld.tg=1;ld.wt=0}
 banner('🔥 SERBUAN TERAKHIR','Panglima memimpin pasukannya langsung ke desa','war');
 msg('🔥 Serbuan terakhir!\nPanglima menyerbu desa bersama sisa pasukannya.',4200);snd('horn')}
function leaderDown(){
 SG.broken=1;SG.ldKilled=1;SG.ldAlive=0;SG.q.length=Math.min(SG.q.length,4);
 const L_=SG.ld;if(L_)burst(L_.x,L_.y-30,['#ff5a3a','#ffd0b0','#3a0a0a','#fff'],46,160);
 try{SHK=Math.max(SHK,.8)}catch(e){}
 en.forEach(e=>{if(e.sg){e.hp=Math.min(e.hp,Math.max(1,e.mhp*.55))}});
 gainXp(120);snd('zdie');
 banner('👑 PANGLIMA TUMBANG','Gerombolan kehilangan pemimpin dan kacau balau','win');
 msg('👑 Panglima Gerombolan tumbang!\nSisa zombie melemah. Habisi mereka sebelum pukul 03:00.',5200)}
function endSiege(ok){
 if(SG.over)return;SG.over=1;SG.on=0;SG.fin=1;SG.tonight=0;SG.q.length=0;
 const left=alive();left.forEach(e=>burst(e.x,e.y-14,['#7a8a6a','#3a3a2a','#222'],10,60));
 for(let i=en.length-1;i>=0;i--)if(en[i].sg)en.splice(i,1);
 const res={ok,kills:Math.max(0,st.kill-SG.k0),lost:SG.lost,down:SG.down,integ:Math.round(SG.integ),ld:SG.ldKilled,rw:null,early:SG.broken&&!left.length&&sgT()>=0};
 if(ok){
  const q=Math.max(.5,res.integ/100),kl=res.kills,ld=res.ld;
  const rw={coin:Math.round((70+35*VLG.lv+kl*2)*q)+(ld?120:0),iron:Math.round(6+kl/3)+(ld?8:0),med:2+(ld?2:0)+(res.down?0:1),
   xp:Math.round((160+kl*4)*(ld?1.8:1))};
  if(ld)rw.skp=1;
  give(rw);res.rw=rw;
  [0,1,2].forEach(i=>{try{addRep(i,res.down?2:4)}catch(e){}});
  VIL.slice(0,3).forEach((v,i)=>{if(v.st!='travel')vsay(v,pick(['Desa kita selamat!','Terima kasih, Penjaga!','Fajar masih jauh, tapi kita bertahan.']),5)});
  banner('🏡 DESA BERTAHAN','Gerombolan zombie mundur ke dalam hutan','win');
  msg('🏡 Desa berhasil dipertahankan!\nHadiah: 🪙'+rw.coin+' 🔩'+rw.iron+' 🩹'+rw.med+' ⭐'+rw.xp+(rw.skp?' 🧠1':''),7000);
  snd('up');snd('coin')
 }else{
  banner('💀 DESA JATUH','Pertahanan runtuh. Gerombolan menjarah lalu pergi','lose');
  msg('💀 Desa jatuh!\nPertahanan runtuh sebelum pukul 03:00. Tidak ada hadiah kali ini.',6000);snd('die')}
 SG.cool=1;SG.thr=5;SG.quiet=0;SG.ld=null;SG.ldAlive=0;
 showReport(res)}
function showReport(r){
 const P=$e('sgr');if(!P)return;
 const row=(a,b)=>'<div><span>'+a+'</span><b>'+b+'</b></div>';
 P.innerHTML='<div class="sgrc '+(r.ok?'ok':'no')+'"><h3>'+(r.ok?'🏡 Desa Bertahan!':'💀 Desa Jatuh')+'</h3>'
  +'<p>'+(r.ok?(r.early?'Panglima tumbang dan sisa gerombolan dihabisi sebelum pukul 03:00.':'Kalian bertahan sampai pukul 03:00. Gerombolan mundur ke hutan.'):'Ketahanan Desa habis sebelum pukul 03:00.')+'</p>'
  +'<div class="sgg">'+row('Zombie dibasmi',r.kills)+row('Panglima','👑 '+(r.ld?'Tumbang':'Lolos'))+row('Ketahanan akhir',r.integ+'%')+row('Bangunan hancur',r.lost)+row('Warga tumbang',r.down)+'</div>'
  +(r.rw?'<div class="sgw"><em>Hadiah</em><span>🪙 '+r.rw.coin+'</span><span>🔩 '+r.rw.iron+'</span><span>🩹 '+r.rw.med+'</span><span>⭐ '+r.rw.xp+'</span>'+(r.rw.skp?'<span>🧠 +1 poin skill</span>':'')+'</div>':'')
  +'<button type="button" id="sgok">Lanjutkan</button></div>';
 P.style.display='flex';
 const cl=()=>{P.style.display='none'};$e('sgok').onclick=cl;clearTimeout(showReport.h);showReport.h=setTimeout(cl,30000)}

/* ---------- tick utama (detik waktu permainan) ---------- */
function sgTick(dg){
 const h=hr(),dn=dayN();
 if(SG.resume){SG.resume=0;
  if(SG.on){pickStageKeep();if(SG.ldAlive&&!SG.broken)spawnLeader(SG.ldH);
   const n=Math.min(8,4+VLG.lv);for(let j=0;j<n;j++)SG.q.push(Math.random()<.3?'r':'w');
   msg('🧟 Serbuan zombie masih berlangsung!\nGerombolan kembali menyerbu desa.',4200)}}
 if(!SG.on){
  if(h>=6&&h<17&&SG.ev<dn-1){SG.ev=dn-1;quietNight()}          // malam yang terlewat (tidur) tetap menambah ancaman
  if(h>=17&&h<20&&SG.ev<dn)evalNight();
  if(SG.tonight&&!SG.fin){
   if(h>=18)raid.done=1;                                        // serangan malam biasa dilewati di malam serbuan
   if(h>=18.5&&h<20)callShelter();
   const s=sgT();
   if(s>=0&&s<6.5)startSiege();
   else if(h>=3&&h<17){SG.tonight=0;SG.fin=1}
  }
  return}
 /* --- serbuan berlangsung --- */
 const s=sgT();
 if(s<0&&h>=3){endSiege(SG.integ>0);return}
 if(!SG.broken&&SG.wave<NW&&s>=WT[SG.wave]){doWave(SG.wave);SG.wave++}
 if(!SG.assault&&!SG.broken&&s>=FINAL)assaultNow();
 // antrean munculnya zombie
 SG.qT-=dg;if(SG.q.length&&SG.qT<=0){sgSpawn(SG.q.shift());SG.qT=.32}
 // panglima & semangat pasukan
 const ld=leaderOn();
 en.forEach(e=>{if(!e.sg||e.ld)return;if(!e.sp0)e.sp0=e.sp;
  const near=ld&&Math.hypot(e.x-ld.x,e.y-ld.y)<260;e.sp=e.sp0*(near?1.2:SG.broken?.8:1)});
 if(ld&&!SG.assault){ld.tg=0;ld.wt=1e9;if(Math.hypot(ld.wx-SG.stx,ld.wy-SG.sty)>200){ld.wx=SG.stx;ld.wy=SG.sty}}
 if(SG.ld&&!ld){if(SG.ld.hp<=0&&!SG.broken)leaderDown();SG.ld=null;SG.ldAlive=0}
 if(SG.cryT>0)SG.cryT-=dg;
 // tekanan: zombie yang menembus ke pusat desa menggerus Ketahanan
 const camp=en.filter(e=>e.sg&&e.hp>0&&Math.hypot(e.x-HOME.x,e.y-HOME.y)<95).length;
 if(camp)SG.integ=Math.max(0,SG.integ-dg*.35*Math.min(5,camp));
 // warga yang tumbang
 VIL.forEach((v,i)=>{if(v.hp<=0&&!SG.seen.has(v)){SG.seen.add(v);SG.down++;SG.integ=Math.max(0,SG.integ-10)}});
 SG.peak=Math.max(SG.peak,alive().length);
 if(SG.integ<=0){endSiege(false);return}
 if(SG.broken&&!SG.q.length&&!alive().length)endSiege(true)}
function pickStageKeep(){if(!SG.stx)pickStage()}

/* ---------- tampilan HUD ---------- */
function ui(){
 const P=$e('sgz');if(!P)return;
 const pre=SG.tonight&&!SG.fin&&!SG.on,show=SG.on||pre;
 P.style.display=show?'block':'none';document.body.classList.toggle('sg-on',!!SG.on);
 const c=$e('clk');
 if(c){let tx,cl;
  if(SG.on){tx='☠ SERBUAN BERLANGSUNG';cl='r'}else if(pre){tx='⚠ Serbuan malam ini!';cl='r'}
  else{const v=thrEff();tx='☠ Ancaman serbuan: '+v+'%';cl=v>=60?'r':v>=30?'a':'g'}
  c.innerHTML+='<br><small class="sgc '+cl+'">'+tx+'</small>'}
 if(!show)return;
 const s=sgT();
 if(pre){$e('sgn').textContent='⚠ SERBUAN MALAM INI';$e('sgk').textContent='mulai 20:00';
  $e('sgx').style.display='block';$e('sgx').textContent='Siapkan menara, pagar, dan Penjaga. Warga akan berlindung otomatis; kamu tidak bisa tidur malam ini.';
  ['sgir','sgldr','sgs','sgpw'].forEach(i=>$e(i).style.display='none');document.querySelector('#sgz .sgt').style.display='none';return}
 $e('sgx').style.display='none';['sgir','sgs','sgpw'].forEach(i=>$e(i).style.display='');document.querySelector('#sgz .sgt').style.display='';
 $e('sgn').textContent=SG.assault?'🔥 SERBUAN TERAKHIR':'🧟 SERBUAN ZOMBIE';
 $e('sgk').textContent='Gelombang '+Math.min(SG.wave,NW)+'/'+NW;
 $e('sgi').style.width=Math.max(0,SG.integ)+'%';$e('sgi').className=SG.integ<30?'lo':SG.integ<60?'md':'';
 $e('sgit').textContent=Math.round(SG.integ)+'%';
 const ld=leaderOn(),lr=$e('sgldr');
 if(ld){lr.style.display='';const dx=ld.x-p.x,dy=ld.y-p.y;
  $e('sgln').textContent='👑 Panglima '+dirOf(Math.atan2(dy,dx)).split(' ')[0];
  $e('sgl').style.width=Math.max(0,ld.hp/ld.mhp*100)+'%';$e('sglt').textContent=Math.round(Math.hypot(dx,dy)/T)+' petak'}
 else if(SG.ldKilled){lr.style.display='';$e('sgln').textContent='👑 Panglima tumbang';$e('sgl').style.width='0%';$e('sglt').textContent='✔'}
 else lr.style.display='none';
 $e('sgs').innerHTML='Zombie tersisa <b>'+(alive().length+SG.q.length)+'</b> · Dibasmi <b>'+Math.max(0,st.kill-SG.k0)+'</b>';
 $e('sgp').style.width=Math.max(0,Math.min(100,(s<0?7:s)/7*100))+'%'}

/* ---------- sambungkan ke game ---------- */
const upS=update;
update=function(dt){
 if(sleeping>0&&(SG.on||(SG.tonight&&!SG.fin))){sleeping=0;msg('Tidak bisa tidur!\nFirasat buruk: gerombolan zombie akan menyerbu desa malam ini',3200)}
 const t0=t;upS(dt);const dg=t-t0;if(dg>0&&started)sgTick(dg)};
const hdS=hud;hud=function(){hdS();ui()};
// warga berlindung otomatis; penjaga tetap bertugas
const rvS=restV;restV=function(v){
 if(v.role!='jaga'&&(SG.on||(SG.tonight&&!SG.fin&&hr()>=18.5&&hr()<20)))return true;
 return rvS(v)};
// penjaga lebih tangguh saat serbuan
const vgS=vGuard;vGuard=function(v,dt){
 const had=v.atk,r=vgS(v,dt);
 if(SG.on&&r&&had===0&&v.atk>0&&v.atk<.01){const e=enemyNear(v.x,v.y,56);if(e){const x=Math.round((6+2*VLG.lv)*vmul());e.hp-=x;tx_(e.x+8,e.y-44,'-'+x,'#8cf')}}
 return r};
// hitung bangunan yang dihancurkan gerombolan
const bbS=bBreak;bBreak=function(ti){
 try{if(SG.on&&SG.integ>0){const x=(ti%N)*T+16,y=Math.floor(ti/N)*T+16;
  if(en.some(e=>e.sg&&e.hp>0&&Math.hypot(e.x-x,e.y-y)<110)){SG.lost++;SG.integ=Math.max(0,SG.integ-(o[ti]==28?7:3))}}}catch(e){}
 return bbS.apply(this,arguments)};
// mati saat serbuan: zombie serbuan tidak ikut terhapus
const rsS=respawn;respawn=function(){
 const keep=en.filter(e=>e.sg&&e.hp>0);rsS();
 keep.forEach(e=>{const d=Math.hypot(e.x-HOME.x,e.y-HOME.y);if(d<170){const a=Math.atan2(e.y-HOME.y,e.x-HOME.x),x=HOME.x+Math.cos(a)*190,y=HOME.y+Math.sin(a)*190;if(!bx(x,y,8,0)){e.x=x;e.y=y}}});
 en.push(...keep)};
// penanda Panglima di dunia: aura, mahkota, nama, teriakan
const vpS=vilPush;vilPush=function(L){
 vpS(L);const e=leaderOn();if(!e)return;
 L.push({y:e.y-.6,f:()=>{cx.save();const r=26*e.sc/1.75+Math.sin(t*4)*3;cx.globalAlpha=.30+.10*Math.sin(t*5);cx.fillStyle='#d02020';
  cx.beginPath();cx.ellipse(e.x,e.y-2,r*1.35,r*.55,0,0,7);cx.fill();cx.globalAlpha=.5;cx.strokeStyle='#ff6a4a';cx.lineWidth=1.5;cx.stroke();cx.restore()}});
 L.push({y:e.y+.6,f:()=>{const hy=e.y-35*e.sc-4,x=Math.round(e.x);cx.save();
  cx.fillStyle='#ffcf3a';cx.fillRect(x-8,hy,16,4);[-8,-3,2,7].forEach(o_=>cx.fillRect(x+o_-1,hy-5,3,6));cx.fillStyle='#c0392b';cx.fillRect(x-1,hy-2,2,2);
  cx.textAlign='center';cx.font='bold 10px sans-serif';cx.fillStyle='#000';cx.fillText('PANGLIMA GEROMBOLAN',x+1,hy-17);cx.fillStyle='#ffb0a0';cx.fillText('PANGLIMA GEROMBOLAN',x,hy-18);
  if(SG.cryT>0){cx.globalAlpha=Math.min(1,SG.cryT);cx.font='bold 11px sans-serif';const w=cx.measureText(SG.cry).width+12;
   cx.fillStyle='rgba(20,6,8,.88)';cx.fillRect(x-w/2,hy-42,w,16);cx.fillStyle='#ffd0c0';cx.fillText(SG.cry,x,hy-30)}
  cx.restore()}})};
// simpan & muat
const snS=snap;snap=function(){const s=snS(),ld=SG.ld;
 s.sgz={thr:SG.thr,quiet:SG.quiet,ev:SG.ev,cool:SG.cool,tonight:SG.tonight,fin:SG.fin,on:SG.on,wave:SG.wave,assault:SG.assault,broken:SG.broken,
  ldK:SG.ldKilled,ldA:SG.ldAlive,ldH:ld&&ld.mhp?ld.hp/ld.mhp:SG.ldH,integ:SG.integ,lost:SG.lost,down:SG.down,kk:SG.on?Math.max(0,st.kill-SG.k0):0,ang:SG.ang,stx:SG.stx,sty:SG.sty};
 return s};
const apS=applySave;applySave=function(s,boot){const r=apS(s,boot);if(r)loadSG(s&&s.sgz);return r};
function loadSG(z){
 SG.q.length=0;SG.ld=null;SG.seen.clear();SG.over=0;SG.resume=0;SG.cry='';SG.cryT=0;SG.shelter=0;
 if(!z){Object.assign(SG,{thr:5,quiet:0,cool:0,tonight:0,fin:1,on:0,wave:0,assault:0,broken:0,ldKilled:0,ldAlive:0,ldH:1,integ:100,lost:0,down:0});
  SG.ev=hr()>=17?dayN():dayN()-1;return}
 Object.assign(SG,{thr:z.thr,quiet:z.quiet,ev:z.ev,cool:z.cool,tonight:z.tonight,fin:z.fin,on:z.on,wave:z.wave,assault:z.assault,broken:z.broken,
  ldKilled:z.ldK,ldAlive:z.ldA,ldH:z.ldH,integ:z.integ,lost:z.lost,down:z.down,ang:z.ang||0,stx:z.stx||0,sty:z.sty||0});
 if(SG.on){SG.k0=st.kill-(z.kk||0);SG.resume=1}}
/* alat uji lewat konsol */
window.SERBUAN={
 paksa(){let d=dayN();if(hr()>=19.5)d++;t=(d*24+11.5)*HS_;SG.ev=d;SG.tonight=1;SG.fin=0;SG.on=0;SG.cool=0;SG.shelter=0;SG.over=0;
  msg('🧪 Uji coba: waktu dimajukan ke 19:30, serbuan akan dimulai pukul 20:00',3500);return 'ok'},
 ancaman(n){SG.thr=Math.max(0,Math.min(100,n|0));return thrEff()},
 status:()=>({ancaman:thrEff(),tenang:SG.quiet,malamIni:!!SG.tonight,berlangsung:!!SG.on,gelombang:SG.wave,ketahanan:Math.round(SG.integ),zombie:alive().length+SG.q.length,panglima:!!leaderOn()}),
 _:SG};
buildUI();loadSG(null);
}catch(err){console.error('Serbuan Zombie gagal dimuat:',err)}})();
/* ===================================================================
   HUD v3 — kartu pemain berpotret, misi ringkas, notifikasi disaring
   =================================================================== */
(function(){try{
 const pad=n=>(n<10?'0':'')+n;
 const setT=(el,v)=>{if(el&&el.textContent!==v)el.textContent=v};

 /* ---- potret karakter (kepala saja, digambar dengan sprite yang sama dengan di dunia) ---- */
 let ptDone=0;
 function drawPT(){
  const c=$('ptc');if(!c)return;
  const g=c.getContext('2d'),old=cx,pr=p.raft,pd=p.dead;
  g.clearRect(0,0,64,64);g.imageSmoothingEnabled=false;
  cx=old;p.raft=pr;p.dead=pd;hbFace(c);ptDone=1;return;cx=g;
  try{}
  catch(e){console.error('potret gagal',e)}
  finally{cx=old;p.raft=pr;p.dead=pd}
  ptDone=1;
 }

 /* ---- pembaruan HUD tiap frame ---- */
 function newHud(){
  if(!started)return;
  if(!ptDone)drawPT();
  setT($('pnm'),(typeof PN!=='undefined'&&PN)?PN:'Penyintas');
  const sp=$('psp');if(sp){const v=skp>0?'block':'none';if(sp.style.display!==v)sp.style.display=v}
  setT($('th'),Math.max(0,Math.round(p.hp))+'/'+MH());
  /* teks tipis tidak ikut tampil saat panel terbuka */
  const th=$('thin'),pv=$('pan').style.display==='block';
  if(th&&th.style.visibility!==(pv?'hidden':''))th.style.visibility=pv?'hidden':'';
 }
 const hudV3=hud;
 hud=function(){hudV3();try{newHud()}catch(e){if(!hud.err){hud.err=1;console.error('HUD v3',e)}}};

 /* ---- pelacak misi: judul + progres saja (tanpa judul bagian, tips, harian, tombol G) ---- */
 const qln=(l,v,n)=>'<div class="q"><div class="l"><span>'+l+'</span><b>'+v+'/'+n+'</b></div><div class="t"><i style="width:'+Math.min(100,v/n*100)+'%"></i></div></div>';
 tracker=function(){
  if(tuti<TUT.length){const s=TUT[tuti];return qln(s.g,Math.min(s.m,s.f()),s.m)}
  let h='';
  const c=STORY[storyI];
  if(c){const v=Math.min(c.m,c.f());h+=v>=c.m?'<div class="q"><div class="go">❗ Temui '+whoName(c.who)+'</div></div>':qln(c.g,v,c.m)}
  const q=QS[qi];
  if(q){const v=Math.min(q.n,st[q.k]-qb);h+=v>=q.n?'<div class="q"><div class="go">❗ Lapor ke Pak Tarno</div></div>':qln(q.t,v,q.n)}
  return h;
 };

 /* ---- notifikasi: yang penting tetap kartu, yang gagal/sepele jadi teks tipis, yang tidak berguna dibuang ---- */
 const msgCard=msg;
 const DROP=/^(Tekan H|Tampilan ringkas|Tampilan lengkap|🧭 Penunjuk arah|🤝|🌲|❄|🏜|🐊|🌑|📜 Misi harian baru)/;
 const KEEP=/^(⚠|💥|🆘|🏆|📘|⭐|📖|✔|🎓|📜|Misi harian selesai)/;
 let thT=0;
 function thin(s,ms){
  const e=$('thin');if(!e)return;
  const t=String(s).split('\n')[0].replace(/^[^\p{L}\p{N}"'(]+/u,'').trim();
  if(!t)return;
  try{auMsg(s)}catch(_){}
  e.textContent=t;e.classList.remove('on');void e.offsetWidth;e.classList.add('on');
  clearTimeout(thT);thT=setTimeout(()=>e.classList.remove('on'),Math.min(3600,Math.max(1800,ms||2000)));
 }
 msg=function(s,ms){
  s=String(s);
  if(DROP.test(s))return;
  if(KEEP.test(s)){if(/^📜/.test(s))s=s.split('\n')[0];return msgCard(s,ms)}
  thin(s,ms);
 };

 /* ---- daftar tombol dipindah ke Menu ▸ Panduan ---- */
 GP.push(['⌨️','Tombol',[
  '<b>WASD / panah</b> jalan · <b>Shift</b> lari · <b>Spasi / klik</b> serang &amp; panen · <b>E</b> interaksi',
  '<b>1-4</b> alat &amp; senjata · <b>5-7</b> slot cepat · <b>Tab</b> tas',
  '<b>B</b> bangun · <b>X</b> bongkar · <b>U</b> desa · <b>M</b> menu · <b>Esc</b> jeda',
  '<b>Q</b> peta lengkap · <b>G</b> penunjuk arah · <b>J</b> sembunyikan misi · <b>Z</b> tampilan ringkas · <b>L</b> jurnal penjelajah',
  '<b>K</b> skill · <b>T</b> prestasi · <b>N</b> blueprint · <b>P</b> reputasi · <b>F</b> simpan &amp; muat · <b>O</b> suara · <b>V</b> bisukan · <b>H</b> panduan']]);
 if(typeof MENU!=='undefined')MENU.forEach(x=>{if(x[0]=='h')x[2]='Cara bermain &amp; daftar tombol'});
}catch(err){console.error('HUD v3 gagal dimuat:',err)}})();
/* ===================================================================
   HUD v4 — ikon pixel buatan sendiri, shortcut, level, peringatan
   =================================================================== */
(function(){try{
 /* ---- ikon pixel 12x12 (garis tepi gelap dibuat otomatis) ---- */
 const PAL={r:'#e5483f',R:'#a82a2a',w:'#fff6df',y:'#ffd94a',Y:'#e0951c',b:'#5cc8f0',B:'#2b7fc4',n:'#a8682f',N:'#6e401c',s:'#c9d0d8',S:'#7d8794',g:'#6fbf4a',m:'#d9794a',M:'#a34a2a',k:'#2a1a10'};
 const ART={
  heart:['............','..rr....rr..','.rwrr..rrrr.','rwrrrrrrrrrr','rrrrrrrrrrrR','rrrrrrrrrrRR','.rrrrrrrrRR.','..rrrrrrRR..','...rrrrRR...','....rrRR....','.....RR.....','............'],
  bolt:['......yyyy..','.....yyyY...','....yyyY....','...yyyY.....','..yyyyyyyy..','..YYYyyyY...','.....yyY....','....yyY.....','....yY......','...yY.......','...Y........','............'],
  meat:['............','.....mmmm...','...mmmmmmm..','..mmwmmmmmm.','..mwmmmmmmm.','..mmmmmmmMM.','...mmmmmMMM.','...wMMMMMM..','..ww.MMMM...','wwww........','ww.w........','.ww.........'],
  drop:['.....bb.....','.....bb.....','....bbbb....','...bbbbbB...','..bbbbbbbB..','..bwbbbbbB..','.bwbbbbbbbB.','.bwbbbbbbBB.','.bbbbbbbBBB.','..bbbbbBBB..','...BBBBBB...','............'],
  house:['.....rr.....','....rrrr.NN.','...rrrrrrNN.','..rrrrrrrrN.','.rrrrrrrrrr.','RRRRRRRRRRRR','.wwwwwwwwww.','.wbbwwwwwww.','.wbbwwNNNww.','.wwwwwNNNww.','.wwwwwNyNww.','.wwwwwNNNww.'],
  pick:['............','..sssssss...','.sSSSSSSsss.','.S.....nnSss','......nnN.Ss','.....nnN..Ss','....nnN...Ss','...nnN.....S','..nnN.......','.nnN........','nnN.........','NN..........'],
  village:['...r........','..rrr.......','.rrrrr...g..','rrrrrrr.ggg.','RRRRRRRggggg','.wwwww.YYYY.','.wbwww.YYYYY','.wwwwwyyyyyy','.wwNNwwnnnn.','.wwNNwwnbbn.','.wwNNwwnbNn.','.wwNNwwnnNn.'],
  gear:['.....ss.....','..s.ssss.s..','.sssssssSss.','..ssSSSSss..','.ssSS..SSss.','sssS....Ssss','sssS....SssS','.ssSS..SSsS.','..sssSSsSS..','.sssssssSSS.','..S.sSSS.S..','.....SS.....'],
  sun:['.....y......','.y...y...y..','..y.....y...','....yyyy....','...ywyyyY...','yy.yyyyyY.yy','...yyyyyY...','...yyyyYY...','....YYYY....','..y.....y...','.y...y...y..','.....y......'],
  moon:['....wwww....','..wwwss.....','.wwss.......','.wws........','wwws........','wwws........','wwwss.......','wwwwss....s.','.wwwwsssssS.','.swwwwwwsS..','..sswwwsS...','....SSSS....'],
  rain:['............','....ssss....','..sswwsss...','.swwsssssss.','sssssssssssS','ssssssssssSS','.SSSSSSSSSS.','............','..b...b...b.','.B...B...B..','............','............'],
  compass:['....YYYY....','..YYwwwwYY..','.YwwwwwwrrY.','.YwwwwwrrrY.','YwwwwwrrrwwY','YwwwwkkrwwwY','YwwwSkkwwwwY','YwwSSSwwwwwY','.YSSSwwwwwY.','.YSSwwwwwwY.','..YYwwwwYY..','....YYYY....'],
  excl:['....yyyy....','....ywyY....','....ywyY....','....ywyY....','....yyyY....','....yyyY....','.....yY.....','............','....yyyY....','....ywyY....','....yyyY....','............'],
  skull:['............','...wwwwww...','..wwwwwwww..','.wwwwwwwwws.','.wkkwwwkkws.','.wkkwwwkkws.','.wwwwkkwwws.','..wwwwwwws..','...wkwkwk...','...wwwwww...','............','............']
 };
 const URLS={};
 function pxURL(k){
  if(URLS[k])return URLS[k];
  const a=ART[k],c=document.createElement('canvas'),S=4;c.width=c.height=14*S;
  const g=c.getContext('2d'),on=(x,y)=>y>=0&&y<12&&x>=0&&x<12&&a[y][x]&&a[y][x]!='.';
  for(let y=-1;y<13;y++)for(let x=-1;x<13;x++){
   let col=null;
   if(on(x,y))col=PAL[a[y][x]];else if(on(x-1,y)||on(x+1,y)||on(x,y-1)||on(x,y+1))col='#1a0f08';
   if(col){g.fillStyle=col;g.fillRect((x+1)*S,(y+1)*S,S,S)}}
  return URLS[k]=c.toDataURL();
 }
 const px=k=>'<img class="px" alt="" draggable="false" src="'+pxURL(k)+'">';
 document.querySelectorAll('img[data-px]').forEach(i=>{i.src=pxURL(i.dataset.px);i.draggable=false});

 const put=(id,h)=>{const e=$(id);if(e&&e._h!==h){e._h=h;e.innerHTML=h}};
 /* untuk elemen yang juga ditulis lapisan HUD lama tiap frame: selalu timpa */
 const set=(id,h)=>{const e=$(id);if(e)e.innerHTML=h};

 /* ---- pelacak misi: judul, petunjuk singkat, dan tombol penunjuk arah (G) ---- */
 const line=(l,v,n)=>'<div class="q"><div class="l"><span>'+l+'</span><b>'+v+'/'+n+'</b></div><div class="t"><i style="width:'+Math.min(100,v/n*100)+'%"></i></div></div>';
 const go=s=>'<div class="q"><div class="go">'+px('excl')+'<span>'+s+'</span></div></div>';
 tracker=function(){
  let h='',sub='';
  if(tuti<TUT.length){const s=TUT[tuti];sub='Latihan '+(tuti+1)+'/'+TUT.length;h=line(s.g,Math.min(s.m,s.f()),s.m)+'<div class="tip">'+s.tip+'</div>'}
  else{
   const c=STORY[storyI];
   if(c){const v=Math.min(c.m,c.f());h+=v>=c.m?go('Temui '+whoName(c.who)):line(c.g,v,c.m)}
   const q=QS[qi];
   if(q){const v=Math.min(q.n,st[q.k]-qb);h+=v>=q.n?go('Lapor ke Pak Tarno'):line(q.t,v,q.n)}
   if(!h)h='<div class="q">Semua misi utama selesai!</div>';
  }
  return '<div class="qh"><b>MISI</b><span>'+sub+'</span></div>'+h+
   '<div class="nvb'+(NAV.on?'':' off')+'" title="Nyalakan / matikan penunjuk arah">'+px('compass')+'<span>Petunjuk arah</span><span class="kc">G</span><b>'+(NAV.on?'ON':'OFF')+'</b></div>';
 };

 /* ---- jam, level, dan peringatan penting ---- */
 const pad=n=>(n<10?'0':'')+n;
 function draw(){
  if(!started)return;
  put('xlv','LEVEL '+plv);
  put('xxp',xp+'/'+xpNeed()+' XP');
  put('plv','Lv '+plv);
  set('te',String(Math.max(0,Math.round(p.en))));
  set('tu',String(Math.max(0,Math.round(p.hu))));
  set('tt',String(Math.max(0,Math.round(p.th))));

  const h=hr(),ra=(typeof rain!=='undefined'&&rain);
  let c='<div class="tm">'+px(ra?'rain':(h>=6&&h<18?'sun':'moon'))+'<b>'+pad(Math.floor(h))+':'+pad(Math.floor((h%1)*60))+'</b></div>'+
   '<small>Hari '+(dayN()+1)+' · '+BMN[bmAt(p.x,p.y)]+'</small>';
  const S=window.SERBUAN&&window.SERBUAN.status();
  if(S&&(S.berlangsung||S.malamIni||S.ancaman>=30))
   c+='<small class="thr'+(S.berlangsung||S.malamIni||S.ancaman>=60?' hi':'')+'">'+px('skull')+(S.berlangsung?'Serbuan!':S.malamIni?'Serbuan malam ini':'Ancaman '+S.ancaman+'%')+'</small>';
  set('clk',c);

  let a='';
  const chip=(ic,s,k,cl)=>'<div class="al '+(cl||'')+'">'+px(ic)+'<span>'+s+'</span>'+(k?'<span class="kc">'+k+'</span>':'')+'</div>';
  if(p.hp<MH()*.3)a+=chip('heart','Nyawa kritis!','','bad');
  if(p.hu<20)a+=chip('meat','Kamu lapar, makan','R','bad');
  if(p.th<20)a+=chip('drop','Haus, cari air minum','','bad');
  if(p.en<15)a+=chip('bolt','Energi hampir habis','','bad');
  if(skp>0)a+=chip('excl',skp+' poin skill','K');
  put('alr',a);

  /* susun posisi supaya tidak ada yang menumpuk */
  const top=(id,v)=>{const e=$(id),s=Math.round(v)+'px';if(e.style.top!==s)e.style.top=s};
  top('qd',$('bars').getBoundingClientRect().bottom+10);
  top('dock',$('clk').getBoundingClientRect().bottom+12);
 }
 const hudV4=hud;
 hud=function(){hudV4();try{draw()}catch(e){if(!draw.err){draw.err=1;console.error('HUD v4',e)}}};
}catch(err){console.error('HUD v4 gagal dimuat:',err)}})();
// ================= TEMA PIXEL (realistis) =================
// Tembok menyambung dengan tetangganya (garis sejajar saat menjulang). Semua sprite dunia (pohon, batu, semak, tanah, bangunan)
// dan karakter diturunkan resolusinya 2x, warnanya dibatasi, alpha dibuat tegas, lalu diberi garis tepi gelap.
(function(){
const mainCtx=cx,origDraw=mainCtx.drawImage,PXC=new WeakMap(),PXS=c=>(PXC.set(c,c),c),STEP=26,S=2;
const WLC={7:['#b07a46','#7a4a26','#5a3418'],14:['#b4b4bc','#80808a','#555560'],19:['#9fb0c4','#56667c','#3e4b5e']},OUT='#1c130c',WCH={};
function wallPx(k,m){const key=k+'_'+m;if(WCH[key])return WCH[key];
 const[t,f]=WLC[k],n=m&1,s=m&2,w=m&4,e=m&8,hi=v9s(f,.24),lo=v9s(f,-.18),dk=v9s(f,-.45),y0=n?0:12;
 return WCH[key]=PXS(mk(32,44,x=>{const R=(c,a,b,ww,hh)=>{x.fillStyle=c;x.fillRect(a,b,ww,hh)};
  x.save();x.beginPath();x.rect(0,y0,32,44-y0);x.clip();
  if(k==7){for(let y=-4,j=0;y<44;y+=8,j++){R(j%2?v9s(f,-.07):f,0,y,32,8);R(hi,0,y,32,2);R(dk,0,y+6,32,2);
    const nx=j%2?6:24;R(dk,nx,y+3,2,2);R(dk,nx+(j%2?18:-14),y+3,2,2);R(lo,(j*10)%20+4,y+3,8,1);if(j%3==1)R(dk,12+(j%2)*4,y+2,4,2)}}
  else if(k==14){for(let y=-4,j=0;y<44;y+=8,j++){R(dk,0,y,32,8);const off=j%2?8:0;
    for(let bx=-16+off;bx<32;bx+=16){const vv=((bx+j*5)>>3)&3,br=vv==0?f:vv==1?v9s(f,.07):vv==2?v9s(f,-.06):v9s(f,.03);R(br,bx+2,y+2,14,6);R(hi,bx+2,y+2,14,2);R(lo,bx+2,y+6,14,2)}}}
  else{R(f,0,0,32,44);for(let c=0;c<2;c++){R(hi,c*16,0,2,44);R(dk,c*16+14,0,2,44);R(lo,c*16+12,0,2,44)}
    R(dk,0,12,32,2);R(hi,0,14,32,2);[16,38].forEach(yy=>[4,10,20,26].forEach(xx=>{R(dk,xx,yy,2,2);R(hi,xx,yy,2,1)}));R(lo,0,40,32,2)}
  x.restore();
  if(!n){R(t,0,0,32,12);R(v9s(t,.35),0,0,32,2);R(v9s(t,-.22),0,6,32,2);
    if(k==14)[10,22].forEach(a=>R(v9s(t,-.22),a,2,2,4)),[4,16,28].forEach(a=>R(v9s(t,-.22),a,8,2,2));
    if(k==19)[4,12,20,28].forEach(a=>R(v9s(t,.3),a,3,2,2));
    R(v9s(f,-.5),0,10,32,2);R(OUT,0,0,32,2)}
  if(!w){R(OUT,0,y0,2,44-y0);R(hi,2,y0+(n?0:2),2,40-y0)}else if(!n){}
  if(!e){R(OUT,30,y0,2,44-y0);R(dk,28,y0+(n?0:12),2,44-y0-(n?0:12))}
  if(!s){R(v9s(f,-.55),0,38,32,4);R(OUT,0,42,32,2)}
 }))}
SPR[7]=[wallPx(7,0)];SPR[14]=[wallPx(14,0)];SPR[19]=[wallPx(19,0)];
const isW=(xx,yy)=>{if(xx<0||yy<0||xx>=N||yy>=N)return 0;const q=o[yy*N+xx];return q==7||q==8||q==14||q==19};
// out: {a,r} kanvas pakai-ulang (untuk karakter animasi); force: lewati deteksi cahaya
function pxBuild(c,out,force,fine,nol,qs){const Q=fine?1:(qs||S),sw=Math.ceil(c.width/Q),sh=Math.ceil(c.height/Q);let a,r;
 if(out&&out.a){a=out.a;r=out.r}else{a=document.createElement('canvas');a.width=sw;a.height=sh;r=document.createElement('canvas');r.width=sw*Q;r.height=sh*Q;if(out){out.a=a;out.r=r}}
 const ax=a.getContext('2d',{willReadFrequently:true});ax.clearRect(0,0,sw,sh);ax.imageSmoothingEnabled=true;ax.imageSmoothingQuality='high';ax.drawImage(c,0,0,sw,sh);
 const id=ax.getImageData(0,0,sw,sh),D=id.data,op=new Uint8Array(sw*sh);let nz=0,glow=0;
 for(let q=0;q<sw*sh;q++){const k=q*4,al=D[k+3];if(al>=25){nz++;if(al<110&&D[k]+D[k+1]+D[k+2]>=170)glow++}}
 if(!force&&nz&&glow/nz>.3)return null;
 for(let q=0;q<sw*sh;q++){const k=q*4,al=D[k+3];
  if(al>=110){op[q]=1;if(!fine)for(let z=0;z<3;z++)D[k+z]=Math.min(255,Math.round(D[k+z]/STEP)*STEP);D[k+3]=255}
  else if(al>=25&&D[k]+D[k+1]+D[k+2]<170){op[q]=2;D[k]=D[k+1]=D[k+2]=0;D[k+3]=72}
  else D[k+3]=0}
 if(!nol)for(let y=0;y<sh;y++)for(let x=0;x<sw;x++){const q=y*sw+x;if(op[q]==1)continue;
  if((x>0&&op[q-1]==1)||(x<sw-1&&op[q+1]==1)||(y>0&&op[q-sw]==1)||(y<sh-1&&op[q+sw]==1)){const k=q*4;D[k]=28;D[k+1]=19;D[k+2]=12;D[k+3]=255}}
 ax.putImageData(id,0,0);const rx=r.getContext('2d');rx.clearRect(0,0,r.width,r.height);rx.imageSmoothingEnabled=false;rx.drawImage(a,0,0,sw*Q,sh*Q);return r}
let bud=0,bt=0;
function pxz(c){let r=PXC.get(c);if(r)return r;const n=performance.now();if(n-bt>10){bt=n;bud=0}if(++bud>40)return c;
 r=pxBuild(c)||c;PXC.set(c,r);return r}
// semua sprite dunia yang digambar tanpa skala lewat kanvas utama ikut dipixelkan
mainCtx.drawImage=function(img,a,b,c,d,e,f,g,h){
 const n=arguments.length;
 if((n==3||(n==5&&c==img.width&&d==img.height))&&img.getContext&&img!==cv&&img.width<=160&&img.height<=180){img=pxz(img);a=Math.round(a/2)*2;b=Math.round(b/2)*2}
 return n==3?origDraw.call(mainCtx,img,a,b):n==5?origDraw.call(mainCtx,img,a,b,c,d):origDraw.call(mainCtx,img,a,b,c,d,e,f,g,h)};
// pemilihan varian tembok menurut tetangga
const dPX=drawObj;
drawObj=function(i,k,sp,ox,oy,px){
 if(WLC[k]){const x=i%N,y=(i/N)|0;sp=wallPx(k,(isW(x,y-1)?1:0)|(isW(x,y+1)?2:0)|(isW(x-1,y)?4:0)|(isW(x+1,y)?8:0))}
 return dPX(i,k,sp,ox,oy,px)};
// karakter (pemain, NPC, warga, zombie): selalu digambar langsung dengan cara yang sama di setiap frame (tanpa outline
// yang nyala-mati, jadi tidak kelap-kelip). Karakter di luar layar dilewati supaya ringan.
const chBase=ch;
ch=function(x,y,d,ph,m,pal,sc,atk,wp,zb,fl_){
 if(cx!==mainCtx)return chBase(...arguments);
 const tm=mainCtx.getTransform(),sx=tm.a*x+tm.e,sy=tm.d*y+tm.f,mg=200*(tm.a||1);
 if(sx<-mg||sx>W+mg||sy<-mg*.5||sy>H+mg*1.4)return;
 return chBase(...arguments)};
// ---------- item: emoji & ikon dibuat sedikit pixel ----------
const EMR=/^[\p{Extended_Pictographic}\uFE0F\u200D]{1,6}$/u,EMG=/[\p{Extended_Pictographic}](?:\uFE0F|\u200D\p{Extended_Pictographic})*/gu,EMC={};
function emoPx(e){let r=EMC[e];if(r)return r;const c=document.createElement('canvas');c.width=c.height=42;const g=c.getContext('2d');g.font='33px "Apple Color Emoji","Segoe UI Emoji","Noto Color Emoji",sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillText(e,21,23);
 let cv2=null;try{cv2=pxBuild(c,null,1,0,0,3)}catch(er){}if(!cv2)cv2=c;return EMC[e]={c:cv2,u:cv2.toDataURL()}}
const origFT=mainCtx.fillText;
mainCtx.fillText=function(txt,x,y,...r){
 if(typeof txt=='string'&&txt.length<=8&&EMR.test(txt)){const sz=parseFloat(mainCtx.font)||12,d=Math.round(sz*1.3),al=mainCtx.textAlign,x0=al=='center'?x-d/2:al=='right'||al=='end'?x-d:x;
  origDraw.call(mainCtx,emoPx(txt).c,Math.round(x0),Math.round(y-d*.82),d,d);return}
 return origFT.call(mainCtx,txt,x,y,...r)};
{const st=document.createElement('style');st.textContent='img.pxe{width:1.2em;height:1.2em;vertical-align:-.26em;image-rendering:pixelated;display:inline-block;pointer-events:none}';document.head.appendChild(st)}
function emoDom(n){if(n.nodeType==3){const v=n.nodeValue;if(!v||!/\p{Extended_Pictographic}/u.test(v))return;const p=n.parentNode;if(!p||/^(SCRIPT|STYLE|TEXTAREA|INPUT|TITLE|OPTION)$/.test(p.nodeName))return;
   const f=document.createDocumentFragment();let last=0,m;EMG.lastIndex=0;while((m=EMG.exec(v))){if(m.index>last)f.appendChild(document.createTextNode(v.slice(last,m.index)));const im=document.createElement('img');im.className='pxe';im.alt=m[0];im.draggable=false;im.src=emoPx(m[0]).u;f.appendChild(im);last=m.index+m[0].length}
   if(last<v.length)f.appendChild(document.createTextNode(v.slice(last)));p.replaceChild(f,n);return}
  if(n.nodeType==1&&!/^(SCRIPT|STYLE|CANVAS|IMG|TEXTAREA|INPUT)$/.test(n.nodeName))Array.from(n.childNodes).forEach(emoDom)}
new MutationObserver(ms=>{for(const m of ms){if(m.type=='characterData')emoDom(m.target);else m.addedNodes.forEach(emoDom)}}).observe(document.body,{childList:true,subtree:true,characterData:true});
emoDom(document.body);
// ikon bangunan/benda di menu (data URL dari sprite)
try{Object.keys(SPR).forEach(k=>{try{const c=SPR[k]&&SPR[k][0];if(c&&c.getContext)IMG[k]=pxBuild(c,null,1,0,0).toDataURL()}catch(er){}});IMG.fl=pxBuild(FL,null,1,0,0).toDataURL()}catch(er){}
})();
// =================== V16: HUTAN LEBAT, DEKORASI TANAH & AI MEMUTARI RINTANGAN ===================
// ---------- 1) Navigasi pintar (A* kecil di sekitar makhluk) ----------
const NV15={R:20,W:41,bud:10,st:0,NDX:[1,-1,0,0,1,1,-1,-1],NDY:[0,0,1,-1,1,-1,1,-1]};
NV15.g=new Float32Array(NV15.W*NV15.W);NV15.f=new Int32Array(NV15.W*NV15.W);NV15.s=new Uint32Array(NV15.W*NV15.W);NV15.cl=new Uint32Array(NV15.W*NV15.W);
// 0 = tidak bisa dilewati, 1 = bebas, >1 = bisa tapi mahal (zombie mendobrak bangunan)
function navPass(x,y,pl,bash){if(x<1||y<1||x>=N-1||y>=N-1)return 0;const i=y*N+x;if(!g[i])return pl===7?1:0;const k=o[i];if(!k)return 1;
 if(k==8)return(DR.get(i)||{v:0}).v>.6?1:(bash?4:0);if(!SOL.has(k))return 1;return bash&&BLD.has(k)?7:0}
function navLOS(e,x1,y1,r){const dx=x1-e.x,dy=y1-e.y,n=Math.ceil(Math.hypot(dx,dy)/12);for(let s=1;s<=n;s++){const f=s/n;if(bx(e.x+dx*f,e.y+dy*f,r+1,e.pl))return 0}return 1}
function navPath(e,tx,ty,bash){
 const W=NV15.W,R=NV15.R,sx=Math.floor(e.x/T),sy=Math.floor((e.y-3)/T),ox=sx-R,oy=sy-R,gx=Math.floor(tx/T),gy=Math.floor((ty-3)/T);
 const G=NV15.g,F=NV15.f,S_=NV15.s,CL=NV15.cl,st=++NV15.st,DXs=NV15.NDX,DYs=NV15.NDY,hk=[],hv=[];
 const H=(x,y)=>{const a=Math.abs(x-gx),b=Math.abs(y-gy);return a+b-.586*Math.min(a,b)};
 const push=(f,v)=>{let n=hk.length;hk.push(f);hv.push(v);while(n>0){const q=(n-1)>>1;if(hk[q]<=hk[n])break;let t_=hk[q];hk[q]=hk[n];hk[n]=t_;t_=hv[q];hv[q]=hv[n];hv[n]=t_;n=q}};
 const pop=()=>{const v=hv[0],lf=hk.pop(),lv=hv.pop();if(hk.length){hk[0]=lf;hv[0]=lv;let n=0;for(;;){const l=2*n+1,r=l+1;let m=n;if(l<hk.length&&hk[l]<hk[m])m=l;if(r<hk.length&&hk[r]<hk[m])m=r;if(m==n)break;let t_=hk[m];hk[m]=hk[n];hk[n]=t_;t_=hv[m];hv[m]=hv[n];hv[n]=t_;n=m}}return v};
 const s0=R*W+R;S_[s0]=st;G[s0]=0;F[s0]=-1;let best=s0,bh=H(sx,sy),it=0;push(bh,s0);
 while(hk.length&&it<750){const c=pop();if(CL[c]===st)continue;CL[c]=st;it++;
  const lx=c%W,ly=(c/W)|0,wx=lx+ox,wy=ly+oy,h=H(wx,wy);if(h<bh){bh=h;best=c}if(h===0)break;
  for(let k=0;k<8;k++){const ddx=DXs[k],ddy=DYs[k],nx=lx+ddx,ny=ly+ddy;if(nx<0||ny<0||nx>=W||ny>=W)continue;const j=ny*W+nx;if(CL[j]===st)continue;
   let c_=navPass(wx+ddx,wy+ddy,e.pl,bash);if(!c_)continue;
   if(ddx&&ddy){if(navPass(wx+ddx,wy,e.pl,0)!=1||navPass(wx,wy+ddy,e.pl,0)!=1)continue;c_*=1.414}
   const ng=G[c]+c_;if(S_[j]!==st||ng<G[j]){S_[j]=st;G[j]=ng;F[j]=c;push(ng+H(wx+ddx,wy+ddy),j)}}}
 const P=[];let c=best;while(c!==s0&&c>=0){P.push({x:(c%W+ox+.5)*T,y:(((c/W)|0)+oy+.5)*T+5});c=F[c]}P.reverse();return P}
// gerak satu langkah: lurus kalau jalan terbuka, kalau terhalang pohon/batu ikuti jalur memutar
function navStep(e,tx,ty,step,r,dt,bash){
 const near=Math.abs(e.x-p.x)<820&&Math.abs(e.y-p.y)<620;e.nvT=(e.nvT||0)-dt;
 if(near&&e.nvT<=0){
  if(!e.nvF&&navLOS(e,tx,ty,r)){e.nvP=null;e.nvT=.22+Math.random()*.14}
  else if(NV15.bud>0){NV15.bud--;const gk=Math.floor(tx/T)+N*Math.floor(ty/T);
   if(e.nvF||!e.nvP||!e.nvP.length||e.nvG!==gk||(e.nvA=(e.nvA||0)+1)>4){e.nvP=navPath(e,tx,ty,bash);e.nvG=gk;e.nvA=0}
   for(let n=0;n<4&&e.nvP.length>1&&navLOS(e,e.nvP[1].x,e.nvP[1].y,r);n++)e.nvP.shift(); // luruskan belokan
   e.nvF=0;e.nvT=.3+Math.random()*.2}
  else e.nvT=.03}
 if(!near)e.nvP=null;
 let gx=tx,gy=ty;
 if(e.nvP&&e.nvP.length){let q=e.nvP[0];if(Math.hypot(q.x-e.x,q.y-e.y)<7){e.nvP.shift();q=e.nvP[0]}if(q){gx=q.x;gy=q.y}}
 const dx=gx-e.x,dy=gy-e.y,dl=Math.hypot(dx,dy)||1;let ux=dx/dl,uy=dy/dl,m=mv(e,ux*step,uy*step,r);
 if(!m){const sd=e.sdir||(e.sdir=Math.random()<.5?1:-1),ax=ux*.35-uy*sd,ay=uy*.35+ux*sd;m=mv(e,ax*step,ay*step,r);if(m){ux=ax;uy=ay}else e.sdir=-sd;
  e.nvK=(e.nvK||0)+dt;if(e.nvK>.35){e.nvK=0;e.nvT=0;e.nvF=1;e.nvP=null}}else e.nvK=0;
 return{m,ux,uy}}
{const rdN=render;render=function(){NV15.bud=10;rdN()}}

// ---------- 2) Hutan lebih lebat & batu lebih banyak (tanpa menutup jalan) ----------
// [ambang rumpun, kerapatan rumpun, pohon tunggal, batu]
const DZP={0:[.58,.5,.026,.014],1:[.55,.5,.032,.022],2:[2,0,.02,.03],3:[.55,.45,.032,.018],4:[.5,.62,.05,.016],5:[.55,.5,.036,.022],6:[.57,.46,.034,.02],7:[.55,.48,.036,.022],8:[.57,.46,.03,.026],9:[2,0,0,.006]};
function dzFlood(seeds,walk){const R_=new Uint8Array(N*N),q=[];seeds.forEach(s=>{if(s>=0&&walk(s)&&!R_[s]){R_[s]=1;q.push(s)}});
 while(q.length){const c=q.pop();for(const d of[-1,1,-N,N]){const j=c+d;if(j<0||j>=N*N||R_[j]||!walk(j))continue;R_[j]=1;q.push(j)}}return R_}
function dzFill(){
 const NAT=new Set([1,2,3,4,5]),prot=new Uint8Array(N*N);
 const stamp=(x0,y0,r)=>{x0|=0;y0|=0;for(let y=Math.max(0,y0-r);y<=Math.min(N-1,y0+r);y++)for(let x=Math.max(0,x0-r);x<=Math.min(N-1,x0+r);x++)prot[y*N+x]=1};
 const tp=(x,y,r)=>{if(isFinite(x)&&isFinite(y))stamp(x/T,y/T,r)};
 for(let i=0;i<N*N;i++){const k=o[i];if((k&&!NAT.has(k))||fl[i])stamp(i%N,i/N,3);else if(g[i]==3)stamp(i%N,i/N,1)}
 tp(HOME.x,HOME.y,13);stamp(I2X,I2Y,9);tp(p.x,p.y,4);
 try{NPCS.forEach(n=>tp(n.x,n.y,3))}catch(_){}try{SITES.forEach(s=>stamp(s.i%N,s.i/N,4))}catch(_){}
 try{VIL.forEach(v=>tp(v.x,v.y,2))}catch(_){}try{HS.forEach(h=>tp(h.front.x,h.front.y,3))}catch(_){}
 try{if(ISL.ok)stamp(ISL.x,ISL.y,6)}catch(_){}try{stamp(DMX,DMY,6)}catch(_){}
 const walk=j=>g[j]&&!(o[j]>=1&&o[j]<=4);
 const seeds=[Math.floor(HOME.y/T+1)*N+Math.floor(HOME.x/T),I2Y*N+I2X];try{if(ISL.ok)seeds.push(ISL.y*N+ISL.x)}catch(_){}
 const lab0=dzFlood(seeds,walk),add=[];
 for(let y=3;y<N-3;y++)for(let x=3;x<N-3;x++){const i=y*N+x;if(g[i]!=2||o[i]||fl[i]||prot[i])continue;const b=bm[i],q=DZP[b]||DZP[0];let k=0;
  if(vn(x+211,y+419,6)>q[0]&&hs(x+511,y+733)<q[1])k=1;
  else if(hs(x+5,y+71)<q[2])k=1;
  else if(hs(x+91,y+17)<q[3]||(b!=9&&vn(x+77,y+301,5)>.72&&hs(x+13,y+5)<.24))k=hs(x+3,y+93)<.08?3:2;
  else if(b!=2&&b!=9&&hs(x+44,y+12)<.006)k=4;
  if(k){o[i]=k;oh[i]=HP[k];add.push(i)}}
 // perbaiki: jangan sampai ada area yang tadinya bisa didatangi jadi terkurung
 const aS=new Uint8Array(N*N);add.forEach(i=>aS[i]=1);
 for(let it=0;it<40;it++){const R1=dzFlood(seeds,walk);let ch=0;
  for(const i of add){if(!aS[i])continue;let nr=0,nu=0;for(const d of[-1,1,-N,N]){const j=i+d;if(R1[j])nr=1;else if(lab0[j]&&walk(j))nu=1}
   if(nr&&nu){o[i]=0;oh[i]=0;aS[i]=0;ch++}}if(!ch)break}
 const out=add.filter(i=>aS[i]);out.forEach(i=>pm(i%N,(i/N)|0));try{objScan()}catch(_){}return out.length}
dzFill();try{O0.set(o);OH0.set(oh)}catch(_){}
// simpanan lama: hutan ikut dilebatkan sekali saja
{const snD=snap;snap=function(){const s=snD();s.dz=1;return s};
 const apD=applySave;applySave=function(s,boot){const r=apD(s,boot);if(r&&s&&!s.dz){const n=dzFill();if(n)setTimeout(()=>msg('🌲 Hutan di pulau tumbuh makin lebat!',3500),1500)}return r};window.applySave=applySave}

// ---------- 3) Dekorasi tanah (bunga, rumput, kerikil, jamur, dll — tidak menghalangi) ----------
const DECO=new Uint8Array(N*N);
for(let y=0;y<N;y++)for(let x=0;x<N;x++){const i=y*N+x;if(g[i]==2&&bm[i]!=9&&hs(x+17,y+57)<.2)DECO[i]=1+(hs(x+29,y+3)*8|0);else if(g[i]==1&&hs(x+61,y+5)<.05)DECO[i]=1+(hs(x+8,y+41)*8|0)}
const dk15=f=>mk(16,16,x=>f(x,(c,a,b,w,h)=>{x.fillStyle=c;x.fillRect(a,b,w,h)}));
const dTuft=(c1,c2)=>dk15((x,F)=>{F(c2,4,9,1,5);F(c1,6,6,1,8);F(c2,8,8,1,6);F(c1,10,7,1,7);F(c1,7,11,4,2)});
const dFlower=(c,m)=>dk15((x,F)=>{F('#3c7a2a',7,9,1,5);F('#3c7a2a',5,11,2,1);F(c,6,5,3,3);F(c,5,6,5,1);F(m||'#ffe060',7,6,1,1);F(c,11,10,2,2);F('#3c7a2a',11,12,1,2)});
const dPeb=(c1,c2)=>dk15((x,F)=>{F(c2,3,11,4,3);F(c1,3,10,4,2);F(c2,9,12,3,2);F(c1,9,11,3,2);F(c1,12,8,2,2)});
const dShroom=(c,d)=>dk15((x,F)=>{F('#efe6d0',6,9,2,5);F(c,4,6,6,3);F(c,5,5,4,1);F(d||'#fff',5,7,1,1);F(d||'#fff',8,6,1,1);F('#efe6d0',11,11,1,3);F(c,10,10,3,1)});
const dLeaves=(a,b)=>dk15((x,F)=>{F(a,2,10,3,2);F(b,7,12,3,2);F(a,11,9,3,2);F(b,5,6,2,2);F(a,12,13,2,1)});
const dTwig=c=>dk15((x,F)=>{for(let n=0;n<9;n++)F(c,3+n,12-(n>>1),1,1);F(c,7,9,1,2);F(c,10,8,2,1)});
const dGlow=(c,h)=>dk15((x,F)=>{x.fillStyle=h;x.globalAlpha=.35;x.beginPath();x.arc(8,8,7,0,7);x.fill();x.globalAlpha=1;F('#cfe',7,9,2,5);F(c,5,6,6,3);F('#fff',6,6,1,1);F(c,11,11,3,2)});
const dBone=()=>dk15((x,F)=>{F('#eee4cc',4,10,8,2);F('#eee4cc',3,9,2,2);F('#eee4cc',3,12,2,2);F('#eee4cc',11,9,2,2);F('#eee4cc',11,12,2,2);F('#d8cca8',5,11,6,1)});
const dReed=()=>dk15((x,F)=>{F('#4c7a3a',5,3,1,11);F('#5c8a3a',8,2,1,12);F('#4c7a3a',11,4,1,10);F('#6a4a26',4,3,2,4);F('#6a4a26',10,4,2,4)});
const dSnow=()=>dk15((x,F)=>{F('#a8c4d8',3,11,10,3);F('#fff',4,9,8,3);F('#fff',6,8,4,1)});
const dShell=()=>dk15((x,F)=>{F('#f4d8c0',5,9,6,4);F('#e8b898',6,10,1,3);F('#e8b898',8,10,1,3);F('#f0a080',11,6,2,2)});
const dSprout=()=>dk15((x,F)=>{F('#4a8a3a',7,6,3,8);F('#4a8a3a',4,8,2,4);F('#4a8a3a',5,9,2,1);F('#6ab04a',8,6,1,8)});
const dPuddle=()=>dk15((x,F)=>{F('#3e4a2a',3,10,10,4);F('#56683a',4,11,8,2);F('#8aa070',6,11,2,1)});
const DSP={
 0:[dTuft('#5fae3c','#3f8a2a'),dTuft('#6ab84a','#46902e'),dFlower('#e84040'),dFlower('#ffd23a','#b8742a'),dFlower('#ffffff'),dFlower('#b070e0'),dPeb('#9aa0a6','#6a7076'),dShroom('#d83a2a')],
 1:[dSnow(),dSnow(),dTuft('#cfe4ee','#9fbccc'),dPeb('#e8f4fa','#a8c0d0'),dTwig('#5a4434'),dTuft('#b8d0dc','#8aa8b8'),dSnow(),dPeb('#c8dcea','#8aa4b8')],
 2:[dTuft('#c8a860','#a08040'),dPeb('#b08a58','#7a5a34'),dBone(),dSprout(),dTuft('#d4b870','#a88a48'),dPeb('#c89868','#8a6438'),dTwig('#8a6a40'),dTuft('#c0a050','#987838')],
 3:[dReed(),dTuft('#4a7a34','#2e5a22'),dShroom('#8a5a2a','#d8c8a0'),dPuddle(),dReed(),dTuft('#5a8a3a','#3a6a2a'),dPuddle(),dShroom('#6a8a3a','#cfe0a0')],
 4:[dGlow('#40e0d0','#40ffe8'),dGlow('#b070ff','#c890ff'),dLeaves('#3a2a1e','#4a3a24'),dTwig('#3a2a20'),dTuft('#2e5a32','#1e4022'),dLeaves('#2a3a24','#3a2a1e'),dTuft('#2a5030','#1a3a20'),dPeb('#5a5070','#3a3450')],
 5:[dLeaves('#e07a2a','#c04a1a'),dLeaves('#f0b040','#d0702a'),dTuft('#9a8a3a','#7a6a2a'),dShroom('#9a5a2a','#f0d8a0'),dPeb('#9a8a7a','#6a5a4a'),dLeaves('#c84a1a','#f0a030'),dTwig('#5a3a20'),dTuft('#a8903a','#806a2a')],
 6:[dFlower('#ff90c0'),dFlower('#ffffff','#ffb0d0'),dFlower('#ffe060','#ff9a40'),dTuft('#88d070','#60b050'),dFlower('#ffb0d8'),dTuft('#98e080','#70c058'),dFlower('#c0a0ff'),dPeb('#c0c0d0','#9090a8')],
 7:[dGlow('#48f0c8','#48ffd8'),dTuft('#2a8a80','#1a6a62'),dPeb('#6ae8d8','#2a8a84'),dGlow('#70c8ff','#80d8ff'),dTuft('#3a9a8a','#206a64'),dLeaves('#1a5a54','#2a7a70'),dGlow('#48f0c8','#48ffd8'),dTuft('#2a8a80','#1a6a62')],
 8:[dLeaves('#c02a1a','#801a10'),dTuft('#6a2a1e','#4a1a12'),dPeb('#e0502a','#8a2a1a'),dLeaves('#e0402a','#a02a1a'),dTwig('#2a1410'),dTuft('#7a3020','#4a1a12'),dPeb('#5a2828','#3a1818'),dLeaves('#a02a1a','#601a10')],
 10:[dShell(),dPeb('#d8c8a8','#a89878'),dShell(),dTwig('#9a7a50'),dPeb('#c8b898','#988868'),dShell(),dPeb('#e8dcc0','#b8a888'),dTwig('#8a6a40')]};
function decoDraw(i,x,y,px,py){const b=g[i]==1?10:bm[i],L=DSP[b]||DSP[0],sp=L[(DECO[i]-1)%L.length];cx.drawImage(sp,px+(hs(x*3+1,y)*16|0),py+(hs(x,y*3+1)*14|0))}

// =================== V17: RINTANGAN ALAM ===================
// Sungai (harus dijembatani), semak berduri, batang tumbang, dan lumpur rawa.
try{(function(){
const KBR=47,KTH=48,KLG=49,D4=[1,-1,N,-N];
Object.assign(HP,{47:40,48:14,49:34});SOL.add(KTH);SOL.add(KLG);FLK.add(KBR);
try{PMC[KBR]='#a9743e';PMC[KTH]='#2a5a22'}catch(e){}

// ---------- sprite ----------
const blob=(x,cx0,cy0,r,c)=>{x.fillStyle=c;for(let dy=-r;dy<=r;dy++){const w=Math.floor(Math.sqrt(r*r-dy*dy));x.fillRect(cx0-w,cy0+dy,w*2+1,1)}};
const plank=x=>{rc(x,'#3f2a14',0,0,32,32);
 for(let k=0;k<8;k++){const y=k*4;rc(x,k%2?'#a8743a':'#b98446',3,y,26,3);rc(x,'#d09a58',3,y,26,1);rc(x,'#5a3a1c',3,y+3,26,1);rc(x,'#7a4e26',6+(k*7)%16,y+1,1,2);rc(x,'#3a240e',5,y+1,1,1);rc(x,'#3a240e',26,y+1,1,1)}
 rc(x,'#6b4423',0,0,4,32);rc(x,'#8a5a2c',1,0,1,32);rc(x,'#6b4423',28,0,4,32);rc(x,'#8a5a2c',29,0,1,32);rc(x,'#3a2410',3,0,1,32);rc(x,'#3a2410',28,0,1,32);
 for(const py of[0,12,24])for(const sx of[0,27]){rc(x,'#4a2c14',sx,py,5,6);rc(x,'#9a6a34',sx,py,5,2)}};
SPR[KBR]=[mk(32,32,plank),mk(32,32,x=>{x.translate(32,0);x.rotate(Math.PI/2);plank(x)})];
SPR[KTH]=[mk(34,34,x=>{
 x.fillStyle='rgba(0,0,0,.28)';x.beginPath();x.ellipse(17,30,14,4,0,0,7);x.fill();
 blob(x,10,22,7,'#1d441a');blob(x,24,22,7,'#1d441a');blob(x,17,17,10,'#24541f');blob(x,9,18,5,'#2e6a27');blob(x,25,18,5,'#2e6a27');
 blob(x,17,13,7,'#38792f');blob(x,13,10,4,'#4a9040');blob(x,22,11,4,'#4a9040');blob(x,16,8,2,'#63ab4c');
 x.strokeStyle='#4a2a1a';x.lineWidth=1.5;[[4,26,14,18],[30,26,22,16],[12,28,20,12],[8,14,16,8],[26,12,18,6]].forEach(([a,b,c,d])=>{x.beginPath();x.moveTo(a,b);x.quadraticCurveTo((a+c)/2+2,(b+d)/2-3,c,d);x.stroke()});
 for(let k=0;k<24;k++){const a=hs(k,5)*6.283,rr=6+hs(k,9)*10,sx=17+Math.cos(a)*rr*1.05,sy=17+Math.sin(a)*rr*.85,L=3+hs(k,3)*3,an=a+(hs(k,7)-.5)*.8;
  x.fillStyle='#e6dcb0';x.beginPath();x.moveTo(sx,sy);x.lineTo(sx+Math.cos(an+.3)*1.8,sy+Math.sin(an+.3)*1.8);x.lineTo(sx+Math.cos(an)*L,sy+Math.sin(an)*L);x.closePath();x.fill();
  x.fillStyle='#8a4a2a';x.fillRect(Math.round(sx),Math.round(sy),1,1)}})];
SPR[KLG]=[mk(40,28,x=>{
 x.fillStyle='rgba(0,0,0,.28)';x.beginPath();x.ellipse(20,24,18,4,0,0,7);x.fill();
 rc(x,'#6a3e1c',4,9,30,14);rc(x,'#8a5428',4,9,30,5);rc(x,'#9a6430',4,9,30,2);rc(x,'#4a2a12',4,20,30,3);
 for(const a of[8,13,19,24,29])rc(x,'#4a2a12',a,10,1,12);
 for(const[a,b]of[[10,12],[21,16],[27,13]])rc(x,'#5a3416',a,b,3,1);
 rc(x,'#4a8a38',12,8,7,2);rc(x,'#5aa046',14,7,3,1);rc(x,'#3a7a2c',24,8,5,2);
 for(let k=0;k<6;k++)rc(x,k%2?'#8a5428':'#6a3e1c',33+(k%2),9+Math.floor(k*2.3),3+(k*7)%3,2);
 x.fillStyle='#4a2a12';x.beginPath();x.ellipse(5,16,5,8,0,0,7);x.fill();x.fillStyle='#d8b070';x.beginPath();x.ellipse(5,16,4,7,0,0,7);x.fill();
 x.strokeStyle='#a87a3e';x.lineWidth=1;[[3,5],[2,3.5],[1,2]].forEach(([rx,ry])=>{x.beginPath();x.ellipse(5,16,rx,ry*1.4,0,0,7);x.stroke()});
 rc(x,'#5a3416',14,4,3,6);rc(x,'#7a4a22',14,4,3,1);rc(x,'#5a3416',26,5,2,5)})];
const MUD=[0,1,2].map(v=>mk(32,32,x=>{for(let k=0;k<7;k++){const a=4+hs(v*9+k,3)*24,b=4+hs(v*9+k,8)*24,rx=4+hs(k,v+5)*7,ry=3+hs(v+k,2)*5;
 x.fillStyle='rgba(76,52,30,.82)';x.beginPath();x.ellipse(a,b,rx,ry,0,0,7);x.fill();x.fillStyle='rgba(104,76,46,.7)';x.beginPath();x.ellipse(a-1,b-1,rx*.7,ry*.6,0,0,7);x.fill();
 if(k%3==0){x.fillStyle='rgba(150,150,130,.45)';x.fillRect(Math.round(a-2),Math.round(b-1),3,1)}}}));
window.mudDraw=(i,x,y,px,py)=>cx.drawImage(MUD[(hs(x+4,y+9)*3)|0],px,py);
const bare=j=>j>=0&&j<N*N&&!g[j]&&o[j]!=KBR;
window.brgSpr=i=>{const v=bare(i-N)+bare(i+N),h=bare(i-1)+bare(i+1);const ew=v>h?1:h>v?0:(o[i-1]==KBR||o[i+1]==KBR?1:0);return SPR[KBR][ew]};

// ---------- jembatan ----------
BL.push({n:'Jembatan Kayu',k:KBR,c:{wood:4,fiber:1},ds:'Dibangun di atas sungai, satu petak sekali. Mulai dari tepi sungai, hadap air.'});
try{DS[KBR]='Menyeberangi sungai'}catch(e){}
window.brgOK=i=>{if(i<0||i>=N*N||g[i]||o[i]||!rv[i])return 0;for(const d of D4)if(g[i+d]||o[i+d]==KBR)return 1;return 0};
let bpT=0;
function bridgePlace(){const now=performance.now();if(now<bpT)return;bpT=now+180;
 const[a,b]=front(),tx=Math.floor(a/T),ty=Math.floor(b/T);if(tx<2||ty<2||tx>=N-2||ty>=N-2)return;const i=ty*N+tx;
 if(!g[i]&&!rv[i]){msg('🌊 Laut terlalu dalam untuk jembatan.\nGunakan Rakit untuk menyeberang laut.',3200);return}
 if(g[i]||o[i]){msg('Hadapkan karakter ke air sungai, dekat tepi',2400);return}
 if(!brgOK(i)){msg('Mulai dari tepi sungai atau ujung jembatan',2400);return}
 if(!can(build.c)){msg('Bahan kurang');return}
 pay(build.c);S(tx,ty,KBR);pm(tx,ty);ss.built++;ss.bridge=(ss.bridge||0)+1;gainXp(2);
 try{SF.build(KBR)}catch(e){}burst(tx*T+16,ty*T+20,['#c89458','#e8d2a8','#7a4a26','#cfe6f5'],12,80)}
const pl17=place;place=function(){if(build&&build.k==KBR){bridgePlace();return}pl17()};
const nv17=navPass;navPass=function(x,y,pl,bash){if(x>=1&&y>=1&&x<N-1&&y<N-1){const i=y*N+x;if(!g[i]&&o[i]==KBR)return 1}return nv17(x,y,pl,bash)};

// ---------- semak berduri & batang tumbang ----------
const ht17=hitTile;hitTile=function(i,pw){const k=o[i];if(k!=KTH&&k!=KLG)return ht17(i,pw);
 const tx=i%N,ty=Math.floor(i/N),X=tx*T+16,Y=ty*T;
 if(k==KLG){if(sel!=1){msg('🪓 Batang ini terlalu berat.\nPegang Kapak untuk memotongnya.',2400);return}}
 else{if(sel<1){if(thT<=0){thT=1.1;try{hurtP(2)}catch(e){p.hp-=2}msg('🌵 Duri menusuk tanganmu!\nTebas dengan Kapak atau Pedang.',2600)}return}pw*=sel>=2?2:1.4}
 oh[i]-=pw;HM.set(i,{s:.3,b:2});
 burst(X,Y+14,k==KTH?['#2c6326','#55953a','#e6dcb0']:['#9a6430','#7a4a22','#d8b070'],oh[i]>0?4:14,oh[i]>0?55:95);
 if(oh[i]>0)return;
 o[i]=0;oh[i]=0;HM.delete(i);pm(tx,ty);const bn=Math.random()<.08*skl.gth?1:0;
 if(k==KTH){const n=RI(1,3)+bn;add('fiber',n);ss.thorn=(ss.thorn||0)+1;gainXp(3);tx_(X,Y,'+'+n+' serat','#9d6');if(Math.random()<.3){add('berry',2);tx_(X,Y-12,'+2 buah','#f66')}}
 else{const n=RI(4,7)+bn;add('wood',n);ss.logs=(ss.logs||0)+1;gainXp(4);tx_(X,Y,'+'+n+' kayu','#e8b46a');FXO.push({sp:SPR[KLG][0],x:X,y:(ty+1)*T,dir:p.x<X?1:-1,l:.9,m:.9})}};
const dov17=drawOverlay;drawOverlay=function(){dov17();if(!started)return;HM.forEach((v,i)=>{const k=o[i];if((k!=KTH&&k!=KLG)||!(v.b>0))return;const r=Math.max(0,oh[i]/HP[k]),px=(i%N)*T,py=Math.floor(i/N)*T;cx.fillStyle='rgba(0,0,0,.65)';cx.fillRect(px+2,py-4,28,6);cx.fillStyle=r>.5?'#6c6':r>.25?'#ec4':'#e55';cx.fillRect(px+3,py-3,26*r,4)})};

// ---------- lumpur ----------
const mudAt=(x,y)=>{const tx=Math.floor(x/T),ty=Math.floor((y-3)/T);return tx>=0&&ty>=0&&tx<N&&ty<N&&mud[ty*N+tx]};
const mv17=mv;mv=function(e,dx,dy,r){if((dx||dy)&&e.pl!==7&&mudAt(e.x,e.y)){dx*=.6;dy*=.6}return mv17(e,dx,dy,r)};

// ---------- reaksi pemain ----------
let thT=0,hintT=0,mudMsg=0;
const upd17=update;update=function(dt){upd17(dt);if(!started||p.dead||sleeping>0)return;thT-=dt;hintT-=dt;
 if(p.mv&&!p.raft){const fx_=p.x+DX[p.d]*13,fy_=p.y-4+DY[p.d]*13,ti=Math.floor(fy_/T)*N+Math.floor(fx_/T);
  if(ti>=0&&ti<N*N){const k=o[ti];
   if(k==KTH&&thT<=0){thT=1.3;try{hurtP(1)}catch(e){p.hp-=1}tx_(p.x,p.y-52,'🌵 Duri!','#9d6')}
   else if(!g[ti]&&rv[ti]&&k!=KBR&&hintT<=0){hintT=30;msg('🌊 Sungai deras menghalangi jalan.\nBangun Jembatan Kayu: tekan B, pilih Jembatan, lalu hadap air.',4800)}}
  if(mudAt(p.x,p.y)){if(Math.random()<.22)pa.push({x:p.x+R(-5,5),y:p.y-1,vx:R(-30,30),vy:R(-60,-20),l:.35,c:'#5a3e24'});if(!mudMsg){mudMsg=1;msg('🟤 Lumpur rawa memperlambat langkahmu',2600)}}}};
const int17=interact;interact=function(){
 if(started&&!p.raft&&!p.dead&&!sleeping&&!build){const[a,b]=front(),tx=Math.floor(a/T),ty=Math.floor(b/T);
  if(tx>=0&&ty>=0&&tx<N&&ty<N&&!NPCS.some(n=>n.st!='in'&&Math.hypot(n.x-p.x,n.y-p.y)<60)){const i=ty*N+tx;
   if(o[i]==KBR)return;
   if(!g[i]&&rv[i]){msg('🌊 Arus sungai terlalu deras untuk rakit.\nBangun Jembatan Kayu (B) untuk menyeberang.',3600);return}
   if(!g[i]&&!rv[i]&&inv.raft&&!seaOK(i)&&!(inv.bucket&&window.bkt&&window.bkt())){msg('🏞 Danau di dalam pulau tidak bisa dilayari.\nRakit hanya bisa dinaiki di laut lepas, di luar pulau.',3600);return}}}
 int17()};

// ---------- pembuatan dunia ----------
const OBS0=[];
//#GEN_START
function genObs(){const bl=new Uint8Array(N*N),bank=new Uint8Array(N*N);
 const mark=(cx0,cy0,r,a)=>{for(let y=cy0-r;y<=cy0+r;y++)for(let x=cx0-r;x<=cx0+r;x++)if(x>=0&&y>=0&&x<N&&y<N)a[y*N+x]=1};
 for(let i=0;i<N*N;i++){const x=i%N,y=(i/N)|0;if(rv[i]){mark(x,y,2,bl);mark(x,y,1,bank)}else if((o[i]>=7)||fl[i]||SITE_AT[i])mark(x,y,2,bl)}
 let nt=0,nl=0,nm=0;
 for(let y=4;y<N-4;y++)for(let x=4;x<N-4;x++){const i=y*N+x;if(g[i]!=2||fl[i])continue;
  if(Math.hypot(x-C,y-C)<16||Math.hypot(x-I2X,y-I2Y)<10)continue;
  const b=bm[i];
  if(!o[i]&&!(o[i]>=7)&&((b==3&&vn(x+7,y+19,5)>.54&&hs(x+8,y+2)<.8)||(bank[i]&&hs(x+21,y+6)<.45))){mud[i]=1;nm++}
  if(o[i]||bl[i]||Math.hypot(x-C,y-C)<20||Math.hypot(x-I2X,y-I2Y)<12)continue;
  const w=({2:.6,3:1.2,4:1.15,1:.8})[b]||1;let k=0;
  if(vn(x+500,y+120,7)>.85-(w-1)*.1&&hs(x+3,y+11)<.62)k=KTH;
  else if(hs(x+77,y+5)<(b==4?.012:.006)&&vn(x,y+250,9)>.4)k=KLG;
  if(k){S(x,y,k);OBS0.push([i,k]);if(k==KTH)nt++;else nl++}}
 return[nt,nl,nm]}
//#GEN_END
genObs();try{O0.set(o);OH0.set(oh)}catch(e){}

// ---------- simpanan lama / baru ----------
function fixObs(s){const ch=[];
 for(let i=0;i<N*N;i++){if(!rv[i]||g[i])continue;const k=o[i];if(!k||k==KBR)continue;
  if(k>=7){g[i]=2;rv[i]=0;ch.push(i)}else{o[i]=0;oh[i]=0;ch.push(i)}}
 if(!s.obs)for(const[i,k]of OBS0)if(!o[i]&&!fl[i]&&g[i]==2){S(i%N,(i/N)|0,k);ch.push(i)}
 ch.forEach(i=>pm(i%N,(i/N)|0))}
{const snO=snap;snap=function(){const s=snO();s.obs=1;return s};
 const apO=applySave;applySave=function(s,boot){const r=apO(s,boot);if(r&&s){try{fixObs(s)}catch(e){}}return r};window.applySave=applySave}

// ---------- prestasi & panduan ----------
ACH.push({id:'bridge',n:'Pembangun Jembatan',d:'Bangun 4 petak jembatan',f:()=>ss.bridge||0,m:4,r:{wood:10,xp:25}},{id:'thorn',n:'Penebas Duri',d:'Tebas 10 semak berduri',f:()=>ss.thorn||0,m:10,r:{fiber:10,xp:25}},{id:'logs',n:'Pembuka Jalan',d:'Potong 5 batang tumbang',f:()=>ss.logs||0,m:5,r:{wood:12,xp:25}});
GP.push(['🌊','Rintangan',['<b>Sungai</b>: tidak bisa diseberangi. Tekan <b>B</b> › <b>Jembatan Kayu</b>, hadap air dari tepi sungai, lalu klik/Spasi. Lanjutkan dari ujung jembatan.','<b>Semak berduri</b>: tebas dengan Kapak atau Pedang. Tangan kosong atau berjalan menabraknya akan melukaimu.','<b>Batang tumbang</b>: hanya bisa dipotong dengan Kapak, hasilnya kayu.','<b>Lumpur rawa</b>: memperlambat gerakmu dan zombie.']]);
}())}catch(e){console.error('V17 rintangan alam gagal',e)}
/* ================= TAS / INVENTORY v2 — tampilan Tab ala game RPG ================= */
(function(){try{
 const BG={cat:0,sel:null,d:0,sort:0,raf:0,fr:0,drag:null};
 const ORD=[0,3,1,2];
 const CATS=[['all','Semua','🎒'],['bahan','Bahan','🪵'],['makan','Makanan','🍖'],['benih','Benih','🌱'],['alat','Perlengkapan','🛠️'],['baju','Pakaian','🧥']];
 const SEED=['sdcar','sdpot','sdcor','sdwhe'],
  EAT=['berry','meat','cooked','carrot','potato','corn','wheat','fishc','fishr','fishe','fishl','cfc','cfr','cfe','cfl','ccar','cpot','ccor','bread','cact'],
  GEAR=['med','cure','cureL','fishrod','bucket','pass'];
 const catOf=k=>window.JKP&&JKP[k]?'baju':SEED.includes(k)?'benih':EAT.includes(k)?'makan':GEAR.includes(k)?'alat':'bahan';
 window.bgCat=catOf;
 const isW=k=>typeof k=='string'&&k.startsWith('W:');
 const click=()=>{try{SF.click()}catch(e){}};
 const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));

 const DS={
  wood:'Kayu hasil tebangan. Bahan utama untuk bangunan, pagar, dan hampir semua peralatan.',
  stone:'Batu keras dari pulau ini. Dipakai untuk pedang batu, dinding, menara jaga, dan upgrade rumah.',
  iron:'Bijih besi yang hanya bisa ditambang dengan kapak. Dipakai untuk senjata besi dan bangunan kokoh.',
  fiber:'Serat tanaman yang liat. Dipakai untuk perban, jaket, dan alat pancing.',
  frost:'Kristal es dari makhluk bersalju. Bahan untuk jaket anti dingin.',
  cact:'Getah kaktus gurun. Diminum untuk menghilangkan haus.',
  venom:'Lendir pekat dari zombie racun. Bahan langka untuk crafting tingkat lanjut.',
  moss:'Lumut basah dari rawa. Bahan untuk membuat Penawar Racun.',
  dwood:'Kayu gelap yang sangat keras. Dipakai untuk senjata tingkat tinggi.',
  shard:'Inti dingin dari makhluk bayangan. Dipakai untuk menempa Pedang Bayangan.',
  spore:'Spora berpendar yang langka. Bahan crafting khusus.',
  petal:'Kelopak yang tak pernah layu. Bahan crafting khusus.',
  leafg:'Daun keemasan yang langka. Bahan crafting khusus.',
  ember:'Inti merah yang masih hangat. Bahan langka untuk senjata dan ramuan tingkat tinggi.',
  cureL:'Ramuan penawar untuk melawan racun lumut.',
  cure:'Penawar racun. Dipakai otomatis saat kamu keracunan.',
  pass:'Kartu akses ke tempat tertutup. Simpan baik-baik.',
  coin:'Mata uang para penyintas. Dapatkan dengan menjual hasil panen dan ikan ke Bu Sari atau Dimas.',
  fishrod:'Alat pancing sederhana. Hadap air lalu tekan Spasi untuk memancing.',
  bucket:'Ember kayu. Isi di air atau sumur, lalu siram tanaman dengan E.',
  med:'Perban bersih. Dipakai untuk memulihkan 35 nyawa.',
  berry:'Buah beri segar. Mengenyangkan sedikit dan menyegarkan tenggorokan.',
  meat:'Daging mentah. Kurang sehat kalau dimakan langsung, masak dulu di api unggun.',
  cooked:'Daging matang yang gurih. Mengenyangkan dan memulihkan nyawa.',
  carrot:'Wortel segar dari kebun. Bisa dimakan langsung atau dimasak menjadi sup.',
  potato:'Kentang mentah. Masak dulu di api unggun sebelum dimakan.',
  corn:'Jagung manis hasil panen. Bisa dimakan atau dibakar.',
  wheat:'Gandum hasil panen. Olah menjadi roti.',
  fishc:'Ikan biasa hasil pancingan. Masak dulu sebelum dimakan.',
  fishr:'Ikan langka hasil pancingan. Masak dulu sebelum dimakan.',
  fishe:'Ikan epik yang jarang tertangkap. Masak dulu sebelum dimakan.',
  fishl:'Ikan legendaris. Hanya sedikit penyintas yang pernah menangkapnya.',
  cfc:'Ikan bakar sederhana yang mengenyangkan.',
  cfr:'Ikan bakar berbumbu rempah. Lebih memulihkan dari ikan bakar biasa.',
  cfe:'Ikan panggang istimewa. Mengenyangkan, memulihkan nyawa, dan menambah tenaga.',
  cfl:'Hidangan terbaik di pulau ini. Memulihkan nyawa, tenaga, dan rasa haus sekaligus.',
  ccar:'Sup wortel hangat. Menyegarkan dan sedikit memulihkan nyawa.',
  cpot:'Kentang bakar yang mengenyangkan.',
  ccor:'Jagung bakar yang manis dan menyegarkan.',
  bread:'Roti gandum hangat. Mengenyangkan dan menambah sedikit tenaga.',
  sdcar:'Bibit wortel. Tanam di lahan pertanian, lalu siram setiap hari.',
  sdpot:'Bibit kentang. Tanam di lahan pertanian, lalu siram setiap hari.',
  sdcor:'Bibit jagung. Tanam di lahan pertanian, lalu siram setiap hari.',
  sdwhe:'Bibit gandum. Tanam di lahan pertanian, lalu siram setiap hari.',
  pelt:'Kulit binatang yang tebal. Bahan untuk zirah kulit.',
  fang:'Taring dan cakar binatang buas. Bahan untuk zirah taring.',
  sting:'Sengat kalajengking gurun. Bahan langka bernilai tinggi.',
  gcrys:'Kristal yang tumbuh di dalam gua. Bahan langka bernilai tinggi.',
  chip:'Chip elektronik dari peninggalan lama. Bahan langka bernilai tinggi.',
  relic:'Peninggalan kuno dari reruntuhan. Bernilai sangat tinggi.',
  lens:'Lensa jernih untuk teropong. Bahan langka.'
 };
 const WDS=['Tangan kosong. Selalu ada dan tidak pernah rusak.','Dipakai untuk menebang pohon dan menambang bijih besi, juga bisa untuk bertarung.','Pedang sederhana dari batu. Cukup untuk menghadapi zombie biasa.','Pedang tempaan besi. Bisa ditingkatkan di Workbench.'];
 const EFFX={berry:{hu:12,th:6},meat:{hu:16,hp:-3},med:{hp:35},cact:{th:28,hp:4}};
 const LB={hu:'Kenyang',hp:'Nyawa',en:'Energi',th:'Minum'};
 const IMGW=['Tangan','Kapak','Pedang Batu','Pedang Besi'];

 const wName=i=>i==0?'Tangan Kosong':i==1?(inv.iaxe?'Kapak Besi':'Kapak Kayu'):i==2?'Pedang Batu':['Pedang Besi','Pedang Besi II','Pedang Baja','Pedang Bayangan','Pedang Tingkat 5'][Math.max(0,wLvl(3)-1)];
 const wDur=i=>{if(i<1||!wLvl(i))return 1;return Math.max(0,Math.min(1,WD[i]/wMax(i)))};
 const eff=k=>(typeof FOOD!=='undefined'&&FOOD[k])||EFFX[k]||null;
 const usable=k=>!!((typeof FOOD!=='undefined'&&FOOD[k])||['berry','meat','med','cact','cureL'].includes(k));

 // game berhenti selama Tas terbuka
 try{PZ.add('i')}catch(e){}

 function items(){
  const c=CATS[BG.cat][0];
  const wp=[1,2,3].filter(i=>wLvl(i)>0).map(i=>'W:'+i);
  let a=IK.filter(k=>(inv[k]||0)>0&&k!='coin');
  if(c!='all')a=a.filter(k=>catOf(k)==c);
  a=a.slice();
  if(BG.sort==1)a.sort((x,y)=>inv[y]-inv[x]);else if(typeof ordK=='function')a.sort((x,y)=>ordK(x)-ordK(y));
  return c=='alat'||c=='all'?wp.concat(a):a}

 // ---------- kotak barang ----------
 function cell(k){
  const on=BG.sel==k?' on':'';
  if(isW(k)){const i=+k.slice(2),eq=sel==i;return`<div class="bi${on}${eq?' eq':''}" data-w="1"${i?` data-k="${k}"`:''} title="${wName(i)}" onclick="bgS('${k}')" ondblclick="bgEq(${i})"><i>${slotIcon(i)}</i>${eq?'<s class="eqm">Dipakai</s>':''}${qs.indexOf(k)>=0?`<s>${qs.indexOf(k)+1}</s>`:''}${i?`<em><u style="width:${Math.round(wDur(i)*100)}%"></u></em>`:''}</div>`}
  const q=qs.indexOf(k),mat=catOf(k)=='bahan';
  return`<div class="bi${on}${mat?' mat':''}"data-k="${k}" title="${esc(NM[k])}" onclick="bgS('${k}')" ondblclick="bgU('${k}')"><i>${EM[k]}</i><b>${inv[k]}</b>${q>=0?`<s>${q+1}</s>`:''}${window.JKP&&JKP[k]&&window.EQ&&EQ.c==k?'<s class="eqm">Dipakai</s>':''}</div>`}

 // ---------- keterangan barang ----------
 function detail(k){
  if(!k)return{acts:'',nm:'Kosong',ch:'',tx:'Belum ada barang di kategori ini. Jelajahi pulau, panen, dan berburu untuk mengisinya.'};
  if(isW(k)){
   const i=+k.slice(2),w=dmgW()[i]||{d:4},eq=sel==i;let ch='<span class="ch">Serangan '+w.d+'</span>';
   if(i)ch+='<span class="ch">Daya tahan '+Math.round(wDur(i)*100)+'%</span>';
   return{acts:(eq?'<span class="note">Sedang dipegang</span>':`<button class="pill pr" onclick="bgEq(${i})">Genggam ${wName(i)}</button>`)+(i?window.hbTip(k):''),
    nm:wName(i),ch,tx:i==3&&wLvl(3)>1?'Pedang tempaan yang sudah ditingkatkan. Makin tinggi tingkatnya, makin kuat dan awet.':WDS[i]}}
  let ch=`<span class="ch own">Dimiliki ×${inv[k]}</span>`;
  if(eff(k))ch+=Object.keys(LB).filter(x=>eff(k)[x]).map(x=>`<span class="ch${eff(k)[x]<0?' bad':''}">${LB[x]} ${eff(k)[x]>0?'+':''}${eff(k)[x]}</span>`).join('');
  if(typeof SELLP!=='undefined'&&SELLP[k])ch+=`<span class="ch gold">Jual ${SELLP[k]} koin</span>`;
  let acts='';
  if(usable(k))acts+=`<button class="pill pr" onclick="useI('${k}')">${eff(k)&&(eff(k).hp>0||eff(k).hu>0)&&!['med','cureL'].includes(k)?'Makan / pakai':'Pakai'}</button>`;
  const q=qs.indexOf(k);
  acts+=window.hbTip(k);
  return{acts,nm:NM[k],ch,tx:(window.JKP&&JKP[k]?JKP[k].ds:DS[k])||'Bahan untuk crafting dan membangun.'}}

 const bar=(id,c,v)=>`<div class="sb"><i id="${id}" style="width:${Math.max(0,Math.min(100,v))}%;background:${c}"></i></div>`;
 const ORN='<svg class="orn" viewBox="0 0 340 24" aria-hidden="true"><path d="M2 12H128M212 12H338" stroke="#e6d8a8" stroke-width="1.4" opacity=".75"/><path d="M170 2l12 10-12 10-12-10z" fill="none" stroke="#e6d8a8" stroke-width="1.6"/><path d="M170 7l6.5 5-6.5 5-6.5-5z" fill="#e6d8a8"/><path d="M140 12l8-6 8 6-8 6zM184 12l8-6 8 6-8 6z" fill="none" stroke="#e6d8a8" stroke-width="1.3" opacity=".85"/></svg>';

 function html(){
  const L=items();if(!BG.sel||!L.includes(BG.sel))BG.sel=L[0]||null;
  const D=detail(BG.sel);
  const rail=CATS.map((c,i)=>`<button class="ct${i==BG.cat?' on':''}" onclick="bgT(${i})" title="${c[1]}"><i>${c[2]}</i><span>${c[1]=='Perlengkapan'?'Alat & Senjata':c[1]}</span></button>`).join('');
  let g=L.map(cell).join('');const n=Math.max(30,Math.ceil(L.length/6)*6);for(let i=L.length;i<n;i++)g+='<div class="bi e"></div>';
  const qsl=window.hbBagSlots(BG.sel);
  return`<div class="inv">
<header class="ih"><div class="ip"><b>${esc((typeof PN!=='undefined'&&PN)?PN:'Penyintas')}</b><span>Level ${plv}</span></div>
<div class="itt"><h3>TAS</h3>${ORN}<div class="icn"><button onclick="bgC(-1)" title="Kategori sebelumnya"><kbd>Q</kbd>◂</button><span>${CATS[BG.cat][1]}</span><button onclick="bgC(1)" title="Kategori berikutnya">▸<kbd>E</kbd></button></div></div>
<div class="ico" title="Koin"><span>${EM.coin||'🪙'}</span><b>${inv.coin||0}</b></div></header>
<div class="ib">
<nav class="rail">${rail}</nav>
<section class="frm"><div class="bgg">${g}</div>
<div class="dt"><div class="dh"><h4>${esc(D.nm)}</h4><div class="chs">${D.ch}</div></div><p>${D.tx}</p><div class="da">${D.acts}</div></div></section>
<div class="stage"><canvas id="bgcv" data-drag="1"></canvas>${window.ckSlot()}<div class="rot"><i>⟲</i>Seret untuk memutar</div></div>
<div class="qsw"><div class="qh"><b>Slot Cepat</b><span>Seret ke kotak · tekan 1–6</span></div><div class="qsr">${qsl}</div></div>
<div class="stat"><div class="r2"><em>Nyawa</em>${bar('bgb0','#e8484a',p.hp/MH()*100)}<em>Energi</em>${bar('bgb1','#f2c94c',p.en)}</div>
<div class="r2"><em>Kenyang</em>${bar('bgb2','#e08a4a',p.hu)}<em>Minum</em>${bar('bgb3','#4aa8e8',p.th)}</div>
<div class="r3">Memegang <b id="bgw">${wName(sel)}</b></div></div>
</div>
<footer class="if"><div class="hints"><span><kbd>Klik</kbd> Pilih</span><span><kbd>2×</kbd> Pakai</span><span><kbd>←</kbd><kbd>↑</kbd><kbd>→</kbd><kbd>↓</kbd> Geser</span><span><kbd>Q</kbd><kbd>E</kbd> Kategori</span></div>
<div class="fb"><button class="pill" onclick="bgSo()">Urutkan: ${BG.sort?'Jumlah':'Bawaan'}</button><button class="pill pr" onclick="panel(null)">Kembali <kbd>Tab</kbd></button></div></footer></div>`}

 // ---------- karakter di atas panggung ----------
 function draw(){
  const c=$('bgcv');if(!c||$('pan').dataset.m!=='i'){BG.raf=0;return}
  const dpr=Math.min(2,devicePixelRatio||1),w=c.clientWidth||280,h=c.clientHeight||380;
  if(c.width!==Math.round(w*dpr)||c.height!==Math.round(h*dpr)){c.width=Math.round(w*dpr);c.height=Math.round(h*dpr)}
  const g=c.getContext('2d');g.setTransform(dpr,0,0,dpr,0,0);g.clearRect(0,0,w,h);
  const sc=Math.max(2,Math.min((h-56)/55,w/17)),rx=Math.min(w*.44,sc*10.5),ry=rx*.24,fy=h-30-ry,mx=w/2;
  const gl=g.createRadialGradient(mx,fy,4,mx,fy,rx*1.35);gl.addColorStop(0,'rgba(255,168,64,.42)');gl.addColorStop(.6,'rgba(255,150,50,.12)');gl.addColorStop(1,'rgba(255,150,50,0)');
  g.fillStyle=gl;g.beginPath();g.ellipse(mx,fy,rx*1.35,ry*1.9,0,0,7);g.fill();
  const th=Math.max(8,ry*.55);
  g.fillStyle='#120d0b';g.beginPath();g.ellipse(mx,fy+th,rx,ry,0,0,7);g.fill();g.fillRect(mx-rx,fy,rx*2,th);
  g.fillStyle='#120d0b';g.beginPath();g.ellipse(mx,fy+th,rx,ry,0,0,7);g.fill();
  const tp=g.createLinearGradient(0,fy-ry,0,fy+ry);tp.addColorStop(0,'#3a2e28');tp.addColorStop(1,'#241b17');
  g.fillStyle=tp;g.beginPath();g.ellipse(mx,fy,rx,ry,0,0,7);g.fill();
  g.lineWidth=2;g.strokeStyle='rgba(236,226,190,.9)';g.beginPath();g.ellipse(mx,fy,rx*.94,ry*.94,0,0,7);g.stroke();
  g.lineWidth=1;g.strokeStyle='rgba(236,226,190,.35)';g.beginPath();g.ellipse(mx,fy,rx*.8,ry*.8,0,0,7);g.stroke();
  const old=cx,pr=p.raft,pd=p.dead;
  cx=g;p.raft=0;p.dead=0;
  try{ch(mx,fy,BG.d,0,0,ME,sc,0,sel?dmgW()[sel]:null,0,0)}catch(e){if(!BG.err){BG.err=1;console.error('karakter tas',e)}}
  finally{cx=old;p.raft=pr;p.dead=pd}
  if(++BG.fr%10==0)live();
  BG.raf=requestAnimationFrame(draw)}
 function live(){
  [p.hp/MH()*100,p.en,p.hu,p.th].forEach((v,i)=>{const e=$('bgb'+i);if(e)e.style.width=Math.max(0,Math.min(100,v))+'%'});
  const w=$('bgw');if(w&&w.textContent!==wName(sel))w.textContent=wName(sel)}

 // ---------- slot cepat: taruh / tukar / lepas ----------
 function assign(k,i,from){
  if(!k||i<0||i>5||!window.hbOK(k))return;
  const cur=qs[i],j=from>=0?from:qs.indexOf(k);
  if(j==i)return;
  if(!window.hbSlotOK(k,i)){msg(window.hbIsTool(k)?'Alat & senjata hanya bisa di slot 1–3':'Slot 1–3 khusus alat & senjata.\nTaruh di slot 4–6.',2600);return}
  if(cur&&j>=0&&!window.hbSlotOK(cur,j)){msg('Barang di slot tujuan tidak bisa pindah ke slot asal.\nPilih slot lain.',2800);return}
  if(j>=0)qs[j]=cur;
  qs[i]=k}

 // ---------- aksi ----------
 window.bgS=k=>{BG.sel=k;click();panel('i')};
 window.bgT=i=>{BG.cat=i;BG.sel=null;click();panel('i')};
 window.bgC=d=>{BG.cat=(BG.cat+d+CATS.length)%CATS.length;BG.sel=null;click();panel('i')};
 window.bgSo=()=>{BG.sort=BG.sort?0:1;click();panel('i')};
 window.bgEq=i=>{if(i>0&&!wLvl(i))return;sel=i;build=null;click();panel('i')};
 window.bgU=k=>{if(window.JKP&&JKP[k]){ckToggle(k);return}if(isW(k)){bgEq(+k.slice(2));return}if(usable(k))useI(k)};
 window.bgQ=i=>{const k=BG.sel;if(!k||!window.hbOK(k)){msg(k?'Jubah dipasang lewat kotak Jubah, bukan slot cepat.':'Pilih barang dulu',2600);return}assign(k,i,-1);click();panel('i')};
 window.bgQx=i=>{if(qs[i])qs[i]=null;click();panel('i')};
 window.bgQs=i=>{ // ketuk slot: isi -> pilih isinya, kosong -> taruh barang terpilih
  const k=BG.sel,cur=qs[i];
  if(cur){BG.sel=cur;click();panel('i');return}
  if(k&&window.hbOK(k)){assign(k,i,-1);click();panel('i')}else msg('Pilih barang dulu, atau seret ke slot ini')};

 // ---------- seret & lepas (mouse & sentuh) ----------
 const DR={s:null,g:null,sup:0};
 const slotAt=(x,y)=>{const el=document.elementFromPoint(x,y);return el&&el.closest?el.closest('.qsl,.cks'):null};
 function moveG(x,y){if(DR.g){DR.g.style.left=x+'px';DR.g.style.top=y+'px'}}
 function dragStart(){
  const s=DR.s;if(!s||s.on)return;s.on=1;clearTimeout(s.tm);
  const ic=s.el.querySelector('i'),g=document.createElement('div');g.className='invg';g.innerHTML=ic?ic.outerHTML:'';
  document.body.appendChild(g);DR.g=g;document.body.classList.add('invdrag');s.el.classList.add('lift');moveG(s.lx,s.ly);click();
  document.querySelectorAll('#pan .qsl').forEach(n=>{if(window.hbOK(s.k)&&window.hbSlotOK(s.k,+n.dataset.i))n.classList.add('can')});
  if(window.JKP&&JKP[s.k])document.querySelectorAll('#pan .cks').forEach(n=>n.classList.add('can'));
  if(navigator.vibrate)try{navigator.vibrate(12)}catch(e){}}
 function endDrag(){
  const s=DR.s;if(s){clearTimeout(s.tm);if(s.el)s.el.classList.remove('lift')}
  if(DR.g){DR.g.remove();DR.g=null}
  document.body.classList.remove('invdrag');
  document.querySelectorAll('.qsl.hot,.cks.hot,.qsl.can,.cks.can').forEach(n=>n.classList.remove('hot','can'));
  DR.s=null}
 function drop(x,y,s){
  const t=slotAt(x,y);
  if(t&&t.classList.contains('cks')){if(JKP[s.k]){ckEquip(s.k);BG.sel=s.k}else msg('Hanya jubah, mantel, atau zirah yang bisa dipasang di sini');click();panel('i');return}
  if(s.fromC){if(!t)ckEquip(null);click();panel('i');return}
  if(t){assign(s.k,+t.dataset.i,s.from);BG.sel=s.k;click();panel('i')}
  else if(s.from>=0){qs[s.from]=null;click();panel('i')}}
 document.addEventListener('pointerdown',e=>{
  if($('pan').dataset.m!=='i'||!e.isPrimary||(e.pointerType=='mouse'&&e.button!==0))return;
  const el=e.target.closest&&e.target.closest('[data-k]');if(!el||!$('pan').contains(el))return;
  const s=DR.s={k:el.dataset.k,from:el.dataset.q!=null?+el.dataset.q:-1,fromC:el.dataset.c!=null,x:e.clientX,y:e.clientY,lx:e.clientX,ly:e.clientY,id:e.pointerId,touch:e.pointerType!='mouse',el,on:0};
  if(s.touch)s.tm=setTimeout(()=>{if(DR.s===s)dragStart()},230)},true);
 addEventListener('pointermove',e=>{
  const s=DR.s;if(!s||e.pointerId!==s.id)return;
  s.lx=e.clientX;s.ly=e.clientY;
  if(!s.on){const d=Math.hypot(e.clientX-s.x,e.clientY-s.y);
   if(s.touch){if(d>9){clearTimeout(s.tm);DR.s=null}return}
   if(d>6)dragStart();else return}
  moveG(e.clientX,e.clientY);
  const t=slotAt(e.clientX,e.clientY);
  document.querySelectorAll('.qsl.hot,.cks.hot').forEach(n=>{if(n!==t)n.classList.remove('hot')});
  if(t&&t.classList.contains('can'))t.classList.add('hot');
  if(DR.g)DR.g.classList.toggle('rm',!t&&(s.from>=0||s.fromC));
  if(e.cancelable)e.preventDefault()},{passive:false});
 addEventListener('pointerup',e=>{
  const s=DR.s;if(!s||e.pointerId!==s.id)return;
  if(s.on){DR.sup=performance.now();drop(e.clientX,e.clientY,s)}
  endDrag()});
 addEventListener('pointercancel',e=>{if(DR.s&&e.pointerId===DR.s.id)endDrag()});
 addEventListener('click',e=>{if(DR.sup&&performance.now()-DR.sup<350){e.stopPropagation();e.preventDefault();DR.sup=0}},true);
 document.addEventListener('touchmove',e=>{if(DR.s&&DR.s.on&&e.cancelable)e.preventDefault()},{passive:false});

 // putar karakter dengan menyeret
 document.addEventListener('pointerdown',e=>{const c=e.target.closest&&e.target.closest('#bgcv');if(!c)return;BG.drag={x:e.clientX,i:ORD.indexOf(BG.d)};c.style.cursor='grabbing'});
 addEventListener('pointermove',e=>{if(!BG.drag)return;const n=Math.round((e.clientX-BG.drag.x)/46);BG.d=ORD[((BG.drag.i-n)%4+4)%4]});
 addEventListener('pointerup',()=>{BG.drag=null;const c=$('bgcv');if(c)c.style.cursor=''});
 window.bgRot=()=>{BG.d=ORD[(ORD.indexOf(BG.d)+1)%4];click()};

 // ---------- keyboard di dalam tas ----------
 function mv(dx,dy){
  const L=items();if(!L.length)return;
  const g=document.querySelector('#pan .bgg'),cols=g?getComputedStyle(g).gridTemplateColumns.split(' ').length:6;
  let i=Math.max(0,L.indexOf(BG.sel));i=Math.max(0,Math.min(L.length-1,i+dx+dy*cols));
  if(L[i]!==BG.sel){BG.sel=L[i];click();panel('i')}}
 addEventListener('keydown',e=>{
  if(!started||$('pan').dataset.m!=='i'||e.ctrlKey||e.metaKey||e.altKey)return;
  const k=e.key.toLowerCase();let h=1;
  if(k=='tab'){if(!e.repeat)return;}
  else if(k=='q')bgC(-1);else if(k=='e')bgC(1);
  else if(k=='arrowleft')mv(-1,0);else if(k=='arrowright')mv(1,0);else if(k=='arrowup')mv(0,-1);else if(k=='arrowdown')mv(0,1);
  else if(k>='1'&&k<='6')bgQ(+k-1);
  else if((k=='enter'||k==' ')&&!e.repeat){if(BG.sel)bgU(BG.sel)}
  else if(k==' '||k=='enter')h=1;
  else h=0;
  if(h){e.stopImmediatePropagation();e.preventDefault()}
 },true);

 // ---------- panel: layar penuh, transparan, buram & mulus ----------
 let invT=0;
 const pn6=panel;
 function closeInv(P){
  P.dataset.m='';P.classList.remove('go');P.classList.add('out');
  document.body.classList.remove('invo');
  if(DR.s)endDrag();
  invT=setTimeout(()=>{invT=0;if(!P.dataset.m){P.style.display='none';P.className='pn';P.innerHTML=''}},340)}
 panel=function(m){
  const P=$('pan');
  if(m!=='i'){
   if(invT){clearTimeout(invT);invT=0}
   document.body.classList.remove('invo','invdrag');
   if(!m&&P.dataset.m==='i'){closeInv(P);return}
   pn6(m);return}
  if(typeof TF!=='undefined')TF.p_i=1;
  if(invT){clearTimeout(invT);invT=0}
  const fresh=P.dataset.m!=='i',old=P.querySelector('.bgg'),st=(!fresh&&old)?old.scrollTop:0,go=!fresh&&P.classList.contains('go');
  P.dataset.m='i';P.className='pn i'+(go?' go':'');P.style.display='block';P.style.width=P.style.height='';
  P.innerHTML=html();BG.hs=null;
  const g=P.querySelector('.bgg');
  if(g){g.scrollTop=st;const on=g.querySelector('.bi.on');
   if(on){const a=on.offsetTop,b=a+on.offsetHeight;if(a<g.scrollTop+10)g.scrollTop=Math.max(0,a-14);else if(b>g.scrollTop+g.clientHeight-10)g.scrollTop=b-g.clientHeight+14}}
  if(fresh){
   for(const k in keys)keys[k]=0;
   document.body.classList.add('invo');void P.offsetWidth;
   requestAnimationFrame(()=>requestAnimationFrame(()=>{if($('pan').dataset.m==='i')$('pan').classList.add('go')}))}
  if(!BG.raf)BG.raf=requestAnimationFrame(draw)};
}catch(e){console.error('Tas v3 gagal dimuat',e)}})();
/* ================= V18: SLOT CEPAT 1–6 (senjata + alat) & SLOT JUBAH ================= */
// 1) Slot cepat jadi 6 kotak (tombol 1-6). Senjata, ember, pancingan, makanan & obat bisa ditaruh di mana saja.
//    Bahan (kayu, batu, dll) tidak bisa masuk slot cepat. Senjata baru otomatis ke 1-3, barang baru ke 4-6.
// 2) Senjata kini tersimpan di Tas dan bisa diseret ke slot cepat. Tekan angka senjata yang sedang dipegang = tangan kosong.
// 3) Slot Jubah di Tas (di samping karakter): seret jubah/jaket ke sana. Karakter langsung terlihat memakainya.
(function(){try{
 const isWk=k=>typeof k=='string'&&k.startsWith('W:');
 const TOOLS=['bucket','fishrod','med','cureL','cact','berry','meat','cooked'];
 const EQ=window.EQ={c:null};
 const JKP=window.JKP={
  jbR:{n:'Jubah Rimba',ds:'Jubah panjang dari serat dan daun yang dianyam dengan getah rimba. Selama dipakai, hewan buas (serigala, beruang, buaya, babi hutan, kalajengking) menganggapmu teman dan tidak menyerang. Kalau kamu menyerang satu hewan, hewan itu jadi musuh. Tidak menghangatkan di salju.',fr:1,long:1,m:'#4f7a34',d:'#355a22',col:'#a07a44',cape:['#4f7a34','#2f4d1e']},
  zrK:{n:'Zirah Kulit',ds:'Zirah dari kulit binatang yang dijahit tebal, dengan bantalan bahu dan tali silang. Efeknya hanya aktif saat dipakai: kerusakan yang kamu terima berkurang 22%.',arm:.22,orn:'leather',sh:['#c79a66','#8f5f35','#6b4426','#4a2e18'],col:'#cfae7a',cape:['#7a5535','#4a2e18']},
  zrT:{n:'Zirah Taring',ds:'Zirah gelap berhias taring binatang buas. Efeknya hanya aktif saat dipakai: kerusakan yang kamu terima berkurang 40%.',arm:.4,orn:'fang',sh:['#7a5a40','#4e3220','#35200f','#24140a'],col:'#e9e0c8',cape:['#4e3220','#2a1a10']},
  mtS:{n:'Mantel Serigala',ds:'Mantel panjang dari kulit serigala. Selama dipakai, kamu kebal dingin di Hutan Salju.',warm:1,long:1,sh:['#c4b39a','#8d7a63','#6a5948','#4a3d30'],m:'#7d6a55',d:'#5c4c3c',col:'#d8d2c6',cape:['#7d6a55','#43362a']}};

 // ---------- ikon jubah (digambar, bukan emoji) ----------
 function ckIcon(k){const J=JKP[k],c=document.createElement('canvas');c.width=c.height=32;const g=c.getContext('2d'),OL='#2a1622';
  const P=(col,pts)=>{g.beginPath();g.moveTo(pts[0],pts[1]);for(let i=2;i<pts.length;i+=2)g.lineTo(pts[i],pts[i+1]);g.closePath();g.fillStyle=col;g.fill();g.lineWidth=1.4;g.strokeStyle=OL;g.stroke()};
  const main=J.sh?J.sh[1]:J.m,dark=J.sh?J.sh[3]:J.d;
  if(J.orn){ornIcon(g,P,J,main,dark)}
  else if(J.long){P(main,[10,5,22,5,29,30,3,30]);P(dark,[15,8,17,8,19,30,13,30]);P(J.col,[9,3,23,3,21,10,16,7.5,11,10])}
  else{P(main,[2,11,10,4,22,4,30,11,27,17,24,15,24,29,8,29,8,15,5,17]);g.fillStyle=dark;g.fillRect(15.3,9,1.4,20);P(J.col,[9,2.5,23,2.5,21,9,16,6.5,11,9])}
  return'<img class="gi" alt="" draggable="false" src="'+c.toDataURL()+'">'}
function ornIcon(g,P,J,main,dark){
  P(main,[2,11,10,4,22,4,30,11,27,17,24,15,24,29,8,29,8,15,5,17]);g.fillStyle=dark;g.fillRect(8,25,16,4);
  if(J.orn=='leather'){P('#6b4426',[1,11,7,6,11,12,4,16]);P('#6b4426',[31,11,25,6,21,12,28,16]);
   g.strokeStyle='#3a2410';g.lineWidth=2;g.beginPath();g.moveTo(10,8);g.lineTo(23,26);g.moveTo(22,8);g.lineTo(9,26);g.stroke();
   P('#d8b040',[14,16,18,16,18,20,14,20]);g.fillStyle='#e8d2a0';[[6,12],[26,12],[12,6],[20,6]].forEach(a=>g.fillRect(a[0],a[1],1.2,1.2))}
  else{P('#f2ecd8',[3,12,1,4,9,9]);P('#f2ecd8',[29,12,31,4,23,9]);for(let i=0;i<4;i++)P('#f2ecd8',[10+i*3.3,9,11.8+i*3.3,17,13.6+i*3.3,9]);
   P('#2a1a10',[9,22,23,22,23,25,9,25]);g.fillStyle='#f2ecd8';g.fillRect(15,22.4,2,2.6)}
  P(J.col,[9,2.5,23,2.5,21,9,16,6.5,11,9])}
 Object.keys(JKP).forEach(k=>{if(!IK.includes(k))IK.push(k);if(inv[k]==null)inv[k]=0;if(chestInv[k]==null)chestInv[k]=0;prevC[k]=inv[k];NM[k]=JKP[k].n;EM[k]=ckIcon(k)});

 // ---------- jubah: pakai / lepas ----------
 window.ckEquip=k=>{if(k&&!(inv[k]>0))return;EQ.c=k||null;msg(k?'Memakai '+JKP[k].n+(JKP[k].warm?' · kebal dingin':'')+(JKP[k].arm?' · kerusakan -'+Math.round(JKP[k].arm*100)+'%':'')+(JKP[k].fr?' · hewan buas jadi teman':''):'Pakaian dilepas',1800);hud.hh=''};
 window.ckToggle=k=>{ckEquip(EQ.c==k?null:k);if($('pan').dataset.m=='i')panel('i')};
 function ckGive(k){inv[k]=Math.max(1,inv[k]||0);if(!EQ.c)EQ.c=k;msg('Kamu membuat '+JKP[k].n+(EQ.c==k?' · langsung dipakai':' · pasang lewat Tas (Tab)'),3000)}
 // resep lama (Jaket Bulu, Mantel Serigala) kini menghasilkan barang yang bisa dipasang & dilepas
 // biaya pakaian dibuat mahal & langka: butuh kulit/taring hasil berburu, kristal gua, sengat, dan Workbench
 const CCOST={jbR:{fiber:60,wood:40,moss:6,leafg:4,spore:6,petal:6,dwood:12,shard:4},mtS:{pelt:28,fiber:40,wood:12,frost:4},zrK:{pelt:60,fiber:45,wood:65,iron:10},zrT:{pelt:75,fiber:50,wood:80,fang:14,gcrys:4,sting:4,iron:20}};
 CR.forEach(r=>{if(/^Jaket Bulu/.test(r.n)){r.x=1;r.f=()=>{};r.h=()=>0;r.r=()=>0}else if(/^Mantel Serigala/.test(r.n)){r.f=()=>ckGive('mtS');r.h=()=>inv.mtS>0;r.r=()=>1;r.c=CCOST.mtS;r.b=1}
  else if(/^Zirah Kulit/.test(r.n)){r.f=()=>ckGive('zrK');r.h=()=>inv.zrK>0;r.r=()=>!(inv.zrK>0);r.c=CCOST.zrK;r.b=1}
  else if(/^Zirah Taring/.test(r.n)){r.f=()=>ckGive('zrT');r.h=()=>inv.zrT>0;r.r=()=>inv.zrK>0&&!(inv.zrT>0);r.c=CCOST.zrT;r.b=1}});
 CR.push({n:'Jubah Rimba (pakaian)',c:CCOST.jbR,b:1,f:()=>ckGive('jbR'),h:()=>inv.jbR>0});
 try{while(CIC.length<CR.length)CIC.push('🛠️');CR.forEach((r,i)=>{if(/^Jubah Rimba/.test(r.n))CIC[i]=EM.jbR;else if(/^Zirah Kulit/.test(r.n))CIC[i]=EM.zrK;else if(/^Zirah Taring/.test(r.n))CIC[i]=EM.zrT})}catch(e){console.error('ikon crafting pakaian',e)}
 window.ckSlot=()=>{const k=EQ.c&&inv[EQ.c]>0?EQ.c:null;
  return`<div class="cks${k?' occ':''}" title="${k?JKP[k].n+' · seret keluar untuk melepas':'Slot pakaian: seret jubah / mantel / zirah ke sini'}"><small>JUBAH</small>${k?`<span class="qi" data-k="${k}" data-c="1"><i>${EM[k]}</i></span>`:'<em>Kosong</em>'}</div>`};

 // ---------- slot cepat 6 kotak ----------
 window.hbOK=k=>{if(!k)return false;if(isWk(k)){const i=+k.slice(2);return i>0&&wLvl(i)>0}if(JKP[k])return false;
  if(k=='coin')return false;
  return IK.includes(k)};
 const isTool=k=>isWk(k)||['bucket','fishrod'].includes(k);
 window.hbIsTool=isTool;
 window.hbSlotOK=(k,i)=>isTool(k)?i<3:i>2; // slot 1-3 hanya alat & senjata, slot 4-6 barang apa saja
 function hbNorm(a){const out=[null,null,null,null,null,null],ok=k=>k&&hbOK(k)&&!out.includes(k);
  if(a&&a.length>3)a.slice(0,6).forEach((k,i)=>{if(ok(k))out[i]=k});
  else{[1,2,3].forEach((w,i)=>{if(wLvl(w))out[i]='W:'+w});(a||[]).slice(0,3).forEach((k,i)=>{if(ok(k))out[3+i]=k})}
  for(let i=0;i<3;i++){const k=out[i];if(k&&!isTool(k)){out[i]=null;const j=[3,4,5].find(x=>!out[x]);if(j!=null)out[j]=k}}
  return out}
 function setQ(a){const n=hbNorm(a);qs.length=0;qs.push(...n)}
 setQ(qs.length>3?qs.slice():qs.slice(0,3));
 const prevW={};[1,2,3].forEach(w=>prevW[w]=wLvl(w)>0);
 const put=(k,ord)=>{const j=ord.find(i=>!qs[i]);if(j!=null)qs[j]=k};
 syncQ=function(){
  for(let w=1;w<=3;w++){const has=wLvl(w)>0,k='W:'+w;
   if(!has){const j=qs.indexOf(k);if(j>=0)qs[j]=null}
   else if(!prevW[w]&&!qs.includes(k))put(k,[0,1,2,3,4,5]);
   prevW[w]=has}
  IK.forEach(k=>{const c=inv[k]||0;
   if(c>0&&!(prevC[k]>0)&&!qs.includes(k)&&hbOK(k)&&(isTool(k)||(window.bgCat?bgCat(k):'x')!='bahan'))put(k,isTool(k)?[0,1,2,3,4,5]:[3,4,5]);
   if(c<=0){const j=qs.indexOf(k);if(j>=0)qs[j]=null;if(selB==k)selB=null}
   prevC[k]=c});
  if(EQ.c&&!(inv[EQ.c]>0))EQ.c=null;
  inv.coat=EQ.c&&JKP[EQ.c].warm?1:0};
 window.hbKey=i=>{const k=qs[i];
  if(!k){if(sel){sel=0;build=null;msg('Tangan kosong',900)}else msg('Slot '+(i+1)+' kosong. Buka Tas (Tab), lalu seret senjata / alat ke sini',2400);return}
  if(isWk(k)){const w=+k.slice(2);if(!wLvl(w))return;sel=sel==w?0:w;build=null;return}
  if(k=='cure'){msg('Penawar Racun dipakai otomatis saat kamu keracunan · sisa '+inv.cure,2400);return}
  useQ(i)};
 window.hbHTML=()=>qs.map((k,i)=>{let inner='',cls='sl',tt='Slot '+(i+1)+' kosong';
   if(k&&isWk(k)){const w=+k.slice(2);inner=slotIcon(w)+durBar(w);if(sel==w)cls+=' s';tt='Senjata'}
   else if(k){inner=EM[k]+'<b>'+inv[k]+'</b>'+(k=='bucket'&&window.bkBar?window.bkBar():'');cls+=' q';if(k=='bucket'&&window.bkHold&&window.bkHold())cls+=' s';tt=NM[k]}
   else cls+=' e';
   return`<div class="${cls} ${i<3?'ga':'gb'}" onclick="hbKey(${i})" title="${tt}"><small>${i+1}</small>${inner}</div>`+(i==2?'<div class="sep"></div>':'')}).join('')
  +(EQ.c&&inv[EQ.c]>0?`<div class="sl ck" onclick="tg('i')" title="${JKP[EQ.c].n} (dipakai)"><small>Jubah</small>${EM[EQ.c]}</div>`:'')
  +`<div class="sl bg" onclick="tg('i')" title="Tas (Tab)"><small>Tab</small>⋯</div>`;
 window.hbBagSlots=sk=>{const one=(k,i)=>{let ic='',b='';if(k&&isWk(k))ic=slotIcon(+k.slice(2));else if(k){ic=EM[k];b=`<b>${inv[k]}</b>`}
  return`<div class="qsl${k?' occ':''}${k&&sk==k?' on':''}" data-i="${i}" onclick="bgQs(${i})" title="Slot cepat ${i+1}"><kbd>${i+1}</kbd>${k?`<span class="qi" data-k="${k}" data-q="${i}"><i>${ic}</i>${b}</span><u class="qx" onclick="event.stopPropagation();bgQx(${i})" title="Lepas">×</u>`:'<em>Kosong</em>'}</div>`};
  const grp=(c,lb,a,b)=>`<div class="qgrp ${c}"><span>${lb}</span><div>${[a,a+1,a+2].map(i=>one(qs[i],i)).join('')}</div></div>`;
  return grp('ga','Senjata &amp; Alat',0)+grp('gb','Barang',3)};
 window.hbTip=k=>{
  if(JKP[k])return EQ.c==k?`<button class="pill" onclick="ckToggle('${k}')">Lepas jubah</button>`:`<button class="pill pr" onclick="ckToggle('${k}')">Pakai</button><span class="tip">atau seret ke kotak <b>Jubah</b></span>`;
  if(!hbOK(k))return'';
  const q=qs.indexOf(k);return q>=0?`<button class="pill" onclick="bgQx(${q})">Lepas dari slot ${q+1}</button>`:'<span class="tip">'+(isTool(k)?'Seret ke <b>Slot Cepat</b>, atau tekan <kbd>1</kbd>–<kbd>6</kbd>':'Seret ke <b>Slot Cepat bagian Barang</b>, atau tekan <kbd>4</kbd>–<kbd>6</kbd>')+'</span>'};

 // ---------- karakter memakai jubah ----------
 const hbP18=hbPlayer;
 hbPlayer=function(){const J=EQ.c&&inv[EQ.c]>0?JKP[EQ.c]:null;if(!J)return hbP18.apply(this,arguments);
  const K=HBP,sv={shL:K.shL,sh:K.sh,shD:K.shD,shDD:K.shDD,cape:K.cape,capeD:K.capeD};
  if(J.sh){K.shL=J.sh[0];K.sh=J.sh[1];K.shD=J.sh[2];K.shDD=J.sh[3]}K.cape=J.cape[0];K.capeD=J.cape[1];K.jk=J;
  try{return hbP18.apply(this,arguments)}finally{Object.assign(K,sv);K.jk=null}};

 // ---------- simpan & muat ----------
 function migrate(){Object.keys(JKP).forEach(k=>{if(inv[k]==null)inv[k]=0});
  if(inv.jkB>0){inv.mtS=Math.max(1,inv.mtS||0);inv.jkB=0}if(EQ.c=='jkB')EQ.c='mtS';
  if(inv.zt&&!(inv.zrT>0))inv.zrT=1;if((inv.zk||inv.zt)&&!(inv.zrK>0))inv.zrK=1;inv.zk=0;inv.zt=0;
  if(inv.coat&&!inv.mtS){inv.mtS=1;if(!EQ.c)EQ.c='mtS'}}
 migrate();
 const sn18=snap;snap=function(){const s=sn18();s.eq={c:EQ.c};s.qs=qs.slice();return s};
 const ap18=applySave;applySave=function(s,boot){const r=ap18(s,boot);if(r&&s){try{
   EQ.c=s.eq&&s.eq.c||null;migrate();if(EQ.c&&!(inv[EQ.c]>0))EQ.c=null;
   setQ(s.qs);[1,2,3].forEach(w=>prevW[w]=wLvl(w)>0);IK.forEach(k=>prevC[k]=inv[k]||0);hud.hh=''}catch(e){console.error('V18 muat',e)}}return r};
 window.applySave=applySave;
 try{GP.push(['🎒','Slot Cepat & Jubah',['Tombol <b>1–6</b>: slot cepat. Isi lewat Tas (seret). <b>Slot 1–3</b> khusus alat &amp; senjata, <b>slot 4–6</b> boleh barang apa saja (makanan, obat, batu, bunga, dll).','Tekan angka senjata yang sedang dipegang untuk kembali ke tangan kosong.','Senjata &amp; alat baru otomatis masuk slot 1–3, makanan &amp; obat baru ke slot 4–6. Bahan (batu, kayu, bunga) tetap di Tas sampai kamu taruh sendiri di slot 4–6.','<b>Jubah</b>: seret jubah / mantel / zirah ke kotak Jubah di Tas (atau klik 2×). Mantel Serigala menghangatkan di salju. Zirah Kulit (-22% kerusakan) dan Zirah Taring (-40%) hanya bekerja saat dipakai.']])}catch(e){}
}catch(e){console.error('V18 slot cepat & jubah gagal',e)}}());

/* =====================================================================
   MODUL RUMAH V2
   1) Dinding hutan: pohon raksasa di tepi pulau (indah dilihat, bukan penyempit)
   2) Rumah "asli": beratap, tekan E di pintu untuk masuk ke ruangan yang bisa dijelajahi
   3) Peta mini khusus di dalam rumah
   4) Bangun rumah dengan panduan langkah demi langkah (pondasi, lantai, tiang, dinding, pintu, atap)
   ===================================================================== */
(function(){
const BH=[];window.BH=BH;
let INT=null,FADE=0;window.INTR=()=>INT;
const WALLH=()=>{try{return SPR[7][0].height}catch(e){return 43}};
const nm=k=>NM[k]||k;

// ---------- daftar rumah ----------
function regHouse(b){BH.push(b);return b}
regHouse({id:'home',x:hx,y:hy,w:7,h:5,dx:hx+3,dy:hy+4,kind:'home',name:'Rumah Utama',def:'home',roof:'#8f3d2b',chim:1});
HS.slice(0,3).forEach((s,k)=>{const dx=Math.floor(s.door.x/T),dy=Math.floor(s.door.y/T);
 regHouse({id:'npc'+k,x:dx-2,y:dy-3,w:5,h:4,dx,dy,kind:'npc',npc:k,name:'Rumah '+(NPCS[k]?NPCS[k].n:'Warga'),def:'hut',roof:['#4f6e4c','#5d4b80','#6e4a2e'][k]||'#6e4a2e',chim:1})});
const BASEBH=BH.length;

function houseOK(b){
 {const dk=o[b.dy*N+b.dx];if(dk!=8&&!(dk==0&&b.kind!='npc'))return false}   // pintu rusak = ambang kosong, rumah tetap berdiri
 let n=0,t_=0;
 for(let yy=b.y;yy<b.y+b.h;yy++)for(let xx=b.x;xx<b.x+b.w;xx++){if(yy==b.y||yy==b.y+b.h-1||xx==b.x||xx==b.x+b.w-1){t_++;const k=o[yy*N+xx];if(k==7||k==14||k==8)n++}}
 return n>=t_*.55}

// ---------- atap ----------
const ROOFC={};
const hexS=(hx_,f)=>{const c=v9c(hx_);return'#'+c.map(v=>{v=Math.max(0,Math.min(255,Math.round(f<0?v*(1+f):v+(255-v)*f)));return v.toString(16).padStart(2,'0')}).join('')};
function mkRoof(b){
 const WH=WALLH(),w=b.w*T+20,h=(b.h-1)*T+WH-12,col=b.roof||'#7a4a2a';
 return mk(w,h+7,x=>{
  const rid=Math.round(h*.46),rL=Math.round(w*.2),rR=Math.round(w*.8);
  const facet=(pts,base,seed)=>{x.save();x.beginPath();pts.forEach(([a,b_],i)=>i?x.lineTo(a,b_):x.moveTo(a,b_));x.closePath();x.clip();
   for(let y=0,row=0;y<h;y+=7,row++){x.fillStyle=hexS(base,row%2?-.05:.04);x.fillRect(0,y,w,7);x.fillStyle=hexS(base,-.34);x.fillRect(0,y+6,w,1);
    for(let jx=(row%2?6:0);jx<w;jx+=12)x.fillRect(jx,y,1,6);
    for(let sx=0;sx<w;sx+=3){const r_=hs(sx+seed,y);if(r_<.12){x.fillStyle=hexS(base,.14);x.fillRect(sx,y+1,2,1)}else if(r_>.9){x.fillStyle=hexS(base,-.22);x.fillRect(sx,y+2,2,2)}}}
   x.restore()};
  facet([[0,0],[w,0],[rR,rid],[rL,rid]],hexS(col,-.22),3);       // lereng belakang
  facet([[0,0],[rL,rid],[0,h]],hexS(col,-.1),5);                // sisi kiri
  facet([[w,0],[w,h],[rR,rid]],hexS(col,-.3),7);                // sisi kanan
  facet([[0,h],[rL,rid],[rR,rid],[w,h]],col,9);                 // lereng depan
  // garis rusuk atap
  x.strokeStyle=hexS(col,-.6);x.lineWidth=2.5;x.lineCap='round';
  x.beginPath();x.moveTo(0,0);x.lineTo(rL,rid);x.moveTo(w,0);x.lineTo(rR,rid);x.moveTo(0,h);x.lineTo(rL,rid);x.moveTo(w,h);x.lineTo(rR,rid);x.stroke();
  x.strokeStyle=hexS(col,.3);x.lineWidth=1;x.beginPath();x.moveTo(1,h-1);x.lineTo(rL+1,rid+1);x.moveTo(rL,rid+1);x.lineTo(rR,rid+1);x.stroke();
  // bubungan
  x.fillStyle=hexS(col,-.55);x.fillRect(rL-3,rid-4,rR-rL+6,8);x.fillStyle=hexS(col,.3);x.fillRect(rL-3,rid-4,rR-rL+6,3);x.fillStyle=hexS(col,-.65);x.fillRect(rL-3,rid+3,rR-rL+6,1);
  // cerobong
  if(b.chim){const cx0=Math.round(w*.62),cy0=rid-40;x.fillStyle='#3d3a3a';x.fillRect(cx0-1,cy0-1,18,40);x.fillStyle='#8a8480';x.fillRect(cx0,cy0,16,38);
   for(let r=0;r<6;r++){x.fillStyle=r%2?'#6f6a66':'#9a948e';x.fillRect(cx0,cy0+r*6,16,5);x.fillStyle='#4a4644';x.fillRect(cx0+(r%2?5:10),cy0+r*6,1,5)}
   x.fillStyle='#2a2626';x.fillRect(cx0-2,cy0-3,20,5);x.fillStyle='#14100f';x.fillRect(cx0+2,cy0-1,12,2)}
  // papan tepi
  x.fillStyle=hexS(col,-.5);x.fillRect(0,0,w,2);x.fillRect(0,0,2,h);x.fillRect(w-2,0,2,h);
  x.fillStyle=hexS(col,-.5);x.fillRect(0,h-5,w,5);x.fillStyle=hexS(col,.2);x.fillRect(0,h-5,w,1);
  const gr=x.createLinearGradient(0,h,0,h+7);gr.addColorStop(0,'rgba(0,0,0,.35)');gr.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=gr;x.fillRect(3,h,w-6,7);
 })}
const roofOf=b=>ROOFC[b.id+b.roof]||(ROOFC[b.id+b.roof]=mkRoof(b));
const roofPos=b=>[b.x*T-10,(b.y+1)*T-WALLH()-12];

// rumah buatan yang rusak parah (atap lepas): yang sudah dibangun tetap terlihat
function ruinPush(L,b){
 const px0=b.x*T,py0=b.y*T;
 [[0,0],[PW-1,0],[0,PH-1],[PW-1,PH-1]].forEach(([tx,ty])=>{
  const px=px0+tx*T,py=py0+ty*T,i=(b.y+ty)*N+b.x+tx;
  L.push({y:py+T-14,f:()=>{cx.fillStyle='rgba(0,0,0,.3)';cx.fillRect(px+4,py+11,25,18);cx.fillStyle='#6a6a72';cx.fillRect(px+3,py+6,26,21);cx.fillStyle='#9a9aa2';cx.fillRect(px+3,py+6,26,4);cx.fillStyle='#4a4a52';cx.fillRect(px+3,py+23,26,4);cx.fillRect(px+3,py+6,2,21);cx.fillRect(px+16,py+10,1,13);cx.fillRect(px+6,py+16,20,1)}});
  if(o[i]!=7&&o[i]!=14)L.push({y:py+T,f:()=>{const WH=WALLH(),bx=px+12,by=py+T-3;cx.fillStyle='rgba(0,0,0,.3)';cx.fillRect(bx-2,by-3,12,6);cx.fillStyle='#4a2c14';cx.fillRect(bx,by-WH-4,8,WH+4);cx.fillStyle='#8a5a2c';cx.fillRect(bx+1,by-WH-4,3,WH+4);cx.fillStyle='#2a180a';cx.fillRect(bx+7,by-WH-4,1,WH+4);cx.fillStyle='#6a4624';cx.fillRect(bx-1,by-WH-6,10,4)}})});
 FURN.forEach(m=>{
  const px=px0+m.p[0]*T,py=py0+m.p[1]*T;
  L.push({y:py+T,f:()=>{
   if(m.t=='fire'){cx.fillStyle='rgba(0,0,0,.3)';cx.fillRect(px+5,py+22,22,6);cx.fillStyle='#57524e';cx.fillRect(px+5,py+18,22,8);cx.fillStyle='#8a847e';cx.fillRect(px+5,py+18,22,2);cx.fillStyle='#5a3a1c';cx.fillRect(px+10,py+16,12,4);const fh=9+Math.sin(t*13)*2;cx.fillStyle='#e8501c';cx.fillRect(px+11,py+16-fh,10,fh);cx.fillStyle='#ffb020';cx.fillRect(px+13,py+16-fh*.7,6,fh*.7)}
   else{const sp=SPR[m.k]&&SPR[m.k][0];if(sp)cx.drawImage(sp,px+(T-sp.width)/2,py+T-sp.height)}}})})}

// dipanggil dari render() sebelum sortir kedalaman
window.worldPush=function(L){
 const vx0=camx-60,vx1=camx+W/Z+60,vy0=camy-80,vy1=camy+H/Z+80;
 BH.forEach(b=>{
  const sp=roofOf(b),[px,py]=roofPos(b);
  if(px>vx1||px+sp.width<vx0||py>vy1||py+sp.height<vy0)return;
  if(!houseOK(b)){if(b.kind=='built'){try{ruinPush(L,b)}catch(e){}}return}
  L.push({y:(b.y+b.h)*T+.6,f:()=>cx.drawImage(sp,px,py)})});
 try{if(window.siteDraw)window.siteDraw(L,vx0,vx1,vy0,vy1)}catch(e){if(!worldPush.err){worldPush.err=1;console.error('site',e)}}
};

// ---------- pintu & masuk ----------
function doorNear(){
 for(const b of BH){if(!houseOK(b))continue;const dx=(b.dx+.5)*T;
  if(Math.abs(p.x-dx)<34&&p.y>(b.dy+(o[b.dy*N+b.dx]==8?.9:-.1))*T&&p.y<(b.dy+2.7)*T)return b}
 return null}
// pemain tidak boleh berdiri di dalam kerangka rumah (interior ada di ruangan terpisah)
function pushOut(){
 const tx=Math.floor(p.x/T),ty=Math.floor((p.y-6)/T);
 for(const b of BH){if(tx>b.x&&tx<b.x+b.w-1&&ty>b.y&&ty<b.y+b.h-1&&houseOK(b)){p.x=(b.dx+.5)*T;p.y=(b.dy+1.7)*T;p.d=0;return}}}

const DEFS={
 home:{w:11,h:7,dx:5,win:[2,7],lamp:[5.5],items:[
  {t:'bed',x:1,y:0},{t:'bench',x:3,y:0},{t:'fire',x:5,y:0,w:2},{t:'chest',x:9,y:0},
  {t:'rug',x:3,y:2,w:5,h:4},
  {t:'plant',x:0,y:5}]},
 hut:{w:8,h:6,dx:3,win:[1,5],lamp:[4],npc:{x:4,y:3.4},items:[
  {t:'bed',x:1,y:0},{t:'fire',x:3,y:0,w:2},
  {t:'rug',x:2,y:2,w:4,h:3},
  {t:'plant',x:0,y:4}]},
 house:{w:9,h:7,dx:4,win:[1,6],lamp:[4.5],items:[
  {t:'bed',x:1,y:0},{t:'chest',x:2,y:0},{t:'fire',x:4,y:0,w:2},{t:'bench',x:7,y:0},
  {t:'rug',x:2,y:2,w:5,h:4},
  {t:'plant',x:0,y:5}]}
};
window.INTDEFS=DEFS;

function enter(b){
 const d=DEFS[b.def]||DEFS.hut;
 if(typeof DLG!=='undefined'&&DLG)return;
 panel(null);
 INT={b,d,x:(d.dx+.5)*T,y:(d.h-.55)*T,dir:1,ph:0,mv:0,t:0,nearI:null};
 FADE=1;try{SF.open()}catch(e){}
 for(const k in keys)keys[k]=0;try{guideRefresh(1)}catch(e){}
}
function leave(){
 if(!INT)return;const b=INT.b;
 p.x=(b.dx+.5)*T;p.y=(b.dy+1.7)*T;p.d=0;INT=null;FADE=1;panel(null);try{guideRefresh(1)}catch(e){}
 for(const k in keys)keys[k]=0;try{SF.close()}catch(e){}
 try{camx=p.x-W/Z/2;camy=p.y-14-H/Z/2}catch(e){}
}
window.houseEnter=enter;window.houseLeave=leave;

// ===================== INTERIOR =====================
const WH2=60;
const Fr=(x,y,w,h,c)=>{cx.fillStyle=c;cx.fillRect(Math.round(x),Math.round(y),Math.round(w),Math.round(h))};
const BGC={};
function roomBg(d){
 const key=d.w+'x'+d.h;if(BGC[key])return BGC[key];
 const mw=d.w*T,mh=d.h*T;
 return BGC[key]=mk(mw+24,mh+WH2+30,x=>{
  x.translate(12,WH2);
  const R_=(c,a,b,w,h)=>{x.fillStyle=c;x.fillRect(a,b,w,h)};
  // dinding belakang: papan kayu horizontal
  for(let y=-WH2,r=0;y<0;y+=12,r++){R_(v9s('#7b4f2d',r%2?-.04:.03),0,y,mw,12);R_('rgba(0,0,0,.35)',0,y+11,mw,1);R_('rgba(255,220,160,.12)',0,y,mw,1);
   for(let jx=(r%2?20:0);jx<mw;jx+=44)R_('rgba(0,0,0,.25)',jx,y,1,11)}
  for(let i=0;i<260;i++){const a=hs(i,7)*mw,b=-WH2+hs(i,9)*WH2;R_('rgba(0,0,0,.10)',a,b,2+hs(i,3)*6,1)}
  R_('#3a2312',0,-WH2,mw,5);R_('#5a3a1c',0,-WH2+5,mw,2);           // balok atas
  R_('#3a2312',0,-6,mw,6);R_('#6a4624',0,-6,mw,1);                   // papan lantai bawah dinding
  // lantai papan
  for(let y=0,r=0;y<mh;y+=16,r++){for(let xx=-(r%3)*21;xx<mw;xx+=64){const w=Math.min(64,mw-Math.max(xx,0)),x0=Math.max(xx,0)+(xx<0?0:0);
    const sh=(hs(r*7+xx,r)*.14)-.06;R_(v9s('#b08050',sh),Math.max(xx,0),y,xx<0?64+xx:w,16);R_('rgba(40,20,8,.45)',Math.max(xx,0),y+15,xx<0?64+xx:w,1);R_('rgba(40,20,8,.35)',Math.max(xx,0),y,1,16)}}
  for(let i=0;i<340;i++){R_('rgba(60,30,10,.16)',hs(i,2)*mw,hs(i,4)*mh,3+hs(i,6)*8,1)}
  // bayangan tepi
  let g=x.createLinearGradient(0,0,0,26);g.addColorStop(0,'rgba(0,0,0,.45)');g.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=g;x.fillRect(0,0,mw,26);
  g=x.createLinearGradient(0,0,14,0);g.addColorStop(0,'rgba(0,0,0,.4)');g.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=g;x.fillRect(0,0,14,mh);
  g=x.createLinearGradient(mw,0,mw-14,0);g.addColorStop(0,'rgba(0,0,0,.4)');g.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=g;x.fillRect(mw-14,0,14,mh);
  // tiang samping
  for(const sx of[-12,mw]){R_('#4a2f18',sx,-WH2-6,12,WH2+mh+36);R_('#6a4624',sx+(sx<0?9:0),-WH2-6,3,WH2+mh+36);for(let y=-WH2;y<mh+20;y+=12)R_('rgba(0,0,0,.35)',sx,y,12,1)}
 })}

const IC={bed:'#d04a4a',chest:'#e0b040',bench:'#8a5a2c',fire:'#ff8a2a',shelf:'#7a4a26',table:'#c89458',stool:'#a97a48',plant:'#4a9a3a',barrel:'#7a5230',crate:'#9a7440',rug:'#7a2e2e'};
const NOCOL={rug:1};
const LABEL={bed:'Tidur',chest:'Buka peti penyimpanan',bench:'Meja kerja · Crafting',fire:'Masak makanan'};
const itemBox=f=>({x0:f.x*T,x1:(f.x+(f.w||1))*T,y0:f.y*T,y1:(f.y+(f.hh||1))*T});
function blockedAt(I,x,y){
 const d=I.d,mw=d.w*T,mh=d.h*T,dxm=(d.dx+.5)*T;
 const inDoor=Math.abs(x-dxm)<20;
 if(x<11||x>mw-11||y<12||y>mh-(inDoor?1:8))return true;
 for(const f of d.items){if(NOCOL[f.t])continue;const b=itemBox(f);if(x>b.x0-5&&x<b.x1+5&&y>b.y0-3&&y<b.y1+3)return true}
 const nb=npcIn(I);if(nb&&Math.hypot(x-nb.x,(y-nb.y)*1.4)<13)return true;
 return false}
function npcIn(I){
 if(window.TARNO_IN&&I.b===window.__houseDbg.BH[0]){let d=I.d,q=window.TARNO_IN;if(q===1){q=window.TARNO_IN={x:(d.dx+.5)*T,y:(d.h-2.4)*T,d:0,ph:0,mv:0,walk:0}}return{n:NPCS[0],x:q.x,y:q.y,d:q.d,ph:q.ph,mv:q.mv,ghost:1}}
 const b=I.b;if(b.kind!=='npc'||!I.d.npc)return null;const n=NPCS[b.npc];if(!n||n.st!='in')return null;
 return{n,x:(I.d.npc.x+.5)*T,y:(I.d.npc.y+.5)*T}}

function nearInteract(I){
 let best=null,bd=1e9;
 I.d.items.forEach(f=>{if(!LABEL[f.t])return;const b=itemBox(f),dx=Math.max(b.x0-I.x,0,I.x-b.x1),dy=Math.max(b.y0-I.y,0,I.y-b.y1),dd=Math.hypot(dx,dy);
  if(dd<24&&dd<bd){bd=dd;best={kind:f.t,f,x:(b.x0+b.x1)/2,y:b.y0-(f.t=='table'||f.t=='plant'?22:f.t=='fire'||f.t=='shelf'?58:34),txt:LABEL[f.t]}}});
 const nb=npcIn(I);if(nb&&!nb.ghost){const dd=Math.hypot(nb.x-I.x,nb.y-I.y);if(dd<38&&dd<bd){bd=dd;best={kind:'npc',n:nb.n,x:nb.x,y:nb.y-62,txt:'Bicara dengan '+nb.n.n}}}
 const dxm=(I.d.dx+.5)*T;if(I.y>I.d.h*T-16&&Math.abs(I.x-dxm)<26)best={kind:'door',x:dxm,y:I.d.h*T-34,txt:'Keluar rumah'};
 return best}

function openChestMain(){
 if($('pan').dataset.m=='k'){panel(null);return}
 try{window.tg('k');CUR=(CHM>=0&&o[CHM]==9)?CHM:-1;if($('pan').dataset.m=='k')panel('k')}catch(e){msg('Peti tidak bisa dibuka')}}
const SHELFT={home:'Rak penuh catatan: peta pulau, resep, dan jurnal penyintas sebelum kamu.',npc:'Rak sederhana berisi toples dan beberapa buku lusuh.',built:'Rak buatanmu sendiri, siap diisi barang berharga.'};
function intAct(){
 const I=INT;if(!I)return;const a=nearInteract(I);if(!a)return;
 switch(a.kind){
  case 'door':leave();break;
  case 'bed':
   if(en.some(e=>Math.hypot(e.x-p.x,e.y-p.y)<260)||(window.wlThreatNear&&window.wlThreatNear(p.x,p.y,260))){msg('Ada musuh di dekat rumah! Tidak bisa tidur');break}
   sleeping=2.5;break;
  case 'chest':openChestMain();break;
  case 'bench':tg('c');break;
  case 'fire':{const hi=BH.indexOf(I.b);CKS=VST+(hi<0?0:hi);stn(CKS);panel('ck');try{SF.open()}catch(e){}break}
  case 'npc':talk(a.n);break;
 }}

function intUpdate(dt,upd0){
 const I=INT;
 if(sleeping>0){upd0(dt);return}            // logika tidur asli: pulihkan energi, lompat ke pagi
 t+=dt;I.t+=dt;try{cookUpd(dt)}catch(e){}
 rainT-=dt;if(rainT<=0){rain=!rain;rainT=rain?R(30,60):R(80,200)}
 let ix=(keys.d||keys.arrowright?1:0)-(keys.a||keys.arrowleft?1:0),iy=(keys.s||keys.arrowdown?1:0)-(keys.w||keys.arrowup?1:0);
 const run=keys.shift&&p.en>5&&(ix||iy);I.mv=ix||iy?1:0;
 if(I.mv){const l=Math.hypot(ix,iy),sp=(run?150:88)*(1+.05*skl.spd);ix/=l;iy/=l;
  const nx=I.x+ix*sp*dt,ny=I.y+iy*sp*dt;
  if(!blockedAt(I,nx,I.y))I.x=nx;if(!blockedAt(I,I.x,ny))I.y=ny;
  if(Math.abs(ix)>Math.abs(iy))I.dir=ix<0?2:3;else I.dir=iy<0?1:0;
  I.ph+=sp*dt*.09;p.en-=(run?6:.12)*dt;if(p.en<0)p.en=0;p.d=I.dir}
 else p.en=Math.min(100,p.en+(p.hu>20&&p.th>20?3.2:.5)*dt);
 p.hu=Math.max(0,p.hu-.3*dt);p.th=Math.max(0,p.th-.42*dt);
 if(p.hu<=0)p.hp=Math.max(1,p.hp-1.2*dt);if(p.th<=0){p.en=Math.max(0,p.en-2*dt);p.hp=Math.max(1,p.hp-.6*dt)}
 if(p.hu>25&&p.th>25&&p.hp<MH())p.hp=Math.min(MH(),p.hp+.7*dt);       // rumah = tempat aman memulihkan diri
 I.nearI=nearInteract(I);
}

// ---------- gambar perabot ----------
function drawItem(f,I,tm){
 const px=f.x*T,ww=(f.w||1)*T,py=(f.y+1)*T;
 const spr=k=>{const s=SPR[k][0];cx.fillStyle='rgba(0,0,0,.28)';cx.beginPath();cx.ellipse(px+T/2,py-2,13,4,0,0,7);cx.fill();cx.drawImage(s,px+(T-s.width)/2,py-s.height)};
 switch(f.t){
  case 'bed':spr(11);break;case 'bench':spr(12);break;case 'chest':spr(9);break;
  case 'fire':{
   Fr(px-4,py-5,ww+8,7,'#57524e');Fr(px-4,py-5,ww+8,1,'#8a847e');
   Fr(px+2,py-56,ww-4,52,'#77716c');
   for(let r=0;r<9;r++)for(let c=0;c<Math.ceil(ww/14)+1;c++){const bx=px+2+c*14-(r%2?7:0);if(bx<px+2-6||bx>px+ww-4)continue;
    Fr(Math.max(bx,px+2),py-56+r*6,Math.min(13,px+ww-2-Math.max(bx,px+2)),5,(r+c)%3?'#8a847e':'#6a655f')}
   Fr(px-2,py-60,ww+4,6,'#5a3a1c');Fr(px-2,py-60,ww+4,2,'#8a5a2c');
   Fr(px+11,py-32,ww-22,27,'#150e0b');Fr(px+11,py-32,ww-22,2,'#050303');
   Fr(px+ww/2-12,py-12,10,6,'#5a3a1c');Fr(px+ww/2+2,py-11,10,5,'#4a2a12');
   const fh=11+Math.sin(tm*13+f.x)*3;
   cx.fillStyle='#e8501c';cx.fillRect(px+ww/2-9,py-12-fh,18,fh);cx.fillStyle='#ffb020';cx.fillRect(px+ww/2-6,py-12-fh*.75,12,fh*.75);cx.fillStyle='#fff3a0';cx.fillRect(px+ww/2-3,py-12-fh*.4,6,fh*.4);
   break}
  case 'shelf':{
   Fr(px+2,py-52,28,50,'#4a2f18');Fr(px+4,py-50,24,46,'#6b4423');
   for(let r=0;r<3;r++){const sy=py-50+r*15;Fr(px+4,sy+11,24,3,'#3a2312');
    for(let b=0;b<5;b++){const col=['#a03030','#3a6aa0','#3a8a4a','#c8a040','#7a4a8a'][(b+r*2+f.x)%5];const bh=8+((b*5+r*3)%4);Fr(px+5+b*4.4,sy+11-bh,4,bh,col)}}
   break}
  case 'table':{
   cx.fillStyle='rgba(0,0,0,.25)';cx.beginPath();cx.ellipse(px+ww/2,py-1,ww/2-2,5,0,0,7);cx.fill();
   Fr(px+5,py-10,4,10,'#4a2f18');Fr(px+ww-9,py-10,4,10,'#4a2f18');
   Fr(px+2,py-30,ww-4,22,'#a97a48');Fr(px+2,py-30,ww-4,3,'#d2a468');Fr(px+2,py-10,ww-4,3,'#6b4423');
   for(let i=0;i<ww-8;i+=14)Fr(px+4+i,py-27,1,17,'rgba(60,30,10,.25)');
   Fr(px+ww/2-10,py-27,10,8,'#e8e0d0');Fr(px+ww/2-10,py-27,10,1,'#fff');           // piring
   Fr(px+ww/2+6,py-28,6,7,'#c04030');                                               // cangkir
   const cf=3+Math.sin(tm*11)*1.2;Fr(px+ww-16,py-38,3,9,'#e8dcc0');cx.fillStyle='#ffb020';cx.fillRect(px+ww-16,py-38-cf,3,cf);  // lilin
   break}
  case 'stool':{cx.fillStyle='rgba(0,0,0,.25)';cx.beginPath();cx.ellipse(px+16,py-2,9,3,0,0,7);cx.fill();Fr(px+9,py-10,3,9,'#4a2f18');Fr(px+20,py-10,3,9,'#4a2f18');Fr(px+8,py-17,16,8,'#a97a48');Fr(px+8,py-17,16,2,'#d2a468');break}
  case 'plant':{cx.fillStyle='rgba(0,0,0,.25)';cx.beginPath();cx.ellipse(px+16,py-2,10,3,0,0,7);cx.fill();
   Fr(px+10,py-13,12,12,'#b8643a');Fr(px+9,py-14,14,3,'#d0804a');
   const sw=Math.sin(tm*1.5+f.x)*1.2;cx.fillStyle='#2f7a2c';[[-8,-26],[0,-34],[8,-26],[-4,-20],[5,-20]].forEach(([a,b])=>{cx.beginPath();cx.ellipse(px+16+a+sw,py+b,5,8,a*.06,0,7);cx.fill()});
   cx.fillStyle='#4aa83a';[[-6,-28],[3,-30],[7,-24]].forEach(([a,b])=>{cx.beginPath();cx.ellipse(px+16+a+sw,py+b,3,5,a*.05,0,7);cx.fill()});break}
  case 'barrel':{cx.fillStyle='rgba(0,0,0,.28)';cx.beginPath();cx.ellipse(px+16,py-1,13,4,0,0,7);cx.fill();
   Fr(px+5,py-28,22,28,'#7a5230');Fr(px+5,py-28,4,28,'#9a6a3c');Fr(px+23,py-28,4,28,'#5a3a1c');Fr(px+5,py-22,22,3,'#3a3a3a');Fr(px+5,py-8,22,3,'#3a3a3a');
   cx.fillStyle='#8a6038';cx.beginPath();cx.ellipse(px+16,py-28,11,4,0,0,7);cx.fill();cx.fillStyle='#3a2a18';cx.beginPath();cx.ellipse(px+16,py-28,8,2.6,0,0,7);cx.fill();break}
  case 'crate':{cx.fillStyle='rgba(0,0,0,.28)';cx.beginPath();cx.ellipse(px+16,py-1,13,4,0,0,7);cx.fill();
   Fr(px+4,py-24,24,24,'#9a7440');Fr(px+4,py-24,24,3,'#c29a5c');Fr(px+4,py-3,24,3,'#6a4c26');Fr(px+4,py-24,3,24,'#6a4c26');Fr(px+25,py-24,3,24,'#6a4c26');
   cx.strokeStyle='#6a4c26';cx.lineWidth=2;cx.beginPath();cx.moveTo(px+7,py-21);cx.lineTo(px+25,py-3);cx.moveTo(px+25,py-21);cx.lineTo(px+7,py-3);cx.stroke();break}
 }}
function drawRug(f){
 const px=f.x*T,py=f.y*T,w=(f.w||1)*T,h=(f.h||1)*T;
 Fr(px+3,py+3,w-6,h-6,'#6e2a2a');Fr(px+3,py+3,w-6,3,'#8a3a3a');
 Fr(px+8,py+8,w-16,h-16,'#d8b46a');Fr(px+10,py+10,w-20,h-20,'#7a2e2e');
 for(let i=0;i<w-24;i+=10){Fr(px+12+i,py+12,5,h-24,(i/10)%2?'#8a3a3a':'#6a2424')}
 Fr(px+14,py+14,w-28,2,'#e8c880');Fr(px+14,py+h-16,w-28,2,'#e8c880');
 for(let i=0;i<w-6;i+=4){Fr(px+3+i,py,2,3,'#d8b46a');Fr(px+3+i,py+h-3,2,3,'#d8b46a')}}

const LCI=document.createElement('canvas');
function drawInterior(){
 const I=INT,d=I.d,mw=d.w*T,mh=d.h*T,tm=t,hh=hr();
 cx.setTransform(1,0,0,1,0,0);cx.fillStyle='#0e0a07';cx.fillRect(0,0,W,H);
 const sc=Math.max(1.1,Math.min(2.7,(W-60)/(mw+36),(H-120)/(mh+WH2+34)));
 const ox=Math.round((W-mw*sc)/2),oy=Math.round((H-(mh+WH2+22)*sc)/2+WH2*sc-14);
 cx.setTransform(sc,0,0,sc,ox,oy);cx.imageSmoothingEnabled=false;
 cx.drawImage(roomBg(d),-12,-WH2);
 const day=!night(),dl=hh>=7&&hh<17?1:hh>=17&&hh<20?1-(hh-17)/3:hh>=20||hh<5?0:(hh-5)/2;
 // jendela
 (d.win||[]).forEach(wx=>{const x0=wx*T+2,y0=-WH2+12;
  Fr(x0-3,y0-3,40,34,'#2a180a');
  const g=cx.createLinearGradient(0,y0,0,y0+28);
  if(dl>.15){g.addColorStop(0,'#8ccaf0');g.addColorStop(1,'#d8f0ff')}else{g.addColorStop(0,'#0c1233');g.addColorStop(1,'#1c2650')}
  cx.fillStyle=g;cx.fillRect(x0,y0,34,28);
  if(dl<=.15){cx.fillStyle='#fff';for(let s=0;s<5;s++)cx.fillRect(x0+4+hs(s,wx)*26,y0+3+hs(s,wx+3)*14,1,1)}
  else{cx.fillStyle='rgba(255,255,255,.7)';cx.fillRect(x0+5+((tm*3)%10),y0+6,12,3);cx.fillRect(x0+15,y0+13,10,2)}
  if(rain){cx.strokeStyle='rgba(190,215,255,.7)';cx.beginPath();for(let r=0;r<6;r++){const rx=x0+hs(r,wx)*32,ry=y0+((tm*60+r*9)%28);cx.moveTo(rx,ry);cx.lineTo(rx-1,ry+5)}cx.stroke()}
  Fr(x0+16,y0,2,28,'#2a180a');Fr(x0,y0+13,34,2,'#2a180a');Fr(x0-4,y0+30,42,4,'#5a3a1c');Fr(x0-4,y0+30,42,1,'#8a5a2c');
  Fr(x0-4,y0-4,6,38,'rgba(160,50,50,.9)');Fr(x0+32,y0-4,6,38,'rgba(160,50,50,.9)')});
 // cahaya matahari dari jendela
 if(dl>.2&&!rain){cx.fillStyle='rgba(255,236,170,'+.10*dl+')';(d.win||[]).forEach(wx=>{cx.beginPath();cx.moveTo(wx*T+2,2);cx.lineTo(wx*T+36,2);cx.lineTo(wx*T+66,96);cx.lineTo(wx*T+26,96);cx.fill()})}
 // lampu gantung
 (d.lamp||[]).forEach(lx=>{const x0=lx*T;Fr(x0,-WH2+5,1,16,'#222');Fr(x0-5,-WH2+20,11,7,'#c89a3a');Fr(x0-3,-WH2+27,7,3,'#ffd870')});
 // karpet
 d.items.filter(f=>f.t=='rug').forEach(drawRug);
 // perabot + karakter berurutan kedalaman
 const L=[];
 d.items.forEach(f=>{if(f.t=='rug')return;L.push({y:(f.y+(f.hh||1))*T,f:()=>drawItem(f,I,tm)})});
 const nb=npcIn(I);
 if(nb)L.push({y:nb.y+4,f:()=>{ch(nb.x,nb.y+4,nb.d||0,nb.ph||0,nb.mv||0,nb.n.pal,1,0,null);cx.textAlign='center';cx.font='bold 9px sans-serif';cx.fillStyle='#000';cx.fillText(nb.n.n,nb.x+1,nb.y-44);cx.fillStyle='#fff';cx.fillText(nb.n.n,nb.x,nb.y-45)}});
 L.push({y:I.y,f:()=>ch(I.x,I.y,I.dir,I.ph,I.mv,ME,1,0,sel?dmgW()[sel]:null,0,flash>.15)});
 L.sort((a,b)=>a.y-b.y);L.forEach(l=>l.f());
 // dinding depan (potongan) dengan pintu
 const dxm=d.dx*T;
 Fr(0,mh,dxm-2,22,'#4a2f18');Fr(dxm+T+2,mh,mw-dxm-T-2,22,'#4a2f18');Fr(0,mh,mw,3,'#6a4624');
 for(let y=mh+5;y<mh+22;y+=6){Fr(0,y,dxm-2,1,'rgba(0,0,0,.4)');Fr(dxm+T+2,y,mw-dxm-T-2,1,'rgba(0,0,0,.4)')}
 Fr(dxm-2,mh,T+4,22,'#2a180a');                                  // ambang pintu
 const gl=cx.createLinearGradient(0,mh,0,mh+22);gl.addColorStop(0,dl>.2?'#cfe9b0':'#1a2540');gl.addColorStop(1,dl>.2?'#8ab070':'#0e1428');cx.fillStyle=gl;cx.fillRect(dxm,mh+2,T,20);
 Fr(dxm-2,mh,T+4,3,'#6a4624');
 // sorotan benda yang bisa diinteraksi
 const a=I.nearI;
 if(a&&a.f){const b=itemBox(a.f);cx.strokeStyle='rgba(255,230,120,'+(.55+.35*Math.sin(tm*6))+')';cx.lineWidth=1.5;cx.strokeRect(b.x0+1,b.y0+1,b.x1-b.x0-2,b.y1-b.y0-2)}
 // pencahayaan malam / mendung
 let dk=night()?(hh>=18||hh<5?.62:.4):0;if(hh>=17&&hh<20)dk=Math.max(dk,(hh-17)/3*.5);if(rain)dk=Math.max(dk,.2);
 cx.setTransform(1,0,0,1,0,0);
 if(dk>.02){
  if(LCI.width!=W||LCI.height!=H){LCI.width=W;LCI.height=H}
  const l=LCI.getContext('2d');l.setTransform(1,0,0,1,0,0);l.globalCompositeOperation='source-over';l.clearRect(0,0,W,H);l.fillStyle='rgba(8,10,34,'+dk+')';l.fillRect(0,0,W,H);
  l.globalCompositeOperation='destination-out';
  const hole=(x,y,r,a)=>{const sx=ox+x*sc,sy=oy+y*sc,rr=r*sc,gr=l.createRadialGradient(sx,sy,rr*.1,sx,sy,rr);gr.addColorStop(0,'rgba(0,0,0,'+a+')');gr.addColorStop(1,'rgba(0,0,0,0)');l.fillStyle=gr;l.fillRect(sx-rr,sy-rr,rr*2,rr*2)};
  hole(I.x,I.y-18,70,.7);
  d.items.forEach(f=>{if(f.t=='fire')hole((f.x+(f.w||1)/2)*T,f.y*T+T-14,130+Math.sin(tm*9)*6,.95);if(f.t=='table')hole((f.x+(f.w||1)-.5)*T,f.y*T-6,52,.7)});
  (d.lamp||[]).forEach(lx=>hole(lx*T,-WH2+26,120,.8));
  cx.drawImage(LCI,0,0)}
 // lampu api hangat meski siang
 if(sleeping>0){cx.fillStyle='rgba(0,0,10,'+Math.min(1,(2.5-sleeping)*2,sleeping*2)+')';cx.fillRect(0,0,W,H)}
 // petunjuk interaksi
 if(a){const sx=ox+a.x*sc,sy=oy+a.y*sc;pill(sx,sy,a.txt)}
 // nama ruangan
 cx.font='bold 13px sans-serif';cx.textAlign='center';cx.fillStyle='rgba(0,0,0,.6)';cx.fillText('🏠 '+I.b.name,W/2+1,31);cx.fillStyle='#f4e6c8';cx.fillText('🏠 '+I.b.name,W/2,30);
}
function pill(sx,sy,txt){
 cx.save();cx.setTransform(1,0,0,1,0,0);cx.font='bold 12px sans-serif';cx.textAlign='left';cx.textBaseline='middle';
 const kw=20,tw=cx.measureText(txt).width,w=kw+tw+22,h=24,x0=Math.round(sx-w/2),y0=Math.round(sy-h/2);
 cx.fillStyle='rgba(20,14,8,.88)';cx.beginPath();cx.roundRect?cx.roundRect(x0,y0,w,h,7):cx.rect(x0,y0,w,h);cx.fill();
 cx.strokeStyle='rgba(255,220,140,.8)';cx.lineWidth=1;cx.stroke();
 cx.fillStyle='#ffd24a';cx.fillRect(x0+6,y0+4,kw,h-8);cx.fillStyle='#2a1808';cx.textAlign='center';cx.fillText('E',x0+6+kw/2,y0+h/2+1);
 cx.fillStyle='#fff6dc';cx.textAlign='left';cx.fillText(txt,x0+kw+14,y0+h/2+1);
 cx.restore()}

// ---------- peta mini di dalam rumah ----------
function drawMini(){
 const I=INT;if(!I)return;const d=I.d,S=Math.min(138/d.w,100/d.h),ox=(160-d.w*S)/2,oy=30+(100-d.h*S)/2;
 mm.setTransform(1,0,0,1,0,0);mm.imageSmoothingEnabled=false;
 mm.fillStyle='#15100b';mm.fillRect(0,0,160,160);
 mm.fillStyle='rgba(255,220,160,.08)';mm.fillRect(0,0,160,160);
 mm.font='bold 11px sans-serif';mm.textAlign='center';mm.fillStyle='#f4e6c8';mm.fillText(I.b.name,80,16);
 mm.font='9px sans-serif';mm.fillStyle='rgba(244,230,200,.6)';mm.fillText('Peta dalam rumah',80,27);
 mm.fillStyle='#4a2f18';mm.fillRect(ox-3,oy-3,d.w*S+6,d.h*S+6);
 mm.fillStyle='#b08050';mm.fillRect(ox,oy,d.w*S,d.h*S);
 for(let r=0;r<d.h;r++){mm.fillStyle=r%2?'rgba(60,30,10,.12)':'rgba(255,230,180,.06)';mm.fillRect(ox,oy+r*S,d.w*S,S)}
 d.items.forEach(f=>{const b=itemBox(f);mm.fillStyle=IC[f.t]||'#888';
  if(f.t=='rug'){mm.globalAlpha=.55;mm.fillRect(ox+b.x0/T*S+1,oy+f.y*S+1,(f.w||1)*S-2,(f.h||1)*S-2);mm.globalAlpha=1}
  else{mm.fillRect(ox+f.x*S+1,oy+f.y*S+1,(f.w||1)*S-2,S-2);mm.fillStyle='rgba(0,0,0,.35)';mm.fillRect(ox+f.x*S+1,oy+f.y*S+S-2,(f.w||1)*S-2,1)}});
 mm.fillStyle='#5ad06a';mm.fillRect(ox+d.dx*S,oy+d.h*S-1,S,5);
 mm.fillStyle='#fff';mm.font='bold 8px sans-serif';mm.fillText('PINTU',ox+(d.dx+.5)*S,oy+d.h*S+14);
 const nb=npcIn(I);if(nb){mm.fillStyle='#ffd24a';mm.beginPath();mm.arc(ox+nb.x/T*S,oy+nb.y/T*S,3,0,7);mm.fill()}
 const px=ox+I.x/T*S,py=oy+I.y/T*S,pu=1+.25*Math.sin(t*6);
 mm.fillStyle='rgba(255,255,255,.35)';mm.beginPath();mm.arc(px,py,5.5*pu,0,7);mm.fill();
 mm.fillStyle='#fff';mm.beginPath();mm.arc(px,py,3,0,7);mm.fill();
 mm.fillStyle='#e8501c';const ax=[0,0,-1,1][I.dir]*5,ay=[1,-1,0,0][I.dir]*5;mm.beginPath();mm.arc(px+ax,py+ay,1.8,0,7);mm.fill();
}

// ===================== LABORATORIUM WANARA (gedung tertutup berisi banyak ruangan) =====================
const LW=21,LH=17,LDX=10,inLab=q=>q.x>LAB.x0*T&&q.x<(LAB.x1+1)*T&&q.y>LAB.y0*T&&q.y<(LAB.y1+1)*T;
const labB={isLab:1,kind:'lab',def:'lab',name:'Laboratorium Wanara',dx:SX+1,dy:LAB.y1};
// ruangan: Riset di utara, koridor tengah, dua ruangan di tiap sisi
const WL=new Set(),K=(x,y)=>x+','+y;
for(let x=0;x<LW;x++){if(x!=10)WL.add(K(x,5));if(x<8||x>12)WL.add(K(x,11))}
for(let y=6;y<LH;y++)if(![8,9,13,14].includes(y)){WL.add(K(8,y));WL.add(K(12,y))}
const ROOMS=[['RUANG RISET',10.5,3.6],['RUANG SAMPEL',4,9],['RUANG SERVER',17,9],['RUANG MEDIS',4,15],['RUANG ARSIP',17,15],['KORIDOR',10.5,12]];
const LI=[];
WL.forEach(k=>{const[x,y]=k.split(',').map(Number);LI.push({t:'wall',x,y})});
LI.push(
 {t:'bench',x:3,y:0},{t:'scope',x:5,y:0,w:2},{t:'term',x:13,y:0,w:2},{t:'rack',x:17,y:0},{t:'tank',x:19,y:0},
 {t:'tank',x:1,y:6},{t:'tank',x:2,y:6},{t:'tank',x:3,y:6},{t:'scope',x:5,y:6,w:2},
 {t:'rack',x:14,y:6},{t:'rack',x:15,y:6},{t:'rack',x:16,y:6},{t:'term',x:18,y:6,w:2},
 {t:'bed',x:1,y:12},{t:'bed',x:3,y:12},{t:'bed',x:5,y:12},
 {t:'shelf',x:14,y:12},{t:'shelf',x:15,y:12},{t:'shelf',x:16,y:12},{t:'term',x:18,y:12,w:2});
DEFS.lab={lab:1,w:LW,h:LH,dx:LDX,items:LI};
Object.assign(LABEL,{term:'Baca terminal',scope:'Periksa mikroskop',tank:'Periksa tabung sampel'});
Object.assign(IC,{wall:'#8d9aa6',shelf:'#7a4a26',scope:'#dfe8ee',tank:'#4ee08a',term:'#40b0ff',rack:'#33404c'});

// pintu, tokoh, dan navigasi
const dn0=doorNear;doorNear=function(){const dx=(labB.dx+.5)*T;return Math.abs(p.x-dx)<40&&p.y>(LAB.y1+.7)*T&&p.y<(LAB.y1+2.7)*T?labB:dn0()};
FIG.forEach(f=>{f.v0=f.vis;f.vis=()=>f.v0()&&!inLab(f.pos())});
const figsIn=()=>FIG.filter(f=>f.v0()&&inLab(f.pos())).map(f=>({f,x:(f.id=='wira'?10.5:7.5)*T,y:2.4*T}));
const ni0=nearInteract;nearInteract=function(I){let a=ni0(I);if(!I.d.lab)return a;if(a&&a.kind=='door')a.txt='Keluar laboratorium';
 figsIn().forEach(n=>{if(Math.hypot(n.x-I.x,n.y-I.y)<44)a={kind:'fig',fg:n.f,x:n.x,y:n.y-62,txt:'Bicara dengan '+CAST[n.f.id].n}});return a};
const ia0=intAct;intAct=function(){const I=INT;if(!I||!I.d.lab)return ia0();const a=nearInteract(I);if(!a)return;
 if(a.kind=='fig'){figTalk(a.fg)}
 else if(a.kind=='term')say([[-1,a.f.y?'(Denah: Ruang Riset di ujung utara koridor. Sampel dan Medis di barat, Server dan Arsip di timur.)':'(Log Dr. Wira: "Lumut Merah mati terkena panas. Penawar harus diracik di meja kerja, jangan sampai tercemar.")']]);
 else if(a.kind=='scope')say([[-1,'(Di bawah lensa, serat merah itu menggeliat, lalu layu saat lampu pemanas dinyalakan.)']]);
 else if(a.kind=='tank')say([[-1,'(Sampel lumut mengambang dalam cairan hijau. Labelnya: JANGAN DIBUKA.)']]);
 else ia0()};
const nt0=navTarget;navTarget=function(){const q=nt0();return q&&inLab(q)?{x:LAB_FRONT.x,y:LAB_FRONT.y}:q};
STORY.forEach(c=>{c.g=c.g.replace('Temui Dr. Wira di laboratorium','Masuk Laboratorium Wanara (E), temui Dr. Wira di Ruang Riset').replace('Workbench laboratorium','meja kerja Ruang Riset di dalam laboratorium').replace('Kembali ke Dr. Wira di laboratorium','Kembali ke Dr. Wira di Ruang Riset (dalam laboratorium)')});

// sasaran misi di dalam laboratorium
function labGoal(){const c=STORY[storyI];if(!c)return null;const rdy=c.f()>=c.m,fs=figsIn();
 if(rdy&&c.who!='auto'){const n=fs.find(n=>n.f.id==c.who);return n||null}
 const q=c.pt&&c.pt();if(!q||!inLab(q))return null;
 if(Math.abs(q.x-(LAB.x0+3.5)*T)<T)return{x:3.5*T,y:1.4*T};
 return fs.find(n=>n.f.id==c.who)||null}

// bagian dalam
function labItem(f,tm){const x=f.x*T,y=f.y*T,w=(f.w||1)*T;
 switch(f.t){
  case 'wall':Fr(x,y-14,T,T+14,'#6f7d89');Fr(x,y-14,T,T-6,'#c9d3da');Fr(x,y-14,T,3,'#eef4f7');if(!WL.has(K(f.x,f.y+1))){Fr(x,y+14,T,5,'#2f6f9f');Fr(x,y+28,T,4,'#46525c')}break;
  case 'bench':Fr(x+1,y+4,w-2,24,'#aab6bf');Fr(x+1,y+4,w-2,4,'#e6edf1');Fr(x+6,y-6,5,12,'#4ee08a');Fr(x+14,y-2,5,8,'#e86a50');Fr(x+22,y-9,4,15,'#6ac0ff');break;
  case 'scope':Fr(x+2,y+6,w-4,22,'#dfe7ec');Fr(x+2,y+6,w-4,3,'#fff');for(const dx of[8,40]){Fr(x+dx,y+3,14,4,'#222c33');Fr(x+dx+8,y-12,4,16,'#222c33');Fr(x+dx+2,y-14,9,5,'#55636e')}break;
  case 'tank':Fr(x+4,y-26,24,54,'#33404c');cx.fillStyle='rgba(80,230,140,.75)';cx.fillRect(x+7,y-20,18,40);Fr(x+9,y-18,3,36,'rgba(255,255,255,.5)');Fr(x+14,y+12-((tm*14+f.x*9)%30),3,3,'#dfffe8');Fr(x+13,y-4+Math.sin(tm*2+f.x)*3,7,9,'#8a2a30');break;
  case 'term':Fr(x+2,y+8,w-4,20,'#55636e');Fr(x+8,y-14,w-16,22,'#151d24');Fr(x+11,y-11,w-22,16,'#0d3b52');for(let i=0;i<4;i++)Fr(x+14,y-9+i*4,10+((i*13+Math.floor(tm*3))%25),2,'#6ee8ff');break;
  case 'rack':Fr(x+3,y-28,26,56,'#222b33');for(let i=0;i<8;i++){Fr(x+6,y-24+i*6,20,4,'#3d4a55');Fr(x+22,y-23+i*6,2,2,Math.sin(tm*6+i*2+f.x)>0?'#50ff80':'#ffb020')}break;
  case 'bed':Fr(x+4,y-8,24,36,'#7c8890');Fr(x+6,y-6,20,32,'#f2f6f8');Fr(x+9,y-4,14,8,'#bfd8e8');Fr(x+6,y+8,20,18,'#4f9fb0');break
  default:drawItem(f,INT,tm)}}
function drawLab(){
 const I=INT,mw=LW*T,mh=LH*T,tm=t,sc=Math.max(1.1,Math.min(2.2,W/(13*T),H/(9*T)));
 const cl=(v,s,lo,hi)=>hi-lo<=s?(s-hi-lo)/2:Math.min(-lo,Math.max(s-hi,s/2-v));
 const ox=Math.round(cl(I.x*sc,W,-8*sc,(mw+8)*sc)),oy=Math.round(cl(I.y*sc,H,-70*sc,(mh+30)*sc));
 cx.setTransform(1,0,0,1,0,0);cx.fillStyle='#070b0e';cx.fillRect(0,0,W,H);cx.setTransform(sc,0,0,sc,ox,oy);
 for(let y=0;y<LH;y++)for(let x=0;x<LW;x++){const hall=y>5&&x>8&&x<12;Fr(x*T,y*T,T,T,hall?((x+y)%2?'#9fb4bf':'#94aab6'):((x+y)%2?'#dbe3e6':'#cfd8dc'));Fr(x*T,y*T,T,1,'rgba(0,0,0,.15)');Fr(x*T,y*T,1,T,'rgba(0,0,0,.12)')}
 Fr(0,-60,mw,60,'#b8c4cc');Fr(0,-60,mw,8,'#4a5660');Fr(0,-14,mw,6,'#2f6f9f');Fr(0,-4,mw,4,'#46525c');
 for(let x=30;x<mw;x+=128){Fr(x,-44,52,18,'#26333d');Fr(x+3,-41,46,12,'#9fe4ff')}
 cx.font='bold 9px sans-serif';cx.textAlign='center';cx.fillStyle='#1d2a33';cx.fillText('LABORATORIUM WANARA',10.5*T,-20);
 cx.fillStyle='rgba(30,50,60,.65)';cx.font='bold 10px sans-serif';ROOMS.forEach(([n,x,y])=>cx.fillText(n,x*T,y*T));
 const L=I.d.items.map(f=>({y:(f.y+1)*T,f:()=>labItem(f,tm)}));
 figsIn().forEach(n=>L.push({y:n.y,f:()=>{const m=CAST[n.f.id],c=STORY[storyI];ch(n.x,n.y,0,0,0,m.pal,1,0,null);cx.textAlign='center';cx.font='bold 9px sans-serif';cx.fillStyle='#123';cx.fillText(m.n,n.x,n.y-45);if(c&&c.who==n.f.id&&c.f()>=c.m)cx.fillText('📖',n.x,n.y-58+Math.sin(tm*5)*2)}}));
 L.push({y:I.y,f:()=>ch(I.x,I.y,I.dir,I.ph,I.mv,ME,1,0,sel?dmgW()[sel]:null,0,flash>.15)});
 L.sort((a,b)=>a.y-b.y).forEach(l=>l.f());
 Fr(0,mh,LDX*T,16,'#46525c');Fr((LDX+1)*T,mh,mw-(LDX+1)*T,16,'#46525c');Fr(LDX*T,mh,T,16,'#9fe4ff');
 // lampu: labirin lebih gelap, satu lampu neon berkedip
 cx.setTransform(1,0,0,1,0,0);const sx=ox+I.x*sc,sy=oy+(I.y-18)*sc;
 const g_=cx.createRadialGradient(sx,sy,50*sc,sx,sy,230*sc);g_.addColorStop(0,'rgba(5,12,20,0)');g_.addColorStop(1,'rgba(5,12,20,'+.3+')');cx.fillStyle=g_;cx.fillRect(0,0,W,H);
 const a=I.nearI;if(a)pill(ox+a.x*sc,oy+a.y*sc,a.txt);
 const c=STORY[storyI];cx.textAlign='center';cx.font='bold 13px sans-serif';cx.fillStyle='rgba(0,0,0,.7)';cx.fillRect(W*.2,H-42,W*.6,28);cx.fillStyle='#e8f6ff';cx.fillText(c?'📖 '+c.g:'🧪 Laboratorium Wanara',W/2,H-23,W*.58)}
const di0=drawInterior;drawInterior=function(){INT.d.lab?drawLab():di0()};
const dm0=drawMini;drawMini=function(){const I=INT;if(!I||!I.d.lab)return dm0();
 const S=150/LW,ox=5,oy=22;
 mm.setTransform(1,0,0,1,0,0);mm.fillStyle='#0b141b';mm.fillRect(0,0,160,160);mm.font='bold 10px sans-serif';mm.textAlign='center';mm.fillStyle='#bfefff';mm.fillText('Peta Laboratorium',80,13);
 for(let y=0;y<LH;y++)for(let x=0;x<LW;x++){mm.fillStyle=WL.has(K(x,y))?'#8d9aa6':'#d5dee2';mm.fillRect(ox+x*S,oy+y*S,S+.5,S+.5)}

 I.d.items.forEach(f=>{if(f.t=='wall')return;mm.fillStyle=IC[f.t]||'#888';mm.fillRect(ox+f.x*S,oy+f.y*S,(f.w||1)*S,S)});
 mm.fillStyle='#5ad06a';mm.fillRect(ox+LDX*S,oy+LH*S,S,4);
 const q=labGoal();if(q){mm.fillStyle='#ffb000';mm.font='bold 13px sans-serif';mm.fillText('★',ox+q.x/T*S,oy+q.y/T*S+4)}
 mm.fillStyle='#e8301c';mm.beginPath();mm.arc(ox+I.x/T*S,oy+I.y/T*S,3.5,0,7);mm.fill()};

// tampak luar: gedung tertutup
const LBW=(LAB.x1-LAB.x0+1)*T,LBH=(LAB.y1-LAB.y0+1)*T;
const labSpr=mk(LBW,LBH+40,x=>{const R_=(c,a,b,w,h)=>{x.fillStyle=c;x.fillRect(a,b,w,h)},wy=LBH-56;
 R_('#59656f',0,0,LBW,wy+40);R_('#7d8a94',8,8,LBW-16,wy+22);for(let i=20;i<LBW-40;i+=90){R_('#46525c',i,26,46,30);R_('#b8c4cc',i+4,22,38,28);R_('#46525c',i+10,28,26,16)}
 R_('#2f3a42',LBW-50,60,3,60);R_('#e04030',LBW-53,56,9,8);
 R_('#dce4e8',0,wy+40,LBW,56);R_('#2f6f9f',0,wy+40,LBW,7);R_('#8a969e',0,LBH+30,LBW,10);
 for(const a of[14,62,110,LBW-142,LBW-94,LBW-46]){R_('#26333d',a,wy+56,32,24);R_('#8fd8f4',a+3,wy+59,26,18);R_('#26333d',a+15,wy+59,2,18)}
 const dx=(labB.dx-LAB.x0)*T;R_('#e0b020',dx-6,wy+50,T+12,46);R_('#26333d',dx-2,wy+54,T+4,42);R_('#9fe4ff',dx+2,wy+58,12,36);R_('#9fe4ff',dx+18,wy+58,12,36);
 R_('#16232c',dx-64,wy+14,T+128,22);x.fillStyle='#dff6ff';x.font='bold 12px sans-serif';x.textAlign='center';x.fillText('☣ LABORATORIUM WANARA',dx+16,wy+30)});
function labSeal(){for(let y=LAB.y0;y<=LAB.y1;y++)for(let x=LAB.x0;x<=LAB.x1;x++){const i=y*N+x;if(o[i]!=KW)o[i]=KW}
 if(!INT&&inLab(p)){p.x=LAB_FRONT.x;p.y=LAB_FRONT.y}}
const wp0=window.worldPush;window.worldPush=function(L){wp0(L);labSeal();L.push({y:(LAB.y1+1)*T+.6,f:()=>cx.drawImage(labSpr,LAB.x0*T,LAB.y0*T-40)})};

// ---------- pengait ke game ----------
const _upd=update;
update=function(dt){
 if(INT){if(p.dead){leave();_upd(dt);return}intUpdate(dt,_upd);return}
 _upd(dt);pushOut();if(window.siteUpdate)window.siteUpdate(dt)};
const _nk=nearK;
nearK=function(k,r){if(INT&&k==12)return INT.d.items.some(f=>f.t=='bench')?1:0;if(INT&&k==9)return INT.d.items.some(f=>f.t=='chest')&&INT.nearI&&INT.nearI.kind=='chest'?1:0;return _nk(k,r)};
const _hud=hud;
hud=function(){_hud();if(INT){try{drawMini()}catch(e){if(!drawMini.err){drawMini.err=1;console.error('minimap rumah',e)}}}};

function worldOverlay(){
 const cxm=Math.round(camx*Z)/Z,cym=Math.round(camy*Z)/Z,S_=(x,y)=>[(x-cxm)*Z,(y-cym)*Z];
 cx.setTransform(1,0,0,1,0,0);
 const b=(!build&&!sleeping&&!p.dead)?doorNear():null;
 if(b){const[sx,sy]=S_((b.dx+.5)*T,(b.dy)*T-WALLH()+6);pill(sx,sy,'Masuk · '+b.name)}
 if(window.siteOverlay)window.siteOverlay(S_)}
let _t0=0;
const _rd=render;
render=function(){
 const now=performance.now(),dtf=Math.min(.1,(now-(_t0||now))/1000);_t0=now;
 if(FADE>0)FADE=Math.max(0,FADE-dtf*3.2);
 if(INT){drawInterior()}
 else{_rd();try{worldOverlay()}catch(e){if(!worldOverlay.err){worldOverlay.err=1;console.error('overlay rumah',e)}}}
 if(FADE>0){cx.setTransform(1,0,0,1,0,0);cx.fillStyle='rgba(0,0,0,'+Math.min(1,FADE)+')';cx.fillRect(0,0,W,H)}};

addEventListener('keydown',e=>{
 if(!started||p.dead)return;
 const tn_=e.target&&e.target.tagName;if(tn_=='INPUT'||tn_=='TEXTAREA'||tn_=='SELECT')return;
 if((typeof DLG!=='undefined'&&DLG)||(typeof IN!=='undefined'&&IN))return;
 const k=e.key.toLowerCase();
 if(INT){
  if(k=='e'){e.stopImmediatePropagation();e.preventDefault();if(!e.repeat)intAct();return}
  if(k=='b'||k=='x'){e.stopImmediatePropagation();e.preventDefault();msg('Tidak bisa membangun di dalam rumah',1800);return}
  if(k==' '){e.stopImmediatePropagation();e.preventDefault();return}
  return}
 if(window.siteKey&&window.siteKey(e,k))return;
 if(k=='e'&&!e.repeat&&!build&&!sleeping){const b=doorNear();if(b){e.stopImmediatePropagation();e.preventDefault();enter(b)}}
},true);
cv.addEventListener('mousedown',e=>{if(INT){e.stopImmediatePropagation();return}if(window.siteClick&&window.siteClick(e))e.stopImmediatePropagation()},true);

window.__houseDbg={BH,get INT(){return INT},enter,leave,nearInteract,intAct,houseOK};
window.RBI={};['npcIn','figsIn','ROOMS','itemBox','pill','CAST','LABEL'].forEach(()=>{});
try{RBI.npcIn=npcIn}catch(e){}try{RBI.figsIn=figsIn}catch(e){}try{RBI.ROOMS=ROOMS}catch(e){}try{RBI.itemBox=itemBox}catch(e){}try{RBI.pill=pill}catch(e){}
RBI.getLXI=()=>(typeof LXI!=='undefined'?LXI:[]);try{RBI.getDraw=()=>drawInterior;RBI.setDraw=f=>{drawInterior=f}}catch(e){}

// ===================== BANGUN RUMAH DENGAN PANDUAN =====================
const PW=7,PH=5;
const FURN=[
 {t:'bed',n:'Kasur',c:{wood:10,fiber:4},p:[1,1],k:11},
 {t:'chest',n:'Peti',c:{wood:8},p:[2,1],k:9},
 {t:'fire',n:'Perapian',c:{wood:6,stone:4},p:[3,1]},
 {t:'bench',n:'Meja Kerja',c:{wood:12,stone:5},p:[5,1],k:12}];
const PLAN=[
 {id:'found',n:'Pondasi',c:{stone:2},m:[{p:[0,0]},{p:[6,0]},{p:[0,4]},{p:[6,4]}]},
 {id:'floor',n:'Lantai',c:{wood:4},m:[{p:[3,1]},{p:[3,2]},{p:[3,3]}]},
 {id:'post',n:'Tiang',c:{wood:3},m:[{p:[0,0]},{p:[6,0]},{p:[0,4]},{p:[6,4]}]},
 {id:'wall',n:'Dinding',c:{wood:5},
  m:[{p:[2,0],cov:[[1,0],[2,0],[3,0]]},{p:[5,0],cov:[[4,0],[5,0]]},{p:[0,2],cov:[[0,1],[0,2],[0,3]]},{p:[6,2],cov:[[6,1],[6,2],[6,3]]},{p:[1,4],cov:[[1,4],[2,4]]},{p:[5,4],cov:[[4,4],[5,4]]}]},
 {id:'door',n:'Pintu',c:{wood:4},m:[{p:[3,4]}]},
 {id:'furn',n:'Perabot',c:{},m:FURN.map(f=>({p:f.p,c:f.c,t:f.t,n:f.n,k:f.k}))},
 {id:'raft',n:'Rangka Atap',c:{wood:5,fiber:2},m:[{p:[2,2]},{p:[4,2]}]},
 {id:'roof',n:'Atap',c:{wood:4,fiber:3},m:[{p:[1,2]},{p:[3,2]},{p:[5,2]}]}
];
const PTOT=(()=>{const r={};PLAN.forEach(s=>s.m.forEach(m=>Object.entries(m.c||s.c).forEach(([k,v])=>r[k]=(r[k]||0)+v)));return r})();
let SITE=null,PLACING=false,GHOST=null;
const NAMEK={wood:'Kayu',stone:'Batu',iron:'Besi',fiber:'Serat'};
const costTxt=c=>Object.entries(c).map(([k,v])=>NAMEK[k]+' ×'+v).join(' + ');
const mpos=(s,m)=>[(s.x+m.p[0]+.5)*T,(s.y+m.p[1]+.5)*T];
const stepMarkers=s=>PLAN[s.step]?PLAN[s.step].m:[];

// ---------- memilih lokasi ----------
function ghostPos(){return{x:Math.floor(p.x/T)-3,y:Math.floor((p.y-6)/T)-PH-1}}
function siteValid(x,y){
 for(let yy=y-1;yy<=y+PH;yy++)for(let xx=x-1;xx<=x+PW;xx++){
  if(xx<3||yy<3||xx>=N-3||yy>=N-3)return false;const i=yy*N+xx;if(!g[i])return false;
  const inFoot=yy>=y&&yy<y+PH&&xx>=x&&xx<x+PW,front=yy==y+PH&&Math.abs(xx-(x+3))<=1;
  if(inFoot||front){if(g[i]!=2||(o[i]&&o[i]!=4&&o[i]!=5)||rv[i]||fl[i])return false}}
 for(const b of BH){if(x-2<b.x+b.w&&x+PW+2>b.x&&y-2<b.y+b.h&&y+PH+3>b.y)return false}
 return true}
window.startHouseBuild=function(){
 if(INT)return;
 if(SITE){panel(null);msg('Rumah masih dibangun · lihat panduan di atas',2400);return}
 PLACING=true;panel(null);guideRefresh(1);
 msg('Geser sampai hijau, lalu Spasi / E',3200)};
function cancelPlacing(){PLACING=false;GHOST=null;guideRefresh(1);msg('Pembangunan rumah dibatalkan',1800)}
function confirmSite(){
 const gp=ghostPos();if(!siteValid(gp.x,gp.y)){msg('Lokasi belum cocok',2200);try{SF.err()}catch(e){}return}
 SITE={x:gp.x,y:gp.y,step:0,done:PLAN.map(s=>s.m.map(()=>0))};PLACING=false;GHOST=null;
 msg('Lokasi ditetapkan · ke penanda kuning, tekan E',3000);try{SF.click()}catch(e){}guideRefresh(1)}
window.hbCancel=function(){
 if(PLACING){cancelPlacing();return}
 if(!SITE)return;
 PLAN.forEach((s,si)=>s.m.forEach((m,mi)=>{if(SITE.done[si][mi])Object.entries(m.c||s.c).forEach(([k,v])=>inv[k]=(inv[k]||0)+v)}));
 SITE=null;guideRefresh(1);msg('Dibatalkan · bahan dikembalikan',2600)};

// ---------- memasang bagian ----------
function nearMarker(){
 if(!SITE)return null;const s=SITE,ms=stepMarkers(s);let best=null,bd=56;
 ms.forEach((m,i)=>{if(s.done[s.step][i])return;const[x,y]=mpos(s,m),d=Math.hypot(p.x-x,(p.y-8)-y);if(d<bd){bd=d;best=i}});
 return best}
function sitePlace(mi){
 const s=SITE,st=PLAN[s.step],mk=st.m[mi],cost=mk.c||st.c;
 if(!can(cost)){msg('Bahan kurang\n'+costTxt(cost),2600);try{SF.err()}catch(e){}return}
 pay(cost);s.done[s.step][mi]=t||0.001;
 const[x,y]=mpos(s,mk);
 burst(x,y-8,['#c89458','#e8d2a8','#7a4a26','#fff2c8'],14,90);try{SF.click()}catch(e){}
 tx_(x,y-30,'+ '+(mk.n||st.n),'#ffe9b0');
 if(s.done[s.step].every(v=>v)){
  s.step++;while(s.step<PLAN.length&&s.done[s.step].every(v=>v))s.step++;
  if(s.step>=PLAN.length){finalize();return}
  msg('✔ '+st.n+' · berikutnya: '+PLAN[s.step].n,2600);try{SF.ach()}catch(e){}}
 guideRefresh(1)}
function finalize(){
 const{x,y}=SITE;let n=BH.filter(b=>b.kind=='built').length+1;
 for(let yy=y-1;yy<=y+PH+2;yy++)for(let xx=x-1;xx<=x+PW;xx++){const i=yy*N+xx;if(!g[i])continue;
  const inFoot=yy>=y&&yy<y+PH&&xx>=x&&xx<x+PW;
  if(g[i]==1||g[i]==3&&!inFoot)continue;g[i]=2;if(inFoot||yy<=y+PH){o[i]=0;oh[i]=0}try{DECO[i]=0}catch(e){}try{mud[i]=0}catch(e){}}
 for(let yy=y;yy<y+PH;yy++)for(let xx=x;xx<x+PW;xx++){const i=yy*N+xx;fl[i]=1;
  if(yy==y||yy==y+PH-1||xx==x||xx==x+PW-1){o[i]=lv>=2?14:7;oh[i]=lv==1?HP[7]:lv==2?70:150}else o[i]=0}
 const dx=x+3,dy=y+PH-1;o[dy*N+dx]=8;oh[dy*N+dx]=HP[8];for(let yy=dy+1;yy<=dy+2;yy++)g[yy*N+dx]=3;
 for(let yy=y-1;yy<=y+PH+2;yy++)for(let xx=x-1;xx<=x+PW;xx++)if(xx>=0&&yy>=0&&xx<N&&yy<N)pm(xx,yy);
 const palette=['#7a4a2a','#6a4a3a','#4a5a6a','#7a3a3a'];
 BH.push({id:'built'+Date.now()%1e7+n,x,y,w:PW,h:PH,dx,dy,kind:'built',name:n>1?'Rumah Baru #'+n:'Rumah Baru',def:'house',roof:palette[(n-1)%palette.length],chim:1});
 SITE=null;ss.built=(ss.built||0)+1;gainXp(40);
 burst((dx+.5)*T,dy*T,['#ffd24a','#fff','#c89458','#7ad07a'],40,140);
 msg('🏠 Rumah selesai · tekan E di pintu untuk masuk',3600);try{SF.ach()}catch(e){}
 guideRefresh(1)}

// ---------- panel panduan ----------
const css=document.createElement('style');
css.textContent=`#hbg{position:fixed;left:50%;top:10px;transform:translateX(-50%);z-index:35;width:min(400px,94vw);background:linear-gradient(#2a1d12ee,#1a110aee);border:2px solid #c89458;border-radius:12px;color:#f4e6c8;font:12px/1.35 'Trebuchet MS',system-ui,sans-serif;padding:8px 10px 10px;box-shadow:0 8px 28px rgba(0,0,0,.55);display:none;pointer-events:auto}
#hbg .t{display:flex;justify-content:space-between;align-items:center;font-size:14px;font-weight:700;color:#ffe3a8;margin-bottom:6px}
#hbg .t span+span{font-size:11px;font-weight:400;color:#e0b878;background:#0006;border-radius:9px;padding:1px 9px}
#hbg .rw{display:flex;gap:10px;align-items:stretch}
#hbg .bp{width:min(172px,44vw);height:auto;flex:none;border-radius:8px;display:block;box-shadow:0 0 0 1px #8fc2f055}
#hbg .rc{flex:1;min-width:0;display:flex;flex-direction:column;gap:6px;justify-content:space-between}
#hbg .lb{font-size:11px;opacity:.75}
#hbg .c{display:flex;flex-wrap:wrap;gap:4px}
#hbg .c span,#hbg .cc span{background:#0006;border:1px solid #5a3f22;border-radius:6px;padding:1px 6px;font-size:12px;white-space:nowrap}
#hbg .c span.x,#hbg .cc span.x{border-color:#c0483a;color:#ffb0a4}
#hbg .c span.ok{border-color:#5aa84a;color:#b8f0a4}
#hbg .fc{display:flex;align-items:center;gap:6px;background:#0005;border:1px solid #5a3f22;border-radius:7px;padding:2px 6px}
#hbg .fc.dn{opacity:.5}#hbg .fc em{margin-left:auto;font-style:normal;color:#9dff8a}
#hbg .fc svg{width:26px;height:26px;flex:none}#hbg .fc b{font-size:12px;min-width:0}
#hbg .fc .cc{display:flex;flex-wrap:wrap;gap:3px;margin-left:auto;justify-content:flex-end}
#hbg .fc .cc span{font-size:10px;padding:0 4px}
#hbg .stp{display:flex;gap:4px;margin-top:8px}
#hbg .st{flex:1;height:28px;border-radius:6px;background:#0007;color:#6a5a48;display:flex;align-items:center;justify-content:center;border:1px solid #3a2a18}
#hbg .st.on{color:#9dff8a;border-color:#3f6a32}
#hbg .st.cur{background:#e0902a33;color:#fff;border-color:#ffd24a;box-shadow:0 0 8px #ffb020}
#hbg .st svg{width:18px;height:18px;stroke:currentColor;fill:none;stroke-width:1.7;stroke-linecap:round;stroke-linejoin:round}
#hbg .h{font-size:11px;opacity:.85}
#hbg .dot{display:inline-block;width:9px;height:9px;border-radius:50%;background:#ffd24a;vertical-align:-1px}
#hbg kbd{background:#ffd24a;color:#2a1808;border-radius:4px;padding:0 5px;font:700 11px inherit}
#hbg .pul{animation:hbp .9s ease-in-out infinite alternate}
@keyframes hbp{from{opacity:.4}to{opacity:1}}
#hbg button{align-self:flex-start;background:#4a2a1a;color:#ffd9b0;border:1px solid #8a5a3a;border-radius:7px;padding:3px 10px;font:inherit;font-size:11px;cursor:pointer}
#hbg button:hover{background:#6a3a22}`;
document.head.appendChild(css);
const gbox=document.createElement('div');gbox.id='hbg';document.body.appendChild(gbox);
let gLast='',gAt=0;
const IC_SVG={found:'<rect x="4" y="9" width="16" height="11" rx="1"/><path d="M4 14h16M10 9v5M15 14v6"/>',floor:'<rect x="3" y="5" width="18" height="14"/><path d="M3 10h18M3 15h18M9 5v5M15 10v5M9 15v4"/>',post:'<path d="M9 3h6v18H9zM6 21h12"/>',wall:'<rect x="3" y="5" width="18" height="14"/><path d="M3 12h18M9 5v7M15 12v7"/>',door:'<path d="M7 21V4h10v17M4 21h16"/><circle cx="14.5" cy="13" r=".8"/>',furn:'<path d="M3 19V9h18v10M3 15h18M5 9V5h6v4"/>',raft:'<path d="M3 9l9-5 9 5M5 11v9M19 11v9M3 15h18"/>',roof:'<path d="M2 13L12 4l10 9M5 11v9h14v-9"/>'};
const BU=36;
const chip=(k,v)=>`<span class="${(inv[k]||0)>=v?'':'x'}">${EM[k]||NAMEK[k]||k} ${inv[k]||0}/${v}</span>`;
function furnSvg(t,x,y,a){let r='';
 if(t=='bed')r=`<rect x="${x+4}" y="${y+9}" width="28" height="19" rx="2" fill="#d04a4a" stroke="#fff" stroke-width="1.5"/><rect x="${x+6}" y="${y+11}" width="9" height="15" rx="2" fill="#f2e8d0"/>`;
 else if(t=='chest')r=`<rect x="${x+4}" y="${y+11}" width="28" height="18" rx="2" fill="#a9743e" stroke="#fff" stroke-width="1.5"/><path d="M${x+4} ${y+18}h28" stroke="#5a3418" stroke-width="2"/><rect x="${x+15}" y="${y+16}" width="6" height="6" fill="#ffd24a"/>`;
 else if(t=='fire')r=`<ellipse cx="${x+18}" cy="${y+27}" rx="13" ry="5" fill="#57524e" stroke="#fff" stroke-width="1.5"/><path d="M${x+11} ${y+26}Q${x+9} ${y+14} ${x+18} ${y+5}Q${x+27} ${y+14} ${x+25} ${y+26}Z" fill="#ff8a2a"/><path d="M${x+14} ${y+26}Q${x+14} ${y+19} ${x+18} ${y+13}Q${x+22} ${y+19} ${x+22} ${y+26}Z" fill="#ffd24a"/>`;
 else r=`<rect x="${x+3}" y="${y+12}" width="30" height="7" rx="1" fill="#a97a48" stroke="#fff" stroke-width="1.5"/><path d="M${x+7} ${y+19}v10M${x+29} ${y+19}v10" stroke="#fff" stroke-width="3"/><path d="M${x+10} ${y+10}l9-5" stroke="#cfd6de" stroke-width="3"/>`;
 return `<g opacity="${a}">${r}</g>`}
function bpSvg(s){
 const U=BU,W=PW*U,H=PH*U;
 let g=`<svg class="bp" viewBox="-6 -6 ${W+12} ${H+12}" xmlns="http://www.w3.org/2000/svg"><rect x="-6" y="-6" width="${W+12}" height="${H+12}" rx="7" fill="#134a82"/>`;
 let gl='';for(let i=0;i<=PW;i++)gl+=`M${i*U} 0V${H}`;for(let j=0;j<=PH;j++)gl+=`M0 ${j*U}H${W}`;
 g+=`<path d="${gl}" stroke="#8fc2f0" stroke-opacity=".3" fill="none"/><rect width="${W}" height="${H}" fill="none" stroke="#cfe6ff" stroke-width="2"/>`;
 const dash=(x,y,w,h)=>`<rect class="pul" x="${x+2}" y="${y+2}" width="${w-4}" height="${h-4}" rx="3" fill="#ffd24a" fill-opacity=".18" stroke="#ffd24a" stroke-width="2.5" stroke-dasharray="6 4"/>`;
 if(!s)g+=dash(3*U,4*U,U,U)+`<text x="${3.5*U}" y="${4.5*U+4}" text-anchor="middle" font-size="10" font-weight="700" fill="#ffd24a">PINTU</text>`;
 else PLAN.forEach((st,si)=>{if(si>s.step)return;st.m.forEach((m,mi)=>{
  const x=m.p[0]*U,y=m.p[1]*U,done=s.done[si][mi];
  if(done){
   if(st.id=='found')g+=`<rect x="${x+6}" y="${y+6}" width="${U-12}" height="${U-12}" fill="#9aa0aa" stroke="#e8eef6" stroke-width="2"/>`;
   else if(st.id=='floor')g+=`<rect x="${U}" y="${y}" width="${5*U}" height="${U}" fill="#c89a62" fill-opacity=".9"/><path d="M${U} ${y+U/2}H${6*U}" stroke="#7a4a26"/>`;
   else if(st.id=='post')g+=`<circle cx="${x+U/2}" cy="${y+U/2}" r="7" fill="#6a4624" stroke="#fff" stroke-width="2"/>`;
   else if(st.id=='wall')(m.cov||[]).forEach(([a,b])=>g+=`<rect x="${a*U+2}" y="${b*U+2}" width="${U-4}" height="${U-4}" fill="#e8d2a8" stroke="#fff" stroke-width="2"/>`);
   else if(st.id=='door')g+=`<rect x="${x+5}" y="${y+5}" width="${U-10}" height="${U-10}" fill="#8a5a2c" stroke="#fff" stroke-width="2"/><circle cx="${x+U-13}" cy="${y+U/2}" r="2" fill="#ffd24a"/>`;
   else if(st.id=='furn')g+=furnSvg(m.t,x,y,1);
   else if(st.id=='raft')g+=`<rect x="0" y="${y+U/2-3}" width="${W}" height="6" fill="#6a4624" stroke="#fff" stroke-width="1"/>`;
   else if(st.id=='roof')g+=`<rect x="${mi*W/3}" y="0" width="${W/3}" height="${H}" fill="#b04a3a" fill-opacity=".38"/>`;
  }else if(si==s.step){
   if(st.id=='wall')(m.cov||[]).forEach(([a,b])=>g+=dash(a*U,b*U,U,U));
   else if(st.id=='floor')g+=dash(U,y,5*U,U);
   else if(st.id=='roof')g+=dash(mi*W/3,0,W/3,H);
   else if(st.id=='furn')g+=furnSvg(m.t,x,y,.45)+dash(x,y,U,U);
   else g+=dash(x,y,U,U)}
 })});
 return g+'</svg>'}
function guideRefresh(force){
 const now=performance.now();if(!force&&now-gAt<180)return;gAt=now;
 let h='';
 if(INT){h=''}
 else if(PLACING){const gp=ghostPos(),ok=siteValid(gp.x,gp.y);
  h=`<div class="t"><span>🏗 Bangun Rumah</span><span>Pilih lokasi</span></div><div class="rw">${bpSvg(null)}<div class="rc"><div class="c"><span class="${ok?'ok':'x'}">${ok?'✔ Cocok':'✖ Belum cocok'}</span></div><div><div class="lb">Total bahan</div><div class="c">${Object.entries(PTOT).map(([k,v])=>chip(k,v)).join('')}</div></div><div class="h"><kbd>Spasi</kbd> pasang · <kbd>Esc</kbd> batal</div><button onclick="hbCancel()">Batal</button></div></div>`}
 else if(SITE){const s=SITE,st=PLAN[s.step],dn=s.done[s.step].filter(v=>v).length;
  h=`<div class="t"><span>🏗 ${st.n}</span><span>${s.step+1} / ${PLAN.length}</span></div><div class="rw">${bpSvg(s)}<div class="rc">`+
   (st.id=='furn'?`<div>${st.m.map((m,i)=>`<div class="fc ${s.done[s.step][i]?'dn':''}"><svg viewBox="0 0 36 36">${furnSvg(m.t,0,0,1)}</svg><b>${m.n}</b>${s.done[s.step][i]?'<em>✔</em>':'<div class="cc">'+Object.entries(m.c).map(([k,v])=>chip(k,v)).join('')+'</div>'}</div>`).join('')}</div>`
    :`<div><div class="lb">${dn} / ${st.m.length} terpasang · per titik</div><div class="c">${Object.entries(st.c).map(([k,v])=>chip(k,v)).join('')}</div></div>`)+
   `<div class="h">Ke <i class="dot"></i> kuning · <kbd>E</kbd></div><button onclick="hbCancel()">Batal</button></div></div>`+
   `<div class="stp">${PLAN.map((q,i)=>`<div class="st ${i<s.step?'on':i==s.step?'cur':''}" title="${q.n}"><svg viewBox="0 0 24 24">${IC_SVG[q.id]}</svg></div>`).join('')}</div>`}
 if(h==gLast&&!force)return;gLast=h;gbox.innerHTML=h;gbox.style.display=h?'block':'none'}

// ---------- gambar bagian rumah yang sudah terpasang ----------
const SROOF={w:PW,h:PH,roof:'#7a4a2a',chim:1,id:'site'};
function pieceAnim(ts){const a=t-ts;return a<.45?{dy:-(.45-a)*70,al:Math.min(1,a*4)}:{dy:0,al:1}}
window.siteDraw=function(L,vx0,vx1,vy0,vy1){
 if(PLACING){const gp=ghostPos(),ok=siteValid(gp.x,gp.y);GHOST={x:gp.x,y:gp.y,ok};
  L.push({y:1e9,f:()=>{const x0=gp.x*T,y0=gp.y*T,w=PW*T,h=PH*T;cx.fillStyle=ok?'rgba(80,255,80,.22)':'rgba(255,60,60,.25)';cx.fillRect(x0,y0,w,h);
   cx.strokeStyle=ok?'#9dff8a':'#ff7a6a';cx.lineWidth=2;cx.setLineDash([6,4]);cx.strokeRect(x0+1,y0+1,w-2,h-2);cx.setLineDash([]);
   const dx=(gp.x+3)*T;cx.fillStyle=ok?'rgba(255,230,120,.8)':'rgba(255,160,150,.8)';cx.fillRect(dx+4,(gp.y+PH-1)*T+2,T-8,T-4);cx.fillStyle='#000';cx.font='bold 10px sans-serif';cx.textAlign='center';cx.fillText('PINTU',dx+16,(gp.y+PH)*T-6);
   // bayangan rumah
   const sp=roofOf({id:'ghost',w:PW,h:PH,roof:'#7a4a2a',chim:1});cx.globalAlpha=.45;cx.drawImage(sp,x0-10,(gp.y+1)*T-WALLH()-12);cx.globalAlpha=1}})}
 if(!SITE)return;
 const s=SITE,WH=WALLH();
 const A=(ts,fn)=>{const an=pieceAnim(ts);return()=>{cx.save();cx.globalAlpha=an.al;cx.translate(0,an.dy);fn();cx.restore()}};
 const tilePx=(tx,ty)=>[(s.x+tx)*T,(s.y+ty)*T];
 PLAN.forEach((st,si)=>{
  if(si>s.step)return;
  st.m.forEach((m,mi)=>{const ts=s.done[si][mi];if(!ts)return;
   const[px,py]=tilePx(m.p[0],m.p[1]);
   if(st.id=='found')L.push({y:py+T-14,f:A(ts,()=>{cx.fillStyle='rgba(0,0,0,.3)';cx.fillRect(px+4,py+11,25,18);cx.fillStyle='#6a6a72';cx.fillRect(px+3,py+6,26,21);cx.fillStyle='#9a9aa2';cx.fillRect(px+3,py+6,26,4);cx.fillStyle='#4a4a52';cx.fillRect(px+3,py+23,26,4);cx.fillRect(px+3,py+6,2,21);cx.fillRect(px+16,py+10,1,13);cx.fillRect(px+6,py+16,20,1);cx.fillStyle='#b4b4bc';cx.fillRect(px+7,py+7,5,2)})});
   else if(st.id=='floor')L.push({y:py+2,f:A(ts,()=>{for(let tx=1;tx<=5;tx++)cx.drawImage(FL,(s.x+tx)*T,py)})});
   else if(st.id=='post')L.push({y:py+T,f:A(ts,()=>{const bx=px+12,by=py+T-3;cx.fillStyle='rgba(0,0,0,.3)';cx.fillRect(bx-2,by-3,12,6);cx.fillStyle='#4a2c14';cx.fillRect(bx,by-WH-4,8,WH+4);cx.fillStyle='#8a5a2c';cx.fillRect(bx+1,by-WH-4,3,WH+4);cx.fillStyle='#2a180a';cx.fillRect(bx+7,by-WH-4,1,WH+4);cx.fillStyle='#6a4624';cx.fillRect(bx-1,by-WH-6,10,4)})});
   else if(st.id=='wall')(m.cov||[]).forEach(([tx,ty])=>{const sp=SPR[7][0],ox=(s.x+tx)*T+(T-sp.width)/2,oy=(s.y+ty+1)*T-sp.height;L.push({y:(s.y+ty+1)*T,f:A(ts,()=>cx.drawImage(sp,ox,oy))})});
   else if(st.id=='door'){const sp=SPR[8][0],ox=px+(T-sp.width)/2,oy=py+T-sp.height;L.push({y:py+T,f:A(ts,()=>cx.drawImage(sp,ox,oy))})}
   else if(st.id=='furn')L.push({y:py+T,f:A(ts,()=>{if(m.t=='fire'){cx.fillStyle='rgba(0,0,0,.3)';cx.fillRect(px+5,py+22,22,6);cx.fillStyle='#57524e';cx.fillRect(px+5,py+18,22,8);cx.fillStyle='#8a847e';cx.fillRect(px+5,py+18,22,2);cx.fillStyle='#5a3a1c';cx.fillRect(px+10,py+16,12,4);const fh=9+Math.sin(t*13)*2;cx.fillStyle='#e8501c';cx.fillRect(px+11,py+16-fh,10,fh);cx.fillStyle='#ffb020';cx.fillRect(px+13,py+16-fh*.7,6,fh*.7)}else{const sp=SPR[m.k]&&SPR[m.k][0];if(sp)cx.drawImage(sp,px+(T-sp.width)/2,py+T-sp.height)}})});
   else if(st.id=='raft'){const by=(s.y+(mi?3.3:1.5))*T-WH+6;L.push({y:(s.y+PH)*T+.3,f:A(ts,()=>{const x0=s.x*T-4,w=PW*T+8;cx.fillStyle='rgba(0,0,0,.25)';cx.fillRect(x0,by+WH-4,w,4);cx.fillStyle='#4a2c14';cx.fillRect(x0,by,w,7);cx.fillStyle='#8a5a2c';cx.fillRect(x0,by,w,2);cx.fillStyle='#2a180a';cx.fillRect(x0,by+6,w,1);
     for(let rx=x0+8;rx<x0+w-4;rx+=22){cx.fillStyle='#6a4624';cx.fillRect(rx,by-6,4,6)}
     cx.fillStyle='#b8a070';for(let rx=x0+18;rx<x0+w-8;rx+=44)cx.fillRect(rx,by+1,6,5)})})}
   else if(st.id=='roof'){const sp=roofOf(SROOF),sw=sp.width/3,rx=s.x*T-10,ry=(s.y+1)*T-WH-12;L.push({y:(s.y+PH)*T+.6,f:A(ts,()=>{cx.drawImage(sp,mi*sw,0,sw,sp.height,rx+mi*sw,ry,sw,sp.height)})})}
  })})};

window.siteOverlay=function(S_){
 if(!SITE&&!PLACING)return;
 cx.setTransform(1,0,0,1,0,0);
 if(PLACING){guideRefresh();return}
 const s=SITE,st=PLAN[s.step],tm=performance.now()/1000,near=nearMarker();
 st.m.forEach((m,i)=>{if(s.done[s.step][i])return;const[wx,wy]=mpos(s,m),[sx,sy]=S_(wx,wy),pu=1+.12*Math.sin(tm*5+i),r=15*Z*pu;
  cx.save();cx.translate(sx,sy);
  cx.fillStyle='rgba(255,210,60,.22)';cx.beginPath();cx.ellipse(0,0,r*1.15,r*.7,0,0,7);cx.fill();
  cx.strokeStyle=near==i?'#fff':'#ffd24a';cx.lineWidth=2.5;cx.setLineDash([7,5]);cx.lineDashOffset=-tm*18;cx.beginPath();cx.ellipse(0,0,r*1.15,r*.7,0,0,7);cx.stroke();cx.setLineDash([]);
  cx.fillStyle='#ffd24a';cx.beginPath();cx.moveTo(0,-r*.5-6*Math.sin(tm*5));cx.lineTo(-8,-r*.5-16-6*Math.sin(tm*5));cx.lineTo(8,-r*.5-16-6*Math.sin(tm*5));cx.closePath();cx.fill();
  cx.font='bold 11px sans-serif';cx.textAlign='center';cx.fillStyle='#000';cx.fillText(costTxt(m.c||st.c),1,r*.7+15);cx.fillStyle='#fff3c0';cx.fillText(costTxt(m.c||st.c),0,r*.7+14);
  cx.restore();
  if(near==i)pill(sx,sy-r-34,'Pasang · '+(m.n||st.n))});
 guideRefresh()};
window.siteKey=function(e,k){
 if(PLACING){if(k==' '||k=='e'){e.stopImmediatePropagation();e.preventDefault();if(!e.repeat)confirmSite();return true}return false}
 if(SITE&&(k==' '||k=='e')){const mi=nearMarker();if(mi!=null){e.stopImmediatePropagation();e.preventDefault();if(!e.repeat)sitePlace(mi);return true}}
 return false};
window.siteClick=function(e){
 if(e.button!==0)return false;
 if(PLACING){confirmSite();return true}
 if(SITE){const mi=nearMarker();if(mi!=null){sitePlace(mi);return true}}
 return false};
let gT=0;
window.siteUpdate=function(dt){gT+=dt;if(gT>.25){gT=0;guideRefresh()}};
// Esc saat memilih lokasi = batal (bukan buka menu jeda)
const _pn=panel;panel=function(m){if(PLACING&&m=='ps'){cancelPlacing();return}return _pn.apply(this,arguments)};
{const k0=window.tg;window.tg=function(m){if(PLACING&&m=='b'){cancelPlacing()}return k0.apply(this,arguments)}}

// ---------- kartu di menu Bangun ----------
const _pb=pBuild;
pBuild=function(){_pb();
 if(bTab!==0&&bTab!==4)return;
 const P=$('pan'),cards=P.querySelector('.cards');if(!cards)return;
 const ok=can(PTOT),act=!!SITE;
 const html=`<button class="${ok||act?'':'no'}" onclick="startHouseBuild()">${bTab==4?'<kbd class="hk">1</kbd>':''}<div class="pv">🏠</div><strong>${act?'Lanjutkan Rumah':'Rumah Baru (Panduan)'}</strong><small>${act?'Rumah sedang dibangun. Ikuti panduan di atas layar.':'Pondasi · lantai · dinding · pintu · perabot · atap'}</small>${costH(PTOT)}</button>`;
 if(bTab==4)cards.insertAdjacentHTML('afterbegin',html);else cards.insertAdjacentHTML('beforeend',html)};

// ---------- simpan & muat ----------
const _sn=snap;snap=function(){const s=_sn();
 s.bhs=BH.filter(b=>b.kind=='built').map(b=>({id:b.id,x:b.x,y:b.y,name:b.name,roof:b.roof}));
 s.hbsite=SITE?{x:SITE.x,y:SITE.y,step:SITE.step,done:SITE.done}:null;return s};
const _ap=applySave;applySave=function(s,boot){const r=_ap(s,boot);
 try{BH.length=BASEBH;ROOFC&&Object.keys(ROOFC).forEach(k=>{if(k.startsWith('built'))delete ROOFC[k]});
  (s.bhs||[]).forEach(b=>BH.push({id:b.id,x:b.x,y:b.y,w:PW,h:PH,dx:b.x+3,dy:b.y+PH-1,kind:'built',name:b.name,def:'house',roof:b.roof||'#7a4a2a',chim:1}));
  SITE=s.hbsite||null;if(SITE&&SITE.done&&SITE.done.length==PLAN.length-1){SITE.done.splice(5,0,FURN.map(()=>0));if(SITE.step>=5)SITE.step=5}PLACING=false;INT=null;guideRefresh(1)}catch(e){console.error('muat rumah',e)}
 return r};
window.__siteDbg={get SITE(){return SITE},PLAN,PTOT,siteValid,ghostPos,confirmSite,nearMarker,sitePlace,startPlacing:()=>{PLACING=true}};


// ===================== LAB HIDUP: suasana luar & dalam Laboratorium Wanara =====================
// Luar: tangki kimia, generator, kandang uji, kebun lumut UV, tungku pembakaran, tenda medis, parabola, lampu, uap, & teknisi yang berpatroli.
// Dalam: lantai tiap ruangan beda, hiasan dinding, perabot baru beranimasi, dan 5 asisten yang bekerja (bisa diajak bicara).
const lxPal=(s,sh,p,h)=>({s,sh,p,h});
const lxBub=(x,y,s)=>{cx.font='bold 9px sans-serif';const w=cx.measureText(s).width+10;cx.fillStyle='rgba(255,255,255,.94)';cx.fillRect(Math.round(x-w/2),Math.round(y-14),Math.round(w),14);cx.beginPath();cx.moveTo(x-3,y);cx.lineTo(x+3,y);cx.lineTo(x,y+4);cx.fill();cx.fillStyle='#17313f';cx.textAlign='center';cx.fillText(s,x,y-4)};
const lxEll=(x,y,rx,ry,c)=>{cx.fillStyle=c;cx.beginPath();cx.ellipse(x,y,rx,ry,0,0,7);cx.fill()};
const lxShadow=(x,y,w)=>lxEll(x,y,w/2,4,'rgba(0,0,0,.28)');
const lxSmoke=(x,y,tm,n,c,sp,h)=>{for(let i=0;i<n;i++){const ph=(tm*sp+i/n)%1;cx.fillStyle=`rgba(${c},${.42*(1-ph)})`;cx.beginPath();cx.arc(x+Math.sin(tm*1.3+i*2)*4*ph+ph*6,y-ph*h,2.5+ph*6,0,7);cx.fill()}};

// ---------- pekerja (dipakai luar & dalam) ----------
function lxMk(o){const r=o.r[0];return Object.assign({i:0,x:r[0]*T,y:r[1]*T,d:r[2]>=0?r[2]:0,ph:0,mv:0,wt:r[3]||0,bt:0,bub:'',bk:R(3,9),li:0,gt:0,talk:0,sp:40},o)}
function lxStep(w,dt,px,py){
 w.bt-=dt;if(w.bt<=0)w.bub='';w.gt-=dt;
 const dp=Math.hypot(px-w.x,py-w.y);
 w.bk-=dt;if(w.bk<=0){w.bk=R(9,18);if(dp<280&&!w.bub){w.bub=w.amb[w.li++%w.amb.length];w.bt=3.4}}
 if(w.hi&&dp<70&&w.gt<=0){w.gt=30;w.bub=w.hi;w.bt=3.2}
 if(w.talk>0){w.talk-=dt;w.mv=0;return}
 if(w.wt>0){w.wt-=dt;w.mv=0;const q=w.r[w.i];if(q[2]>=0)w.d=q[2];return}
 const n=w.r[(w.i+1)%w.r.length],tx=n[0]*T,ty=n[1]*T,dx=tx-w.x,dy=ty-w.y,L=Math.hypot(dx,dy);
 if(L<1.5){w.i=(w.i+1)%w.r.length;w.x=tx;w.y=ty;w.wt=n[3]||0;w.mv=0;return}
 const sp=Math.min(L,w.sp*dt),nx=w.x+dx/L*sp,ny=w.y+dy/L*sp;
 if(Math.hypot(px-nx,py-ny)<24&&Math.hypot(px-nx,py-ny)<dp){w.mv=0;return}
 w.x=nx;w.y=ny;w.mv=1;w.ph+=sp*.09;w.d=Math.abs(dx)>Math.abs(dy)?(dx<0?2:3):(dy<0?1:0)}
function lxDrawW(w,tm,showName){
 ch(w.x,w.y,w.d,w.ph,w.mv,w.pal,1,0,null);
 cx.textAlign='center';cx.font='bold 8px sans-serif';
 if(showName){cx.fillStyle='rgba(0,0,0,.6)';cx.fillText(w.n,w.x+1,w.y-45);cx.fillStyle='#e8f6ff';cx.fillText(w.n,w.x,w.y-46)}
 if(!w.mv&&w.wt>0&&w.ic){cx.font='11px sans-serif';cx.fillText(w.ic,w.x+(w.d==2?-11:w.d==3?11:0),w.y-52+Math.sin(tm*5)*2)}
 if(w.bub)lxBub(w.x,w.y-60,w.bub)}

// ---------- ghost-tile: blok solid tak terlihat untuk dekorasi luar ----------
while(SPR[lmk])lmk++;
const KXG=lmDef('labx',1,1,()=>{});
const LXP=[];
function lxAdd(t_,dx,dy,w,h,o){const P=Object.assign({t:t_,x:SX+dx,y:SY+dy,w:w||1,h:h||1},o||{});P.tiles=[];for(let j=0;j<P.h;j++)for(let i=0;i<P.w;i++)P.tiles.push((P.y+j)*N+P.x+i);LXP.push(P);return P}
lxAdd('tank',-7,-7,2,1,{c:'#58e08a',lb:'KULTUR B-3'});lxAdd('tank',-7,-4,2,1,{c:'#f0b030',lb:'NUTRIEN'});
lxAdd('gen',7,-4,2,1);lxAdd('drum',10,-4);
lxAdd('lamp',-3,-1);lxAdd('lamp',5,-1);lxAdd('lamp',-12,-2);lxAdd('lamp',-12,2);lxAdd('sign',3,-1);
lxAdd('cage',6,2,3,2);lxAdd('beds',2,5,3,1);lxAdd('incin',-5,4,2,1);lxAdd('tent',-11,8,3,1);
lxAdd('dish',11,8);lxAdd('mast',12,-2);lxAdd('crate',-12,-8);lxAdd('crate',-11,-8);lxAdd('crate',-12,-7);
function lxSeal(){
 for(const P of LXP){P.ok=1;for(const i of P.tiles){if(!g[i]||fl[i]||SITE_AT[i]||(o[i]&&o[i]!=KXG))P.ok=0}
  if(!P.ok)continue;
  for(const i of P.tiles){if(o[i]!=KXG){o[i]=KXG;fl[i]=0;if(!INT&&Math.floor(p.x/T)==i%N&&Math.floor((p.y-6)/T)==Math.floor(i/N)){p.x=LAB_FRONT.x;p.y=LAB_FRONT.y}}oh[i]=900}}}
{const ht_=hitTile;hitTile=function(i,pw){if(o[i]==KXG)return;return ht_(i,pw)}}

// ---------- teknisi luar ----------
const lxRel=r=>r.map(([x,y,d,w])=>[SX+x,SY+y,d,w]);
const LXO=[
 lxMk({n:'Bima',pal:lxPal('#d9a77f','#e8c21e','#d4ae18','#e8c21e'),ic:'📋',sp:36,r:lxRel([[-4.5,-6.5,2,6],[-4.5,-3.5,2,6]]),
  amb:['Tekanan tangki normal.','Kultur B-3 stabil.','Katup dua sedikit bocor...','Catat: suhu 22 derajat.'],hi:'Hati-hati, area steril!'}),
 lxMk({n:'Dewi',pal:lxPal('#e2b48c','#f2f5f7','#5a6a7a','#3a2416'),ic:'🔬',sp:38,r:lxRel([[5.5,3,3,6],[5.5,6.6,-1,0],[3.5,6.6,1,7],[5.5,6.6,-1,0]]),
  amb:['Lumut tumbuh lebih cepat di bawah UV.','Subjek 07 makin gelisah.','Sampel B-7 siap dibawa.','Jangan dekati kandangnya ya.'],hi:'Halo! Jangan sentuh kandang uji.'}),
 lxMk({n:'Raka',pal:lxPal('#b9825a','#d26a1e','#3c4a5a','#1a1010'),ic:'🔧',sp:40,r:lxRel([[7.9,-2.5,1,6],[10.5,-2.5,-1,0],[10.5,7.4,3,5],[10.5,-2.5,-1,0]]),
  amb:['Generator aman, solar masih cukup.','Antena parabola perlu dikalibrasi.','Listrik lab jangan sampai padam.','Siapa yang tendang kabelnya?!'],hi:'Generator jangan disentuh, panas!'}),
 lxMk({n:'Nia',pal:lxPal('#e8bc98','#7fc8d8','#7fc8d8','#2a1a10'),ic:'💉',sp:36,r:lxRel([[-10.5,9.4,1,6],[-7.5,9.4,-1,0],[-4.5,5.6,1,5],[-7.5,9.4,-1,0]]),
  amb:['Perban dan antiseptik masih cukup.','Sampel bekas harus dibakar.','Kalau terluka, mampir ke tenda medis.','Cuci tangan dulu sebelum masuk lab.'],hi:'Butuh perawatan? Tenda medis terbuka.'})];
const lxOutOn=()=>{const q=STORY.findIndex(c=>c.n=='Dr. Wira');return(q<0||storyI>q)&&!night()};

// ---------- gambar prop luar ----------
function lxProp(P,tm,dk){
 const X=P.x*T,B=(P.y+P.h)*T,Y=P.y*T,W_=P.w*T;
 switch(P.t){
 case 'tank':{const X0=X+4,wd=56,top=B-80;lxShadow(X+W_/2,B-2,60);
  Fr(X0+6,B-14,5,12,'#3a434b');Fr(X0+wd-11,B-14,5,12,'#3a434b');
  const lg=cx.createLinearGradient(X0,0,X0+wd,0);lg.addColorStop(0,'#6d7982');lg.addColorStop(.35,'#e0e7eb');lg.addColorStop(.7,'#9aa6ae');lg.addColorStop(1,'#56616a');
  cx.fillStyle=lg;cx.fillRect(X0,top+8,wd,B-14-top-8);lxEll(X0+wd/2,top+8,wd/2,7,'#c9d2d8');lxEll(X0+wd/2,top+6,wd/2-6,4,'#e8eef1');
  Fr(X0,top+26,wd,3,'#4a5560');Fr(X0,B-34,wd,3,'#4a5560');
  Fr(X0+8,top+34,12,40,'#10171c');const lv=.6+.12*Math.sin(tm*.5+P.x),hh=38*lv;Fr(X0+9,top+35+38-hh,10,hh,P.c);
  for(let i=0;i<3;i++){const ph=(tm*.7+i*.33)%1;cx.fillStyle='rgba(255,255,255,.7)';cx.fillRect(X0+11+i*3,top+70-ph*36,2,2)}
  Fr(X0+24,top+36,26,13,'#f4f7f8');cx.fillStyle='#16303c';cx.font='bold 5px sans-serif';cx.textAlign='center';cx.fillText(P.lb,X0+37,top+45);
  cx.fillStyle='#f2c230';cx.beginPath();cx.moveTo(X0+37,top+52);cx.lineTo(X0+43,top+58);cx.lineTo(X0+37,top+64);cx.lineTo(X0+31,top+58);cx.fill();
  lxEll(X0+40,top+14,5,5,'#fff');cx.strokeStyle='#d33';cx.lineWidth=1.2;cx.beginPath();cx.moveTo(X0+40,top+14);cx.lineTo(X0+40+Math.cos(tm*3+P.y)*3.5,top+14+Math.sin(tm*3+P.y)*3.5);cx.stroke();
  Fr(X0+wd-6,top+14,2,B-14-top-14,'#555e66');for(let y=top+22;y<B-18;y+=7)Fr(X0+wd-8,y,6,1.5,'#555e66');
  const pw=(SX-4)*T-(X0+wd)+6;Fr(X0+wd,B-30,pw,6,'#8f9ba4');Fr(X0+wd,B-30,pw,2,'#cfd8de');Fr(X0+wd+pw/2-3,B-34,6,14,'#7a838b');lxEll(X0+wd+pw/2,B-38,6,3,'#c0392b');
  if((tm*.22+P.y*.3)%1<.3)lxSmoke(X0+wd-4,top+4,tm,4,'235,240,245',.9,22);
  lights.push([X0+14,top+50,70]);break}
 case 'gen':{const j=Math.sin(tm*60)*.4;lxShadow(X+W_/2,B-2,66);cx.save();cx.translate(0,j);
  Fr(X+2,B-38,60,32,'#3d7a4c');Fr(X+2,B-38,60,4,'#58a86c');Fr(X+2,B-8,60,3,'#233a2a');
  for(let i=0;i<5;i++)Fr(X+6,B-30+i*5,26,2,'#2a4d34');
  Fr(X+38,B-34,20,18,'#1d262d');for(let i=0;i<3;i++)Fr(X+41+i*6,B-31,4,4,Math.sin(tm*5+i*2)>0?'#50ff80':'#ffb020');Fr(X+40,B-24,16,4,'#0d3b52');
  cx.fillStyle='#ffd24a';cx.font='bold 8px sans-serif';cx.textAlign='center';cx.fillText('⚡',X+46,B-12);
  Fr(X+10,B-58,6,22,'#4a4f56');Fr(X+9,B-60,8,3,'#2a2e33');cx.restore();
  lxSmoke(X+13,B-62,tm,6,'110,110,116',.45,34);lights.push([X+32,B-20,80]);break}
 case 'drum':{lxShadow(X+16,B-2,30);[[3,'#2b6cb0'],[17,'#d9a020']].forEach(([a,c])=>{Fr(X+a,B-26,12,24,c);Fr(X+a,B-26,12,3,'#ffffff55');Fr(X+a,B-16,12,2,'#00000044');cx.fillStyle='#111';cx.font='bold 7px sans-serif';cx.textAlign='center';cx.fillText('☣',X+a+6,B-8)});break}
 case 'lamp':{Fr(X+14,B-76,4,74,'#4a5560');Fr(X+14,B-76,14,3,'#4a5560');Fr(X+24,B-77,10,5,'#2a323a');Fr(X+25,B-72,8,2,dk?'#fff6c8':'#cfd6da');lxEll(X+16,B-2,7,3,'#2a323a');
  if(dk){cx.fillStyle='rgba(255,240,170,.11)';cx.beginPath();cx.ellipse(X+29,B-6,34,12,0,0,7);cx.fill();cx.fillStyle='rgba(255,240,170,.08)';cx.beginPath();cx.moveTo(X+26,B-72);cx.lineTo(X+3,B-6);cx.lineTo(X+55,B-6);cx.fill()}
  lights.push([X+29,B-50,130]);break}
 case 'sign':{Fr(X+15,B-42,3,40,'#6a5a4a');cx.save();cx.translate(X+16.5,B-50);cx.rotate(.785);Fr(-10,-10,20,20,'#f2c230');cx.strokeStyle='#111';cx.lineWidth=2;cx.strokeRect(-10,-10,20,20);cx.restore();cx.fillStyle='#111';cx.font='bold 13px sans-serif';cx.textAlign='center';cx.fillText('☣',X+16.5,B-45);break}
 case 'cage':{const top=B-96;lxShadow(X+W_/2,B-2,92);
  Fr(X+2,B-62,92,56,'#59626a');Fr(X+2,B-62,92,3,'#7a848c');for(let i=0;i<8;i++)Fr(X+2+i*12,B-62,1,56,'rgba(0,0,0,.18)');
  cx.fillStyle='rgba(120,20,20,.35)';cx.beginPath();cx.ellipse(X+60,B-26,14,5,0,0,7);cx.fill();
  Fr(X+4,top+8,2,68,'#2f353b');Fr(X+90,top+8,2,68,'#2f353b');for(let i=0;i<12;i++)Fr(X+8+i*7,top+8,1.5,52,'#8d97a1');Fr(X+2,top+6,92,4,'#2f353b');
  const zx=X+48+Math.sin(tm*.8+P.x)*22,zd=Math.cos(tm*.8+P.x)>0?3:2;
  ch(zx,B-14,zd,tm*4,1,{s:'#8a9a78',sh:'#5a2a2a',p:'#3a2a2a',h:'#2a1a1a'},.85,0,null,1,0);
  for(let i=0;i<6;i++)Fr(X+6+i*15,B-34,1.5,30,'#aab4bd');Fr(X+2,B-36,92,3,'#2f353b');Fr(X+2,B-8,92,4,'#2f353b');
  Fr(X+30,B-30,36,11,'#f2f5f7');cx.fillStyle='#b02020';cx.font='bold 6px sans-serif';cx.textAlign='center';cx.fillText('SUBJEK 07',X+48,B-23);
  for(let i=0;i<5;i++){const ph=(tm*.4+i*.21)%1;cx.fillStyle=`rgba(255,70,50,${.7*(1-ph)})`;cx.fillRect(X+20+i*14+Math.sin(tm+i)*4,B-50-ph*30,2,2)}
  lights.push([X+48,B-40,60]);break}
 case 'beds':{lxShadow(X+W_/2,B-2,92);
  Fr(X+2,B-22,92,20,'#6a4a2c');Fr(X+2,B-22,92,3,'#8a6a42');Fr(X+4,B-24,88,6,'#3a2414');
  for(let i=0;i<8;i++){const r=5+Math.sin(tm*1.6+i)*1.2;lxEll(X+11+i*11,B-24,r,r*.7,'#a01c1c');lxEll(X+11+i*11,B-26,r*.5,r*.35,'#ff6a52')}
  Fr(X+4,B-62,3,40,'#3a434b');Fr(X+89,B-62,3,40,'#3a434b');Fr(X+4,B-62,88,4,'#3a434b');Fr(X+10,B-57,76,3,'#e0b8ff');
  cx.fillStyle='rgba(170,90,255,'+(.13+.04*Math.sin(tm*3))+')';cx.beginPath();cx.moveTo(X+10,B-56);cx.lineTo(X+86,B-56);cx.lineTo(X+94,B-24);cx.lineTo(X+2,B-24);cx.fill();
  for(let i=0;i<5;i++){const ph=(tm*.5+i*.2)%1;cx.fillStyle=`rgba(255,80,60,${.6*(1-ph)})`;cx.fillRect(X+10+i*17+Math.sin(tm*2+i)*3,B-28-ph*30,2,2)}
  Fr(X+34,B-12,28,8,'#f2f5f7');cx.fillStyle='#4a1a6a';cx.font='bold 5px sans-serif';cx.textAlign='center';cx.fillText('UJI LUMUT · UV',X+48,B-6);
  lights.push([X+48,B-40,90]);break}
 case 'incin':{lxShadow(X+W_/2,B-2,60);
  Fr(X+4,B-36,56,34,'#7a4a3a');for(let y=B-34;y<B-4;y+=6){Fr(X+4,y,56,1,'#4a2a20');for(let x=X+4+(y%12?0:6);x<X+60;x+=12)Fr(x,y,1,6,'#4a2a20')}
  Fr(X+2,B-38,60,4,'#4a4f56');Fr(X+18,B-26,26,16,'#1a0d08');
  const fh=8+Math.sin(tm*13)*2.5;Fr(X+20,B-12-fh,22,fh,'#e8501c');Fr(X+24,B-12-fh*.7,14,fh*.7,'#ffb020');
  Fr(X+46,B-76,9,40,'#4a4f56');Fr(X+45,B-78,11,3,'#2a2e33');
  lxSmoke(X+50,B-80,tm,6,'80,80,86',.4,40);
  if(Math.sin(tm*9)>.7){cx.fillStyle='#ffc040';cx.fillRect(X+32+Math.sin(tm*20)*8,B-40-(tm*40)%16,2,2)}
  cx.fillStyle='#f2c230';cx.font='bold 6px sans-serif';cx.textAlign='center';cx.fillText('INCINERATOR',X+32,B-30);
  lights.push([X+32,B-18,95]);break}
 case 'tent':{lxShadow(X+W_/2,B-2,94);
  cx.fillStyle='#c9cec6';cx.beginPath();cx.moveTo(X+8,B-4);cx.lineTo(X+48,B-64);cx.lineTo(X+88,B-4);cx.fill();
  cx.fillStyle='#e9ece6';cx.beginPath();cx.moveTo(X+8,B-4);cx.lineTo(X+48,B-64);cx.lineTo(X+40,B-4);cx.fill();
  cx.fillStyle='#d8dcd4';cx.beginPath();cx.moveTo(X+56,B-4);cx.lineTo(X+48,B-64);cx.lineTo(X+88,B-4);cx.fill();
  cx.fillStyle='#2a2420';cx.beginPath();cx.moveTo(X+40,B-4);cx.lineTo(X+48,B-36);cx.lineTo(X+56,B-4);cx.fill();
  Fr(X+42,B-10,10,6,'#d8ecf2');Fr(X+43,B-12,4,4,'#f2f5f7');
  Fr(X+64,B-30,10,3,'#c0392b');Fr(X+67.5,B-33.5,3,10,'#c0392b');
  cx.strokeStyle='#8a8a80';cx.lineWidth=1;cx.beginPath();cx.moveTo(X+8,B-4);cx.lineTo(X-2,B-1);cx.moveTo(X+88,B-4);cx.lineTo(X+98,B-1);cx.stroke();
  Fr(X+46,B-70,3,8,'#6a4a2c');cx.fillStyle='#c0392b';cx.fillRect(X+49,B-70,8,5);
  cx.fillStyle='#fff';cx.font='bold 6px sans-serif';cx.textAlign='center';cx.fillText('POS MEDIS',X+48,B-70-(-12));break}
 case 'dish':{Fr(X+14,B-34,4,32,'#7b838f');lxShadow(X+16,B-2,18);const a=Math.sin(tm*.3)*.5,rx=Math.abs(Math.cos(a))*14+2;
  cx.fillStyle='#dfe5ea';cx.beginPath();cx.ellipse(X+16+Math.sin(a)*3,B-42,rx,12,-.3,0,7);cx.fill();cx.strokeStyle='#8f9ba4';cx.lineWidth=1;cx.stroke();
  Fr(X+15,B-48,2,10,'#555e66');lxEll(X+16+Math.sin(a)*8,B-52,2,2,Math.sin(tm*4)>0?'#ff4a3a':'#5a1a14');break}
 case 'mast':{Fr(X+15,B-86,3,84,'#8d97a1');lxShadow(X+16,B-2,16);Fr(X+4,B-30,14,10,'#2a3a52');Fr(X+4,B-30,14,2,'#6aa0d8');
  const a=tm*6;for(let i=0;i<3;i++){const aa=a+i*2.09;Fr(X+16+Math.cos(aa)*8-1.5,B-86+Math.sin(aa)*2,3,3,'#e8501c')}
  Fr(X+14,B-88,5,2,'#555e66');Fr(X+22,B-60,8,5,'#f2f5f7');cx.fillStyle='#c0392b';cx.fillRect(X+27,B-62,5,3);break}
 case 'crate':{lxShadow(X+16,B-2,30);Fr(X+3,B-26,26,24,'#9a7440');Fr(X+3,B-26,26,3,'#c29a5c');Fr(X+3,B-4,26,2,'#5a4020');Fr(X+3,B-14,26,2,'#5a4020');Fr(X+15,B-26,2,24,'#5a4020');
  Fr(X+6,B-24,12,8,'#e9e0c8');cx.fillStyle='#111';cx.font='bold 5px sans-serif';cx.textAlign='center';cx.fillText('SAMPEL',X+12,B-18);cx.fillStyle='#c0392b';cx.font='bold 8px sans-serif';cx.fillText('☣',X+23,B-12);break}
 }}

// ---------- dekor tanah, bangunan hidup, partikel ----------
function lxGround(dk,tm){
 const x0=(SX-13)*T,yA=(SY-1)*T,yB=(SY+2)*T;
 cx.fillStyle='rgba(150,160,168,.3)';cx.fillRect((SX-4)*T,(SY-1)*T,11*T,T*.9);
 for(let x=x0;x<(SX+1)*T;x+=22){Fr(x,yA+2,11,2,'rgba(240,200,40,.5)');Fr(x,yB-4,11,2,'rgba(240,200,40,.5)')}
 for(let x=(SX)*T,i=0;x<(SX+3)*T;x+=8,i++){Fr(x,(SY-1)*T+2,8,7,i%2?'#d9b020':'#23262b')}
 cx.fillStyle='rgba(255,255,255,.35)';cx.font='bold 14px sans-serif';cx.textAlign='center';cx.fillText('☣',(SX+1.5)*T,(SY-1)*T+22);
 [[-1.5,1.3],[6.5,.9],[-9,-2.3]].forEach(([a,b])=>{const gx=(SX+a)*T,gy=(SY+b)*T;Fr(gx,gy,18,10,'#3a4148');for(let i=0;i<4;i++)Fr(gx+2+i*4,gy+1,1.5,8,'#14181c')});
 const pa=.18+.07*Math.sin(tm*2);lxEll((SX-4.6)*T,(SY-2.4)*T,20,6,`rgba(80,240,140,${pa+.1})`);lxEll((SX+9)*T,(SY+4.2)*T,16,5,`rgba(200,40,40,${pa})`);
 cx.strokeStyle='#161b20';cx.lineWidth=2;cx.beginPath();
 cx.moveTo((SX+7)*T+4,(SY-3.1)*T);cx.quadraticCurveTo((SX+6.4)*T,(SY-1.6)*T,(SX+5.5)*T,(SY-1)*T+4);
 cx.moveTo((SX+9)*T,(SY-3.1)*T);cx.quadraticCurveTo((SX+9.6)*T,(SY-1.8)*T,(SX+11)*T,(SY-1.5)*T);cx.stroke();
 cx.strokeStyle='#3a4148';cx.lineWidth=3;cx.beginPath();cx.arc((SX+2)*T+16,(SY+1)*T+16,11,0,7);cx.stroke();Fr((SX+2)*T+6,(SY+1)*T+15,20,2,'#252a30')}
function lxSteam(L,tm){[[2,1],[-2,5]].forEach(([a,b])=>{const X=(SX+a)*T,Y=(SY+b)*T;L.push({y:Y+20,f:()=>{
 lxEll(X+16,Y+16,12,5,'#2a2f35');lxEll(X+16,Y+15,10,4,'#4a5058');if(Math.sin(tm*.9+a*3)>-.2)lxSmoke(X+16,Y+12,tm+a,5,'235,240,245',.5,38)}})})}
function lxLabLive(tm,dk){
 const sx=LAB.x0*T,sy=LAB.y0*T-40,wy=LBH-56;
 for(const a of[14,62,110,LBW-142,LBW-94,LBW-46]){
  const wx=sx+a+3,wy2=sy+wy+59,fl_=.16+.07*Math.sin(tm*7+a)+(dk?.22:0);
  cx.save();cx.beginPath();cx.rect(wx,wy2,26,18);cx.clip();cx.fillStyle=`rgba(160,235,255,${fl_})`;cx.fillRect(wx,wy2,26,18);
  const ph=(tm*.12+a*.017)%1;if(ph<.6){const px=wx-6+ph/.6*38;cx.fillStyle='rgba(20,40,55,.8)';cx.beginPath();cx.arc(px,wy2+7,3,0,7);cx.fill();cx.fillRect(px-4,wy2+10,8,8)}
  cx.restore();if(dk)lights.push([wx+13,wy2+9,60])}
 for(const i of[20,110,200,290])lxSmoke(sx+i+23,sy+24,tm+i,4,'225,232,238',.35,28);
 const bx=sx+LBW-48.5,by=sy+60;if((tm%1.3)<.3){cx.fillStyle='rgba(255,60,40,.35)';cx.beginPath();cx.arc(bx,by,9,0,7);cx.fill();lxEll(bx,by,3,3,'#ff6a5a')}
 const dx=sx+(labB.dx-LAB.x0)*T;lxEll(dx+16,sy+wy+47,3,3,Math.sin(tm*3)>0?'#50ff80':'#1a5a2a');if(dk)lights.push([dx+16,sy+wy+60,90])}
function lxSpores(tm){cx.fillStyle='rgba(255,90,70,.55)';for(let i=0;i<14;i++){const x=(SX+(-12+LXH(i,1)*24))*T+Math.sin(tm*.6+i)*14,y=(SY+(-8+LXH(i,2)*16))*T-((tm*9+i*17)%40);cx.fillRect(x,y,2,2)}}
const LXH=(a,b)=>{const s=Math.sin(a*127.1+b*311.7)*43758.5453;return s-Math.floor(s)};
let lxLast=0;
function lxWorld(L){
 lxSeal();const now=performance.now()/1000,dt=Math.min(.05,lxLast?now-lxLast:0);lxLast=now;
 const vx0=camx-100,vx1=camx+W/Z+100,vy0=camy-140,vy1=camy+H/Z+140;
 if((SX+15)*T<vx0||(SX-15)*T>vx1||(SY+11)*T<vy0||(SY-12)*T>vy1)return;
 const tm=t,dk=night();
 L.push({y:-1e9,f:()=>lxGround(dk,tm)});
 for(const P of LXP)if(P.ok)L.push({y:(P.y+P.h)*T-1,f:()=>lxProp(P,tm,dk)});
 lxSteam(L,tm);L.push({y:(LAB.y1+1)*T+.7,f:()=>lxLabLive(tm,dk)});
 if(lxOutOn())for(const w of LXO){lxStep(w,dt,p.x,p.y);L.push({y:w.y,f:()=>lxDrawW(w,tm,1)})}
 L.push({y:1e9,f:()=>lxSpores(tm)})}
{const w0=window.worldPush;window.worldPush=function(L){w0(L);try{lxWorld(L)}catch(e){if(!lxWorld.err){lxWorld.err=1;console.error('lab hidup luar',e)}}}}

// ===================== BAGIAN DALAM =====================
const lxRoomOf=(x,y)=>y<=5?(x==10&&y==5?5:0):x<8?(y<=10?1:3):x>12?(y<=10?2:4):5;
Object.assign(LABEL,{hood:'Periksa lemari asam',cab:'Buka lemari bahan kimia',incub:'Periksa inkubator',cool:'Periksa kulkas sampel',centri:'Lihat sentrifus',island:'Lihat meja percobaan',cryo:'Periksa tangki kriogenik',desk:'Lihat monitor',vital:'Lihat monitor pasien',file:'Periksa lemari arsip',desk2:'Lihat berkas di meja'});
Object.assign(IC,{hood:'#c3ccd3',cab:'#e0a020',incub:'#e7ecef',cool:'#f2f5f7',centri:'#aab6bf',island:'#dfe8ee',cryo:'#c9d2d8',bin:'#c0392b',ups:'#222b33',desk:'#7d8a94',iv:'#aab6bf',vital:'#1a2228',medcab:'#f4f7f9',cart:'#c8d0d6',file:'#7d8a94',desk2:'#9a6a42',sink:'#aab6bf',cyl:'#2f8f4a',lplant:'#4a9a3a',cooler:'#6ac0ff'});
const LXT={hood:'(Uap hijau tipis berputar di dalam lemari asam. Di dalamnya ada labu bertuliskan "Fraksi Lumut M-2".)',cab:'(Botol-botol berlabel MUDAH TERBAKAR berjajar rapi. Terkunci.)',incub:'(Inkubator menjaga 37 derajat. Cawan petri berisi koloni merah tumbuh perlahan.)',cool:'(Kulkas sampel: dingin, penuh tabung berlabel tanggal. Ada catatan: "Jangan taruh makan siang di sini.")',centri:'(Sentrifus berputar stabil. Lampu indikator hijau menyala.)',island:'(Meja percobaan penuh labu, tabung reaksi, dan pembakar spiritus. Catatan: "Hasil uji 14: negatif.")',cryo:'(Uap beku mengalir dari tangki kriogenik. Isinya sampel jaringan yang diawetkan.)',desk:'(Tiga monitor menampilkan grafik suhu, tekanan, dan penyebaran spora secara langsung.)',vital:'(Monitor menunjukkan detak jantung pasien yang stabil, 72 per menit.)',file:'(Berkas penelitian Argantara, diurutkan per musim. Banyak yang ditandai RAHASIA.)',desk2:'(Tumpukan laporan lapangan. Salah satunya: "Pulau ini bukan pulau biasa.")'};
const LXI=[];
{const mk_=(n,pal,ic,r,amb,lines,k)=>{CAST['as_'+k]={n:n+' (Asisten)',pal};LXI.push(lxMk({n,pal,ic,r,amb,lines,k:'as_'+k,li2:0,sp:34}))};
 mk_('Sari',lxPal('#e2b48c','#f2f5f7','#3a4a5a','#2a1a10'),'⚗️',[[15.5,4.1,1,6],[18.7,4.1,-1,0],[19.4,1.9,1,5],[16.5,1.9,1,5],[18.7,1.9,-1,0],[18.7,4.1,-1,0]],
  ['Reaksinya stabil, lanjut.','Tolong jangan buka tabung hijau.','Suhunya naik dua derajat...'],
  [['Hati-hati di sini. Larutan ini bereaksi dengan keringat.'],['Dr. Wira bekerja siang malam. Kami cuma menyiapkan sampel.'],['Kalau butuh bahan kimia, tanya aku dulu, ya.']],1);
 mk_('Yoga',lxPal('#c99a74','#e8f0e8','#4a5a4a','#1a1410'),'🧫',[[2.5,7.9,0,6],[5.9,7.9,1,5],[0.7,7.9,1,4],[2.5,7.9,0,0]],
  ['Koloni 12 tumbuh normal.','Lumutnya makin merah.','Catat: sampel C-4.'],
  [['Sampel di ruangan ini semua berasal dari pulau seberang.'],['Jangan ketuk kaca tabungnya. Isinya sensitif terhadap getaran.'],['Aku sudah tiga minggu tidak lihat matahari.']],2);
 mk_('Dimas',lxPal('#e8bc98','#5a8ac8','#2a2f3a','#1a1a1a'),'⌨️',[[17.5,10.2,1,7],[13.5,10.2,-1,0],[13.5,7.9,1,4],[15.5,7.9,1,4],[17.5,7.9,1,3],[19.6,7.9,-1,0],[19.6,10.2,-1,0]],
  ['Server panas lagi.','Cadangan data selesai 87 persen.','Listrik generator stabil.'],
  [['Semua data penelitian ada di sini. Kalau listrik mati, habis kita.'],['Generator luar cukup, tapi kami hemat daya.'],['Aku sudah coba lacak sinyal radio. Ada yang membalas dari utara.']],3);
 mk_('Mira',lxPal('#e0b088','#f4f7f9','#7fc8d8','#3a2416'),'💉',[[3.5,13.9,1,5],[1.5,13.9,1,4],[5.5,13.9,1,4],[0.6,14.4,0,3],[3.5,13.9,-1,0]],
  ['Detak jantungnya stabil.','Ganti perban pukul tiga.','Pasien butuh istirahat.'],
  [['Pasien ini terpapar Lumut Merah. Kami menjaganya agar tetap tenang.'],['Kalau kamu terluka, bilang saja. Perban selalu tersedia.'],['Penawar Dr. Wira kunci utama. Kami hanya merawat sambil menunggu.']],4);
 mk_('Pak Hendra',lxPal('#b9825a','#d8d0b8','#3a3a42','#bfbfbf'),'📁',[[13.6,13.9,1,4],[20.4,13.9,1,4],[16.5,13.9,0,6],[15.5,13.9,1,3]],
  ['Arsip 1998 hilang satu halaman.','Berkas ini harus dicocokkan.','Hmm, tulisan tangan Dr. Wira lagi.'],
  [['Arsip ini menyimpan semua catatan sejak Argantara datang.'],['Pulau ini dipakai sebagai laboratorium terbuka. Itu tertulis di sini.'],['Jangan lipat kertas-kertasnya, ya. Semua asli.']],5)}
{const I0=DEFS.lab.items;
 [[0,0,2,'hood'],[7,0,1,'cab'],[11,0,1,'cool'],[12,0,1,'centri'],[15,0,1,'cyl'],[16,0,1,'sink'],[18,0,1,'incub'],[20,0,1,'lplant'],
  [0,6,1,'cryo'],[4,6,1,'cryo'],[7,6,1,'bin'],[13,6,1,'rack'],[17,6,1,'ups'],[20,6,1,'rack'],
  [2,12,1,'iv'],[4,12,1,'vital'],[6,12,1,'iv'],[0,15,1,'medcab'],[1,15,1,'sink'],[5,15,1,'cart'],
  [13,12,1,'shelf'],[20,12,1,'file']].forEach(([x,y,w,t_])=>I0.push({t:t_,x,y,w}));
 I0.push({t:'island',x:1,y:2.8,w:3,hh:.8},{t:'island',x:14,y:2.6,w:4,hh:.8},{t:'island',x:1,y:8.7,w:4,hh:.8,v:1},{t:'desk',x:16,y:8.8,w:3,hh:.7},{t:'desk2',x:15,y:14.7,w:3,hh:.7});
 I0.forEach(f=>{if(f.t=='bed'&&(f.x==3||f.x==5))f.pat=1})}
{const b_=blockedAt;blockedAt=function(I,x,y){if(b_(I,x,y))return true;if(I&&I.d&&I.d.lab)for(const w of LXI){const d0=Math.hypot(I.x-w.x,(I.y-w.y)*1.4),d1=Math.hypot(x-w.x,(y-w.y)*1.4);if(d1<13&&d1<d0)return true}return false}}
{const n_=nearInteract;nearInteract=function(I){let a=n_(I);if(!I||!I.d||!I.d.lab)return a;let bw=null,bd=40;for(const w of LXI){const dd=Math.hypot(w.x-I.x,w.y-I.y);if(dd<bd){bd=dd;bw=w}}
 if(bw&&(!a||(a.kind!='fig'&&a.kind!='door')||bd<26))a={kind:'asst',w:bw,x:bw.x,y:bw.y-66,txt:'Bicara dengan '+bw.n};return a}}
{const i_=intAct;intAct=function(){const I=INT;if(!I||!I.d.lab)return i_();const a=nearInteract(I);if(!a)return i_();
 if(a.kind=='asst'){const w=a.w;w.talk=7;const dx=I.x-w.x,dy=I.y-w.y;w.d=Math.abs(dx)>Math.abs(dy)?(dx<0?2:3):(dy<0?1:0);w.mv=0;const ln=w.lines[w.li2++%w.lines.length];say(ln.map(s=>[w.k,s]));return}
 if(LXT[a.kind]){say([[-1,LXT[a.kind]]]);return}
 i_()}}
{const m_=drawMini;drawMini=function(){m_();const I=INT;if(!I||!I.d||!I.d.lab)return;const S=150/LW;mm.fillStyle='#7fd4ff';for(const w of LXI){mm.beginPath();mm.arc(5+w.x/T*S,22+w.y/T*S,2.3,0,7);mm.fill()}}}

// ---------- gambar perabot dalam ----------
function lxItem(f,tm){const x=f.x*T,y=f.y*T,w=(f.w||1)*T,h=(f.hh||1)*T,b=y+h;
 switch(f.t){
 case 'hood':Fr(x+1,y+6,w-2,26,'#c3ccd3');Fr(x+1,y+6,w-2,3,'#e9eef1');Fr(x+w/2-1,y+12,2,18,'#9aa6ae');Fr(x,y-40,w,46,'#d4dbe0');Fr(x,y-40,w,4,'#f2f5f7');
  Fr(x+5,y-30,w-10,30,'#1d2a33');Fr(x+6,y-29,w-12,28,'rgba(205,240,255,.6)');
  Fr(x+12,y-14,6,12,'#6ac0ff');Fr(x+22,y-10,10,8,'#e86a50');Fr(x+38,y-16,6,14,'#4ee08a');
  for(let i=0;i<4;i++){const ph=(tm*.35+i*.25)%1;cx.fillStyle=`rgba(180,255,200,${.4*(1-ph)})`;cx.beginPath();cx.arc(x+14+i*12+Math.sin(tm*2+i)*3,y-4-ph*24,3+ph*4,0,7);cx.fill()}
  Fr(x+5,y-12,w-10,2,'#8f9ba4');Fr(x+w/2-6,y-58,12,18,'#aeb8bf');break;
 case 'cab':Fr(x+2,y-30,28,58,'#e0a020');Fr(x+2,y-30,28,3,'#f6c850');Fr(x+5,y-24,10,34,'#2a3138');Fr(x+17,y-24,10,34,'#2a3138');
  [['#e86a50',-20],['#4ee08a',-8],['#6ac0ff',4]].forEach(([c,yy],i)=>{Fr(x+7,y+yy,5,8,c);Fr(x+19,y+yy+2,5,6,i%2?'#f2c230':c)});
  cx.fillStyle='#111';cx.font='bold 5px sans-serif';cx.textAlign='center';cx.fillText('FLAMMABLE',x+16,y+22);break;
 case 'incub':Fr(x+2,y-16,28,44,'#e7ecef');Fr(x+5,y-12,22,24,'#2a1408');Fr(x+6,y-11,20,22,`rgba(255,150,60,${.55+.1*Math.sin(tm*3)})`);
  for(let i=0;i<3;i++){Fr(x+9,y-7+i*7,14,3,'#f2f5f7');Fr(x+10,y-9+i*7,12,2,'#b02020')}Fr(x+6,y+16,20,7,'#0b1a10');cx.fillStyle='#50ff80';cx.font='bold 6px monospace';cx.textAlign='center';cx.fillText('37.0C',x+16,y+22);break;
 case 'cool':Fr(x+2,y-30,28,58,'#f2f5f7');Fr(x+2,y-30,28,2,'#fff');Fr(x+2,y-2,28,1,'#aab6bf');Fr(x+24,y-24,2,14,'#9aa6ae');Fr(x+24,y+2,2,14,'#9aa6ae');Fr(x+6,y-26,14,7,'#0b2230');cx.fillStyle='#6ee8ff';cx.font='bold 6px monospace';cx.textAlign='center';cx.fillText('-4C',x+13,y-20);break;
 case 'centri':Fr(x+1,y+6,30,22,'#aab6bf');Fr(x+1,y+6,30,3,'#e6edf1');Fr(x+4,y-8,24,16,'#e3e8ec');lxEll(x+16,y-8,12,4,'#c9d2d8');lxEll(x+16,y-8,8,2.5,'#7a8690');
  cx.strokeStyle='#d33';cx.lineWidth=1.5;cx.beginPath();cx.moveTo(x+16,y-8);cx.lineTo(x+16+Math.cos(tm*18)*8,y-8+Math.sin(tm*18)*2.4);cx.stroke();Fr(x+24,y+2,3,3,Math.sin(tm*5)>0?'#50ff80':'#1a5a2a');break;
 case 'cyl':[[6,'#2f8f4a'],[18,'#2b6cb0']].forEach(([a,c])=>{Fr(x+a,y-26,10,52,c);Fr(x+a+1,y-26,2,52,'rgba(255,255,255,.35)');Fr(x+a+2,y-31,6,6,'#9aa6ae');Fr(x+a,y-8,10,4,'#f2f5f7')});Fr(x+3,y-10,26,2,'#555e66');break;
 case 'sink':Fr(x+1,y+6,30,22,'#aab6bf');Fr(x+1,y+6,30,3,'#e6edf1');Fr(x+6,y+8,20,8,'#8b979f');Fr(x+15,y-4,3,12,'#c8d0d6');Fr(x+15,y-4,9,2,'#c8d0d6');{const ph=(tm*1.3)%1;if(ph<.6)Fr(x+22,y-2+ph*16,2,3,'#9fe4ff')}break;
 case 'lplant':Fr(x+9,y+12,14,14,'#c06a3a');Fr(x+9,y+12,14,3,'#e0885a');[[16,-6,9],[9,0,7],[23,0,7],[14,-12,6]].forEach(([a,bb,r])=>lxEll(x+a,y+bb+4,r,r*.7,'#3f8a2a'));lxEll(x+16,y-2,5,3,'#5aba3a');break;
 case 'island':{Fr(x+1,y,w-2,h,'#e9eff2');Fr(x+1,y,w-2,3,'#fff');Fr(x+1,y+h-3,w-2,12,'#8f9ca5');Fr(x+1,y+h+9,w-2,3,'#46525c');
  if(f.v){for(let i=0;i<Math.floor(w/22);i++){lxEll(x+14+i*22,y+12,8,3.5,'#f2f5f7');lxEll(x+14+i*22,y+11,6,2.5,i%2?'#e86a50':'#e0b040')}Fr(x+w-24,y+4,3,14,'#4a5560');Fr(x+w-26,y+2,7,3,'#6a7580')}
  else{const n=Math.floor(w/32);for(let i=0;i<n;i++){const fx=x+18+i*30,c=['#4ee08a','#6ac0ff','#e86a50','#c070ff'][(i+Math.floor(f.x))%4];
   cx.fillStyle='rgba(235,245,250,.85)';cx.beginPath();cx.moveTo(fx-2,y-8);cx.lineTo(fx+2,y-8);cx.lineTo(fx+7,y+9);cx.lineTo(fx-7,y+9);cx.fill();
   cx.fillStyle=c;cx.beginPath();cx.moveTo(fx-5,y+2);cx.lineTo(fx+5,y+2);cx.lineTo(fx+7,y+9);cx.lineTo(fx-7,y+9);cx.fill();
   const ph=(tm*.9+i*.37)%1;cx.fillStyle='rgba(255,255,255,.8)';cx.fillRect(fx-2+Math.sin(tm*4+i)*2,y+7-ph*12,2,2)}
   const bx=x+w-14;Fr(bx-3,y+6,6,5,'#555e66');const fh=6+Math.sin(tm*18)*1.5;Fr(bx-1.5,y+6-fh,3,fh,'#4aa8ff');Fr(bx-.5,y+6-fh*.6,1.5,fh*.6,'#fff')}break}
 case 'cryo':Fr(x+6,y-22,20,48,'#c9d2d8');Fr(x+8,y-22,4,48,'rgba(255,255,255,.55)');Fr(x+6,y+14,20,3,'#8f9ba4');Fr(x+8,y-27,16,6,'#9aa6ae');
  for(let i=0;i<5;i++){const ph=(tm*.5+i*.2)%1;cx.fillStyle=`rgba(230,245,255,${.55*(1-ph)})`;cx.beginPath();cx.arc(x+16+(i%2?1:-1)*ph*16,y-26+ph*50,3+ph*3,0,7);cx.fill()}break;
 case 'bin':Fr(x+9,y+6,14,20,'#c0392b');Fr(x+8,y+4,16,4,'#e0584a');cx.fillStyle='#fff';cx.font='bold 9px sans-serif';cx.textAlign='center';cx.fillText('☣',x+16,y+20);break;
 case 'ups':Fr(x+3,y-20,26,48,'#222b33');Fr(x+3,y-20,26,3,'#3d4a55');for(let i=0;i<6;i++)Fr(x+7,y-14+i*7,18,4,i<4+Math.floor((Math.sin(tm*.7)+1)*1.5)?'#50ff80':'#1a3a24');break;
 case 'desk':{Fr(x,y,w,h,'#5a6670');Fr(x,y,w,3,'#8d9aa4');Fr(x+2,y+h-2,w-4,8,'#3a444c');
  for(let i=0;i<3;i++){const mx=x+6+i*((w-12)/3);Fr(mx,y-18,24,16,'#14191e');Fr(mx+2,y-16,20,12,'#0d3b52');cx.strokeStyle='#6ee8ff';cx.lineWidth=1;cx.beginPath();for(let k=0;k<=18;k+=3)cx.lineTo(mx+3+k,y-9+Math.sin(tm*3+k*.6+i*2)*3);cx.stroke();Fr(mx+10,y-2,4,3,'#2a323a')}
  Fr(x+w/2-12,y+6,24,6,'#2a323a');break}
 case 'iv':Fr(x+15,y-34,2,58,'#aab6bf');Fr(x+9,y+22,14,3,'#6a7580');Fr(x+11,y-34,10,13,'rgba(220,240,255,.85)');Fr(x+13,y-26,6,5,'#9fe4ff');Fr(x+15.5,y-21,1,16,'rgba(200,220,230,.8)');{const ph=(tm*1.1)%1;Fr(x+15,y-18+ph*10,2,2,'#9fe4ff')}break;
 case 'vital':Fr(x+15,y-4,2,28,'#6a7580');Fr(x+9,y+22,14,3,'#6a7580');Fr(x+5,y-24,22,18,'#1a2228');Fr(x+7,y-22,18,14,'#061a10');
  cx.strokeStyle='#50ff80';cx.lineWidth=1;cx.beginPath();for(let k=0;k<=18;k++){const ph=((k+tm*14)%18);cx.lineTo(x+7+k,y-14-(ph>7&&ph<9?7:ph>9&&ph<10?-3:0))}cx.stroke();cx.fillStyle='#50ff80';cx.font='bold 5px monospace';cx.textAlign='left';cx.fillText('72',x+19,y-17);break;
 case 'medcab':Fr(x+2,y-24,28,52,'#f4f7f9');Fr(x+2,y-24,28,3,'#fff');Fr(x+5,y-18,10,36,'rgba(150,200,230,.5)');Fr(x+17,y-18,10,36,'rgba(150,200,230,.5)');Fr(x+13,y-22,6,2,'#c0392b');Fr(x+14.5,y-23.5,3,5,'#c0392b');Fr(x+7,y-10,6,6,'#f2f5f7');Fr(x+19,y-4,6,5,'#c0392b');break;
 case 'cart':Fr(x+4,y+4,24,3,'#c8d0d6');Fr(x+4,y+16,24,3,'#c8d0d6');Fr(x+5,y+4,2,20,'#8f9ba4');Fr(x+25,y+4,2,20,'#8f9ba4');lxEll(x+7,y+26,2.5,2.5,'#222');lxEll(x+25,y+26,2.5,2.5,'#222');Fr(x+8,y-2,8,6,'#f2f5f7');Fr(x+19,y,6,4,'#6ac0ff');Fr(x+9,y+9,10,7,'#e86a50');break;
 case 'file':Fr(x+3,y-22,26,50,'#7d8a94');Fr(x+3,y-22,26,3,'#aab6bf');for(let i=0;i<4;i++){Fr(x+5,y-17+i*11,22,9,'#6a7680');Fr(x+13,y-14+i*11,6,2,'#c8d0d6')}break;
 case 'desk2':Fr(x,y,w,h,'#7a5232');Fr(x,y,w,3,'#a47248');Fr(x+2,y+h-2,w-4,8,'#4a3020');Fr(x+8,y-3,16,6,'#efe6cc');Fr(x+10,y-6,14,4,'#fff6dc');Fr(x+34,y-4,12,6,'#efe6cc');
  Fr(x+w-18,y-16,2,14,'#3a3a3a');Fr(x+w-24,y-18,12,4,'#d8a020');cx.fillStyle='rgba(255,220,120,.18)';cx.beginPath();cx.ellipse(x+w-14,y+8,18,7,0,0,7);cx.fill();break;
 case 'tank':{Fr(x+3,y-28,26,58,'#33404c');Fr(x+3,y-28,26,4,'#55636e');Fr(x+3,y+26,26,4,'#55636e');cx.fillStyle='rgba(80,230,140,.78)';cx.fillRect(x+7,y-21,18,44);Fr(x+9,y-19,3,40,'rgba(255,255,255,.5)');
  lxEll(x+16,y+4+Math.sin(tm*1.6+f.x)*2,5,7,'#8a2a30');lxEll(x+16,y+1+Math.sin(tm*1.6+f.x)*2,3,3,'#c0392b');
  for(let i=0;i<3;i++){const ph=(tm*.6+i*.33+f.x*.1)%1;Fr(x+10+i*5,y+20-ph*38,2,2,'#dfffe8')}break}
 case 'shelf':Fr(x+1,y-26,30,56,'#4a5560');Fr(x+3,y-24,26,52,'#2a323a');for(let r=0;r<4;r++){const yy=y-22+r*13;Fr(x+3,yy+11,26,2,'#6a7580');for(let k=0;k<5;k++)Fr(x+5+k*5,yy+2,4,9,['#b04a3a','#3a6aa0','#c8a030','#4a8a5a','#7a5aa0'][(k+r+Math.floor(f.x))%5])}break;
 case 'bed':Fr(x+4,y-8,24,36,'#7c8890');Fr(x+6,y-6,20,32,'#f2f6f8');Fr(x+9,y-4,14,8,'#bfd8e8');Fr(x+6,y+8,20,18,'#4f9fb0');
  if(f.pat){const br=Math.sin(tm*1.5)*.6;Fr(x+10,y-5,12,8,'#e0b088');Fr(x+10,y-5,12,3,'#3a2416');Fr(x+7,y+6+br,18,10,'#7fb0c0');Fr(x+7,y+6+br,18,2,'#a8d0dc')}break;
 default:return false}
 return true}
const lxLabItem0=labItem;labItem=function(f,tm){if(!lxItem(f,tm))lxLabItem0(f,tm)};

// ---------- ruangan: lantai, dinding, cahaya ----------
function lxFloor(x,y,tm){const r=lxRoomOf(x,y),X=x*T,Y=y*T,k=(x+y)%2;
 const P=[['#dfe6ea','#d6dee3'],['#d6e8dc','#cce0d3'],['#3a4650','#34404a'],['#e8f1f7','#dde9f1'],['#b8936a','#ad8860'],['#a9bcc6','#a1b5c0']][r];
 Fr(X,Y,T,T,P[k]);
 if(r==4){Fr(X,Y+10,T,1,'rgba(60,40,20,.25)');Fr(X,Y+21,T,1,'rgba(60,40,20,.25)');Fr(X+(y%2?10:22),Y,1,10,'rgba(60,40,20,.2)')}
 else{Fr(X,Y,T,1,'rgba(0,0,0,.14)');Fr(X,Y,1,T,'rgba(0,0,0,.1)');if(r!=2)Fr(X+4,Y+3,10,2,'rgba(255,255,255,.28)')}
 if(r==2){for(let i=0;i<3;i++)for(let j=0;j<3;j++)Fr(X+6+i*9,Y+6+j*9,2,2,'rgba(0,0,0,.35)')}
 if(r==5){if(x==9)Fr(X+2,Y,3,T,'rgba(240,200,40,.5)');if(x==11)Fr(X+T-5,Y,3,T,'rgba(240,200,40,.5)');if(y%3==0&&x==10){cx.fillStyle='rgba(60,100,130,.5)';cx.font='bold 12px sans-serif';cx.textAlign='center';cx.fillText('▲',X+16,Y+22)}}
 if(r==3&&(x+y)%4==0)Fr(X+14,Y+14,4,4,'rgba(200,60,60,.25)')}
function lxWallDecor(mw,tm){
 Fr(0,-58,mw,3,'#8f9ca5');for(let x=20;x<mw;x+=96)Fr(x,-58,6,5,'#6a7580');
 Fr(84,-50,70,28,'#f4f7f8');Fr(84,-50,70,2,'#aab6bf');Fr(84,-24,70,2,'#aab6bf');cx.strokeStyle='#2a6ab0';cx.lineWidth=1;cx.beginPath();cx.moveTo(90,-42);cx.lineTo(110,-38);cx.lineTo(120,-44);cx.lineTo(146,-34);cx.stroke();cx.fillStyle='#b02020';cx.font='bold 7px sans-serif';cx.textAlign='left';cx.fillText('Lumut + Panas = X',90,-28);
 Fr(216,-48,34,24,'#f2c230');cx.fillStyle='#111';cx.font='bold 14px sans-serif';cx.textAlign='center';cx.fillText('☣',233,-29);
 lxEll(374,-38,10,10,'#eef2f4');lxEll(374,-38,8,8,'#fff');cx.strokeStyle='#222';cx.lineWidth=1;const ma=tm*.1,ha=tm*.008;cx.beginPath();cx.moveTo(374,-38);cx.lineTo(374+Math.sin(ma)*7,-38-Math.cos(ma)*7);cx.moveTo(374,-38);cx.lineTo(374+Math.sin(ha)*4,-38-Math.cos(ha)*4);cx.stroke();
 Fr(480,-50,48,30,'#e8e0c8');for(let i=0;i<6;i++)for(let j=0;j<3;j++)Fr(483+i*7,-47+j*9,6,7,['#c0392b','#2a6ab0','#4a8a5a','#c8a030'][(i+j)%4]);
 Fr(604,-46,52,18,'#1d6a3a');cx.fillStyle='#fff';cx.font='bold 8px sans-serif';cx.textAlign='center';cx.fillText('🏃 KELUAR',630,-34);
 Fr(10,-50,26,22,'#c0392b');cx.fillStyle='#fff';cx.font='bold 5px sans-serif';cx.fillText('APAR',23,-37)}
{const rooms_=ROOMS;
drawLab=function(){
 const I=INT,mw=LW*T,mh=LH*T,tm=t,sc=Math.max(1.1,Math.min(2.2,W/(13*T),H/(9*T)));
 const cl=(v,s,lo,hi)=>hi-lo<=s?(s-hi-lo)/2:Math.min(-lo,Math.max(s-hi,s/2-v));
 const ox=Math.round(cl(I.x*sc,W,-8*sc,(mw+8)*sc)),oy=Math.round(cl(I.y*sc,H,-70*sc,(mh+30)*sc));
 cx.setTransform(1,0,0,1,0,0);cx.fillStyle='#070b0e';cx.fillRect(0,0,W,H);cx.setTransform(sc,0,0,sc,ox,oy);
 for(let y=0;y<LH;y++)for(let x=0;x<LW;x++)lxFloor(x,y,tm);
 Fr(0,-60,mw,60,'#b8c4cc');Fr(0,-60,mw,8,'#4a5660');Fr(0,-14,mw,6,'#2f6f9f');Fr(0,-4,mw,4,'#46525c');
 for(let x=30;x<mw;x+=128){Fr(x,-44,52,18,'#26333d');Fr(x+3,-41,46,12,'#9fe4ff');Fr(x+3,-41,46,4,'rgba(255,255,255,.35)')}
 lxWallDecor(mw,tm);
 cx.font='bold 9px sans-serif';cx.textAlign='center';cx.fillStyle='#1d2a33';cx.fillText('LABORATORIUM WANARA',10.5*T,-20);
 rooms_.forEach(([n,x,y])=>{const wd=n.length*6.2+10;cx.fillStyle='rgba(25,45,58,.55)';cx.fillRect(x*T-wd/2,y*T-9,wd,13);cx.fillStyle='#e8f6ff';cx.font='bold 8px sans-serif';cx.fillText(n,x*T,y*T+1)});
 // cahaya langit-langit
 [[10.5,2.5,210],[4,8,150],[17,8,150],[4,14,150],[17,14,150],[10.5,12,120]].forEach(([a,b,r],i)=>{const fk=i==5?(Math.sin(tm*21)>.93?.3:1):1;const gr=cx.createRadialGradient(a*T,b*T,6,a*T,b*T,r);gr.addColorStop(0,`rgba(255,255,240,${.16*fk})`);gr.addColorStop(1,'rgba(255,255,240,0)');cx.fillStyle=gr;cx.fillRect(a*T-r,b*T-r,r*2,r*2)});
 const L=I.d.items.map(f=>({y:(f.y+(f.hh||1))*T,f:()=>labItem(f,tm)}));
 figsIn().forEach(n=>L.push({y:n.y,f:()=>{const m=CAST[n.f.id],c=STORY[storyI];ch(n.x,n.y,0,0,0,m.pal,1,0,null);cx.textAlign='center';cx.font='bold 9px sans-serif';cx.fillStyle='#123';cx.fillText(m.n,n.x,n.y-45);if(c&&c.who==n.f.id&&c.f()>=c.m)cx.fillText('📖',n.x,n.y-58+Math.sin(tm*5)*2)}}));
 const now=performance.now()/1000,dt=Math.min(.05,drawLab.l?now-drawLab.l:0);drawLab.l=now;
 for(const w of LXI){if(!sleeping)lxStep(w,dt,I.x,I.y);L.push({y:w.y,f:()=>lxDrawW(w,tm,1)})}
 L.push({y:I.y,f:()=>ch(I.x,I.y,I.dir,I.ph,I.mv,ME,1,0,sel?dmgW()[sel]:null,0,flash>.15)});
 L.sort((a,b)=>a.y-b.y).forEach(l=>l.f());
 Fr(0,mh,LDX*T,16,'#46525c');Fr((LDX+1)*T,mh,mw-(LDX+1)*T,16,'#46525c');Fr(LDX*T,mh,T,16,'#9fe4ff');
 // pendar benda bercahaya
 cx.globalCompositeOperation='lighter';
 I.d.items.forEach(f=>{const G={tank:['80,230,140',70,.2],incub:['255,150,60',50,.2],hood:['170,255,210',60,.16],term:['60,170,255',55,.18],rack:['80,255,120',55,.14],vital:['80,255,120',40,.14],desk:['60,170,255',70,.18],cryo:['170,220,255',45,.14],ups:['80,255,120',40,.1]}[f.t];if(!G)return;
  const cx_=(f.x+(f.w||1)/2)*T,cy_=(f.y+.3)*T,gr=cx.createRadialGradient(cx_,cy_,4,cx_,cy_,G[1]);gr.addColorStop(0,`rgba(${G[0]},${G[2]})`);gr.addColorStop(1,`rgba(${G[0]},0)`);cx.fillStyle=gr;cx.fillRect(cx_-G[1],cy_-G[1],G[1]*2,G[1]*2)});
 cx.globalCompositeOperation='source-over';
 cx.setTransform(1,0,0,1,0,0);const sx=ox+I.x*sc,sy=oy+(I.y-18)*sc;
 const g_=cx.createRadialGradient(sx,sy,50*sc,sx,sy,230*sc);g_.addColorStop(0,'rgba(5,12,20,0)');g_.addColorStop(1,'rgba(5,12,20,.3)');cx.fillStyle=g_;cx.fillRect(0,0,W,H);
 const a=I.nearI;if(a)pill(ox+a.x*sc,oy+a.y*sc,a.txt);
 const c=STORY[storyI];cx.textAlign='center';cx.font='bold 13px sans-serif';cx.fillStyle='rgba(0,0,0,.7)';cx.fillRect(W*.2,H-42,W*.6,28);cx.fillStyle='#e8f6ff';cx.fillText(c?'📖 '+c.g:'🧪 Laboratorium Wanara',W/2,H-23,W*.58)}}

})();
// ================= PETA BUKU PERKAMEN =================
(()=>{
const W=960,H=640,INK='#6e5434',SERIF="Georgia,'Palatino Linotype',serif";
const layer=document.createElement('canvas'),base=document.createElement('canvas'),paper=document.createElement('canvas');
base.width=paper.width=W;base.height=paper.height=H;
let layerAt=0,baseKey='';
const rnd=(a,b)=>{const s=Math.sin(a*127.1+b*311.7)*43758.5;return s-Math.floor(s)};
// kertas: warna dasar, bintik, pinggiran gosong
(()=>{const c=paper.getContext('2d');c.fillStyle='#e6d6b0';c.fillRect(0,0,W,H);
 for(let i=0;i<2600;i++){c.fillStyle=rnd(i,1)<.5?'rgba(120,88,48,.09)':'rgba(255,248,224,.22)';c.fillRect(rnd(i,2)*W,rnd(i,3)*H,1+rnd(i,4)*2,1+rnd(i,5)*2)}
 const v=c.createRadialGradient(W/2,H/2,H*.35,W/2,H/2,W*.62);v.addColorStop(0,'rgba(120,84,40,0)');v.addColorStop(1,'rgba(120,84,40,.32)');c.fillStyle=v;c.fillRect(0,0,W,H)})();
function buildLayer(){layer.width=layer.height=N;const c=layer.getContext('2d'),im=c.createImageData(N,N),d=im.data;
 for(let y=0;y<N;y++)for(let x=0;x<N;x++){const i=y*N+x;if(!ex[i])continue;const b=bm[i];
  const hex=g[i]==2&&b?BMC[b]:MC[g[i]];let col=[1,3,5].map(n=>parseInt(hex.slice(n,n+2),16));
  const patch=rnd(x>>3,y>>3),v=patch<.3?-9:patch>.72?11:0,shore=g[i]==0&&(g[i+1]||g[i-1]||g[i+N]||g[i-N]),fog=!ex[i+2]||!ex[i-2]||!ex[i+2*N]||!ex[i-2*N];
  if(shore)col=[92,150,205];else col=col.map(n=>n+v);
  if(fog&&rnd(x,y)<.7)col=[232,214,164];
  const q=i*4;d[q]=col[0];d[q+1]=col[1];d[q+2]=col[2];d[q+3]=255}
 c.putImageData(im,0,0)}
const lo=document.createElement('canvas');lo.width=W/2;lo.height=H/2;
function sprite(c,type,x,y,r){x|=0;y|=0;const R=(col,a,b,w,h)=>{c.fillStyle=col;c.fillRect(x+a,y+b,w,h)};
 if(type=='tree'){R('#0003',-4,3,10,2);R('#6b4524',-1,1,2,4);R('#1f5a1b',-4,-4,9,6);R('#1f5a1b',-2,-7,5,11);R('#3f8f2c',-3,-5,6,5);R('#6fb54a',-2,-5,2,2)}
 else if(type=='pine'){R('#6b4524',-1,2,2,3);for(let i=0;i<4;i++)R(i%2?'#2c5a34':'#1f3a26',-i-1,-7+i*3,i*2+3,3);R('#e8f4ee',-1,-7,2,2)}
 else if(type=='rock'){R('#0003',-5,3,12,2);R('#6c6c74',-5,-1,11,5);R('#8a8a90',-3,-4,7,5);R('#d4d6d2',-2,-4,3,2)}
 else if(type=='house'){const roof=r<.5?'#8a5030':'#a8432f';R('#0003',-6,5,14,2);R('#f4ead0',-5,-1,11,7);for(let i=0;i<5;i++)R(i<1?'#c98a50':roof,-2-i,-7+i*1.5|0,5+i*2,2);R('#5a3418',-1,2,3,4);R('#4c8fb0',-4,1,2,2);R('#4c8fb0',3,1,2,2)}
 else if(type=='field'){R('#a8822c',-8,-6,17,13);R('#f0c83c',-7,-5,15,11);for(let i=-3;i<6;i+=3)R('#c99a2a',-7,i,15,1)}
 else if(type=='flower'){R(r<.5?'#fff6e0':'#f08a3c',0,0,2,2)}
 else{R('#5f9a34',-2,0,1,2);R('#5f9a34',0,-1,1,3);R('#5f9a34',2,0,1,2)}}
function buildBase(){const c=base.getContext('2d'),q=lo.getContext('2d'),z=MZ.z,u=H/N*z/2,tx=MZ.tx/2,ty=MZ.ty/2,w=W/2,h=H/2;
 q.imageSmoothingEnabled=false;q.fillStyle='#e8d6a4';q.fillRect(0,0,w,h);q.drawImage(layer,tx,ty,N*u,N*u);
 const step=Math.max(1,Math.round(10/u));
 for(let y=Math.max(0,Math.floor(-ty/u/step)*step);y<Math.min(N,(h-ty)/u+step);y+=step)for(let x=Math.max(0,Math.floor(-tx/u/step)*step);x<Math.min(N,(w-tx)/u+step);x+=step){
  const r=rnd(x,y),ax=Math.min(N-1,x+(r*step|0)),ay=Math.min(N-1,y+(rnd(y,x)*step|0)),i=ay*N+ax;if(!ex[i])continue;
  const k=o[i],px=tx+(ax+.5)*u,py=ty+(ay+.5)*u,cold=bm[i]==1||bm[i]==4;
  if(g[i]==0){if(r<.15){q.fillStyle='#7fb0e0';q.fillRect(px|0,py|0,5,1)}continue}
  const type=k>=7&&k<=15?'house':k==2||k==3?'rock':k==1?(cold?'pine':'tree'):r<.04&&!cold&&bm[i]!=2&&g[i]==2?'field':r<.11?'flower':r<.28&&g[i]==2?'grass':0;
  if(type)sprite(q,type,px,py,rnd(ax,ay))}
 const big=(x,y)=>{if(x>=0&&y>=0&&x<N&&y<N&&ex[(y|0)*N+(x|0)])sprite(q,'house',tx+x*u,ty+y*u,rnd(x,y))};
 HS.forEach(s=>{if(s.door)big(s.door.x/T,s.door.y/T-1)});VIL.forEach(v=>{if(v.hut>=0)big(v.hut%N+.5,(v.hut/N|0)+.5)});big(HOME.x/T,HOME.y/T-1);
 c.imageSmoothingEnabled=false;c.drawImage(lo,0,0,W,H)}
function tag(c,text,x,y,size,dim){c.font='italic '+size+'px '+SERIF;const w=c.measureText(text).width+18,h=size+9;
 c.fillStyle='rgba(246,236,208,'+(dim?.55:.92)+')';c.beginPath();c.roundRect(x-w/2,y-h/2,w,h,h/2);c.fill();
 c.fillStyle=dim?'#8d7a5a':'#3f2d18';c.fillText(text,x,y+1)}
function badge(c,e,x,y,ring){c.fillStyle='#3d2c1c';c.strokeStyle=ring||'#f3e6c4';c.lineWidth=2;c.beginPath();c.arc(x,y,11,0,7);c.fill();c.stroke();c.font='12px sans-serif';c.fillStyle='#fff';c.fillText(e,x,y+1)}
drawBig=function(){const cv=$('bmv');if(!cv)return;const c=cv.getContext('2d'),kb=H/N;
 const clamp=()=>{MZ.z=Math.max(1,Math.min(12,MZ.z));const s=H*MZ.z,f=(v,view)=>s<view?(view-s)/2:Math.min(0,Math.max(view-s,v));MZ.tx=f(MZ.tx,W);MZ.ty=f(MZ.ty,H)};
 if(MZ.c!==cv){MZ.c=cv;MZ.z=3.2;MZ.tx=W/2-p.x/T*kb*MZ.z;MZ.ty=H/2-p.y/T*kb*MZ.z;MZ.drag=null;layerAt=0;baseKey='';cv.style.touchAction='none';cv.style.cursor='grab';
  const at=e=>{const r=cv.getBoundingClientRect();return[(e.clientX-r.left)*W/r.width,(e.clientY-r.top)*H/r.height]};
  cv.addEventListener('wheel',e=>{e.preventDefault();const[mx,my]=at(e),old=MZ.z;MZ.z=Math.max(1,Math.min(12,old*Math.exp(-e.deltaY*(e.deltaMode==1?.05:.0016))));const f=MZ.z/old;MZ.tx=mx-(mx-MZ.tx)*f;MZ.ty=my-(my-MZ.ty)*f;drawBig()},{passive:false});
  cv.addEventListener('pointerdown',e=>{const[x,y]=at(e);MZ.drag={x:x-MZ.tx,y:y-MZ.ty};cv.setPointerCapture(e.pointerId);cv.style.cursor='grabbing'});
  cv.addEventListener('pointermove',e=>{if(!MZ.drag)return;const[x,y]=at(e);MZ.tx=x-MZ.drag.x;MZ.ty=y-MZ.drag.y;drawBig()});
  const up=()=>{MZ.drag=null;cv.style.cursor='grab'};cv.addEventListener('pointerup',up);cv.addEventListener('pointercancel',up);
  cv.addEventListener('dblclick',()=>{MZ.z=1;drawBig()})}
 clamp();const now=performance.now();
 if(!layerAt){buildLayer();layerAt=now;baseKey=''}
 const key=[MZ.z,MZ.tx|0,MZ.ty|0].join();if(key!=baseKey){buildBase();baseKey=key}
 c.drawImage(base,0,0);c.save();c.textAlign='center';c.textBaseline='middle';
 const z=MZ.z,X=x=>MZ.tx+x*kb*z,Y=y=>MZ.ty+y*kb*z,seen=(x,y)=>x>=0&&y>=0&&x<N&&y<N&&ex[Math.floor(y)*N+Math.floor(x)];
 // nama wilayah
 [[1,0,-1],[2,1,0],[3,-1,0],[4,0,1]].forEach(([b,ax,ay])=>{const x=C+ax*50,y=C+ay*50;tag(c,BMN[b],X(x),Y(y),17,!seen(x,y))});
 const spots=[['🏠','Markas',HOME.x/T,HOME.y/T],['🏭','Stasiun Wanara',SX,SY],['🕳','Lubang Bor',CRX,CRY],['🚢','Bangkai Kapal',WRX,WRY],['🗼','Pos Pantau',POSX,POSY],['📦','Dermaga Timur',DMX,DMY],['🍄','Rawa Jamur',RNX,RNY]];
 if(ISL.ok&&v14Known()){const x=(DK.wx+2),y=DMY+.5;c.setLineDash([7,6]);c.strokeStyle='#8a3b2a';c.lineWidth=2;c.beginPath();c.moveTo(X(x),Y(y));c.lineTo(X(ISL.x),Y(y));c.stroke();c.setLineDash([]);
  tag(c,'Pulau Seberang',X(I2X),Y(I2Y),16,!seen(I2X,I2Y));tag(c,Math.round(ISL.x-x)+' m berlayar',(X(x)+X(ISL.x))/2,Y(y)+16,12)}
 SITES.forEach(s=>{if(!s.st&&s.found)badge(c,'❗',X(s.cx/T),Y(s.cy/T),'#c9472f')});
 spots.forEach(([e,n,x,y],i)=>{if(i&&!seen(x,y))return;if(i)badge(c,e,X(x),Y(y));if(z>=2)tag(c,n,X(x),Y(y)+25,14)});
 const E_=window.EXPL,list=E_?E_.list:[];let found=0;list.forEach(s=>{if(E_.ds(s).d)found++;const m=E_.mark(s);if(!m)return;badge(c,m.e,X(m.x),Y(m.y),E_.col[m.st]);if(z>=3&&(m.st=='new'||m.st=='done'))tag(c,s.n,X(m.x),Y(m.y)+25,13,m.st=='done')});
 const tr=E_&&E_.trk&&list.find(q=>q.id==E_.trk);if(tr){c.strokeStyle='#b8321f';c.lineWidth=2.5;c.beginPath();c.arc(X(tr.tx+.5),Y(tr.ty+.5),17,0,7);c.stroke()}
 if(NAV.on&&NAV.t)badge(c,'⭐',X(NAV.t.x/T),Y(NAV.t.y/T),'#e3a92c');
 // penanda pemain: medali potret + arah
 const px=X(p.x/T),py=Y(p.y/T);c.save();c.translate(px,py);c.rotate([Math.PI/2,-Math.PI/2,Math.PI,0][p.d]);c.fillStyle='#fffaf0';c.strokeStyle=INK;c.lineWidth=1.5;c.beginPath();c.moveTo(29,0);c.lineTo(19,-8);c.lineTo(19,8);c.closePath();c.fill();c.stroke();c.restore();
 const dot=(col,x,y,r,a=0,b=7)=>{c.fillStyle=col;c.beginPath();c.arc(px+x,py+y,r,a,b);c.fill()};
 dot('#f6ead0',0,0,19);dot('#8e3024',0,0,16);dot('#e7b98a',0,-1,8);dot('#3a2618',0,-3,9,Math.PI,2*Math.PI);dot('#4d6b3a',0,16,9,Math.PI,2*Math.PI);
 // kompas, zoom, hitungan lokasi
 tag(c,'Lokasi ditemukan '+found+' / '+list.length,W/2,H-42,15);tag(c,'Zoom '+z.toFixed(1)+'x',W-140,H-42,13);
 c.restore()};
NP.mp=()=>'<div class="book"><header><h3>Pulau Rimba</h3><button class="x" onclick="panel(null)" aria-label="Tutup peta">✕</button></header>'
 +'<div class="paper"><div class="pg"><canvas id="bmv" width="'+W+'" height="'+H+'"></canvas><div class="zm"><button onclick="mapCtl(1.4)" aria-label="Perbesar">+</button><button onclick="mapCtl(1/1.4)" aria-label="Perkecil">−</button><button onclick="mapCtl(0)" aria-label="Ke posisiku">◎</button></div></div><i></i><i></i><i></i><i></i><u class="lipat"></u></div></div>';
(()=>{const w=264,h=180,cv=document.createElement('canvas');cv.width=w;cv.height=h;const c=cv.getContext('2d');
 const step=(i,s)=>Math.round(rnd(i>>3,s)*2+rnd(i>>1,s+9))+(rnd(i>>4,s+3)>.82?2:0);
 const inside=(x,y)=>x>=step(y,1)&&x<w-step(y,2)&&y>=step(x,3)&&y<h-step(x,4)&&(w-x)+(h-y)>22;
 for(let y=0;y<h;y++)for(let x=0;x<w;x++){if(!inside(x,y))continue;const edge=!inside(x-1,y)||!inside(x+1,y)||!inside(x,y-1)||!inside(x,y+1),near=!inside(x-3,y)||!inside(x+3,y)||!inside(x,y-3)||!inside(x,y+3),r=rnd(x,y);
  c.fillStyle=edge?'#8a5a2c':near?(r<.5?'#d2b374':'#e0c27a'):r<.04?'#e0c890':r>.97?'#f8ecc8':'#efdcaa';c.fillRect(x,y,1,1)}
 // sudut kertas melipat
 for(let i=0;i<22;i++){c.fillStyle='#c9a866';c.fillRect(w-22,h-22+i,22-i,1);c.fillStyle='#8a5a2c';c.fillRect(w-i-1,h-22+i,1,1);c.fillRect(w-22,h-22+i,1,1)}c.fillRect(w-22,h-22,22,1);
 document.documentElement.style.setProperty('--kertas','url('+cv.toDataURL()+')')})();
window.mapCtl=f=>{const old=MZ.z,k=H/N;if(!f){MZ.z=3.2;MZ.tx=W/2-p.x/T*k*3.2;MZ.ty=H/2-p.y/T*k*3.2}else{MZ.z=Math.max(1,Math.min(12,old*f));const q=MZ.z/old;MZ.tx=W/2-(W/2-MZ.tx)*q;MZ.ty=H/2-(H/2-MZ.ty)*q}drawBig()};
const dim=document.createElement('div');dim.id='mapdim';dim.onclick=()=>panel(null);document.body.appendChild(dim);
const pnMap=panel;panel=function(m){document.body.classList.toggle('mapo',m==='mp');if(m==='mp')MZ.c=null;
 try{return pnMap.apply(this,arguments)}catch(e){console.error('panel',e)}};
const draw_=drawBig;drawBig=function(){try{draw_()}catch(e){console.error('peta',e)}};
})();


// ---- kertas lepas: judul di peta, lipatan yang membengkokkan gambar, gulungan ----
(()=>{const W=960,H=640,mk=(w,h)=>{const a=document.createElement('canvas');a.width=w;a.height=h;return a};
const rnd=(a,b)=>{const s=Math.sin(a*127.1+b*311.7)*43758.5;return s-Math.floor(s)};
const mask=mk(240,160),edge=mk(240,160),flat=mk(W,H),m=mask.getContext('2d'),e=edge.getContext('2d');
const cut=(i,s)=>Math.round(rnd(i>>3,s)*2+rnd(i>>1,s+9))+(rnd(i>>4,s+3)>.82?2:0);
const inside=(x,y)=>x>=cut(y,1)&&x<240-cut(y,2)&&y>=cut(x,3)&&y<160-cut(x,4);
for(let y=0;y<160;y++)for(let x=0;x<240;x++){if(!inside(x,y))continue;m.fillRect(x,y,1,1);
 let d=1;while(d<5&&inside(x-d,y)&&inside(x+d,y)&&inside(x,y-d)&&inside(x,y+d))d++;
 if(d<5){e.fillStyle=d==1?'#5a3a1c':d==2?'#8a5a2c':d==3?'#e0c27a':rnd(x,y)<.5?'#e8d6a4':'rgba(224,194,122,.5)';e.fillRect(x,y,1,1)}}
// tinggi lipatan: tiga panel zig-zag
const off=x=>{const k=Math.min(2,x/320|0),f=(x-k*320)/320;return (k%2?-10+20*f:10-20*f)};
function fold(cv){const f=flat.getContext('2d'),c=cv.getContext('2d');
 f.globalCompositeOperation='source-over';f.clearRect(0,0,W,H);f.drawImage(cv,0,0);f.imageSmoothingEnabled=false;
 f.globalCompositeOperation='destination-in';f.drawImage(mask,0,0,W,H);f.globalCompositeOperation='source-over';f.drawImage(edge,0,0,W,H);
 // judul tertulis di peta
 f.textAlign='center';f.textBaseline='middle';f.font='bold italic 34px Georgia,serif';f.lineJoin='round';f.lineWidth=8;f.strokeStyle='#f2e2b4';f.strokeText('Pulau Rimba',W/2,48);f.fillStyle='#4a2c14';f.fillText('Pulau Rimba',W/2,48);
 f.fillStyle='#8a5a2c';f.fillRect(W/2-90,70,180,3);f.fillRect(W/2-6,67,12,9);
 // bayangan panel & garis lipat, hanya di atas kertas
 f.globalCompositeOperation='source-atop';
 const band=(x,w,col)=>{f.fillStyle=col;f.fillRect(x,0,w,H)};
 band(320,320,'rgba(60,34,10,.1)');
 for(const[x,a,b]of[[320,'rgba(255,248,215,.6)','rgba(50,28,8,.45)'],[640,'rgba(50,28,8,.45)','rgba(255,248,215,.6)']]){band(x-20,10,a.replace(/[\d.]+\)$/,'.18)'));band(x-10,10,a);band(x,4,'rgba(50,28,8,.6)');band(x+4,10,b);band(x+14,12,b.replace(/[\d.]+\)$/,'.18)'))}
 f.fillStyle='rgba(50,28,8,.28)';f.fillRect(0,H/2,W,4);f.fillStyle='rgba(255,248,215,.4)';f.fillRect(0,H/2+4,W,6);
 f.globalCompositeOperation='source-over';
 c.save();c.setTransform(1,0,0,1,0,0);c.clearRect(0,0,W,H);c.imageSmoothingEnabled=false;
 for(let x=0;x<W;x+=2)c.drawImage(flat,x,0,2,H,x,12+off(x+1),2,H-24);c.restore()}
const d0=drawBig;drawBig=function(){d0();const cv=$('bmv');if(!cv)return;try{fold(cv)}catch(err){console.error('lipatan',err)}};
const n0=NP.mp;NP.mp=()=>n0().replace(/<header>.*?<\/header>/,'<button class="balik" onclick="panel(null)"><kbd>Q</kbd> Kembali</button>').replace('<div class="paper">','<div class="paper"><b class="gulung kiri"></b><b class="gulung kanan"></b>');
})();

// ---- animasi menutup: game langsung jalan lagi, peta menggulung lalu hilang ----
(()=>{const open_=panel;let timer=0;
const beres=()=>{clearTimeout(timer);timer=0;$('pan').classList.remove('tutup');document.body.classList.remove('mptutup')};
panel=function(m){const P=$('pan');
 if(!m){if(timer)return;
  if(P.dataset.m==='mp'&&!matchMedia('(prefers-reduced-motion:reduce)').matches){
   P.dataset.m='';P.classList.add('tutup');document.body.classList.add('mptutup');
   timer=setTimeout(()=>{beres();open_(null)},750);return}}
 else if(timer)beres();
 return open_.apply(this,arguments)};
})();

// ---- layar tas: sembunyikan tombol 2D/3D dan jaga kategori aktif tetap terlihat ----
(()=>{const inv_=panel;panel=function(m){const r=inv_.apply(this,arguments);
 if(m==='i'){document.querySelectorAll('body button,body div').forEach(el=>{if(!el.closest('#pan')&&/^[^A-Za-z0-9]*(2D|3D)$/.test(el.textContent.trim()))el.classList.add('tmb23')});
  const on=$('pan').querySelector('.rail .ct.on');if(on)on.scrollIntoView({block:'nearest',inline:'nearest'})}
 return r};})();
;/* ================= MENU BUKU PIXEL ================= */
(()=>{
const f=document.createElement('link');f.rel='stylesheet';f.href='https://fonts.googleapis.com/css2?family=Pixelify+Sans:wght@400;700&display=swap';document.head.appendChild(f);
const C={k:'#3a2015',w:'#fff6dc',y:'#f2c14e',r:'#cf4033',b:'#8a5a2c',t:'#c99455',g:'#6fa84a',u:'#4a8fc0',s:'#9a9aa6'};
const A={
i:['....kkkk....','...k....k...','..kkkkkkkk..','.kbbbbbbbbk.','kbttttttttbk','kbtkkkkkktbk','kbbbbyybbbbk','kbkkkkkkkkbk','kbkttttttkbk','kbkttttttkbk','kbkkkkkkkkbk','.kkkkkkkkkk.'],
sk:['.....kk.....','.....yy.....','....kyyk....','kkkkkyykkkkk','kyyyyyyyyyyk','.kyyyyyyyyk.','..kyyyyyyk..','..kyyyyyyk..','.kyyykkyyyk.','.kyyk..kyyk.','kyk......kyk','kk........kk'],
ac:['.kkkkkkkkkk.','kkyyyyyyyykk','k.kyywyyyk.k','k.kyywyyyk.k','kkkyyyyyykkk','..kyyyyyyk..','...kyyyyk...','....kyyk....','....kyyk....','...kkkkkk...','..kbbbbbbk..','..kkkkkkkk..'],
bp:['kkkkkkkkkk..','kuuuuuuuuk..','kuwwwwwwuk..','kuwuuuuwukk.','kuwuwwuwukyk','kuwuuuuwukyk','kuwwwwwwukyk','kuuuuuuuukyk','kuwwwuuuukkk','kuuuuuuuuk..','kkkkkkkkkk..','............'],
rp:['............','.kkk....kkk.','krrrk..krrrk','krwrrkkrrrrk','krwrrrrrrrrk','krrrrrrrrrrk','.krrrrrrrrk.','..krrrrrrk..','...krrrrk...','....krrk....','.....kk.....','............'],
vl:['.....kk.....','....krrk....','...krrrrk...','..krrrrrrk..','.krrrrrrrrk.','kkkkkkkkkkkk','.ktttttttkk.','.ktuutkktk..','.ktuutkbtk..','.kttttkbtk..','.kkkkkkkkk..','............'],
dj:['...kkkkkk...','..kwwwwwwk..','.kwwwrrwwwk.','kwwwrrrwwwwk','kwwwrrwwwwwk','kwwwwkkwwwwk','kwwwwuuwwwwk','kwwwuuuwwwwk','kwwwuuwwwwwk','.kwwwwwwwwk.','..kwwwwwwk..','...kkkkkk...'],
st:['............','.kkkk..kkkk.','kwwwwkkwwwwk','kwkkwkkwkkwk','kwwwwkkwwwwk','kwkkwkkwkkwk','kwwwwkkwwwwk','kwkkwkkwkkwk','kwwwwkkwwwwk','kbbbbkkbbbbk','.kkkkkkkkkk.','............'],
sv:['kkkkkkkkkkk.','kuksssssskuk','kuksssksskuk','kuksssssskuk','kuukkkkkkuuk','kuuuuuuuuuuk','kuwwwwwwwwuk','kuwkkkkkkwuk','kuwwwwwwwwuk','kuwkkkkkkwuk','kuwwwwwwwwuk','kkkkkkkkkkkk'],
h:['...kkkkkk...','..kyyyyyyk..','.kyykkkkyyk.','.kkk....kyyk','........kyyk','......kkyyk.','.....kyykk..','.....kyyk...','.....kkkk...','.....kkkk...','.....kyyk...','.....kkkk...'],
so:['.....kk.....','....ksk..k..','...kssk...k.','kkkssskk.k.k','ksssssk.k.k.','kssssskk.k.k','kssssskk.k.k','ksssssk.k.k.','kkkssskk.k.k','...kssk...k.','....ksk..k..','.....kk.....'],
m:['............','kkk.kkkkkkkk','kyk.kwwwwwwk','kkk.kkkkkkkk','............','kkk.kkkkkkkk','kyk.kwwwwwwk','kkk.kkkkkkkk','............','kkk.kkkkkkkk','kyk.kwwwwwwk','kkk.kkkkkkkk']};
const U={},url=k=>{if(U[k])return U[k];const c=document.createElement('canvas');c.width=c.height=48;const g=c.getContext('2d');A[k].forEach((r,y)=>[...r].forEach((ch,x)=>{if(C[ch]){g.fillStyle=C[ch];g.fillRect(x*4,y*4,4,4)}}));return U[k]=c.toDataURL()};
const TAB=[['sk','Skill','Poin dan kekuatan.'],['ac','Prestasi','Capaian permainan.'],['bp','Blueprint','Resep yang terkunci.'],['rp','Reputasi','Hubungan dengan warga.'],['vl','Desa','Warga dan tugas mereka.'],['dj','Penjelajah','Lokasi, catatan, hewan buas.'],['st','Jurnal','Kisah Pulau Rimba.'],['sv','Simpan & Muat','Progres permainan.'],['h','Panduan','Cara bermain.'],['so','Suara','Suara dan musik.']];
const BOOK=new Set([...TAB.map(x=>x[0]),'ps']);
const nav=m=>'<nav class="bknav" aria-label="Halaman buku">'+TAB.map(t=>`<button class="${t[0]==m?'on':''}" title="${t[1]}" aria-label="${t[1]}" onclick="panel('${t[0]}')"><img src="${url(t[0])}" alt=""></button>`).join('')+'</nav>';
/* tekstur kertas pixel */
(()=>{const c=document.createElement('canvas');c.width=c.height=96;const g=c.getContext('2d');let s=7;const rnd=()=>(s=s*16807%2147483647)/2147483647;
 for(let i=0;i<150;i++){g.fillStyle=rnd()<.55?'rgba(150,95,40,.13)':'rgba(255,252,230,.5)';g.fillRect((rnd()*32|0)*3,(rnd()*32|0)*3,rnd()<.2?6:3,3)}
 document.documentElement.style.setProperty('--bk-tex',`url(${c.toDataURL()})`)})();
const dim=document.createElement('div');dim.id='bkdim';document.body.appendChild(dim);
/* bagi isi ke halaman kiri & kanan sama tinggi */
function split(L,R){
 [...L.childNodes].forEach(n=>{if(n.nodeType===3&&n.textContent.trim()){const s=document.createElement('span');n.replaceWith(s);s.appendChild(n)}});
 const H=L.clientHeight,units=[];
 const add=(el,shells,d)=>{
  if(d<2&&el.tagName==='DIV'&&el.children.length>1&&!el.matches('.row,.tabs,.tabs2,.have')&&el.offsetHeight>H*.5)[...el.children].forEach(c=>add(c,[...shells,el],d+1));
  else units.push({el,shells,h:el.offsetHeight+8})};
 [...L.children].forEach(c=>add(c,[],0));
 const total=units.reduce((a,u)=>a+u.h,0);let acc=0,cut=0;
 while(cut<units.length&&acc+units[cut].h/2<=total/2)acc+=units[cut++].h;
 L.textContent='';
 [[L,units.slice(0,cut)],[R,units.slice(cut)]].forEach(([page,list])=>{const made=new Map();
  list.forEach(u=>{let to=page;u.shells.forEach(s=>{if(!made.has(s)){const c=s.cloneNode(false);to.appendChild(c);made.set(s,c)}to=made.get(s)});to.appendChild(u.el)})});
}
/* game berhenti total selama buku terbuka, sama seperti saat Tas (Tab) dibuka.
   Dipasang paling luar supaya semua sistem (cerita, rumah, musuh, dll) ikut berhenti. */
try{PZ.add('st');
 const updBook=update;
 update=function(dt){if(started&&!p.dead&&BOOK.has($('pan').dataset.m)){audioTick(dt,1);return}updBook(dt)};
}catch(e){console.error('Jeda buku gagal dipasang',e)}
let fromPs=0,back=null,cur=null;
const shell=t=>`<section class="bkpg l"><header><img src="${url(t[0])}" alt=""><h2>${t[1]}</h2></header><div class="bkc"></div></section><section class="bkpg r"><header><p>${t[2]}</p><div class="bks"><span>Level ${plv}</span><span>Koin ${inv.coin|0}</span></div></header><div class="bkc"></div></section>`;
/* ===== animasi sampul & lembaran (hanya transform + opacity agar mulus) ===== */
let FX=null,FXMODE='';
function fxClear(){if(FX){FX.remove();FX=null}FXMODE='';$('pan').classList.remove('turning','opening')}
const ease=p=>p<.5?4*p*p*p:1-Math.pow(-2*p+2,3)/2,K=(n,fn)=>Array.from({length:n+1},(_,i)=>fn(i/n));
function el(c,parent,css){const e=document.createElement('div');e.className=c;if(css)e.style.cssText=css;parent.appendChild(e);return e}
/* salinan halaman berikut isinya (teks, gambar canvas, posisi scroll) */
function snap(sel){const src=$('pan').querySelector(':scope>'+sel);if(!src)return null;
 const c=src.cloneNode(true);c.querySelectorAll('[id]').forEach(e=>e.removeAttribute('id'));
 const cv=src.querySelectorAll('canvas');c.querySelectorAll('canvas').forEach((e,i)=>e.getContext('2d').drawImage(cv[i],0,0));
 const sb=src.querySelector('.bkc');c._scroll=sb?sb.scrollTop:0;return c}
const snapBoth=()=>({l:snap('.bkpg.l'),r:snap('.bkpg.r')});
function place(page,parent,x,y,w,h){const c=page.cloneNode(true);
 c.querySelectorAll('canvas').forEach((e,i)=>e.getContext('2d').drawImage(page.querySelectorAll('canvas')[i],0,0));
 c.style.cssText+=`;position:absolute;left:${x}px;top:${y}px;width:${w}px;height:${h}px;margin:0;box-sizing:border-box`;
 parent.appendChild(c);const sb=c.querySelector('.bkc');if(sb)sb.scrollTop=page._scroll||0;return c}
/* satu lembar = 10 irisan bersambung; tiap irisan membawa potongan teksnya sendiri.
   dir 1: dari kanan ke kiri, dir -1: dari kiri ke kanan */
function leaf(stage,w,h,top,delay,dur,dir,front,back,hideBefore,N=10,z0=.5,z1=.5){
 const sw=w/N,t={duration:dur,delay,fill:'both'};let parent=stage,root;
 for(let i=0;i<N;i++){const left=dir>0?(i?sw:0):-sw;
  const s=el('bkst'+(i===N-1?' bktip':''),parent,`width:${sw}px;left:${left}px;transform-origin:${dir>0?0:100}% 50%;`+(i?'top:0;height:100%':`top:${top}px;height:${h}px`));
  for(const side of ['bkfr','bkbk']){const f=el('bkf '+side,s),page=side==='bkfr'?front:back;
   /* potongan halaman yang menempel pada irisan ini */
   const x=-((side==='bkfr')===(dir>0)?i:N-1-i)*sw;
   place(page,f,x,0,w,h);
   el('bksh',f).animate(K(20,p=>({opacity:Math.sin(Math.PI*ease(p))*(side==='bkfr'?.22:.16)*(.4+.6*i/N)})),t)}
  s.animate(K(40,p=>{const e=ease(p),bend=Math.sin(Math.PI*e)*49.5/(N-1);
   return{transform:i?`rotateY(${dir*bend}deg)`:`translateZ(${z0+(z1-z0)*e}px) rotateY(${-dir*180*e}deg)`}}),t);
  if(!i)root=s;parent=s}
 if(hideBefore)root.animate([{opacity:0},{opacity:0}],{duration:hideBefore===true?delay:hideBefore,fill:'none'});
}
/* halaman judul yang tampak sesaat setelah sampul dibuka */
function titlePage(model){const c=model.cloneNode(false);c._scroll=0;
 c.innerHTML='<div class="bktitle"><h2>Rimba Bertahan</h2><p>Buku catatan penyintas</p></div>';return c}
/* isi halaman yang hanya dilewati: dibuat tersembunyi, dipotret, lalu dibuang */
function preview(m){const P=$('pan'),t=TAB.find(x=>x[0]===m),tmp=el('',P,'visibility:hidden');
 try{tmp.innerHTML=shell(t);
  ['l','r'].forEach(k=>{const real=P.querySelector(':scope>.bkpg.'+k),pg=tmp.querySelector('.bkpg.'+k);
   pg.style.cssText=real.style.cssText+`;position:absolute;left:${real.offsetLeft}px;top:${real.offsetTop}px;width:${real.offsetWidth}px;height:${real.offsetHeight}px;box-sizing:border-box`});
  const [L,R]=tmp.querySelectorAll('.bkc');
  try{L.innerHTML=sH(m==='h'?guideHTML():NP[m]());
   L.querySelectorAll(':scope>.hd,:scope>h3').forEach(e=>e.remove());
   L.querySelectorAll('button[onclick="panel(null)"]').forEach(b=>{if(/^\W*Tutup$/.test(b.textContent.trim()))b.remove()});
   split(L,R)}catch(e){console.warn('pratinjau halaman',m,e)}
  const copy=k=>{const c=tmp.querySelector('.bkpg.'+k).cloneNode(true);c.querySelectorAll('[id]').forEach(e=>e.removeAttribute('id'));c._scroll=0;return c};
  return{l:copy('l'),r:copy('r')}}finally{tmp.remove()}}
function fxStart(dir,open,old,skipped=[]){
 fxClear();if(matchMedia('(prefers-reduced-motion:reduce)').matches||innerWidth<=700)return;
 const P=$('pan'),r=P.getBoundingClientRect(),pg=P.querySelector(':scope>.bkpg.r').getBoundingClientRect();
 const half=r.width/2,cx=r.left+half,w=pg.right-cx,h=pg.height,top=pg.top-r.top;
 const now=snapBoth();if(!open&&(!old||!old.l||!old.r))return;
 /* FX diletakkan di dalam #pan supaya salinan teks memakai gaya yang sama persis */
 FX=el('',P,`left:${half-P.clientLeft}px;top:${-P.clientTop}px;height:${r.height}px`);FX.id='bkfx';
 const fx=FX;let total;
 if(open){
  /* buka langsung ke menu ke-sekian (shortcut): halaman sebelumnya ikut dibalik sekilas */
  const seq=[{r:titlePage(now.r)},...skipped.map(preview),now],n=seq.length-1;
  const dur=n>1?500:820,gap=n>1?Math.min(90,360/(n-1)):0,strips=n>3?5:n>1?7:10;
  FXMODE='opening';total=940+gap*(n-1)+dur;
  const stage=el('bkstage',el('bk3d',FX));
  const base=el('bkbase',stage,`width:${half}px`);place(now.r,base,-4,top-4,w,h);
  /* selama sampul membuka, yang tampak hanya lembar judul; isi menu baru terlihat saat lembar itu dibalik */
  const first=place(titlePage(now.r),base,-4,top-4,w,h);first.style.opacity=0;
  first.animate([{opacity:1},{opacity:1}],{duration:940});
  const cover=el('bkcover',stage,`width:${half}px`);el('bkface front',cover);
  el('bkpaper',el('bkface inside',cover),`right:0;top:${top-4}px;width:${w-4}px;height:${h}px;box-shadow:${now.l.style.getPropertyValue('--stack')}`);
  cover.animate(K(40,p=>({transform:`translateZ(2px) rotateY(${-180*ease(p)}deg)`})),{duration:760,delay:180,fill:'both'});
  stage.animate(K(40,p=>({transform:`translateX(${-half/2*(1-ease(p))}px)`})),{duration:760,delay:180,fill:'both'});
  FX.animate([{opacity:0},{opacity:1}],{duration:180,fill:'backwards'});
  const flat=el('bkflat',el('bk3d',FX));
  for(let j=0;j<n;j++)leaf(flat,w,h,top,940+j*gap,dur,1,seq[j].r,seq[j+1].l,940,strips,(n-j)*.7,(j+1)*.7);
 }else{
  /* urutan bentangan: halaman asal, semua yang dilewati, lalu tujuan */
  const seq=[old,...skipped.map(preview),now],n=seq.length-1;
  const dur=n>1?560:900,gap=n>1?Math.min(110,520/(n-1)):0,strips=n>3?5:n>1?7:10;
  FXMODE='turning';total=dur+gap*(n-1);
  /* halaman lama di sisi seberang tetap terlihat sampai tertutup lembaran */
  if(dir>0)place(old.l,FX,-w,top,w,h);else place(old.r,FX,0,top,w,h);
  el('bkcast',FX,`left:${dir>0?0:-w}px;top:${top}px;width:${w}px;height:${h}px;transform-origin:${dir>0?0:100}% 50%;${dir<0?'background:linear-gradient(270deg,#2b160a99,#0000)':''}`)
   .animate(K(30,p=>({opacity:Math.sin(Math.PI*ease(p))*.5,transform:`scaleX(${1-.6*ease(p)})`})),{duration:total,fill:'both'});
  const flat=el('bkflat',el('bk3d',FX));
  for(let j=0;j<n;j++){const from=seq[j],to=seq[j+1];
   leaf(flat,w,h,top,j*gap,dur,dir,dir>0?from.r:from.l,dir>0?to.l:to.r,false,strips,(n-j)*.7,(j+1)*.7)}
 }
 P.classList.add(FXMODE);
 setTimeout(()=>{if(FX!==fx)return;P.classList.remove('turning','opening');SHOWN=TARGET;applyStack(SHOWN);
  if(FXMODE==='turning')return fxClear();
  FXMODE='';fx.animate([{opacity:1},{opacity:0}],{duration:160,fill:'forwards'}).onfinish=()=>{if(FX===fx)fxClear()}},total);
}
/* n lapisan kertas; arah -1 = kiri, 1 = kanan */
const stack=(n,d)=>Array.from({length:n},(_,i)=>`${d*(2*i+1)}px ${Math.ceil((i+1)*.8)}px 0 #fff1c9,${d*(2*i+2)}px ${Math.ceil((i+1)*.8)}px 0 ${i===n-1?'#3a2010':'#a57a45'}`).join(',');
let SHOWN=-1,TARGET=0;
function applyStack(i){const P=$('pan'),L=P.querySelector('.bkpg.l'),R=P.querySelector('.bkpg.r');if(!L||!R)return;
 const n=(P.querySelectorAll('.bknav button').length)||10,nl=i+1,nr=i<0?n+1:n-i;
 L.style.setProperty('--stack',nl?stack(nl,-1):'0 0 #0000');R.style.setProperty('--stack',stack(nr,1));P.style.setProperty('--tr',nr*2+'px')}
const prev=panel;
panel=function(m){
 const P=$('pan'),was=P.classList.contains('bk')&&!!P.dataset.m;
 if(m==='m')m=was?null:'sk';
 const sc=was&&P.dataset.m===m?[...P.querySelectorAll('.bkc')].map(e=>e.scrollTop):[];
 const same=was&&P.dataset.m===m,old=was&&!same?snapBoth():null;
 const keep=same?FX:null;if(keep)keep.remove();else fxClear();
 const r=prev.call(this,m);
 const on=!!m&&BOOK.has(m)&&P.dataset.m===m;
 document.body.classList.toggle('bkon',on);
 if(!on){P.classList.remove('bk');fxClear();return r}
 const from=was?cur:null;
 const t=TAB.find(x=>x[0]==m)||['sk','Jeda','Game berhenti.'];
 P.querySelectorAll(':scope>.hd,:scope>h3').forEach(e=>{const h=e.matches('h3')?e:e.querySelector('h3');if(h)h.remove();e.matches('.hd')&&e.remove()});
 const src=[...P.childNodes];P.textContent='';P.className='pn bk';
 if(m==='ps'){fromPs=1}else if(!was){fromPs=0}
 /* lepas tombol gerak supaya karakter tidak jalan sendiri setelah buku ditutup */
 if(!was&&typeof keys!=='undefined')for(const k in keys)keys[k]=0;
 if(!was){back=null;cur=m}else if(cur!==m){back=cur;cur=m}
 P.insertAdjacentHTML('beforeend',shell(t)+`<button class="bkx" aria-label="Tutup" onclick="panel(null)">✕</button>`+nav(m));
 const [L,R]=P.querySelectorAll('.bkc');src.forEach(n=>L.appendChild(n));
 L.querySelectorAll('button[onclick="panel(null)"]').forEach(b=>{if(/^\W*Tutup$/.test(b.textContent.trim()))b.remove()});
 L.querySelectorAll('.nv button').forEach(b=>{if(/Kembali/.test(b.textContent)&&gpi===0)b.setAttribute('onclick',back?`panel('${back}')`:'panel(null)')});
 if(fromPs&&m!=='ps')L.insertAdjacentHTML('afterbegin','<button class="bkback" onclick="panel(\'ps\')">◀ Kembali ke Jeda</button>');
 split(L,R);
 TARGET=Math.max(0,TAB.findIndex(x=>x[0]===m));if(!was)SHOWN=-1;applyStack(SHOWN);
 if(keep){P.appendChild(keep);if(FXMODE)P.classList.add(FXMODE)}
 if(!was)fxStart(1,true,null,TAB.slice(0,Math.max(0,TAB.findIndex(x=>x[0]===m))).map(x=>x[0]));else if(from!==m){const at=k=>TAB.findIndex(x=>x[0]===k);const i=at(from),j=at(m),step=j<i?-1:1,mid=[];
  if(i>=0&&j>=0)for(let k=i+step;k!==j;k+=step)mid.push(TAB[k][0]);
  fxStart(j<i?-1:1,false,old,mid)}
 if(!FXMODE){SHOWN=TARGET;applyStack(SHOWN)}
 L.scrollTop=sc[0]||0;R.scrollTop=sc[1]||0;return r};
})();

// ---------- kotak percakapan gaya visual novel + potret berekspresi ----------
(()=>{
const css=document.createElement('style');
css.textContent=`@import url('https://fonts.googleapis.com/css2?family=Pixelify+Sans:wght@500;700&display=swap');
#dlg{overflow:visible!important;background:none!important;backdrop-filter:none!important;border:4px solid transparent!important;box-shadow:none!important;padding:30px 26px 14px!important;font-family:'Pixelify Sans',monospace}
#dpc{display:none!important}
#dlg::before{content:'';position:absolute;inset:-4px;z-index:-1;background:#43546f;border:4px solid #2b2024;border-radius:14px;box-shadow:inset 0 0 0 4px #e8cfa6,0 10px 30px #0008}
#dlg #dpx{position:absolute;z-index:-2;left:0;bottom:10px;width:auto!important;height:min(580px,calc(100vh - 50px))!important;aspect-ratio:112/184;background:none!important;border:0!important;border-radius:0!important;box-shadow:none!important;image-rendering:pixelated!important;pointer-events:none}
#dlg .nm{position:absolute;left:14px;top:-22px;z-index:2;min-width:130px;text-align:center;padding:5px 18px;background:#43546f;color:#fff4dc;border:3px solid #e8cfa6;border-radius:12px;box-shadow:0 0 0 3px #2b2024;font:700 19px 'Pixelify Sans',monospace}
#dlg .tt{font:500 20px/1.5 'Pixelify Sans',monospace;color:#fff7e6;min-height:62px}
#dlg .nx{color:#fff4dc}#dlg .ch button{font-family:'Pixelify Sans',monospace;color:#fff4dc}
@media(max-width:700px){#dlg .tt{font-size:16px}#dlg #dpx{height:min(440px,calc(100vh - 60px))!important}}`;
document.head.appendChild(css);

const cv=document.createElement('canvas');cv.id='dpx';cv.width=112;cv.height=184;$('dlg').appendChild(cv);
const g=cv.getContext('2d'),INK='#2b1a1c';
// bentuk piksel tajam (tanpa anti-alias)
const R=(c,x,y,w=1,h=1)=>{g.fillStyle=c;g.fillRect(Math.round(x),Math.round(y),w,h)};
const E=(c,x,y,rx,ry)=>{for(let j=Math.floor(y-ry);j<=y+ry;j++){const d=1-((j+.5-y)/ry)**2;if(d>0){const w=rx*Math.sqrt(d);R(c,x-w,j,Math.round(w*2),1)}}};
const P=(c,p)=>{const ys=p.map(q=>q[1]);for(let y=Math.min(...ys);y<Math.max(...ys);y++){const X=[];p.forEach(([a,b],i)=>{const[c2,d]=p[(i+1)%p.length];if((b<=y+.5)!=(d<=y+.5))X.push(a+(y+.5-b)/(d-b)*(c2-a))});X.sort((a,b)=>a-b);for(let i=0;i<X.length;i+=2)R(c,X[i],y,Math.round(X[i+1]-X[i]),1)}};
const L=(c,x0,y0,x1,y1,t=1)=>{const n=Math.max(Math.abs(x1-x0),Math.abs(y1-y0),1);for(let i=0;i<=n;i++)R(c,x0+(x1-x0)*i/n,y0+(y1-y0)*i/n,t,t)};

function body(T){const C=T.c,f=T.fem,w=f?26:31;
 for(const x of[37,50]){R(C.p,x,122,10,52);R(C.pD,x+7,122,3,52);E(C.shoe,x+(x<48?3:7),176,8,5)}
 if(f){P(C.p,[[32,116],[64,116],[73,150],[23,150]]);P(C.pD,[[48,122],[54,150],[46,150]])}
 for(const s of[-1,1]){P(C.shD,[[48+s*(w-9),82],[48+s*w,90],[48+s*(w+5),126],[48+s*(w-4),128]]);E(C.sk,48+s*(w+1),131,4,5)}
 P(C.sh,[[30,124],[48-w+6,88],[36,78],[60,78],[48+w-6,88],[66,124]]);R(C.belt,30,120,36,5);R(C.belt2,45,120,6,5);
 R(C.skD,42,66,12,15);P(C.sk,[[40,79],[56,79],[48,91]]);
 L(C.shL,37,79,48,92,3);L(C.shL,57,79,47,92,3);
 if(C.sash){P(C.sash,[[35,96],[61,96],[64,142],[32,142]]);[42,52].forEach(x=>{E('#f6e0a0',x+1,101,2,2);E('#f6e0a0',x+1,108,2,2)})}}
function hairBack(T){const C=T.c;if(!C.h)return;
 if(T.fem){P(C.hD,[[22,36],[74,36],[82,100],[66,92],[30,92],[14,100]]);E(C.h,48,38,29,29)}else E(C.hD,48,38,27,27)}
function face(T,m,blink,talk){const C=T.c,iris=T.eye;
 E(C.sk,23,46,4,6);E(C.sk,73,46,4,6);
 E(C.sk,48,41,24,24);P(C.sk,[[24,40],[72,40],[68,58],[55,70],[41,70],[28,58]]);
 P(C.skD,[[41,69],[55,69],[48,72]]);
 const happy=m=='senang',shock=m=='kaget'||m=='takut';
 for(const s of[-1,1]){const x=48+s*11,y=48;
  if(blink||happy){L(INK,x-5,y+(happy?1:0),x,y-(happy?3:-1),2);L(INK,x,y-(happy?3:-1),x+5,y+(happy?1:0),2)}
  else{const ry=shock?7:m=='marah'?4:m=='mikir'?4.5:6;
   E('#fffaf4',x,y,6,ry);
   const dx=m=='mikir'?2:m=='malu'?-s:0,dy=m=='sedih'?1:m=='mikir'?-1:0,r=shock?2.4:4;
   E(iris,x+dx,y+dy,r,Math.min(ry,shock?3:5));E(INK,x+dx,y+dy,r*.5,Math.min(ry-1,shock?1.5:2.6));R('#fff',x+dx-2,y+dy-3,2,2);
   R(INK,x-6,y-ry-1,12,2);R(INK,s<0?x-8:x+6,y-ry,2,3)}
  // alis: [ujung dalam, ujung luar]
  const[a,b]={marah:[3,-3],sedih:[-3,2],takut:[-4,0],kaget:[-4,-4],senang:[-2,-1],mikir:s>0?[-4,-3]:[1,0],malu:[-2,1]}[m]||[0,0];
  L(C.hD||INK,x-s*5,37+a,x+s*6,37+b,2)}
 R(C.skD,48,55,2,3);
 if(m=='malu'||happy)for(const x of[31,65]){E('#e8807a88',x,56,5,2.5);if(m=='malu')for(let k=-3;k<4;k+=3)L('#c4514f',x+k,57,x+k+2,54)}
 if(T.old){L(C.skD,28,54,33,56);L(C.skD,68,54,63,56);L(C.skD,40,32,56,32)}
 if(T.beard){const b=C.h||'#777';P(b,[[29,57],[36,62],[60,62],[67,57],[62,70],[48,76],[34,70]])}
 const M='#7a2e2e';
 if(talk){E(INK,48,64,shock?5:4,m=='senang'?4:3);E('#d96a6a',48,66,2.5,1.2)}
 else if(happy){P(INK,[[41,61],[55,61],[51,67],[45,67]]);R('#fff',43,62,10,1);R('#d96a6a',45,65,6,1)}
 else if(shock){E(INK,48,65,3,4)}
 else if(m=='marah'||m=='sedih'){L(M,43,66,46,63,2);L(M,46,63,50,63,2);L(M,50,63,53,66,2)}
 else if(m=='malu'){L(M,44,64,46,63);L(M,46,63,49,65);L(M,49,65,52,63)}
 else if(m=='mikir')L(M,45,65,53,63,2);
 else{L(M,44,63,47,65,2);L(M,47,65,51,63,2)}
 if(m=='sedih'){R('#8fd4f4',31,54,2,5);E('#8fd4f4',32,60,2,2)}
 if(m=='takut'||m=='kaget'){E('#8fd4f4',73,30,2.5,3.5);P('#8fd4f4',[[73,23],[75,29],[71,29]])}
 if(m=='marah'){const c='#d8302c';L(c,70,17,74,21,2);L(c,79,17,75,21,2);L(c,70,27,74,23,2);L(c,79,27,75,23,2)}}
function hairFront(T,pal){const C=T.c;
 if(C.h){const v=Math.floor(T.seed*10)%3;
  P(C.h,[[23,42],[24,24],[36,15],[60,15],[72,24],[73,42],[68,30],[[62,38,35][v],36],[54,27],[[46,56,48][v],37],[40,27],[32,38],[28,31]]);
  E(C.h,48,23,24,11);L(C.hL,32,20,44,16,2);L(C.hL,54,17,60,19,2);
  if(T.fem){P(C.h,[[22,30],[29,32],[28,62],[33,78],[22,70]]);P(C.h,[[74,30],[67,32],[68,62],[63,78],[74,70]])}
  else{R(C.h,24,32,4,14);R(C.h,68,32,4,14)}}
 if(pal.hat){P('#e9dcae',[[28,22],[34,4],[62,4],[68,22]]);R('#8a5a2c',29,17,38,4);E('#f2e8c9',48,23,38,5);R('#c9b882',16,25,64,2)}
 else if(T.fem&&C.h){E('#fff4dc',69,22,5,5);E('#e8a020',69,22,2,2)}}
function outline(){const d=g.getImageData(0,0,112,184),a=d.data,o=a.slice();
 for(let y=0;y<184;y++)for(let x=0;x<112;x++){const i=(y*112+x)*4;if(o[i+3])continue;
  if([x>0&&-4,x<111&&4,y>0&&-448,y<183&&448].some(k=>k&&o[i+k+3]>200)){a[i]=43;a[i+1]=26;a[i+2]=28;a[i+3]=255}}
 g.putImageData(d,0,0)}
// MC: digambar sekali di ukuran kecil, tepinya dipertegas & warnanya dibulatkan jadi pixel art, lalu disimpan
const mcCache=new Map();
function drawMC(m,blink,talk){const key=[m,blink,talk,window.EQ&&EQ.c].join();let img=mcCache.get(key);
 if(!img){const c=document.createElement('canvas');c.width=112;c.height=184;const q=c.getContext('2d',{willReadFrequently:true}),old=cx,pr=p.raft,pd=p.dead,sc=184/57;
  q.translate(56,184-3*sc);q.scale(sc,sc);cx=q;p.raft=0;p.dead=0;HB_NOBLINK=1;HB_BLINK=blink;HB_TALK=talk;HB_MOOD=m;
  try{hbPlayer(0,0,0,0,null,0,0)}finally{cx=old;p.raft=pr;p.dead=pd;HB_NOBLINK=HB_BLINK=HB_TALK=0;HB_MOOD=null}
  img=q.getImageData(0,0,112,184);const d=img.data;
  for(let i=0;i<d.length;i+=4){d[i+3]=d[i+3]>110?255:0;for(let k=0;k<3;k++)d[i+k]=Math.min(255,Math.round(d[i+k]/24)*24)}
  mcCache.set(key,img)}
 g.putImageData(img,0,0)}
function draw(pal,m,blink,talk,bob){const T=hbTraits(pal);g.clearRect(0,0,112,184);g.save();g.translate(8,bob);
 hairBack(T);body(T);face(T,m,blink,talk);hairFront(T,pal);g.restore();outline()}

// ekspresi: tulis [marah] dst. di awal kalimat untuk memaksa, selain itu ditebak dari isi
const MOOD=[
 ['kaget',/\?!|!\?|\b(astaga|hah|lho|ya ampun|apa\?)/i],
 ['marah',/\b(marah|kurang ajar|sialan|berani-beraninya|jangan sekali)/i],
 ['sedih',/\b(maaf|sedih|tolong|hilang|terluka|sakit|lapar|haus|tersesat|menangis|sendirian|belum cukup)/i],
 ['takut',/\b(takut|zombie|menyerbu|bahaya|hati-hati|terinfeksi|lari)/i],
 ['malu',/\b(malu|hehe|sebenarnya aku)/i],
 ['senang',/\b(bagus|hebat|terima kasih|makasih|halo|hai|selamat|senang|syukur|mantap|hore)/i],
 ['mikir',/^\(|\?$|\.\.\.|\b(hmm+|mungkin|sepertinya|entah)/i]];
let iv;
dlgShow=function(){const D=DLG,[w,s]=D.lines[D.i],n=typeof w=='string'?CAST[w]:w<0?null:NPCS[w],pal=n?n.pal:ME;
 let txt=s.replace(/\bNak\b/g,PN||'Nak'),m;
 const tag=txt.match(/^\[(netral|senang|sedih|kaget|marah|takut|malu|mikir)\]\s*/);
 if(tag){m=tag[1];txt=txt.slice(tag[0].length)}else m=(MOOD.find(q=>q[1].test(txt))||['netral'])[0];
 D.n=0;D.txt=txt;$('dnm').textContent=n?n.n:PN||'Kamu';$('dch').innerHTML='';$('dtt').textContent='';
 clearInterval(D.iv);D.iv=setInterval(()=>{D.n+=2;$('dtt').textContent=D.txt.slice(0,D.n);if(D.n>=D.txt.length){clearInterval(D.iv);dlgDone()}},30);
 let f=0,last='';clearInterval(iv);
 const anim=()=>{if(!DLG){clearInterval(iv);return}const talk=DLG.n<DLG.txt.length&&f%3<2&&!/^\(/.test(txt);
  const blink=f%34>31,bob=f<2?2:Math.floor(f/12)%2,key=[blink,!!talk,pal===ME?0:bob].join();
  if(key!==last){last=key;if(pal===ME)drawMC(m,blink,!!talk);else draw(pal,m,blink,talk,bob)}
  f++};
 anim();iv=setInterval(anim,90)};
})();
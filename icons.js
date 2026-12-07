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
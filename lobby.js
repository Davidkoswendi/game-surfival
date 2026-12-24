/* LOBI pixel — kapal MC berlayar */
(function(){
'use strict';
const $=id=>document.getElementById(id);
const ov=$('ov'),cv=$('lbc');
if(!ov||!cv)return;
const x=cv.getContext('2d');
const RM=window.matchMedia&&matchMedia('(prefers-reduced-motion:reduce)').matches;
let W=0,H=0,SX=0,WL=0,hz=0,bg=null,mc=null,stars=[],raf=0,last=0;
let g=x;
const R=(c,a,b,w=1,h=1)=>{g.fillStyle=c;g.fillRect(Math.round(a),Math.round(b),Math.round(w),Math.round(h))};
const E=(c,a,b,rx,ry)=>{for(let j=Math.floor(b-ry);j<=b+ry;j++){const d=1-((j+.5-b)/ry)**2;if(d>0){const w=rx*Math.sqrt(d);R(c,a-w,j,w*2,1)}}};
const P=(c,p)=>{const ys=p.map(q=>q[1]);for(let y=Math.floor(Math.min(...ys));y<Math.max(...ys);y++){const X=[];p.forEach(([a,b],i)=>{const[c2,d]=p[(i+1)%p.length];if((b<=y+.5)!=(d<=y+.5))X.push(a+(y+.5-b)/(d-b)*(c2-a))});X.sort((a,b)=>a-b);for(let i=0;i<X.length;i+=2)R(c,X[i],y,X[i+1]-X[i],1)}};

// MC pixel, diambil dari gambar karakter di game
function makeMC(){const c=document.createElement('canvas');c.width=40;c.height=46;
 try{const q=c.getContext('2d'),old=cx,pr=p.raft,pd=p.dead,sc=46/57;q.translate(20,46-3*sc);q.scale(sc,sc);cx=q;p.raft=0;p.dead=0;HB_NOBLINK=1;
  try{hbPlayer(0,0,0,0,null,0,0)}finally{cx=old;p.raft=pr;p.dead=pd;HB_NOBLINK=0}
  const im=q.getImageData(0,0,40,46),d=im.data;for(let i=3;i<d.length;i+=4)d[i]=d[i]>100?255:0;q.putImageData(im,0,0)}catch(e){console.warn(e)}
 return c}

function makeBg(){const c=document.createElement('canvas');c.width=W;c.height=H;g=c.getContext('2d');
 const sky=['#0b0f24','#10183a','#16244d','#1c3160','#254273','#335a86','#4a7798'];
 sky.forEach((col,i)=>{const y=hz*i/sky.length;R(col,0,y,W,hz/sky.length+1);if(i)for(let a=0;a<W;a+=2)R(col,a,y-1)});
 E('#2b4a7c',W*.86,H*.17,19,19);E('#e8f0ff',W*.86,H*.17,13,13);E('#c3d2f0',W*.86-4,H*.17-3,3,3);E('#c3d2f0',W*.86+4,H*.17+5,2,2);
 // rasi bintang
 const k=[[.47,.29],[.57,.22],[.61,.46]].map(([a,b])=>[W*a,H*b]);
 for(const[i,j]of[[0,2],[1,2]])for(let t=0;t<1;t+=.02)R('#8fa6d0',k[i][0]+(k[j][0]-k[i][0])*t,k[i][1]+(k[j][1]-k[i][1])*t);
 k.forEach(([a,b])=>{R('#fff',a-2,b,5,1);R('#fff',a,b-2,1,5)});
 g=x;return c}

function resize(){const a=innerWidth/innerHeight;H=a>1?200:320;W=Math.max(120,Math.round(H*a));cv.width=W;cv.height=H;x.imageSmoothingEnabled=false;
 hz=Math.round(H*.66);SX=Math.round(a>1?W*.7:W*.5);WL=Math.round(H*.84);
 stars=Array.from({length:70},(_,i)=>[(i*97.3)%W,(i*53.7)%(hz-20),i]);bg=makeBg();draw(performance.now())}

function island(o,y,w,h,col){P(col,[[o-w,y],[o-w*.5,y-h*.6],[o-w*.15,y-h*.45],[o+w*.2,y-h],[o+w*.6,y-h*.4],[o+w,y]])}
function ship(t){const b=Math.round(Math.sin(t*1.8)*2),y=WL+b,s=SX,f=Math.sin(t*3)*3;
 R('#2b1a12',s-2,y-100,4,86);                                   // tiang
 P('#d8c9a3',[[s+3,y-92],[s+38+f,y-72],[s+44+f,y-52],[s+36,y-32],[s+3,y-34]]);
 P('#f4ead0',[[s+3,y-92],[s+30+f,y-72],[s+34+f,y-52],[s+28,y-36],[s+3,y-34]]);
 P('#b8a67e',[[s-3,y-84],[s-38,y-34],[s-3,y-34]]);
 P('#c8342c',[[s,y-100],[s-22,y-96+f],[s,y-90]]);                // bendera
 R('#2b1a12',s-6,y-93,46,3);
 if(mc)g.drawImage(mc,s-40,y-58);                                // MC di geladak
 P('#2b1a12',[[s-66,y-24],[s+62,y-24],[s+80,y-33],[s+60,y+8],[s-48,y+8]]);
 P('#8a5230',[[s-62,y-21],[s+60,y-21],[s+74,y-28],[s+57,y+5],[s-46,y+5]]);
 R('#b9763f',s-62,y-21,123,4);R('#5e331d',s-55,y-10,118,2);R('#5e331d',s-50,y-2,110,2);
 for(let i=-36;i<=36;i+=24){E('#2b1a12',s+i,y-8,4,4);E('#ffd27a',s+i,y-8,2,2)}
 R('#ffd27a',s+66,y-42,5,6);R('#2b1a12',s+66,y-44,5,2);R('#2b1a12',s+68,y-36,1,6)}   // lentera

function draw(now){const t=RM?0:now/1000;g=x;x.drawImage(bg,0,0);
 for(const[a,b,i]of stars)if(Math.sin(t*2+i)>-.6){R('#cfe0ff',a,b);if(i%13==0){R('#cfe0ff',a-1,b,3,1);R('#cfe0ff',a,b-1,1,3)}}
 for(let i=0;i<3;i++){const a=((i*W*.5+W-t*5)%(W+120)+W+120)%(W+120)-60;E('#31507f',a,H*.5+i*7,24,4);E('#31507f',a+10,H*.5+i*7-3,12,4)}
 const ix=((W*.95-t*3)%(W+160)+W+160)%(W+160)-80;island(ix,hz,60,30,'#142243');island(ix-70,hz,30,14,'#1b2d52');
 ['#3d6a92','#2f5785','#254777','#1d3966','#172e55','#122444'].forEach((c,i)=>{const h=(H-hz)/6,y=hz+i*h;R(c,0,y,W,h+1);
  for(let a=-30;a<W+30;a+=30){const wx=a+(i*11)%30-((t*(7+i*6))%30),wy=y+2+Math.round(Math.sin(t*2+a*.1+i));R(i<2?'#8fb6d8':'#4d79a8',wx,wy,5+i,1);R(i<2?'#8fb6d8':'#4d79a8',wx+2,wy-1,2+i,1)}});
 for(let j=0;j<12;j++)R('#e0b76a',SX+66+Math.sin(t*3+j)*3-j%3,WL+9+j*2,6-j%4,1); // pantulan lentera
 ship(t);
 for(let i=0;i<44;i++){const d=(i*7+t*34)%150;R(i%3?'#cfe8f5':'#8fc0e0',SX-46-d,WL+4+(i%4)*2+Math.sin(t*5+i),4-d/50,1)}  // buih
 for(let i=-52;i<=62;i+=6)R('#e6f6ff',SX+i,WL+6+Math.round(Math.sin(t*5+i)*1.5),5,2)}

function loop(now){if(ov.style.display==='none'){raf=0;return}if(now-last>50){last=now;draw(now)}raf=requestAnimationFrame(loop)}
function start(){if(!RM&&!raf)raf=requestAnimationFrame(loop)}
mc=makeMC();window.lbMC=mc;
// kapal yang sama dipakai juga oleh intro
window.lbShip=(ctx,sx,wl,t,empty)=>{const o=[g,SX,WL],m=mc;if(empty)mc=null;g=ctx;SX=sx;WL=wl;const b=Math.round(Math.sin(t*1.8)*2);WL-=b;try{ship(t)}finally{[g,SX,WL]=o;mc=m}};
addEventListener('resize',resize);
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
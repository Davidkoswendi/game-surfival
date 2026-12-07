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
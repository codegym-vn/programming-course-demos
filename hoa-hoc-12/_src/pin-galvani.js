/*{"title":"Pin Galvani","height":580,"out":94,"label":"Pin Galvani: electron đi trong dây dẫn từ anode sang cathode, ion đi trong cầu muối"}*/
const M={Mg:[-2.356,2,'#b9c0cb','#e8f0f8'],Al:[-1.676,3,'#c6ccd6','#e8f0f8'],Zn:[-.762,2,'#9aa3b0','#e8f0f8'],Fe:[-.44,2,'#78818d','#dcefd9'],Ni:[-.257,2,'#aaa78f','#b4dfb5'],Sn:[-.137,2,'#b3b8c0','#e8f0f8'],Pb:[-.126,2,'#69727f','#e8f0f8'],Cu:[.34,2,'#c2622d','#8fcdf0'],Ag:[.799,1,'#d6dce5','#e8f0f8']};
const sup=n=>['','⁺','²⁺','³⁺'][n],co=n=>n>1?n:'',gcd=(a,b)=>b?gcd(b,a%b):a;
let L='Zn',R='Cu',bridge=true,t=0,wear=0;
const ops=Object.keys(M).map(k=>[k,`${k} (${vn(M[k][0],3).replace(/^(?=\d)/,'+')} V)`]);
function upd(){wear=0;info()}
select('Điện cực trái',ops,L,v=>{L=v;upd()});select('Điện cực phải',ops,R,v=>{R=v;upd()});
seg('Cầu muối',[[1,'Có'],[0,'Rút ra']],1,v=>{bridge=!!v;info()});
function info(){
  if(L===R)return say('<p>Hai điện cực giống nhau nên có cùng E°. Không có dòng electron, vôn kế chỉ 0 V.</p>');
  const a=M[L][0]<M[R][0]?L:R,c=a===L?R:L,na=M[a][1],nc=M[c][1],l=na*nc/gcd(na,nc),x=l/na,y=l/nc;
  const A=`<div><span class="an">Anode (−), oxi hoá</span><p class="eq">${a} → ${a}${sup(na)} + ${na}e</p></div>`,C=`<div><span class="ca">Cathode (+), khử</span><p class="eq">${c}${sup(nc)} + ${nc}e → ${c}</p></div>`;
  say(`<div class="cols">${a===L?A+C:C+A}</div><p>${bridge?`E°(pin) = ${vn(M[c][0],3)} − ${M[a][0]<0?'('+vn(M[a][0],3)+')':vn(M[a][0],3)} = <b>${vn(M[c][0]-M[a][0],3)} V</b>`:'Rút cầu muối thì mạch hở: ion không đi qua được, vôn kế chỉ 0 V.'}</p>`)}
info();
start((W,H,dt)=>{
  const same=L===R,on=bridge&&!same,dir=M[L][0]<M[R][0]?1:-1;if(on){t+=dt;wear=Math.min(1,wear+dt/25)}
  const bw=W*.34,by=H*.47,bh=H*.5,lx=W*.02+4,rx=W-lx-bw,ex=[lx+bw*.28,rx+bw*.72],ew=Math.max(20,30*U),ey=H*.36,eh=H*.5,wy=H*.13;
  const mw=Math.max(92,120*U),mh=Math.max(40,54*U),mx=W/2-mw/2,my=wy-mh/2+4;
  // dung dịch và điện cực
  [[L,lx,0],[R,rx,1]].forEach(([m,x,i])=>{beaker(x,by,bw,bh,.78,M[m][3]);
    const an=on&&(i===0)===(dir>0),w=ew*(on?(an?1-.4*wear:1+.35*wear):1);box(ex[i]-w/2,ey,w,eh,2,M[m][2],'#4b5563',1.4);T(m,ex[i],ey+18*U+4,{w:700,s:16,c:/Ag|Al|Mg|Sn/.test(m)?K.ink:'#fff'})});
  // cầu muối
  const b0=lx+bw*.78,b1=rx+bw*.22,bt=H*.4,bb=by+bh*.72,tube=Math.max(27,32*U),P=[[b0,bb],[b0,bt],[b1,bt],[b1,bb]];
  if(bridge){line(P,'#64748b',tube+3);line(P,'#fdf0c4',tube);
    T('cầu muối',W/2,bt+tube/2+12*U+4,{s:13,c:K.mut});if(W>480)T('(KNO₃)',W/2,bt+tube/2+30*U+4,{s:13,c:K.mut});
    const n=3,r=Math.max(13,14*U);for(let i=0;i<n;i++){const s=on?(t*.07+i/n)%1:(i+.5)/n;if(s<.04||s>.96)continue;
      const half=.5+.5*s;const q=along(P,dir>0?half:1-half);ball(q[0],q[1],r*.86,'#efe7ff','K⁺',K.vio,K.vio);const p=along(P,dir>0?1-half:half);ball(p[0],p[1],r*.86,'#e4f5e9','NO₃⁻',K.green,K.green)}}
  // dây và vôn kế
  const w1=[[ex[0],ey],[ex[0],wy+6],[mx,wy+6]],w2=[[mx+mw,wy+6],[ex[1],wy+6],[ex[1],ey]];line(w1,K.ink,2.5);line(w2,K.ink,2.5);
  box(mx,my,mw,mh,8,'#93a1b5','#64748b',2);box(mx+8,my+7,mw-16,mh-14,4,'#e6f2ff','#64748b',1);
  T((on?vn(Math.abs(M[L][0]-M[R][0]),3):'0,000')+' V',W/2,my+mh/2+1,{w:700,s:18,min:15});
  if(on){const full=[...w1,...w2],n=Math.round(W/75);for(let i=0;i<n;i++){const s=(t*.11+i/n)%1,q=along(full,dir>0?s:1-s);if(q[0]>mx-5&&q[0]<mx+mw+5)continue;electron(q[0],q[1])}
    // ion kim loại rời anode, bám vào cathode
    const ai=dir>0?0:1,ci=1-ai,am=ai?R:L,cm=ci?R:L,r=Math.max(12,14*U);
    for(let i=0;i<2;i++){const s=(t*.22+i/2)%1,f=Math.sin(Math.PI*s)**.4,o=ai?-1:1;g.globalAlpha=clamp(f,0,1);ball(ex[ai]+o*lerp(ew*.4,bw*.3,s),by+bh*(.5+.22*i)+Math.sin(s*5+i)*5,r,'#fff',am+sup(M[am][1]),K.red,K.red);
      const q=(t*.22+i/2+.25)%1,o2=ci?-1:1;g.globalAlpha=clamp(Math.sin(Math.PI*q)**.4,0,1);ball(ex[ci]+o2*lerp(bw*.3,ew*.4,q),by+bh*(.5+.22*i)+Math.sin(q*5+i)*5,r,'#fff',cm+sup(M[cm][1]),K.blue,K.blue)}g.globalAlpha=1;
    const ly=H*.28,ta=(i,s,c)=>T(s,i?ex[1]-12:ex[0]+12,ly,{a:i?'right':'left',w:700,s:15,c});ta(ai,'Anode (−)','#b91c1c');ta(ci,'Cathode (+)',K.blue)}
});

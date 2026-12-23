/*{"title":"Xây nguyên tử","height":580,"out":66,"label":"Mô hình nguyên tử gồm hạt nhân và các lớp electron, cạnh đó là điện tích và khối lượng"}*/
// ?che-do=nguyen-to ; p, n, e ; tt: thử thách số mấy
const NTO=Q.get('che-do')==='nguyen-to',TN=[[],[0,1,2],[1,2],[3,4],[5],[5,6],[6,7,8],[7,8],[8,9,10],[10],[10,11,12],[12],[12,13,14],[14],[14,15,16],[16],[16,17,18,20],[18,20],[18,20,22],[20,21,22],[20,22,23,24,26,28]]; // số neutron gặp trong tự nhiên
const so=(k,d)=>Q.has(k)?+Q.get(k):d;
let p=so('p',NTO?8:3),n=so('n',NTO?8:4),e=so('e',NTO?p:2),it=so('tt',0),t=0,cham=Q.has('p'),moi=false;const EL=[];
const TT=NTO?[
 ['Đổi oxygen thành nitrogen',()=>p===7,'Bớt 1 proton là thành nguyên tố khác.'],
 ['Tạo nguyên tử carbon nặng 13 amu',()=>p===6&&n===7,'6 proton nên là carbon, thêm neutron chỉ làm nó nặng hơn.'],
 ['Tạo nguyên tử cùng nguyên tố với (1 proton, 0 neutron) nhưng nặng 2 amu',()=>p===1&&n===1,'Cùng 1 proton nên cả hai đều là hydrogen.'],
 ['Một nguyên tử nitrogen nặng 14 amu. Tạo nguyên tử carbon nặng bằng nó',()=>p===6&&n===8,'Cùng nặng 14 amu nhưng số proton khác nhau nên là hai nguyên tố.']]
:[['Thêm hạt để nguyên tử này trung hoà về điện',()=>p===e&&cham,'Số electron đã bằng số proton.'],
 ['Xây nguyên tử carbon: 6 proton, 6 neutron, trung hoà về điện',()=>p===6&&n===6&&e===6,'Lớp trong 2 electron, lớp ngoài 4 electron.'],
 ['Xây nguyên tử trung hoà có 8 electron và nặng 16 amu',()=>p===8&&n===8&&e===8,'8 electron thì cần 8 proton, phần còn lại của 16 amu là 8 neutron.'],
 ['Xây nguyên tử trung hoà có 3 lớp electron, lớp ngoài cùng có 1 electron',()=>p===11&&e===11,'2 + 8 + 1 = 11 electron nên hạt nhân có 11 proton.']];
const doi=()=>cham=moi=true;
const sp=ntBuoc('Proton',1,20,p,v=>{p=v;if(NTO)e=v;doi()}),sn=ntBuoc('Neutron',0,28,n,v=>{n=v;doi()}),se=ntBuoc('Electron',0,20,e,v=>{e=v;doi()});nhHien(!NTO,se);
button('Thử thách khác',()=>{it=(it+1)%TT.length;cham=true});
const dau=q=>q?(q>0?'+':'−')+Math.abs(q):'0',hat=(x,y,r,k)=>ball(x,y,r,k==='p'?K.red:k==='n'?'#94a3b8':K.blue,k==='p'?'+':k==='e'?'−':'','#fff','rgba(15,23,42,.5)');
start((W,H,d)=>{if(running)t+=d;const w=W>560,q=p-e,A=p+n,[tenD,kh]=ntBang[p],ten=tenD.replace(/ \(.*/,''),ah=w?H:H-(NTO?112:126),cx=w?W*.26:W/2,cy=ah/2,R=Math.min(w?W*.24:W/2-14,ah/2-12),lop=ntLop(e),nl=Math.max(2,lop.length);
  // vỏ
  for(let k=0;k<lop.length;k++){g.beginPath();g.arc(cx,cy,ntR(R,k,nl),0,TAU);g.lineWidth=1.6;g.strokeStyle='#93b4e8';g.stroke()}
  while(EL.length>e)EL.pop();let i=0;lop.forEach((m,k)=>{for(let j=0;j<m;j++,i++){const r=ntR(R,k,nl),a=j/m*TAU-Math.PI/2+k*.4;if(!EL[i])EL[i]={r:moi?R*1.2:r,a};const s=EL[i],f=Math.min(1,d*7);s.r+=(r-s.r)*f;s.a+=(a-s.a)*f;const b=s.a+t*(k%2?-.16:.16);hat(cx+s.r*Math.cos(b),cy+s.r*Math.sin(b),w?8:7.5,'e')}});
  // hạt nhân: xếp xen kẽ proton và neutron
  const s=Math.min(R*.085,R*.28/Math.sqrt(A)),P=[];let np=0;for(let j=0;j<A;j++){const la=Math.floor((j+1)*p/A)>np;if(la)np++;const r=s*1.12*Math.sqrt(A===1?0:j+.35),a=j*2.39996;P.push([cx+r*Math.cos(a),cy+r*Math.sin(a),la?'p':'n'])}P.reverse().forEach(v=>hat(v[0],v[1],s,v[2]));
  // bảng bên
  const x=w?W*.55:8,bw=W-x-8;let y=w?H*.1:ah+4;
  if(NTO){const o=w?112:88;box(x,y,o,o,8,'#fff7ed','#b45309',2);T(''+p,x+9,y+15,{s:15,min:13,a:'left',w:700,c:K.red});T(kh,x+o/2,y+o*.47,{s:38/U,w:750});T(ten,x+o/2,y+o*.82,{s:13/U,min:11,w:500});
    const X=w?x:x+o+14,Y=w?y+o+28:y+12,k=w?30:24;T(`${p} proton nên là ${ten}`,X,Y,{s:16/U,min:13,a:'left',w:650,c:K.red});T(`${n} neutron`,X,Y+k,{s:15/U,a:'left',c:K.mut});T(`Khối lượng: ${p} + ${n} = ${A} amu`,X,Y+k*2,{s:15/U,a:'left',w:600});
    if(w){T('Dãy nguyên tố theo số proton',x,Y+k*3+14,{s:13/U,a:'left',c:K.mut});const c=bw/10;for(let z=1;z<=20;z++){const a=x+(z-1)%10*c,b=Y+k*3+30+Math.floor((z-1)/10)*34;box(a+1,b,c-2,31,4,z===p?K.red:'#f1f5f9',z===p?'':'#cbd5e1',1);T(ntBang[z][1],a+c/2,b+16,{s:14/U,w:650,c:z===p?'#fff':K.ink})}}
    else T(`Vỏ: ${e} electron, trung hoà`,X,Y+k*3,{s:13,a:'left',c:K.mut})}
  else{T(`Nguyên tử ${ten} (${kh})`,x,y+6,{s:(w?20:15)/U,a:'left',w:700});y+=w?44:28;const c=Math.min(w?18:17,bw/20),r=c*.42,m=Math.max(p,e);for(let j=0;j<m;j++){const X=x+c*(j+.5);if(j>=Math.min(p,e))box(X-c/2+.5,y-c/2-1,c-1,c*2+4,4,'#fef3c7','#d97706',1);if(j<p)hat(X,y,r,'p');if(j<e)hat(X,y+c+1,r,'e')}
    y+=c*2+(w?26:14);const D=(l,v,c2)=>{T(l,x,y,{s:(w?15:13)/U,a:'left',c:K.mut});T(v,x+(w?112:92),y,{s:(w?16:14)/U,a:'left',w:700,c:c2});y+=w?32:20};
    D('Điện tích',e?`+${p} và −${e}: ${q?'còn '+dau(q):'trung hoà'}`:`+${p}`,q?K.org:K.green);D('Khối lượng',`${p} + ${n} = ${A} amu`);D('Các lớp',lop.length?lop.join(', ')+' electron':'chưa có electron');
    if(w){y+=8;T('Electron rất nhẹ nên không tính vào khối lượng.',x,y,{s:13/U,a:'left',c:K.mut});T('Hạt nhân thật nhỏ hơn hình vẽ rất nhiều lần.',x,y+20,{s:13/U,a:'left',c:K.mut})}}
  const [de,ok,vi]=TT[it],dat=ok(),la=TN[p],ds=la.length>1?la.slice(0,-1).join(', ')+' hoặc '+la[la.length-1]:la[0];
  const nh=NTO?(la.includes(n)?`Số neutron đổi thì vẫn là ${ten}, chỉ khối lượng đổi.`:`Vẫn là ${ten}, nhưng hạt nhân này không bền. Ngoài tự nhiên nó có ${ds} neutron.`):q>0?`Thừa điện tích dương: ${p} proton, chỉ ${e} electron.`:q<0?`Thừa điện tích âm: ${e} electron, chỉ ${p} proton.`:la.includes(n)?'Số proton bằng số electron nên nguyên tử trung hoà về điện.':`Trung hoà về điện, nhưng hạt nhân này không bền. Nguyên tử ${ten} ngoài tự nhiên có ${ds} neutron.`;
  say(`<p><b>Thử thách:</b> ${de}.${dat?` <span class="ok">Đạt.</span> ${vi}`:''}</p>${dat?'':`<p>${nh}</p>`}`)
},{noPause:true});

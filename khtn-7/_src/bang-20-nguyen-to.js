/*{"title":"Bảng 20 nguyên tố đầu tiên","height":575,"out":66,"label":"Hai mươi nguyên tố đầu của bảng tuần hoàn và mô hình các lớp electron của nguyên tố đang chọn"}*/
// ?z= ; to=chu-ki|nhom ; do= câu đố số mấy ; cham=1
const VT=[0,[1,1],[1,8]];for(let z=3;z<=18;z++)VT[z]=[z<11?2:3,(z-3)%8+1];VT[19]=[4,1];VT[20]=[4,2];
const LM=['','I','II','III','IV','V','VI','VII','VIII'],CK=z=>VT[z][0],NH=z=>VT[z][1],NG=z=>ntLop(z).at(-1),ngan=z=>ntBang[z][0].replace(/ \(.*/,'');
let z=+(Q.get('z')||11),to=Q.get('to')||'chu-ki',t=0,dk=Q.has('do')?+Q.get('do'):-1,cham=Q.has('cham');
const DO=[['Nguyên tử có 3 lớp electron, lớp ngoài cùng có 7 electron.',17,'3 lớp nên ở chu kì 3, 7 electron ngoài cùng nên ở nhóm VIIA.'],['Cùng nhóm với sodium (natri), ở chu kì 2.',3,'Nhóm IA, chu kì 2 là lithium.'],['Hạt nhân có 8 proton.',8,'Số hiệu nguyên tử bằng số proton.'],['Có 2 electron ở lớp ngoài cùng nhưng ở nhóm VIIIA.',2,'Helium chỉ có một lớp, lớp đó đầy khi có 2 electron nên nó là khí hiếm.'],['Nguyên tử có 4 lớp electron, lớp ngoài cùng có 2 electron.',20,'4 lớp nên ở chu kì 4, 2 electron ngoài cùng nên ở nhóm IIA.'],['Cùng chu kì với carbon, cùng nhóm với chlorine.',9,'Chu kì 2, nhóm VIIA là fluorine.']];
const doi=v=>{z=v;cham=false;rz.put(v)};
const sg=seg('Tô sáng các ô',[['chu-ki','Cùng chu kì'],['nhom','Cùng nhóm A']],to,v=>to=v),rz=range('Ô số',1,20,1,z,v=>v+' ('+ntBang[v][1]+')',v=>{z=v;cham=false}),bc=button('Chấm',()=>cham=true,true),bd=button('Câu đố',()=>{dk=(dk+1)%DO.length;cham=false;ui()}),bt=button('Thoát',()=>{dk=-1;ui()});rz.closest('.f').style.flex='1 1 150px';
function ui(){nhHien(dk<0,sg);nhHien(dk>=0,bc,bt);bd.textContent=dk<0?'Câu đố':'Câu khác'}ui();
let O=[];const cv=$('stage').firstElementChild,tim=e=>{const r=cv.getBoundingClientRect(),x=e.clientX-r.left,y=e.clientY-r.top;return O.find(o=>x>=o.x&&x<o.x+o.w&&y>=o.y&&y<o.y+o.h)};
cv.addEventListener('click',e=>{const o=tim(e);if(o)doi(o.z)});cv.addEventListener('pointermove',e=>cv.style.cursor=tim(e)?'pointer':'default');
const MAU=q=>[2,10,18].includes(q)?'#f5edff':[3,4,11,12,13,19,20].includes(q)?'#e8f1fb':'#fdf3dc';
start((W,H,d)=>{if(running)t+=d;const w=W>560,x0=w?26:17,tw=(w?W*.63:W)-x0-3,khe=w?12:6,cw=(tw-khe)/8,ch=w?Math.min(76,(H-62)/4):44,y0=w?30:20,an=dk>=0&&!cham,X=n=>x0+(n-1)*cw+(n>2?khe:0),Y=c=>y0+(c-1)*ch;O=[];
  const cung=v=>dk<0&&(to==='nhom'?NH(v)===NH(z):CK(v)===CK(z));
  for(let n=1;n<=8;n++){const s=dk<0&&to==='nhom'&&NH(z)===n;T(LM[n]+'A',X(n)+cw/2,y0-11,{s:13/U,min:11,w:s?800:500,c:s?K.org:K.mut})}
  for(let c=1;c<=4;c++){const s=dk<0&&to!=='nhom'&&CK(z)===c;T(''+c,x0-11,Y(c)+ch/2,{s:15/U,w:s?800:500,c:s?K.org:K.mut})}
  for(let v=1;v<=20;v++){const x=X(NH(v)),y=Y(CK(v)),s=cung(v);O.push({z:v,x,y,w:cw,h:ch});box(x+1.5,y+1.5,cw-3,ch-3,5,s?'#fde68a':MAU(v),s?'#b45309':'#b6c1d1',s?1.8:1);
    if(w){T(''+v,x+6,y+12,{s:12/U,min:11,a:'left',c:K.mut});T(ntBang[v][1],x+cw/2,y+ch*.46,{s:20/U,w:700});if(s)T(to==='nhom'?NG(v)+' e':CK(v)+' lớp',x+cw/2,y+ch-13,{s:12/U,min:11,w:650,c:'#92400e'})}
    else{T(ntBang[v][1],x+cw/2,y+(s?15:ch/2),{s:16/U,w:700});if(s)T(to==='nhom'?NG(v)+' e':CK(v)+' lớp',x+cw/2,y+32,{s:11/U,min:11,w:650,c:'#92400e'})}}
  box(X(NH(z))+.5,Y(CK(z))+.5,cw-1,ch-1,6,'',K.red,3);
  // chú thích màu, đặt ở chỗ trống của bảng
  if(w){let a=X(3)+8;const b=y0+ch*3+22;for(const[q,s]of[[11,'kim loại'],[8,'phi kim'],[2,'khí hiếm']]){box(a,b-7,14,14,3,MAU(q),'#94a3b8',1);a+=T(s,a+20,b,{s:13/U,a:'left',c:K.mut})+36}T('Từ chu kì 4, giữa IIA và IIIA còn các nhóm B.',X(3)+8,b+24,{s:12/U,a:'left',c:K.mut})}
  // mô hình nguyên tử
  const ax=w?W*.63+10:6,aw=W-ax-4,ay=w?0:Y(5)+6,ah=H-ay,lop=ntLop(z);
  if(an){const cx=ax+aw/2,cy=ay+ah/2;box(ax+4,ay+6,aw-8,ah-12,10,'#f8fafc','#cbd5e1',1.2);T('?',cx,cy-12,{s:54/U,w:700,c:'#94a3b8'});T('Chọn ô rồi bấm Chấm',cx,cy+34,{s:14/U,c:K.mut})}
  else{const R=w?Math.min(aw/2-12,H*.3):Math.min(ah/2-10,78),cx=w?ax+aw/2:ax+R+10,cy=w?R+16:ay+ah/2;ntVo(cx,cy,R,lop,{t:t*.12,n:Math.max(2,lop.length),er:w?7:6,ngoai:K.org,hn:'+'+z,hr:R*.21});
    const tx=w?cx:cx+R+16,a=w?'center':'left';let y=w?cy+R+30:cy-40;T(ngan(z),tx,y,{s:(w?19:16)/U,w:700,a});y+=w?28:26;T(`Các lớp: ${lop.join(', ')}`,tx,y,{s:15/U,a});y+=w?25:23;T(`${lop.length} lớp: chu kì ${CK(z)}`,tx,y,{s:14/U,a,w:600,c:dk<0&&to!=='nhom'?K.org:K.ink});y+=w?23:21;T(z===2?'2 e ngoài cùng, VIIIA':`${NG(z)} e ngoài cùng: ${LM[NH(z)]}A`,tx,y,{s:14/U,a,w:600,c:dk<0&&to==='nhom'?K.org:K.ink})}
  if(dk>=0){const q=DO[dk];say(`<p><b>Tìm ô:</b> ${q[0]}</p><p>${!cham?'Chạm vào ô em chọn rồi bấm Chấm.':z===q[1]?`<span class="ok">Đúng, ${ngan(z)}.</span> ${q[2]}`:`<span class="no">Chưa đúng.</span> ${ngan(z)[0].toUpperCase()+ngan(z).slice(1)} có ${lop.length} lớp electron, lớp ngoài cùng ${NG(z)} electron.`}</p>`)}
  else say(`<p>${to==='nhom'?(z===2?'Helium là ngoại lệ của nhóm VIIIA: chỉ có 2 electron, nhưng lớp duy nhất ấy đã đầy nên nó vẫn là khí hiếm.':NH(z)===8?'Nhóm VIIIA có 8 electron ở lớp ngoài cùng, riêng helium có 2. Các lớp này đều bền.':`Các ô sáng đều có <b>${NG(z)} electron ở lớp ngoài cùng</b>${NH(z)===1?'. Hydrogen là phi kim, các nguyên tố còn lại là kim loại.':' nên tính chất gần giống nhau.'}`):`Các ô sáng đều có <b>${CK(z)} lớp electron</b>. Đi sang phải, mỗi ô thêm 1 proton và 1 electron.`}</p><p>Chạm một ô khác để so sánh.</p>`)
},{noPause:true});

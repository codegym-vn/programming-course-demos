/*{"title":"Vì sao hợp kim cứng hơn?","height":540,"out":70,"label":"Hai khối nguyên tử chịu cùng một lực đẩy: kim loại nguyên chất và hợp kim"}*/
// ?f=lực, ?c=phần trăm nguyên tử lạ, ?t=giây đã chạy. Lực trượt tối thiểu tăng theo căn bậc hai của tỉ lệ nguyên tử lạ (đơn vị tương đối).
const nguong=c=>Math.round(20+13*Math.sqrt(c));
const R=5,C=innerWidth>520?16:9,TOP=3;let F=+Q.get('f')||0,c=Q.has('c')?+Q.get('c'):10;
const ord=(()=>{const r=rng(5),a=[];for(let i=0;i<R*C;i++)a.push(i);for(let i=a.length-1;i>0;i--){const j=Math.floor(r()*(i+1));[a[i],a[j]]=[a[j],a[i]]}
 // rải đều: ưu tiên ô cách xa các ô đã chọn
 const p=[18+2];while(p.length<R*C*.2){let b=-1,d=-1;for(const i of a){const m=Math.min(...p.map(q=>Math.hypot(i%C-q%C,(Math.floor(i/C)-Math.floor(q/C))*.87)));if(m>d){d=m;b=i}}p.push(b)}return p})();
const khoi=()=>({d:0,e:0,done:0});let A=khoi(),B=khoi(),la=[];
const rf=range('Lực đẩy',0,100,1,F,v=>v+'',v=>{F=v;info()});
range('Nguyên tử lạ trong hợp kim',0,20,5,c,v=>v+'%',v=>{c=v;B=khoi();dat();info()});
button('Đặt lại',()=>{A=khoi();B=khoi();F=0;rf.put(0);info()});
function dat(){la=ord.slice(0,Math.round(R*C*c/100))}dat();
function info(){const a=A.d>.5,b=B.d>.5,t=nguong(c);
 say(a&&b?(c?`<p>Nguyên chất trượt khi lực đạt <b>20</b>, hợp kim phải tới <b>${t}</b>. Hợp kim cứng hơn.</p><p>Thử đổi tỉ lệ nguyên tử lạ.</p>`:'<p>Không có nguyên tử lạ thì hai khối giống hệt nhau. Hãy thêm nguyên tử lạ.</p>')
 :a?'<p><b>Khối nguyên chất đã trượt.</b> Nguyên tử to bằng nhau, các lớp phẳng nên trượt dễ.</p><p>Nguyên tử lạ làm lớp gồ ghề, cản các lớp trượt. Tăng lực tiếp.</p>'
 :F?'<p>Các lớp mới hơi lệch, thả ra là trở về chỗ cũ. Tăng lực tiếp.</p>':'<p><b>Hai khối chịu cùng một lực đẩy. Khối nào trượt trước?</b></p><p>Kéo thanh lực đẩy từ từ để tìm câu trả lời.</p>')}info();
function buoc(o,t,dt){const was=o.d>.5;if(F>=t&&o.d<3)o.d=Math.min(3,o.d+dt*(.5+(F-t)*.02));else if(o.d<3&&F<t){const n=Math.round(o.d);o.d+=(n-o.d)*(1-Math.exp(-dt*8))}
 const e=o.d>=3?0:F>=t?0:.13*F/t;o.e+=(e-o.e)*(1-Math.exp(-dt*10));if(was!==(o.d>.5))info()}
for(let i=0;i<(+Q.get('t')||0)*30;i++){buoc(A,20,1/30);buoc(B,nguong(c),1/30)}info();
function ve(x,y,w,h,o,fs,ten,t){const a=Math.min((w-74*Math.max(.8,U))/(C+.5+3),(h-34)/(R*.87+.6)),r=a*.485,X0=x+60*Math.max(.8,U)+r,Y0=y+h-12-r,rows=[];
 T(ten,x+6,y+10,{a:'left',w:700,s:15});
 for(let k=0;k<R;k++)for(let i=0;i<C;i++){const id=k*C+i,L=fs.includes(id);let dx=0,dy=0;
  for(const q of fs)if(q!==id){const qk=Math.floor(q/C),ux=(i+(k%2)/2)-(q%C+(qk%2)/2),uy=(k-qk)*.87,m=Math.hypot(ux,uy);if(m<2.2){dx+=ux/m*.07/m/m;dy+=uy/m*.07/m/m}}
  const up=k>=R-TOP+0,s=up?o.d+o.e:0,hop=up?.1*Math.abs(Math.sin(Math.PI*o.d))*(fs.length?1.6:1):0;
  rows.push([X0+(i+(k%2)/2+dx+s)*a,Y0-(k*.87+dy+hop)*a,L?r*1.2:r*.98,L])}
 for(const[px,py,pr,L]of rows){const G=g.createRadialGradient(px-pr*.35,py-pr*.4,pr*.1,px,py,pr);G.addColorStop(0,L?'#fde6b0':'#f3f6fa');G.addColorStop(1,L?'#d97706':'#8f9db0');g.beginPath();g.arc(px,py,pr,0,TAU);g.fillStyle=G;g.fill();g.strokeStyle=L?'#8a4b08':'#546274';g.lineWidth=1.2;g.stroke()}
 // mặt trượt và giá giữ
 const yb=Y0+r+3;ground(X0-r-6,X0+(C+.3)*a,yb);box(X0-r-9,Y0-a*(R-TOP-1)*.87-r,7,yb-(Y0-a*(R-TOP-1)*.87-r),2,'#64748b');box(X0+(C-.5)*a+r+2,Y0-a*(R-TOP-1)*.87-r*.1,7,yb-(Y0-a*(R-TOP-1)*.87-r*.1),2,'#64748b');
 const ym=Y0-a*.87*(R-(TOP+1)/2),xe=X0+(o.d+o.e)*a-r-2,l=F*.42*Math.max(.8,U);if(l>=3){box(xe-5,ym-a*1.1,5,a*2.2,2,'#b45309');arrow(xe-5-l,ym,xe-5,ym,'#dc2626',4);L('F',xe-5-Math.max(l/2,15),ym-15,{c:'#dc2626',v:true,s:16})}
 if(o.d>.5)T('đã trượt',x+w-8,y+10,{a:'right',s:14,w:700,c:'#b91c1c'});else T('chưa trượt',x+w-8,y+10,{a:'right',s:14,w:600,c:K.mut})}
start((W,H,dt)=>{buoc(A,20,dt);buoc(B,nguong(c),dt);const h=H/2-4;
 ve(0,0,W,h,A,[],'Nguyên chất');ve(0,H/2+4,W,h,B,la,`Hợp kim (${c}% nguyên tử lạ)`);line([[0,H/2],[W,H/2]],'#d5dbe5',1)
},{noPause:true});

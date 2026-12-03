/*{"title":"Pha cồn và đọc độ cồn","height":570,"out":78,"label":"Ống đong chứa dung dịch cồn và cồn kế đang nổi"}*/
// ?che-do=pha-70, ?a=mL cồn, ?n=mL nước
// Khối lượng riêng (g/mL, 20 °C) của hỗn hợp ethylic alcohol và nước theo 5% khối lượng: nhờ đó tính được sự co thể tích.
const D20=[.99820,.98938,.98187,.97514,.96864,.96168,.95382,.94494,.93518,.92472,.91384,.90258,.89113,.87948,.86766,.85564,.84344,.83095,.81797,.80424,.78934],DE=.78934,DN=.9982;
const rho=w=>{const i=clamp(Math.floor(w*20),0,19);return lerp(D20[i],D20[i+1],w*20-i)};
// rượu nguyên chất e mL và nước n mL -> thể tích dung dịch
const tron=(e,n)=>{const m=e*DE+n*DN;return m?m/rho(e*DE/m):0};
const wOf=A=>{let a=0,b=1;for(let i=0;i<40;i++){const w=(a+b)/2;w*rho(w)/DE<A/100?a=w:b=w}return(a+b)/2},rA=A=>rho(wOf(A));
// 1 mL cồn 90°: 0,9 mL ethylic alcohol và phần nước thật sự có trong đó
const N90=(rA(90)-.9*DE)/DN;
// vị trí vạch A trên thân cồn kế (0: vạch 0°, 1: vạch 100°): cồn kế chìm sâu hơn trong chất lỏng nhẹ hơn
const vach=A=>(1/rA(A)-1/DN)/(1/DE-1/DN);
const tinh=()=>{const e=mode==='tu'?a:a*.9,w=mode==='tu'?n:n+a*N90,V=tron(e,w);return{e,V,A:V?e/V*100:0}};
let mode=Q.get('che-do')==='pha-70'?'p70':'tu',a=Q.has('a')?+Q.get('a'):mode==='tu'?50:30,n=Q.has('n')?+Q.get('n'):mode==='tu'?50:20,kt='',sV=0,sA=0,vt=Array.from({length:101},(_,i)=>vach(i));
seg('',[['tu','Pha tự do'],['p70','Pha cồn 70°']],mode,v=>{mode=v;kt='';a=v==='tu'?50:30;n=v==='tu'?50:20;ra.put(a);rn.put(n);nhHien(v==='p70',bk);info()});
const ra=range('Cồn',0,100,1,a,v=>v+' mL',v=>{a=v;kt='';info()}),rn=range('Nước',0,100,1,n,v=>v+' mL',v=>{n=v;kt='';info()});nhNua(150,ra,rn);
const bk=button('Kiểm tra',()=>{const{V,A}=tinh(),v=Math.abs(V-90)<=1,d=Math.abs(A-70)<=1;kt=v&&d?'<span class="ok">Đúng rồi.</span> 70 mL cồn 90° có 63 mL ethylic alcohol, thêm nước tới vạch 90 mL thì thành cồn 70°.':v?'<span class="no">Đúng thể tích nhưng sai độ cồn.</span> 90 mL cồn 70° phải chứa 63 mL ethylic alcohol. Cần bao nhiêu mL cồn 90°?':d?'<span class="no">Đúng độ cồn nhưng chưa đủ 90 mL.</span> Tính lại lượng cồn 90° cần lấy.':'<span class="no">Chưa đúng.</span> Tính trước: 90 mL cồn 70° chứa bao nhiêu mL ethylic alcohol?';info()},true);nhHien(mode==='p70',bk);
function info(){const{e,V,A}=tinh();ra.closest('.f').lab.textContent=(mode==='tu'?'Ethylic alcohol: ':'Cồn 90°: ')+a+' mL';
 if(mode==='p70')return say(`<p><b>Cần 90 mL cồn 70° để sát khuẩn.</b> Trong tay chỉ có cồn 90° và nước.</p><p>${kt||'Chọn lượng cồn 90°, thêm nước tới vạch 90 mL rồi bấm Kiểm tra.'}</p>`);
 say(V<1?'<p>Ống đong đang trống. Rót ethylic alcohol và nước vào.</p>':`<p>Độ cồn = <span class="num">${vn(e,0)} : ${vn(V,0)} · 100 = <b>${vn(A,0)}°</b></span> (số mL ethylic alcohol trong 100 mL dung dịch).</p>`+(a+n-V>=.95?`<p>${a} mL + ${n} mL chỉ được ${vn(V,0)} mL vì các phân tử hai chất xen vào nhau.</p>`:a&&n?'<p>Đổi lượng nước và nhìn cồn kế chìm hay nổi.</p>':''))}info();
{const s=tinh();sV=s.V;sA=s.A}
function chai(x,y,w,h,c,t,k){box(x-w*.2,y,w*.4,h*.2,2,'#f1f5f9','#64748b',1.8);box(x-w*.24,y-h*.05,w*.48,h*.08,2,c==='#dbeafe'?'#3b82f6':'#b45309');g.beginPath();g.moveTo(x-w*.2,y+h*.18);g.quadraticCurveTo(x-w/2,y+h*.24,x-w/2,y+h*.36);g.lineTo(x-w/2,y+h-6);g.quadraticCurveTo(x-w/2,y+h,x-w/2+6,y+h);g.lineTo(x+w/2-6,y+h);g.quadraticCurveTo(x+w/2,y+h,x+w/2,y+h-6);g.lineTo(x+w/2,y+h*.36);g.quadraticCurveTo(x+w/2,y+h*.24,x+w*.2,y+h*.18);g.fillStyle='#f8fafc';g.fill();g.save();g.clip();g.fillStyle=c;g.fillRect(x-w,y+h*(.36+.5*k),w*2,h);g.restore();g.strokeStyle='#64748b';g.lineWidth=2;g.stroke();box(x-w*.42,y+h*.5,w*.84,h*.3,2,'#fff','#94a3b8',1);T(t,x,y+h*.65,{s:13,min:11,w:700})}
start((W,H,_,dt)=>{const{V,A}=tinh(),q=1-Math.exp(-dt*7);sV+=(V-sV)*q;sA+=((V>1?A:0)-sA)*q;const nar=W<480,cw=nar?58:72,top=14,bot=H-12,cx=nar?W*.3:W*.43;
 if(!nar){chai(W*.09,H*.36,74,H*.6,'#fdf1dc',mode==='tu'?'Cồn':'Cồn 90°',a/100);chai(W*.23,H*.36,74,H*.6,'#dbeafe','Nước',n/100)}
 // ống đong 200 mL
 const hh=bot-top-8,Y=v=>bot-10-v/200*(hh-14);box(cx-cw*.75,bot-6,cw*1.5,8,3,'#cbd5e1','#64748b',1.5);if(sV>.5){box(cx-cw/2+1,Y(sV),cw-2,bot-7-Y(sV),[0,0,5,5],'rgba(191,219,254,.75)');line([[cx-cw/2,Y(sV)],[cx+cw/2,Y(sV)]],'#3b82f6',1.6)}
 line([[cx-cw/2-4,top],[cx-cw/2,top+5],[cx-cw/2,bot-7],[cx+cw/2,bot-7],[cx+cw/2,top]],'#64748b',2.2);for(let v=10;v<=200;v+=10){const L=v%50?.22:.4;line([[cx-cw/2,Y(v)],[cx-cw/2+cw*L,Y(v)]],'#475569',v%50?1:1.6);if(v%50===0)T(''+v,cx-cw/2-8,Y(v),{a:'right',s:13,c:K.mut})}
 if(mode==='p70'){line([[cx-cw/2,Y(90)],[cx+cw/2+6,Y(90)]],'#dc2626',1.6,[5,4]);T('90',cx-cw/2-8,Y(90),{a:'right',s:13,w:700,c:'#dc2626'})}
 if(sV>1){const yv=clamp(Y(sV),top+12,bot-22);T(vn(sV,0)+' mL',cx+cw/2+8,yv,{a:'left',s:16,w:700,c:'#1d4ed8',halo:true})}
 // cồn kế trong ống đo riêng
 const x=nar?W*.78:W*.76,w=nar?66:84,ys=top+(bot-top)*.45,S=(bot-top)*.38;box(x-w*.72,bot-6,w*1.44,8,3,'#cbd5e1','#64748b',1.5);
 if(V>1){g.fillStyle='rgba(191,219,254,.6)';g.fillRect(x-w/2+1,ys,w-2,bot-7-ys);const k=lerp(vt[Math.floor(clamp(sA,0,99.9))],vt[Math.floor(clamp(sA,0,99.9))+1],clamp(sA,0,100)%1),y1=ys-(1-k)*S,y0=y1+S,M=A=>lerp(y0,y1,vt[A]),sw=nar?25:28;
  box(x-sw/2,y1-8,sw,S+16,6,'#fff','#475569',1.6);g.fillStyle='#bbf7d0';g.fillRect(x-sw/2+1,M(85),sw-2,M(60)-M(85));for(let i=0;i<100;i+=5){if(i<20&&i%10&&S<130)continue;line([[x-sw/2+1,M(i)],[x-sw/2+(i%10?5:8),M(i)]],'#475569',i%10?.8:1.2)}for(const i of[0,20,40,60,80,100])T(''+i,x+sw/2-2,M(i),{a:'right',s:11,min:10,w:600});
  const bb=(bot-top)*.11;g.beginPath();g.ellipse(x,y0+8+bb/2,sw*.62,bb/2,0,0,TAU);g.fillStyle='#e2e8f0';g.fill();g.strokeStyle='#475569';g.lineWidth=1.6;g.stroke();g.beginPath();g.ellipse(x,y0+8+bb*.72,sw*.42,bb*.2,0,0,TAU);g.fillStyle='#64748b';g.fill();
  line([[x-w/2,ys],[x+w/2,ys]],'#3b82f6',1.8);g.fillStyle='rgba(191,219,254,.25)';g.fillRect(x-w/2+1,ys,w-2,bot-7-ys);
  arrow(x-w/2-(nar?18:30),ys,x-w/2-3,ys,'#dc2626',2.2);T(vn(A,0)+'°',x-w/2-(nar?5:36),ys-(nar?16:0),{a:'right',s:19,w:700,c:'#b91c1c',halo:true})}else T('trống',x,ys+20,{s:13,c:K.mut});
 line([[x-w/2,top+(bot-top)*.3],[x-w/2,bot-7],[x+w/2,bot-7],[x+w/2,top+(bot-top)*.3]],'#64748b',2.2);
 if(!nar){T('Cồn kế',x+w/2+12,ys-26,{a:'left',s:14,w:700});T('xanh lục: diệt',x+w/2+12,ys+22,{a:'left',s:13,c:K.green});T('khuẩn tốt',x+w/2+12,ys+39,{a:'left',s:13,c:K.green})}
},{noPause:true});

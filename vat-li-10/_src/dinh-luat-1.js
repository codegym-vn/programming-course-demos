/*{"title":"Quán tính và định luật 1 Newton","height":570,"out":68,"label":"Viên bi lăn từ máng nghiêng 1 sang máng 2 có thể hạ độ nghiêng; chế độ thứ hai là thùng hàng trên xe tải phanh gấp"}*/
const show=(e,on)=>(e.closest('.f')||e).style.display=on?'':'none',H0=.5,B1=35*Math.PI/180,LB=.3,M=.12; // máng 1 cao 0,5 m; đoạn nối LB; ma sát lăn cỡ lớn để dễ thấy
let m='g',a=40,mu=0,p,v,st=0,tp=0,old=[],T0=0;
const sm=seg('',[['g','Máng của Galilei'],['x','Xe phanh gấp']],m,x=>{m=x;reset();rx();ui()});
const ra=range('Độ nghiêng máng 2',0,60,5,a,x=>x?x+'°':'nằm ngang',x=>{a=x;reset()}),sf=seg('Ma sát',[[0,'không'],[1,'có']],mu,x=>{mu=x;old=[];reset()});
let v0=10,fr=0,xs={};const rv=range('Vận tốc xe',5,15,1,v0,x=>x+' m/s',x=>{v0=x;rx()}),ss=seg('Thùng hàng',[[0,'sàn trơn'],[1,'sàn nhám'],[2,'buộc chặt']],fr,x=>{fr=x;rx()});
const go=button('Thả bi',()=>{running=true;if(m==='g'){reset();st=1}else{rx();xs.st=1}},true);
function ui(){for(const e of[ra,sf])show(e,m==='g');for(const e of[rv,ss])show(e,m==='x');go.textContent=m==='g'?'Thả bi':'Cho xe chạy'}
// p: quãng đường dọc máng tính từ chỗ thả; L1 là chiều dài máng 1
const L1=H0/Math.sin(B1);
function reset(){p=0;v=0;st=0;tp=0;T0=0}
function slope(p){return p<L1?-B1:p<L1+LB?0:a*Math.PI/180}
function pos(p){const A=a*Math.PI/180;return p<L1?[-LB-(L1-p)*Math.cos(B1),(L1-p)*Math.sin(B1)]:p<L1+LB?[p-L1-LB,0]:[(p-L1-LB)*Math.cos(A),(p-L1-LB)*Math.sin(A)]}
function step(h){const s=slope(p),n=mu?M:0,k=5/7*G,g1=-k*Math.sin(s),f=n*k*Math.cos(s);
  if(Math.abs(v)<.004&&Math.abs(g1)<=f+1e-9){v=0;return f>0||st===2}
  const d=v?Math.sign(v):Math.sign(g1);let w=v+(g1-d*f)*h;if(v*w<0)w=0;p+=(v+w)/2*h;v=w;return false}
function rx(){const D=6;xs={st:0,t:0,x:0,v:v0,u:v0,r:0,hit:false,D}}
reset();rx();
function wheel(x,y,r,q){ball(x,y,r,'#1f2937');ball(x,y,r*.5,'#cbd5e1');line([[x-Math.cos(q)*r*.5,y-Math.sin(q)*r*.5],[x+Math.cos(q)*r*.5,y+Math.sin(q)*r*.5]],'#64748b',2)}
const gap=1.6;
function tick(dt){
  if(m==='g'){if(st===1){const n=40;for(let i=0;i<n;i++){const bv=v;if(step(dt*.8/n)){st=2;break}if(p<0){p=0;v=0}
        if(p>L1+LB&&bv>0&&v<=0&&!tp){tp=pos(p)[1];if(!old.some(o=>o[0]===a))old=[...old,[a,tp,p-L1-LB]].slice(-4)}}T0+=dt*.8}}
  else{const X0=xs,D=6,wr=fr===0?.05:fr===1?.55:9;
    if(X0.st){X0.t+=dt*.6;const h=dt*.6;if(X0.t>1.2){const b=X0.v;X0.v=Math.max(0,X0.v-D*h);X0.x+=(b+X0.v)/2*h;
        if(fr===2||X0.hit)X0.u=X0.v;else{const d=X0.u-X0.v,f=wr*G;if(d<1e-6&&D<=f)X0.u=X0.v;else{X0.u=Math.max(0,X0.u-f*h);if(X0.u<X0.v)X0.u=X0.v}X0.r+=(X0.u-X0.v)*h;if(X0.r>=gap){X0.r=gap;X0.hit=true}}
        if(X0.v===0&&X0.u<=1e-6)X0.st=2}else X0.x+=X0.v*h}}}
start((W,H,dt)=>{tick(dt);
  if(m==='g'){
    const s=Math.min((W-30)/(L1*Math.cos(B1)+LB+.95),(H-70)/.62),gy=Math.min(H-30,(H+.58*s)/2+10),q=pos(p),x0=14+(L1*Math.cos(B1)+LB)*s,cam=Math.max(0,q[0]*s+x0-W*(a?.8:.62)),X=x=>x0+x*s-cam,Y=y=>gy-y*s,r=clamp(W/75,7,10),A=a*Math.PI/180;
    ground(0,W,gy+4);if(a===0)for(let k=0;k<80;k++){const x=X(k*.5);if(k&&x>-20&&x<W+20){line([[x,gy+4],[x,gy+11]],K.line,1.5);if(k%2===0)T(k/2+' m',x,gy+20,{s:12,min:11,c:K.mut})}}
    line([[0,Y(H0)-r],[W,Y(H0)-r]],K.green,1.3,[6,6]);T('độ cao ban đầu',W*.47,Y(H0)-r-11,{s:13,c:K.green,halo:true});
    const e=a?(H0+.07)/Math.sin(A):60;
    for(const[b,h,l]of old)if(b!==a){const z=b*Math.PI/180;line([[X(0),gy],[X(l*Math.cos(z)),Y(l*Math.sin(z))]],'#cbd5e1',2,[5,5]);ball(X(l*Math.cos(z)),Y(h)-r,r*.7,'#eef1f6',0,0,'#94a3b8')}
    const P=[[X(-LB-L1*Math.cos(B1)-.0),Y(H0)],[X(-LB),gy],[X(0),gy],[X(e*Math.cos(A)),Y(e*Math.sin(A))]];
    line(P,'#a16207',6);line(P,mu?'#fcd34d':'#fde68a',2.5,mu?[3,5]:[]);line([P[0],[P[0][0],gy+3]],'#a16207',5);if(a>0)line([P[3],[P[3][0],gy+3]],'#a16207',5);
    T('máng 1',X(-LB-L1*.45),gy-12,{s:13,c:K.mut,halo:true});if(a>15||!st)T('máng 2',X(a>15?e*Math.cos(A)*(a>35?.7:.6):.45),a>15?gy-12:Y(.45*Math.tan(A))-r*2-16,{s:13,c:K.mut,halo:true});
    const sl=slope(p),bx=X(q[0])-Math.sin(sl)*r,by=Y(q[1])-Math.cos(sl)*r-3;ball(bx,by,r,'#94a3b8');const z=p*s/r;line([[bx,by],[bx+Math.cos(z)*r*.8,by+Math.sin(z)*r*.8]],'#334155',2);
    if(Math.abs(v)>.35)vec(bx,by-r-6,v*26*Math.cos(sl),-v*26*Math.sin(sl),K.blue,'v');
    const far=a===0&&p>L1+LB;
    say(st===2?`<p><b>Bi dừng lại${far?` sau khi lăn ${vn(q[0],1)} m trên máng 2`:''}.</b> Lực ma sát làm nó chậm dần. Tắt ma sát, để máng nằm ngang rồi thả lại.</p>`
     :far&&!mu?`<p><b>Vận tốc giữ nguyên ${vn(v,1)} m/s.</b> Không còn lực cản theo phương ngang nên bi lăn thẳng đều mãi, không cần lực nào đẩy.</p>`
     :tp?`<p><b>Trên máng 2, bi lên cao ${vn(tp*100,0)} cm</b> (lúc thả: 50 cm). ${mu?'Ma sát làm bi không lên tới độ cao ban đầu.':'Hạ máng 2 thấp hơn, bi phải lăn xa hơn mới lên tới độ cao đó. Nếu máng nằm ngang thì sao?'}</p>`
     :st?'<p>Bi lăn xuống nhanh dần rồi sang máng 2.</p>':`<p>Thả bi, rồi hạ dần máng 2 về nằm ngang. ${mu?'Ma sát trên máng đang bật.':'Bi sẽ lăn tới đâu khi không có ma sát?'}</p>`);
  }else{const X0=xs;
    const gy=H-30,s=Math.min(W/8.2,H/4.8),tx=W*.42,cam=X0.x*s,br=X0.st===1&&X0.t>1.2&&X0.v>0;
    g.fillStyle='#eef6fc';g.fillRect(0,0,W,gy);for(let i=-1;i<8;i++){const x=((i*260-cam*.35)%1820+1820)%1820-130;box(x-4,gy-70,8,70,2,'#a98967');ball(x,gy-88,28,'#a7d3a2',0,0,'#7fb57a')}
    g.fillStyle='#64748b';g.fillRect(0,gy,W,H-gy);for(let x=-((cam)%70);x<W;x+=70)line([[x,gy+16],[x+34,gy+16]],'#fff',3);
    // xe tải: thùng hở, cabin ở đầu phải
    const L=3.5*s,wr2=.4*s,fy=gy-wr2*1.45,x1=tx-L*.62,x2=x1+L,ch=1.75*s;box(x1,fy-6,L+1.35*s,9,2,'#334155');box(x1,fy-.42*s,L,.14*s,1,'#b45309');line([[x1+2,fy-4],[x1+2,fy-.75*s]],'#b45309',4);line([[x2-2,fy-4],[x2-2,fy-.95*s]],'#b45309',6);
    g.beginPath();g.moveTo(x2+5,fy);g.lineTo(x2+5,fy-ch*.93);g.lineTo(x2+.75*s,fy-ch*.93);g.lineTo(x2+1.1*s,fy-ch*.45);g.lineTo(x2+1.4*s,fy-ch*.38);g.lineTo(x2+1.4*s,fy);g.closePath();g.fillStyle='#2563eb';g.fill();g.strokeStyle='#1e3a8a';g.lineWidth=1.8;g.lineJoin='round';g.stroke();g.beginPath();g.moveTo(x2+.25*s,fy-ch*.48);g.lineTo(x2+.25*s,fy-ch*.83);g.lineTo(x2+.7*s,fy-ch*.83);g.lineTo(x2+.96*s,fy-ch*.48);g.closePath();g.fillStyle='#dbeafe';g.fill();
    for(const x of[x1+.65*s,x2+.8*s])wheel(x,gy-wr2,wr2,X0.x*s/wr2);if(br)for(const[x,y]of[[x1-3,fy-2]])ball(x,y,6,'#ef4444',0,0,'#991b1b');
    // thùng hàng, cách thành trước 1,6 m
    const b=.95*s,cx=x2-5-b-gap*s+X0.r*s,cy=fy-6-b;box(cx,cy,b,b,2,'#e0a96d','#7c4a17',2);line([[cx+3,cy+3],[cx+b-3,cy+b-3]],'#a56a2c',2);line([[cx+b-3,cy+3],[cx+3,cy+b-3]],'#a56a2c',2);if(fr===2){line([[cx-10,fy-5],[cx+b*.2,cy],[cx+b*.8,cy],[cx+b+10,fy-5]],'#dc2626',3)}
    const k=s*.12*(W<480?.8:1);if(X0.v>.05)vec(x2+.5*s,fy-ch-14,X0.v*k,0,K.blue,'v_xe');if(X0.u>.05)vec(cx+b/2,cy-14,X0.u*k*.999,0,'#0891b2','v_thùng',{gap:27});
    T(br?'ĐANG PHANH':'',W/2,20,{w:700,c:K.red,s:16});
    say(X0.hit?'<p><b>Thùng hàng lao tới đập vào thành trước.</b> Xe bị phanh, còn thùng giữ vận tốc cũ do quán tính vì lực ma sát không đủ làm nó chậm lại kịp.</p>'
     :X0.st===2?(fr===2?'<p><b>Thùng dừng cùng xe.</b> Dây buộc tác dụng lực làm thùng chậm lại như xe. Dây an toàn giữ người cũng vậy.</p>':`<p><b>Thùng trượt ${vn(X0.r,1)} m rồi dừng.</b> Ma sát của sàn nhám làm thùng chậm dần nhưng không chậm nhanh bằng xe.</p>`)
     :br?'<p>Xe chậm lại vì có lực hãm. Lực nào làm thùng hàng chậm lại?</p>':X0.st?'<p>Xe chạy đều, thùng hàng có cùng vận tốc với xe.</p>':'<p>Dự đoán thùng hàng sẽ thế nào khi xe phanh gấp, rồi cho xe chạy. So sánh ba cách đặt thùng.</p>');
  }
});
if(innerWidth<480)sm.box.after($('pause'));
if(Q.get('m')==='x'){m='x';sm.set(m)}if(Q.has('a')){a=+Q.get('a');ra.put(a)}if(Q.has('mu')){mu=+Q.get('mu');sf.set(mu)}if(Q.has('fr')){fr=+Q.get('fr');ss.set(fr);rx()}ui();if(Q.has('t')){go.click();for(let i=0;i<+Q.get('t')*60;i++)tick(1/60);running=false}

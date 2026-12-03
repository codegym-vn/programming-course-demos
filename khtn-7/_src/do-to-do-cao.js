/*{"title":"Độ to và độ cao của âm","height":560,"out":64,"label":"Máy dao động kí hiện hình sóng âm, có thể chỉnh biên độ, tần số và nghe âm tương ứng"}*/
(()=>{'use strict'; // tách tên biến khỏi base.js
// ?che-do=do|doan ; A=1..4 ; f=Hz ; giu=1 ; seed=
const CD=['chinh','do','doan'];let che=CD.includes(Q.get('che-do'))?Q.get('che-do'):'chinh',A=+(Q.get('A')||2),f=+(Q.get('f')||500),giu=null,tg=0,mo=false;
const R=rng(+(Q.get('seed')||Date.now()%1e6)),pk=a=>a[Math.floor(R()*a.length)];
// đo tần số: số dao động n trong w giây
const BAI=[];for(const w of[.005,.01,.02])for(let n=2;n<=8;n++){const q=Math.round(n/w);if(q>=200&&q<=1000&&q%50===0)BAI.push([n,w,q])}
let bai=pk(BAI),em=100,kq='',sai=0,dung=0,S4,hoi,chon='',ac=null,o,gn;
function deDo(){let b;do b=pk(BAI);while(b[2]===bai[2]);bai=b;kq='';sai=0}
function deDoan(){const t=pk([2,3]),c=pk([6,7,8]),q=[[3.2,t],[3.2,c],[1.1,t],[1.1,c]];S4=[];while(q.length)S4.push(q.splice(Math.floor(R()*q.length),1)[0]);let h;do h=[R()<.5?3.2:1.1,R()<.5];while(hoi&&h[0]===hoi[0]&&h[1]===hoi[1]);hoi=h;chon=''}deDoan();
const sm=seg('',[['chinh','Chỉnh âm'],['do','Đo tần số'],['doan','Đoán âm']],che,v=>{che=v;tat();hien()});sm.box.style.flexBasis='100%';
const ra=range('Biên độ',1,4,1,A,v=>v+' ô',v=>{A=v;mo=true}),rf=range('Tần số',200,1000,100,f,v=>v+' Hz',v=>{f=v;mo=true}),bg=button('',()=>{giu=giu?null:[A,f];hien()});nhNua(130,ra,rf);
const re=range('Tần số em tính',100,1000,50,em,v=>v+' Hz',v=>{em=v;if(kq==='no')kq=''}),bk=button('',()=>{if(kq==='ok'){deDo();em=100;re.put(em)}else if(em===bai[2]){kq='ok';dung++}else{kq='no';sai++}hien()},true);
const sc=seg('Em chọn',['A','B','C','D'].map(v=>[v,v]),'',v=>{if(daDung()){sc.set(chon);return}chon=v;hien()}),bt=button('Câu khác',()=>{deDoan();sc.set('');tat();hien()});
const bn=button('',()=>{ac?tat():keu();hien()},che==='chinh');
const daDung=()=>chon&&(q=>q[0]===hoi[0]&&(q[1]>4)===hoi[1])(S4['ABCD'.indexOf(chon)]);
const amNay=()=>che==='chinh'?[A,f]:che==='do'?[2,bai[2]]:chon?(q=>[q[0],q[1]*100])(S4['ABCD'.indexOf(chon)]):null;
function keu(){if(!amNay())return;try{ac=new(window.AudioContext||window.webkitAudioContext)();o=ac.createOscillator();gn=ac.createGain();gn.gain.value=0;o.connect(gn).connect(ac.destination);o.start()}catch(e){ac=null}}
function tat(){if(ac){ac.close();ac=null}}document.addEventListener('visibilitychange',()=>{if(document.hidden){tat();hien()}});
function hien(){nhHien(che==='chinh',ra,rf,bg);nhHien(che==='do',re,bk);nhHien(che==='doan',sc.box,bt);bg.textContent=giu?'Bỏ sóng xám':'Giữ lại để so';bk.textContent=kq==='ok'?'Câu khác':'Kiểm tra';bn.textContent=ac?'Tắt tiếng':'Nghe âm';bn.disabled=!amNay();bn.className='b'+(che==='chinh'?' p':'')}hien();if(Q.get('giu'))giu=[4,300],hien();
// màn hình dao động kí: a (ô), n dao động trên cả màn
function man(x,y,w,h,nx,ny){box(x,y,w,h,6,'#0b2e24','#0f172a',2);for(let i=1;i<nx;i++)line([[x+w*i/nx,y+2],[x+w*i/nx,y+h-2]],'rgba(134,239,172,.17)',1);for(let i=1;i<ny;i++)line([[x+2,y+h*i/ny],[x+w-2,y+h*i/ny]],`rgba(134,239,172,${i===ny/2?.6:.17})`,i===ny/2?1.4:1)}
function song(x,y,w,h,a,n,c,lw,d){const p=[],o=h/10;for(let i=0;i<=420;i++)p.push([x+w*i/420,y+h/2-Math.sin(i/420*n*TAU)*a*o]);line(p,c,lw,d)}
function may(W,H,w){const x=w?172:2,b={x,y:4,w:W-x-4,h:H-8};box(b.x,b.y,b.w,b.h,12,'#e2e8f0','#64748b',1.8);return{x:b.x+12,y:b.y+12,w:b.w-24,h:b.h-48,by:b.y+b.h-18}}
function loa(x,y,h,a){const d=Math.sin(tg*(26+f/40))*a*1.4;box(x-h*.5,y-h*.72,h,h*1.44,9,'#475569','#1f2937',1.8);for(const[q,r]of[[.3,.36],[-.42,.17]]){ball(x,y+q*h,h*r,'#94a3b8','','','#1f2937');ball(x,y+q*h,h*r*(.52+d*.02),'#1f2937')}}
start((W,H,dt)=>{tg+=dt;const w=W>560,am=amNay();if(ac){if(am){o.frequency.setTargetAtTime(am[1],ac.currentTime,.01);gn.gain.setTargetAtTime(.02*am[0],ac.currentTime,.03)}}
  if(che==='doan'){const c=10,cw=(W-c)/2,ch=(H-c)/2;S4.forEach((q,i)=>{const x=(i%2)*(cw+c),y=(i>>1)*(ch+c),t='ABCD'[i],s=chon===t,ok=s&&daDung();man(x+2,y+2,cw-4,ch-4,10,10);song(x+2,y+2,cw-4,ch-4,q[0],q[1],'#86efac',2.4);if(s)box(x+2,y+2,cw-4,ch-4,6,null,ok?'#22c55e':'#f87171',5);ball(x+20,y+20,12,s?(ok?'#16a34a':'#dc2626'):'#f8fafc');T(t,x+20,y+21,{s:15,min:14,w:800,c:s?'#fff':K.ink})});
    const th=hoi[0]>2?'to':'nhỏ',cao=hoi[1]?'cao':'thấp',q=chon&&S4['ABCD'.indexOf(chon)];
    say(`<p>${!chon?`Bốn màn hình cùng thang đo. Âm nào vừa <b>${th}</b> vừa <b>${cao}</b>?`:daDung()?`<span class="ok">Đúng.</span> Sóng ${hoi[0]>2?'cao':'thấp'} là biên độ ${hoi[0]>2?'lớn nên âm to':'nhỏ nên âm nhỏ'}; dao động ${hoi[1]?'mau là tần số lớn nên âm cao':'thưa là tần số nhỏ nên âm thấp'}.`:`<span class="no">Chưa đúng.</span> Âm ${chon} ${q[0]>2?'to vì biên độ lớn':'nhỏ vì biên độ nhỏ'}, ${q[1]>4?'cao vì tần số lớn':'thấp vì tần số nhỏ'}. Tìm âm vừa <b>${th}</b> vừa <b>${cao}</b>.`}</p>`);return}
  const do_=che==='do',win=do_?bai[1]:.01,a=do_?2.6:A,n=do_?bai[0]:f*win,m=may(W,H,w),cx=m.w/10,cy=m.h/10;
  if(w){const y=H*.36;loa(62,y,78,ac?am[0]:.0);for(let i=0;i<3;i++){const q=(tg*.8+i/3)%1;if(ac){g.beginPath();g.arc(84,y,16+q*38,-.6,.6);g.strokeStyle=`rgba(37,99,235,${(1-q)*.8})`;g.lineWidth=1+am[0]*.7;g.stroke()}}
    box(124,y-9,26,18,5,'#334155','#0f172a',1.4);ball(124,y,12,'#94a3b8','','','#0f172a');g.beginPath();g.moveTo(150,y);g.bezierCurveTo(168,y,150,H*.72,174,H*.72);g.strokeStyle='#334155';g.lineWidth=4;g.stroke();T('loa',62,y+72,{s:13,c:K.mut});T('micrô',132,y+27,{s:13,c:K.mut})}
  man(m.x,m.y,m.w,m.h,10,10);if(!do_&&giu)song(m.x,m.y,m.w,m.h,giu[0],giu[1]*win,'#cbd5e1',2,[6,5]);song(m.x,m.y,m.w,m.h,a,n,'#86efac',3);
  const Y=m.y+m.h/2;if(!do_){const X=m.x+m.w/n/4;arrow(X,Y,X,Y-a*cy,'#fbbf24',2.4);line([[X-6,Y],[X+6,Y]],'#fbbf24',2);T('biên độ',Math.max(X-22,m.x+5),Y-a*cy-12,{s:13,w:700,a:'left',c:'#fbbf24',halo:'#0b2e24'});for(let i=0;i<n;i++)T(i+1+'',m.x+m.w*(i+.75)/n,Y+a*cy+13,{s:13,w:700,c:'#fff',halo:'#0b2e24'})}
  // thước thời gian của màn hình
  const by=m.by-4;arrow(m.x+m.w/2-40,by,m.x+3,by,K.ink,1.8);arrow(m.x+m.w/2+40,by,m.x+m.w-3,by,K.ink,1.8);T(vn(win,win<.01?3:2)+' s',m.x+m.w/2,by,{s:16,min:14,w:750});
  if(do_)say(`<p>${kq==='ok'?`<span class="ok">Đúng.</span> ${bai[0]} dao động trong ${vn(win,win<.01?3:2)} s, nên mỗi giây có ${bai[0]} : ${vn(win,win<.01?3:2)} = <b>${bai[2]}</b> dao động, tức ${bai[2]} Hz. Em đã đúng ${dung} câu.`:kq==='no'?`<span class="no">Chưa đúng.</span> ${sai>1?`Trên màn hình có ${bai[0]} dao động. `:'Một dao động gồm một đỉnh và một đáy, đếm lại nhé. '}Tần số bằng số dao động chia cho thời gian.`:`Đếm số dao động hiện trên màn hình trong <b>${vn(win,win<.01?3:2)} s</b>, tính tần số rồi bấm <b>Kiểm tra</b>.`}</p>`);
  else{const d=giu&&[A-giu[0],f-giu[1]];say(`<p>${giu?(d[0]||d[1]?`So với sóng xám: ${[d[0]&&`biên độ ${d[0]>0?'lớn hơn nên âm <b>to hơn</b>':'nhỏ hơn nên âm <b>nhỏ hơn</b>'}`,d[1]&&`tần số ${d[1]>0?'lớn hơn nên âm <b>cao hơn</b>':'nhỏ hơn nên âm <b>thấp hơn</b>'}`].filter(Boolean).join('; ')}.`:'Đã giữ sóng xám. Kéo một thanh trượt rồi so sánh hai sóng.')
   :!mo&&!ac?'Bấm <b>Nghe âm</b>, rồi kéo từng thanh trượt. Cái nào làm âm to lên, cái nào làm âm cao lên?':`Có ${n} dao động trong 0,01 s, vậy trong 1 s có ${f} dao động: tần số <b>${f} Hz</b>. Biên độ càng lớn, âm càng to; tần số càng lớn, âm càng cao.`}</p>`)}
},{noPause:true});
})();

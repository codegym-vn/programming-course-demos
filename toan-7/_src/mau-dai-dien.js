/*{"title":"Hỏi ai? Hai cách khảo sát việc lên thư viện","height":540,"out":72}*/
// 10 lớp, mỗi lớp 40 em; 120 em (30%) lên thư viện hằng tuần. Trong tuần khảo sát có 160 em đến thư viện: 120 em đó và 40 em chỉ ghé lần này.
const mix=a=>{for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a},all=mix([...Array(400).keys()]),hay=new Set(all.slice(0,120)),den=all.slice(0,160);
let m=Q.get('m')||'nam',S=new Set,KQ={nam:[],lan:[]},full=0;
seg('Cách hỏi',[['nam','Bạn Nam'],['lan','Bạn Lan']],m,v=>{m=v;S=new Set;upd()});
const go=button('Hỏi 100 bạn',()=>ask(1),true),g9=button('Hỏi thêm 10 đợt',()=>ask(10)),bf=button('Hỏi cả trường',()=>{full=1;S=new Set(all);upd()});
function ask(t){while(t--&&KQ[m].length<40){S=new Set(m==='nam'?mix([...den]).slice(0,100):[].concat(...[...Array(10).keys()].map(c=>mix([...Array(40).keys()].map(k=>c*40+k)).slice(0,10))));KQ[m].push([...S].filter(x=>hay.has(x)).length)}upd()}
function upd(){go.disabled=g9.disabled=KQ[m].length>=40;bf.hidden=full||!(KQ.nam.length&&KQ.lan.length);const k=KQ[m],who=m==='nam'?'các bạn đến thư viện tuần này':'10 bạn ngẫu nhiên ở mỗi lớp';
  say(full&&S.size===400?`<p><b>Cả trường: 120 trên 400 bạn lên thư viện hằng tuần, tức là 30%.</b></p><p>Kết quả của Lan quanh mức này. Kết quả của Nam lệch hẳn, dù cũng hỏi 100 bạn.</p>`
  :k.length&&S.size?`<p>Hỏi 100 bạn, gồm ${who}: <b>${k[k.length-1]}%</b> lên thư viện hằng tuần.</p><p>${KQ.nam.length&&KQ.lan.length?(full?'So kết quả này với vạch “cả trường”.':'Hai cách cho kết quả khác nhau. <b>Em đoán cách nào gần với cả trường hơn?</b>'):KQ.nam.length+KQ.lan.length>2?'Giờ đổi sang cách hỏi của bạn kia.':'Hỏi thêm vài đợt xem kết quả có thay đổi nhiều không.'}</p>`
  :`<p>Mỗi ô là một học sinh; ô đậm là bạn lên thư viện hằng tuần. ${m==='nam'?'Nam':'Lan'} hỏi ${who}.</p><p><b>Em đoán: bao nhiêu phần trăm sẽ trả lời “có”?</b></p>`);redraw()}
start((W,H)=>{const nar=W<480,cx=nar?5:8,cy=40/cx,bot=96,g=8,s=Math.min((W-4*g)/(5*cx),(H-bot-g-14)/(2*cy)),ox=(W-5*cx*s-4*g)/2,any=S.size;
  for(let j=0;j<400;j++){const c=Math.floor(j/40),k=j%40,x=ox+c%5*(cx*s+g)+k%cx*s,y=Math.floor(c/5)*(cy*s+g)+Math.floor(k/cx)*s,h=hay.has(j),on=S.has(j);svg+=`<rect x="${x+1.5}" y="${y+1.5}" width="${s-3}" height="${s-3}" rx="2" fill="${h?'#15803d':'#fff'}" stroke="${h?'#15803d':'#94a3b8'}" stroke-width="1.2" opacity="${any&&!on?.16:1}"/>`}
  const x0=nar?42:60,X=v=>x0+v/100*(W-x0-16),by=H-20,gt=2*cy*s+g+26,dy=by-gt,r1=gt+dy*.28,r2=gt+dy*.76;for(let v=0;v<=100;v+=20){ln(X(v),gt,X(v),by,'#e2e8f0',1);txt(X(v),H-8,v+'%',{s:12,c:C.mut,w:500})}
  [['nam','Nam',C.org,r1],['lan','Lan',C.vio,r2]].forEach(([k,t,c,y])=>{txt(2,y,t,{a:'start',s:14,c});const n={};KQ[k].forEach((v,j)=>{const q=n[v]=(n[v]||0)+1;circ(X(v),y+(q%2?1:-1)*Math.floor(q/2)*5,4,{f:c,c:'#fff',w:1})})});
  if(full){ln(X(30),gt-4,X(30),by,C.green,3);txt(X(30)+6,gt-6,'cả trường',{a:'start',s:13,c:C.green})}});upd();

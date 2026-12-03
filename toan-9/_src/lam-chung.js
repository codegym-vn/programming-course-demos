/*{"title":"Hai vòi cùng chảy: bao lâu thì đầy bể?","height":480,"out":92}*/
const L=[[3,6],[4,12],[6,12],[5,20],[10,10]];let i=clamp((+Q.get('c')||1)-1,0,4),t=0,g=null,done=false;
select('Chảy một mình',L.map(([a,b],j)=>[j,`${a} và ${b} giờ`]),i,v=>{i=+v;reset()});
const bs=[0,1,2].map(j=>button('',()=>{if(g!=null)return reset();g=opts()[j];run()}));
const tog=()=>L[i][0]*L[i][1]/(L[i][0]+L[i][1]);
const opts=()=>{const[a,b]=L[i],o=[a+b,(a+b)/2,tog()];return[...o.slice(i%3),...o.slice(0,i%3)]};
function reset(){cancelAnimationFrame(rafId);t=0;g=null;done=false;upd()}
function run(){anim(3200,u=>{t=u*Math.max(...L[i]);upd()},()=>{done=true;upd()})}
function upd(){const[a,b]=L[i],o=opts(),T=tog();bs.forEach((x,j)=>{x.hidden=g!=null&&j>0;x.disabled=g!=null&&!done;x.textContent=g==null?vn(o[j])+' giờ':'Làm lại'});
  if(g==null)say(`<p>Vòi I chảy một mình ${a} giờ đầy bể, vòi II chảy một mình ${b} giờ đầy bể.</p><p><b>Cả hai cùng chảy thì mấy giờ đầy bể?</b> Đoán rồi xem nước chảy.</p>`);
  else if(!done)say(`<p>Em đoán <b>${vn(g)} giờ</b>. Đã chảy được <b class="q">${vn(Math.floor(t*10)/10,1)} giờ</b>.</p>`);
  else{const s=a*b/gcd(a+b,a*b),r=(a+b)/gcd(a+b,a*b);say(`<p>${g===T?'<span class="ok">Em đoán đúng.</span> ':`<span class="no">Không phải ${vn(g)} giờ.</span> `}Mỗi giờ hai vòi chảy được <b class="q">${frac(1,a)} + ${frac(1,b)} = ${frac(r,s)}</b> bể, nên sau <b>${vn(T)} giờ</b> thì đầy.</p><p>${g===a+b?'Cộng thời gian thì ra lâu hơn cả một vòi chảy một mình!':'Ta cộng phần bể chảy được, không cộng thời gian.'}</p>`)}redraw()}
start((W,H)=>{const[a,b]=L[i],T=tog(),w=Math.min(150,(W-40)/3),gap=(W-3*w)/4,y0=62,h=H-y0-32,X=j=>gap+j*(w+gap);
  [['Vòi I',[a]],['Vòi II',[b]],['Cả hai vòi',[a,b]]].forEach(([n,v],j)=>{const x=X(j),full=j===2?T:v[0],u=Math.min(t,full);let y=y0+h;
    txt(x+w/2,14,n,{s:16});v.forEach((q,m)=>{const px=x+w/2+(v.length>1?(m?1:-1)*w*.2:0),c=q===v[0]&&j!==1&&m===0?'#2563eb':'#0f9d8a',k=u/q*h;
      svg+=`<path d="M${px-9} 30h18v9h-18z" fill="#64748b"/>`;if(t>0&&t<full)svg+=`<rect x="${px-3}" y="39" width="6" height="${y0+h-39}" fill="${c}" opacity=".45"/>`;
      svg+=`<rect x="${x}" y="${y-k}" width="${w}" height="${k}" fill="${c}" opacity=".75"/>`;y-=k;if(v.length>1&&k>24)txt(x+w/2,y+k/2,m?'từ vòi II':'từ vòi I',{s:W<480?13:14,c:C.ink})});
    poly([[x,y0],[x,y0+h],[x+w,y0+h],[x+w,y0]],{open:1,c:C.ink,w:3});
    txt(x+w/2,y0+h+18,j<2||t>=T?`${vn(full)} giờ`:'? giờ',{s:16,c:t>=full&&t>0?C.green:C.mut})});});upd();
if(Q.has('g')){g=opts()[+Q.get('g')];t=Math.max(...L[i]);done=true;upd()}

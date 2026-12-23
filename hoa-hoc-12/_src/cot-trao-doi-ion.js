/*{"title":"Cột trao đổi ion làm mềm nước cứng","height":560,"out":74,"label":"Ion calcium và magnesium bị hạt nhựa giữ lại, ion sodium đi ra theo nước"}*/
const NC=4,NR=4;let S,P,t,next,flow=true,hard,na,kept,turn;const col={Na:'#f9a8a8',Ca:'#93c5fd',Mg:'#6ee7c8'},lab={Na:'Na⁺',Ca:'Ca²⁺',Mg:'Mg²⁺'};
function reset(){S=Array.from({length:NR*NC},()=>'Na');P=[];t=0;next=.2;hard=na=kept=turn=0;flow=true;info()}
const fb=seg('Nước cứng',[[1,'Chảy'],[0,'Khoá']],1,v=>flow=!!v);button('Thay nhựa mới',()=>{reset();fb.set(1)});
function info(){say(`<p>Nhựa đã giữ <b>${kept}</b> ion Ca²⁺, Mg²⁺ và thả ra <b>${na}</b> ion Na⁺. Ion 2+ lọt qua: <b>${hard}</b>.</p><p>${hard?'<b class="an">Nhựa đã hết Na⁺</b> nên không làm mềm nước được nữa.':'Cứ 1 ion 2+ bị giữ lại thì 2 ion Na⁺ đi vào nước, nên điện tích không đổi.'}</p>`)}reset();
start((W,H,dt)=>{t+=dt;const cw=Math.min(W*.62,360*U),x0=W<480?W*.5-cw/2:W*.5-cw/2,y0=H*.15,ch=H*.7,r=Math.min(cw/NC,ch/NR)*.27,ir=Math.max(11,Math.min(15*U,r*.85)),pos=i=>[x0+(i%NC+.5)*cw/NC,y0+(Math.floor(i/NC)+.5)*ch/NR];
 line([[W/2,0],[W/2,y0]],'#cfe6fb',26*U);box(x0,y0,cw,ch,14,'#f2f8fe',K.line,2.5);line([[W/2,y0+ch+1],[W/2,H]],'#cfe6fb',26*U);
 T('Nước cứng vào',W/2+24*U+6,H*.06,{a:'left',w:700,s:15});T(hard?'Nước còn cứng':'Nước mềm ra',W/2+24*U+6,H*.94,{a:'left',w:700,s:15,c:hard?'#b91c1c':K.blue});
 if(W>=560){T('Hạt nhựa',x0-12,H*.45,{a:'right',s:15,w:700,c:K.org});T('cationite',x0-12,H*.45+19*U,{a:'right',s:15,w:700,c:K.org})}
 S.forEach((s,i)=>{const[x,y]=pos(i);ball(x,y,r,'#fde58a','','','#c98a12');T('2−',x,y-r*.35,{s:13,w:700,c:K.org});if(s==='Na'){ball(x-r*.75,y+r*.75,ir*.86,col.Na,'Na⁺');ball(x+r*.75,y+r*.75,ir*.86,col.Na,'Na⁺')}else if(s==='Ca'||s==='Mg')ball(x+r*.6,y+r*.7,ir,col[s],lab[s])});
 if(flow&&t>next&&hard<6){next=t+1.1;const m=turn++%3===2?'Mg':'Ca',i=S.indexOf('Na');if(i>=0){S[i]='w'+m;const[x,y]=pos(i);P.push({k:m,i,s:0,path:[[W/2,-10],[W/2,y0+4],[x,y0+10],[x,y]]})}else{const x=x0+cw*(turn%3+1)/NC;P.push({k:m,i:-1,s:0,path:[[W/2,-10],[W/2,y0+6],[x,y0+ch*.3],[x,y0+ch*.8],[W/2,y0+ch],[W/2,H+14]]})}}
 const add=[];P=P.filter(p=>{p.s+=dt*(p.i===-1?.28:p.i===-2?.5:.75);const[x,y]=along(p.path,p.s);ball(x,y,ir*(p.k==='Na'?.9:1),col[p.k],lab[p.k]);if(p.s<1)return true;
  if(p.i>=0){S[p.i]=p.k;kept++;na+=2;const[a,b]=pos(p.i);for(const d of[-1,1]){const lx=clamp(a+d*cw/NC/2,x0+ir,x0+cw-ir);add.push({k:'Na',i:-2,s:d<0?0:-.12,path:[[a+d*r*.75,b+r*.75],[lx,b+r],[lx,y0+ch-ir],[W/2,y0+ch],[W/2,H+14]]})}info()}else if(p.i===-1){hard++;info()}return false});P.push(...add)
});

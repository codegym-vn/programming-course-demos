/*{"title":"Ăn mòn điện hoá: kim loại nào bị mòn?","height":560,"out":96,"label":"Thép tiếp xúc với kim loại khác dưới lớp nước, electron đi từ kim loại bị ăn mòn sang kim loại kia"}*/
const X={C:{n:'Không gắn gì (thép có lẫn carbon)',l:'C',c:'#39424f',e:9},Cu:{n:'Gắn đồng (+0,340 V)',l:'Cu',c:'#c2622d',e:.34},Sn:{n:'Gắn thiếc (−0,137 V)',l:'Sn',c:'#b9c0c9',e:-.137},Zn:{n:'Gắn kẽm (−0,762 V)',l:'Zn',c:'#9aa3b0',e:-.762},Mg:{n:'Gắn magnesium (−2,356 V)',l:'Mg',c:'#c9cfd8',e:-2.356}};
let k=pick(Object.keys(X),'C'),wet=true,t=0,w=0;
select('Thép (Fe, −0,44 V)',Object.entries(X).map(([a,b])=>[a,b.n]),k,v=>{k=v;w=0;info()});
seg('Bề mặt',[[1,'Ướt'],[0,'Khô']],1,v=>{wet=!!v;info()});button('Làm lại',()=>w=0);
function info(){const x=X[k],fe=x.e>-.44;if(!wet)return say('<p>Không có dung dịch chất điện li nên không tạo thành pin. Ăn mòn điện hoá không xảy ra.</p>');
 say(`<div class="cols"><div><span class="an">Anode: ${fe?'Fe':x.l} bị ăn mòn</span><p class="eq">${fe?'Fe':x.l} → ${fe?'Fe':x.l}²⁺ + 2e</p></div><div><span class="ca">Cathode: ${fe?x.l==='C'?'carbon':x.l:'Fe'} giữ nguyên</span><p class="eq">O₂ + 2H₂O + 4e → 4OH⁻</p></div></div><p>${k==='C'?'Thép tự gỉ vì sắt và carbon tạo thành vô số pin nhỏ.':fe?`${x.l} có thế lớn hơn sắt nên thép gỉ <b>nhanh hơn</b>.`:`${x.l} có thế nhỏ hơn sắt nên bị mòn thay. <b>Thép được bảo vệ.</b>`}</p>`)}info();
start((W,H,dt)=>{const x=X[k],fe=x.e>-.44,sp=k==='C'?.6:1;if(wet){t+=dt;w=Math.min(1,w+dt/22*sp)}
 const y=H*.5,b=H*.94,mid=k==='C'?W*.7:W*.56,x0=W*.03,x1=W*.97;
 if(wet){box(x0,H*.07,x1-x0,y-H*.07+4,[14,14,0,0],'#dceefb','#8ec1e8',1.5);T('lớp nước có chất điện li',W/2,H*.07+13*U+2,{s:13,c:'#0c5687'})}else T('không khí khô',W/2,y-H*.16,{s:15,c:K.mut});
 // khối kim loại; anode lõm dần
 const block=(a,c,col,an)=>{const d=an&&wet?w*(b-y)*.5:0,m=(a+c)/2,h=(c-a)*.4;g.beginPath();g.moveTo(a,b);g.lineTo(a,y);g.lineTo(m-h,y);if(d>1)g.bezierCurveTo(m-h*.6,y+d*1.3,m+h*.6,y+d*1.3,m+h,y);g.lineTo(c,y);g.lineTo(c,b);g.closePath();g.fillStyle=col;g.fill();g.strokeStyle='#4b5563';g.lineWidth=1.5;g.stroke()};
 if(wet)box(x0,y-1,x1-x0,(b-y)*.7,0,'#dceefb');
 block(x0,mid,'#8b95a3',fe);block(mid,x1,x.c,!fe);
 const A=fe?(x0+mid)/2:(mid+x1)/2,C=fe?(mid+x1)/2:(x0+mid)/2,ly=b-15*U;
 T('Fe',x0+12,ly,{a:'left',w:700,s:18,c:'#fff'});T(x.l,x1-12,ly,{a:'right',w:700,s:18,c:/Cu|^C$/.test(x.l)?'#fff':K.ink});
 if(!wet)return;
 if(fe&&w>.05){const R=rng(3);g.globalAlpha=.9;for(let i=0;i<60*w;i++){const s=R()<.5?-1:1,q=R();ball(A+s*(mid-x0)*(.3+.16*q),y-2-R()*7*w*U,3+R()*3,'#b4531a','','','#8f3f10')}g.globalAlpha=1;if(w>.2)T('gỉ sắt',A-(mid-x0)*.34,y-18*U-4,{s:14,w:700,c:'#8f3f10'})}
 T('Anode',A,y+(b-y)*(.22+.5*w)+8,{w:700,s:15,c:'#fff',halo:'#b91c1c'});T('Cathode',C-(fe?1:-1)*W*.02,y+16*U+4,{w:700,s:15,c:'#fff',halo:'#1d4ed8'});
 // electron đi trong kim loại
 const ey=y+(b-y)*.78,sx=A+(fe?1:-1)*W*.09,P=[[sx,y+(b-y)*(.15+.4*w)],[sx,ey],[C+(fe?1:-1)*W*.08,ey],[C+(fe?1:-1)*W*.08,y+6]];for(let i=0;i<5;i++){const s=(t*.16*sp+i/5)%1,p=along(P,s);electron(p[0],p[1],Math.max(6,7*U))}
 const r=Math.max(14,17*U),wy=H*.2;
 for(let i=0;i<2;i++){const s=(t*.16*sp+i/2)%1;g.globalAlpha=Math.sin(Math.PI*s)**.5;ball(A+Math.sin(i*4+s*3)*r*1.5,lerp(y-4,wy+r*.6,s),r,'#fff',(fe?'Fe':x.l)+'²⁺','#b91c1c','#b91c1c');
  const q=(t*.16*sp+i/2+.25)%1;if(q<.5){g.globalAlpha=Math.min(1,q*6);ball(C-r*1.2,lerp(wy,y-r,q*2),r*.9,'#fff','O₂',K.ink)}else{g.globalAlpha=clamp((1-q)*4,0,1);const z=q*2-1;ball(C+r*(-.3+z*.5),lerp(y-r,wy+r,z),r*.9,'#e9f7ee','OH⁻',K.green,K.green);ball(C+r*(1.6+z*.5),lerp(y-r,wy+r*1.6,z),r*.9,'#e9f7ee','OH⁻',K.green,K.green)}}g.globalAlpha=1
});

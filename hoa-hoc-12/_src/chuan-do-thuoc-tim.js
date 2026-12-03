/*{"title":"Chuẩn độ iron(II) bằng thuốc tím","height":560,"out":74,"label":"Burette chứa dung dịch thuốc tím nhỏ xuống bình tam giác chứa dung dịch FeSO₄"}*/
// Điểm cuối: giọt đầu tiên làm màu hồng nhạt không mất đi. 1 giọt = 0,05 mL.
let Vq,v,fall=[],flash=0,show=0,lock=0,ask=false;const G=.05;
function moi(){Vq=Math.round(60+Math.random()*80)*G-.02;v=0;fall=[];flash=0;show=0;ask=false;info()}
const add=x=>{if(v+x>10.001)return;fall.push({y:0,d:x})};
const b1=button('Nhỏ 1 mL',()=>add(1)),b2=button('Nhỏ 0,2 mL',()=>add(.2)),b3=button('Nhỏ 1 giọt (0,05 mL)',()=>add(G),true);button('Mẫu mới',moi);
function info(){const ex=+(v-Vq).toFixed(3);let s;
 if(ex<0)s=v===0?'<p>Bình có 5,0 mL dung dịch FeSO₄ và H₂SO₄ loãng. Nhỏ dung dịch KMnO₄ 0,02 M tới khi dung dịch có màu <b>hồng nhạt bền</b>.</p>':Vq-v>.5?'<p>Màu tím mất ngay khi lắc: Fe²⁺ còn nhiều, đang khử MnO₄⁻.</p>':'<p>Màu hồng mất <b>chậm hơn</b>. Sắp tới điểm kết thúc, hãy nhỏ từng giọt.</p>';
 else if(ex<.06)s=`<p><b>Điểm kết thúc!</b> Màu hồng nhạt không mất. V(KMnO₄) = ${vn(v,2)} mL.</p><p>C(FeSO₄) = 5 · 0,02 · ${vn(v,2)} : 5,0 = <b>${vn(.02*v,3)} M</b></p>`;
 else s=`<p><b>Quá điểm kết thúc.</b> Thuốc tím dư nên màu đậm. Nếu dùng ${vn(v,2)} mL để tính, nồng độ FeSO₄ sẽ lớn hơn thực tế. Hãy làm mẫu mới.</p>`;say(s)}
moi();
start((W,H,_,dt)=>{const cx=W*.46,bw=Math.max(22,26*U),bt=10,bh=H*.5,tip=bt+bh+22*U,fw=Math.min(W*.46,H*.42),ft=H*.64,fb=H-6,sc=bh-14,Y=x=>bt+10+x/10*sc;
 show+=(v-show)*(1-Math.exp(-dt*7));flash=Math.max(0,flash-dt/(Vq-v<.5&&Vq>v?1.5:.55));
 // burette
 box(cx-bw/2+1,Y(show),bw-2,bt+bh-Y(show),[0,0,5,5],'#7a1fa2');box(cx-bw/2,bt,bw,bh,[2,2,6,6],null,K.line,2);line([[cx,bt+bh],[cx,tip]],K.line,5);line([[cx,bt+bh],[cx,tip-2]],'#7a1fa2',2);line([[cx-13,bt+bh+9*U],[cx+13,bt+bh+9*U]],K.ink,6);
 for(let i=0;i<=10;i++){line([[cx+bw/2,Y(i)],[cx+bw/2+(i%5?7:12),Y(i)]],K.line,1.4);if(i%(H<320?5:2)===0||i===5)if(i%2===0||H<320)T(''+i,cx+bw/2+18,Y(i),{a:'left',s:13})}
 arrow(cx-bw/2-34,Y(show),cx-bw/2-4,Y(show),K.red,2);T(vn(v,2)+' mL',cx-bw/2-38,Y(show)+1,{a:'right',w:700,s:17,c:'#b91c1c'});
 T('KMnO₄ 0,02 M',cx+bw/2+46,bt+18*U,{a:'left',s:15,w:600,c:'#7a1fa2'});
 // bình tam giác
 const ex=v-Vq,n=fw*.16,c=ex>=0?clamp(.16+ex*.9,.16,.8):0,sy=lerp(ft,fb,.5),wl=lerp(n,fw/2,(sy-ft-(fb-ft)*.18)/((fb-ft)*.82)),path=()=>{g.beginPath();g.moveTo(cx-n,ft);g.lineTo(cx-n,ft+(fb-ft)*.18);g.lineTo(cx-fw/2,fb-8);g.quadraticCurveTo(cx-fw/2-2,fb,cx-fw/2+9,fb);g.lineTo(cx+fw/2-9,fb);g.quadraticCurveTo(cx+fw/2+2,fb,cx+fw/2,fb-8);g.lineTo(cx+n,ft+(fb-ft)*.18);g.lineTo(cx+n,ft)};
 g.save();path();g.closePath();g.clip();g.fillStyle=c?'#fff':'#eef4ee';g.fillRect(0,sy,W,H);if(c){g.fillStyle=`rgba(224,40,150,${c})`;g.fillRect(0,sy,W,H)}
 if(flash>0&&!c){const q=1-flash,gr=g.createRadialGradient(cx,sy+6,2,cx,sy+10,10+fw*.45*q);gr.addColorStop(0,`rgba(150,30,160,${.75*flash})`);gr.addColorStop(1,'rgba(150,30,160,0)');g.fillStyle=gr;g.fillRect(0,sy,W,H)}g.restore();
 path();g.strokeStyle=K.line;g.lineWidth=2.5;g.stroke();line([[cx-wl,sy],[cx+wl,sy]],'#7b8ba1',1);
 if(W<330){T('FeSO₄',cx+fw/2+6,fb-44,{a:'left',s:15,w:600});T('+ H₂SO₄',cx+fw/2+6,fb-28,{a:'left',s:15,w:600})}else T('FeSO₄ + H₂SO₄',cx+fw/2+10,fb-30,{a:'left',s:15,w:600});T(W<330?'5,0 mL':'5,0 mL FeSO₄',cx+fw/2+(W<330?6:10),fb-10,{a:'left',s:13,c:K.mut});
 fall=fall.filter(d=>{d.y+=dt*2.4;if(d.y>=1){v=+(v+d.d).toFixed(2);flash=1;info();return false}const y=lerp(tip,sy,d.y*d.y);ball(cx,y,d.d>=1?6:d.d>.1?4.5:3.2,'#7a1fa2','','','#5b1480');return true})
},{noPause:true});

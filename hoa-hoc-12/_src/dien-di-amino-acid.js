/*{"title":"Amino acid chạy về cực nào?","height":540,"out":52,"label":"Ba amino acid glycine, glutamic acid, lysine di chuyển trong điện trường khi đổi pH"}*/
// pKa theo thứ tự proton tách ra; q0 là điện tích ở dạng nhiều proton nhất.
const A=[{n:'Glutamic acid',pk:[2.19,4.25,9.67],q0:1,c:'#f7b4b4',f:['HOOC–[CH₂]₂–CH(NH₃⁺)–COOH','HOOC–[CH₂]₂–CH(NH₃⁺)–COO⁻','⁻OOC–[CH₂]₂–CH(NH₃⁺)–COO⁻','⁻OOC–[CH₂]₂–CH(NH₂)–COO⁻']},
 {n:'Glycine',pk:[2.34,9.6],q0:1,c:'#fbdc7f',f:['H₃N⁺–CH₂–COOH','H₃N⁺–CH₂–COO⁻','H₂N–CH₂–COO⁻']},
 {n:'Lysine',pk:[2.18,8.95,10.53],q0:2,c:'#a5c8fa',f:['H₃N⁺–[CH₂]₄–CH(NH₃⁺)–COOH','H₃N⁺–[CH₂]₄–CH(NH₃⁺)–COO⁻','H₃N⁺–[CH₂]₄–CH(NH₂)–COO⁻','H₂N–[CH₂]₄–CH(NH₂)–COO⁻']}];
let pH=6,on=true;A.forEach(a=>a.x=0);
const q=a=>a.q0-a.pk.reduce((s,k)=>s+1/(1+10**(k-pH)),0),form=a=>a.f[a.pk.filter(k=>pH>k).length];
const still=c=>Math.abs(c)<.002;
range('pH của dung dịch',1,13,.1,6,v=>vn(v,1),v=>{pH=v;info()});
seg('Dòng điện',[[1,'Bật'],[0,'Tắt']],1,v=>on=!!v);button('Về vạch giữa',()=>A.forEach(a=>a.x=0));
function info(){const g0=A.map(a=>[a.n+(!still(q(a))&&Math.abs(q(a))<.3?' (chậm)':''),q(a)]),L=f=>g0.filter(x=>f(x[1])).map(x=>x[0]).join(', ');const p=[];const a=L(c=>!still(c)&&c>0),b=L(c=>!still(c)&&c<0),s=L(still);
 if(a)p.push(`<b class="ca">Về cực âm:</b> ${a}.`);if(b)p.push(`<b class="an">Về cực dương:</b> ${b}.`);if(s)p.push(`<b>Hầu như đứng yên:</b> ${s}.`);say('<p>'+p.join(' ')+'</p>')}
info();
start((W,H,dt)=>{const ew=Math.max(26,34*U),m=ew+8,lh=(H-26)/3,r=Math.max(15,19*U);
 box(0,22,W,H-24,8,'#eef5fb');box(0,22,ew,H-24,[8,0,0,8],'#1f2937');box(W-ew,22,ew,H-24,[0,8,8,0],'#c81e1e');T('−',ew/2,H/2+10,{w:700,s:26,c:'#fff'});T('+',W-ew/2,H/2+10,{w:700,s:26,c:'#fff'});
 T('cực âm',0,9,{a:'left',s:14,w:600});T('cực dương',W,9,{a:'right',s:14,w:600,c:'#b91c1c'});
 line([[W/2,26],[W/2,H-6]],'#94a3b8',1.5,[5,5]);
 A.forEach((a,i)=>{const y=24+lh*i,c=q(a),cy=y+lh*.48;if(i)line([[ew,y],[W-ew,y]],'#c7d5e4',1);
  if(on&&!still(c)){a.x-=Math.sign(c)*Math.abs(c)**.4*dt*.16;a.x=clamp(a.x,-1,1)}
  T(a.n,m,y+13*U+3,{a:'left',w:700,s:15});
  const x=W/2+a.x*(W/2-m-r);ball(x,cy,r,a.c,Math.abs(c)<.5?'±':c>0?'+':'−',K.ink);
  if(on&&!still(c)&&Math.abs(a.x)<.98)arrow(x-Math.sign(c)*(r+4),cy,x-Math.sign(c)*(r+26),cy,c>0?K.blue:K.red,2.5);
  T(form(a),W/2,y+lh-13*U-4,{s:W<420?13:15,w:600,halo:'#eef5fb'})})
});

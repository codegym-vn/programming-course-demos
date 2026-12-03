/*{"title":"Gấp giấy, cắt và mở ra","height":540,"out":72}*/
// Toạ độ giấy: tâm O = (0,0), tờ giấy mở rộng từ -100 đến 100. Khi gấp, phần còn lại là x >= 0 (và y <= 0 nếu gấp hai lần).
const PRE={1:{'Chữ A':'M0 -78L14 -78L58 78L32 78L23 42L0 42ZM0 20L17 20L0 -38Z','Chữ T':'M0 -70L56 -70L56 -42L14 -42L14 72L0 72Z','Trái tim':'M0 -34C12 -74 74 -74 70 -24C67 12 28 42 0 72Z','Con bướm':'M0 -46L5 -46L5 -20C22 -78 84 -78 80 -36C77 -8 46 0 30 4C62 10 68 54 42 62C22 66 8 36 5 24L5 46L0 46Z'},
 2:{'Cỏ bốn lá':'M0 0C0 -34 2 -80 34 -80C50 -80 56 -66 52 -52C66 -56 80 -50 80 -34C80 -2 34 0 0 0Z','Ngôi sao':'M0 -84L18 -18L84 0L0 0Z','Hoa văn':'M0 -90L12 -70L0 -50ZM90 0L70 -12L50 0ZM22 -22L62 -34L70 -70L34 -62ZM0 -16L16 0L0 0Z'}};
let f=Q.get('f')==='2'?2:1,cuts=[],u=1,v=1,rot=0,open=false,pts=null,raf;
stage.innerHTML='<svg id="pp" viewBox="-112 -108 224 216" role="img" aria-label="Tờ giấy gấp, kéo để vẽ đường cắt"></svg>';const el=$('pp');
el.style.cssText='touch-action:none;user-select:none;-webkit-user-select:none';
const sf=seg('Gấp giấy',[[1,'1 lần'],[2,'2 lần']],f,x=>{f=x;fill();fold();cuts=[];draw()});
const pre=select('Mẫu cắt',[],0,x=>{fold();cuts=x?[PRE[f][x]]:[];draw()});
const bo=button('',()=>{open?(fold(),draw()):unfold()},true),br=button('Quay nửa vòng',()=>anim(800,t=>rot=180*t,()=>{rot=0;say('<p>Quay nửa vòng quanh O, hoa văn <b>chồng khít với chính nó</b>. Vậy O là tâm đối xứng.</p>')})),bc=button('Giấy mới',()=>{fold();cuts=[];pre.value='';draw()});
bo.style.minWidth='94px';
function fill(){pre.replaceChildren(new Option('Tự cắt',''),...Object.keys(PRE[f]).map(k=>new Option(k,k)))}
function fold(){cancelAnimationFrame(raf);open=false;u=v=1;rot=0}
function anim(ms,fn,end){cancelAnimationFrame(raf);if(matchMedia('(prefers-reduced-motion: reduce)').matches){fn(1);end&&end();return draw(1)}const t0=performance.now();(function g(n){const t=clamp((n-t0)/ms,0,1);fn(t*t*(3-2*t));if(t<1)raf=requestAnimationFrame(g);else end&&end();draw(1)})(t0)}
function unfold(){open=true;const fin=()=>say(f===1?'<p>Nếp gấp <b>d</b> là trục đối xứng: hai nửa hai bên d chồng khít lên nhau khi gấp lại.</p>':'<p>Hai nếp gấp là hai trục đối xứng. <b>Giao điểm O của chúng có là tâm đối xứng không?</b> Bấm Quay nửa vòng để kiểm tra.</p>');
  f===1?anim(900,t=>u=1-2*t,fin):anim(1700,t=>{v=1-2*clamp(t*2,0,1);u=1-2*clamp(t*2-1,0,1)},fin)}
function draw(quiet){const H=f===2,paper=H?'M0 0H100V-100H0Z':'M0 -100H100V100H0Z',d=cuts.join('');
  const q=`<g mask="url(#m)"><path d="${paper}" fill="#f4a9bb"/></g>`;
  // lớp lật: scale đi từ 1 (đang gấp) tới -1 (đã mở)
  const h=H?`<g>${q}</g><g transform="scale(1 ${v})">${q}</g>`:q,full=`<g>${h}</g><g transform="scale(${u} 1)">${h}</g>`,dash='stroke="#1d4ed8" stroke-width="1.3" stroke-dasharray="5 3.5"',tx=(x,y,t)=>`<text x="${x}" y="${y}" font-size="9" font-weight="700" fill="#1d4ed8" stroke="#fff" stroke-width="2.5" paint-order="stroke" text-anchor="middle">${t}</text>`;
  const done=open&&u===-1;
  el.innerHTML=`<defs><mask id="m" maskUnits="userSpaceOnUse" x="-110" y="-110" width="220" height="220"><path d="${paper}" fill="#fff"/><path d="${d||'M0 0'}" fill="#000" fill-rule="evenodd"/></mask></defs>`+(open?'':`<path d="M-100 -100H100V100H-100Z" fill="none" stroke="#cbd5e1" stroke-dasharray="3 4"/>`)+
  `<g transform="rotate(${rot})">${full}${rot?'<circle cx="88" cy="-88" r="4" fill="#1d4ed8"/>':''}</g>`+`<path d="M0 -104V104" ${dash}/>`+(H?`<path d="M-104 0H104" ${dash}/>`:'')+(H?tx(-7,-4,'O'):tx(-6,-96,'d'))+
  (pts?`<polyline points="${pts.map(p=>p.join()).join(' ')}" fill="none" stroke="#111827" stroke-width="1.6" stroke-linejoin="round"/>`:'');
  bo.textContent=open?'Gấp lại':'Mở giấy';bo.disabled=!cuts.length;br.hidden=!(H);br.disabled=!done;
  if(!quiet&&!open)say(cuts.length?`<p>Em đoán xem khi mở giấy ra sẽ thấy hình gì, rồi bấm <b>Mở giấy</b>. Có thể cắt thêm trước khi mở.</p>`:`<p>Giấy đã gấp ${H?'hai lần':'đôi'} theo nếp nét đứt. <b>Kéo trên phần giấy hồng để vẽ một đường cắt</b> bắt đầu và kết thúc ở nếp gấp, hoặc chọn mẫu cắt.</p>`)}
const P=e=>{const p=new DOMPoint(e.clientX,e.clientY).matrixTransform(el.getScreenCTM().inverse()),x=clamp(p.x,0,100),y=clamp(p.y,-100,f===2?0:100);return[Math.round((x<6?0:x)*10)/10,Math.round((f===2&&y>-6?0:y)*10)/10]};
el.addEventListener('pointerdown',e=>{if(open)return;el.setPointerCapture(e.pointerId);pts=[P(e)]});
el.addEventListener('pointermove',e=>{if(!pts)return;const p=P(e),q=pts[pts.length-1];if(Math.hypot(p[0]-q[0],p[1]-q[1])>2){pts.push(p);draw(1)}});
const up=()=>{if(!pts)return;const p=pts,q=[p[0],p[p.length-1]];pts=null;let s=0;p.forEach((a,i)=>{const b=p[(i+1)%p.length];s+=a[0]*b[1]-a[1]*b[0]});
  if(f===2&&((q[0][0]===0&&q[1][1]===0)||(q[0][1]===0&&q[1][0]===0)))p.push([0,0]);
  if(Math.abs(s)>80||p.length>6&&p[p.length-1][0]===0&&p[p.length-1][1]===0)cuts.push('M'+p.map(a=>a.join(' ')).join('L')+'Z');draw()};
el.addEventListener('pointerup',up);el.addEventListener('pointercancel',()=>{pts=null;draw()});
fill();const k0=Q.get('k')||Object.keys(PRE[f])[f===1?2:0];if(k0!=='0'){pre.value=k0;cuts=[PRE[f][k0]]}draw();if(Q.get('o')){open=true;u=-1;v=f===2?-1:1;draw()}

/*{"title":"Tung 10 lần hay 1 000 lần: kết quả nào ổn định hơn?","height":500,"out":72}*/
const N=[10,100,1000],D={10:[],100:[],1000:[]},sp=n=>n===1000?'1 000':n;let n=+Q.get('n')||10;
seg('Mỗi lượt tung',N.map(v=>[v,sp(v)+' lần']),n,v=>{n=v;upd()});
const b1=button('Tung 1 lượt',()=>go(1)),b9=button('Tung 10 lượt',()=>go(10),true);button('Xoá',()=>{N.forEach(k=>D[k]=[]);last=null;upd()});
let last=null;
function go(t){while(t--&&D[n].length<40){let k=0;for(let j=0;j<n;j++)k+=Math.random()<.5;D[n].push(k);last=[k,n]}upd()}
const span=k=>{const a=D[k].map(x=>x/k);return[Math.min(...a),Math.max(...a)]};
function upd(){b1.disabled=b9.disabled=D[n].length>=40;const f=N.filter(k=>D[k].length>4);let h;
  if(!last)h='<p>Mỗi lượt, em tung đồng xu nhiều lần rồi tính xác suất thực nghiệm của mặt sấp.</p><p><b>Em đoán xem: tung 10 lần hay 1 000 lần thì các lượt cho kết quả gần nhau hơn?</b></p>';
  else{h=`<p>Lượt vừa rồi: ${last[0]} lần sấp trong ${sp(last[1])} lần tung, xác suất thực nghiệm là <b>${vn(last[0]/last[1],3)}</b>.</p>`;
    if(f.length>1){const a=f[0],b=f[f.length-1],A=span(a),B=span(b);h=`<p>Vừa rồi: ${last[0]} lần sấp, xác suất thực nghiệm <b>${vn(last[0]/last[1],3)}</b>.</p><p>Lượt ${sp(a)} lần: từ ${vn(A[0],3)} đến ${vn(A[1],3)}. Lượt ${sp(b)} lần: từ ${vn(B[0],3)} đến ${vn(B[1],3)}. ${B[1]-B[0]<(A[1]-A[0])*.7?'<b>Ít chênh nhau hơn hẳn.</b>':'Em tung thêm vài lượt nữa rồi so sánh.'}</p>`}
    else h+=`<p>${D[n].length>4?`Các lượt ${sp(n)} lần cho kết quả từ ${vn(span(n)[0],3)} đến ${vn(span(n)[1],3)}. Đổi số lần tung rồi thử lại.`:'Mỗi chấm là một lượt. Em tung thêm vài lượt nữa xem có ra đúng số ấy không.'}</p>`}
  say(h);redraw()}
start((W,H)=>{const x0=36,t=14,b=H-30,Y=v=>b-v*(b-t),cw=(W-x0)/3;for(let v=0;v<=10;v+=2){ln(x0,Y(v/10),W,Y(v/10),'#e2e8f0',1);txt(x0-8,Y(v/10),vn(v/10),{s:13,c:C.mut,a:'end',w:500})}
  N.forEach((k,c)=>{const X=x0+cw*(c+.5);if(k===n)svg+=`<rect x="${X-cw/2+3}" y="${t-8}" width="${cw-6}" height="${b-t+16}" rx="8" fill="#2563eb" fill-opacity=".07"/>`;txt(X,H-9,sp(k)+' lần',{s:14,c:k===n?C.blue:C.mut});
    const bins={};D[k].forEach((v,j)=>(bins[Math.round(Y(v/k)/9)]??=[]).push([j,Y(v/k)]));for(const q of Object.values(bins)){const s=Math.min(10,(cw-18)/q.length);q.forEach(([j,y],m)=>put(k+'_'+j,{x:X+(m-(q.length-1)/2)*s-4.5,y:y-4.5,w:9,h:9,s:'border-radius:50%;border:1px solid #fff;background:'+[C.org,C.vio,C.green][c]}))}})});upd();

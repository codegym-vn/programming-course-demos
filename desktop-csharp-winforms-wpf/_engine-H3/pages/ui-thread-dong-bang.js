/* ===== Logic: mô phỏng luồng UI theo thời gian ảo (ms) ===== */
const Logic=(()=>{
  const HUNG_MS=5000; // Windows đánh dấu Not Responding khi cửa sổ không lấy thông điệp khoảng 5 giây
  const DATA=["Nguyễn Văn An","Trần Thị Bình","Lê Hoàng Cường"];
  function create(mode,dur){
    const s={mode,dur,t:0,busy:null,queue:[],pool:[],segs:[],log:[],vm:{TrangThai:"Chưa tải",DanhSach:[],running:false},text:"Thử gõ vào đây trong lúc tải",clock:0,painted:null,hung:false,runs:0};
    paint(s);return s;
  }
  const L=(s,t,msg,c)=>s.log.push({t,msg,c:c||""});
  function paint(s){s.painted={TrangThai:s.vm.TrangThai,items:s.vm.DanhSach.slice(),text:s.text,clock:s.clock,btn:!s.vm.running};}
  function handle(s,m,T){
    s.segs.push({lane:"ui",kind:"tick",start:T,end:T});
    if(m.type=="key"){s.text+=m.ch;if(m.queued)L(s,T,`Lấy phím "${m.ch}" ra khỏi hàng đợi`,"mut");return;}
    if(m.type=="back"){s.text=s.text.slice(0,-1);return;}
    if(m.type=="click"){
      if(s.mode=="async"&&s.vm.running){L(s,T,"Nút đang mờ (lệnh async đang chạy) → bỏ qua","mut");return;}
      s.runs++;
      s.vm.TrangThai="Đang tải...";s.vm.DanhSach=[];
      if(s.mode=="sync"){
        s.busy={start:T,until:T+s.dur};s.segs.push({lane:"ui",kind:"block",start:T,end:T+s.dur,label:`Thread.Sleep(${s.dur})`});
        L(s,T,`${m.queued?"Lấy cú bấm ra khỏi hàng đợi → ":""}TaiDuLieu() chạy trên luồng UI: gán "Đang tải..." rồi Thread.Sleep(${s.dur}), luồng UI bị chặn`,"err");
      }else{
        s.vm.running=true;s.pool.push({start:T,end:T+s.dur});s.segs.push({lane:"pool",kind:"work",start:T,end:T+s.dur,label:"DocDuLieuCham"});
        L(s,T,"TaiDuLieuAsync(): gán \"Đang tải...\", await Task.Run(DocDuLieuCham) → luồng UI rảnh, nút tự mờ","ok");
      }
      return;
    }
    if(m.type=="cont"){
      s.vm.DanhSach=DATA.slice();s.vm.TrangThai=`Đã tải ${s.vm.DanhSach.length} học viên`;s.vm.running=false;
      L(s,T,"Task xong → phần sau await chạy trên luồng UI: thêm vào DanhSach, nút sáng lại","ok");
    }
  }
  function finishSync(s,T){
    s.vm.DanhSach=DATA.slice();s.vm.TrangThai=`Đã tải ${s.vm.DanhSach.length} học viên`;
    L(s,T,`Hết Thread.Sleep: thêm học viên, luồng UI trở lại vòng lặp${s.queue.length?`, xử lý ${s.queue.length} thông điệp đang chờ`:""}`,"ok");
    s.busy=null;
  }
  function advance(s,now){
    for(let guard=0;guard<1000;guard++){
      if(s.busy){if(s.busy.until<=now){const T=s.busy.until;finishSync(s,T);s.cursor=T;s.clock=T;paint(s);continue;}break;}
      const done=s.pool.filter(p=>p.end<=now);
      if(done.length){s.pool=s.pool.filter(p=>p.end>now);done.forEach(p=>s.queue.push({type:"cont",at:p.end}));}
      if(s.queue.length){const m=s.queue.shift(),T=Math.max(m.at||0,s.cursor||0);handle(s,m,T);if(!s.busy){s.clock=T;paint(s);} // WPF vẽ lại (ưu tiên Render) trước thông điệp kế tiếp
        continue;}
      break;
    }
    s.t=now;s.cursor=now;
    if(!s.busy){s.clock=now;paint(s);}
    s.hung=!!s.busy&&now-s.busy.start>=HUNG_MS;
    return s;
  }
  function input(s,m,now){
    advance(s,now);
    if(s.busy){m.queued=true;m.at=now;s.queue.push(m);
      if(m.type=="click")L(s,now,"Bấm chuột khi luồng UI đang bận → thông điệp vào hàng đợi","mut");
      else if(!s.queue.some(q=>q!==m&&q.type=="key"))L(s,now,"Gõ phím khi luồng UI đang bận → vào hàng đợi, chưa hiện","mut");
      return s;}
    if(m.type=="click"&&s.mode=="async"&&s.vm.running)return s; // nút mờ: không nhận cú bấm
    handle(s,m,now);advance(s,now);return s;
  }
  return {create,advance,input,HUNG_MS};
})();
if(typeof module!=="undefined"){module.exports=Logic;}
else{
/* ===== Giao diện ===== */
const CODE=(mode,dur)=>mode=="sync"?[
"[RelayCommand]","private void TaiDuLieu()","{","    TrangThai = \"Đang tải...\";","    DanhSach.Clear();","    List<HocVien> ds = DocDuLieuCham(); // gọi thẳng: chặn luồng UI","    foreach (var hv in ds)","        DanhSach.Add(hv);","    TrangThai = $\"Đã tải {DanhSach.Count} học viên\";","}","",
"private static List<HocVien> DocDuLieuCham()","{",`    Thread.Sleep(${dur}); // giả lập đọc tệp lớn`,"    return [ /* HV001, HV002, HV003 */ ];","}"]:[
"[RelayCommand]","private async Task TaiDuLieuAsync()","{","    TrangThai = \"Đang tải...\";","    DanhSach.Clear();","    List<HocVien> ds = await Task.Run(DocDuLieuCham);","    foreach (var hv in ds)","        DanhSach.Add(hv);","    TrangThai = $\"Đã tải {DanhSach.Count} học viên\";","}","",
"// Chạy trên luồng nền: KHÔNG đụng vào DanhSach ở đây","private static List<HocVien> DocDuLieuCham()","{",`    Thread.Sleep(${dur}); // giả lập đọc tệp lớn`,"    return [ /* HV001, HV002, HV003 */ ];","}"];
let S,t0,mode=qp("vd")=="async"?"async":"sync",lastLog=0;
const log=makeLog($("log"),"(bấm Tải dữ liệu)");
const now=()=>performance.now()-t0;
const fmt=ms=>{const s=ms/1000;return String(Math.floor(s/60)).padStart(2,"0")+":"+(s%60).toFixed(1).padStart(4,"0");};
function start(){S=Logic.create(mode,+$("dur").value);t0=performance.now();lastLog=0;log.clear();render();}
function render(){
  const n=S.t,P=S.painted;
  $("mSync").setAttribute("aria-selected",mode=="sync");$("mAsync").setAttribute("aria-selected",mode=="async");
  $("title").textContent="Tải học viên"+(S.hung?" (Not Responding)":"");$("win").classList.toggle("hung",S.hung);
  $("btnTai").disabled=!P.btn;$("trangThai").textContent=P.TrangThai;
  $("tbox").innerHTML=escH(P.text)+'<span class="caret"></span>';
  $("lb").innerHTML=P.items.map(x=>'<div>'+escH(x)+'</div>').join("");
  $("clock").textContent="⏱ "+fmt(P.clock);
  const q=S.queue.filter(m=>m.type!="cont");
  $("queue").innerHTML=q.length?q.map(m=>'<span>'+(m.type=="key"?'WM_CHAR "'+escH(m.ch)+'"':m.type=="back"?'WM_KEYDOWN ⌫':'WM_LBUTTONDOWN')+'</span>').join(""):'<span class="ph">(trống: luồng UI lấy thông điệp ra ngay)</span>';
  // trạng thái
  let h,c="";
  if(S.busy){h="Luồng UI đang bị chặn ("+((n-S.busy.start)/1000).toFixed(1)+" s)";c="warn";}
  else if(S.vm.running){h="Đang chờ Task.Run, luồng UI rảnh";c="ok";}
  else h=S.runs?"Luồng UI rảnh":"Sẵn sàng";
  const msg=S.busy?(S.hung?"Quá khoảng 5 giây không lấy thông điệp: Windows làm mờ cửa sổ và thêm (Not Responding). Thao tác của bạn vẫn nằm trong hàng đợi.":"Cửa sổ không vẽ lại: đồng hồ đứng, chữ gõ chưa hiện, \"Đang tải...\" cũng không kịp hiện. Mọi thao tác vào hàng đợi.")
    :S.vm.running?"Đồng hồ vẫn chạy, chữ gõ hiện ngay. Nút Tải dữ liệu tự mờ vì AsyncRelayCommand đang chạy.":(S.runs?"Xong. Thử cách viết còn lại để so sánh.":(mode=="sync"?"Bấm Tải dữ liệu rồi gõ phím ngay: xem cửa sổ có phản hồi không.":"Bấm Tải dữ liệu rồi gõ phím: cửa sổ vẫn mượt."));
  $("stt").className="status "+c;$("stt").innerHTML='<b class="h">'+escH(h)+'</b>'+escH(msg);
  // timeline
  const W=10000,from=Math.max(0,n-W),x=t=>((t-from)/W*100);
  const segHtml=lane=>S.segs.filter(g=>g.lane==lane&&(g.kind=="tick"?g.start>=from:g.end>=from)).map(g=>{
    if(g.kind=="tick")return '<div class="seg tick" style="left:'+x(g.start)+'%"></div>';
    const a=Math.max(0,x(g.start)),b=Math.min(100,x(Math.min(g.end,n)));if(b<=a)return "";
    return '<div class="seg '+g.kind+'" style="left:'+a+'%;width:'+(b-a)+'%">'+escH(g.label)+'</div>';}).join("")+'<div class="now" style="left:calc('+Math.min(100,x(n))+'% - 2px)"></div>';
  $("laneUi").innerHTML=segHtml("ui");$("lanePool").innerHTML=segHtml("pool");
  $("axis").innerHTML=[0,2,4,6,8,10].map(k=>'<span>'+((from+k*1000)/1000).toFixed(0)+'s</span>').join("");
  // code
  const L=CODE(mode,S.dur);let cur=[];
  if(S.busy)cur=[findLine(L,"DocDuLieuCham(); //"),findLine(L,"Thread.Sleep(")];
  else if(S.vm.running)cur=[findLine(L,"await Task.Run"),findLine(L,"Thread.Sleep(")];
  const key=cur.join(",")+mode+S.dur;if(render.k!==key){render.k=key;renderCode($("code"),L,cur,"cs");}
  // log
  if(S.log.length>lastLog){S.log.slice(lastLog).forEach(e=>log.add("t="+(e.t/1000).toFixed(2)+"s  "+e.msg,e.c));lastLog=S.log.length;}
}
setInterval(()=>{Logic.advance(S,now());render();},50);
function send(m){Logic.input(S,m,now());render();}
$("btnTai").addEventListener("mousedown",e=>{e.preventDefault();});
$("btnTai").onclick=()=>{send({type:"click"});};
// khi đang bận, nút trông như cũ nhưng cú bấm vẫn vào hàng đợi (kể cả nút mờ ở bản đồng bộ không có)
$("tbox").addEventListener("keydown",e=>{if(e.ctrlKey||e.metaKey||e.altKey)return;
  if(e.key.length==1){e.preventDefault();send({type:"key",ch:e.key});}
  else if(e.key=="Backspace"){e.preventDefault();send({type:"back"});}});
$("bKey").onclick=()=>send({type:"key",ch:"a"});
$("mSync").onclick=()=>{mode="sync";start();};$("mAsync").onclick=()=>{mode="async";start();};
$("dur").onchange=start;$("reset").onclick=start;
if(qp("dur")=="6000")$("dur").value="6000";
start();
}

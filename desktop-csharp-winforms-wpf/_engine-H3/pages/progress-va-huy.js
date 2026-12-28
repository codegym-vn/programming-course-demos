/* ===== Logic: vòng for trên luồng nền, Report về luồng UI, huỷ hợp tác ===== */
const Logic=(()=>{
  const TONG=200;
  function create(opt){return {d:20*(opt.speed||1),check:opt.check!==false,running:false,cancelReq:false,start:0,k:0,phase:"idle",TienDo:0,TrangThai:"Sẵn sàng",log:[],reports:0,outcome:null};}
  const L=(s,t,m,c)=>s.log.push({t,m,c:c||""});
  function begin(s,now){
    if(s.running)return s;                       // AsyncRelayCommand: CanExecute = false khi đang chạy
    Object.assign(s,{running:true,cancelReq:false,start:now,k:0,phase:"loop",TienDo:0,reports:0,outcome:null});
    s.TrangThai="Sẵn sàng";
    L(s,now,"XuatBaoCaoCommand chạy: TienDo = 0, tạo Progress<int> trên luồng UI, await Task.Run(XuLy)","ok");
    return s;
  }
  function cancel(s,now){
    if(!s.running||s.cancelReq)return s;          // Huỷ chỉ bấm được khi đang chạy và chưa yêu cầu huỷ
    s.cancelReq=true;L(s,now,"Bấm Huỷ → XuatBaoCaoCancelCommand → CancellationTokenSource.Cancel()","err");
    if(!s.check)L(s,now,"Vòng for không kiểm tra token nên vẫn chạy tiếp","mut");
    return s;
  }
  // Tiến tới thời điểm now. Học viên k được xử lý trong [start+(k-1)d, start+kd].
  function advance(s,now){
    while(s.running){
      const k=s.k+1,tStart=s.start+(k-1)*s.d,tEnd=tStart+s.d;
      if(k>TONG){ // vòng for kết thúc
        s.running=false;s.phase="done";s.TrangThai="Xuất xong!";s.outcome="done";
        L(s,tStart,`Vòng for xong ${TONG} học viên → Task hoàn thành → TrangThai = "Xuất xong!"`,"ok");break;}
      if(tStart>now)break;
      if(s.check&&s.cancelReq&&s.phase!="sleep"){ // ThrowIfCancellationRequested ở đầu vòng lặp
        s.running=false;s.phase="canceled";s.outcome="canceled";
        L(s,tStart,`i = ${k}: ThrowIfCancellationRequested() ném OperationCanceledException`,"err");
        s.TrangThai=`Đã huỷ ở học viên thứ ${s.TienDo}`;
        L(s,tStart,`await ném lại ngoại lệ trên luồng UI → catch (OperationCanceledException) → "${s.TrangThai}"`,"ok");break;}
      s.phase="sleep";
      if(tEnd>now)break;
      s.k=k;s.phase="loop";s.reports++;
      s.TienDo=k;s.TrangThai=`Đã xử lý ${k}/${TONG} học viên`;   // Progress<int> chạy hàm p => ... trên luồng UI
      if(k%50==0)L(s,tEnd,`tienDo.Report(${k}) → Progress<int> chuyển về luồng UI → TienDo = ${k}`,"ev");
    }
    return s;
  }
  return {create,begin,cancel,advance,TONG};
})();
if(typeof module!=="undefined"){module.exports=Logic;}
else{
const CODE=check=>["public partial class BaoCaoViewModel : ObservableObject","{","    public int TongSo { get; } = 200;","",
"    [ObservableProperty] private int _tienDo;","    [ObservableProperty] private string _trangThai = \"Sẵn sàng\";","",
"    [RelayCommand(IncludeCancelCommand = true)]","    private async Task XuatBaoCaoAsync(CancellationToken token)","    {","        TienDo = 0;","        var tienDo = new Progress<int>(p =>","        {","            TienDo = p;","            TrangThai = $\"Đã xử lý {p}/{TongSo} học viên\";","        });",
"        try","        {","            await Task.Run(() => XuLy(tienDo, token), token);","            TrangThai = \"Xuất xong!\";","        }","        catch (OperationCanceledException)","        {","            TrangThai = $\"Đã huỷ ở học viên thứ {TienDo}\";","        }","    }","",
"    // Chạy trên luồng nền","    private void XuLy(IProgress<int> tienDo, CancellationToken token)","    {","        for (int i = 1; i <= TongSo; i++)","        {",
check?"            token.ThrowIfCancellationRequested();":"            // (đã bỏ dòng kiểm tra token)","            Thread.Sleep(20); // giả lập xử lý một học viên","            tienDo.Report(i);","        }","    }","}"];
let S,t0,lastLog=0,timer=null;
const log=makeLog($("log"),"(bấm Xuất báo cáo)");
const now=()=>performance.now()-t0;
function start(){S=Logic.create({speed:+$("speed").value,check:!$("noCheck").checked});t0=performance.now();lastLog=0;log.clear();render.k=null;render();}
function render(){
  const R=S.running;
  $("prog").querySelector("i").style.width=(S.TienDo/Logic.TONG*100)+"%";$("prog").setAttribute("aria-valuenow",S.TienDo);
  $("trangThai").textContent=S.TrangThai;
  $("btnXuat").disabled=R;$("btnHuy").disabled=!(R&&!S.cancelReq);
  $("tBg").textContent=R?`for i = ${S.k+1}: ${S.cancelReq&&!S.check?"token đã huỷ nhưng không ai kiểm tra · ":""}Thread.Sleep(20), rồi Report(${S.k+1})`:S.outcome=="canceled"?"Đã thoát vòng for bằng OperationCanceledException":S.outcome=="done"?"Đã chạy xong 200 vòng":"(chưa chạy)";
  $("tUi").textContent=R?`Rảnh; mỗi Report chạy p => { TienDo = p; ... } → TienDo = ${S.TienDo}`:S.outcome=="canceled"?"Chạy khối catch, gán TrangThai":S.outcome=="done"?"Chạy dòng sau await: \"Xuất xong!\"":"Rảnh";
  $("chips").innerHTML=`<div class="chip"><small>XuatBaoCaoCommand.IsRunning</small><strong>${R}</strong></div><div class="chip ${S.cancelReq?'bad':''}"><small>token.IsCancellationRequested</small><strong>${S.cancelReq}</strong></div><div class="chip"><small>TienDo</small><strong>${S.TienDo}</strong></div>`;
  let h,m,c="";
  if(R&&S.cancelReq&&!S.check){h="Đã gọi Cancel() nhưng vòng for không kiểm tra token";m="Huỷ trong .NET là hợp tác: không ai dừng luồng nền giúp bạn. Vòng lặp sẽ chạy đủ 200 học viên.";c="warn";}
  else if(R&&S.cancelReq){h="Đã gọi Cancel()";m="Vòng for đang xử lý nốt học viên hiện tại; đầu vòng kế tiếp ThrowIfCancellationRequested() sẽ ném ngoại lệ.";c="warn";}
  else if(R){h="Đang chạy trên luồng nền";m="Code nền gọi tienDo.Report(i); Progress<int> đưa lời gọi về luồng UI nên gán TienDo (đang binding) là an toàn. Bấm Huỷ thử.";}
  else if(S.outcome=="canceled"){h="Đã huỷ";m=`OperationCanceledException được bắt riêng: không phải lỗi, chỉ báo "${S.TrangThai}".`;c="ok";}
  else if(S.outcome=="done"){h="Xuất xong";m=S.cancelReq?"Dù đã bấm Huỷ, công việc vẫn chạy hết vì code không kiểm tra token.":"Task hoàn thành, dòng sau await chạy trên luồng UI.";c=S.cancelReq?"warn":"ok";}
  else{h="Sẵn sàng";m="Nút Huỷ đang mờ: XuatBaoCaoCancelCommand chỉ bấm được khi lệnh chính đang chạy.";}
  $("stt").className="status "+c;$("stt").innerHTML='<b class="h">'+escH(h)+'</b>'+escH(m);
  const Lc=CODE(S.check);let cur=[];
  if(R&&S.phase=="sleep")cur=[findLine(Lc,"for (int i"),findLine(Lc,"Thread.Sleep(20)"),findLine(Lc,"tienDo.Report(i)")];
  if(R&&!cur.length)cur=[findLine(Lc,"await Task.Run")];
  if(S.outcome=="canceled")cur=[findLine(Lc,"token.ThrowIfCancellationRequested"),findLine(Lc,"catch (OperationCanceledException)"),findLine(Lc,"Đã huỷ ở học viên thứ")];
  if(S.outcome=="done")cur=[findLine(Lc,"TrangThai = \"Xuất xong!\"")];
  const key=cur.join(",")+S.check;if(render.k!==key){render.k=key;renderCode($("code"),Lc,cur,"cs");}
  if(S.log.length>lastLog){S.log.slice(lastLog).forEach(e=>log.add("t="+(e.t/1000).toFixed(2)+"s  "+e.m,e.c));lastLog=S.log.length;}
}
setInterval(()=>{Logic.advance(S,now());render();},40);
$("btnXuat").onclick=()=>{Logic.begin(S,now());render();};
$("btnHuy").onclick=()=>{Logic.advance(S,now());Logic.cancel(S,now());render();};
$("noCheck").onchange=start;$("speed").onchange=start;$("reset").onclick=start;
if(qp("vd")=="bo-kiem-tra")$("noCheck").checked=true;
if(qp("cham")=="1")$("speed").value="5";
start();
}

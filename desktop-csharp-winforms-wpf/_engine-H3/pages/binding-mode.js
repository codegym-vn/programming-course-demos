/* ===== Logic ===== */
const Logic=(()=>{
  const effMode=s=>s.mode=="Default"?"TwoWay":s.mode;      // TextBox.Text mặc định TwoWay
  const effTrig=s=>s.trig=="Default"?"LostFocus":s.trig;   // TextBox.Text mặc định LostFocus
  const pushes=s=>["TwoWay","OneWayToSource"].includes(effMode(s));
  const pulls=s=>["TwoWay","OneWay"].includes(effMode(s));
  function create(opt){
    const s={mode:opt.mode||"Default",trig:opt.trig||"Default",inpc:opt.inpc!==false,src:{HoTen:"Trần Thị Bình",DiemTB:7.5},tb:"",tbl:{HoTen:"",DiemTB:""},pending:false,warned:false,flash:new Set(),log:[]};
    const L=s.log;
    L.push(["Khởi tạo: DataContext = _hv (HoTen = \"Trần Thị Bình\", DiemTB = 7.5)","mut"]);
    const m=effMode(s);
    if(m=="OneWayToSource"){
      s.tb="";
      L.push(["OneWayToSource: lúc gắn binding, WPF ghi giá trị của TextBox (chuỗi rỗng) vào nguồn","err"]);
      writeViaBinding(s,"");
    }else{s.tb=s.src.HoTen;L.push([`TextBox.Text ← HoTen (${m}${s.mode=="Default"?", mặc định":""})`,"ev"]);}
    s.tbl.HoTen=s.src.HoTen;s.tbl.DiemTB=s.src.DiemTB;
    L.push(["TextBlock ← HoTen, TextBlock ← DiemTB (OneWay)","ev"]);
    s.flash.clear();
    return s;
  }
  function notify(s,prop,origin){
    const L=s.log;
    s.tbl[prop]=s.src[prop];s.flash.add("tbl"+prop);
    L.push([`→ TextBlock {Binding ${prop}} hiện "${s.src[prop]}"`,"ev"]);
    if(prop=="HoTen"&&origin!="tb"){
      if(pulls(s)){s.tb=s.src.HoTen;s.pending=false;s.flash.add("tb");L.push([`→ TextBox (${effMode(s)}) hiện "${s.tb}"`,"ev"]);}
      else L.push([`→ TextBox (${effMode(s)}) không nhận giá trị mới từ nguồn`,"mut"]);
    }
  }
  function writeViaBinding(s,v){
    const L=s.log;
    if(s.inpc&&s.src.HoTen===v){L.push([`set HoTen = "${v}": giá trị như cũ → return, không phát sự kiện`,"mut"]);return;}
    s.src.HoTen=v;s.flash.add("cHoTen");
    L.push([`Binding ghi về nguồn: _hv.HoTen = "${v}"`]);
    if(s.inpc){L.push(["set phát PropertyChanged(\"HoTen\")","ev"]);}
    else L.push(["Không có INotifyPropertyChanged, nhưng giá trị đi qua chính binding nên WPF vẫn báo cho các binding khác cùng thuộc tính (qua PropertyDescriptor)","mut"]);
    notify(s,"HoTen","tb");
  }
  function type(s,text){
    s.log.length=0;s.flash.clear();s.tb=text;
    if(!pushes(s)){if(!s.warned){s.log.push([`Mode=${effMode(s)}: chữ gõ chỉ nằm trên TextBox, không ghi về nguồn`,"err"]);s.warned=true;}return;}
    const t=effTrig(s);
    if(t=="PropertyChanged"){writeViaBinding(s,text);return;}
    if(!s.pending)s.log.push([t=="LostFocus"?"UpdateSourceTrigger=LostFocus: chưa ghi về nguồn, chờ TextBox mất focus":"UpdateSourceTrigger=Explicit: chỉ ghi khi code gọi UpdateSource()","mut"]);
    s.pending=true;
  }
  function blur(s){
    s.log.length=0;s.flash.clear();
    if(pushes(s)&&effTrig(s)=="LostFocus"&&s.pending){s.log.push(["TextBox mất focus (LostFocus)","mut"]);s.pending=false;writeViaBinding(s,s.tb);}
  }
  function updateSource(s){
    s.log.length=0;s.flash.clear();
    s.log.push(["Code gọi UpdateSource()","mut"]);
    if(pushes(s)){s.pending=false;writeViaBinding(s,s.tb);}
    else s.log.push([`Mode=${effMode(s)} không ghi về nguồn, UpdateSource() không làm gì`,"mut"]);
  }
  function setFromCode(s,prop,v){
    s.log.length=0;s.flash.clear();const L=s.log;
    if(s.inpc&&s.src[prop]===v){L.push([`_hv.${prop} = ${JSON.stringify(v)}: như cũ → return`,"mut"]);return;}
    s.src[prop]=v;s.flash.add(prop=="HoTen"?"cHoTen":"cDiem");
    L.push([`Code: _hv.${prop} = ${JSON.stringify(v)}`]);
    if(s.inpc){L.push([`set phát PropertyChanged("${prop}")`,"ev"]);notify(s,prop,"code");}
    else L.push(["Không có sự kiện nào → giao diện không biết, vẫn hiện số cũ","err"]);
  }
  return {create,type,blur,updateSource,setFromCode,effMode,effTrig,pushes,pulls};
})();
if(typeof module!=="undefined"){module.exports=Logic;}
else{
/* ===== Giao diện ===== */
function xaml(s){
  const parts=["Binding HoTen"];if(s.mode!="Default")parts.push("Mode="+s.mode);if(s.trig!="Default")parts.push("UpdateSourceTrigger="+s.trig);
  const tb=['        <TextBox x:Name="txtHoTen"'];
  if(parts.length==1)tb.push('            Text="{Binding HoTen}" />');
  else{tb.push('            Text="{'+parts[0]+','+'');for(let i=1;i<parts.length;i++)tb.push('                '+parts[i]+(i<parts.length-1?',':'}" />'));}
  return ['<!-- Rút gọn: hai dòng xmlns như trong bài -->','<Window x:Class="ThongBaoThayDoi.MainWindow"','        Title="Sửa học viên" Width="420" Height="260">','    <StackPanel Margin="16">','        <TextBlock Text="Họ tên:" />']
   .concat(tb,['        <TextBlock Text="Bạn đang sửa:" Margin="0,12,0,0" />','        <TextBlock Text="{Binding HoTen}" FontWeight="SemiBold" />','        <TextBlock Text="{Binding DiemTB}" FontSize="20" />',
   '        <Button Content="Cộng 0.5 điểm" Click="BtnCong_Click" />'],s.trig=="Explicit"?['        <Button Content="Lưu" Click="BtnLuu_Click" />']:[],['    </StackPanel>','</Window>']);
}
function cs(s){
  const hv=s.inpc?["public class HocVien : INotifyPropertyChanged","{","    private string _hoTen = \"\";","    private double _diemTB;","    public event PropertyChangedEventHandler? PropertyChanged;","",
  "    public string HoTen","    {","        get => _hoTen;","        set","        {","            if (_hoTen == value) return;","            _hoTen = value;","            OnPropertyChanged();","        }","    }","",
  "    public double DiemTB","    {","        get => _diemTB;","        set","        {","            if (_diemTB == value) return;","            _diemTB = value;","            OnPropertyChanged();","        }","    }","    // OnPropertyChanged như trong bài","}"]
  :["public class HocVien   // không báo thay đổi","{","    public string HoTen { get; set; } = \"\";","    public double DiemTB { get; set; }","}"];
  return hv.concat(["","// MainWindow.xaml.cs","private void BtnCong_Click(object sender, RoutedEventArgs e)","{","    _hv.DiemTB += 0.5;","}"],
   s.trig=="Explicit"?["private void BtnLuu_Click(object sender, RoutedEventArgs e)","{","    txtHoTen.GetBindingExpression(TextBox.TextProperty)","            ?.UpdateSource();","}"]:[]);
}
let S,file="x",hiX=[],hiC=[],tipCls="";
const log=makeLog($("log"));
function start(){
  S=Logic.create({mode:$("selMode").value,trig:$("selTrig").value,inpc:$("inpc").checked});
  log.clear();S.log.forEach(([t,c])=>log.add(t,c));hiX=["txtHoTen","Text=\"{Binding HoTen"];hiC=[];tipCls="";
  const m=Logic.effMode(S),t=Logic.effTrig(S);
  tip=`TextBox đang dùng Mode=${m}${S.mode=="Default"?" (mặc định)":""}, UpdateSourceTrigger=${t}${S.trig=="Default"?" (mặc định)":""}. Gõ thử vào ô Họ tên.`;
  render();
}
let tip="";
function after(hx,hc){S.log.forEach(([t,c])=>log.add(t,c));if(S.log.length){const last=S.log[S.log.length-1];tip=S.log.filter(x=>x[1]!="mut"||S.log.length<3).map(x=>x[0]).slice(-1).join("");tipCls=S.log.some(x=>x[1]=="err")?"warn":"";}
  if(hx)hiX=hx;if(hc)hiC=hc;render();}
function render(){
  const m=Logic.effMode(S),t=Logic.effTrig(S);
  $("stt").className="status "+tipCls;$("stt").innerHTML='<b class="h">Mode='+m+', UpdateSourceTrigger='+t+(S.inpc?'':', không có INotifyPropertyChanged')+'</b>'+escH(tip);
  const tb=$("txtHoTen");if(tb.value!==S.tb)tb.value=S.tb;tb.classList.toggle("dirty",S.pending);tb.title=S.pending?"Chữ trên ô chưa ghi về nguồn":"";
  $("tblHoTen").textContent=S.tbl.HoTen;$("tblDiem").textContent=S.tbl.DiemTB;
  $("cHoTen").querySelector("strong").textContent='"'+S.src.HoTen+'"';$("cDiem").querySelector("strong").textContent=S.src.DiemTB;
  const fl=(id,k)=>{const e=$(id);e.classList.remove("hi","flash");if(S.flash.has(k)){void e.offsetWidth;e.classList.add(id[0]=="c"?"flash":"hi");}};
  fl("tblHoTen","tblHoTen");fl("tblDiem","tblDiemTB");fl("cHoTen","cHoTen");fl("cDiem","cDiem");fl("txtHoTen","tb");
  const up=Logic.pushes(S),dn=Logic.pulls(S);
  $("aDown").className="arrow "+(dn?"on":"off");$("aUp").className="arrow "+(up?"on":"off");
  $("tDown").textContent=dn?"khi nguồn phát PropertyChanged":m=="OneTime"?"chỉ một lần lúc đầu":"không bao giờ";
  $("tUp").textContent=up?(t=="PropertyChanged"?"mỗi phím gõ":t=="LostFocus"?"khi ô mất focus":"khi gọi UpdateSource()"):"không bao giờ";
  $("btnUpd").style.display=S.trig=="Explicit"?"":"none";
  $("fX").setAttribute("aria-selected",file=="x");$("fC").setAttribute("aria-selected",file=="c");
  if(file=="x"){const L=xaml(S);renderCode($("code"),L,hiX.map(n=>findLine(L,n)).filter(Boolean),"xaml");}
  else{const L=cs(S);renderCode($("code"),L,hiC.map(n=>findLine(L,n)).filter(Boolean),"cs");}
}
["selMode","selTrig","inpc"].forEach(id=>$(id).onchange=start);
$("reset").onclick=start;
$("fX").onclick=()=>{file="x";render();};$("fC").onclick=()=>{file="c";render();};
const tbEl=$("txtHoTen");
tbEl.addEventListener("input",()=>{Logic.type(S,tbEl.value);file="x";after(["txtHoTen","Text=\"{Binding HoTen"]);});
tbEl.addEventListener("blur",()=>{Logic.blur(S);if(S.log.length){after(["txtHoTen","Text=\"{Binding HoTen"],S.inpc?["_hoTen = value;"]:["HoTen { get"]);}});
$("btnCong").onclick=()=>{Logic.setFromCode(S,"DiemTB",S.src.DiemTB+0.5);file="c";after(["DiemTB"],["_hv.DiemTB += 0.5;"]);};
$("btnCode").onclick=()=>{Logic.setFromCode(S,"HoTen","Lê Hoàng Cường");file="x";after(["txtHoTen","{Binding HoTen}\" FontWeight"]);};
$("btnUpd").onclick=()=>{Logic.updateSource(S);file="c";after(null,["?.UpdateSource();"]);};
const vd=qp("vd");if(vd){const o=[...$("selMode").options].find(o=>o.value.toLowerCase()==vd.toLowerCase());if(o)$("selMode").value=o.value;}
const tr=qp("trigger");if(tr){const o=[...$("selTrig").options].find(o=>o.value.toLowerCase()==tr.toLowerCase());if(o)$("selTrig").value=o.value;}
start();
}

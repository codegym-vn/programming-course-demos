/* ===== Logic: sinh chuỗi bước cho mỗi thao tác ===== */
const Logic=(()=>{
  const canThem=t=>t.trim().length>0;          // !string.IsNullOrWhiteSpace(HoTenMoi)
  function create(variant,forgot){
    const s={variant,forgot:!!forgot,HoTenMoi:"",items:[],sel:null,them:false,xoa:false,uid:1};
    const tk=variant=="toolkit";
    const steps=[];
    steps.push(st(s,"Window tạo MainViewModel (Window.DataContext); các binding được gắn.",{x:["<vm:MainViewModel />"],v:[tk?"public partial class MainViewModel":"public MainViewModel()"]}));
    steps.push(st(s,"Nút Thêm gắn Command, hỏi ngay CanExecute(null): HoTenMoi rỗng → false → nút Thêm mờ.",{x:["Command=\"{Binding ThemCommand}\""],v:[tk?"CoTheThem() =>":"() => !string.IsNullOrWhiteSpace"]}));
    steps.push(st(s,"Nút Xoá hỏi CanExecute(null): HocVienDangChon là null → false → nút Xoá mờ.",{x:["Command=\"{Binding XoaCommand}\""],v:[tk?"CoTheXoa() =>":"() => HocVienDangChon is not null"]}));
    return {s,steps};
  }
  const snap=s=>({HoTenMoi:s.HoTenMoi,items:s.items.slice(),sel:s.sel,them:s.them,xoa:s.xoa});
  function st(s,t,ln){return {t,ln,snap:snap(s)};}
  const tk=s=>s.variant=="toolkit";
  function askThem(s,steps,why){
    if(tk(s))steps.push(st(s,"[NotifyCanExecuteChangedFor(nameof(ThemCommand))] làm setter gọi ThemCommand.NotifyCanExecuteChanged() → phát CanExecuteChanged.",{v:["nameof(ThemCommand))]"]}));
    else steps.push(st(s,"Setter gọi ThemCommand.RaiseCanExecuteChanged() → phát sự kiện CanExecuteChanged.",{v:["ThemCommand.RaiseCanExecuteChanged();"],r:["CanExecuteChanged?.Invoke"]}));
    const v=canThem(s.HoTenMoi),old=s.them;
    steps.push(st(s,`Nút Thêm nghe CanExecuteChanged, hỏi lại CanExecute(null): ${tk(s)?"CoTheThem()":"!string.IsNullOrWhiteSpace(HoTenMoi)"} với HoTenMoi = "${s.HoTenMoi}" → ${v}.`,{v:[tk(s)?"CoTheThem() =>":"() => !string.IsNullOrWhiteSpace"],r:["_duocPhep?.Invoke()"]}));
    s.them=v;
    steps.push(st(s,v===old?`Kết quả không đổi: nút Thêm vẫn ${v?"sáng":"mờ"}.`:`Nút Thêm đặt IsEnabled = ${v} → ${v?"sáng":"mờ"}.`,{x:["Command=\"{Binding ThemCommand}\""]}));
  }
  function askXoa(s,steps){
    if(s.forgot){steps.push(st(s,"Không ai phát CanExecuteChanged cho XoaCommand → nút Xoá không hỏi lại CanExecute, giữ trạng thái cũ ("+(s.xoa?"sáng":"mờ")+").",{v:[tk(s)?"_hocVienDangChon;":"// quên"]}));return;}
    if(tk(s))steps.push(st(s,"[NotifyCanExecuteChangedFor(nameof(XoaCommand))] → setter gọi XoaCommand.NotifyCanExecuteChanged().",{v:["nameof(XoaCommand))]"]}));
    else steps.push(st(s,"Setter gọi XoaCommand.RaiseCanExecuteChanged() → phát CanExecuteChanged.",{v:["XoaCommand.RaiseCanExecuteChanged();"],r:["CanExecuteChanged?.Invoke"]}));
    const v=s.sel!=null,old=s.xoa;
    steps.push(st(s,`Nút Xoá hỏi lại CanExecute(null): HocVienDangChon ${v?"khác":"là"} null → ${v}.`,{v:[tk(s)?"CoTheXoa() =>":"() => HocVienDangChon is not null"]}));
    s.xoa=v;
    steps.push(st(s,v===old?`Kết quả không đổi: nút Xoá vẫn ${v?"sáng":"mờ"}.`:`Nút Xoá đặt IsEnabled = ${v} → ${v?"sáng":"mờ"}.`,{x:["Command=\"{Binding XoaCommand}\""]}));
  }
  function setHoTen(s,steps,v,fromCode){
    if(s.HoTenMoi===v){steps.push(st(s,"SetProperty: giá trị như cũ → trả false, không phát sự kiện.",{v:[tk(s)?"private string _hoTenMoi":"if (SetProperty(ref _hoTenMoi"]}));return;}
    s.HoTenMoi=v;
    steps.push(st(s,(tk(s)?"Thuộc tính HoTenMoi (sinh từ [ObservableProperty]) gán giá trị mới, ":"SetProperty: giá trị khác → gán _hoTenMoi, ")+"phát PropertyChanged(\"HoTenMoi\")"+(fromCode?" → TextBox (TwoWay) hiện chuỗi rỗng.":(tk(s)?".":", trả true.")),{v:[tk(s)?"private string _hoTenMoi":"if (SetProperty(ref _hoTenMoi"]}));
    askThem(s,steps);
  }
  function type(s,text){
    const steps=[st(s,`Gõ phím: TextBox.Text = "${text}". Binding có UpdateSourceTrigger=PropertyChanged nên gọi ngay set HoTenMoi.`,{x:["Text=\"{Binding HoTenMoi"],v:[tk(s)?"private string _hoTenMoi":"public string HoTenMoi"]})];
    steps[0].snap.HoTenMoi=text;
    setHoTen(s,steps,text,false);return steps;
  }
  function them(s){
    if(!s.them)return [];
    const steps=[st(s,"Bấm Thêm: WPF hỏi ThemCommand.CanExecute(null) (true) rồi gọi Execute(null) → chạy Them().",{x:["Command=\"{Binding ThemCommand}\""],v:["private void Them()"],r:["public void Execute"]})];
    const hv={uid:s.uid,MaHV:"HV"+String(s.items.length+1).padStart(3,"0"),HoTen:s.HoTenMoi.trim()};s.uid++;
    s.items.push(hv);
    steps.push(st(s,`DanhSach.Add(${hv.MaHV} ${hv.HoTen}) → ObservableCollection phát CollectionChanged → ListBox thêm dòng.`,{v:["DanhSach.Add(hv);"],x:["ItemsSource=\"{Binding DanhSach}\""]}));
    steps.push(st(s,"Them() gán HoTenMoi = \"\".",{v:["HoTenMoi = \"\";"]}));
    setHoTen(s,steps,"",true);return steps;
  }
  function select(s,uid){
    if(s.sel===uid)return [];
    const steps=[];s.sel=uid;const h=s.items.find(x=>x.uid==uid);
    steps.push(st(s,`Chọn "${h.HoTen}": ListBox.SelectedItem đổi; SelectedItem mặc định binding hai chiều nên gọi set HocVienDangChon.`,{x:["SelectedItem=\"{Binding HocVienDangChon}\""],v:[tk(s)?"private HocVien? _hocVienDangChon":"public HocVien? HocVienDangChon"]}));
    steps.push(st(s,tk(s)?"Thuộc tính HocVienDangChon (sinh tự động) gán giá trị, phát PropertyChanged.":"SetProperty: giá trị khác → gán, phát PropertyChanged, trả true.",{v:[tk(s)?"private HocVien? _hocVienDangChon":"SetProperty(ref _hocVienDangChon"]}));
    askXoa(s,steps);return steps;
  }
  function xoa(s){
    if(!s.xoa)return [];
    const steps=[st(s,"Bấm Xoá: CanExecute(null) = true → Execute(null) → chạy Xoa().",{x:["Command=\"{Binding XoaCommand}\""],v:["private void Xoa()"],r:["public void Execute"]})];
    const h=s.items.find(x=>x.uid==s.sel);
    s.items=s.items.filter(x=>x.uid!=s.sel);
    steps.push(st(s,`DanhSach.Remove(${h.MaHV}) → CollectionChanged → ListBox bỏ dòng.`,{v:["DanhSach.Remove(HocVienDangChon);"]}));
    s.sel=null;
    steps.push(st(s,"Dòng đang chọn đã mất nên ListBox.SelectedItem = null → binding gọi set HocVienDangChon = null, phát PropertyChanged.",{x:["SelectedItem=\"{Binding HocVienDangChon}\""],v:[tk(s)?"private HocVien? _hocVienDangChon":"SetProperty(ref _hocVienDangChon"]}));
    askXoa(s,steps);return steps;
  }
  return {create,type,them,select,xoa,canThem};
})();
if(typeof module!=="undefined"){module.exports=Logic;}
else{
/* ===== Code hiển thị ===== */
const VM_TU=f=>["// File: ViewModels/MainViewModel.cs","public class MainViewModel : ObservableBase","{","    private string _hoTenMoi = \"\";","    private HocVien? _hocVienDangChon;","",
"    public ObservableCollection<HocVien> DanhSach { get; } = [];","    public RelayCommand ThemCommand { get; }","    public RelayCommand XoaCommand { get; }","",
"    public MainViewModel()","    {","        ThemCommand = new RelayCommand(Them,","            () => !string.IsNullOrWhiteSpace(HoTenMoi));","        XoaCommand = new RelayCommand(Xoa,","            () => HocVienDangChon is not null);","    }","",
"    public string HoTenMoi","    {","        get => _hoTenMoi;","        set","        {","            if (SetProperty(ref _hoTenMoi, value))","                ThemCommand.RaiseCanExecuteChanged();","        }","    }","",
"    public HocVien? HocVienDangChon","    {","        get => _hocVienDangChon;","        set","        {"].concat(f?["            SetProperty(ref _hocVienDangChon, value);","            // quên gọi XoaCommand.RaiseCanExecuteChanged();"]:["            if (SetProperty(ref _hocVienDangChon, value))","                XoaCommand.RaiseCanExecuteChanged();"],["        }","    }","",
"    private void Them()","    {","        var hv = new HocVien","        {","            MaHV = $\"HV{DanhSach.Count + 1:000}\",","            HoTen = HoTenMoi.Trim()","        };","        DanhSach.Add(hv);","        HoTenMoi = \"\";","    }","",
"    private void Xoa()","    {","        if (HocVienDangChon is not null)","            DanhSach.Remove(HocVienDangChon);","    }","}"]);
const VM_TK=f=>["// File: ViewModels/MainViewModel.cs","using CommunityToolkit.Mvvm.ComponentModel;","using CommunityToolkit.Mvvm.Input;","","public partial class MainViewModel : ObservableObject","{",
"    [ObservableProperty]","    [NotifyCanExecuteChangedFor(nameof(ThemCommand))]","    private string _hoTenMoi = \"\";","","    [ObservableProperty]"].concat(f?["    // quên [NotifyCanExecuteChangedFor(nameof(XoaCommand))]"]:["    [NotifyCanExecuteChangedFor(nameof(XoaCommand))]"],["    private HocVien? _hocVienDangChon;","",
"    public ObservableCollection<HocVien> DanhSach { get; } = [];","",
"    private bool CoTheThem() => !string.IsNullOrWhiteSpace(HoTenMoi);","    private bool CoTheXoa() => HocVienDangChon is not null;","",
"    [RelayCommand(CanExecute = nameof(CoTheThem))]","    private void Them()","    {","        var hv = new HocVien","        {","            MaHV = $\"HV{DanhSach.Count + 1:000}\",","            HoTen = HoTenMoi.Trim()","        };","        DanhSach.Add(hv);","        HoTenMoi = \"\";","    }","",
"    [RelayCommand(CanExecute = nameof(CoTheXoa))]","    private void Xoa()","    {","        if (HocVienDangChon is not null)","            DanhSach.Remove(HocVienDangChon);","    }","}"]);
const XAML=['<!-- Rút gọn: hai dòng xmlns như trong bài -->','<Window x:Class="LenhHocVien.MainWindow"','        xmlns:vm="clr-namespace:LenhHocVien.ViewModels"','        Title="Thêm học viên" Width="460" Height="320">','    <Window.DataContext>','        <vm:MainViewModel />','    </Window.DataContext>','    <DockPanel Margin="12">','        <StackPanel DockPanel.Dock="Top" Orientation="Horizontal">',
'            <TextBox Width="220" Text="{Binding HoTenMoi,','                         UpdateSourceTrigger=PropertyChanged}" />','            <Button Content="Thêm" Command="{Binding ThemCommand}" />','            <Button Content="Xoá" Command="{Binding XoaCommand}" />','        </StackPanel>',
'        <ListBox ItemsSource="{Binding DanhSach}"','                 DisplayMemberPath="HoTen"','                 SelectedItem="{Binding HocVienDangChon}" />','    </DockPanel>','</Window>'];
const RC=["// File: RelayCommand.cs","public class RelayCommand : ICommand","{","    private readonly Action _thucThi;","    private readonly Func<bool>? _duocPhep;","",
"    public RelayCommand(Action thucThi, Func<bool>? duocPhep = null)","    {","        _thucThi = thucThi;","        _duocPhep = duocPhep;","    }","",
"    public event EventHandler? CanExecuteChanged;","","    public bool CanExecute(object? parameter) =>","        _duocPhep?.Invoke() ?? true;","",
"    public void Execute(object? parameter) => _thucThi();","","    public void RaiseCanExecuteChanged() =>","        CanExecuteChanged?.Invoke(this, EventArgs.Empty);","}"];
/* ===== Giao diện ===== */
let M,steps=[],pos=0,file="v",timer=null,variant=qp("vd")=="toolkit"?"toolkit":"tuviet";
function files(){return variant=="toolkit"?[["v","MainViewModel.cs"],["x","MainWindow.xaml"]]:[["v","MainViewModel.cs"],["x","MainWindow.xaml"],["r","RelayCommand.cs"]];}
function start(){
  stop();const r=Logic.create(variant,$("forgot").checked);M=r.s;steps=r.steps;pos=0;
  $("forgotLbl").innerHTML=variant=="toolkit"?"Quên <code>[NotifyCanExecuteChangedFor(nameof(XoaCommand))]</code>":"Quên gọi <code>XoaCommand.RaiseCanExecuteChanged()</code>";
  $("ftabs").innerHTML=files().map(([k,n])=>'<button class="tab" data-f="'+k+'">'+n+'</button>').join("");
  $("ftabs").querySelectorAll("button").forEach(b=>b.onclick=()=>{file=b.dataset.f;render(false);});
  if(!files().some(f=>f[0]==file))file="v";
  const b=parseInt(qp("buoc"));if(b&&!start.done){pos=Math.max(0,Math.min(steps.length-1,b-1));}start.done=true;
  render(true);
}
function stop(){if(timer){clearInterval(timer);timer=null;}}
function play(newSteps){stop();if(!newSteps.length){render(true);return;}steps=newSteps;pos=0;render(true);
  timer=setInterval(()=>{if(pos<steps.length-1){pos++;render(true);}else stop();},750);}
function go(n){stop();pos=Math.max(0,Math.min(steps.length-1,n));render(true);}
function pickFile(P){if(P.ln.v&&file=="v")return;if(P.ln.x&&file=="x")return;if(P.ln.r&&file=="r")return;
  file=P.ln.v?"v":P.ln.x?"x":"r";if(file=="r"&&variant=="toolkit")file="v";}
function render(auto){
  const P=steps[pos],sn=P.snap,live=pos==steps.length-1;
  if(auto)pickFile(P);
  $("vTu").setAttribute("aria-selected",variant=="tuviet");$("vTk").setAttribute("aria-selected",variant=="toolkit");
  $("stt").className="status";$("stt").innerHTML='<b class="h">Bước '+(pos+1)+'/'+steps.length+(live?'':' · đang xem lại')+'</b>'+escH(P.t);
  const tb=$("txtHoTenMoi");if(tb.value!==sn.HoTenMoi&&document.activeElement!==tb||!live)tb.value=sn.HoTenMoi;
  $("btnThem").disabled=!sn.them;$("btnXoa").disabled=!sn.xoa;
  $("lb").innerHTML=sn.items.map(h=>'<div data-u="'+h.uid+'" class="'+(h.uid==sn.sel?'sel':'')+'">'+escH(h.HoTen)+'</div>').join("");
  $("lb").querySelectorAll("div").forEach(d=>d.onclick=()=>{finish();play(Logic.select(M,+d.dataset.u));});
  $("cmd").innerHTML='<div class="chip"><small>HoTenMoi</small><strong>"'+escH(sn.HoTenMoi)+'"</strong></div><div class="chip"><small>HocVienDangChon</small><strong>'+(sn.sel==null?'null':escH(sn.items.find(h=>h.uid==sn.sel)?.MaHV||'?'))+'</strong></div>'+
    '<div class="chip"><small>Thêm</small><span class="badge '+(sn.them?'on':'off')+'">'+(sn.them?'IsEnabled':'mờ')+'</span></div><div class="chip"><small>Xoá</small><span class="badge '+(sn.xoa?'on':'off')+'">'+(sn.xoa?'IsEnabled':'mờ')+'</span></div>';
  $("steps").innerHTML=steps.map((s,i)=>'<li class="'+(i<pos?'done':i==pos?'on':'')+'">'+escH(s.t)+'</li>').join("");
  const on=$("steps").querySelector("li.on");if(on)on.scrollIntoView({block:"nearest"});
  $("bPrev").disabled=pos==0;$("bNext").disabled=live;$("bAll").disabled=live;
  $("ftabs").querySelectorAll("button").forEach(b=>b.setAttribute("aria-selected",b.dataset.f==file));
  const L=file=="v"?(variant=="toolkit"?VM_TK:VM_TU)(M.forgot):file=="x"?XAML:RC;
  const needles=P.ln[file]||[];renderCode($("code"),L,needles.map(n=>findLine(L,n)).filter(Boolean),file=="x"?"xaml":"cs");
}
function finish(){stop();pos=steps.length-1;}
$("vTu").onclick=()=>{variant="tuviet";start();};$("vTk").onclick=()=>{variant="toolkit";start();};
$("forgot").onchange=start;
$("bReset").onclick=()=>{$("txtHoTenMoi").value="";start();};
$("bPrev").onclick=()=>go(pos-1);$("bNext").onclick=()=>go(pos+1);$("bAll").onclick=()=>go(1e9);
document.addEventListener("keydown",e=>{if(e.target.tagName=="INPUT")return;if(e.key=="ArrowRight")go(pos+1);if(e.key=="ArrowLeft")go(pos-1);});
$("txtHoTenMoi").addEventListener("input",e=>{finish();play(Logic.type(M,e.target.value));});
$("btnThem").onclick=()=>{finish();play(Logic.them(M));};
$("btnXoa").onclick=()=>{finish();play(Logic.xoa(M));};
start();
}

/* ===== Logic ===== */
const Logic=(()=>{
  const F=["MaHV","HoTen","Lop","DiemTB"];
  const snap=h=>({ref:h.uid,MaHV:h.MaHV,HoTen:h.HoTen,Lop:h.Lop,DiemTB:h.DiemTB});
  const name=h=>`${h.MaHV} ${h.HoTen}`;
  function create(kind,inpc){
    const items=[{uid:1,MaHV:"HV001",HoTen:"Nguyễn Văn An",Lop:"C2409G1",DiemTB:8.5},{uid:2,MaHV:"HV002",HoTen:"Trần Thị Bình",Lop:"C2409G1",DiemTB:9},{uid:3,MaHV:"HV003",HoTen:"Lê Hoàng Cường",Lop:"C2409G1",DiemTB:7.5}];
    return {kind,inpc:!!inpc,items,view:items.map(snap),sel:null,uid:4,ev:null,fresh:null};
  }
  const obs=s=>s.kind=="observable";
  const r=(log,line,ev)=>({log,line,ev});
  function noEvent(s,log){log.push([`List<T> không phát sự kiện → DataGrid vẫn ${s.view.length} dòng`,"err"]);s.ev={none:true};}
  function add(s,ten){
    const log=[];s.fresh=null;
    if(!ten||!ten.trim()){log.push(["txtHoTen trống → return","mut"]);return r(log,"if (ten == \"\") return;");}
    const h={uid:s.uid++,MaHV:"HV"+String(s.items.length+1).padStart(3,"0"),HoTen:ten.trim(),Lop:"C2409G1",DiemTB:0};
    s.items.push(h);log.push([`DanhSach.Add(${name(h)}) → Count = ${s.items.length}`]);
    if(obs(s)){const i=s.items.length-1;s.ev={Action:"Add",NewItems:`[${name(h)}]`,NewStartingIndex:i,OldItems:"null",OldStartingIndex:-1};
      s.view.push(snap(h));s.fresh=h.uid;log.push([`CollectionChanged: Action=Add, NewStartingIndex=${i} → DataGrid thêm dòng`,"ev"]);}
    else noEvent(s,log);
    return r(log,"DanhSach.Add(new HocVien");
  }
  function remove(s){
    const log=[];s.fresh=null;
    if(s.sel==null){log.push(["SelectedItem là null → không xoá","mut"]);return r(log,"dgHocVien.SelectedItem is HocVien hv");}
    const i=s.items.findIndex(h=>h.uid==s.sel);
    const shown=s.view.find(v=>v.ref==s.sel);
    if(i<0){log.push([`DanhSach.Remove(${shown.MaHV}) trả về false: phần tử không còn trong DanhSach`,"err"]);return r(log,"DanhSach.Remove(hv);");}
    const h=s.items[i];s.items.splice(i,1);log.push([`DanhSach.Remove(${name(h)}) → Count = ${s.items.length}`]);
    if(obs(s)){s.ev={Action:"Remove",NewItems:"null",NewStartingIndex:-1,OldItems:`[${name(h)}]`,OldStartingIndex:i};
      s.view=s.view.filter(v=>v.ref!=h.uid);s.sel=null;log.push([`CollectionChanged: Action=Remove, OldStartingIndex=${i} → DataGrid bỏ dòng, SelectedItem = null`,"ev"]);}
    else noEvent(s,log);
    return r(log,"DanhSach.Remove(hv);");
  }
  function clear(s){
    const log=[];s.fresh=null;const n=s.items.length;s.items=[];log.push([`DanhSach.Clear() → Count = 0 (trước đó ${n})`]);
    if(obs(s)){s.ev={Action:"Reset",NewItems:"null",NewStartingIndex:-1,OldItems:"null",OldStartingIndex:-1};s.view=[];s.sel=null;
      log.push(["CollectionChanged: Action=Reset (không kèm danh sách phần tử bị xoá) → DataGrid đọc lại: trống","ev"]);}
    else noEvent(s,log);
    return r(log,"DanhSach.Clear();");
  }
  function replace0(s){
    const log=[];s.fresh=null;
    if(!s.items.length){log.push(["DanhSach[0] khi Count = 0 → ArgumentOutOfRangeException","err"]);s.ev=null;return r(log,"DanhSach[0] = new HocVien");}
    const old=s.items[0],h={uid:s.uid++,MaHV:"HV010",HoTen:"Võ Thị Hoa",Lop:"C2409G1",DiemTB:8};
    s.items[0]=h;log.push([`DanhSach[0] = ${name(h)} (thay ${name(old)})`]);
    if(obs(s)){s.ev={Action:"Replace",NewItems:`[${name(h)}]`,NewStartingIndex:0,OldItems:`[${name(old)}]`,OldStartingIndex:0};
      const k=s.view.findIndex(v=>v.ref==old.uid);if(k>=0)s.view[k]=snap(h);if(s.sel==old.uid)s.sel=null;s.fresh=h.uid;
      log.push(["CollectionChanged: Action=Replace, index 0 → DataGrid thay dòng đầu","ev"]);}
    else noEvent(s,log);
    return r(log,"DanhSach[0] = new HocVien");
  }
  function edit0(s){
    const log=[];s.fresh=null;
    if(!s.items.length){log.push(["DanhSach[0] khi Count = 0 → ArgumentOutOfRangeException","err"]);return r(log,"DanhSach[0].HoTen");}
    const h=s.items[0],v="Nguyễn Văn Ân";
    if(s.inpc&&h.HoTen===v){log.push(["HoTen đã là \"Nguyễn Văn Ân\" → SetProperty trả false, không phát sự kiện","mut"]);return r(log,"DanhSach[0].HoTen");}
    h.HoTen=v;log.push([`DanhSach[0].HoTen = "${v}" (${h.MaHV})`]);
    log.push(["Danh sách không thêm, không bớt → không có CollectionChanged","mut"]);
    if(s.inpc){s.view.forEach(x=>{if(x.ref==h.uid)x.HoTen=v;});log.push(["HocVien phát PropertyChanged(\"HoTen\") → ô Họ tên đổi","ev"]);}
    else log.push(["HocVien không phát PropertyChanged → ô Họ tên vẫn tên cũ","err"]);
    return r(log,"DanhSach[0].HoTen");
  }
  function refresh(s){
    s.view=s.items.map(snap);s.fresh=null;if(!s.items.some(h=>h.uid==s.sel))s.sel=null;
    return r([["dgHocVien.Items.Refresh() → DataGrid đọc lại toàn bộ DanhSach",""]],"Items.Refresh();");
  }
  function select(s,uid){s.sel=uid;return r([],null);}
  function diff(s){return s.view.map(v=>{const h=s.items.find(x=>x.uid==v.ref);return h?{ghost:false,stale:F.filter(k=>h[k]!==v[k])}:{ghost:true,stale:[]};});}
  return {create,add,remove,clear,replace0,edit0,refresh,select,diff,F};
})();
if(typeof module!=="undefined"){module.exports=Logic;}
else{
/* ===== Giao diện ===== */
const CS=k=>{const T=k=="list"?"List":"ObservableCollection";return [
`public ${T}<HocVien> DanhSach { get; } =`,"[","    // HV001, HV002, HV003 như trong bài","];","",
"private void BtnThem_Click(object sender, RoutedEventArgs e)","{","    string ten = txtHoTen.Text.Trim();","    if (ten == \"\") return;",
"    DanhSach.Add(new HocVien","    {","        MaHV = $\"HV{DanhSach.Count + 1:000}\",","        HoTen = ten,","        Lop = \"C2409G1\"","    });","    txtHoTen.Clear();","}","",
"private void BtnXoa_Click(object sender, RoutedEventArgs e)","{","    if (dgHocVien.SelectedItem is HocVien hv)","        DanhSach.Remove(hv);","}","",
"// Các nút thêm của mô phỏng","DanhSach.Clear();","DanhSach[0] = new HocVien { MaHV = \"HV010\", HoTen = \"Võ Thị Hoa\",","                           Lop = \"C2409G1\", DiemTB = 8 };","DanhSach[0].HoTen = \"Nguyễn Văn Ân\";","dgHocVien.Items.Refresh();"];};
const H_OBS=["public class HocVien : ObservableBase","{","    private string _maHV = \"\", _hoTen = \"\", _lop = \"\";","    private double _diemTB;","",
"    public string MaHV","    { get => _maHV; set => SetProperty(ref _maHV, value); }","    public string HoTen","    { get => _hoTen; set => SetProperty(ref _hoTen, value); }",
"    public string Lop","    { get => _lop; set => SetProperty(ref _lop, value); }","    public double DiemTB","    { get => _diemTB; set => SetProperty(ref _diemTB, value); }","}"];
const H_PLAIN=["public class HocVien   // không báo thay đổi","{","    public string MaHV { get; set; } = \"\";","    public string HoTen { get; set; } = \"\";","    public string Lop { get; set; } = \"\";","    public double DiemTB { get; set; }","}"];
let S,file="c",curLine=null,tip="",tipCls="";
const log=makeLog($("log"),"(bấm một nút)");
function start(kind,inpc){S=Logic.create(kind,inpc);curLine=null;log.clear();tipCls="";
  log.add(`DataContext = this; ItemsSource = DanhSach (${kind=="list"?"List":"ObservableCollection"}<HocVien>, 3 phần tử)`,"mut");
  tip=kind=="list"?"Bấm Thêm: DanhSach có thêm phần tử nhưng DataGrid không biết. Items.Refresh() buộc DataGrid đọc lại.":"Bấm Thêm, Xoá, Clear(): mỗi lần đổi danh sách là một sự kiện CollectionChanged.";render();}
function act(r){(r.log||[]).forEach(([t,c])=>log.add(t,c));if(r.line)curLine=r.line;
  if(r.log&&r.log.length){tip=r.log[r.log.length-1][0];tipCls=r.log.some(x=>x[1]=="err")?"warn":"ok";}render();}
function render(){
  $("kList").setAttribute("aria-selected",S.kind=="list");$("kObs").setAttribute("aria-selected",S.kind=="observable");$("inpc").checked=S.inpc;
  $("stt").className="status "+tipCls;$("stt").innerHTML='<b class="h">ItemsSource = '+(S.kind=="list"?"List":"ObservableCollection")+'&lt;HocVien&gt;</b>'+escH(tip);
  const D=Logic.diff(S);
  let h='<table><tr><th>Mã</th><th>Họ tên</th><th>Lớp</th><th>Điểm TB</th></tr>';
  S.view.forEach((v,i)=>{const d=D[i],it=S.items.find(x=>x.uid==v.ref);h+='<tr data-u="'+v.ref+'" class="'+(v.ref==S.sel?'sel ':'')+(d.ghost?'ghost ':'')+(v.ref==S.fresh?'fresh':'')+'"'+(d.ghost?' title="Không còn trong DanhSach"':'')+'>'+Logic.F.map(k=>'<td'+(d.stale.includes(k)?' class="stale" title="Dữ liệu thật: '+escH(it[k])+'"':'')+'>'+escH(v[k])+'</td>').join("")+'</tr>';});
  if(!S.view.length)h+='<tr><td colspan="4" style="color:#888">(trống)</td></tr>';
  $("dg").innerHTML=h+'</table>';
  $("dg").querySelectorAll("tr[data-u]").forEach(tr=>tr.onclick=()=>act(Logic.select(S,+tr.dataset.u)));
  $("memT").textContent=`DanhSach (Count = ${S.items.length})`;
  let m='<table><tr><th>[i]</th><th>MaHV</th><th>HoTen</th></tr>';S.items.forEach((x,i)=>{const on=S.view.some(v=>v.ref==x.uid);m+='<tr><td>'+i+'</td><td>'+x.MaHV+'</td><td>'+escH(x.HoTen)+(on?'':' <small style="color:var(--warn)">(chưa hiện)</small>')+'</td></tr>';});
  $("mem").innerHTML=m+'</table>';
  const e=S.ev;
  $("args").innerHTML=!e?'<span>—</span><span>chưa có</span>':e.none?'<span>—</span><span style="color:var(--bad)">không có sự kiện (List&lt;T&gt;)</span>':
    ["Action","NewItems","NewStartingIndex","OldItems","OldStartingIndex"].map(k=>'<span>'+k+'</span>'+(k=="Action"?'<b>'+e[k]+'</b>':'<span>'+escH(e[k])+'</span>')).join("");
  $("fC").setAttribute("aria-selected",file=="c");$("fH").setAttribute("aria-selected",file=="h");
  if(file=="c"){const L=CS(S.kind);let cur=curLine?[findLine(L,curLine)]:[1];renderCode($("code"),L,cur,"cs");}
  else{const L=S.inpc?H_OBS:H_PLAIN;renderCode($("code"),L,[findLine(L,S.inpc?"SetProperty(ref _hoTen":"HoTen")],"cs");}
}
$("kList").onclick=()=>start("list",S.inpc);$("kObs").onclick=()=>start("observable",S.inpc);
$("inpc").onchange=e=>{start(S.kind,e.target.checked);file="h";render();};
$("reset").onclick=()=>start(S.kind,S.inpc);
$("fC").onclick=()=>{file="c";render();};$("fH").onclick=()=>{file="h";render();};
$("btnThem").onclick=()=>{file="c";const r=Logic.add(S,$("txtHoTen").value);if(r.line.startsWith("DanhSach.Add"))$("txtHoTen").value="";act(r);};
$("btnXoa").onclick=()=>{file="c";act(Logic.remove(S));};
$("bClear").onclick=()=>{file="c";act(Logic.clear(S));};
$("bRep").onclick=()=>{file="c";act(Logic.replace0(S));};
$("bEdit").onclick=()=>{file="c";act(Logic.edit0(S));};
$("bRef").onclick=()=>{file="c";act(Logic.refresh(S));};
start(qp("vd")=="list"?"list":"observable",qp("inpc")!="0");
}

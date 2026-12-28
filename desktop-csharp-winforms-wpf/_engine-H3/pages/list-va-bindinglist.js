/* ===== Logic (chạy được bằng node) ===== */
const Logic=(()=>{
  const seed=()=>[
    {uid:1,Ma:"SP01",Ten:"Nước suối 500ml",Gia:5000,SoLuong:120},
    {uid:2,Ma:"SP02",Ten:"Bánh mì sandwich",Gia:15000,SoLuong:40},
    {uid:3,Ma:"SP03",Ten:"Sữa tươi 1 lít",Gia:32000,SoLuong:25}];
  const snap=p=>({ref:p.uid,Ma:p.Ma,Ten:p.Ten,Gia:p.Gia,SoLuong:p.SoLuong});
  function create(kind,inpc){
    const products=seed();
    return {kind,inpc:kind=="binding"&&!!inpc,products,grid:products.map(snap),pos:0,uid:4,lastUid:null};
  }
  const bl=s=>s.kind=="binding";
  function add(s,ten,gia){
    const log=[];
    if(!ten||!ten.trim()){log.push(["txtTen trống → return, không thêm gì","mut"]);return {log,line:"IsNullOrWhiteSpace"};}
    const p={uid:s.uid++,Ma:"SP"+String(s.products.length+1).padStart(2,"0"),Ten:ten.trim(),Gia:Math.max(0,Number(gia)||0),SoLuong:0};
    s.products.push(p);s.lastUid=p.uid;
    log.push([`products.Add(${p.Ma} ${p.Ten}) → Count = ${s.products.length}`]);
    if(bl(s)){s.grid.push(snap(p));log.push([`ListChanged: ItemAdded, NewIndex = ${s.products.length-1} → lưới thêm dòng`,"ev"]);}
    else log.push([`List<T> không có sự kiện nào → lưới vẫn ${s.grid.length} dòng`,"err"]);
    return {log,line:"products.Add"};
  }
  function current(s){ // bsSanPham.Current = phần tử ở Position của danh sách thật
    if(s.pos<0||s.products.length==0)return {p:null};
    if(s.pos>=s.products.length)return {p:null,oob:true};
    return {p:s.products[s.pos]};
  }
  function remove(s){
    const log=[],c=current(s);
    if(c.oob){log.push([`Position = ${s.pos} nhưng products chỉ có ${s.products.length} phần tử: trên máy thật dễ gặp lỗi chỉ số (IndexOutOfRange). Mô phỏng bỏ qua.`,"err"]);return {log,line:"bsSanPham.Current is Product p"};}
    if(!c.p){log.push(["bsSanPham.Current là null → không xoá","mut"]);return {log,line:"bsSanPham.Current is Product p"};}
    const i=s.products.indexOf(c.p);s.products.splice(i,1);
    log.push([`bsSanPham.Current = products[${s.pos}] (${c.p.Ma}); products.Remove → Count = ${s.products.length}`]);
    if(bl(s)){s.grid.splice(i,1);s.pos=Math.min(s.pos,s.products.length-1);log.push([`ListChanged: ItemDeleted, NewIndex = ${i} → lưới bỏ dòng`,"ev"]);}
    else log.push([`List<T> không báo → lưới vẫn còn dòng ${c.p.Ma}`,"err"]);
    return {log,line:"products.Remove(p)"};
  }
  function raise(s){
    const log=[],c=current(s);
    if(!c.p){log.push([c.oob?"Position vượt quá Count của products → bỏ qua":"Chưa có dòng hiện tại","mut"]);return {log,line:"p.Gia += 1000"};}
    c.p.Gia+=1000;s.lastUid=null;
    log.push([`${c.p.Ma}.Gia = ${c.p.Gia} (đã đổi trong bộ nhớ)`]);
    const i=s.products.indexOf(c.p);
    if(bl(s)&&s.inpc){
      log.push(["Product phát PropertyChanged(\"Gia\")","ev"]);
      s.grid.forEach(r=>{if(r.ref==c.p.uid)r.Gia=c.p.Gia;});
      log.push([`BindingList nghe được → ListChanged: ItemChanged, NewIndex = ${i}, PropertyDescriptor = Gia → ô giá vẽ lại`,"ev"]);
    }else if(bl(s)){
      log.push(["Product không phát sự kiện, BindingList không biết → không có ListChanged; ô giá vẫn số cũ","err"]);
    }else log.push(["List<T> và Product đều không báo → ô giá vẫn số cũ","err"]);
    return {log,line:"p.Gia += 1000"};
  }
  function reset(s){
    s.grid=s.products.map(snap);s.pos=Math.min(Math.max(s.pos,0),s.products.length-1);s.lastUid=null;
    return {log:[["bsSanPham.ResetBindings(false)"],[`ListChanged: Reset → lưới đọc lại toàn bộ ${s.products.length} dòng`,"ev"]],line:"ResetBindings"};
  }
  function select(s,r){
    if(r==s.pos)return {log:[],line:null};
    s.pos=r;const c=current(s);
    return {log:[[`Chọn dòng ${r+1} → bsSanPham.Position = ${r}, CurrentChanged`+(c.p?` (Current = ${c.p.Ma})`:""),"mut"]],line:null};
  }
  // So sánh lưới với dữ liệu thật
  function diff(s){
    return s.grid.map(r=>{const p=s.products.find(x=>x.uid==r.ref);
      if(!p)return {ghost:true,stale:[]};
      return {ghost:false,stale:["Ma","Ten","Gia","SoLuong"].filter(k=>p[k]!==r[k])};});
  }
  return {create,add,remove,raise,reset,select,diff,current};
})();
if(typeof module!=="undefined"){module.exports=Logic;}
else{
/* ===== Giao diện ===== */
const FORM=k=>{const T=k=="list"?"List":"BindingList";return [
"public class ProductBindingForm : Form",
"{",
`    private readonly ${T}<Product> products = new()`,
"    {",
"        // SP01, SP02, SP03 như trong bài",
"    };",
"    private readonly BindingSource bsSanPham = new();",
"",
"    public ProductBindingForm()",
"    {",
"        // ... tạo control như trong bài",
"        bsSanPham.DataSource = products;",
"        dgvSanPham.DataSource = bsSanPham;",
"    }",
"",
"    private void BtnThem_Click(object? sender, EventArgs e)",
"    {",
"        if (string.IsNullOrWhiteSpace(txtTen.Text)) return;",
"        string ma = $\"SP{products.Count + 1:00}\";",
"        products.Add(new Product",
"        {",
"            Ma = ma, Ten = txtTen.Text.Trim(),",
"            Gia = nudGia.Value, SoLuong = 0",
"        });",
"        txtTen.Clear();",
"    }",
"",
"    private void BtnXoa_Click(object? sender, EventArgs e)",
"    {",
"        if (bsSanPham.Current is Product p)",
"        {",
"            products.Remove(p);",
"        }",
"    }",
"",
"    // Nút thêm cho mô phỏng: sửa thuộc tính bằng code",
"    private void BtnTang_Click(object? sender, EventArgs e)",
"    {",
"        if (bsSanPham.Current is Product p)",
"        {",
"            p.Gia += 1000;",
"        }",
"    }",
"",
"    private void BtnReset_Click(object? sender, EventArgs e)",
"    {",
"        bsSanPham.ResetBindings(false);",
"    }",
"}"];};
const PROD_PLAIN=["namespace CodeGymMart;","","public class Product","{",
"    public string Ma { get; set; } = \"\";","    public string Ten { get; set; } = \"\";",
"    public decimal Gia { get; set; }","    public int SoLuong { get; set; }","}"];
const PROD_INPC=["using System.ComponentModel;","","namespace CodeGymMart;","","public class Product : INotifyPropertyChanged","{",
"    private decimal _gia;","","    public event PropertyChangedEventHandler? PropertyChanged;","",
"    public string Ma { get; set; } = \"\";","    public string Ten { get; set; } = \"\";",
"    public decimal Gia","    {","        get => _gia;","        set","        {","            _gia = value;",
"            PropertyChanged?.Invoke(this,","                new PropertyChangedEventArgs(nameof(Gia)));","        }","    }",
"    public int SoLuong { get; set; }","}"];
let S,file="form",curLine=null,tip=null;
const log=makeLog($("log"),"(bấm một nút trên cửa sổ)");
const kind0=qp("vd")=="list"?"list":"binding";
function start(kind,inpc,msg){
  S=Logic.create(kind,inpc);curLine=null;log.clear();
  log.add(kind=="list"?"Tạo form: products là List<Product>, 3 dòng":"Tạo form: products là BindingList<Product>, 3 dòng","mut");
  tip=msg||(kind=="list"?"Bấm Thêm: dữ liệu vào bộ nhớ nhưng lưới đứng yên. Bấm ResetBindings để lưới đọc lại."
    :S.inpc?"Product đã báo PropertyChanged: bấm Tăng giá, ô giá đổi ngay.":"Thêm, Xoá: lưới tự cập nhật. Tăng giá thì sao? Thử rồi bật ô INotifyPropertyChanged.");
  render();
}
function act(r){(r.log||[]).forEach(([t,c])=>log.add(t,c));if(r.line)curLine=r.line;
  const bad=(r.log||[]).some(x=>x[1]=="err");
  tip=(r.log||[]).map(x=>x[0]).slice(-1)[0]||tip;tipCls=bad?"warn":"ok";render();}
let tipCls="";
function render(){
  $("kList").setAttribute("aria-selected",S.kind=="list");$("kBind").setAttribute("aria-selected",S.kind=="binding");
  $("inpc").checked=S.inpc;$("inpc").disabled=S.kind=="list";
  $("inpcWrap").style.opacity=S.kind=="list"?.5:1;
  $("inpcWrap").title=S.kind=="list"?"Chỉ mô phỏng cho BindingList<Product>":"";
  $("stt").className="status "+tipCls;$("stt").innerHTML='<b class="h">'+(S.kind=="list"?"DataSource = List&lt;Product&gt;":"DataSource = BindingList&lt;Product&gt;")+'</b>'+escH(tip);
  const D=Logic.diff(S);
  let h='<table><tr><th></th><th>Ma</th><th>Ten</th><th>Gia</th><th>SoLuong</th></tr>';
  S.grid.forEach((r,i)=>{const d=D[i];h+='<tr data-r="'+i+'" class="'+(i==S.pos?'sel ':'')+(d.ghost?'ghost ':'')+(r.ref==S.lastUid?'fresh':'')+'"'+(d.ghost?' title="Phần tử này đã bị xoá khỏi products"':'')+'><td>'+(i==S.pos?'▶':'')+'</td>'+["Ma","Ten","Gia","SoLuong"].map(k=>'<td'+(d.stale.includes(k)?' class="stale" title="Dữ liệu thật: '+escH(S.products.find(p=>p.uid==r.ref)[k])+'"':'')+'>'+escH(r[k])+'</td>').join("")+'</tr>';});
  h+='</table>';$("dgv").innerHTML=h;
  $("dgv").querySelectorAll("tr[data-r]").forEach(tr=>tr.onclick=()=>act(Logic.select(S,+tr.dataset.r)));
  $("memT").textContent=`products (Count = ${S.products.length})`;
  let m='<table><tr><th>[i]</th><th>Ma</th><th>Ten</th><th>Gia</th></tr>';
  S.products.forEach((p,i)=>{const g=S.grid.find(r=>r.ref==p.uid);m+='<tr><td>'+i+'</td><td>'+p.Ma+'</td><td>'+escH(p.Ten)+'</td><td class="'+(!g||g.Gia!==p.Gia?'chg':'')+'">'+p.Gia+(g?'':' <small title="Chưa có trên lưới">(chưa hiện)</small>')+'</td></tr>';});
  $("mem").innerHTML=m+'</table>';
  $("fForm").setAttribute("aria-selected",file=="form");$("fProd").setAttribute("aria-selected",file=="prod");
  if(file=="form"){const L=FORM(S.kind);let cur=[];
    if(curLine){const st=curLine=="p.Gia += 1000"?findLine(L,"BtnTang_Click"):0;const n=findLine(L,curLine,st);if(n)cur=[n];}
    renderCode($("code"),L,cur.length?cur:[findLine(L,"> products = new()")],"cs");}
  else{const L=S.inpc?PROD_INPC:PROD_PLAIN;renderCode($("code"),L,S.inpc?[findLine(L,"PropertyChanged?.Invoke")]:[findLine(L,"decimal Gia")],"cs");}
}
$("kList").onclick=()=>start("list",false);$("kBind").onclick=()=>start("binding",S.inpc);
$("inpc").onchange=e=>{start("binding",e.target.checked);file="prod";render();};
$("reset").onclick=()=>start(S.kind,S.inpc);
$("fForm").onclick=()=>{file="form";render();};$("fProd").onclick=()=>{file="prod";render();};
$("btnThem").onclick=()=>{file="form";const r=Logic.add(S,$("txtTen").value,$("nudGia").value);if(r.line=="products.Add")$("txtTen").value="";act(r);};
$("btnXoa").onclick=()=>{file="form";act(Logic.remove(S));};
$("btnTang").onclick=()=>{file="form";act(Logic.raise(S));};
$("btnReset").onclick=()=>{file="form";act(Logic.reset(S));};
start(kind0,qp("inpc")=="1");
}

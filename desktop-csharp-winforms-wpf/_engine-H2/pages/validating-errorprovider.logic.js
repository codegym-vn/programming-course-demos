// Mô hình kiểm tra dữ liệu WinForms, bám theo ContainerControl.UpdateFocusedControl / EnterValidation /
// ValidateThroughAncestor / ValidateChildren / Form.WmClose (mã nguồn dotnet/winforms).
const ORDER=["txtHoTen","txtTuoi","btnLuu","btnHuy"]; // thứ tự Tab
const MSG={txtHoTen:"Họ tên không được để trống",txtTuoi:"Tuổi phải là số nguyên từ 16 đến 60"};
// int.TryParse với NumberStyles.Integer: cho khoảng trắng hai đầu và dấu +/- ở đầu, chỉ chữ số 0-9, trong phạm vi Int32
function tryParseInt(s){
  const m=/^[\s ]*([+-]?)(\d+)[\s ]*$/.exec(s);if(!m)return {ok:false,value:0};
  const v=Number(m[1]+m[2]);if(!Number.isSafeInteger(v)&&m[2].replace(/^0+/,"").length>10)return {ok:false,value:0};
  if(v<-2147483648||v>2147483647)return {ok:false,value:0};return {ok:true,value:v};
}
function newState(opt){
  opt=opt||{};
  return {text:{txtHoTen:"",txtTuoi:""},err:{txtHoTen:"",txtTuoi:""},focus:"txtHoTen",unvalidated:null,
    mode:opt.mode||"EnableAllowFocusChange",huyCV:opt.huyCV!==false,result:"",closed:false};
}
function causesValidation(st,c){return c=="btnHuy"?!st.huyCV:true;}
function clone(st){return JSON.parse(JSON.stringify(st));}
// Chạy hàm xử lý Validating của bài (chỉ hai TextBox có handler). Trả về cancel.
function runValidating(st,c,ev,bulk){
  if(c=="txtHoTen"||c=="txtTuoi"){
    let bad;
    if(c=="txtHoTen")bad=st.text.txtHoTen.trim()==""; // string.IsNullOrWhiteSpace
    else{const r=tryParseInt(st.text.txtTuoi);bad=!r.ok||r.value<16||r.value>60;}
    st.err[c]=bad?MSG[c]:"";
    ev.push({t:"Validating",c,cancel:bad,bulk});
    if(!bad)ev.push({t:"Validated",c,bulk});
    return bad;
  }
  ev.push({t:"Validating",c,cancel:false,nohandler:true,bulk});ev.push({t:"Validated",c,nohandler:true,bulk});return false;
}
// Đổi focus từ st.focus sang b (bằng Tab hoặc chuột). Trả {st, ev, suppressed}
function moveFocus(st0,b){
  const st=clone(st0),ev=[];const a=st.focus;
  if(st.closed||a==b)return {st,ev,suppressed:false};
  ev.push({t:"Leave",c:a});
  if(st.unvalidated==null)st.unvalidated=a; // EnsureUnvalidatedControl
  let suppressed=false;
  // EnterValidation(b)
  if(st.unvalidated!=null&&causesValidation(st,b)){
    const u=st.unvalidated;st.unvalidated=null;
    if(u!=b){ // vào lại đúng control chưa kiểm tra thì không kiểm tra
      const cancel=causesValidation(st,u)?runValidating(st,u,ev,false):false;
      if(cancel&&st.mode=="EnablePreventFocusChange"){st.focus=u;ev.push({t:"FocusBack",c:u,from:b});return {st,ev,suppressed:true};}
    }
  }
  st.focus=b;ev.push({t:"Enter",c:b});
  return {st,ev,suppressed};
}
function tab(st,shift){const i=ORDER.indexOf(st.focus);const n=ORDER[(i+(shift?ORDER.length-1:1))%ORDER.length];return moveFocus(st,n);}
// Form.Close() hoặc bấm ✕: e.Cancel = !Validate(true) rồi mới phát FormClosing
function validateForClose(st,ev){
  if(st.mode=="EnablePreventFocusChange"||causesValidation(st,st.focus)){
    if(st.unvalidated==null)st.unvalidated=st.focus;
    const u=st.unvalidated;st.unvalidated=null;
    const cancel=causesValidation(st,u)?runValidating(st,u,ev,false):false;
    if(cancel&&st.mode=="EnablePreventFocusChange"&&st.focus!=u){ev.push({t:"FocusBack",c:u,from:st.focus,close:true});st.focus=u;}
    return !cancel;
  }
  ev.push({t:"VSkip",c:st.focus});
  return true;
}
function doClose(st,ev,how){
  ev.push({t:"Close",how});
  const ok=validateForClose(st,ev);
  ev.push({t:"FormClosing",cancel:!ok});
  if(ok){st.closed=true;ev.push({t:"FormClosed"});}
}
function clickButton(st0,b){
  let r=moveFocus(st0,b);const st=r.st,ev=r.ev;
  if(r.suppressed||st.closed)return {st,ev};
  ev.push({t:"Click",c:b});
  if(b=="btnLuu"){
    // ValidateChildren(): mọi control con Selectable có CausesValidation, theo thứ tự Controls
    let failed=false;ev.push({t:"VCStart"});
    for(const c of ["txtHoTen","txtTuoi","btnLuu","btnHuy"]){if(!causesValidation(st,c))continue;if(runValidating(st,c,ev,true))failed=true;}
    st.result=failed?"Hãy sửa các ô có dấu lỗi.":"Đã lưu: "+st.text.txtHoTen+", "+st.text.txtTuoi+" tuổi";
    ev.push({t:"VCEnd",ok:!failed});
  }else if(b=="btnHuy")doClose(st,ev,"Close()");
  return {st,ev};
}
function clickX(st0){const st=clone(st0),ev=[];if(!st.closed)doClose(st,ev,"✕");return {st,ev};}
if(typeof module!=="undefined")module.exports={tryParseInt,newState,moveFocus,tab,clickButton,clickX,ORDER};

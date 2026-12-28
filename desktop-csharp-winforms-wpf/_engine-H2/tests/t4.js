const M=require("../pages/validating-errorprovider.logic.js");
const fmt=ev=>ev.map(e=>e.t+(e.c?"("+e.c+")":"")+(e.cancel?"[Cancel]":"")+(e.ok===false?"[false]":e.ok?"[true]":"")).join(" → ");
for(const s of [" 250 ","2.5","","12a","-5","+30","16","60","61","2147483648","007"])console.log(JSON.stringify(s),JSON.stringify(M.tryParseInt(s)));
function scen(label,mode,fn){let st=M.newState({mode});console.log("\n##",label,mode);fn(st);}
const go=(st,r,lab)=>{console.log(" ",lab.padEnd(26),fmt(r.ev),"| focus",r.st.focus,"| err",JSON.stringify(r.st.err),r.st.result?"| "+r.st.result:"",r.st.closed?"| ĐÓNG":"");return r.st;};
for(const mode of ["EnableAllowFocusChange","EnablePreventFocusChange"]){
 scen("Tab ô trống",mode,st=>{st=go(st,M.tab(st),"Tab từ Họ tên trống");st=go(st,M.tab(st),"Tab lần nữa");});
 scen("Bấm Lưu ngay khi chỉ có họ tên",mode,st=>{st.text.txtHoTen="Nguyễn An";st=go(st,M.clickButton(st,"btnLuu"),"click Lưu");});
 scen("Tuổi sai rồi bấm Huỷ",mode,st=>{st.text.txtHoTen="An";st=go(st,M.tab(st),"Tab");st.text.txtTuoi="abc";st=go(st,M.clickButton(st,"btnHuy"),"click Huỷ");});
 scen("Họ tên trống rồi bấm ✕",mode,st=>{st=go(st,M.clickX(st),"✕");});
 scen("Hợp lệ hết rồi Lưu",mode,st=>{st.text.txtHoTen="Trần Bình";st=go(st,M.tab(st),"Tab");st.text.txtTuoi=" 25 ";st=go(st,M.clickButton(st,"btnLuu"),"click Lưu");});
 scen("Huỷ CausesValidation=true",mode,st=>{st.huyCV=false;st=go(st,M.clickButton(st,"btnHuy"),"click Huỷ (ô trống)");});
 scen("Tuổi sai → Huỷ → quay lại Tuổi",mode,st=>{st.text.txtHoTen="An";st=go(st,M.tab(st),"Tab");st.text.txtTuoi="x";st=go(st,M.moveFocus(st,"btnHuy"),"focus Huỷ");st=go(st,M.moveFocus(st,"txtTuoi"),"focus lại Tuổi");st=go(st,M.moveFocus(st,"txtHoTen"),"focus Họ tên");});
}

// Quy tắc của AddProductForm (bài 18893) và cách WinForms đóng hộp thoại modal
// Bấm Lưu: thiếu Mã/Tên -> MessageBox, return (form vẫn mở); đủ -> Result, DialogResult = OK (form tự đóng)
function luuClick(f){
  if(f.ma.trim()==""||f.ten.trim()=="")return {msgbox:"Mã và tên không được để trống.",close:false};
  return {close:true,result:"OK",product:{Ma:f.ma.trim(),Ten:f.ten.trim(),Gia:Number(f.gia)||0,SoLuong:Math.trunc(Number(f.sl)||0)}};
}
// Cách đóng khác: nút Huỷ (btnHuy.DialogResult = Cancel), Esc (CancelButton = btnHuy), ✕ (Form.WmClose: modal và DialogResult = None -> Cancel)
function otherClose(how){return {close:true,result:"Cancel",how};}
// Giá trị điều kiện if trong BtnThem_Click
function addIfOk(kq,product){return kq=="OK"&&product!=null;}
function fmtVnd(n){return String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g,".");}
if(typeof module!=="undefined")module.exports={luuClick,otherClose,addIfOk,fmtVnd};

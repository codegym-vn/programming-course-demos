// Giá đọc từ nhiều nguồn: có lúc là số, có lúc là chuỗi.
// Đổi kiểu của gia thành unknown rồi sửa cho hết lỗi.
function inGia(gia: any) {
  console.log(gia.toLocaleString("vi-VN") + "đ");
}

inGia(150000);
inGia("90000");

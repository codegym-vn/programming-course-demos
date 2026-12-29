// Mã danh mục chỉ có 4 giá trị. Khai báo type MaDanhMuc
// rồi dùng nó làm kiểu cho tham số ma.
function tenDanhMuc(ma: string): string {
  if (ma === "ao") return "Áo";
  if (ma === "phu-kien") return "Phụ kiện";
  if (ma === "van-phong-pham") return "Văn phòng phẩm";
  return "Thiết bị";
}

console.log(tenDanhMuc("ao"));
console.log(tenDanhMuc("phu-kein"));

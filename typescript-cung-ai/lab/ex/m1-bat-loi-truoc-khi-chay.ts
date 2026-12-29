// Đoạn JavaScript này chạy được nhưng in sai.
// TypeScript chỉ ra 3 lỗi trước khi chạy: sửa hết.
const sp = { ten: "Áo thun CodeGym", gia: 150000, tonKho: 24 };

function tinhTien(gia: number, soLuong: number) {
  return gia * soLuong;
}

// giá trị đọc từ ô nhập luôn là chuỗi
const oSoLuong = "2";

console.log(sp.ten + ": " + tinhTien(sp.giaBan, oSoLuong));
console.log("Thêm 1 cái: " + tinhTien(sp.gia));

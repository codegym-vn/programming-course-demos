// Ô trong bảng quản trị có thể là số tiền, chuỗi hoặc ngày.
type GiaTri = number | string | Date;

function hienThi(v: GiaTri): string {
  // số: "150.000đ"; chuỗi: viết hoa; ngày: chỉ lấy năm
  return v.toFixed(0);
}

console.log(hienThi(150000));
console.log(hienThi("ao"));
console.log(hienThi(new Date(2026, 11, 29)));

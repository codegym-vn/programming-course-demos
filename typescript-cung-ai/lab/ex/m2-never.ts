// Đơn hàng vừa có thêm trạng thái "dang-giao".
type DonHang =
  | { trangThai: "cho-xac-nhan"; ma: string }
  | { trangThai: "da-thanh-toan"; ma: string; ngayThanhToan: string }
  | { trangThai: "dang-giao"; ma: string; maVanDon: string }
  | { trangThai: "da-giao"; ma: string; ngayGiao: string }
  | { trangThai: "da-huy"; ma: string; lyDo: string };

function assertNever(x: never): never {
  throw new Error("Chưa xử lý: " + JSON.stringify(x));
}

function nhan(don: DonHang): string {
  switch (don.trangThai) {
    case "cho-xac-nhan": return "Chờ xác nhận";
    case "da-thanh-toan": return "Đã thanh toán";
    case "da-giao": return "Đã giao";
    case "da-huy": return "Đã huỷ";
    default: return assertNever(don);
  }
}

console.log(nhan({ trangThai: "da-huy", ma: "DH004", lyDo: "Hết hàng" }));
console.log(nhan({ trangThai: "dang-giao", ma: "DH005", maVanDon: "GHN123" }));

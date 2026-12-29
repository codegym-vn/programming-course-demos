type DonHang =
  | { trangThai: "cho-xac-nhan"; ma: string; tongTien: number }
  | { trangThai: "da-thanh-toan"; ma: string; tongTien: number;
      ngayThanhToan: string }
  | { trangThai: "da-giao"; ma: string; tongTien: number;
      ngayGiao: string }
  | { trangThai: "da-huy"; ma: string; tongTien: number;
      lyDo: string };

function thongBao(don: DonHang): string {
  switch (don.trangThai) {
    case "cho-xac-nhan":
      return don.ma + ": chờ xác nhận";
    case "da-thanh-toan":
      return don.ma + ": đã thanh toán ngày " + don.ngayGiao;
    case "da-giao":
      return don.ma + ": đã giao ngày " + don.ngayGiao;
  }
}

const ds: DonHang[] = [
  { trangThai: "cho-xac-nhan", ma: "DH001", tongTien: 300000 },
  { trangThai: "da-thanh-toan", ma: "DH002", tongTien: 150000,
    ngayThanhToan: "2026-12-20" },
  { trangThai: "da-giao", ma: "DH003", tongTien: 90000,
    ngayGiao: "2026-12-22" },
  { trangThai: "da-huy", ma: "DH004", tongTien: 420000,
    lyDo: "Hết hàng" },
];
for (const d of ds) console.log(thongBao(d));

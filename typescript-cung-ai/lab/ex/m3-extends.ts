interface DonCoBan {
  ma: string;
  tongTien: number;
}

// 1. Viết interface DonDaHuy mở rộng DonCoBan (extends),
//    thêm trangThai: "da-huy" và lyDo: string.
// 2. Viết type DonDaGiao bằng giao kiểu DonCoBan & { ... },
//    thêm trangThai: "da-giao" và ngayGiao: string.

const huy: DonDaHuy = {
  trangThai: "da-huy", ma: "DH005", tongTien: 90000, lyDo: "Hết hàng",
};
const giao: DonDaGiao = {
  trangThai: "da-giao", ma: "DH004", tongTien: 420000,
  ngayGiao: "2026-12-22",
};
console.log(huy.ma + ": " + huy.lyDo);
console.log(giao.ma + ": " + giao.ngayGiao);

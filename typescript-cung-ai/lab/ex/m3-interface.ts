// Bổ sung interface cho khớp dữ liệu thật:
// id chỉ đọc, có tonKho (số), moTa có thể không có.
interface SanPham {
  id: number;
  ten: string;
  gia: number;
}

const coc: SanPham = {
  id: 4, ten: "Cốc sứ Hello World", gia: 90000, tonkho: 40,
};
const but: SanPham = {
  id: 7, ten: "Bút ký Bug Free", gia: 35000, tonKho: 120,
  moTa: "Mực xanh",
};

function conHang(sp: SanPham): string {
  return sp.tonKho > 0 ? sp.ten + ": còn " + sp.tonKho : sp.ten + ": hết";
}

console.log(conHang(coc));
console.log(conHang(but));

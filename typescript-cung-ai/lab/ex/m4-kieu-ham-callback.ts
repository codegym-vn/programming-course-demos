interface SanPham {
  id: number;
  ten: string;
  gia: number;
  tonKho: number;
}

// Kiểu hàm: nhận một sản phẩm, trả true/false
type DieuKien = (sp: SanPham) => boolean;

const ds: SanPham[] = [
  { id: 1, ten: "Áo thun", gia: 150000, tonKho: 24 },
  { id: 2, ten: "Hoodie", gia: 420000, tonKho: 8 },
  { id: 5, ten: "Sổ tay", gia: 45000, tonKho: 0 },
];

function loc(ds, dk) {
  return ds.filter(dk);
}

const conHang: DieuKien = (sp) => sp.tonKho > 0;

async function taiSanPham(): Promise<SanPham[]> {
  return ds;
}

async function inTenConHang() {
  const tatCa = taiSanPham();
  const kq = loc(tatCa, conHang);
  console.log(kq.map((sp) => sp.ten).join(", "));
}

inTenConHang();

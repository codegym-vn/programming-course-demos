type KetQua<T> =
  | { ok: true; data: T }
  | { ok: false; loi: string };

interface Trang<T> {
  data: T[];
  page: number;
  total: number;
}

interface SanPham {
  id: number;
  ten: string;
}

const ds: SanPham[] = [
  { id: 1, ten: "Ao thun" },
  { id: 2, ten: "Hoodie" },
  { id: 5, ten: "So tay" },
  { id: 6, ten: "But bi" },
  { id: 9, ten: "Binh nuoc" },
];

function layTrang(page: number, size: number): KetQua<Trang> {
  if (page < 1) return { ok: false, loi: "page phai >= 1" };
  const data = ds.slice((page - 1) * size, page * size);
  return { ok: true, data: { data, page, total: ds.length } };
}

function inTrang(kq: KetQua<Trang<SanPham>>): void {
  const ten = kq.data.data.map((sp) => sp.ten);
  console.log(`Trang ${kq.data.page}: ${ten.join(", ")}`);
}

inTrang(layTrang(2, 2));
inTrang(layTrang(0, 2));

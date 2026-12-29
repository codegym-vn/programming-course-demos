interface SanPham {
  id: number;
  ten: string;
  gia: number;
}

function sapXepTheo<T>(ds: T[], khoa: string): T[] {
  return ds.toSorted((a, b) =>
    a[khoa] < b[khoa] ? -1 : a[khoa] > b[khoa] ? 1 : 0);
}

const ds: SanPham[] = [
  { id: 1, ten: "Ao thun", gia: 150000 },
  { id: 2, ten: "Hoodie", gia: 420000 },
  { id: 5, ten: "So tay", gia: 45000 },
];

const theoGia = sapXepTheo(ds, "giaBan");
console.log(theoGia.map((sp) => sp.id).join(","));
const theoTen = sapXepTheo(ds, "ten");
console.log(theoTen.map((sp) => sp.id).join(","));

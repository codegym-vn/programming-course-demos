interface SanPham {
  id: number;
  ten: string;
  gia: number;
}
interface DonHang {
  ma: string;
  tong: number;
}

function dauTien(ds: any[]): any {
  return ds[0];
}

const sanPham: SanPham[] = [
  { id: 1, ten: "Ao thun", gia: 150000 },
];
const donHang: DonHang[] = [];

const sp = dauTien(sanPham);
console.log(sp.tne.toUpperCase());

const dh = dauTien(donHang);
console.log(dh.ma);

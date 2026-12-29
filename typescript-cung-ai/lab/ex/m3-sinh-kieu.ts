// AI sinh interface này từ MỘT mẫu JSON (mẫu đầu tiên).
// Hai mẫu sau lấy từ API thật. Sửa interface cho khớp cả ba.
interface SanPhamApi {
  id: number;
  ten: string;
  gia: number;
  moTa: string;
  anh: string;
  nhan: never[];
}

const mau: SanPhamApi[] = [
  { id: 1, ten: "Áo thun CodeGym", gia: 150000,
    moTa: "Áo cotton", anh: "sp1.svg", nhan: [] },
  { id: 6, ten: "Sổ tay Dot Grid", gia: 65000,
    moTa: null, anh: "sp6.svg", nhan: ["moi"] },
  { id: 12, ten: "Sticker JavaScript", gia: 25000,
    moTa: "Chống nước", nhan: ["ban-chay", "re"] },
];

for (const sp of mau) {
  const mt = sp.moTa ?? "(chưa có mô tả)";
  console.log(sp.ten + " | " + mt + " | " + sp.nhan.length + " nhãn");
}

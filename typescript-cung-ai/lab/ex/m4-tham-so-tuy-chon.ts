function dinhDangGia(gia: number, donVi?: string): string {
  return gia.toLocaleString("vi-VN") + donVi.trim();
}

function tong(...gia) {
  return gia.reduce((t, g) => t + g, 0);
}

console.log(dinhDangGia(150000));
console.log(dinhDangGia(tong(150000, 45000, 20000)));
console.log(dinhDangGia(tong(), " ₫"));

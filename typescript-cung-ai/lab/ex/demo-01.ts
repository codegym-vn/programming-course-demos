type SanPham = { ten: string; gia: number; giamGia?: number };

function giaBan(sp: SanPham) {
  return sp.gia - sp.giamGia;
}

const ao: SanPham = { ten: "Áo thun", gia: 250000 };
console.log(giaBan(ao));

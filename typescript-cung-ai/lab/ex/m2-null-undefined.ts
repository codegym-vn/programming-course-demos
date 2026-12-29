const ds = [
  { id: 1, ten: "Áo thun CodeGym", gia: 150000 },
  { id: 4, ten: "Cốc sứ Hello World", gia: 90000 },
];

// find() có thể không tìm thấy: xử lý trường hợp đó.
function tenSanPham(id: number): string {
  const sp = ds.find((x) => x.id === id);
  return sp.ten;
}

console.log(tenSanPham(4));
console.log(tenSanPham(99));

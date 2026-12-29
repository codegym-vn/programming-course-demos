interface SanPham {
  id: number;
  ten: string;
  gia: number;
}

// 1) Đổi kiểu trả về thành x is SanPham, kiểm thêm ten và gia
function laSanPham(x: unknown): boolean {
  return typeof x === "object" && x !== null &&
    "id" in x && typeof x.id === "number";
}

// 2) Viết thân hàm: ném Error khi x không phải SanPham
function khangDinhSanPham(x: unknown) {
}

const tuApi: unknown[] = [
  { id: 1, ten: "Áo thun", gia: 150000 },
  { id: 2, ten: "Hoodie", gia: "420000" },
  { id: 3, ten: "Sổ tay", gia: 35000 },
  null,
];

const hopLe = tuApi.filter(laSanPham);
console.log(hopLe.map((sp) => sp.ten).join(", "));

try {
  const x: unknown = tuApi[1];
  khangDinhSanPham(x);
  console.log(x.gia + 1);
} catch (e) {
  if (e instanceof Error) console.log("Lỗi: " + e.message);
}

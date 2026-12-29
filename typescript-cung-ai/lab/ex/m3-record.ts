type MaDanhMuc = "ao" | "phu-kien" | "van-phong-pham" | "thiet-bi";

const TEN_DM: Record<MaDanhMuc, string> = {
  ao: "Áo",
  "phu-kien": "Phụ kiện",
  "van-phong-pham": "Văn phòng phẩm",
};

const ds: { ten: string; danhMuc: MaDanhMuc }[] = [
  { ten: "Áo thun CodeGym", danhMuc: "ao" },
  { ten: "Bàn phím cơ mini", danhMuc: "thiet-bi" },
  { ten: "Cốc sứ Hello World", danhMuc: "phu-kien" },
  { ten: "Chuột không dây", danhMuc: "thiet-bi" },
];

// Đếm số sản phẩm theo danh mục: ghi kiểu cho dem
const dem = {};
for (const sp of ds) {
  dem[sp.danhMuc] = (dem[sp.danhMuc] ?? 0) + 1;
}

console.log(TEN_DM["thiet-bi"] + ": " + dem["thiet-bi"]);
console.log(TEN_DM["ao"] + ": " + dem["ao"]);

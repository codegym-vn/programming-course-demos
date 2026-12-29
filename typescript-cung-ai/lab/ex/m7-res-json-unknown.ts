interface SanPham {
  ten: string;
  gia: number;
}

// Giả lập chuỗi JSON nhận từ API: một giá bị gửi dạng chuỗi
const chuoiJson = '[{"ten":"Áo thun","gia":150000},' +
  '{"ten":"Hoodie","gia":"420000"},' +
  '{"ten":"Sổ tay","gia":200000}]';

// AI viết: "ép" kết quả thành SanPham[] rồi cộng luôn
const ds = JSON.parse(chuoiJson) as SanPham[];

let tong = 0;
let boQua = 0;
for (const sp of ds) {
  tong += sp.gia;
}
console.log(`Bỏ qua: ${boQua}`);
console.log(`Tổng: ${tong.toLocaleString("vi-VN")}đ`);

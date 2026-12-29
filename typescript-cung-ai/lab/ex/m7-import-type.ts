// @filename: types.ts
// Thêm export để tệp khác dùng được hai kiểu này
interface SanPham { id: number; ten: string; gia: number }
interface SuKien { ten: string; idSanPham: number }

// @filename: khai-bao.ts
// Khai báo biến toàn cục window.dataLayer do mã đo lường
// gắn sẵn trên trang: một mảng SuKien, có thể chưa có.
// (Dự án thật đặt phần này trong tệp .d.ts; TS Lab chỉ
// chạy được tệp .ts nên tệp này là module có declare global.)

// @filename: main.ts
import { SanPham, SuKien } from "./types";

const ao: SanPham = { id: 1, ten: "Áo thun", gia: 150000 };
const suKien: SuKien = { ten: "them-vao-gio", idSanPham: ao.id };

window.dataLayer ??= [];
window.dataLayer.push(suKien);
console.log(`Đã ghi ${window.dataLayer.length} sự kiện`);

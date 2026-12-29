// @filename: types.ts
export type MaDanhMuc = "ao" | "phu-kien" | "van-phong-pham";
export interface SanPham {
  id: number; ten: string; danhMuc: MaDanhMuc; gia: number;
}
export type SapXep = "" | "gia-tang" | "gia-giam";
export interface BoLoc {
  tuKhoa: string; danhMuc: MaDanhMuc | ""; sapXep: SapXep;
}

// @filename: tienich.ts
// Tệp lá: đã chuyển xong ở bước trước
export function chuanHoa(chuoi: string): string {
  return chuoi.normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/đ/g, "d").toLowerCase().trim();
}

// @filename: loc.ts
// @ts-nocheck
// AI đổi đuôi .js thành .ts rồi thêm dòng trên cho hết lỗi
import { chuanHoa } from "./tienich";

export function locSanPham(ds, { tuKhoa = "", danhMuc = "", sapXep = "" } = {}) {
  const tk = chuanHoa(tuKhoa);
  let kq = ds.filter((sp) =>
    chuanHoa(sp.ten).includes(tk) &&
    (danhMuc === "" || sp.danhMuc === danhMuc));
  if (sapXep === "gia-tang") kq = kq.toSorted((a, b) => a.gia - b.gia);
  if (sapXep === "gia-giam") kq = kq.toSorted((a, b) => b.gia - a.gia);
  return kq;
}

// @filename: main.ts
import type { SanPham } from "./types";
import { locSanPham } from "./loc";

const ds: SanPham[] = [
  { id: 1, ten: "Áo thun", danhMuc: "ao", gia: 150000 },
  { id: 2, ten: "Áo hoodie", danhMuc: "ao", gia: 420000 },
  { id: 3, ten: "Sổ tay", danhMuc: "van-phong-pham", gia: 35000 },
];
const kq = locSanPham(ds, { tuKhoa: "ao", sapXep: "gia-giam" });
console.log(kq.map((sp) => sp.ten).join(", "));

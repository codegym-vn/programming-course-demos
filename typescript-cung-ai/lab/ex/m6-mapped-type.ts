interface SanPham {
  id: number;
  ten: string;
  gia: number;
}

// 1) Mapped type: mọi thuộc tính của T thành tuỳ chọn
type TuyChon<T> = T; // TODO

// 2) Template literal type: "onThem" | "onXoa" | "onCapNhat"
type HanhDong = "them" | "xoa" | "capNhat";
type TenSuKien = string; // TODO

const nhap: TuyChon<SanPham> = { ten: "Ao thun" };
const hopLe: TenSuKien[] = ["onThem", "onXoa", "onCapNhat"];

// Dòng dưới PHẢI là lỗi kiểu: "onSua" không hợp lệ
// @ts-expect-error
const sai: TenSuKien = "onSua";

console.log(JSON.stringify(nhap), hopLe.length);

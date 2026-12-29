// Ghi kiểu cho mọi tham số và giá trị trả về.
// dong là một tuple: [tên sản phẩm, số lượng]
function dongHoaDon(dong) {
  return dong[0] + " x" + dong[1];
}

function tongGio(gia, soLuong) {
  let tong = 0;
  for (let i = 0; i < gia.length; i++) {
    tong += gia[i] * soLuong[i];
  }
  return tong;
}

console.log(dongHoaDon(["Áo thun CodeGym", 2]));
console.log(tongGio([150000, 90000], [2, 1]));

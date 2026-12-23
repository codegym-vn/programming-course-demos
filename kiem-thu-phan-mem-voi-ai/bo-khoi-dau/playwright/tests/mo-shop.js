// CodeGym (giả định) – tài liệu học tập.
// Hàm dùng chung: mở CodeGym Shop ở bản có lỗi hoặc bản đã sửa.
const FIXED = process.env.FIXED === '1';

async function moShop(page, duongDan = '#/') {
  await page.goto('./?fixed=' + (FIXED ? '1' : '0') + duongDan);
}

async function dangNhap(page, email = 'an@vidu.vn',
  matKhau = 'Matkhau123') {
  await moShop(page, '#/dang-nhap');
  await page.getByLabel('Email').fill(email);
  await page.getByLabel('Mật khẩu').fill(matKhau);
  await page.getByRole('button', { name: 'Đăng nhập' }).click();
}

module.exports = { FIXED, moShop, dangNhap };

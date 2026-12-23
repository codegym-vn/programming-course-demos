// CodeGym (giả định) – tài liệu học tập.
// Test 1: đăng nhập đúng và sai (đặc tả mục 2).
const { test, expect } = require('@playwright/test');
const { dangNhap } = require('./mo-shop');

test('đăng nhập đúng thì thấy lời chào', async ({ page }) => {
  await dangNhap(page);
  await expect(page.getByText('Đăng nhập thành công'))
    .toBeVisible();
  await expect(page.getByText('Chào, Nguyễn Văn An'))
    .toBeVisible();
});

test('sai mật khẩu thì báo lỗi, không vào được',
  async ({ page }) => {
    await dangNhap(page, 'an@vidu.vn', 'SaiMatKhau1');
    await expect(page.getByRole('alert'))
      .toHaveText('Sai email hoặc mật khẩu');
    await expect(page.getByRole('link', { name: 'Đăng nhập' }))
      .toBeVisible();
  });

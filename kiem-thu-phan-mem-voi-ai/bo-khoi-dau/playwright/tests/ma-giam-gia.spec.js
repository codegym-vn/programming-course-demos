// CodeGym (giả định) – tài liệu học tập.
// Test 2: mã giảm giá (đặc tả 5.1, 5.5; tiêu chí AC-04).
// Giỏ: 2 cuốn "Sách Kiểm thử phần mềm thực chiến" = 378.000đ.
const { test, expect } = require('@playwright/test');
const { moShop } = require('./mo-shop');

const SACH = 'Sách Kiểm thử phần mềm thực chiến';

test.beforeEach(async ({ page }) => {
  await moShop(page);
  await page.getByLabel('Số lượng ' + SACH).fill('2');
  await page.getByRole('button', { name: 'Thêm ' + SACH + ' vào giỏ' })
    .click();
  await page.getByRole('link', { name: /Giỏ hàng/ }).click();
  await expect(page.getByTestId('cart-subtotal'))
    .toHaveText('378.000đ');
});

async function apMa(page, ma) {
  await page.getByLabel('Mã giảm giá').fill(ma);
  await page.getByRole('button', { name: 'Áp dụng' }).click();
}

test('GIAM10 giảm đúng 10%, không làm tròn', async ({ page }) => {
  await apMa(page, 'GIAM10');
  await expect(page.getByTestId('discount-GIAM10'))
    .toHaveText('-37.800đ');
  await expect(page.getByTestId('cart-total'))
    .toHaveText('370.200đ');
});

test('mỗi đơn chỉ một mã: mã thứ hai bị từ chối',
  async ({ page }) => {
    await apMa(page, 'GIAM10');
    await apMa(page, 'GIAM50K');
    await expect(page.getByRole('alert'))
      .toContainText('Mỗi đơn chỉ dùng một mã giảm giá');
    await expect(page.getByTestId('discount-GIAM50K'))
      .toHaveCount(0);
  });

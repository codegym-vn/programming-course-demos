// CodeGym (giả định) – tài liệu học tập.
// Test 4: chỉ huỷ được đơn Mới hoặc Đã thanh toán (đặc tả 7.2, AC-06).
const { test, expect } = require('@playwright/test');
const { dangNhap, moShop } = require('./mo-shop');

test('đơn Đã giao không có nút Huỷ đơn', async ({ page }) => {
  await dangNhap(page);
  await moShop(page, '#/don-hang/CG-1001');
  await expect(page.getByTestId('order-status')).toHaveText('Đã giao');
  await expect(page.getByRole('button', { name: 'Huỷ đơn' }))
    .toHaveCount(0);
});

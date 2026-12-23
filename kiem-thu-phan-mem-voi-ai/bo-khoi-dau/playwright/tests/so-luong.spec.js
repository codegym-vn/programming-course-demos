// CodeGym (giả định) – tài liệu học tập.
// Test 3: giá trị biên ô số lượng 1–99 (đặc tả 4.1, AC-03).
const { test, expect } = require('@playwright/test');
const { moShop } = require('./mo-shop');

const SP = 'Sách Quản lý thời gian';
const BAO_LOI = 'Số lượng phải là số nguyên từ 1 đến 99';

for (const [soLuong, hopLe] of
  [['0', false], ['1', true], ['99', true], ['100', false]]) {
  test('số lượng ' + soLuong + (hopLe ? ' được nhận' : ' bị từ chối'),
    async ({ page }) => {
      await moShop(page);
      await page.getByLabel('Số lượng ' + SP).fill(soLuong);
      await page.getByRole('button', { name: 'Thêm ' + SP + ' vào giỏ' })
        .click();
      if (hopLe) {
        await expect(page.getByTestId('cart-count')).toHaveText(soLuong);
      } else {
        await expect(page.getByRole('alert')).toHaveText(BAO_LOI);
        await expect(page.getByTestId('cart-count')).toHaveText('0');
      }
    });
}

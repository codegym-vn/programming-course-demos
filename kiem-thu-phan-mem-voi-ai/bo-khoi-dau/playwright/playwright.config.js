// CodeGym (giả định) – tài liệu học tập.
// Cấu hình Playwright cho CodeGym Shop.
// BASE_URL: địa chỉ CodeGym Shop (mặc định bản trên GitHub Pages).
// FIXED=1: chạy vào "bản đã sửa" (thêm ?fixed=1 vào địa chỉ).
const { defineConfig, devices } = require('@playwright/test');

const BASE_URL = process.env.BASE_URL ||
  'https://codegym-vn.github.io/programming-course-demos/' +
  'kiem-thu-phan-mem-voi-ai/codegym-shop/';

module.exports = defineConfig({
  testDir: './tests',
  timeout: 30000,
  retries: process.env.CI ? 1 : 0,
  reporter: [['list'], ['html', { open: 'never' }]],
  use: {
    baseURL: BASE_URL,
    trace: 'on-first-retry',
    screenshot: 'only-on-failure'
  },
  projects: [
    { name: 'chromium', use: { ...devices['Desktop Chrome'] } }
  ]
});

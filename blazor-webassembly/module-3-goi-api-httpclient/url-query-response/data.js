// Du lieu that: URL, request va response cua trang /products (Module 3), Playwright 28/12/2026.
// Response rut gon: moi san pham chi giu id, name, price ("..." la phan da bo).
// Cong that 5181/5191, trang ghi theo quy uoc 5080/5173.
window.BLZ_DATA = {
 "steps": [
  {
   "label": "Mở /products",
   "url": "/products",
   "req": "GET /api/products?page=1&pageSize=8",
   "status": 200,
   "body": "{\"items\": [{\"id\": 1, \"name\": \"Bình giữ nhiệt 500ml\", \"price\": 189000.0, \"...\": \"...\"}, {\"id\": 2, \"name\": \"Nồi chiên không dầu 5L\", \"price\": 1490000.0, \"...\": \"...\"}, {\"id\": 3, \"name\": \"Bộ dao inox 5 món\", \"price\": 359000.0, \"...\": \"...\"}, {\"id\": 4, \"name\": \"Hộp cơm thuỷ tinh 3 ngăn\", \"price\": 149000.0, \"...\": \"...\"}, {\"id\": 5, \"name\": \"Cà phê rang xay 500g\", \"price\": 165000.0, \"...\": \"...\"}, {\"id\": 6, \"name\": \"Trà ô long 200g\", \"price\": 120000.0, \"...\": \"...\"}, {\"id\": 7, \"name\": \"Hạt điều rang muối 500g\", \"price\": 210000.0, \"...\": \"...\"}, {\"id\": 8, \"name\": \"Mật ong rừng 500ml\", \"price\": 250000.0, \"...\": \"...\"}], \"page\": 1, \"pageSize\": 8, \"totalCount\": 12, \"totalPages\": 2}",
   "info": "Tìm thấy 12 sản phẩm · Trang 1 / 2",
   "titles": [
    "Bình giữ nhiệt 500ml",
    "Nồi chiên không dầu 5L",
    "Bộ dao inox 5 món",
    "Hộp cơm thuỷ tinh 3 ngăn",
    "Cà phê rang xay 500g",
    "Trà ô long 200g",
    "Hạt điều rang muối 500g",
    "Mật ong rừng 500ml"
   ]
  },
  {
   "label": "Gõ \"Cà phê\"",
   "url": "/products?keyword=C%C3%A0%20ph%C3%AA",
   "req": "GET /api/products?keyword=C%C3%A0%20ph%C3%AA&page=1&pageSize=8",
   "status": 200,
   "body": "{\"items\": [{\"id\": 5, \"name\": \"Cà phê rang xay 500g\", \"price\": 165000.0, \"...\": \"...\"}], \"page\": 1, \"pageSize\": 8, \"totalCount\": 1, \"totalPages\": 1}",
   "info": "Tìm thấy 1 sản phẩm · Trang 1 / 1",
   "titles": [
    "Cà phê rang xay 500g"
   ]
  },
  {
   "label": "Gõ \"cà phê\" (chữ thường)",
   "url": "/products?keyword=c%C3%A0%20ph%C3%AA",
   "req": "GET /api/products?keyword=c%C3%A0%20ph%C3%AA&page=1&pageSize=8",
   "status": 200,
   "body": "{\"items\": [], \"page\": 1, \"pageSize\": 8, \"totalCount\": 0, \"totalPages\": 0}",
   "info": "Không có sản phẩm nào khớp bộ lọc.",
   "titles": []
  },
  {
   "label": "Xoá ô tìm",
   "url": "/products",
   "req": "GET /api/products?page=1&pageSize=8",
   "status": 200,
   "body": "{\"items\": [{\"id\": 1, \"name\": \"Bình giữ nhiệt 500ml\", \"price\": 189000.0, \"...\": \"...\"}, {\"id\": 2, \"name\": \"Nồi chiên không dầu 5L\", \"price\": 1490000.0, \"...\": \"...\"}, {\"id\": 3, \"name\": \"Bộ dao inox 5 món\", \"price\": 359000.0, \"...\": \"...\"}, {\"id\": 4, \"name\": \"Hộp cơm thuỷ tinh 3 ngăn\", \"price\": 149000.0, \"...\": \"...\"}, {\"id\": 5, \"name\": \"Cà phê rang xay 500g\", \"price\": 165000.0, \"...\": \"...\"}, {\"id\": 6, \"name\": \"Trà ô long 200g\", \"price\": 120000.0, \"...\": \"...\"}, {\"id\": 7, \"name\": \"Hạt điều rang muối 500g\", \"price\": 210000.0, \"...\": \"...\"}, {\"id\": 8, \"name\": \"Mật ong rừng 500ml\", \"price\": 250000.0, \"...\": \"...\"}], \"page\": 1, \"pageSize\": 8, \"totalCount\": 12, \"totalPages\": 2}",
   "info": "Tìm thấy 12 sản phẩm · Trang 1 / 2",
   "titles": [
    "Bình giữ nhiệt 500ml",
    "Nồi chiên không dầu 5L",
    "Bộ dao inox 5 món",
    "Hộp cơm thuỷ tinh 3 ngăn",
    "Cà phê rang xay 500g",
    "Trà ô long 200g",
    "Hạt điều rang muối 500g",
    "Mật ong rừng 500ml"
   ]
  },
  {
   "label": "Chọn Thực phẩm",
   "url": "/products?categoryId=2",
   "req": "GET /api/products?categoryId=2&page=1&pageSize=8",
   "status": 200,
   "body": "{\"items\": [{\"id\": 5, \"name\": \"Cà phê rang xay 500g\", \"price\": 165000.0, \"...\": \"...\"}, {\"id\": 6, \"name\": \"Trà ô long 200g\", \"price\": 120000.0, \"...\": \"...\"}, {\"id\": 7, \"name\": \"Hạt điều rang muối 500g\", \"price\": 210000.0, \"...\": \"...\"}, {\"id\": 8, \"name\": \"Mật ong rừng 500ml\", \"price\": 250000.0, \"...\": \"...\"}], \"page\": 1, \"pageSize\": 8, \"totalCount\": 4, \"totalPages\": 1}",
   "info": "Tìm thấy 4 sản phẩm · Trang 1 / 1",
   "titles": [
    "Cà phê rang xay 500g",
    "Trà ô long 200g",
    "Hạt điều rang muối 500g",
    "Mật ong rừng 500ml"
   ]
  },
  {
   "label": "Chọn Giá giảm dần",
   "url": "/products?categoryId=2&sort=-price",
   "req": "GET /api/products?categoryId=2&sort=-price&page=1&pageSize=8",
   "status": 200,
   "body": "{\"items\": [{\"id\": 8, \"name\": \"Mật ong rừng 500ml\", \"price\": 250000.0, \"...\": \"...\"}, {\"id\": 7, \"name\": \"Hạt điều rang muối 500g\", \"price\": 210000.0, \"...\": \"...\"}, {\"id\": 5, \"name\": \"Cà phê rang xay 500g\", \"price\": 165000.0, \"...\": \"...\"}, {\"id\": 6, \"name\": \"Trà ô long 200g\", \"price\": 120000.0, \"...\": \"...\"}], \"page\": 1, \"pageSize\": 8, \"totalCount\": 4, \"totalPages\": 1}",
   "info": "Tìm thấy 4 sản phẩm · Trang 1 / 1",
   "titles": [
    "Mật ong rừng 500ml",
    "Hạt điều rang muối 500g",
    "Cà phê rang xay 500g",
    "Trà ô long 200g"
   ]
  },
  {
   "label": "Chọn Mọi danh mục",
   "url": "/products?sort=-price",
   "req": "GET /api/products?sort=-price&page=1&pageSize=8",
   "status": 200,
   "body": "{\"items\": [{\"id\": 2, \"name\": \"Nồi chiên không dầu 5L\", \"price\": 1490000.0, \"...\": \"...\"}, {\"id\": 12, \"name\": \"Đèn bàn LED chống cận\", \"price\": 420000.0, \"...\": \"...\"}, {\"id\": 3, \"name\": \"Bộ dao inox 5 món\", \"price\": 359000.0, \"...\": \"...\"}, {\"id\": 8, \"name\": \"Mật ong rừng 500ml\", \"price\": 250000.0, \"...\": \"...\"}, {\"id\": 7, \"name\": \"Hạt điều rang muối 500g\", \"price\": 210000.0, \"...\": \"...\"}, {\"id\": 1, \"name\": \"Bình giữ nhiệt 500ml\", \"price\": 189000.0, \"...\": \"...\"}, {\"id\": 5, \"name\": \"Cà phê rang xay 500g\", \"price\": 165000.0, \"...\": \"...\"}, {\"id\": 4, \"name\": \"Hộp cơm thuỷ tinh 3 ngăn\", \"price\": 149000.0, \"...\": \"...\"}], \"page\": 1, \"pageSize\": 8, \"totalCount\": 12, \"totalPages\": 2}",
   "info": "Tìm thấy 12 sản phẩm · Trang 1 / 2",
   "titles": [
    "Nồi chiên không dầu 5L",
    "Đèn bàn LED chống cận",
    "Bộ dao inox 5 món",
    "Mật ong rừng 500ml",
    "Hạt điều rang muối 500g",
    "Bình giữ nhiệt 500ml",
    "Cà phê rang xay 500g",
    "Hộp cơm thuỷ tinh 3 ngăn"
   ]
  },
  {
   "label": "Bấm trang 2",
   "url": "/products?sort=-price&page=2",
   "req": "GET /api/products?sort=-price&page=2&pageSize=8",
   "status": 200,
   "body": "{\"items\": [{\"id\": 6, \"name\": \"Trà ô long 200g\", \"price\": 120000.0, \"...\": \"...\"}, {\"id\": 10, \"name\": \"Sổ tay A5 bìa da\", \"price\": 85000.0, \"...\": \"...\"}, {\"id\": 11, \"name\": \"Giấy A4 70gsm (ram 500 tờ)\", \"price\": 75000.0, \"...\": \"...\"}, {\"id\": 9, \"name\": \"Bút bi CodeGym (hộp 20 cây)\", \"price\": 60000.0, \"...\": \"...\"}], \"page\": 2, \"pageSize\": 8, \"totalCount\": 12, \"totalPages\": 2}",
   "info": "Tìm thấy 12 sản phẩm · Trang 2 / 2",
   "titles": [
    "Trà ô long 200g",
    "Sổ tay A5 bìa da",
    "Giấy A4 70gsm (ram 500 tờ)",
    "Bút bi CodeGym (hộp 20 cây)"
   ]
  },
  {
   "label": "Bấm Back",
   "url": "/products?sort=-price",
   "req": "GET /api/products?sort=-price&page=1&pageSize=8",
   "status": 200,
   "body": "{\"items\": [{\"id\": 2, \"name\": \"Nồi chiên không dầu 5L\", \"price\": 1490000.0, \"...\": \"...\"}, {\"id\": 12, \"name\": \"Đèn bàn LED chống cận\", \"price\": 420000.0, \"...\": \"...\"}, {\"id\": 3, \"name\": \"Bộ dao inox 5 món\", \"price\": 359000.0, \"...\": \"...\"}, {\"id\": 8, \"name\": \"Mật ong rừng 500ml\", \"price\": 250000.0, \"...\": \"...\"}, {\"id\": 7, \"name\": \"Hạt điều rang muối 500g\", \"price\": 210000.0, \"...\": \"...\"}, {\"id\": 1, \"name\": \"Bình giữ nhiệt 500ml\", \"price\": 189000.0, \"...\": \"...\"}, {\"id\": 5, \"name\": \"Cà phê rang xay 500g\", \"price\": 165000.0, \"...\": \"...\"}, {\"id\": 4, \"name\": \"Hộp cơm thuỷ tinh 3 ngăn\", \"price\": 149000.0, \"...\": \"...\"}], \"page\": 1, \"pageSize\": 8, \"totalCount\": 12, \"totalPages\": 2}",
   "info": "Tìm thấy 12 sản phẩm · Trang 1 / 2",
   "titles": [
    "Nồi chiên không dầu 5L",
    "Đèn bàn LED chống cận",
    "Bộ dao inox 5 món",
    "Mật ong rừng 500ml",
    "Hạt điều rang muối 500g",
    "Bình giữ nhiệt 500ml",
    "Cà phê rang xay 500g",
    "Hộp cơm thuỷ tinh 3 ngăn"
   ]
  },
  {
   "label": "Bấm Forward",
   "url": "/products?sort=-price&page=2",
   "req": "GET /api/products?sort=-price&page=2&pageSize=8",
   "status": 200,
   "body": "{\"items\": [{\"id\": 6, \"name\": \"Trà ô long 200g\", \"price\": 120000.0, \"...\": \"...\"}, {\"id\": 10, \"name\": \"Sổ tay A5 bìa da\", \"price\": 85000.0, \"...\": \"...\"}, {\"id\": 11, \"name\": \"Giấy A4 70gsm (ram 500 tờ)\", \"price\": 75000.0, \"...\": \"...\"}, {\"id\": 9, \"name\": \"Bút bi CodeGym (hộp 20 cây)\", \"price\": 60000.0, \"...\": \"...\"}], \"page\": 2, \"pageSize\": 8, \"totalCount\": 12, \"totalPages\": 2}",
   "info": "Tìm thấy 12 sản phẩm · Trang 2 / 2",
   "titles": [
    "Trà ô long 200g",
    "Sổ tay A5 bìa da",
    "Giấy A4 70gsm (ram 500 tờ)",
    "Bút bi CodeGym (hộp 20 cây)"
   ]
  },
  {
   "label": "Giá từ 100000",
   "url": "/products?sort=-price&minPrice=100000",
   "req": "GET /api/products?minPrice=100000&sort=-price&page=1&pageSize=8",
   "status": 200,
   "body": "{\"items\": [{\"id\": 2, \"name\": \"Nồi chiên không dầu 5L\", \"price\": 1490000.0, \"...\": \"...\"}, {\"id\": 12, \"name\": \"Đèn bàn LED chống cận\", \"price\": 420000.0, \"...\": \"...\"}, {\"id\": 3, \"name\": \"Bộ dao inox 5 món\", \"price\": 359000.0, \"...\": \"...\"}, {\"id\": 8, \"name\": \"Mật ong rừng 500ml\", \"price\": 250000.0, \"...\": \"...\"}, {\"id\": 7, \"name\": \"Hạt điều rang muối 500g\", \"price\": 210000.0, \"...\": \"...\"}, {\"id\": 1, \"name\": \"Bình giữ nhiệt 500ml\", \"price\": 189000.0, \"...\": \"...\"}, {\"id\": 5, \"name\": \"Cà phê rang xay 500g\", \"price\": 165000.0, \"...\": \"...\"}, {\"id\": 4, \"name\": \"Hộp cơm thuỷ tinh 3 ngăn\", \"price\": 149000.0, \"...\": \"...\"}], \"page\": 1, \"pageSize\": 8, \"totalCount\": 9, \"totalPages\": 2}",
   "info": "Tìm thấy 9 sản phẩm · Trang 1 / 2",
   "titles": [
    "Nồi chiên không dầu 5L",
    "Đèn bàn LED chống cận",
    "Bộ dao inox 5 món",
    "Mật ong rừng 500ml",
    "Hạt điều rang muối 500g",
    "Bình giữ nhiệt 500ml",
    "Cà phê rang xay 500g",
    "Hộp cơm thuỷ tinh 3 ngăn"
   ]
  }
 ]
};

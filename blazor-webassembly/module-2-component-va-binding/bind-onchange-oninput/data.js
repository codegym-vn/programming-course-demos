// Du lieu that: 12 san pham cua SampleData.Products va ket qua go tren trang /products
// (@bind:event="oninput", Contains + OrdinalIgnoreCase), do bang Playwright 28/12/2026.
window.BLZ_DATA = {
  products: [
    ["Bình giữ nhiệt 500ml", "Đồ gia dụng"], ["Nồi chiên không dầu 5L", "Đồ gia dụng"],
    ["Bộ dao inox 5 món", "Đồ gia dụng"], ["Hộp cơm thuỷ tinh 3 ngăn", "Đồ gia dụng"],
    ["Cà phê rang xay 500g", "Thực phẩm"], ["Trà ô long 200g", "Thực phẩm"],
    ["Hạt điều rang muối 500g", "Thực phẩm"], ["Mật ong rừng 500ml", "Thực phẩm"],
    ["Bút bi CodeGym (hộp 20 cây)", "Văn phòng phẩm"], ["Sổ tay A5 bìa da", "Văn phòng phẩm"],
    ["Giấy A4 70gsm (ram 500 tờ)", "Văn phòng phẩm"], ["Đèn bàn LED chống cận", "Văn phòng phẩm"]
  ],
  measured: { "c": 5, "cà": 1, "cà ": 1, "cà p": 1, "cà ph": 1, "cà phê": 1, "ca phe": 0 },
  bindDemo: "Trang /bind-demo: gõ trà vào ô onchange, keywordChange vẫn là \"\"; bấm Tab thì thành \"trà\"."
};

// Du lieu that: san pham tu GET /api/products, thong bao tu Products.razor,
// hanh vi ro ri OnChange do tren may soan bai (28/12/2026).
window.BLZ_DATA = {
  products: [
    { id: 5, name: "Cà phê rang xay 500g", price: 165000, stock: 60, cat: "Thực phẩm" },
    { id: 9, name: "Bút bi CodeGym (hộp 20 cây)", price: 60000, stock: 100, cat: "Văn phòng phẩm" },
    { id: 8, name: "Mật ong rừng 500ml", price: 250000, stock: 5, cat: "Thực phẩm" },
    { id: 4, name: "Hộp cơm thuỷ tinh 3 ngăn", price: 149000, stock: 0, cat: "Đồ gia dụng" }
  ],
  msgAdded: "Đã thêm {name} vào giỏ.",
  msgStock: "{name} chỉ còn {stock}, không thêm được nữa.",
  storageKey: "codegym-mart-cart",
  leakNote: "Đo thật: vào /cart 3 lần rồi rời trang mà không huỷ đăng ký, bấm thêm 1 sản phẩm thì console in 3 dòng \"CartPage ve lai\" từ 3 component đã huỷ, không có exception."
};

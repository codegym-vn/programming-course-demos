// Du lieu that, chay tren may soan bai 28/12/2026 (.NET 10.0.401).
// Cong that luc chay: API 5181, web 5191; trang ghi theo quy uoc khoa 5080/5173.
window.BLZ_DATA = {
  framework: ["blazor.webassembly.w3qd1tpl0e.js", "dotnet.rz6rpr38dd.js",
    "dotnet.native.rw4kynp763.wasm", "dotnet.runtime.v06hirbjsv.js",
    "icudt.oh1zvcfom8.dat", "CodeGymMart.Web.y7sv01aty2.wasm"],
  publishSize: "khoảng 9,1 MB, nén brotli còn khoảng 2,7 MB (dự án rỗng, trên máy soạn bài)",
  request: "GET http://localhost:5080/api/products?pageSize=2\nOrigin: http://localhost:5173",
  responseHead: "HTTP/1.1 200 OK\nContent-Type: application/json; charset=utf-8\nAccess-Control-Allow-Origin: http://localhost:5173\nVary: Origin",
  responseBody: '{"items":[{"id":1,"sku":"GD-001","name":"Bình giữ nhiệt 500ml","price":189000.0,"stock":40,"isActive":true,"categoryId":1,"categoryName":"Đồ gia dụng","version":0},{"id":2,"sku":"GD-002","name":"Nồi chiên không dầu 5L","price":1490000.0,"stock":12,"isActive":true,"categoryId":1,"categoryName":"Đồ gia dụng","version":0}],"page":1,"pageSize":2,"totalCount":12,"totalPages":6}',
  shown: [["Bình giữ nhiệt 500ml", "189.000 đ"], ["Nồi chiên không dầu 5L", "1.490.000 đ"]]
};

// Du lieu lay tu lan chay that (CodeGymMart.Web, .NET 10, 28/12/2026).
window.BLZ_DATA = {
  model: [
    "public class CheckoutModel",
    "{",
    "    [Required(ErrorMessage = \"Hãy nhập họ tên người nhận.\")]",
    "    [StringLength(100, MinimumLength = 2,",
    "        ErrorMessage = \"Họ tên từ 2 đến 100 ký tự.\")]",
    "    public string FullName { get; set; } = \"\";",
    "",
    "    [Required(ErrorMessage = \"Hãy nhập số điện thoại.\")]",
    "    [RegularExpression(@\"^0\\d{9}$\",",
    "        ErrorMessage = \"Số điện thoại gồm 10 chữ số, bắt đầu bằng 0.\")]",
    "    public string Phone { get; set; } = \"\";",
    "",
    "    [Required(ErrorMessage = \"Hãy chọn tỉnh/thành.\")]",
    "    public string? Province { get; set; }",
    "",
    "    [Required(ErrorMessage = \"Hãy nhập địa chỉ.\")]",
    "    [StringLength(200, MinimumLength = 10,",
    "        ErrorMessage = \"Địa chỉ từ 10 đến 200 ký tự.\")]",
    "    public string Address { get; set; } = \"\";",
    "",
    "    [StringLength(300, ErrorMessage = \"Ghi chú tối đa 300 ký tự.\")]",
    "    public string? Note { get; set; }",
    "}"
  ],
  // dong (0-based) cua tung luat trong model
  rules: {
    FullName: [{ kind: "required", line: 2, msg: "Hãy nhập họ tên người nhận." },
               { kind: "len", min: 2, max: 100, line: 3, msg: "Họ tên từ 2 đến 100 ký tự." }],
    Phone: [{ kind: "required", line: 7, msg: "Hãy nhập số điện thoại." },
            { kind: "regex", re: "^0\\d{9}$", line: 8, msg: "Số điện thoại gồm 10 chữ số, bắt đầu bằng 0." }],
    Province: [{ kind: "required", line: 12, msg: "Hãy chọn tỉnh/thành." }],
    Address: [{ kind: "required", line: 15, msg: "Hãy nhập địa chỉ." },
              { kind: "len", min: 10, max: 200, line: 16, msg: "Địa chỉ từ 10 đến 200 ký tự." }],
    Note: [{ kind: "len", min: 0, max: 300, line: 20, msg: "Ghi chú tối đa 300 ký tự." }]
  },
  // Request that khi form hop le (gio: Ca phe x2, But bi x3, Mat ong x1)
  requestBody: "{\"items\":[{\"productId\":5,\"quantity\":2},{\"productId\":9,\"quantity\":3},{\"productId\":8,\"quantity\":1}]}",
  response201: "201 Created  {\"id\":9,\"userId\":1,\"status\":\"Pending\",\"total\":760000.0, ...}  (rút gọn)"
};

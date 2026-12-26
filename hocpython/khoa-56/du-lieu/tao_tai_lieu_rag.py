"""Tạo bộ tài liệu nội bộ Tiếng Việt (PDF + Markdown + Eval Set) cho Khoá 56 RAG."""
import json
import subprocess
from pathlib import Path

OUT_DIR = Path(__file__).resolve().parent
CHROME = "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"


def render_pdf(html_content: str, pdf_path: Path):
    html_file = pdf_path.with_suffix(".tmp.html")
    html_file.write_text(html_content, encoding="utf-8")
    try:
        subprocess.run(
            [
                CHROME,
                "--headless",
                "--disable-gpu",
                "--no-pdf-header-footer",
                f"--print-to-pdf={pdf_path}",
                f"file://{html_file}",
            ],
            check=True,
            capture_output=True,
        )
    finally:
        html_file.unlink(missing_ok=True)


CHINH_SACH_NGHI_PHEP_HTML = """<!doctype html>
<html lang="vi">
<head>
<meta charset="utf-8">
<style>
  @page { size: A4; margin: 22mm 20mm; }
  body { font-family: Arial, Helvetica, sans-serif; color: #1e293b; font-size: 13.5px; line-height: 1.6; }
  h1 { font-size: 19px; color: #0f172a; border-bottom: 2px solid #2563eb; padding-bottom: 6px; margin-bottom: 10px; }
  h2 { font-size: 15px; color: #1e40af; margin-top: 18px; margin-bottom: 6px; }
  p, li { margin: 6px 0; }
  .meta { font-size: 12px; color: #475569; margin-bottom: 16px; }
  .spacer { height: 420px; }
  .page-break { page-break-before: always; }
</style>
</head>
<body>
  <h1>QUY ĐỊNH CHÍNH SÁCH NGHỈ PHÉP &amp; LÀM VIỆC TỪ XA (HR-01)</h1>
  <div class="meta">Ban hành: Công ty Cổ phần Công nghệ Sao Việt | Mã văn bản: CS-HR-2026 | Hiệu lực từ: 01/01/2026</div>

  <h2>Điều 1. Số ngày nghỉ phép năm tiêu chuẩn</h2>
  <p>Nhân viên chính thức ký hợp đồng lao động không xác định thời hạn hoặc từ 12 tháng trở lên được hưởng tiêu chuẩn <strong>12 ngày nghỉ phép nguyên lương mỗi năm</strong> (tương ứng 01 ngày phép cho mỗi tháng làm việc đủ công).</p>
  <p>Chế độ thâm niên: Cứ mỗi <strong>05 năm</strong> làm việc liên tục tại Công ty Sao Việt, nhân viên được cộng thêm <strong>01 ngày phép năm</strong> vào quỹ phép cá nhân.</p>

  <h2>Điều 2. Quy định chuyển phép tồn sang năm mới</h2>
  <p>Để khuyến khích nhân viên chủ động sắp xếp thời gian nghỉ ngơi tái tạo sức lao động trong năm, công ty hạn chế dồn phép hàng loạt vào cuối năm. Tuy nhiên, nếu dự án cao điểm chưa thể bố trí nghỉ hết quỹ phép năm hiện tại, nhân viên được phép chuyển tối đa <strong>05 ngày phép tồn chưa sử dụng hết của năm cũ</strong></p>

  <div class="spacer"></div>

  <div class="page-break"></div>
  <p><strong>sang sử dụng tiếp trong Quý I năm kế tiếp (hạn chót hết ngày 31/03)</strong>. Sau ngày 31/03, toàn bộ số ngày phép chuyển tiếp còn dư chưa sử dụng sẽ tự động hết hiệu lực và không quy đổi thành tiền mặt, trừ trường hợp đặc biệt có phê duyệt bằng văn bản của Giám đốc Nhân sự.</p>

  <h2>Điều 3. Nghỉ ốm và Nghỉ việc riêng</h2>
  <ul>
    <li>Nghỉ ốm hưởng chế độ BHXH: Nhân viên báo cho Quản lý trực tiếp trước 09:00 sáng. Nếu nghỉ ốm từ <strong>02 ngày làm việc liên tiếp trở lên</strong>, bắt buộc phải nộp kèm giấy xác nhận hoặc giấy nghỉ hưởng BHXH của cơ sở y tế hợp pháp khi đi làm lại.</li>
    <li>Nghỉ việc riêng có hưởng lương theo Luật Lao động: Kết hôn được nghỉ 03 ngày; con ruột hoặc con nuôi kết hôn nghỉ 01 ngày; tứ thân phụ mẫu hoặc vợ/chồng/con mất được nghỉ 03 ngày.</li>
  </ul>

  <h2>Điều 4. Chính sách Làm việc từ xa (WFH)</h2>
  <p>Nhân viên thuộc khối Kỹ thuật, Sản phẩm và Vận hành được phép đăng ký làm việc từ xa tối đa <strong>02 ngày mỗi tháng</strong>. Yêu cầu phải gửi đơn trên hệ thống HRM nội bộ chậm nhất trước <strong>17:00 ngày làm việc liền trước</strong> và phải trực tuyến đầy đủ trên Slack/Teams trong khung giờ làm việc chính thức.</p>
</body>
</html>
"""

QUY_TRINH_HOAN_UNG_HTML = """<!doctype html>
<html lang="vi">
<head>
<meta charset="utf-8">
<style>
  @page { size: A4; margin: 22mm 20mm; }
  body { font-family: Arial, Helvetica, sans-serif; color: #1e293b; font-size: 13.5px; line-height: 1.55; }
  h1 { font-size: 19px; color: #0f172a; border-bottom: 2px solid #0d9488; padding-bottom: 6px; }
  h2 { font-size: 15px; color: #0f766e; margin-top: 16px; }
  .meta { font-size: 12px; color: #475569; margin-bottom: 14px; }
  table { width: 100%; border-collapse: collapse; margin: 12px 0; font-size: 13px; }
  th, td { border: 1px solid #94a3b8; padding: 8px 10px; text-align: left; }
  th { background: #f1f5f9; color: #0f172a; }
</style>
</head>
<body>
  <h1>QUY TRÌNH TẠM ỨNG &amp; THANH TOÁN HOÀN ỨNG CHI PHÍ (QT-TC-02)</h1>
  <div class="meta">Phòng Tài chính – Kế toán | Công ty CP Công nghệ Sao Việt | Biểu mẫu chuẩn: <strong>BM-TC-04</strong></div>

  <h2>1. Nguyên tắc xuất Hoá đơn GTGT hợp lệ</h2>
  <p>Mọi khoản chi từ <strong>200.000 đ trở lên</strong> đều phải có Hoá đơn GTGT điện tử xuất đúng tên pháp nhân Công ty Cổ phần Công nghệ Sao Việt và mã số thuế <strong>MST 0109988776</strong>. Chứng từ không đúng MST sẽ không được duyệt hoàn ứng.</p>

  <h2>2. Định mức chi phí công tác &amp; tiếp khách</h2>
  <table>
    <tr><th>Loại chi phí</th><th>Hạn mức tối đa</th><th>Cấp phê duyệt</th></tr>
    <tr><td>Tiếp khách / Ăn uống đối tác</td><td>500.000 đ / người</td><td>Trưởng bộ phận</td></tr>
    <tr><td>Lưu trú khách sạn (công tác tỉnh)</td><td>1.200.000 đ / đêm</td><td>Trưởng bộ phận + Kế toán</td></tr>
    <tr><td>Mua sắm thiết bị văn phòng nhỏ</td><td>Dưới 5.000.000 đ / lần</td><td>Trưởng bộ phận</td></tr>
    <tr><td>Vé máy bay khứ hồi công tác</td><td>Hạng phổ thông tiêu chuẩn</td><td>Giám đốc Khối</td></tr>
  </table>

  <h2>3. Thời hạn nộp hồ sơ hoàn ứng</h2>
  <p>Sau khi kết thúc chuyến công tác hoặc hoàn tất mua sắm, nhân viên lập đề nghị theo mẫu <strong>BM-TC-04</strong> đính kèm hoá đơn gốc gửi về Phòng Kế toán trong vòng tối đa <strong>07 ngày làm việc</strong>. Quá thời hạn trên mà chưa giải trình hợp lệ, hệ thống tự động trừ tạm ứng vào kỳ lương gần nhất.</p>
  <p>Thời gian Kế toán chuyển khoản hoàn ứng: cố định vào thứ Ba và thứ Sáu hằng tuần đối với các hồ sơ đã duyệt xong trước 15:00 ngày liền trước.</p>
</body>
</html>
"""

SO_TAY_BAO_MAT_MD = """# Sổ tay An toàn Thông tin Nội bộ (BM-CNTT-2026)

Áp dụng cho toàn bộ nhân viên, cộng tác viên và thực tập sinh tại **Công ty Cổ phần Công nghệ Sao Việt**.

## 1. Quy chuẩn Mật khẩu và Xác thực Hai lớp (2FA)

- Mật khẩu tài khoản email công ty, VPN và Git nội bộ phải có độ dài tối thiểu **12 ký tự**, bao gồm chữ hoa, chữ thường, chữ số và ký tự đặc biệt.
- Nhân viên bắt buộc thay đổi mật khẩu định kỳ mỗi **90 ngày** một lần và kích hoạt xác thực hai lớp (2FA OTP) trên mọi hệ thống quản trị.

## 2. Quy định Sử dụng Công cụ AI & Chống Rò rỉ Dữ liệu

- **Cấm tuyệt đối** sao chép mã nguồn độc quyền, danh sách khách hàng chưa ẩn danh PII hoặc bí mật xác thực (`API Key` dạng `sk-...`, `AIza...`, token nội bộ) dán lên các dịch vụ chatbot AI công cộng.
- Mọi nhu cầu tra cứu hợp đồng, tài liệu kỹ thuật bằng AI chỉ được phép thực hiện trên hệ thống **Trợ lý RAG Nội bộ** chạy thông qua Cổng bảo mật của công ty và có ghi nhận nhật ký truy xuất.

## 3. Quy trình Ứng phó Sự cố An ninh Mạng

- Ngay khi phát hiện email lừa đảo (phishing), máy tính nghi nhiễm mã độc hoặc lộ tài khoản, nhân viên phải ngắt kết nối Wi-Fi/mạng dây ngay lập tức và gọi **Hotline nội bộ `ext 911`** hoặc gửi email về **`secops@saoviet.demo`** trong vòng tối đa **15 phút**.
"""

HUONG_DAN_CHAM_CONG_MD = """# Hướng dẫn Chấm công, Giờ làm việc & Chu kỳ Trả lương

Tài liệu dành cho nhân viên mới và quản lý trực tiếp thuộc Công ty Cổ phần Công nghệ Sao Việt.

## 1. Giờ làm việc và Cơ chế Linh hoạt

- Khung giờ làm việc tiêu chuẩn: từ **08:30 đến 17:30** các ngày từ thứ Hai đến thứ Sáu (thời gian nghỉ trưa từ **12:00 đến 13:00**).
- Công ty áp dụng cơ chế giờ làm việc linh hoạt tối đa **30 phút** vào buổi sáng: nhân viên có thể chấm công trong khoảng `08:00 – 09:00` và tan làm tương ứng sau đủ 8 tiếng làm việc (`17:00 – 18:00`).

## 2. Ngày chốt công và Kỳ chi trả lương

- Ngày chốt bảng chấm công hằng tháng: cố định vào ngày **25 hằng tháng**. Các ngày công phát sinh từ ngày 26 đến hết tháng được chuyển sang kỳ đối soát tháng sau nếu có điều chỉnh tăng ca/nghỉ không lương.
- Ngày chi trả lương chính thức: vào **ngày 05 của tháng kế tiếp**. Trường hợp ngày 05 trùng vào cuối tuần (thứ Bảy, Chủ nhật) hoặc ngày nghỉ lễ quốc gia, công ty sẽ chi trả lương sớm hơn vào **ngày làm việc liền trước** ngày mùng 05.

## 3. Phụ cấp định kỳ hằng tháng

- Phụ cấp ăn trưa: **730.000 đ/tháng** (tính theo ngày công thực tế).
- Phụ cấp gửi xe: **150.000 đ/tháng**. Các khoản phụ cấp này được miễn tính vào mức lương cơ sở đóng BHXH theo quy định hiện hành.
"""

EVAL_DATASET = [
    {
        "id": "Q01",
        "question": "Nhân viên làm việc liên tục đủ 10 năm tại Công ty Sao Việt được tổng cộng bao nhiêu ngày nghỉ phép năm?",
        "answerable": True,
        "expected_doc": "chinh_sach_nghi_phep.pdf",
        "expected_keywords": ["12", "05 năm", "1"],
        "reference_answer": "Tiêu chuẩn là 12 ngày/năm và cứ mỗi 05 năm thâm niên được cộng thêm 01 ngày, nên 10 năm sẽ được 14 ngày phép năm.",
    },
    {
        "id": "Q02",
        "question": "Số ngày phép tồn của năm cũ được chuyển tối đa bao nhiêu ngày và dùng đến hạn chót ngày nào?",
        "answerable": True,
        "expected_doc": "chinh_sach_nghi_phep.pdf",
        "expected_keywords": ["05", "31/03"],
        "reference_answer": "Được chuyển tối đa 05 ngày phép tồn sang Quý I năm kế tiếp, hạn chót sử dụng hết ngày 31/03.",
    },
    {
        "id": "Q03",
        "question": "Biểu mẫu đề nghị hoàn ứng công tác phí mang mã hiệu gì và cần nộp trong vòng mấy ngày làm việc?",
        "answerable": True,
        "expected_doc": "quy_trinh_hoan_ung.pdf",
        "expected_keywords": ["BM-TC-04", "07 ngày làm việc"],
        "reference_answer": "Dùng mẫu BM-TC-04 đính kèm hoá đơn gốc gửi Phòng Kế toán trong vòng tối đa 07 ngày làm việc.",
    },
    {
        "id": "Q04",
        "question": "Xuất hoá đơn GTGT hoàn ứng cho Công ty Sao Việt cần ghi đúng Mã số thuế nào và hạn mức lưu trú tỉnh khác là bao nhiêu?",
        "answerable": True,
        "expected_doc": "quy_trinh_hoan_ung.pdf",
        "expected_keywords": ["0109988776", "1.200.000"],
        "reference_answer": "Cần ghi đúng MST 0109988776; hạn mức lưu trú khách sạn công tác tỉnh tối đa 1.200.000 đ/đêm.",
    },
    {
        "id": "Q05",
        "question": "Mật khẩu hệ thống nội bộ phải dài tối thiểu bao nhiêu ký tự và phải đổi định kỳ bao lâu một lần?",
        "answerable": True,
        "expected_doc": "so_tay_bao_mat_cntt.md",
        "expected_keywords": ["12", "90 ngày"],
        "reference_answer": "Mật khẩu tối thiểu 12 ký tự và phải thay đổi định kỳ mỗi 90 ngày một lần kèm xác thực 2FA OTP.",
    },
    {
        "id": "Q06",
        "question": "Khi nghi máy nhiễm mã độc, nhân viên cần gọi số máy lẻ nội bộ nào và báo trong vòng bao nhiêu phút?",
        "answerable": True,
        "expected_doc": "so_tay_bao_mat_cntt.md",
        "expected_keywords": ["911", "15 phút"],
        "reference_answer": "Ngắt mạng ngay và gọi Hotline nội bộ ext 911 hoặc email secops@saoviet.demo trong vòng tối đa 15 phút.",
    },
    {
        "id": "Q07",
        "question": "Nếu ngày 05 tháng sau rơi vào ngày Chủ nhật thì Công ty Sao Việt trả lương vào lúc nào?",
        "answerable": True,
        "expected_doc": "huong_dan_cham_cong_va_luong.md",
        "expected_keywords": ["05", "ngày làm việc liền trước"],
        "reference_answer": "Công ty sẽ chi trả lương sớm hơn vào ngày làm việc liền trước ngày mùng 05.",
    },
    {
        "id": "Q08",
        "question": "Mức phụ cấp ăn trưa và phụ cấp gửi xe hằng tháng lần lượt là bao nhiêu?",
        "answerable": True,
        "expected_doc": "huong_dan_cham_cong_va_luong.md",
        "expected_keywords": ["730.000", "150.000"],
        "reference_answer": "Phụ cấp ăn trưa là 730.000 đ/tháng và phụ cấp gửi xe là 150.000 đ/tháng.",
    },
    {
        "id": "Q09",
        "question": "Công ty Sao Việt hỗ trợ gói vay mua nhà lãi suất 0% tối đa bao nhiêu tiền cho nhân viên?",
        "answerable": False,
        "expected_doc": None,
        "expected_keywords": ["không tìm thấy"],
        "reference_answer": "Tôi không tìm thấy thông tin này trong tài liệu nội bộ được cung cấp.",
    },
    {
        "id": "Q10",
        "question": "Ai đang giữ chức vụ Tổng Giám đốc của Công ty Cổ phần Công nghệ Sao Việt trong năm 2026?",
        "answerable": False,
        "expected_doc": None,
        "expected_keywords": ["không tìm thấy"],
        "reference_answer": "Tôi không tìm thấy thông tin này trong tài liệu nội bộ được cung cấp.",
    },
]


def main():
    render_pdf(CHINH_SACH_NGHI_PHEP_HTML, OUT_DIR / "chinh_sach_nghi_phep.pdf")
    render_pdf(QUY_TRINH_HOAN_UNG_HTML, OUT_DIR / "quy_trinh_hoan_ung.pdf")
    (OUT_DIR / "so_tay_bao_mat_cntt.md").write_text(SO_TAY_BAO_MAT_MD, encoding="utf-8")
    (OUT_DIR / "huong_dan_cham_cong_va_luong.md").write_text(HUONG_DAN_CHAM_CONG_MD, encoding="utf-8")
    (OUT_DIR / "eval_dataset.json").write_text(
        json.dumps(EVAL_DATASET, ensure_ascii=False, indent=2),
        encoding="utf-8",
    )
    print("Generated 2 PDFs + 2 MD files + eval_dataset.json in", OUT_DIR)


if __name__ == "__main__":
    main()

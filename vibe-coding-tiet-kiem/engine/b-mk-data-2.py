import json, pathlib
D = pathlib.Path('/Users/tuananhcan/Downloads/programming-course-demos/vibe-coding-tiet-kiem/engine/data')
def L(t, ok, why): return {'t': t, 'ok': ok, 'why': why}
tab1 = [
 L('# Quy tắc cho AI – CodeGym Booking', True, 'Tiêu đề ngắn, giữ.'),
 L('Dự án bắt đầu từ tháng 3, ban đầu tôi định làm bằng Python nhưng sau đổi sang JavaScript vì...', False, 'Lịch sử dự án: AI không cần để làm việc hôm nay.'),
 L('Chạy app: npx serve . rồi mở địa chỉ hiện ra', True, 'Lệnh chạy: AI cần để tự kiểm tra.'),
 L('Kiểm tra: mở index.html, đặt thử 2 lịch trùng giờ, phải báo lỗi', True, 'Cách kiểm tra ngắn, dùng ở mọi việc.'),
 L('Hãy luôn viết code thật sạch, đẹp, chuyên nghiệp và tối ưu nhất có thể.', False, 'Lời dặn chung chung: không đổi được hành vi, vẫn tốn token mỗi lượt.'),
 L('Thư mục: index.html (giao diện), app.js (logic), style.css, data/du-lieu-mau.js', True, 'Cấu trúc thư mục vài dòng: AI khỏi phải tự dò.'),
 L('Không đọc logs/ và thu-nghiem-cu/', True, 'Điều cấm quan trọng: chặn AI đọc file lớn, file rác.'),
 L('Dưới đây là toàn bộ tài liệu của thư viện ngày giờ (dán 120 dòng)...', False, 'Chép tài liệu: nên đưa đường link khi cần, không nạp vào mọi lượt.'),
 L('Giờ làm việc: 8:00–17:00, mỗi lịch 30 hoặc 60 phút, không đặt trùng giờ', True, 'Quy tắc nghiệp vụ cốt lõi, ngắn.'),
 L('Ngày 12/4 sửa lỗi nút Đặt lịch bị lệch, ngày 15/4 đổi font, ngày 20/4...', False, 'Nhật ký sửa đổi: để ở Git hoặc tệp tiến độ, không ở file quy tắc.'),
 L('Viết chữ giao diện bằng tiếng Việt có dấu', True, 'Quy ước chính, một dòng.'),
 L('Nhớ là AI phải hiểu tôi muốn gì, đừng làm tôi phải nói lại nhiều lần nhé!!!', False, 'Lời than phiền, không phải quy tắc.'),
 L('Sửa xong: tóm tắt file đã sửa trong 3 dòng, không in lại cả file', True, 'Giảm token ra ở mọi lượt.'),
 L('Quy tắc đặt tên biến: (dán 40 dòng ví dụ tên biến)', False, 'Quá dài: một dòng "tên hàm tiếng Việt không dấu, kiểu camelCase" là đủ.'),
 L('Đặt tên hàm tiếng Việt không dấu, kiểu camelCase (vd: kiemTraTrungLich)', True, 'Quy ước gọn thay cho 40 dòng ví dụ.'),
 L('Nếu cần, có thể tham khảo thêm các file khác trong dự án.', False, 'Mời AI đọc thêm: ngược với mục tiêu gọn ngữ cảnh.'),
]
tab2 = [
 L('App: trang sự kiện "CodeGym Open Day" + form đăng ký', True, 'Một dòng nói app làm gì.'),
 L('Người dùng: phụ huynh và học sinh lớp 10–12', True, 'Đối tượng: giúp AI chọn giọng văn, giao diện.'),
 L('Form có 4 trường: họ tên, số điện thoại, email, buổi muốn dự', True, 'Thông tin cốt lõi của tính năng chính.'),
 L('Tôi là chị Thư, làm marketing ở CodeGym được 5 năm, trước đó tôi làm...', False, 'Giới thiệu bản thân: không giúp AI làm việc.'),
 L('Màu chủ đạo: xanh dương #1d4ed8, chữ trắng trên nút', True, 'Quy ước giao diện ngắn.'),
 L('Đây là toàn bộ kịch bản sự kiện năm ngoái (dán 2 trang)...', False, 'Tài liệu dài: dán vào đúng lượt cần, hoặc bỏ.'),
 L('Không đổi bố cục phần đầu trang khi sửa các phần khác', True, 'Điều cấm giúp tránh sửa lan.'),
 L('Làm sao cho trang thật bắt mắt, hiện đại, viral nhé', False, 'Lời dặn chung chung, không đo được.'),
 L('Sửa xong chỉ cần nói phần nào đã đổi', True, 'Giảm phần trả lời dài.'),
 L('Tuần trước tôi đã thử 3 mẫu khác nhưng không thích vì...', False, 'Lịch sử thử nghiệm, không cần.'),
]
d = {'title': 'Cắt gọn file quy tắc: chọn dòng nên giữ', 'height': 1000,
 'hint': 'File quy tắc được nạp vào mọi lượt. Bấm chọn những dòng nên GIỮ, rồi bấm "Chấm".',
 'pick_label': 'File quy tắc sau khi cắt', 'unit': 'token mỗi lượt', 'tok_per_line': 25,
 'tabs': [
  {'name': 'AGENTS.md của Đạt', 'intro': 'Trích 16 dòng tiêu biểu từ file quy tắc khoảng 300 dòng của CodeGym Booking.', 'file': 'AGENTS.md', 'lines': tab1,
   'result': 'File còn 9 dòng. Với 300 dòng gốc, cắt theo cách này còn khoảng 40 dòng.'},
  {'name': 'Hướng dẫn dự án của chị Thư', 'intro': 'Phần hướng dẫn dự án (Instructions) chị Thư nhập trong trình dựng app trên web.', 'file': 'Hướng dẫn dự án', 'lines': tab2,
   'result': 'Còn 6 dòng: đủ để AI hiểu app mà không đọc chuyện cũ.'}],
 'foot': 'Dữ liệu trong trang là giả định; số token ước lượng thô, khoảng 25 token mỗi dòng.'}
(D / 'b-cat-file-quy-tac.json').write_text(json.dumps(d, ensure_ascii=False, indent=1), encoding='utf-8')

p1 = [
 L('Bước 1. Đọc app.js, tìm hàm kiemTraTrungLich() và chỗ gọi hàm này khi bấm Đặt lịch.', False, 'Bước này ổn: chỉ đọc đúng hàm liên quan.'),
 L('Bước 2. Đọc toàn bộ thư mục dự án, kể cả logs/ và thu-nghiem-cu/, để hiểu bối cảnh.', True, 'Sai hướng, tốn token: log và thư mục thử nghiệm cũ không liên quan đến lỗi trùng giờ. Sửa: "Chỉ đọc app.js và data/du-lieu-mau.js".'),
 L('Bước 3. Sửa điều kiện so sánh: hai lịch trùng khi giờ bắt đầu lịch này nhỏ hơn giờ kết thúc lịch kia và ngược lại.', False, 'Bước này ổn: sửa đúng nguyên nhân, đúng chỗ.'),
 L('Bước 4. Viết lại toàn bộ app.js theo cấu trúc mới cho gọn hơn.', True, 'Sai hướng, tốn token: viết lại 1.500 dòng cho một lỗi nhỏ, dễ sinh lỗi mới. Sửa: bỏ bước này, tách file để một việc riêng.'),
 L('Bước 5. Thêm thông báo "Khung giờ này đã có lịch" khi phát hiện trùng.', False, 'Bước này ổn: nằm trong tiêu chí xong.'),
 L('Bước 6. Kiểm tra: đặt 9:00–10:00 rồi 9:30–10:30 phải báo trùng; 10:00–11:00 phải đặt được.', False, 'Bước này ổn: cách kiểm tra cụ thể, có cả trường hợp biên.'),
]
p2 = [
 L('Bước 1. Thêm trường "Mã giới thiệu" (không bắt buộc) vào form đăng ký.', False, 'Bước này ổn: đúng việc được giao.'),
 L('Bước 2. Thiết kế lại toàn bộ trang sự kiện với bố cục mới cho đồng bộ.', True, 'Sai hướng, tốn credit: việc là thêm một trường, không phải làm lại trang. Sửa: "Không đổi các phần khác của trang".'),
 L('Bước 3. Lưu mã giới thiệu cùng các thông tin đăng ký khác.', False, 'Bước này ổn: cần để tính năng chạy.'),
 L('Bước 4. Tạo thêm trang quản trị để xem danh sách mã giới thiệu.', True, 'Thêm việc ngoài phạm vi: chị Thư chưa yêu cầu. Sửa: bỏ, để việc sau nếu cần.'),
 L('Bước 5. Kiểm tra: gửi form có mã và không có mã đều thành công.', False, 'Bước này ổn: cách kiểm tra rõ ràng.'),
]
d2 = {'title': 'Duyệt kế hoạch của AI: tìm bước sai hướng', 'height': 900,
 'hint': 'AI lập kế hoạch trước khi sửa. Bấm chọn những bước SAI HƯỚNG hoặc tốn token không cần, rồi bấm "Chấm".',
 'pick_label': 'Các bước bạn sẽ yêu cầu AI sửa trước khi làm', 'unit': 'token', 'tok_per_line': 20,
 'tabs': [
  {'name': 'Đạt: lỗi trùng giờ', 'intro': 'Kế hoạch mẫu AI đề xuất cho việc "sửa lỗi đặt lịch trùng giờ" ở CodeGym Booking.', 'file': 'Kế hoạch (câu trả lời mẫu)', 'lines': p1,
   'result': 'Sửa hai bước này bằng một câu trong lúc duyệt rẻ hơn nhiều so với để AI đọc cả log và viết lại 1.500 dòng.'},
  {'name': 'Chị Thư: thêm mã giới thiệu', 'intro': 'Kế hoạch mẫu cho việc thêm trường "Mã giới thiệu" vào form đăng ký sự kiện.', 'file': 'Kế hoạch (câu trả lời mẫu)', 'lines': p2,
   'result': 'Bỏ hai bước ngoài phạm vi trước khi duyệt, chị Thư tránh được hai lượt làm lại và phần credit đi kèm.'}],
 'foot': 'Kế hoạch là câu trả lời mẫu để minh hoạ. Số token là ước lượng thô, giả định.'}
(D / 'b-duyet-ke-hoach.json').write_text(json.dumps(d2, ensure_ascii=False, indent=1), encoding='utf-8')
pages = [
 {'engine': 'phien', 'data': 'b-cuoc-tro-chuyen-dai.json', 'dst': 'module-3-gon-ngu-canh/cuoc-tro-chuyen-dai'},
 {'engine': 'chon-dong', 'data': 'b-cat-file-quy-tac.json', 'dst': 'module-3-gon-ngu-canh/cat-file-quy-tac'},
 {'engine': 'chon-dong', 'data': 'b-duyet-ke-hoach.json', 'dst': 'module-4-ke-hoach-truoc/duyet-ke-hoach'},
]
(D.parent / 'pages-b.json').write_text(json.dumps(pages, ensure_ascii=False, indent=1), encoding='utf-8')

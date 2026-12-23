import json
E='/Users/tuananhcan/Downloads/programming-course-demos/xin-viec-voi-ai/engine-a'
I=[
("Tuyển cộng tác viên thả tim, theo dõi TikTok tại nhà, 300.000–500.000 đồng/ngày. Vào nhóm Telegram để nhận nhiệm vụ.","lua","Lương cao bất thường cho việc đơn giản, chỉ liên hệ qua Telegram. Đây là bước đầu của kiểu lừa \"làm nhiệm vụ\": trả ít tiền đầu để tạo lòng tin, rồi bắt nạp tiền."),
("Thực tập sinh marketing, hỗ trợ 4 triệu đồng/tháng, 4 buổi/tuần. Gửi CV về email tuyển dụng có tên miền công ty, phỏng vấn tại văn phòng.","that","Mức hỗ trợ hợp lý, có email tên miền công ty, phỏng vấn trực tiếp. Vẫn nên kiểm tra trang chính thức của công ty."),
("Nhân viên kho, đi làm ngay. Nộp 500.000 đồng phí đồng phục và hồ sơ khi nhận việc, hoàn lại sau 3 tháng.","lua","Phải nộp tiền trước. Nhà tuyển dụng không được yêu cầu người lao động đặt cọc bằng tiền (Điều 17 Bộ luật Lao động 2019)."),
("Việc nhẹ lương cao ở nước ngoài: 30 triệu/tháng, không cần ngoại ngữ, bao vé máy bay, đi theo diện du lịch. Chỉ còn 3 suất.","lua","Đi làm việc diện du lịch, không cần ngoại ngữ, lương cao, hối thúc: dấu hiệu của đường dây đưa người sang làm việc trái phép. Chỉ đi qua doanh nghiệp được cấp phép."),
("Chuyên viên phân tích kinh doanh, lương 18–25 triệu gross, thoả thuận theo năng lực. Quy trình: sàng lọc, bài tập tại nhà, phỏng vấn chuyên môn, phỏng vấn cuối.","that","Khoảng lương rõ, quy trình nhiều vòng, có bài tập chuyên môn: dấu hiệu của tuyển dụng bài bản."),
("Nhân viên bán hàng siêu thị, nộp bản gốc căn cước và bằng tốt nghiệp cho công ty giữ trong thời gian làm việc.","lua","Đòi giữ giấy tờ gốc. Người sử dụng lao động không được giữ bản chính giấy tờ tuỳ thân, văn bằng (Điều 17 Bộ luật Lao động 2019)."),
("Trợ lý hành chính, lương thoả thuận. Ứng viên điền đơn trên trang tuyển dụng của công ty, nhân sự gọi điện sàng lọc 15 phút.","that","\"Lương thoả thuận\" không phải dấu hiệu lừa, chỉ là điều cần hỏi lại ở cuộc gọi sàng lọc. Kênh nộp là trang chính thức."),
("Cộng tác viên đánh giá sản phẩm cho sàn thương mại điện tử lớn: nạp 2 triệu để \"nâng cấp tài khoản\", nhận lại 3 triệu sau 1 giờ. Liên hệ qua Zalo cá nhân.","lua","Mạo danh doanh nghiệp lớn, bắt nạp tiền \"nâng cấp\", hứa hoàn tiền nhanh, chỉ liên hệ Zalo cá nhân. Không công ty hợp pháp nào bắt cộng tác viên nạp tiền trước."),
]
d={"title":"Xếp 8 tin tuyển dụng mẫu: tin bình thường và tin có dấu hiệu lừa","height":780,"seed":11,
"lead":"Bấm một tin rồi bấm cột (hoặc kéo thả) để xếp. Xếp xong bấm Chấm để xem dấu hiệu từng tin.",
"foot":"8 tin đều là giả định, viết lại từ các thủ đoạn được công an và báo chí cảnh báo 2025–2026. Tin \"bình thường\" vẫn cần kiểm tra trang chính thức của công ty.",
"cols":[{"id":"that","name":"Tin bình thường","hint":"chưa thấy dấu hiệu lừa"},{"id":"lua","name":"Tin có dấu hiệu lừa","hint":"có ít nhất một dấu hiệu"}],
"items":[{"t":t,"c":c,"why":w} for t,c,w in I]}
json.dump(d,open(E+'/data/phan-loai-tin-lua.json','w'),ensure_ascii=False,indent=0)

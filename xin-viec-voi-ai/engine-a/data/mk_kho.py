import json
E='/Users/tuananhcan/Downloads/programming-course-demos/xin-viec-voi-ai/engine-a'
A='AI chat';U='Minh Anh'
def a(t,q=None,kho=None): return dict(who='ai',name=A,text=t,q=q,kho=kho)
def u(t,kho=None): return dict(who='user',name=U,text=t,kho=kho)
M=[
u('Bạn là người phỏng vấn giúp tôi lập "kho thành tích"... <i>(Minh Anh dán câu lệnh phỏng vấn lập kho thành tích)</i>. Về tôi: sinh viên năm cuối Quản trị kinh doanh, muốn ứng tuyển thực tập sinh marketing. Nơi đã tham gia: CLB Marketing của trường, quán cà phê (làm thêm), đồ án Marketing căn bản, bán hàng online cho chị họ, tình nguyện mùa hè xanh.'),
a('Mình bắt đầu với CLB Marketing nhé. Bạn giữ vai trò gì, trong khoảng thời gian nào?',1),
u('Em là trưởng ban truyền thông, từ 2023 đến 2025. Em phụ trách fanpage CLB.',[dict(id='clb',noi='CLB Marketing, trưởng ban truyền thông, 2023–2025',viec='Phụ trách trang câu lạc bộ')]),
a('"Phụ trách fanpage" cụ thể là bạn làm những việc gì mỗi tuần? Có ai làm cùng không?',2),
u('Em lên lịch đăng bài cho cả tháng, mỗi tuần 3 bài, chia việc viết và làm ảnh cho 4 bạn trong ban. Ảnh làm bằng Canva, lịch để trên Google Sheets.',[dict(id='clb',viec='Lên lịch 3 bài/tuần, chia việc cho 4 bạn; Canva, Google Sheets')]),
a('Trước và sau khi bạn làm, trang thay đổi thế nào? Nếu không nhớ chính xác, bạn ước lượng và ghi "khoảng" nhé.',3),
u('Lúc em nhận khoảng 1.200 người theo dõi, 3 tháng sau khoảng 2.000. Em còn giữ ảnh chụp số liệu trang.',[dict(id='clb',kq='Người theo dõi tăng từ khoảng 1.200 lên 2.000 trong 3 tháng',bc='Ảnh chụp số liệu trang, đường link trang')]),
a('Sang quán cà phê. Bạn làm ở đó từ khi nào, ca nào, quán đông cỡ nào?',4),
u('Từ 9/2024 đến giờ, ca tối. Cao điểm cuối tuần khoảng 80 đơn một ca.',[dict(id='cafe',noi='Quán cà phê (làm thêm), 9/2024–nay',viec='Phục vụ, pha chế ca tối',kq='Khoảng 80 đơn/ca cao điểm')]),
a('Có lúc nào quản lý giao thêm việc gì cho bạn, hay khen bạn điều gì không?',6),
u('Có ạ, chị quản lý giao em kèm 2 bạn mới trong tuần đầu của các bạn ấy.',[dict(id='cafe',kq='Khoảng 80 đơn/ca cao điểm; được giao kèm 2 bạn mới',bc='Quản lý có thể xác nhận')]),
a('Về đồ án Marketing căn bản: nhóm mấy người, đề tài gì, và <b>chính bạn</b> làm phần nào?',9),
u('Nhóm 5 người, khảo sát thói quen uống trà sữa. Nhóm khảo sát 150 bạn sinh viên.',[dict(id='doan',noi='Đồ án Marketing căn bản, nhóm 5 người, 2025',viec='Khảo sát 150 sinh viên về trà sữa')]),
a('"Nhóm khảo sát" thì phần của bạn là gì? Mình cần tách phần bạn làm khỏi phần cả nhóm.',10),
u('Em làm bảng hỏi trên Google Forms và tổng hợp kết quả bằng Google Sheets, vẽ biểu đồ cho bài thuyết trình. Nhóm được 9/10.',[dict(id='doan',viec='Làm bảng hỏi Google Forms, tổng hợp và vẽ biểu đồ bằng Google Sheets',kq='Nhóm được 9/10',bc='Tệp báo cáo đồ án')]),
a('Bạn có bán hàng online cho chị họ. Bạn làm gì, trong bao lâu, kết quả ra sao?',13),
u('Hè 2024 em chạy thử quảng cáo Facebook 2 tuần, ngân sách khoảng 1 triệu. Có khoảng 40 tin nhắn hỏi hàng. Số đơn thì em không nhớ.',[dict(id='ads',noi='Bán hàng online cho cửa hàng quần áo của chị họ, hè 2024',viec='Chạy thử quảng cáo Facebook 2 tuần, ngân sách khoảng 1 triệu đồng',kq='Khoảng 40 tin nhắn hỏi hàng')]),
a('Số đơn bạn không nhớ thì mình không ghi; khoảng 40 tin nhắn là đủ. Bạn có thể hỏi chị họ để bổ sung sau. Còn mùa hè xanh, bạn làm gì?',14),
u('Em dạy tiếng Việt cho 15 bạn nhỏ trong 3 tuần, kiêm làm video tổng kết cho đội.',[dict(id='mhx',noi='Tình nguyện mùa hè xanh, 2024',viec='Dạy tiếng Việt cho 15 em nhỏ trong 3 tuần; làm video tổng kết cho đội')]),
a('Video tổng kết đó có được đăng ở đâu, có ai xem hay nhận xét không?',15),
u('Đội đăng lên trang của đoàn trường, khoảng 3.000 lượt xem. Em làm bằng CapCut nhưng chỉ dựng đơn giản thôi.',[dict(id='mhx',kq='Video tổng kết khoảng 3.000 lượt xem trên trang đoàn trường',bc='Đường link video')]),
a('Câu cuối: bạn có giải thưởng, chứng chỉ hay khoá học nào liên quan marketing không?',20),
u('Em có chứng chỉ một khoá marketing số online miễn phí. XONG.',[dict(id='cc',noi='Khoá marketing số online (miễn phí), 2025',viec='Hoàn thành khoá học, có chứng chỉ',bc='Chứng chỉ hoàn thành')]),
a('Mình đã tổng hợp kho thành tích thành bảng 7 cột (xem bên phải, rút gọn). <b>Còn thiếu</b>: mục "Khoá marketing số" chưa có kết quả áp dụng; mục quảng cáo Facebook chưa có số đơn. Bạn bổ sung khi có thông tin nhé. Mình không thêm con số nào bạn chưa nói.'),
]
d={"title":"AI phỏng vấn Minh Anh để lập kho thành tích","height":640,
"hint":"Bấm Bước tiếp để xem AI hỏi từng câu, Minh Anh trả lời; kho thành tích bên phải dày dần (mục vừa thêm tô xanh).",
"app":"AI chat bản miễn phí",
"foot":"Rút gọn từ buổi phỏng vấn 20 câu: trang chỉ hiện các câu chính. Lời AI do người soạn viết để minh hoạ theo câu lệnh trong bài; AI thật có thể hỏi khác. Người, số liệu là giả định.",
"msgs":M,
"after":"Sau 20 câu, kho của Minh Anh có 14 mục (trang hiện 6 mục). Mỗi mục có nơi, việc, kết quả, bằng chứng; chỗ thiếu được ghi rõ để bổ sung."}
json.dump(d,open(E+'/data/phong-van-lap-kho.json','w'),ensure_ascii=False,indent=0)

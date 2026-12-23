import json
E='/Users/tuananhcan/Downloads/programming-course-demos/xin-viec-voi-ai/engine-a'
two='''<div class="cv"><div class="hdr">TRẦN VĂN TUẤN</div><div class="two"><div class="side">
<p><span class="ic"></span>09xx xxx 000</p><p><span class="ic"></span>tuan.tran@email.vidu</p><p><span class="ic"></span>Hà Nội</p>
<h3>Kỹ năng</h3><p>Excel <span class="dots">●●●●○</span></p><p>Power BI <span class="dots">●●○○○</span></p><p>SQL <span class="dots">●○○○○</span></p>
<h3>Ngôn ngữ</h3><p>Tiếng Anh <span class="dots">●●●○○</span></p></div>
<div class="main"><p style="font-weight:700;color:#1d4ed8">KẾ TOÁN TỔNG HỢP | PHÂN TÍCH SỐ LIỆU</p>
<h3>Hành trình của tôi</h3><p><b>Kế toán tổng hợp</b>, một công ty thương mại, 2019–nay</p>
<ul><li>Lập lại báo cáo công nợ hằng tuần bằng Excel, rút từ khoảng 4 giờ xuống 1 giờ</li><li>Báo cáo chi phí 12 cửa hàng cho giám đốc hằng tháng</li></ul>
<h3>Học vấn</h3><p>Cử nhân Kế toán, 2012–2016</p></div></div></div>'''
one='''<div class="cv one"><div class="nm">Trần Văn Tuấn</div><div class="tt">Kế toán 7 năm, chuyển sang phân tích kinh doanh</div>
<p>09xx xxx 000 · tuan.tran@email.vidu · Hà Nội</p>
<h3>Kinh nghiệm làm việc</h3><p><b>Kế toán tổng hợp</b>, một công ty thương mại, 2019–nay</p>
<ul><li>Lập lại báo cáo công nợ hằng tuần bằng Excel (PivotTable, XLOOKUP), rút từ khoảng 4 giờ xuống 1 giờ</li><li>Báo cáo chi phí 12 cửa hàng cho giám đốc hằng tháng</li></ul>
<h3>Học vấn</h3><p>Cử nhân Kế toán, 2012–2016</p>
<h3>Kỹ năng</h3><p>Excel (PivotTable, XLOOKUP, SUMIFS); Power BI (đang học, 1 báo cáo mẫu); SQL cơ bản (khoá online 6 tuần); tiếng Anh đọc tài liệu</p></div>'''
d={"title":"Xem CV như phần mềm lọc CV đọc: bản hai cột và bản một cột","height":640,
"hint":"Hai bản CV cùng nội dung của anh Tuấn. Bấm \"Xem như phần mềm đọc\" để thấy chữ phần mềm trích ra, rồi đổi sang bản còn lại.",
"foot":"Kết quả trích chữ mô phỏng các lỗi hay gặp khi đọc CV nhiều cột, có biểu tượng và đầu trang; mỗi phần mềm đọc một khác. Người, số liệu là giả định.",
"versions":[
{"name":"Bản hai cột, có biểu tượng","html":two,"cls":"bad",
"lines":[
{"t":"TRẦN VĂN TUẤN","c":"lost","n":"Họ tên nằm trong dải đầu trang: phần mềm bỏ qua."},
{"t":"[hình] 09xx xxx 000   [hình] tuan.tran@email.vidu","c":"lost","n":"Số điện thoại, email đặt cạnh biểu tượng trong hộp chữ: bị đọc thành ảnh."},
{"t":"Hà Nội KẾ TOÁN TỔNG HỢP | PHÂN TÍCH SỐ LIỆU"},
{"t":"Kỹ năng Hành trình của tôi","c":"mix","n":"Hai tiêu đề của hai cột bị ghép vào một dòng; \"Hành trình của tôi\" không được hiểu là Kinh nghiệm."},
{"t":"Excel ●●●●○ Kế toán tổng hợp, một công ty thương mại, 2019–nay","c":"mix","n":"Cột trái chen vào giữa dòng chức danh."},
{"t":"Power BI ●●○○○ Lập lại báo cáo công nợ hằng tuần bằng Excel, rút","c":"mix"},
{"t":"SQL ●○○○○ từ khoảng 4 giờ xuống 1 giờ","c":"mix","n":"Thanh chấm không có nghĩa với phần mềm; SQL bị dính vào câu thành tích."},
{"t":"Ngôn ngữ Báo cáo chi phí 12 cửa hàng cho giám đốc hằng tháng","c":"mix"},
{"t":"Tiếng Anh ●●●○○ Học vấn Cử nhân Kế toán, 2012–2016"}],
"fields":[["Họ tên","không thấy",0],["Điện thoại","không thấy",0],["Email","không thấy",0],["Chức danh gần nhất","lẫn với kỹ năng",0],["Kỹ năng","Excel, Power BI, SQL (không rõ mức)",0]],
"after":"Người đọc thấy bản này đẹp, nhưng phần mềm mất họ tên, số điện thoại, email và lẫn thứ tự kinh nghiệm. Khi chị Thảo tìm \"Power BI\", hồ sơ vẫn hiện ra, nhưng phần tóm tắt tự động rất rối."},
{"name":"Bản một cột, đơn giản","html":one,"cls":"rev",
"lines":[
{"t":"Trần Văn Tuấn"},{"t":"Kế toán 7 năm, chuyển sang phân tích kinh doanh"},{"t":"09xx xxx 000 · tuan.tran@email.vidu · Hà Nội"},
{"t":"KINH NGHIỆM LÀM VIỆC"},{"t":"Kế toán tổng hợp, một công ty thương mại, 2019–nay"},
{"t":"• Lập lại báo cáo công nợ hằng tuần bằng Excel (PivotTable, XLOOKUP), rút từ khoảng 4 giờ xuống 1 giờ"},
{"t":"• Báo cáo chi phí 12 cửa hàng cho giám đốc hằng tháng"},{"t":"HỌC VẤN"},{"t":"Cử nhân Kế toán, 2012–2016"},
{"t":"KỸ NĂNG"},{"t":"Excel (PivotTable, XLOOKUP, SUMIFS); Power BI (đang học, 1 báo cáo mẫu); SQL cơ bản (khoá online 6 tuần); tiếng Anh đọc tài liệu"}],
"fields":[["Họ tên","Trần Văn Tuấn",1],["Điện thoại","09xx xxx 000",1],["Email","tuan.tran@email.vidu",1],["Chức danh gần nhất","Kế toán tổng hợp, 2019–nay",1],["Kỹ năng","Excel, PivotTable, XLOOKUP, Power BI, SQL, kèm mức thật",1]],
"after":"Cùng nội dung, nhưng một cột, tên mục quen thuộc, liên hệ nằm trong thân CV: phần mềm trích đủ, đúng thứ tự. Mức kỹ năng viết bằng chữ (\"đang học\", \"khoá 6 tuần\") rõ hơn thanh chấm."}]}
json.dump(d,open(E+'/data/ats-view.json','w'),ensure_ascii=False,indent=0)

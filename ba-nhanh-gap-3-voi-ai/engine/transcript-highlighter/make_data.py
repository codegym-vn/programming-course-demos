#!/usr/bin/env python3
"""Sinh data/ban-ghi-ra-yeu-cau.json từ ../../bo-du-lieu/phong-van-chi-hang.md + bảng dòng bên dưới.
CodeGym (giả định) – tài liệu học tập."""
import json, re, pathlib
here = pathlib.Path(__file__).parent
src = (here / '../../bo-du-lieu/phong-van-chi-hang.md').read_text(encoding='utf-8')
turns = []
for m in re.finditer(r'^\[(H\d+)\] \*\*(.+?):\*\* (.+)$', src, re.M):
    turns.append({'id': m.group(1), 'who': m.group(2), 'text': m.group(3)})
assert len(turns) == 39, len(turns)
N, S, G = 'nguon', 'suy-ra', 'giai-phap'
rows = [
 ('Mỗi yêu cầu đổi trả có ít nhất 2 ảnh: toàn bộ món hàng và chỗ lỗi hoặc mác', 'Luật nghiệp vụ', N, [('H24', 'Ảnh là bắt buộc, ít nhất hai tấm')], 'Đúng nguồn. Trong đáp án là YC13.'),
 ('Không nhận: đồng phục đã giặt hoặc thêu in tên riêng; thiết bị bóc tem trừ khi lỗi; sách bị viết vẽ', 'Luật nghiệp vụ', N, [('H20', 'Đồng phục đã giặt, đã thêu in tên riêng thì không')], 'Đúng nguồn (YC17). Chưa ai nói về khoá học online: ghi câu hỏi còn mở.'),
 ('Kho kiểm hàng xong mới được duyệt yêu cầu đổi trả', 'Luật nghiệp vụ', N, [('H18', 'Kho kiểm hàng xong mới được duyệt'), ('H36', 'đừng cho bên chăm sóc khách hàng duyệt trước khi kho kiểm')], 'Có nguồn (YC19), nhưng Linh nói khác: đây là mâu thuẫn, ghi "chờ chốt", không tự chọn phe.'),
 ('Kho nhận gói hàng trả biết ngay thuộc đơn và yêu cầu nào', 'Chức năng', N, [('H06', 'Hàng về nhiều khi không có mã đơn'), ('H24', 'kho quét là ra đơn luôn, khỏi lục sổ')], 'Đúng nguồn (YC21). Đây là nhu cầu, viết không kèm cách làm. Ở [H25] Ngọc nhắc lại để chị Hằng xác nhận; trích lời chị Hằng, không trích lời BA.'),
 ('In mã QR dán lên gói hàng trả để kho quét', 'Chức năng', G, [('H24', 'em làm cho chị cái mã QR dán lên gói hàng trả')], 'Giải pháp chị Hằng đề xuất, không phải yêu cầu. Nhu cầu là dòng "Kho nhận gói hàng trả biết ngay thuộc đơn và yêu cầu nào"; mã QR ghi vào cột ghi chú để dev cân nhắc.'),
 ('Kho kiểm xong hàng trả trong 2 ngày làm việc kể từ khi nhận', 'Phi chức năng', N, [('H26', 'Chị muốn kho kiểm xong trong 2 ngày làm việc kể từ lúc nhận')], 'Đúng nguồn (YC22).'),
 ('Mỗi sáng kho biết trước số gói hàng trả sẽ về trong ngày', 'Chức năng', N, [('H36', 'Chị muốn biết trước mỗi ngày bao nhiêu gói hàng trả sẽ về')], 'Đúng nguồn (YC23).'),
 ('Gửi thông báo cho chị Hằng mỗi khi khách gửi một yêu cầu mới', 'Chức năng', S, [], 'AI suy ra. Chị Hằng muốn biết trước số gói về mỗi ngày [H36], không nói muốn nhận thông báo từng yêu cầu. Gần giống nhưng khác: xoá, hoặc ghi "giả định cần xác nhận".'),
 ('Trang sản phẩm có bảng size lớn, bắt khách đo trước khi mua', 'Chức năng', G, [('H12', 'chị mới muốn trên web có bảng size to to, bắt khách đo trước khi mua')], 'Giải pháp cho giả định "60, 70% là sai size" mà chị Hằng chưa đếm [H14]. Ghi vào "để sau" và kiểm giả định bằng dữ liệu trước.'),
 ('Hệ thống tự duyệt yêu cầu khi ảnh chụp rõ, không cần người kiểm', 'Luật nghiệp vụ', S, [], 'AI suy ra, và còn ngược với ý chị Hằng: kho kiểm xong mới được duyệt [H18]. Xoá.'),
 ('Shop chịu phí vận chuyển hàng trả cho mọi đơn', 'Luật nghiệp vụ', S, [], 'AI suy ra từ "thông lệ". Bản ghi không ai nói ai trả phí gửi hàng; đây là chỗ chưa ai nói, đưa vào câu hỏi còn mở.'),
 ('Kệ riêng cho hàng trả, nhãn "chờ kiểm", "bán lại được", "hỏng"', 'Không phải phần mềm', N, [('H28', 'chị cần một kệ riêng, có nhãn trạng thái')], 'Có nguồn (YC33) nhưng không phải phần mềm: ghi vào nhóm quy trình và cơ sở vật chất như chị Hằng dặn.'),
 ('Hạn đổi trả 7 ngày kể từ khi khách nhận hàng', 'Luật nghiệp vụ', N, [('H08', 'Bảy ngày kể từ khi khách nhận hàng')], 'Có nguồn, nhưng Linh hứa với khách 30 ngày: ghi "chờ chốt" (mâu thuẫn MT01), không ghi như luật đã chốt.'),
]
data = {
 'title': 'Từ bản ghi phỏng vấn chị Hằng ra danh sách yêu cầu',
 'height': 700,
 'hint': 'Bảng yêu cầu là bản nháp AI trích từ bản ghi phỏng vấn chị Hằng. Với mỗi dòng: chọn nhận định của bạn, rồi bấm vào dòng để xem câu gốc được tô sáng trong bản ghi. Dòng không có câu gốc sẽ hiện đỏ "AI suy ra".',
 'turns': turns,
 'rows': [{'text': t, 'type': ty, 'kind': k, 'src': [{'id': i, 'q': q} for i, q in s], 'why': w} for t, ty, k, s, w in rows],
}
for r in data['rows']:
    for s in r['src']:
        turn = next(x for x in turns if x['id'] == s['id'])
        assert s['q'] in turn['text'], (s, turn['text'])
(here / 'data' / 'ban-ghi-ra-yeu-cau.json').write_text(json.dumps(data, ensure_ascii=False, indent=1), encoding='utf-8')
print('ok', len(turns), len(rows))

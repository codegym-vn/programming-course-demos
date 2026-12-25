#!/usr/bin/env python3
"""Agent A (Module 1-3, khoá I01). Sinh dữ liệu JSON từ bộ khởi đầu rồi dựng 9 trang.
python3 _engine/gen-a.py  (cần thư mục bộ khởi đầu ở BKD; đọc tệp đáp án tháng 11)
Số liệu tính lại từ tệp, khớp FACTS.md (812/61/27, bảng thanh trượt mục 3.1)."""
import json, re, pathlib, subprocess, sys, openpyxl
HERE = pathlib.Path(__file__).parent
ROOT = HERE.parent
BKD = pathlib.Path('/Users/tuananhcan/Downloads/khoa-hoc-ai/_planning/I01/bo-khoi-dau')
wb = openpyxl.load_workbook(BKD / '04-tep-doi-chieu-mau/doi-chieu-thang-11-dap-an.xlsx', data_only=True)

def rows(ws):
    it = ws.iter_rows(values_only=True); h = next(it)
    return [dict(zip(h, r)) for r in it if r[0]]
SK = rows(wb['V1_SaoKe']); SO = rows(wb['V1_So112'])
for r in SO: r['HDDau'] = str(r['SoHD'] or '').split(';')[0].strip()
S = {r['IdDong']: r for r in SK}
che = {r['IdDong']: r for r in rows(openpyxl.load_workbook(BKD / '04-tep-doi-chieu-mau/che-du-lieu/sao-ke-thang-11-da-che.xlsx', data_only=True)['SaoKeDaChe'])}

def m(x):
    if isinstance(x, float) and x != int(x):
        s = f'{abs(x):,.2f}'.replace(',', 'X').replace('.', ',').replace('X', '.')
    else:
        s = f'{abs(int(x)):,}'.replace(',', '.')
    return ('-' if x < 0 else '') + s

def khop(days=3, use_hd=True, near=True):
    idx = {}
    for l in sorted(SO, key=lambda x: x['IdSo']): idx.setdefault((l['TaiKhoan'], round(l['SoTien'], 2)), []).append(l)
    used = set(); res = {}; sk = sorted(SK, key=lambda x: x['IdDong'])
    for b in sk:
        for l in idx.get((b['TaiKhoan'], round(b['SoTien'], 2)), []):
            if l['IdSo'] in used: continue
            ref = b['SoThamChieu'] or ''; hd = str(b['Số HĐ tách'] or '')
            if (ref and l['SoThamChieu'] == ref) or (use_hd and hd and l['HDDau'] == hd):
                res[b['IdDong']] = ('Khớp chắc', l['IdSo']); used.add(l['IdSo']); break
    if near:
        for b in sk:
            if b['IdDong'] in res or not b['Đối tượng']: continue
            c = [(abs((l['Ngay'] - b['Ngay']).days), l['IdSo']) for l in idx.get((b['TaiKhoan'], round(b['SoTien'], 2)), [])
                 if l['IdSo'] not in used and l['MaDoiTuong'] == b['Đối tượng'] and abs((l['Ngay'] - b['Ngay']).days) <= days]
            if c:
                c.sort(); res[b['IdDong']] = ('Khớp gần', c[0][1]); used.add(c[0][1])
    return {b['IdDong']: res.get(b['IdDong'], ('Ngoại lệ', '')) for b in sk}

def tbl(head, body, cls=None, num=()):
    h = '<div class="tw"><table class="x"><tr>' + ''.join(f'<th>{x}</th>' for x in head) + '</tr>'
    for i, r in enumerate(body):
        c = (cls[i] if cls else '')
        h += f'<tr class="{c}">' + ''.join(f'<td class="{"n" if j in num else ""}">{x}</td>' for j, x in enumerate(r)) + '</tr>'
    return h + '</table></div>'

pages = []  # (engine, data, path)
M1 = 'module-1-ba-vong-doi-chieu/1-1-doi-chieu-kieu-moi'
M2 = 'module-2-dua-du-lieu-ve-mot-khuon/2-1-lay-du-lieu-dung-cach'
M3 = 'module-3-doi-chieu-ngan-hang-tu-dong/3-1-khop-so-voi-sao-ke'

# ---------- 18457 ba vòng ----------
pages.append(('ba-tang', {
 'title': 'Ba vòng đối chiếu hằng tháng của Phòng kế toán CodeGym', 'height': 640, 'mode': 'vong',
 'hint': 'Bấm từng vòng để xem nó so nguồn nào với nguồn nào, nối bằng chìa khoá gì và tháng 11 ra kết quả ra sao.',
 'nodes': [{'id': 'sk', 'label': 'Sao kê ngân hàng', 'sub': 'TK-A, TK-B, TK-C', 'x': 320, 'y': 38},
           {'id': 'so', 'label': 'Sổ kế toán', 'sub': '112 · mua hàng · doanh thu', 'x': 112, 'y': 218},
           {'id': 'hd', 'label': 'Bảng kê hoá đơn', 'sub': 'từ cổng hoá đơn', 'x': 528, 'y': 218}],
 'rounds': [
  {'tab': 'Vòng 1: sổ tiền gửi – sao kê', 'edges': [['sk', 'so', 'số tiền + số tham chiếu', 0, 0, -8]],
   'what': 'Sổ chi tiết 112 của từng tài khoản với sao kê của chính ngân hàng đó.',
   'key': 'Cùng tài khoản, cùng số tiền, cùng số tham chiếu hoặc số hoá đơn trong nội dung chuyển khoản.',
   'result': [{'t': '812 khớp chắc', 'c': 'g'}, {'t': '61 khớp gần', 'c': 'a'}, {'t': '27 ngoại lệ', 'c': 'r'}],
   'ex': 'A-0491: KH023 chuyển 18.500.000, nội dung ghi số hoá đơn 1118 và 1261; thật ra là trả gộp hai hoá đơn 0001181 và 0001216, sổ chưa ghi.',
   'who': 'Chị Ngân xem khớp gần, giải thích ngoại lệ; anh Quân duyệt bảng giải trình số dư.'},
  {'tab': 'Vòng 2: hoá đơn mua vào – sổ – tiền đã trả', 'edges': [['hd', 'so', 'MST + ký hiệu + số HĐ', 0, 0, 22], ['so', 'sk', 'dòng chi trả người bán', 0, 0, -8]],
   'what': 'Bảng kê hoá đơn mua vào với sổ mua hàng; rồi hoá đơn từ 5 triệu đồng (đã gồm thuế) với dòng chi qua ngân hàng.',
   'key': 'Mã số thuế người bán + ký hiệu + số hoá đơn; với tiền đã trả: người bán, số hoá đơn, số tiền trên dòng chi đã khớp sao kê.',
   'result': [{'t': '434 khớp', 'c': 'g'}, {'t': '6 lệch tiền, thuế', 'c': 'a'}, {'t': '12 trên cổng, chưa có trong sổ', 'c': 'r'}, {'t': '7 trong sổ, không có trên cổng', 'c': 'r'}, {'t': '4 hoá đơn từ 5 triệu cần xử lý', 'c': 'r'}],
   'ex': 'NB012 hoá đơn 0000379, 7.560.000 đã gồm thuế, sổ ghi trả tiền mặt: không có dòng chi trên sao kê, nên chưa đủ chứng từ thanh toán qua ngân hàng để khấu trừ thuế GTGT.',
   'who': 'Chị Ngân chạy tệp; chị Hoa xem danh sách hoá đơn cần xử lý trước khi khai thuế GTGT.'},
  {'tab': 'Vòng 3: hoá đơn bán ra – doanh thu – tiền khách trả', 'edges': [['hd', 'so', 'ký hiệu + số HĐ', 0, 0, 22], ['hd', 'sk', 'số HĐ trong nội dung + số tiền', 0, 0, -8]],
   'what': 'Bảng kê hoá đơn bán ra với sổ doanh thu; tiền khách trả trên sao kê với hoá đơn còn nợ (công nợ).',
   'key': 'Ký hiệu + số hoá đơn; với tiền về: số hoá đơn trong nội dung, số tiền, khách tra theo số tài khoản đối ứng.',
   'result': [{'t': '595 khớp', 'c': 'g'}, {'t': '1 lệch tiền', 'c': 'a'}, {'t': '2 đã xuất, chưa ghi doanh thu', 'c': 'r'}, {'t': '2 đã ghi doanh thu, chưa xuất', 'c': 'r'}, {'t': '2 không tính (thay thế, huỷ)', 'c': 'n'}],
   'ex': 'B-0168: KH031 chuyển 30.000.000 ứng trước hợp đồng, chưa có hoá đơn: vào cột "tiền về chưa gắn hoá đơn", không trừ vào hoá đơn nào.',
   'who': 'Chị Ngân cập nhật công nợ; chị Hoa kiểm thuế bán ra không cộng trùng hoá đơn bị thay thế.'}]},
 f'{M1}/ba-vong-doi-chieu'))

# ---------- 18465 tách số HĐ ----------
PAT = r'\b(?:HOA DON|INVOICE|INV|HD)\s*(?:SO|NO)?\.?\s*[:#]?\s*0*(\d{2,7})'
def tach(s, ci):
    mm = re.search(PAT, s, re.I if ci else 0); return mm.group(1) if mm else ''
ids = ['A-0001', 'A-0002', 'A-0003', 'A-0004', 'A-0005', 'A-0007', 'A-0013', 'A-0014', 'A-0016', 'A-0017', 'A-0491', 'A-0273']
that = {'A-0001': '1070', 'A-0002': '1136', 'A-0004': '1133', 'A-0491': '1181 và 1216', 'A-0273': '1245 và 1246'}
why = {'A-0001': 'Nội dung không có từ khoá HD, HOA DON, INV: công thức để trống, dòng được gắn cờ cho người xem. Đoán theo số tiền là việc của quy tắc khớp, không phải của bước tách.',
       'A-0002': 'Chỉ ghi "tien hang thang 10": không có số hoá đơn. Gắn cờ, không đoán.',
       'A-0004': 'Có mã số thuế nhưng không có số hoá đơn. Mã số thuế giúp biết khách, không thay được số hoá đơn.',
       'A-0491': 'Công thức tách đúng quy tắc ra 1118, nhưng 1118 không phải hoá đơn của KH023: khách ghi nhầm số (thật là 1181 và 1216). Bước tách không biết được điều này; quy tắc khớp sẽ đẩy dòng này thành ngoại lệ.',
       'A-0273': 'Tách được số đầu tiên 1245. Nội dung còn số thứ hai (1246): khách trả gộp hai hoá đơn. Dòng sổ ghi "1245; 1246" nên vẫn khớp chắc qua số tham chiếu.'}
rws = []
for i in ids:
    s = S[i]['NoiDung']; ci, cs = tach(s, True), tach(s, False)
    assert ci == str(S[i]['Số HĐ tách'] or ''), (i, ci)
    w = why[i] if i in why else f'Tách được {ci} theo mẫu "{re.search(PAT, s, re.I).group(0).strip()}".'
    wcs = None
    if ci and not cs:
        wcs = f'Nội dung viết chữ thường ("{re.search(PAT, s, re.I).group(0).strip()}") nên công thức phân biệt hoa thường không nhận ra. Bật lại tuỳ chọn ở trên, hoặc thêm tham số cuối bằng 1.'
    rws.append({'id': i, 'nd': s, 'ci': ci, 'cs': cs, 'dt': S[i]['Đối tượng'] or '-', 'that': that.get(i, ci), 'bad': i == 'A-0491', 'why': w, 'whyCs': wcs})
pages.append(('ba-tang', {'title': 'Tách số hoá đơn từ 12 nội dung chuyển khoản tháng 11', 'height': 680, 'mode': 'tach',
 'hint': 'Bấm từng dòng xem vì sao công thức tách được hay gắn cờ. Thử tắt tuỳ chọn "không phân biệt chữ hoa, chữ thường".',
 'intro': 'Công thức chỉ lấy số hoá đơn đầu tiên sau HD, HOA DON, INV, INVOICE và bỏ số 0 ở đầu. Dòng không tách được để trống, gắn cờ cho người xem: không đoán.',
 'rows': rws}, f'{M2}/tach-so-hoa-don'))

# ---------- 18467 thanh trượt ----------
counts = {}; res = {}
for d in range(8):
    for hd in (1, 0):
        for nr in (1, 0):
            r = khop(d, bool(hd), bool(nr)); k = f'{d}|{hd}|{nr}'; res[k] = r
            c = [sum(1 for t, _ in r.values() if t == x) for x in ('Khớp chắc', 'Khớp gần', 'Ngoại lệ')]
            counts[k] = c + [f'Người phải xem: {c[1]} + {c[2]} = {c[1] + c[2]} dòng.']
assert counts['3|1|1'][:3] == [812, 61, 27] and counts['0|0|1'][:3] == [721, 112, 67] and counts['3|1|0'][:3] == [812, 0, 88]
samp = [('A-0003', 'Cùng số tiền và cùng số tham chiếu với SA-0002: khớp chắc ở mọi cách đặt.'),
        ('A-0031', 'Dòng sổ không có số tham chiếu; khớp chắc nhờ số hoá đơn 1072 trong nội dung. Tắt "nhận cả số hoá đơn" thì rơi xuống khớp gần (cùng khách, cùng ngày).'),
        ('A-0156', 'Sổ ghi lệch 1 ngày, không số tham chiếu: khớp gần khi cho phép từ 1 ngày.'),
        ('A-0002', 'Sổ ghi lệch 2 ngày: cần cho phép từ 2 ngày mới thành khớp gần.'),
        ('A-0109', 'Sổ ghi lệch 3 ngày: chỉ thành khớp gần khi cho phép từ 3 ngày. Tăng lên 4–7 ngày không thêm dòng nào ở tháng này.'),
        ('B-0122', 'KH027 chuyển 5.500.000; sổ SB-0125 cùng ngày, cùng khách: khớp gần.'),
        ('B-0121', 'Cùng ngày, cũng 5.500.000 nhưng là KH012 (tra số tài khoản đối ứng). Sổ chưa ghi: ngoại lệ. Khớp chỉ theo số tiền sẽ gán nhầm dòng này vào SB-0125.'),
        ('A-0491', 'Không có dòng sổ cùng số tiền: ngoại lệ ở mọi cách đặt.')]
samples = []
for i, w in samp:
    samples.append({'id': i, 'nd': S[i]['NoiDung'], 'tien': m(S[i]['SoTien']), 'why': w, 't': {k: list(res[k][i]) for k in res}})
pages.append(('ba-tang', {'title': 'Quy tắc khớp ba tầng: thanh trượt số ngày lệch', 'height': 600, 'mode': 'truot', 'defaultDays': 3,
 'hint': 'Kéo thanh số ngày lệch, bật tắt hai tuỳ chọn, xem 900 dòng sao kê tháng 11 chia lại vào ba tầng. Bấm một dòng mẫu để xem lý do.',
 'intro': 'Quy tắc chạy theo thứ tự: tầng 1 khớp chắc, tầng 2 khớp gần trên phần còn lại, còn lại là ngoại lệ. Mỗi dòng sổ chỉ nhận một dòng sao kê.',
 'counts': counts, 'samples': samples}, f'{M3}/quy-tac-ba-tang'))

# ---------- 18468 dựng tệp đối chiếu ----------
r3 = res['3|1|1']
def ln(i):
    s = S[i]; t = r3[i]
    return [i, s['Ngay'].strftime('%d/%m'), (s['SoThamChieu'] or '')[:12], s['NoiDung'][:34], m(s['SoTien']), str(s['Số HĐ tách'] or ''), s['Đối tượng'] or '']
L = {l['IdSo']: l for l in SO}
show = ['A-0003', 'A-0031', 'A-0002', 'B-0121', 'B-0122', 'A-0491', 'A-0557']
cl = {'Khớp chắc': 'g', 'Khớp gần': 'a', 'Ngoại lệ': 'r'}
st1 = tbl(['IdDong', 'Ngày', 'Số tham chiếu', 'Nội dung', 'Số tiền'], [ln(i)[:5] for i in show], num=(4,))
so_ids = ['SA-0002', 'SA-0031', 'SA-0028', 'SB-0125']
st1b = tbl(['IdSo', 'Ngày', 'Số tham chiếu', 'Diễn giải', 'Số tiền', 'Mã ĐT', 'Số HĐ'],
           [[x, L[x]['Ngay'].strftime('%d/%m'), L[x]['SoThamChieu'] or '', L[x]['DienGiai'][:30], m(L[x]['SoTien']), L[x]['MaDoiTuong'], L[x]['SoHD']] for x in so_ids], num=(4,))
st2 = tbl(['IdDong', 'Nội dung', 'Số tiền', 'Số HĐ tách', 'Đối tượng'], [[i, S[i]['NoiDung'][:34], m(S[i]['SoTien']), str(S[i]['Số HĐ tách'] or '(trống)'), S[i]['Đối tượng'] or '(không có)'] for i in show], num=(2,))
PC = {'Khớp chắc': 'p g', 'Khớp gần': 'p a', 'Ngoại lệ': 'p r'}
st3 = tbl(['IdDong', 'Số tiền', 'Tầng', 'Khớp với', 'Lý do'], [[i, m(S[i]['SoTien']), f'<span class="{PC[r3[i][0]]}">{r3[i][0]}</span>', r3[i][1] or '-', S[i]['Lý do'] or S[i]['Mẫu ngoại lệ'] or ''] for i in show], cls=[cl[r3[i][0]] for i in show], num=(1,))
st4 = tbl(['Tài khoản', 'Dòng', 'Khớp chắc', 'Khớp gần', 'Ngoại lệ', 'Kiểm tổng'],
          [['TK-A', 558, 516, 40, 2, '558 = 516 + 40 + 2'], ['TK-B', 269, 236, 15, 18, '269 = 236 + 15 + 18'], ['TK-C', 73, 60, 6, 7, '73 = 60 + 6 + 7'], ['<b>Cộng</b>', '<b>900</b>', '<b>812</b>', '<b>61</b>', '<b>27</b>', '<b>900 = 812 + 61 + 27</b>']], num=(1, 2, 3, 4))
st5 = tbl(['Kiểm', 'Kết quả', 'Đạt?'], [['Tổng ba tầng = số dòng sao kê', '812 + 61 + 27 = 900', '<span class="p g">Đạt</span>'],
     ['Dòng sổ bị hai dòng sao kê nhận (cột KiemTrung = "TRÙNG")', '0 dòng', '<span class="p g">Đạt</span>'],
     ['Dòng sổ chưa khớp', '16 dòng (TK-B 13, TK-C 3), có trong bảng giải trình', '<span class="p a">Xem</span>'],
     ['So với tệp đáp án tháng 11', '0 dòng khác tầng', '<span class="p g">Đạt</span>']])
pages.append(('ba-tang', {'title': 'Dựng tệp đối chiếu ngân hàng tháng 11 theo từng bước', 'height': 620, 'mode': 'dung',
 'hint': 'Bấm "Bước tiếp" để đi từ hai bảng đầu vào đến bảng đối chiếu ba màu và trang tóm tắt.',
 'steps': [
  {'t': 'Hai bảng đầu vào', 'h': '<b>SaoKe</b> (khuôn chung 8 cột, 900 dòng)' + st1 + '<b>So112</b> (889 dòng)' + st1b,
   'n': 'Bảng sao kê từ truy vấn SaoKeChung (Module 2), bảng sổ từ So112Chung. Vài dòng mẫu của tháng 11; tệp thật có đủ 900 và 889 dòng.'},
  {'t': 'Thêm cột số hoá đơn tách được và đối tượng', 'h': st2,
   'n': 'Cột SoHD tách bằng REGEXEXTRACT; cột DoiTuong tra số tài khoản đối ứng trong danh mục (không đoán theo tên). Dòng phí A-0557 không có tài khoản đối ứng nên không có đối tượng.'},
  {'t': 'Cột Tầng, Khớp với, Lý do', 'h': st3,
   'n': 'Tầng 1 cần số tham chiếu hoặc số hoá đơn trùng; tầng 2 cần cùng đối tượng, lệch tối đa 3 ngày. B-0121 và B-0122 cùng 5.500.000 cùng ngày nhưng chỉ B-0122 có dòng sổ của đúng khách.'},
  {'t': 'Trang tóm tắt theo tài khoản', 'h': st4,
   'n': 'Tổng ba tầng phải bằng số dòng của từng tài khoản. Lệch một dòng là có công thức lọt dòng.'},
  {'t': 'Ba phép kiểm trước khi tin kết quả', 'h': st5,
   'n': 'Ba phép kiểm này nằm ngay trên trang tóm tắt. Đạt cả ba rồi mới chuyển 61 dòng khớp gần và 27 ngoại lệ cho người xem.'}]},
 f'{M3}/dung-tep-doi-chieu'))

# ---------- 18460 che dữ liệu (step-reveal) ----------
cids = ['A-0003', 'A-0491', 'B-0121', 'B-0154']
goc = tbl(['IdDong', 'Nội dung', 'Số tiền', 'Tên đối ứng', 'TK đối ứng'], [[i, S[i]['NoiDung'], m(S[i]['SoTien']), S[i]['TenDoiUng'], S[i]['TKDoiUng']] for i in cids], num=(2,))
def mark(cells, cols):
    return [f'<span style="background:#fde68a;color:#111827;padding:0 2px;border-radius:3px">{c}</span>' if j in cols else c for j, c in enumerate(cells)]
lo = tbl(['IdDong', 'Nội dung', 'Số tiền', 'Tên đối ứng', 'TK đối ứng'], [mark([i, S[i]['NoiDung'], m(S[i]['SoTien']), S[i]['TenDoiUng'], S[i]['TKDoiUng']], (1, 3, 4)) for i in cids], num=(2,))
khoa = tbl(['Loại', 'Mã giả', 'Tên thật', 'MST thật', 'Số TK thật', 'Tên viết tắt trên sao kê'],
 [['Khách hàng', 'KH039', 'Công ty TNHH Bình Nguyên Xanh', '0109111901', '690143092542', 'BINH NGUYEN XANH'],
  ['Khách hàng', 'KH023', 'Công ty TNHH Cẩm Tú Phương', '0109xxxxxx', '1739563970048', 'CAM TU PHUONG'],
  ['Khách hàng', 'KH012', 'Công ty TNHH Thiết bị Gia Bảo Khang', '0109xxxxxx', '706191581626', 'CTY TB GIA BAO KHANG']])
nuachung = tbl(['IdDong', 'Nội dung', 'Tên đối ứng', 'TK đối ứng'], [[i, f'<span style="background:#fbe4e1;color:#7f1d1d;padding:0 2px">{S[i]["NoiDung"]}</span>', che[i]['TenDoiUng'], che[i]['TKDoiUng']] for i in cids[:3]])
daChe = tbl(['IdDong', 'Nội dung', 'Số tiền', 'Tên đối ứng', 'TK đối ứng'], [[i, che[i]['NoiDung'], m(che[i]['SoTien']), che[i]['TenDoiUng'], che[i]['TKDoiUng']] for i in cids], num=(2,))
side = ['Sao kê gốc', 'Cột cần che', 'Bảng khoá', 'Che thiếu', 'Bản đã che', 'Gửi AI']
def sd(k): return [('*' if j == k else '') + x for j, x in enumerate(side)]
pages.append(('step-reveal-a', {'title': 'Che dữ liệu sao kê trước khi đưa lên AI: mã giả và bảng khoá', 'height': 640,
 'hint': 'Bấm "Bước tiếp" để đi từ sao kê gốc đến bản đã che được phép gửi ChatGPT.',
 'variants': [{'tab': 'Che sao kê', 'window': 'doi-chieu-thang-11.xlsx (trên máy của bạn)', 'steps': [
  {'t': 'Sao kê gốc trên máy', 'side': sd(0), 'h': goc, 'n': 'Bốn dòng của tháng 11 sau khi đưa về khuôn chung 8 cột. Bản này có tên khách, mã số thuế, số tài khoản: chỉ nằm trên máy.'},
  {'t': 'Tìm mọi chỗ lộ thông tin', 'side': sd(1), 'h': lo, 'n': 'Không chỉ cột Tên đối ứng và TK đối ứng: cột Nội dung cũng có tên khách (CAM TU PHUONG), mã số thuế (MST 0109111901) và tên cá nhân (NGUYEN VAN T).'},
  {'t': 'Bảng khoá: mã giả ↔ dữ liệu thật', 'side': sd(2), 'h': khoa + '<p style="font-size:13px;margin:6px 0 0">Tệp <b>bang-khoa-mau.xlsx</b>: 49 khách, 58 người bán, 6 nhân viên, 3 tài khoản công ty. Giữ trên máy, không đưa lên AI.</p>',
   'n': 'Mỗi khách một mã cố định (KH023 hôm nay, tháng sau vẫn là KH023), nên công cụ AI viết vẫn chạy đúng khi đổi về dữ liệu thật.'},
  {'t': 'Lỗi hay gặp: chỉ che cột tên', 'side': sd(3), 'h': nuachung + '<p style="font-size:13px;margin:6px 0 0">Trên 900 dòng tháng 11, cách che này còn lộ tên khách hoặc người bán ở <b>417 dòng</b>, qua cột Nội dung.</p>',
   'n': 'Phải thay cả trong Nội dung, thay tên dài trước, tên ngắn sau, rồi đếm số dòng còn lộ: phải bằng 0.'},
  {'t': 'Bản đã che', 'side': sd(4), 'h': daChe + '<p style="font-size:13px;margin:6px 0 0">Ngày, số tiền, số hoá đơn, số tham chiếu giữ nguyên. Dòng kiểm "còn lộ": <b>0 dòng</b>.</p>',
   'n': 'Đây là tệp sao-ke-thang-11-da-che.xlsx trong bộ khởi đầu. Tên cá nhân thành CA-NHAN, số tài khoản lạ thành TK-KHAC.'},
  {'t': 'Gửi AI và tra ngược trên máy', 'side': sd(5), 'h': '<div class="msg u">Đây là 6 dòng ngoại lệ đã che. Với mỗi dòng, đoán mẫu ngoại lệ, nêu căn cứ và việc cần làm.</div><div class="msg a">B-0121: KH012 chuyển 5.500.000, nội dung "CK TIEN HANG"... (AI trả lời bằng mã giả)</div><p style="font-size:13px;margin:6px 0 0">Bạn tra KH012 trong bảng khoá trên máy rồi mới ghi sổ. Không dán bảng khoá vào khung chat để "nhờ AI tra hộ".</p>',
   'n': 'AI chỉ cần cấu trúc và vài dòng mẫu đã che để viết công cụ; công cụ chạy trên dữ liệu thật ngay trên máy bạn.'}]}]},
 f'{M1}/che-du-lieu'))

# ---------- 18463 tải bảng kê từ cổng (step-reveal) ----------
side2 = ['Đăng nhập', 'Tra cứu hoá đơn', 'Điều kiện tìm', 'Ba loại riêng', 'Xuất Excel', 'Mở trong Excel']
def sd2(k): return [('*' if j == k else '') + x for j, x in enumerate(side2)]
fld = lambda a, b: f'<div class="fld"><b>{a}</b><pre>{b}</pre></div>'
ketqua = tbl(['Loại (kết quả kiểm tra)', 'Tệp', 'Số hoá đơn'], [['Đã cấp mã hoá đơn', 'trang "Có mã"', '390'], ['Cục Thuế đã nhận không mã', 'trang "Không mã"', '8'], ['Có mã khởi tạo từ máy tính tiền', 'trang "Máy tính tiền"', '54'], ['<b>Cộng</b>', '', '<b>452</b>']], num=(2,))
tt = tbl(['Số HĐ', 'Người bán', 'Tổng', 'Trạng thái', 'Hoá đơn liên quan'],
 [['0002518', 'NB013', '32.400.000', 'Hoá đơn bị thay thế', 'thay bởi 0002519 ngày 25/11'], ['0002519', 'NB013', '29.160.000', 'Hoá đơn thay thế', 'thay cho 0002518 ngày 09/11'], ['0004621', 'NB016', '19.440.000', 'Hoá đơn đã bị huỷ', '']],
 cls=['a', 'a', 'r'], num=(2,))
pages.append(('step-reveal-a', {'title': 'Tải bảng kê hoá đơn mua vào từ cổng hoá đơn điện tử (mô phỏng)', 'height': 600,
 'hint': 'Bấm "Bước tiếp" đi qua các màn hình tra cứu, xuất Excel bảng kê mua vào tháng 11. Màn hình vẽ lại, không phải ảnh chụp cổng thật.',
 'variants': [{'tab': 'Mua vào', 'window': 'Cổng hoá đơn điện tử (vẽ lại)', 'steps': [
  {'t': 'Đăng nhập bằng mã số thuế của công ty', 'side': sd2(0), 'h': fld('Tên đăng nhập', '0109xxxxxx (mã số thuế công ty)') + fld('Mật khẩu', '••••••••') + '<span class="btnm">Đăng nhập</span>',
   'n': 'Tài khoản của doanh nghiệp, do người được giao giữ. Không đưa mật khẩu, ảnh chụp màn hình chưa che lên AI.'},
  {'t': 'Tra cứu: chọn tab mua vào', 'side': sd2(1), 'h': '<span class="btnm">Tra cứu HĐĐT bán ra</span><span class="btnm" style="border-color:#14264a;font-weight:700">Tra cứu HĐĐT mua vào</span>',
   'n': 'Theo hướng dẫn của các nhà cung cấp phần mềm (MISA, 17/01/2026): menu Tra cứu → Tra cứu hoá đơn → tab mua vào hoặc bán ra. Tên nút trên cổng thật có thể khác.'},
  {'t': 'Điều kiện tìm: ngày lập, trạng thái, kết quả kiểm tra', 'side': sd2(2), 'h': fld('Ngày lập', 'Từ 01/11/2026 đến 30/11/2026') + fld('Trạng thái hoá đơn', 'Tất cả') + fld('Kết quả kiểm tra', 'Đã cấp mã hoá đơn') + '<span class="btnm">Tìm kiếm</span>',
   'n': 'Chọn khoảng ngày theo tháng. Giới hạn khoảng ngày và số dòng mỗi lần tải chưa có nguồn chính thức: tải theo từng tháng cho chắc.'},
  {'t': 'Tra riêng ba loại rồi gộp', 'side': sd2(3), 'h': ketqua,
   'n': 'Mỗi giá trị của "Kết quả kiểm tra" phải tra một lần. Quên loại không mã là thiếu hoá đơn điện, nước, viễn thông, phí ngân hàng.'},
  {'t': 'Xuất Excel, đặt tên theo tháng', 'side': sd2(4), 'h': '<span class="btnm">Xuất Excel</span><span class="btnm">Xuất XML (từng hoá đơn)</span>' + fld('Lưu vào', '2026-11/bang-ke-hoa-don-mua-vao-co-ma.xlsx\n2026-11/bang-ke-hoa-don-mua-vao-khong-ma.xlsx\n2026-11/bang-ke-hoa-don-mua-vao-may-tinh-tien.xlsx'),
   'n': 'Bảng kê Excel để đối chiếu; tệp XML là bản gốc có giá trị pháp lý của hoá đơn điện tử, lưu riêng theo năm/tháng/người bán.'},
  {'t': 'Mở trong Excel: đọc cột Trạng thái', 'side': sd2(5), 'h': tt,
   'n': 'Hoá đơn "bị thay thế" không còn tính; hoá đơn "thay thế" mới là số đúng. Hoá đơn "đã bị huỷ" không ghi sổ, không khấu trừ.'}]}]},
 f'{M2}/tai-bang-ke-hoa-don'))

# ---------- 18464 Power Query từng bước (step-reveal) ----------
side3 = ['Nguồn: thư mục', 'Gọi hàm theo tệp', 'Gộp', 'Số tiền có dấu', 'Kiểu dữ liệu', 'Kiểm số dòng, tổng']
def sd3(k): return [('*' if j == k else '') + x for j, x in enumerate(side3)]
code = lambda s: f'<div class="fld"><b>Mã M (trích)</b><pre>{s}</pre></div>'
pages.append(('step-reveal-a', {'title': 'Power Query gộp ba mẫu sao kê về khuôn chung 8 cột', 'height': 640,
 'hint': 'Bấm "Bước tiếp" để xem từng bước của truy vấn SaoKeChung và bảng kết quả sau mỗi bước.',
 'variants': [{'tab': 'SaoKeChung', 'window': 'Trình soạn thảo Power Query (vẽ lại)', 'steps': [
  {'t': 'Nguồn: cả thư mục tháng', 'side': sd3(0), 'h': code('Tep = Folder.Files(ThuMuc),\nLoc = Table.SelectRows(Tep, each Text.StartsWith([Name], "sao-ke-ngan-hang-"))') +
    tbl(['Name', 'Extension'], [['sao-ke-ngan-hang-A.xlsx', '.xlsx'], ['sao-ke-ngan-hang-B.csv', '.csv'], ['sao-ke-ngan-hang-C.xlsx', '.xlsx']]),
   'n': 'Tham số ThuMuc trỏ tới thư mục 01-du-lieu-thang-11. Tháng sau chỉ đổi thư mục (hoặc chép tệp mới vào) rồi bấm Làm mới tất cả.'},
  {'t': 'Mỗi ngân hàng một hàm chuẩn hoá', 'side': sd3(1), 'h': code('if Text.StartsWith([Name], "sao-ke-ngan-hang-A") then fnSaoKeA([Content])\nelse if ... "B" then fnSaoKeB([Content])\nelse if ... "C" then fnSaoKeC([Content])\nelse error Error.Record("Mẫu sao kê chưa biết", [Name])') +
    tbl(['Ngân hàng', 'Khác biệt', 'Hàm xử lý'], [['A', 'Ghi nợ / Ghi có tách hai cột', 'Ghi có - Ghi nợ'], ['B (CSV)', 'Ngày là chữ dd/mm/yyyy; một cột "So tien" có dấu', 'Date.FromText(..., [Format="dd/MM/yyyy"])'], ['C (USD)', '7 dòng tiêu đề thừa; cột C/D; dòng tổng ở cuối', 'Table.Skip(...,7), đổi dấu theo C/D']]),
   'n': 'Tệp tên lạ thì báo lỗi ngay, để không lặng lẽ bỏ sót một ngân hàng.'},
  {'t': 'Gộp ba bảng', 'side': sd3(2), 'h': code('Gop = Table.Combine(ThemBang[Bang])') +
    tbl(['IdDong', 'TaiKhoan', 'Ngay', 'SoThamChieu', 'NoiDung', 'SoTien'], [['A-0001', 'TK-A', '02/11/2026', 'FT2611068766', 'CAM TU PHUONG thanh toan cong no', '164.000.000'], ['B-0001', 'TK-B', '02/11/2026', '8857940464', 'TT HD 0001128 TRANG AN NGUYEN', '151.800.000'], ['C-0001', 'TK-C', '02/11/2026', 'TT2611C391071', 'OUTWARD TT TO CLOUDNEST SERVICES LTD ...', '-2.400,00']], num=(5,)),
   'n': 'Sau bước này cả ba ngân hàng cùng một khuôn: IdDong, TaiKhoan, Ngay, SoThamChieu, NoiDung, SoTien, TenDoiUng, TKDoiUng.'},
  {'t': 'Một cột số tiền có dấu', 'side': sd3(3), 'h': tbl(['Mẫu', 'Dòng gốc', 'SoTien'], [['A', 'Ghi nợ trống, Ghi có 164.000.000', '+164.000.000'], ['B', 'So tien "+151800000"', '+151.800.000'], ['C', 'Số tiền 2.400, Loại GD "D"', '-2.400,00']], num=(2,)),
   'n': 'Quy ước của khoá: tiền vào dương, tiền ra âm. Sổ 112 cũng theo quy ước này (Nợ 112 dương, Có 112 âm) nên hai bên so được với nhau.'},
  {'t': 'Đặt kiểu dữ liệu', 'side': sd3(4), 'h': code('Table.TransformColumnTypes(Khuon, {{"Ngay", type date}, {"SoTien", type number},\n  {"SoThamChieu", type text}, {"TKDoiUng", type text}, ...})'),
   'n': 'Số tài khoản, số tham chiếu để kiểu chữ (giữ số 0 ở đầu). Ngày của Ngân hàng B đọc theo định dạng cố định, không phụ thuộc vùng của máy.'},
  {'t': 'Kiểm: số dòng, tổng vào, tổng ra', 'side': sd3(5), 'h': tbl(['Tài khoản', 'Số dòng', 'Tổng tiền vào', 'Tổng tiền ra'], [['TK-A', '558', '7.960.625.160', '-8.327.490.100'], ['TK-B', '269', '5.675.925.450', '-3.316.784.000'], ['TK-C (USD)', '73', '88.926,23', '-75.545,00'], ['<b>Cộng dòng</b>', '<b>900</b>', '', '']], num=(1, 2, 3)),
   'n': 'Số dòng và hai tổng phải bằng tệp gốc của từng ngân hàng. Lệch là có dòng bị bỏ (thường là dòng tổng, dòng trống) hoặc đọc sai số.'}]}]},
 f'{M2}/power-query-tung-buoc'))

# ---------- 18458 khớp trong khung chat (chat-replay) ----------
pages.append(('chat-replay-a', {'title': 'Nhờ AI khớp 269 dòng sao kê trong khung chat: ba lỗi', 'height': 640, 'chatHeight': 400, 'chatHeightMobile': 440,
 'hint': 'Bấm "Tiếp" xem chị Ngân dán sao kê TK-B tháng 11 vào khung chat và nhờ AI khớp, rồi so với tệp Excel.',
 'user': 'Chị Ngân', 'steps': [
  {'r': 'u', 'h': 'Đây là 269 dòng sao kê TK-B tháng 11 và 264 dòng sổ 1121-B (đã che). Khớp từng dòng, cho tôi danh sách dòng chưa khớp và tổng tiền chưa khớp.', 'n': 'Cách làm quen tay: dán hết vào khung chat và chờ một bảng kết quả.'},
  {'r': 'a', 'h': 'Đã khớp <b>262/269</b> dòng. 7 dòng chưa khớp:<br>B-0096 3.750.000 · B-0154 15.000.000 · B-0168 30.000.000 · B-0207 15.000.000 · B-0218 2.200.000 · B-0228 12.000.000 · B-0269 200.000.000<br>==B-0121 5.500.000 → SB-0125== · ==B-0122 5.500.000 → SB-0125==<br>Tổng tiền chưa khớp: ==287.950.000==.',
   'n': 'Câu trả lời soạn sẵn để minh hoạ, viết theo kiểu lỗi hay gặp; cần chạy thật để thay. Nhìn qua thì gọn gàng và tự tin.'},
  {'r': 'u', 'h': 'B-0121 và B-0122 cùng khớp SB-0125 à? Sổ chỉ có một dòng 5.500.000 ngày 17/11.', 'n': '<b>Lỗi 1, khớp nhầm số tiền giống nhau:</b> hai khoản 5.500.000 cùng ngày bị gán vào một dòng sổ. Tra số tài khoản đối ứng thì B-0121 là KH012, B-0122 là KH027; SB-0125 ghi KH027.'},
  {'r': 'a', 'h': 'Xin lỗi, bạn đúng. B-0122 khớp SB-0125; B-0121 chưa khớp. Danh sách chưa khớp là 8 dòng.', 'n': '<b>Lỗi 2, bỏ sót:</b> danh sách vẫn thiếu các dòng phí, lãi (B-0208 -11.000, B-0267 312.450, B-0268 -22.000) và các khoản trả gộp, trả thiếu. Tệp Excel ra <b>18 ngoại lệ</b> ở TK-B, không phải 7 hay 8.'},
  {'r': 'u', 'h': 'Tổng 7 dòng anh liệt kê lúc đầu là bao nhiêu?', 'n': '<b>Lỗi 3, cộng sai:</b> bảy số trên cộng lại là 277.950.000, không phải 287.950.000. Một con số sai trong biên bản đối chiếu là đủ hỏng cả bảng giải trình.'},
  {'r': 'a', 'h': 'Tổng đúng là 277.950.000. Lần trước tôi cộng nhầm.', 'n': 'Hỏi lại thì AI sửa, nhưng bạn chỉ biết hỏi khi đã tự kiểm. Hỏi lại cùng câu ở cuộc trò chuyện mới, kết quả có thể khác lần trước.'},
  {'r': 'a', 'who': 'Tệp đối chiếu Excel (quy tắc ba tầng)', 'h': '<b>TK-B tháng 11:</b> 269 dòng = <span class="pg">236 khớp chắc</span> + <span class="pa">15 khớp gần</span> + <span class="pr">18 ngoại lệ</span>. B-0122 → SB-0125 (khớp gần); B-0121 ngoại lệ. Không dòng sổ nào bị nhận hai lần. Chạy lại bao nhiêu lần cũng ra đúng số này.',
   'n': 'Cùng dữ liệu, công cụ do AI viết chạy trong Excel: lần nào cũng ra một kết quả, ai cũng kiểm lại được bằng công thức.'}]},
 f'{M1}/khop-trong-khung-chat'))

# ---------- 18470 AI gợi ý ngoại lệ (chat-replay) ----------
six = ['A-0491', 'B-0121', 'B-0168', 'B-0154', 'B-0177', 'B-0190']
lines = '<br>'.join(f'{i} | {m(che[i]["SoTien"])} | {che[i]["NoiDung"]} | {che[i]["TKDoiUng"]}' for i in six)
sug = tbl(['Dòng', 'Gợi ý', 'Căn cứ', 'Độ chắc'], [
 ['A-0491', 'KH023 trả gộp HĐ 1181 + 1216', '1118, 1261 không phải HĐ của KH023; 10.800.000 + 7.700.000 = 18.500.000', 'Cao'],
 ['B-0121', 'KH012 trả HĐ 1197', 'TK-KH012; HĐ 1197 của KH012 đúng 5.500.000', 'Cao'],
 ['B-0168', 'KH031 trả trước theo hợp đồng 15/2026', 'Nội dung "UNG TRUOC 30 PHAN TRAM"', 'Cao'],
 ['B-0154', '==KH027, hoá đơn đang mở 15.000.000==', '==Tên gần giống, cùng số tiền==', '==Trung bình=='],
 ['B-0177', 'KH022 trả gộp HĐ 1183 + 1217 + 1272', '9.180.000 + 32.120.000 + 28.188.000 = 69.488.000', 'Cao'],
 ['B-0190', 'KH026 trả HĐ 1232, thiếu 11.000', 'HĐ 10.000.000; chênh bằng phí chuyển tiền', 'Cao']])
pages.append(('chat-replay-a', {'title': 'AI gợi ý cho 6 dòng ngoại lệ đã che, người duyệt', 'height': 660, 'chatHeight': 430, 'chatHeightMobile': 470,
 'hint': 'Bấm "Tiếp" xem chị Ngân gửi 6 dòng ngoại lệ đã che cho ChatGPT, nhận bảng gợi ý và duyệt từng dòng.',
 'user': 'Chị Ngân', 'steps': [
  {'r': 'u', 'h': 'Đây là 6 dòng ngoại lệ tháng 11 (đã che) và danh sách hoá đơn đang mở của các khách liên quan. Với mỗi dòng: gợi ý khách, hoá đơn, căn cứ, độ chắc. Không có căn cứ thì ghi "cần hỏi".<br><span class="mono" style="font-size:12px">' + lines + '</span>',
   'n': 'Chỉ gửi nhóm ngoại lệ (vài chục dòng), không gửi cả tháng. Dữ liệu là bản đã che: KHxxx, TK-KHxxx, CA-NHAN, TK-KHAC.'},
  {'r': 'a', 'h': sug, 'n': 'Câu trả lời soạn sẵn để minh hoạ; cần chạy thật để thay. Năm gợi ý có căn cứ kiểm được trong dữ liệu.'},
  {'r': 'u', 'h': 'B-0154: tài khoản chuyển là TK-KHAC, không có trong danh mục. Tôi không đồng ý gán cho KH027. Ghi "Không" và để cần hỏi.', 'n': '<b>Gợi ý sai bị bác:</b> người chuyển là cá nhân (CA-NHAN), số tài khoản lạ. "Tên gần giống, cùng số tiền" không phải căn cứ. Việc đúng: xin ngân hàng chứng từ, hỏi bộ phận kinh doanh.'},
  {'r': 'a', 'h': 'Đồng ý. B-0154: <b>cần hỏi</b>. Đề nghị xin ngân hàng chứng từ chi tiết và hỏi bộ phận kinh doanh; cuối tháng chưa rõ thì treo phải trả khác (338) theo số ngân hàng.', 'n': 'AI sửa theo căn cứ người đưa ra. Kết quả vẫn chỉ là gợi ý.'},
  {'r': 'a', 'who': 'Tệp đối chiếu: cột Gợi ý AI và Duyệt', 'h': tbl(['Dòng', 'Gợi ý AI', 'Duyệt'], [['A-0491', 'KH023 · HĐ 1181 + 1216', 'Đồng ý'], ['B-0121', 'KH012 · HĐ 1197', 'Đồng ý'], ['B-0168', 'KH031 · trả trước', 'Đồng ý'], ['B-0154', 'cần hỏi', 'Không'], ['B-0177', 'KH022 · 3 HĐ', 'Đồng ý'], ['B-0190', 'KH026 · HĐ 1232, phí 11.000', 'Đồng ý']], cls=['', '', '', 'r', '', '']) + '<span style="font-size:12px">5/6 gợi ý đúng. Không dòng nào tự đổi thành khớp: chị Ngân tra mã trong bảng khoá trên máy rồi mới ghi sổ.</span>',
   'n': 'Cột Gợi ý AI chỉ là chữ; tầng của dòng vẫn là Ngoại lệ cho tới khi người ghi sổ và chạy lại tệp.'}]},
 f'{M3}/ai-goi-y-ngoai-le'))

if __name__ == '__main__':
    for eng, d, path in pages:
        dd = HERE / eng / 'data'; dd.mkdir(exist_ok=True)
        slug = path.split('/')[-1]; jf = dd / f'{slug}.json'
        jf.write_text(json.dumps(d, ensure_ascii=False, indent=1))
        subprocess.run([sys.executable, str(HERE / 'build-a.py'), eng, str(jf), str(ROOT / path)], check=True)

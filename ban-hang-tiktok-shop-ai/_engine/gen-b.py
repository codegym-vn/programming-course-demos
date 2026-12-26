#!/usr/bin/env python3
"""Agent B khoá TTS: sinh data JSON cho các trang Module 4-5 từ bộ khởi đầu, rồi gọi build-b.py.
python3 _engine/gen-b.py   (đọc /Users/tuananhcan/Downloads/khoa-hoc-ai/_planning/TTS/bo-khoi-dau)"""
import json, re, csv, pathlib, subprocess, sys
HERE = pathlib.Path(__file__).parent
ROOT = HERE.parent
BK = pathlib.Path('/Users/tuananhcan/Downloads/khoa-hoc-ai/_planning/TTS/bo-khoi-dau')
OUT = HERE / 'data-b'
OUT.mkdir(exist_ok=True)
M4 = 'module-4-livestream-ban-hang-voi-ai'
M5 = 'module-5-tiep-thi-lien-ket-quang-cao-nhip-tuan'
PAGES = {}

def build(engine, name, data, dst):
    p = OUT / (name + '.json')
    p.write_text(json.dumps(data, ensure_ascii=False, indent=1))
    subprocess.run([sys.executable, str(HERE / 'build-b.py'), engine, str(p), str(ROOT / dst)], check=True)

def vnd(x):
    return f"{int(round(x)):,}".replace(',', '.')

# ---------- kịch bản live: 12 khối ----------
kb = (BK / '05-kich-ban-mau/kich-ban-live-60-phut.md').read_text()
rows = re.findall(r'^\| (\d+) \| (\d\d–\d\d) \| ([^|]+) \| ([^|]+) \| ([^|]+) \|$', kb, re.M)
loi = dict((int(n), (a.strip(), b.strip())) for n, a, b in re.findall(r'\*\*Khối (\d+) \([^)]*\) [^*]*\*\* "(.*?)"\nCâu then chốt \d+: "(.*?)"', kb, re.S))
dap = (BK / '_dap-an/05-dap-an-kich-ban-live.md').read_text()
thay = {}
for m in re.finditer(r'^\| (\d+) \| \d+ \([^)]*\) \| "(.*?)" \| ([^|]+) \| ([^|]+) \| "(.*?)" \|$', dap, re.M):
    thay[int(m.group(1))] = (m.group(2), m.group(3).strip(), m.group(4).strip(), m.group(5))
KIND = {1: 'giu', 2: 'sp', 3: 'td', 4: 'hd', 5: 'ud', 6: 'chot', 7: 'sp', 8: 'td', 9: 'hd', 10: 'ud', 11: 'chot', 12: 'chot'}

def gio(ph):
    a, b = ph.split('–')
    return f"20:{a}–{'21:00' if b == '60' else '20:' + b}"

blocks = []
for n, ph, mt, ghim, phu in rows:
    n = int(n)
    ld, tc = loi[n]
    note = ''
    if n in thay:
        note = 'Câu then chốt ở khối này đã được sửa ở bước soát danh sách câu cấm (bài tiếp theo): bản AI nháp có một câu rủi ro.'
        tc = thay[n][3]
    if n == 8:
        mt = 'Trình diễn đo nhiệt độ (bản 2)'
        ld = ('Rót nước sôi vào bình từ 8 giờ sáng, giờ Linh mở nắp đo trước ống kính cho cả nhà xem nhiệt độ còn bao nhiêu. '
              'Chỉ đọc 3 thông số chính: 500 ml, giữ nóng 12 giờ, giữ lạnh 24 giờ (phòng 25 độ, rót đầy, đóng kín). '
              'Cả nhà đoán xem còn bao nhiêu độ, thả số vào bình luận nha.')
        note = ('Bản 1 đọc liền phiếu thông số 5 phút và người xem rơi mạnh ở khối này (xem bài đọc số sau phiên). '
                'Bản 2 đổi thành trình diễn đo nhiệt độ, xen câu hỏi cho người xem. ' + note)
        ghim = 'CG-Thermo 500'
        phu = 'Cầm nhiệt kế, đưa sát ống kính; đọc to vài con số người xem đoán'
    blocks.append(dict(n=n, phut=ph, gio=gio(ph), muc_tieu=mt.strip(), ghim=ghim.strip(), nguoi_phu=phu.strip(),
                       loi_dan=ld, then_chot=tc, kind=KIND[n], ghi_chu=note))
PAGES['kich-ban'] = dict(title='Kịch bản live 60 phút theo khối 5 phút', height=610,
    hint='Bấm từng khối để xem mục tiêu, lời dẫn mẫu, câu then chốt, sản phẩm ghim và việc người phụ. Kịch bản phiên 20:00–21:00 của CodeGym Home (giả định), bản đã soát câu cấm.',
    blocks=blocks)
build('dong-thoi-gian', 'kich-ban', PAGES['kich-ban'], f'{M4}/4-1-chuan-bi-phien-live/kich-ban-12-khoi')

# ---------- soát câu cấm (18672) ----------
tc_goc = [loi[n][1] for n in range(1, 13)]
prompt = re.search(r'```text\n(.*?)```', (BK / '01-ho-so-san-pham/danh-sach-cau-cam.md').read_text(), re.S).group(1).strip()
risky = {n: dict(nhom=v[1], ly_do=v[2], thay=v[3]) for n, v in thay.items()}
PAGES['soat'] = dict(title='Soát 12 câu then chốt của kịch bản live với danh sách câu cấm', height=700,
    hint='Bấm Bước tiếp để xem AI soát 12 câu then chốt trong kịch bản live AI nháp của CodeGym Home (giả định) với danh sách câu cấm, rồi người duyệt lần cuối.',
    lines=tc_goc, risky=risky, prompt=prompt,
    check=['Câu thay chỉ dùng thông số có trong hồ sơ sản phẩm (500 ml, 12 giờ nóng, 24 giờ lạnh, 349.000 đồng, 249.000 đồng flash sale)',
           'Giá flash sale và combo đã cài đúng trên sàn trước giờ live, đúng giờ 20:20–20:25',
           'Không còn câu "nhất", "tuyệt đối", giá gốc ảo, công dụng sức khoẻ, chê shop khác',
           'Đọc to cả kịch bản một lượt, sửa chữ cho đúng giọng chị Linh',
           'Chị Linh ký duyệt: shop và người dẫn chịu trách nhiệm lời nói trong phiên'],
    steps=[dict(t='Kịch bản AI nháp: 12 câu then chốt', mode=0, n='Đây là 12 câu then chốt trong bản AI nháp, chưa soát. Đọc qua: bạn thấy câu nào rủi ro?'),
           dict(t='Dán câu lệnh soát vào Project "CodeGym Home"', mode='prompt', n='Project đã nạp sẵn hồ sơ sản phẩm và danh sách câu cấm, nên câu lệnh chỉ cần nói việc phải làm và dạng bảng trả về.'),
           dict(t='AI tô đỏ 4 câu rủi ro và ghi lý do', mode=1, n='AI đánh dấu 4/12 câu: câu 2, 5, 8, 9. Tám câu còn lại không rủi ro. AI có thể sót hoặc báo thừa: người vẫn đọc lại cả 12 câu.'),
           dict(t='AI đề xuất câu thay, chỉ dùng thông số trong hồ sơ', mode=2, n='Câu thay nói bằng thông số và trình diễn thật, không hứa hẹn. Kiểm từng số với hồ sơ: 500 ml, 320 g, 349.000 đồng, 249.000 đồng, trên 60 độ sau 12 giờ.'),
           dict(t='Người duyệt lần cuối trước giờ lên sóng', mode='check', n='AI soát trước, người quyết. Trong phiên, lời nói là của người dẫn, không phải của AI.')])
build('step-reveal-b', 'soat', PAGES['soat'], f'{M4}/4-1-chuan-bi-phien-live/soat-cau-cam')

# ---------- bình luận live (18674), phiên 5 ----------
bo = (BK / '07-bo-tra-loi-mau.md').read_text()
mau = {int(n): a for n, a in re.findall(r'^(\d+)\. \*\*.*?\*\* "(.*?)"$', bo, re.M)}
v5 = {int(r['Phút']): int(r['Người xem cùng lúc']) for r in csv.DictReader(open(BK / '06-so-lieu-live/phien-5-theo-phut.csv', encoding='utf-8-sig'))}
ghim = {b['n']: b['ghim'] for b in blocks}
bl = list(csv.DictReader(open(BK / '07-binh-luan-live.csv', encoding='utf-8-sig')))
nhan = {r['ma']: r['ten_chu_de'] for r in csv.DictReader(open(BK / '_dap-an/07-nhan-chu-de-binh-luan.csv', encoding='utf-8-sig'))}
COLOR = {'Giá, ưu đãi': 'var(--acc)', 'Chê, nghi ngờ': 'var(--r)', 'Hỏi công dụng ngoài hồ sơ': 'var(--r)', 'So sánh': 'var(--y)', 'Chốt đơn': 'var(--g)'}
H_DOC = 'Đọc to câu hỏi rồi trả lời theo câu mẫu, nói bằng giọng mình.'
# text bình luận -> (số câu mẫu hoặc None, câu trả lời viết tay nếu None, việc người dẫn, việc người phụ, ghi chú)
MAP = {
 'mới vào, đang bán gì vậy': (None, 'Chào bạn mới vào! Tối nay Linh giới thiệu bình CG-Thermo 500: nắp khoá lật ngược không rỉ, giữ nóng 12 giờ. Bấm giỏ hàng để xem nha.', 'Chào tên người mới, tóm 3 điều chính như khối dành cho người mới vào.', 'Kiểm sản phẩm đang ghim đúng khối; nhắc người dẫn nếu đã lâu chưa tóm lại.', 'Không có trong bộ 30 câu: dùng câu tóm cho người mới vào trong kịch bản.'),
 'bình mấy ml vậy': (5, None, H_DOC, 'Mở nhóm "Dung tích, kích thước" trong ghi chú, đọc câu 5 cho người dẫn.', ''),
 'để vừa hộc xe không ạ': (6, None, H_DOC, 'Đưa bình sát ống kính cạnh thước dây nếu có.', 'Câu mẫu không hứa "vừa mọi hộc xe": nói kích thước, để khách tự đo.'),
 'so với bình bên kia thì sao': (26, None, 'Không nhắc tên, không chê shop khác; chỉ nói điểm của bình mình.', 'Đưa nắp khoá gạt lên khung hình.', 'Chê shop khác thuộc nhóm "so sánh hạ thấp đối thủ" trong danh sách câu cấm.'),
 'đựng nước có ga được không': (19, None, H_DOC, 'Ghi câu hỏi vào danh sách "câu hỏi hay gặp" để làm video.', ''),
 'nhìn mỏng vậy giữ nhiệt được không': (24, None, 'Trả lời bằng thông số có điều kiện đo, hẹn trình diễn đo nhiệt độ.', 'Chuẩn bị nhiệt kế cho khối trình diễn.', ''),
 'hàng nhái à, sao rẻ vậy': (23, None, 'Cảm ơn trước, không cãi; trả lời bằng thông số và trình diễn ngay.', 'Đưa bình đầy nước, khăn giấy để người dẫn lật ngược 30 giây.', 'Không xoá, không chặn bình luận chỉ vì khách chê; chỉ ẩn bình luận xúc phạm hoặc lừa đảo.'),
 'Giá bao nhiêu vậy shop?': (1, None, H_DOC, 'Nhìn đồng hồ: trước 20:20 thì nhắc flash sale, sau 20:25 thì nói giá thường.', 'Giá đổi theo khối: trước giờ live Tùng sửa câu giá trong ghi chú cho đúng phiên.'),
 'flash sale còn suất không?': (None, 'Còn [số suất trên màn hình flash sale] suất bạn ơi, tới 20:25 hoặc hết suất.', 'Đọc đúng số Tùng báo, không tự đoán.', 'Nhìn màn hình flash sale trên máy thứ hai, báo đúng số suất còn lại.', 'Nói sai số suất để hối thúc là "khan hiếm giả" (nhóm 6 trong danh sách câu cấm).'),
 'có mã giảm thêm không shop': (3, None, H_DOC, 'Không tạo mã mới giữa phiên nếu chị Linh chưa duyệt.', ''),
 'sao hôm trước thấy giá khác': (4, None, H_DOC, 'Mở giỏ hàng kiểm giá đang hiện.', ''),
 'giá combo bao nhiêu': (2, None, H_DOC, 'Đổi ghim sang combo khi tới khối 10.', ''),
 'đắt quá': (25, None, 'Đồng cảm một câu, đưa lựa chọn có thật (flash sale, combo), không ép.', 'Không có.', ''),
 'bao lâu thì nhận được hàng?': (8, None, 'Không hứa số ngày; nói thời gian gửi của shop và chỗ xem thời gian giao.', 'Không có.', 'Hứa "giao trong 1 ngày" là hứa ngoài chính sách (nhóm 7).'),
 'giao Đà Nẵng mấy ngày': (8, None, 'Như câu trên: thời gian giao hiện ở bước đặt hàng theo đơn vị vận chuyển của sàn.', 'Không có.', ''),
 'giao có bị móp không shop': (10, None, H_DOC, 'Đưa hộp xốp chống sốc lên khung hình.', ''),
 'bình móp có đổi không': (13, None, H_DOC, 'Không có.', ''),
 'bảo hành bao lâu shop': (15, None, H_DOC, 'Không có.', ''),
 'uống nước bình này có tốt cho dạ dày không': (28, None, 'Nói rõ bình chỉ giữ nhiệt, không nói về sức khoẻ.', 'Ghi câu hỏi vào danh sách "câu nhạy cảm" để rà lại kịch bản phiên sau.', 'Câu hỏi công dụng ngoài hồ sơ: không có căn cứ thì không khẳng định, dù khách gợi ý.'),
 'có giúp giảm cân không': (28, None, 'Như câu 28: bình chỉ giữ nóng, giữ lạnh; không nói về sức khoẻ, cân nặng.', 'Không có.', 'Sản phẩm quản lý cân nặng còn thuộc nhóm sàn không hỗ trợ.'),
 'đựng sữa cho con được không': (None, 'Hồ sơ chỉ ghi sữa nên uống trong ngày. Linh kiểm lại rồi trả lời bạn qua chat của sàn nha.', 'Không đoán; hẹn trả lời qua chat.', 'Ghi câu hỏi vào danh sách "cần người kiểm", nhắn khách sau phiên.', 'Không có trong bộ 30 câu: áp dụng nguyên tắc "hồ sơ không có thì kiểm lại rồi trả lời".'),
 'đặt rồi nha shop': (None, 'Cảm ơn bạn nha! Tùng kiểm đơn giúp bạn, shop gửi trong 24 giờ sau khi đơn xác nhận.', 'Cảm ơn tên khách, nhắc người khác bấm giỏ hàng.', 'Kiểm đơn trên máy thứ hai.', ''),
 'live nói thì hay lắm': (None, 'Linh lật ngược bình 30 giây ngay đây, bạn xem tận mắt nha.', 'Không cãi; trình diễn thay cho lời nói.', 'Đưa bình đầy nước và khăn giấy.', 'Không có trong bộ 30 câu: khách nghi ngờ thì trình diễn, không hứa thêm.'),
 'tối nay có quà không': (3, None, 'Chỉ nói ưu đãi đã cài; không hứa quà.', 'Không có.', 'Quà chưa cài trên sàn mà vẫn hứa là "khuyến mại không đúng thật".'),
 'có cho vào máy rửa bát được không': (18, None, H_DOC, 'Không có.', ''),
}
seen = set(); cms = []
for r in bl:
    t = r['Bình luận']
    if t in MAP and t not in seen:
        seen.add(t)
        n, own, host, helper, note = MAP[t]
        mm = int(r['Thời điểm trong phiên (phút:giây)'].split(':')[0]); k = int(r['Khối kịch bản'])
        cms.append(dict(time=r['Thời điểm trong phiên (phút:giây)'], block=k, user=r['Tên hiển thị (đã đổi)'], text=t,
                        topic=nhan[r['Mã']], color=COLOR.get(nhan[r['Mã']], 'var(--tq)'), viewers=v5.get(mm, ''), pin=ghim[k],
                        src=(f'Câu mẫu số {n} trong bộ trả lời mẫu' if n else 'Không có sẵn trong bộ 30 câu'),
                        answer=(mau[n] if n else own), host=host, helper=helper, note=note))
assert len(cms) == len(MAP), (len(cms), set(MAP) - seen)
PAGES['binh-luan'] = dict(title='Bình luận trong phiên live và bộ trả lời mẫu', height=560,
    hint=f'Bình luận chọn lọc của phiên 5 (26/11/2026) chạy như trong live. Bấm một bình luận để xem câu trả lời mẫu, việc người dẫn và người phụ làm. Tên hiển thị đã đổi, số liệu giả định.',
    comments=cms)
build('binh-luan-live', 'binh-luan', PAGES['binh-luan'], f'{M4}/4-2-trong-va-sau-phien-live/binh-luan-live')

# ---------- biểu đồ người xem theo phút (18675) ----------
tong = list(csv.DictReader(open(BK / '06-so-lieu-live/tong-hop-6-phien.csv', encoding='utf-8-sig')))
mt1 = {b['n']: b['muc_tieu'] for b in blocks}
mt_ban1 = dict(mt1); mt_ban1[8] = 'Thông số chi tiết (đọc liền phiếu thông số)'
GOI_Y = {
 1: 'Đầu phiên người xem tăng dần là bình thường. Giữ người vào sớm bằng một lời hứa cụ thể ("ở lại tới phút 10 xem lật ngược bình").',
 2: 'Giới thiệu sản phẩm chủ lực: nói 3 thông số chính, đừng đọc cả phiếu.',
 3: 'Trình diễn thường giữ người tốt. Làm chậm, để người xem thấy rõ khăn giấy khô.',
 4: 'Hỏi đáp giảm nhẹ là thường. Chọn câu hỏi nhiều người hỏi; đọc to câu hỏi trước khi trả lời.',
 5: 'Ưu đãi có giờ kéo người xem và đơn lên cao nhất phiên. Nói đúng giờ, đúng số suất đã cài.',
 6: 'Sau flash sale người xem giảm nhẹ. Tóm lại cho người mới vào, nhắc giỏ hàng.',
 7: 'Đổi sang sản phẩm thứ hai thường giảm người xem: nói một câu nối ("ai mang cơm đi làm xem cái này") trước khi đổi ghim.',
 9: 'Hỏi đáp và đánh giá khách: giữ câu ngắn, xen trình diễn.',
 10: 'Ưu đãi combo kéo người xem lên lần hai. Đổi ghim sang combo đúng đầu khối.',
 11: 'Sau ưu đãi combo người xem giảm là thường. Lặp lại cho người mới vào: tóm 3 điều, nhắc ưu đãi còn hiệu lực.',
 12: 'Cuối phiên giảm là bình thường. Hẹn giờ phiên sau và ghi câu hỏi chưa trả lời để làm video.'}
G8_1 = ('Khối 8 bản 1 đọc liền phiếu thông số 5 phút: người xem rời đi, gần như không có đơn. '
        'Sửa cho phiên sau: đổi thành trình diễn đo nhiệt độ (rót nước sôi từ sáng, đo trước ống kính), chỉ đọc 3 thông số chính, xen câu hỏi cho người xem.')
G8_2 = 'Khối 8 bản 2 đã đổi thành trình diễn đo nhiệt độ: người xem giữ được, có đơn trở lại. Giữ cách làm này.'
sess = []
for r in tong:
    ma = r['Phiên']; n = int(ma[1:])
    rows_ = list(csv.DictReader(open(BK / f'06-so-lieu-live/phien-{n}-theo-phut.csv', encoding='utf-8-sig')))
    vw = [int(x['Người xem cùng lúc']) for x in rows_]; od = [int(x['Số đơn']) for x in rows_]
    ban2 = 'Bản 2' in r['Bản kịch bản']
    bl_ = []
    for k in range(12):
        seg = vw[k*5:k*5+5]; avg = sum(seg) / 5
        prev = sum(vw[(k-1)*5:k*5]) / 5 if k else None
        delta = round((avg - prev) / prev * 100) if prev else 0
        mt = (mt1 if ban2 else mt_ban1)[k+1]
        gy = (G8_2 if ban2 else G8_1) if k == 7 else GOI_Y[k+1]
        bl_.append(dict(phut=f'{k*5:02d}–{k*5+5:02d}', muc_tieu=mt, avg=round(avg), delta=delta, start=seg[0], end=seg[-1], orders=sum(od[k*5:k*5+5]), goi_y=gy))
    weakest = min(range(12), key=lambda k: bl_[k]['end'] - bl_[k]['start']) + 1
    sess.append(dict(ma=ma, ngay=r['Ngày'], thu=r['Thứ'], ban=r['Bản kịch bản'], viewers=vw, orders=od, blocks=bl_, weakest=weakest))
PAGES['bieu-do'] = dict(title='Người xem cùng lúc theo phút của 6 phiên live', height=620,
    hint='Chọn phiên, bấm một khối (K1–K12) để xem người xem trung bình, mức giảm so với khối trước, số đơn và gợi ý sửa. Số liệu 6 phiên của CodeGym Home (giả định).',
    sessions=sess, default_session=2, compare=5, max_v=(max(max(x['viewers']) for x in sess)//100+1)*100)
build('bieu-do-live', 'bieu-do', PAGES['bieu-do'], f'{M4}/4-2-trong-va-sau-phien-live/phut-roi-nguoi-xem')
print('weakest', [(x['ma'], x['weakest'], x['blocks'][x['weakest']-1]['end']-x['blocks'][x['weakest']-1]['start']) for x in sess])

# ---------- bảng 40 nhà sáng tạo (18679) ----------
import openpyxl
wb = openpyxl.load_workbook(BK / '08-nha-sang-tao.xlsx')
ts = wb['Trong-so']
ngach_diem = {r[0]: r[1] for r in ts.iter_rows(min_row=9, values_only=True) if r[0]}
wts = [(ts.cell(row=i, column=1).value, ts.cell(row=i, column=2).value) for i in range(2, 6)]
tran = ts['B6'].value
ns = []
for r in wb['Nha-sang-tao'].iter_rows(min_row=2, values_only=True):
    if not r[0]: continue
    ns.append(dict(ma=r[0], kenh=r[1], ngach=r[2], theo_doi=r[3], don=r[4], xem=r[5], tt=r[6], hh=r[7], phi=r[8], ngach_diem=ngach_diem[r[2]]))
NAMES = ['Đơn bán qua liên kết 30 ngày', 'Đúng ngách', 'Tỉ lệ tương tác', 'Người xem thật (xem/theo dõi)']
PAGES['creator'] = dict(title='Xếp hạng 40 nhà sáng tạo tiếp thị liên kết theo trọng số', height=690,
    hint='Kéo trọng số để xem thứ hạng 40 nhà sáng tạo đổi thế nào; bấm "Xếp theo người theo dõi" để so. Bấm một hàng xem thư mời AI soạn. Tên kênh, số liệu giả định.',
    weights=[dict(name=NAMES[i], v=w[1]) for i, w in enumerate(wts)], tran=tran, rows=ns)
build('bang-creator', 'creator', PAGES['creator'], f'{M5}/5-1-mo-rong-don-va-van-hanh-deu/xep-hang-nha-sang-tao')

# ---------- ROI hoà vốn (18681) ----------
lai_j = json.loads((BK / '_dap-an/03-ket-qua-lai.json').read_text())['kich_ban']['Cơ bản']
qc = json.loads((BK / '_dap-an/09-dap-an-quang-cao.json').read_text())
von = 120000 + 7000  # hồ sơ sản phẩm SP01: giá vốn + đóng gói
phi = lai_j['tong'] - von
assert lai_j['gia'] - von - phi == lai_j['lai']
PAGES['roi'] = dict(title='Máy tính ROI hoà vốn và lãi lỗ 14 ngày quảng cáo', height=600,
    hint='Sửa giá bán, giá vốn, phí để xem ROI hoà vốn đổi thế nào; bấm từng cột để xem lợi nhuận sau quảng cáo và gợi ý theo ROI 3 ngày. Quảng cáo 14 ngày cho CG-Thermo 500 (giả định); phí theo bảng tính lãi của khoá.',
    gia=lai_j['gia'], von=von, phi=phi,
    days=[dict(ngay=d['ngay'], chi=d['chi'], don=d['don'], gmv=d['gmv']) for d in qc['ngay']])
build('may-tinh-roi-b', 'roi', PAGES['roi'], f'{M5}/5-1-mo-rong-don-va-van-hanh-deu/roi-hoa-von')

if __name__ == '__main__':
    print('xong', len(blocks), 'khối')

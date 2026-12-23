"""Sinh website giả lập (hai bản chụp T1 và T2) cho khoá Theo dõi Giá / Tuyển dụng.

Chạy: python tao_web_mau.py
Kết quả: web/T1, web/T2 và web-mau.zip (gói cho học viên tải về).
Mọi cửa hàng, công ty, sản phẩm và số liệu đều là hư cấu, chỉ dùng để học.
"""
import html
import json
import shutil
import zipfile
from pathlib import Path

GOC = Path(__file__).resolve().parent
WEB = GOC / "web"
NGAY = {"T1": "2026-12-21", "T2": "2026-12-22"}

# (mã, tên, slug, giá gốc gạch ngang hoặc None, (giá, tình trạng) T1, (giá, tình trạng) T2)
# None ở một bản chụp nghĩa là sản phẩm không có trên web ở thời điểm đó.
CON, HET = "Còn hàng", "Hết hàng"
SAN_PHAM = [
    ("SP01", "Laptop Nova 14", "laptop-nova-14", "17.990.000 ₫",
     ("15.990.000 ₫", CON), ("13.990.000 ₫", CON)),
    ("SP02", "Điện thoại Luma X", "dien-thoai-luma-x", "13.490.000 ₫",
     ("12.490.000 ₫", CON), ("11.990.000 ₫", CON)),
    ("SP03", "Tai nghe Sora Air", "tai-nghe-sora-air", None,
     ("1.290.000đ", CON), ("990.000đ", CON)),
    ("SP04", "Màn hình Vega 27 inch", "man-hinh-vega-27", "4.200.000 ₫",
     ("3,5 triệu", CON), ("3,5 triệu", CON)),
    ("SP05", "Bàn phím cơ Kite 75", "ban-phim-co-kite-75", None,
     ("890.000 đ", CON), ("890.000 đ", HET)),
    ("SP06", "Chuột không dây Miko", "chuot-khong-day-miko", None,
     ("349K", HET), ("349K", CON)),
    ("SP07", "Máy tính bảng Tab Nori", "may-tinh-bang-tab-nori", None,
     ("7.990.000 ₫", CON), ("8.490.000 ₫", CON)),
    ("SP08", "Loa bluetooth Bora", "loa-bluetooth-bora", None,
     ("1,2 triệu", CON), ("1.020.000 ₫", CON)),
    ("SP09", "Ổ cứng SSD Volt 1TB", "o-cung-ssd-volt-1tb", None,
     ("2.150.000 VNĐ", CON), ("1.890.000 VNĐ", CON)),
    ("SP10", "Webcam Pixa HD", "webcam-pixa-hd", None,
     ("650.000 ₫", CON), ("650.000 ₫", CON)),
    ("SP11", "Router Wifi Zeta 6", "router-wifi-zeta-6", None,
     ("Liên hệ", CON), ("1.750.000 ₫", CON)),
    ("SP12", "Sạc nhanh Ampa 65W", "sac-nhanh-ampa-65w", None,
     ("459.000 ₫", CON), None),
    ("SP13", "Đồng hồ Orbit", "dong-ho-orbit", None,
     None, ("2.990.000 ₫", CON)),
]
MA_TREN_TRANG_TINH = ["SP01", "SP02", "SP03", "SP04", "SP05", "SP06"]
MOI_TRANG_SP = 4

# (mã, chức danh, slug, công ty, nơi làm việc, lương, có ở T1, có ở T2)
VIEC_LAM = [
    ("VL101", "Lập trình viên Python", "lap-trinh-vien-python", "Demo Sao Biển", "Hà Nội", "25–40 triệu", 1, 1),
    ("VL102", "Nhân viên Marketing Online", "nhan-vien-marketing-online", "Demo Lúa Vàng", "TP. HCM", "12 - 18 triệu", 1, 1),
    ("VL103", "Chuyên viên Phân tích Dữ liệu", "chuyen-vien-phan-tich-du-lieu", "Demo Mây Xanh", "Đà Nẵng", "20–30 triệu", 1, 1),
    ("VL104", "Kế toán Tổng hợp", "ke-toan-tong-hop", "Demo Hải Đăng", "Hà Nội", "Thỏa thuận", 1, 1),
    ("VL105", "Kỹ sư Kiểm thử Tự động", "ky-su-kiem-thu-tu-dong", "Demo Sao Biển", "Hà Nội", "Từ 18 triệu", 1, 1),
    ("VL106", "Trưởng nhóm Python Backend", "truong-nhom-python-backend", "Demo Mây Xanh", "TP. HCM", "Tới 55 triệu", 1, 1),
    ("VL107", "Nhân viên Hành chính", "nhan-vien-hanh-chinh", "Demo Lúa Vàng", "Hà Nội", "9–12 triệu", 1, 0),
    ("VL108", "Thực tập sinh Python", "thuc-tap-sinh-python", "Demo Hải Đăng", "Đà Nẵng", "4–6 triệu", 1, 1),
    ("VL109", "Kỹ sư Dữ liệu Python", "ky-su-du-lieu-python", "Demo Sao Biển", "Từ xa", "35–50 triệu", 0, 1),
    ("VL110", "Chuyên viên E-commerce", "chuyen-vien-e-commerce", "Demo Lúa Vàng", "TP. HCM", "15–22 triệu", 0, 1),
    ("VL111", "Lập trình viên Python (Tự động hoá)", "lap-trinh-vien-python-tu-dong-hoa", "Demo Mây Xanh", "Hà Nội", "Thỏa thuận", 0, 1),
]
MOI_TRANG_VL = 4

ROBOTS = """# robots.txt của website giả lập
User-agent: *
Disallow: /gio-hang/
Disallow: /tai-khoan/
Disallow: /tim-kiem-noi-bo
Crawl-delay: 1
"""

CSS = """*{box-sizing:border-box}
body{margin:0;font:16px/1.5 system-ui,sans-serif;color:#1f2937;background:#f3f4f6}
header{background:#1e3a8a;color:#fff;padding:14px 24px}
header a{color:#fff;margin-right:18px}
main{max-width:960px;margin:0 auto;padding:20px}
.ghi-chu{background:#fef3c7;padding:8px 12px;border-radius:6px;font-size:14px}
.luoi{display:grid;grid-template-columns:repeat(auto-fill,minmax(210px,1fr));gap:14px;margin:16px 0}
.san-pham,.tin{background:#fff;border:1px solid #d1d5db;border-radius:8px;padding:14px}
.tin{margin:12px 0}
.gia-cu{color:#6b7280;text-decoration:line-through;margin-right:8px;font-size:14px}
.gia-ban,.luong{color:#b91c1c;font-weight:700}
button{padding:8px 16px;font-size:16px;cursor:pointer}
"""

KHUNG = """<!DOCTYPE html>
<html lang="vi">
<head>
<meta charset="utf-8">
<title>{tieu_de}</title>
<link rel="stylesheet" href="{goc}kieu.css">
</head>
<body>
<header><a href="{goc}index.html">Trang chủ</a><a href="{goc}khuyen-mai.html">Khuyến mãi</a><a href="{goc}san-pham.html">Sản phẩm</a><a href="{goc}viec-lam.html">Việc làm</a></header>
<main>
<p class="ghi-chu">Website giả lập phục vụ học tập. Mọi thông tin đều là hư cấu.</p>
{than}
</main>
</body>
</html>
"""

JS_SAN_PHAM = """// Trang sản phẩm: dữ liệu chỉ xuất hiện sau khi JavaScript chạy.
const TRE_MS = 800;
const khung = document.querySelector('#danh-sach');
const nut = document.querySelector('#xem-them');
let trang = 1;

function taoThe(sp) {
  const the = document.createElement('article');
  the.className = 'san-pham';
  the.dataset.ma = sp.ma;
  the.innerHTML = '<h2 class="ten"></h2><p class="gia"></p>' +
    '<p class="tinh-trang"></p><a class="chi-tiet">Xem chi tiết</a>';
  the.querySelector('.ten').textContent = sp.ten;
  const gia = the.querySelector('.gia');
  if (sp.gia_cu) {
    const cu = document.createElement('span');
    cu.className = 'gia-cu';
    cu.textContent = sp.gia_cu;
    gia.append(cu);
  }
  const ban = document.createElement('span');
  ban.className = 'gia-ban';
  ban.textContent = sp.gia;
  gia.append(ban);
  the.querySelector('.tinh-trang').textContent = sp.tinh_trang;
  the.querySelector('.chi-tiet').href = sp.link;
  return the;
}

async function taiTrang() {
  nut.disabled = true;
  const tra = await fetch('du-lieu-trang/san-pham-' + trang + '.json');
  const goi = await tra.json();
  setTimeout(() => {
    if (trang === 1) khung.textContent = '';
    goi.san_pham.forEach(sp => khung.append(taoThe(sp)));
    nut.disabled = false;
    nut.hidden = !goi.con_trang_sau;
    trang += 1;
  }, TRE_MS);
}

nut.addEventListener('click', taiTrang);
taiTrang();
"""

JS_VIEC_LAM = """// Trang việc làm: lọc theo từ khoá và phân trang bằng JavaScript.
const TRE_MS = 600;
const MOI_TRANG = 4;
const khung = document.querySelector('#danh-sach-tin');
const o = document.querySelector('#tu-khoa');
const truoc = document.querySelector('#trang-truoc');
const sau = document.querySelector('#trang-sau');
const so = document.querySelector('#so-trang');
let tatCa = [], dangLoc = [], trang = 1;

function ve() {
  const tong = Math.max(1, Math.ceil(dangLoc.length / MOI_TRANG));
  khung.textContent = dangLoc.length ? '' : 'Không có tin phù hợp.';
  dangLoc.slice((trang - 1) * MOI_TRANG, trang * MOI_TRANG).forEach(t => {
    const the = document.createElement('article');
    the.className = 'tin';
    the.dataset.ma = t.ma;
    the.innerHTML = '<h2><a class="chuc-danh"></a></h2><p class="cong-ty"></p>' +
      '<p class="dia-diem"></p><p class="luong"></p>';
    const a = the.querySelector('.chuc-danh');
    a.textContent = t.chuc_danh;
    a.href = t.link;
    the.querySelector('.cong-ty').textContent = t.cong_ty;
    the.querySelector('.dia-diem').textContent = t.dia_diem;
    the.querySelector('.luong').textContent = t.luong;
    khung.append(the);
  });
  so.textContent = 'Trang ' + trang + '/' + tong;
  truoc.disabled = trang <= 1;
  sau.disabled = trang >= tong;
}

function veTre() {
  khung.textContent = 'Đang tải...';
  truoc.disabled = sau.disabled = true;
  setTimeout(ve, TRE_MS);
}

document.querySelector('#bo-loc').addEventListener('submit', e => {
  e.preventDefault();
  const k = o.value.trim().toLowerCase();
  dangLoc = tatCa.filter(t => t.chuc_danh.toLowerCase().includes(k));
  trang = 1;
  veTre();
});
truoc.addEventListener('click', () => { trang -= 1; veTre(); });
sau.addEventListener('click', () => { trang += 1; veTre(); });

fetch('du-lieu-trang/viec-lam.json')
  .then(r => r.json())
  .then(goi => { tatCa = dangLoc = goi.tin; veTre(); });
"""


def ghi(duong_dan, noi_dung):
    duong_dan.parent.mkdir(parents=True, exist_ok=True)
    duong_dan.write_text(noi_dung, encoding="utf-8", newline="\n")


def trang(tieu_de, than, goc=""):
    return KHUNG.format(tieu_de=tieu_de, than=than, goc=goc)


def ghi_json(duong_dan, du_lieu):
    ghi(duong_dan, json.dumps(du_lieu, ensure_ascii=False, indent=2) + "\n")


def lay_san_pham(ban):
    ket_qua = []
    for ma, ten, slug, gia_cu, t1, t2 in SAN_PHAM:
        hien_tai = t1 if ban == "T1" else t2
        if hien_tai is None:
            continue
        ket_qua.append({"ma": ma, "ten": ten, "gia_cu": gia_cu, "gia": hien_tai[0],
                        "tinh_trang": hien_tai[1], "slug": slug})
    return ket_qua


def the_tinh(sp):
    cu = f'<span class="gia-cu">{sp["gia_cu"]}</span>\n    ' if sp["gia_cu"] else ""
    return f"""<article class="san-pham" data-ma="{sp['ma']}">
  <h2 class="ten">
    {html.escape(sp['ten'])}
  </h2>
  <p class="gia">
    {cu}<span class="gia-ban">{sp['gia'].replace(' ', '&nbsp;')}</span>
  </p>
  <p class="tinh-trang">{sp['tinh_trang']}</p>
  <a class="chi-tiet" href="san-pham/{sp['slug']}.html?utm_source=khuyen-mai&amp;utm_medium=the">Xem chi tiết</a>
</article>"""


def tao_ban(ban):
    goc = WEB / ban
    sp = lay_san_pham(ban)
    theo_ma = {s["ma"]: s for s in sp}

    ghi(goc / "robots.txt", ROBOTS)
    ghi(goc / "kieu.css", CSS)
    ghi(goc / "index.html", trang("Chợ Mẫu - Trang chủ", f"""<h1>Chợ Mẫu</h1>
<p>Bản chụp <strong id="ban-chup">{ban}</strong>, ngày <time datetime="{NGAY[ban]}">{NGAY[ban]}</time>.</p>
<ul>
<li><a href="khuyen-mai.html">Khuyến mãi hôm nay</a> (trang tĩnh)</li>
<li><a href="san-pham.html">Tất cả sản phẩm</a> (trang động)</li>
<li><a href="viec-lam.html">Tin tuyển dụng</a> (trang động)</li>
</ul>"""))

    the = "\n".join(the_tinh(theo_ma[m]) for m in MA_TREN_TRANG_TINH)
    ghi(goc / "khuyen-mai.html", trang("Chợ Mẫu - Khuyến mãi",
        f'<h1>Khuyến mãi hôm nay</h1>\n<div class="luoi" id="danh-sach">\n{the}\n</div>'))

    ghi(goc / "san-pham.html", trang("Chợ Mẫu - Sản phẩm",
        '<h1>Tất cả sản phẩm</h1>\n<div class="luoi" id="danh-sach">Đang tải...</div>\n'
        '<button id="xem-them" type="button" disabled>Xem thêm</button>\n'
        '<script src="san-pham.js"></script>'))
    ghi(goc / "san-pham.js", JS_SAN_PHAM)

    # Trang cuối chèn lại SP03 dạng quảng cáo: cùng sản phẩm, khác tham số theo dõi.
    the_sp = [{**{k: s[k] for k in ("ma", "ten", "gia_cu", "gia", "tinh_trang")},
               "link": f"san-pham/{s['slug']}.html?utm_source=danh-sach&utm_medium=the"} for s in sp]
    lap = dict(next(s for s in the_sp if s["ma"] == "SP03"))
    lap["link"] = "san-pham/tai-nghe-sora-air.html?utm_source=quang-cao&utm_campaign=cuoi-nam"
    the_sp.append(lap)
    cum = [the_sp[i:i + MOI_TRANG_SP] for i in range(0, len(the_sp), MOI_TRANG_SP)]
    for i, nhom in enumerate(cum, 1):
        ghi_json(goc / "du-lieu-trang" / f"san-pham-{i}.json",
                 {"trang": i, "con_trang_sau": i < len(cum), "san_pham": nhom})

    ghi(goc / "viec-lam.html", trang("Chợ Mẫu - Việc làm",
        '<h1>Tin tuyển dụng</h1>\n<form id="bo-loc">\n<label for="tu-khoa">Từ khoá</label>\n'
        '<input id="tu-khoa" type="search">\n<button type="submit">Tìm việc</button>\n</form>\n'
        '<div id="danh-sach-tin">Đang tải...</div>\n'
        '<button id="trang-truoc" type="button" disabled>Trang trước</button>\n'
        '<span id="so-trang"></span>\n'
        '<button id="trang-sau" type="button" disabled>Trang sau</button>\n'
        '<script src="viec-lam.js"></script>'))
    ghi(goc / "viec-lam.js", JS_VIEC_LAM)
    tin = [v for v in VIEC_LAM if v[6 if ban == "T1" else 7]]
    if ban == "T2":  # tin mới đăng nằm trên cùng
        tin.sort(key=lambda v: v[6])
    ghi_json(goc / "du-lieu-trang" / "viec-lam.json", {"tin": [
        {"ma": m, "chuc_danh": c, "cong_ty": ct, "dia_diem": d, "luong": l,
         "link": f"viec-lam/{m.lower()}-{s}.html?utm_source=trang-viec-lam&utm_medium=the"}
        for m, c, s, ct, d, l, *_ in tin]})

    for s in sp:
        ghi(goc / "san-pham" / f"{s['slug']}.html", trang(s["ten"],
            f'<h1 class="ten">{s["ten"]}</h1>\n<p>Mã: <span class="ma">{s["ma"]}</span></p>\n'
            f'<p class="gia"><span class="gia-ban">{s["gia"]}</span></p>\n'
            f'<p class="tinh-trang">{s["tinh_trang"]}</p>', "../"))
    for m, c, s, ct, d, l, *_ in tin:
        ghi(goc / "viec-lam" / f"{m.lower()}-{s}.html", trang(c,
            f'<h1 class="chuc-danh">{c}</h1>\n<p class="cong-ty">{ct}</p>\n'
            f'<p class="dia-diem">{d}</p>\n<p class="luong">{l}</p>', "../"))
    ghi(goc / "gio-hang" / "index.html", trang("Giỏ hàng", "<h1>Giỏ hàng</h1>\n<p>Khu vực không dành cho bot.</p>", "../"))
    ghi(goc / "tai-khoan" / "index.html", trang("Tài khoản", "<h1>Tài khoản</h1>\n<p>Khu vực riêng tư, robots.txt không cho phép bot vào.</p>", "../"))


def dong_goi():
    tep_zip = GOC / "web-mau.zip"
    with zipfile.ZipFile(tep_zip, "w", zipfile.ZIP_DEFLATED) as z:
        for tep in [GOC / "may_chu_mau.py", *sorted(WEB.rglob("*"))]:
            if tep.is_file():
                tt = zipfile.ZipInfo(tep.relative_to(GOC).as_posix(), (2026, 12, 21, 0, 0, 0))
                tt.compress_type = zipfile.ZIP_DEFLATED
                tt.external_attr = 0o644 << 16
                z.writestr(tt, tep.read_bytes())
    return tep_zip


if __name__ == "__main__":
    if WEB.exists():
        shutil.rmtree(WEB)
    for ban in ("T1", "T2"):
        tao_ban(ban)
        so = sum(1 for p in (WEB / ban).rglob("*") if p.is_file())
        print(f"{ban}: {so} tệp")
    print("Đã đóng gói", dong_goi().name)

"""Gom bài của em thành bai-nop.zip để nộp.   python dong_goi.py

Người chấm chỉ đọc tệp chữ, không chạy mã và không mở .csv, ảnh: tối đa 30 tệp,
12.000 kí tự mỗi tệp, 60.000 kí tự tổng cộng. Vì vậy chương trình này:
  - chép bảng số đo sang du-lieu-goc.md, chạy chương trình của em rồi ghi ket-qua.md;
  - ở đồ án: tính lại từng số trong so-khai.md, dò số trong tóm tắt và poster;
  - dừng lại nếu thấy email hoặc số điện thoại.
Đừng sửa tay du-lieu-goc.md và ket-qua.md, lần chạy sau sẽ ghi lại từ đầu.

Nếu chỗ bị chặn không phải thông tin cá nhân:   python dong_goi.py --da-xem
"""
import os
import random
import re
import subprocess
import sys
import zipfile
from datetime import datetime
from pathlib import Path

import so_lieu as sl
from so_lieu import GOC, gon, nfc

VIET = {
    "chang-1": ["ke-hoach.md", "nhat-ki.md", "khai-bao-ai.md"],
    "chang-2": ["ke-hoach.md", "nhat-ki.md", "khai-bao-ai.md"],
    "do-an": ["tom-tat.md", "poster.md", "so-khai.md", "tra-loi.md", "ke-hoach.md", "nhat-ki.md", "khai-bao-ai.md"],
}
CHAY = {"chang-1": [], "chang-2": ["chang_2.py"], "do-an": ["do_an.py"]}
MAY_GHI = {"ket-qua.md", "du-lieu-goc.md"}
PHAT_SAN = {"huong-dan.md", "dong_goi.py", "so_lieu.py", "kiem_tra_may.py", "chep_bai_cu.py", "kho.py"}
BO_THU_MUC = {"__pycache__", "venv", "env", "lib", "site-packages", "node_modules", "thử máy"}
SO_TEP, MOI_TEP, TONG, CHO = 30, 12_000, 60_000, 120
EMAIL = re.compile(r"[\w.+-]+@[\w-]+(?:\.[\w-]+)+")
# 10 số bắt đầu bằng 03, 05, 07, 08, 09 hoặc +84; máy bàn 02 có 11 số. Cho phép cách, chấm, gạch ở giữa.
DIEN_THOAI = re.compile(r"(?<![\d.,])(?:0[35789]\d(?:[ .-]?\d){7}|\+?84[ .-]?[35789]\d(?:[ .-]?\d){7}|02\d(?:[ .-]?\d){8})(?![\d])")
TRUONG = re.compile(r"\b(?:THPT|THCS|trường (?:tiểu học|trung học))\s+(?:chuyên\s+)?[A-ZĐÀ-Ỹ]\w+")
canh_bao = []


def bao(chu):
    if chu not in canh_bao:
        canh_bao.append(chu)


def che(chu):
    """Che đường dẫn thư mục nhà, vì trong đó thường có tên thật của em."""
    for dai, ngan in ((str(GOC), "."), (str(Path.home()), "~")):
        for x in (dai, nfc(dai), dai.replace("\\", "/"), dai.replace("\\", "\\\\")):
            chu = chu.replace(x, ngan)
    return chu


# ----- Dữ liệu gốc -----
def doc_so_do():
    ra = {}
    for tep in sl.cac_tep_so():
        dong = sl.soi_bang(tep, canh_bao)
        if dong:
            ra[nfc(tep.name)] = dong
        elif sl.doc_bang(tep) == []:
            bao(f"so-do/{nfc(tep.name)} chưa có dòng nào")
    for p in sorted(sl.SO_DO.iterdir()) if sl.SO_DO.is_dir() else []:
        if p.is_file() and p.suffix.lower() in (".xlsx", ".xls", ".ods", ".numbers"):
            bao(f"so-do/{nfc(p.name)} máy không đọc được. Trong Excel chọn Lưu thành, kiểu CSV UTF-8")
    return ra


def bang_vua(cot, dong, muc):
    """Cả bảng nếu vừa; dài quá thì 40 dòng đầu và 40 dòng bốc thăm có hạt giống."""
    ca = sl.bang_md(cot, dong)
    if len(ca) <= muc:
        return f"Đủ {len(dong)} dòng:\n\n{ca}\n"
    n = 40
    while n > 5:
        them = sorted(random.Random(2027).sample(range(n, len(dong)), min(n, max(0, len(dong) - n))))
        chu = (f"Bảng dài {len(dong)} dòng nên chỉ chép một phần.\n\n{n} dòng đầu:\n\n{sl.bang_md(cot, dong[:n])}\n\n"
               f"{len(them)} dòng bốc thăm trong phần còn lại, hạt giống 2027:\n\n{sl.bang_md(cot, [dong[i] for i in them])}\n")
        if len(chu) <= muc:
            return chu
        n -= 5
    return chu[:muc]


def lam_du_lieu(so_do):
    dau = (f"# Dữ liệu gốc\n\nDo dong_goi.py chép từ thư mục so-do lúc {datetime.now():%d/%m/%Y %H:%M}. Không sửa tay.\n")
    tat_ca = [d for ds in so_do.values() for d in ds]
    gia = sum(gon(d["loai"]) == "giả lập" for d in tat_ca)
    dau += f"\nTổng {len(tat_ca)} dòng: {len(tat_ca) - gia} dòng ghi là đo thật, {gia} dòng ghi là giả lập.\n"
    if gia:
        dau += "\n**CÓ DỮ LIỆU GIẢ LẬP.**\n"
        bao("có dữ liệu giả lập. Mọi chỗ dùng số đó trong bài phải ghi rõ là giả lập")
    cot, bang = sl.tom_tat(tat_ca)
    khuc = [dau + "\n## Tóm tắt\n\n" + sl.bang_md(cot, bang) + "\n"]
    cau = []
    for ten in ("cau-chinh.csv", "cau-bao-cao.csv"):
        tep = sl.tim_tep(GOC, ten)
        for d in sl.doc_bang(tep) if tep else []:
            cau.append([ten[4:-4], d.get("ma", ""), d.get("cau", ""), d.get("dap_an", ""), d.get("ngay_viet", ""), d.get("nguoi_viet", "")])
    con = MOI_TEP - 300 - len(khuc[0])
    if cau:
        khuc.append("## Câu hỏi kiểm tra tự viết\n\n" + bang_vua(["phần", "mã", "câu", "đáp án", "ngày viết", "người viết"], cau, con // 2))
        con -= len(khuc[-1])
    for ten, dong in so_do.items():
        muc = con // max(1, len(so_do))
        khuc.append(f"## so-do/{ten}\n\n" + bang_vua(sl.COT, [[d[c] for c in sl.COT] for d in dong], max(1500, muc)))
    return "\n".join(khuc)


# ----- Chạy chương trình của em -----
def chay(ten):
    try:
        r = subprocess.run([sys.executable, ten], cwd=GOC, stdin=subprocess.DEVNULL, stdout=subprocess.PIPE,
                           stderr=subprocess.STDOUT, encoding="utf-8", errors="replace", timeout=CHO,
                           env={**os.environ, "PYTHONUTF8": "1", "PYTHONDONTWRITEBYTECODE": "1"})
        ma, dong = r.returncode, che(r.stdout).rstrip().splitlines()
    except subprocess.TimeoutExpired:
        ma, dong = "quá giờ", [f"Chạy quá {CHO} giây nên bị dừng."]
    print(f"python {ten} -> mã thoát {ma}")
    if ma != 0:
        bao(f"{ten} không chạy trọn: {dong[-1] if dong else ''}")
    for d in dong:
        if d.startswith("CẦN XEM:"):
            bao(d[8:].strip())
    if len(dong) > 90:
        dong = [*dong[:60], f"... bỏ bớt {len(dong) - 90} dòng ...", *dong[-30:]]
    return "\n".join([f"## python {ten}", "", "```text", *(d[:200] for d in dong), "```", "", f"Mã thoát: {ma}.", ""])


# ----- Bảng khai số -----
def tinh(cach, dong, nhom, dk):
    """Trả (giá trị, mẫu số hoặc None). Không tính được thì ném ValueError kèm lí do."""
    hai = [x.strip() for x in nhom.split(";") if x.strip()]
    if cach in ("mới hơn", "cũ hơn", "p cặp", "p nhóm"):
        if len(hai) != 2:
            raise ValueError("cột Nhóm cần hai tên: tên mới; tên cũ")
        if cach == "p nhóm":
            a, b = ([d["so"] for d in sl.loc(dong, n, dk) if d["so"] is not None] for n in hai)
            if not a or not b:
                raise ValueError("có nhóm không có số đo nào")
            return sl.p_hoan_vi(a, b), None
        moi, cu, _, _ = sl.ghep_cap(dong, hai[0], hai[1], dk)
        if not moi:
            raise ValueError("không có mã nào có ở cả hai nhóm")
        hon, kem = sl.so_cap(cu, moi)
        return {"mới hơn": hon, "cũ hơn": kem, "p cặp": sl.p_dong_xu(hon, kem)}[cach], None
    chon = sl.loc(dong, nhom, dk)
    so = [d["so"] for d in chon if d["so"] is not None]
    if not chon:
        raise ValueError("không có dòng nào của nhóm, điều kiện này")
    if cach == "số dòng":
        return len(chon), None
    if cach == "số mã":
        return len({gon(d["ma"]) for d in chon}), None
    if cach == "đếm đúng":
        return sum(x == 1 for x in so), len(so)
    if cach == "trung bình":
        if not so:
            raise ValueError("không có số đo nào tính được")
        return sum(so) / len(so), None
    raise ValueError(f"không có cách tính tên {cach!r}")


def khop(viet, gia, mau):
    """Số viết trong bài có khớp số tính lại không, theo số chữ số thập phân em viết."""
    viet = gon(viet).replace(" ", "")
    if mau is not None:
        m = re.fullmatch(r"(\d+)/(\d+)", viet)
        return bool(m) and (int(m[1]), int(m[2])) == (gia, mau)
    m = re.fullmatch(r"(nhỏhơn|dưới|<)?(\d+(?:[.,]\d+)?)", viet)
    if not m:
        return False
    x = float(m[2].replace(",", "."))
    if m[1]:
        return gia < x
    le = len(re.split("[.,]", m[2])[1]) if re.search("[.,]", m[2]) else 0
    return abs(x - gia) <= 0.5 * 10 ** -le + 1e-9


def doc_khai(chu):
    ra = []
    for d in chu.splitlines():
        if d.lstrip().startswith("|"):
            o = [x.strip().strip("`*") for x in d.strip().strip("|").split("|")]
            if gon(o[0]) != "tên" and not set("".join(o)) <= set("-: "):
                ra.append((o + [""] * 7)[:7])
    return ra


def do_so_khai(so_do, chu):
    dong_ra, dem = [], {"khớp": 0, "KHÔNG KHỚP": 0, "máy không tính": 0}
    for ten, viet, cach, tep, nhom, dk, ghi in doc_khai(chu):
        cach = gon(cach)
        if cach == "khác":
            kq, may = "máy không tính", ""
            if not ghi:
                bao(f"so-khai.md, số {ten!r}: cách tính khác thì phải ghi số ở đâu ra")
        else:
            try:
                bang = next((v for k, v in so_do.items() if gon(Path(k).stem) == gon(Path(tep.replace(chr(92), "/")).stem)), None)
                if bang is None:
                    raise ValueError(f"không thấy tệp {tep or '(trống)'} trong so-do")
                gia, mau = tinh(cach, bang, nhom, dk)
                may = f"{gia}/{mau}" if mau is not None else sl.viet_p(gia) if cach.startswith("p ") else sl.viet_so(gia, 4)
                kq = "khớp" if khop(viet, gia, mau) else "KHÔNG KHỚP"
            except ValueError as loi:
                kq, may = "KHÔNG KHỚP", str(loi)
        dem[kq] += 1
        if kq == "KHÔNG KHỚP":
            bao(f"so-khai.md, {ten!r}: bài viết {viet}, máy tính lại: {may}")
        dong_ra.append([ten, viet, cach, nhom, dk, may, kq])
    if not dong_ra:
        bao("so-khai.md chưa có số nào")
    dau = "## Tính lại từng số trong so-khai.md\n\n" + ", ".join(f"{k}: {v}" for k, v in dem.items()) + ".\n\n"
    return dau + sl.bang_md(["tên", "trong bài", "cách tính", "nhóm", "điều kiện", "máy tính lại", "kết quả"], dong_ra) + "\n", [d[1] for d in dong_ra]


def do_van_ban(ten, chu, da_khai):
    """Số nào trong bài viết mà chưa khai; tỉ lệ phần trăm nào không có tử số, mẫu số bên cạnh."""
    khai = {re.sub(r"^(nhỏhơn|dưới|<)", "", gon(x).replace(" ", "")).replace(".", ",") for x in da_khai}
    mau = {m for x in khai if "/" in x for m in x.split("/")}
    khai |= mau
    la, thieu = [], []
    chu = "\n".join(d for d in chu.splitlines() if not d.startswith((">", "#")))
    chu = re.sub(r"\d{4}-\d\d-\d\d|\b\d{1,2}/\d{1,2}/\d{4}\b|https?://\S+|[\w./-]+\.(?:csv|md|py)\b", " ", chu)
    for khuc in re.split(r"\n\s*\n|(?<=[.!?])\s+(?=[A-ZĐÀ-Ỹ])", chu):
        cap = re.findall(r"(\d+)\s*/\s*(\d+)", khuc)
        con = re.sub(r"\d+\s*/\s*\d+", " ", khuc)
        la += [f"{a}/{b}" for a, b in cap if f"{a}/{b}" not in khai]
        for so, pt in re.findall(r"(?<![\w,.])(\d+(?:[.,]\d+)?)(\s*%)?", con):
            x = float(so.replace(",", "."))
            if pt:
                if any(int(b) and abs(x - 100 * int(a) / int(b)) < 1.01 for a, b in cap):
                    continue
                if not cap:
                    thieu.append(so + "%")
                    continue
            # Câu trả lời giám khảo hay có số dự định làm tiếp, nên ở đó chỉ dò số dạng tử/mẫu và phần trăm
            if so.replace(".", ",") not in khai and (pt or ten != "tra-loi.md"):
                la.append(so + ("%" if pt else ""))
    if la:
        bao(f"{ten}: số chưa có trong so-khai.md: {', '.join(dict.fromkeys(la))}")
    if thieu:
        bao(f"{ten}: tỉ lệ chưa kèm tử số và mẫu số: {', '.join(dict.fromkeys(thieu))}")
    return (f"- {ten}: số chưa khai: {', '.join(dict.fromkeys(la)) or 'không có'}; "
            f"tỉ lệ thiếu tử số, mẫu số: {', '.join(dict.fromkeys(thieu)) or 'không có'}\n")


def dem_chu(chu):
    """Đếm chữ như Word: mỗi cụm cách nhau bằng dấu cách là một. Bỏ tiêu đề và câu hỏi dẫn."""
    return sum(len(d.split()) for d in chu.splitlines() if not d.startswith(("#", ">")))


# ----- Gom tệp -----
def bai_viet(bai):
    """(tên, nội dung) các tệp .md và .py của em."""
    ngoai = {x for b in CHAY if b != bai for x in CHAY[b]} if bai != "do-an" else set()
    for p in sorted(GOC.rglob("*"), key=lambda p: nfc(p.as_posix())):
        rel = p.relative_to(GOC)
        if not p.is_file() or any(x.startswith((".", "~$")) or nfc(x).lower() in BO_THU_MUC for x in rel.parts):
            continue
        if any((o / "pyvenv.cfg").exists() for o in p.parents if GOC in o.parents):
            continue
        ten = nfc(rel.as_posix())
        if ten.lower().endswith((".md.txt", ".py.txt")):
            bao(f"{ten} có đuôi .txt thừa. Bật hiện đuôi tệp rồi đổi tên")
        if p.suffix.lower() not in (".md", ".py") or ten.lower() in MAY_GHI | PHAT_SAN or ten in ngoai:
            continue
        yield ten, sl.doc_chu(p, canh_bao)


def tim_rieng_tu(tep):
    """Nơi có email, số điện thoại. Chỉ nói chỗ, che bớt nội dung."""
    ra = []
    for ten, chu in tep:
        for so, d in enumerate(chu.splitlines(), 1):
            for loai, mau in (("email", EMAIL), ("số điện thoại", DIEN_THOAI)):
                ra += [f"{ten}, dòng {so}: {loai} {m[0][:3]}***" for m in mau.finditer(d)]
            if TRUONG.search(d) and "http" not in d:
                bao(f"{ten}, dòng {so} có vẻ nêu tên trường. Bài nộp không cần tên trường, tên thật")
    return ra


def doan_bai():
    for tep, bai in (("do_an.py", "do-an"), ("chang_2.py", "chang-2")):
        if (GOC / tep).exists():
            return bai
    return "chang-1"


def main():
    for ong in (sys.stdout, sys.stderr):
        ong.reconfigure(encoding="utf-8")
    bai = doan_bai()
    print("Đóng gói bài", bai)
    for x in ("bai-nop.zip", *MAY_GHI):   # bản cũ không được lẫn vào bản mới
        try:
            (GOC / x).unlink(missing_ok=True)
        except PermissionError:
            sys.exit(f"Không ghi được {x}. Đóng cửa sổ đang mở tệp này rồi chạy lại.")
    sinh = {}
    if bai != "chang-1":
        khuc = [chay(t) for t in CHAY[bai]]
        so_do = doc_so_do()
        if so_do:
            sinh["du-lieu-goc.md"] = lam_du_lieu(so_do)
        else:
            bao("chưa có số đo nào trong so-do")
        if bai == "do-an":
            chu = {t: (sl.doc_chu(p) if (p := sl.tim_tep(GOC, t)) else "") for t in VIET[bai]}
            muc, da_khai = do_so_khai(so_do, chu["so-khai.md"])
            khuc.append(muc)
            khuc.append("## Dò số trong bài viết\n\n" + "".join(do_van_ban(t, chu[t], da_khai) for t in ("tom-tat.md", "poster.md", "tra-loi.md")))
            n = dem_chu(chu["tom-tat.md"])
            khuc.append(f"## Độ dài tóm tắt\n\n{n} chữ, đếm theo dấu cách. Mức tối đa 300.\n")
            if n > 300:
                bao(f"tóm tắt dài {n} chữ, quá 300")
        sinh["ket-qua.md"] = (f"# Kết quả chạy {bai}\n\nDo dong_goi.py ghi lúc {datetime.now():%d/%m/%Y %H:%M}, "
                              f"Python {sys.version.split()[0]}. Không sửa tay.\n\n" + "\n".join(khuc))
    for ten, chu in sinh.items():
        (GOC / ten).write_text(chu, encoding="utf-8", newline="\n")
    muc = [*sinh.items(), *bai_viet(bai)]
    co = {ten.lower(): chu for ten, chu in muc}
    for ten in VIET[bai]:
        chu = co.get(ten)
        if chu is None:
            bao(f"thiếu {ten}")
        elif any(d.startswith(">") for d in chu.splitlines()):
            bao(f"{ten} còn câu hỏi dẫn (dòng bắt đầu bằng >). Trả lời rồi xoá đi")
    rieng = tim_rieng_tu(muc)
    if rieng:
        print("\nCÓ THỂ CÓ THÔNG TIN CÁ NHÂN:")
        print(*("  " + x for x in rieng), sep="\n")
        if "--da-xem" not in sys.argv:
            sys.exit("Chưa tạo bai-nop.zip. Xoá những chỗ trên rồi chạy lại.\n"
                     "Nếu đó không phải email hay số điện thoại của ai: python dong_goi.py --da-xem")
        bao(f"đã bỏ qua {len(rieng)} chỗ giống email hoặc số điện thoại")
    try:
        with zipfile.ZipFile(GOC / "bai-nop.zip", "w", zipfile.ZIP_DEFLATED) as z:
            for ten, chu in muc:
                z.writestr(ten, chu.encode("utf-8"))
    except PermissionError:
        sys.exit("Không ghi được bai-nop.zip. Đóng cửa sổ đang mở tệp này rồi chạy lại.")
    print("\nTrong bai-nop.zip có:")
    for ten, chu in muc:
        print(f"  {len(chu):>6} kí tự  {ten}")
        if len(chu) > MOI_TEP:
            bao(f"{ten} dài {len(chu)} kí tự, người chấm chỉ đọc {MOI_TEP} kí tự đầu")
    tong = sum(len(chu) for _, chu in muc)
    print(f"Cộng {len(muc)} tệp, {tong} kí tự. Xem lại danh sách, đừng để lọt tệp riêng của em.")
    if len(muc) > SO_TEP:
        bao(f"có {len(muc)} tệp, người chấm chỉ đọc {SO_TEP}. Chuyển tệp không cần ra ngoài")
    if tong > TONG:
        bao(f"tổng {tong} kí tự, người chấm chỉ đọc {TONG}")
    print()
    for c in dict.fromkeys(canh_bao):
        print("CẢNH BÁO:", c)
    print("Có cảnh báo. Đọc, sửa rồi chạy lại." if canh_bao else "Không có cảnh báo. Nộp tệp bai-nop.zip.")


if __name__ == "__main__":
    main()

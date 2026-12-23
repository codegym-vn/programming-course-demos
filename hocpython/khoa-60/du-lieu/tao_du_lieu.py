"""Tạo và kiểm tra ba tệp dữ liệu mẫu của Bộ 3 Game. Chạy: python tao_du_lieu.py"""
import json
from pathlib import Path

O_DAY = Path(__file__).resolve().parent

TU = """
APPLE quả táo|BREAD bánh mì|LEMON quả chanh vàng|SALAD món rau trộn|SUGAR đường|WATER nước|CANDY kẹo|JUICE nước ép
@Đồ ăn
PAPER giấy|CHAIR cái ghế|TABLE cái bàn|BOARD cái bảng|CLASS lớp học|RULER thước kẻ|STUDY học tập|BRUSH bàn chải, cọ vẽ
@Trường học
TIGER con hổ|HORSE con ngựa|PANDA gấu trúc|ZEBRA ngựa vằn|SHEEP con cừu|WHALE cá voi|MOUSE con chuột|EAGLE đại bàng
@Động vật
CLOUD đám mây|RIVER dòng sông|OCEAN đại dương|BEACH bãi biển|PLANT cây, thực vật|EARTH Trái Đất|STORM cơn bão|GRASS cỏ
@Thiên nhiên
ROBOT rô-bốt|PIXEL điểm ảnh|MEDIA phương tiện truyền thông|INPUT dữ liệu vào|ARRAY mảng|DEBUG gỡ lỗi|LOGIC lô-gic|EMAIL thư điện tử
@Công nghệ
HAPPY vui vẻ|BRAVE dũng cảm|QUICK nhanh|SMART thông minh|SMILE nụ cười|DREAM giấc mơ|MUSIC âm nhạc|LEVEL cấp độ
@Cuộc sống
"""


def tao_tu_dien():
    ds, nhom = [], []
    for dong in TU.strip().splitlines():
        if dong.startswith("@"):
            ds += [{"tu": t, "nghia": n, "chu_de": dong[1:]} for t, n in nhom]
            nhom = []
        else:
            nhom = [o.split(" ", 1) for o in dong.split("|")]
    return {"so_chu_cai": 5, "tu_vung": ds}


def c(mon, muc_do, cau_hoi, dap_an, lua_chon, giai_thich):
    return {"mon": mon, "muc_do": muc_do, "cau_hoi": cau_hoi,
            "lua_chon": dict(zip("ABCD", lua_chon)), "dap_an": dap_an, "giai_thich": giai_thich}


TIN, KH, TA = "Tin học", "Khoa học", "Tiếng Anh"
CAU_HOI = [
    c(TIN, 1, "Một byte gồm bao nhiêu bit?", "B", ["4", "8", "16", "1024"], "1 byte = 8 bit."),
    c(TIN, 1, "Thiết bị nào là thiết bị vào?", "C", ["Màn hình", "Máy in", "Bàn phím", "Loa"], "Bàn phím đưa dữ liệu vào máy tính; ba thiết bị còn lại đưa kết quả ra."),
    c(TIN, 1, "Trong Python, lệnh nào in chữ ra màn hình?", "A", ["print()", "input()", "len()", "int()"], "print() in ra màn hình, input() đọc dữ liệu người dùng gõ."),
    c(TIN, 1, "Phần tử đầu tiên của danh sách trong Python có chỉ số mấy?", "D", ["1", "-1", "2", "0"], "Python đánh số từ 0."),
    c(TIN, 2, "Số nhị phân 101 bằng bao nhiêu trong hệ thập phân?", "B", ["3", "5", "6", "101"], "1×4 + 0×2 + 1×1 = 5."),
    c(TIN, 2, "Kết quả của 17 % 5 trong Python là gì?", "A", ["2", "3", "3.4", "85"], "% cho phần dư: 17 = 3×5 + 2."),
    c(TIN, 2, "Mật khẩu nào khó đoán nhất?", "C", ["123456", "matkhau", "Meo!Bay7Lan@Trang", "ngày sinh của bạn"], "Mật khẩu dài, trộn nhiều loại ký tự và không chứa thông tin cá nhân thì khó đoán hơn."),
    c(TIN, 2, "Trong Python, range(3) cho những số nào?", "B", ["1, 2, 3", "0, 1, 2", "0, 1, 2, 3", "3"], "range(3) bắt đầu từ 0 và dừng trước 3."),
    c(TIN, 3, "Tìm kiếm nhị phân đòi hỏi danh sách phải thế nào?", "A", ["Đã sắp xếp", "Có số chẵn phần tử", "Chỉ chứa số", "Không có số âm"], "Mỗi bước bỏ đi một nửa chỉ đúng khi dữ liệu đã được sắp xếp."),
    c(TIN, 3, "Tìm kiếm nhị phân trên 1000 phần tử cần tối đa bao nhiêu lần so sánh?", "C", ["1000", "500", "10", "3"], "2^10 = 1024 lớn hơn 1000, nên 10 lần chia đôi là đủ."),
    c(KH, 1, "Hành tinh nào gần Mặt Trời nhất?", "D", ["Trái Đất", "Sao Kim", "Sao Hoả", "Sao Thuỷ"], "Thứ tự từ Mặt Trời ra: Sao Thuỷ, Sao Kim, Trái Đất, Sao Hoả."),
    c(KH, 1, "Công thức hoá học của nước là gì?", "A", ["H2O", "CO2", "O2", "NaCl"], "Mỗi phân tử nước có 2 nguyên tử hydrogen và 1 nguyên tử oxygen."),
    c(KH, 1, "Cây xanh lấy khí nào để quang hợp?", "B", ["Oxygen", "Carbon dioxide", "Nitrogen", "Hydrogen"], "Quang hợp dùng carbon dioxide và nước, tạo ra chất hữu cơ và oxygen."),
    c(KH, 1, "Cơ quan nào bơm máu đi khắp cơ thể?", "C", ["Phổi", "Gan", "Tim", "Dạ dày"], "Tim co bóp để đẩy máu đi khắp cơ thể."),
    c(KH, 2, "Đơn vị đo lực trong hệ SI là gì?", "B", ["Joule", "Newton", "Watt", "Pascal"], "Newton đo lực, joule đo năng lượng, watt đo công suất, pascal đo áp suất."),
    c(KH, 2, "Ở áp suất khí quyển bình thường, nước sôi ở khoảng bao nhiêu độ C?", "D", ["0", "50", "80", "100"], "Lên núi cao, áp suất giảm nên nước sôi ở nhiệt độ thấp hơn 100 độ C."),
    c(KH, 2, "Một vật đi 120 m trong 60 giây. Tốc độ trung bình là bao nhiêu?", "A", ["2 m/s", "0,5 m/s", "60 m/s", "180 m/s"], "Tốc độ = quãng đường / thời gian = 120 / 60 = 2 m/s."),
    c(KH, 2, "Bào quan nào là nơi diễn ra quang hợp?", "C", ["Nhân tế bào", "Ti thể", "Lục lạp", "Màng tế bào"], "Lục lạp chứa chất diệp lục hấp thụ ánh sáng."),
    c(KH, 3, "Dung dịch có pH bằng 3 có tính chất gì?", "A", ["Acid", "Base", "Trung tính", "Không xác định"], "pH nhỏ hơn 7 là acid, bằng 7 là trung tính, lớn hơn 7 là base."),
    c(KH, 3, "Trong chân không, vì sao hai người không nghe được tiếng nói của nhau?", "B", ["Ánh sáng quá mạnh", "Âm thanh cần môi trường vật chất để truyền", "Nhiệt độ quá thấp", "Trọng lực bằng 0"], "Sóng âm truyền nhờ dao động của các hạt trong chất rắn, lỏng hoặc khí."),
    c(TA, 1, "Từ nào có nghĩa là 'thư viện'?", "C", ["Bookstore", "Laboratory", "Library", "Classroom"], "Bookstore là hiệu sách, laboratory là phòng thí nghiệm."),
    c(TA, 1, "She ___ to school every day.", "B", ["go", "goes", "going", "gone"], "Chủ ngữ she ở thì hiện tại đơn đi với goes."),
    c(TA, 1, "Từ trái nghĩa của 'difficult' là gì?", "A", ["easy", "hard", "heavy", "long"], "Difficult là khó, easy là dễ."),
    c(TA, 1, "Dạng số nhiều của 'child' là gì?", "D", ["childs", "childes", "childrens", "children"], "Child là danh từ có dạng số nhiều bất quy tắc: children."),
    c(TA, 2, "Quá khứ đơn của 'buy' là gì?", "B", ["buyed", "bought", "brought", "buys"], "Buy có dạng quá khứ là bought. Brought là quá khứ của bring."),
    c(TA, 2, "This game is ___ than that one.", "A", ["more interesting", "most interesting", "interestinger", "interesting"], "Tính từ dài dùng more trong so sánh hơn."),
    c(TA, 2, "I have lived here ___ 2020.", "C", ["for", "in", "since", "during"], "Since đi với mốc thời gian, for đi với khoảng thời gian."),
    c(TA, 2, "Trong lập trình, 'bug' có nghĩa là gì?", "B", ["Tính năng mới", "Lỗi trong chương trình", "Tên người chơi", "Tốc độ mạng"], "Debug là quá trình tìm và sửa bug."),
    c(TA, 3, "If it rains tomorrow, we ___ at home.", "D", ["stayed", "would stay", "stays", "will stay"], "Câu điều kiện loại 1: if + hiện tại đơn, mệnh đề chính dùng will."),
    c(TA, 3, "The robot ___ by the students last week.", "A", ["was built", "built", "is built", "has built"], "Câu bị động ở quá khứ đơn: was/were + quá khứ phân từ."),
]

LEADERBOARD = [
    {"ten": "Minh Thư", "diem": 185, "combo": 7, "ngay": "2026-12-20"},
    {"ten": "Bảo An", "diem": 160, "combo": 6, "ngay": "2026-12-21"},
    {"ten": "Gia Huy", "diem": 160, "combo": 5, "ngay": "2026-12-19"},
    {"ten": "Khánh Linh", "diem": 120, "combo": 4, "ngay": "2026-12-20"},
    {"ten": "Đức Anh", "diem": 90, "combo": 3, "ngay": "2026-12-18"},
]


def kiem_tra(tu_dien, cau_hoi, bang):
    tu = [x["tu"] for x in tu_dien["tu_vung"]]
    assert len(tu) == len(set(tu)), "từ bị trùng"
    assert all(len(t) == 5 and t.isascii() and t.isalpha() and t.isupper() for t in tu)
    assert all(x["nghia"] for x in tu_dien["tu_vung"])
    assert len({x["cau_hoi"] for x in cau_hoi}) == len(cau_hoi), "câu hỏi bị trùng"
    for x in cau_hoi:
        assert list(x["lua_chon"]) == list("ABCD") and x["dap_an"] in x["lua_chon"], x
        assert len(set(x["lua_chon"].values())) == 4 and x["muc_do"] in (1, 2, 3), x
    assert bang == sorted(bang, key=lambda x: (-x["diem"], -x["combo"])) and len(bang) == 5


if __name__ == "__main__":
    tu_dien = tao_tu_dien()
    kiem_tra(tu_dien, CAU_HOI, LEADERBOARD)
    for ten, du_lieu in [("tu_dien_wordle.json", tu_dien), ("ngan_hang_cau_hoi.json", CAU_HOI),
                         ("leaderboard_mau.json", LEADERBOARD)]:
        with open(O_DAY / ten, "w", encoding="utf-8") as f:
            json.dump(du_lieu, f, ensure_ascii=False, indent=2)
        print("Đã ghi", ten)
    lap = [x["tu"] for x in tu_dien["tu_vung"] if len(set(x["tu"])) < 5]
    print(len(tu_dien["tu_vung"]), "từ,", len(lap), "từ có chữ lặp:", " ".join(lap))
    print(len(CAU_HOI), "câu hỏi:", {m: sum(x["mon"] == m for x in CAU_HOI) for m in (TIN, KH, TA)})
    print("Đáp án:", {k: sum(x["dap_an"] == k for x in CAU_HOI) for k in "ABCD"})

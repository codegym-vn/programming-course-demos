"""Kiểm tra máy trước khi làm.   python kiem_tra_may.py"""
# Tệp này viết để chạy được cả với Python cũ, để báo đúng lỗi.
from __future__ import print_function

import io
import os
import sys

GOC = os.path.dirname(os.path.abspath(__file__))
hong = []


def bao(dat, ten, sua=""):
    print(("ĐẠT   " if dat else "CHƯA  ") + ten)
    if not dat:
        hong.append(ten)
        print("      Cách sửa: " + sua)


def main():
    ban = ".".join(str(x) for x in sys.version_info[:3])
    bao(sys.version_info >= (3, 11), "Python " + ban + ", cần từ 3.11",
        "cài bản mới ở python.org, rồi trong VS Code bấm Ctrl+Shift+P, gõ Python: Select Interpreter và chọn bản mới. "
        "Máy trường không cho cài thì nhờ thầy cô phụ trách phòng máy")
    if sys.version_info < (3, 11):
        return
    thieu = [x for x in ("dong_goi.py", "so_lieu.py") if not os.path.exists(os.path.join(GOC, x))]
    bao(not thieu, "Tệp phát sẵn nằm cùng một thư mục" if not thieu else "Thiếu: " + ", ".join(thieu),
        "giải nén cả gói .zip rồi mở thư mục vừa giải nén. Đừng mở tệp ngay trong cửa sổ .zip")
    thu = os.path.join(GOC, "thử máy")
    try:
        if not os.path.isdir(thu):
            os.makedirs(thu)
        tep = os.path.join(thu, "thử.md")
        with io.open(tep, "w", encoding="utf-8") as f:
            f.write("Nhật kí nghiên cứu, đo ở nhiệt độ phòng")
        with io.open(tep, encoding="utf-8") as f:
            dung = f.read() == "Nhật kí nghiên cứu, đo ở nhiệt độ phòng"
        os.remove(tep)
        os.rmdir(thu)
        bao(dung, "Ghi và đọc lại tệp tiếng Việt", "chép thư mục này sang chỗ khác, ví dụ Documents")
    except OSError as e:
        bao(False, "Không ghi được vào thư mục này (" + type(e).__name__ + ")",
            "chép thư mục này vào Documents, đừng để trong tệp .zip hay thư mục chỉ đọc")


if __name__ == "__main__":
    for ong in (sys.stdout, sys.stderr):
        if hasattr(ong, "reconfigure"):
            ong.reconfigure(encoding="utf-8")
    main()
    print()
    if hong:
        print("Còn " + str(len(hong)) + " chỗ cần sửa. Sửa xong chạy lại tệp này.")
        sys.exit(1)
    print("Máy đã sẵn sàng.")

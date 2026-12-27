import pandas as pd

# 1. Đọc tệp
bang = pd.read_csv("gia-lap-da-lam-sach.csv")

# 2. Chọn cột
diem = bang[["gioi", "nam_hoc", "HL"]].copy()

# 3. Lọc dòng
nam_nhat = diem[diem["nam_hoc"] == 1]
print("Sinh viên năm nhất:", len(nam_nhat))

# 4. Đếm
print(diem["gioi"].value_counts())

# 5. Tạo cột mới
diem["hai_long"] = diem["HL"] >= 4

# 6. Gom nhóm rồi tính
diem.groupby("nam_hoc")["HL"].agg(["count", "mean"])

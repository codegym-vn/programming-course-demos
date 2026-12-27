import pandas as pd

tho = pd.read_csv("gia-lap-hoc-truc-tuyen.csv")
cau = list(tho.columns[4:])
print("Số dòng, số cột:", tho.shape)

# Phiếu trùng
print("Mã trùng:", tho["ma_phieu"].duplicated().sum())

# Nhãn viết lệch
print(tho["gioi"].value_counts().to_dict())

# Giá trị ngoài thang 1 tới 5
o = tho[cau]
sai = o.notna() & ~o.isin([1, 2, 3, 4, 5])
for c in cau:
    if sai[c].any():
        print(c, tho.loc[sai[c], c].tolist())

# Chọn một mức cho mọi câu
mot_muc = o.eq(o["HI1"], axis=0).all(axis=1)
print("Chọn một mức:", mot_muc.sum())

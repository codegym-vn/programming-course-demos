import pandas as pd

def chay():
    b = pd.read_csv("gia-lap-hoc-truc-tuyen.csv")
    b = b.drop_duplicates("ma_phieu")
    cau = b.columns[4:]
    b[cau] = b[cau].where(b[cau].isin(range(1, 6)))
    mot_muc = b[cau].eq(b["HI1"], axis=0).all(axis=1)
    b = b[~mot_muc]
    # Bỏ dấu # ở dòng dưới rồi chạy lại
    # b = b.sample(100)
    return b[cau].mean().round(6)

lan_1 = chay()
lan_2 = chay()
print("Hai lần giống nhau:", lan_1.equals(lan_2))
lan_1.to_csv("ra/trung-binh.csv")
lan_1

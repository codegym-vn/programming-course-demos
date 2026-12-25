# Sinh data/bo-kiem-20-dong.json từ 05-bo-kiem-20-dong.xlsx (bộ khởi đầu I01). Chạy: python3 bo-kiem/gen-data.py <đường dẫn xlsx>
import json,openpyxl,re,sys,pathlib
wb=openpyxl.load_workbook(sys.argv[1],read_only=True)
sk=[r for r in wb['SaoKe20'].iter_rows(values_only=True)][1:]
da={r[0]:r for r in list(wb['DapAn'].iter_rows(values_only=True))[1:]}
kq=[r for r in wb['KetQuaBienThe'].iter_rows(values_only=True) if r[0] and re.match(r'K\d\d$',str(r[0]))]
f=lambda n:("−" if n<0 else "")+f"{abs(n):,}".replace(',','.')
rows=[dict(id=r[0],src=da[r[0]][1],date=r[2].strftime('%d/%m/%Y'),amt=f(r[5]),desc=r[4],tier=da[r[0]][3]) for r in sk]
ok=[[1,'',''] for _ in rows]
bad=[]
for r in kq:
    typ=r[6].replace('ĐỎ - ','')
    if typ=='tầng sai': msg=f'tầng thành "{r[4]}" (đúng là "{r[5]}") vì ngày {r[1]} '+(f'bị đọc thành {r[2].strftime("%d/%m/%Y")}.' if r[2] else 'không chuyển được sang kiểu ngày, nên điều kiện lệch tối đa 3 ngày không xét được.')
    elif typ=='ngày sai tháng': msg=f'ngày {r[1]} bị đọc thành {r[2].strftime("%d/%m/%Y")}, nằm ngoài tháng 11; tầng tình cờ vẫn đúng nên chỉ dòng kiểm ngày bắt được.'
    else: msg=f'ngày {r[1]} không chuyển được sang kiểu ngày (DataFormat.Error): đọc theo ngày/tháng thì "tháng" {r[1][3:5]} không tồn tại.'
    bad.append([0,typ,msg])
assert len(bad)==20 and sum(b[1]=='tầng sai' for b in bad)==3 and sum(b[1]=='ngày lỗi' for b in bad)==14
steps=[
 dict(t="Công cụ đang chạy đúng: bộ kiểm 20 dòng xanh",cols="IdDong | TaiKhoan | Ngay (dd/mm/yyyy) | SoThamChieu | NoiDung | SoTien | TenDoiUng | TKDoiUng",
  checks=[['ok','Số dòng vào = ra','20 = 20'],['ok','Tổng tiền vào = ra','khớp'],['ok','Ngày trong tháng 11','20/20'],['ok','Tầng = đáp án','20/20']],res=ok,
  n="Chạy trên mẫu cũ: 9 khớp chắc, 3 khớp gần, 8 ngoại lệ, đúng đáp án. Bấm một ô để xem dòng đó."),
 dict(t="Ngân hàng đổi mẫu sao kê: truy vấn báo lỗi",cols='IdDong | TaiKhoan | <span class="ch">Ngay (MM/DD/YYYY)</span> | SoThamChieu | NoiDung | <span class="ch">So tien GD</span> | TenDoiUng | TKDoiUng',
  err='Expression.Error: Không tìm thấy cột "SoTien" của bảng.<br>Chi tiết: SoTien',
  checks=[['no','Số dòng vào = ra','20 → 0'],['na','Tổng tiền vào = ra','—'],['na','Ngày trong tháng 11','—'],['na','Tầng = đáp án','—']],res=None,
  n="Ngân hàng đổi tên cột số tiền và ghi ngày kiểu tháng/ngày/năm. Lỗi tên cột dễ thấy vì truy vấn dừng hẳn. Lỗi ngày thì không báo gì: phải nhờ bộ kiểm."),
 dict(t="Chỉ sửa tên cột: truy vấn chạy lại, bộ kiểm đỏ 20/20",cols='… | Ngay vẫn đọc theo <span class="ch">dd/mm</span> | … | So tien GD → SoTien | …',
  checks=[['ok','Số dòng vào = ra','20 = 20'],['ok','Tổng tiền vào = ra','khớp'],['no','Ngày trong tháng 11','0/20'],['no','Tầng = đáp án','17/20']],res=bad,
  n="Truy vấn hết báo lỗi, nhưng 14 dòng lỗi kiểu ngày, 3 dòng bị đảo ngày–tháng sang tháng khác, 3 dòng khớp gần rơi xuống ngoại lệ. Dòng kiểm \"mọi ngày trong tháng 11\" bắt cả 20 dòng; chỉ so tầng thì chỉ thấy 3."),
 dict(t="Sửa cả cách đọc ngày (MM/DD/YYYY): xanh lại 20/20",cols='… | Ngay đọc theo <span class="ch">MM/DD/YYYY</span> | … | So tien GD → SoTien | …',
  checks=[['ok','Số dòng vào = ra','20 = 20'],['ok','Tổng tiền vào = ra','khớp'],['ok','Ngày trong tháng 11','20/20'],['ok','Tầng = đáp án','20/20']],res=ok,
  n="Xanh 20/20 mới chạy cả tháng. Ghi nhật ký thay đổi công cụ: ngày sửa, ngân hàng nào đổi gì, ai sửa, kết quả bộ kiểm 20/20."),
]
d=dict(title="Bộ kiểm 20 dòng khi ngân hàng đổi mẫu sao kê",height=540,hint="Bộ kiểm 20 dòng (tệp 05 trong bộ khởi đầu) qua 4 bước. Bấm Bước tiếp; bấm một ô để xem dòng đó.",rows=rows,steps=steps)
out=pathlib.Path(__file__).parent/'data/bo-kiem-20-dong.json'
json.dump(d,open(out,'w'),ensure_ascii=False,indent=1);print(out)

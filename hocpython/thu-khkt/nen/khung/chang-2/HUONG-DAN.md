# Chặng 2: nguyên mẫu, dữ liệu thử, nhật kí

Trên macOS gõ `python3` thay cho `python`.

1. Để thư mục `du-an-chang-2` **cạnh** `du-an-chang-1`, đừng trộn hai thư mục.
2. Chạy `python chep_bai_cu.py`: máy chép kế hoạch, nhật kí, khai báo AI của em sang đây. Bài cũ còn nguyên. Tệp nào ở đây em đã viết rồi thì máy giữ, không đè.
3. Mở `chang_2.py`, đặt `LOI` cho đúng lối của em rồi làm theo một trong hai phần dưới.
4. Ghi tiếp nhật kí cho mỗi buổi đã làm. Cập nhật `khai-bao-ai.md`.
5. Kế hoạch có thay đổi thì viết thêm mục `## Thay đổi so với kế hoạch` ở cuối `ke-hoach.md`: đổi gì, ngày nào, vì sao. Đừng sửa phần cũ như thể đã định vậy từ đầu.
6. Chạy `python dong_goi.py`, đọc CẢNH BÁO, sửa, rồi nộp `bai-nop.zip`.

## Lối dự án của em (`LOI = "du-an"`)

Ghi mỗi lần đo một dòng trong `so-do/so-do.csv`, mở bằng VS Code hoặc Excel. Ý nghĩa từng cột ở đầu tệp `so_lieu.py`.

- Một dòng mẫu, đủ tám cột: `C1,2027-07-15,cách mới,2.1,trong nhà,TV1,đo thật,`
- Số lẻ gõ dấu chấm: `2.1`. Mở bằng Excel thì gõ theo kiểu máy em đang dùng, máy đọc được cả hai.
- Dự án chỉ so với mức đạt: mọi dòng cùng một `nhom`, đạt ghi 1, không đạt ghi 0.
- Đo hỏng, số lạ: giữ dòng, ghi lí do ở `ghi_chu`. Không xoá.
- Cột `loai` ghi `đo thật` hoặc `giả lập`. Số giả lập chỉ để thử chương trình hoặc ước cỡ mẫu.
- Cùng một vật hay một câu thử cả hai cách thì dùng cùng một `ma`. Hai vật đã ghép cặp từ trước khi đo (cùng lô, cùng lúc, cùng chỗ) cũng dùng chung một `ma`.
- Gõ nhầm số: xoá trống ô `ket_qua`, chép số nhầm và lí do sang `ghi_chu`, rồi thêm một dòng đúng.
- Cột `nguoi` là mã người đo: TV1, TV2.
- Đo xong rồi mới làm sạch thì ghi ra tệp khác, giữ nguyên tệp gốc.

Chương trình do em viết thì để tệp `.py` ngay trong thư mục này, `dong_goi.py` sẽ gom vào.

## Lối tập dượt (`LOI = "tap-duot"`)

1. Chép các hàm đã làm vào `cong_cu.py`, chạy `python cong_cu.py` để thử nhanh.
2. Tự viết ít nhất 30 câu hỏi: một ít vào `cau-chinh.csv` để chỉnh chương trình, phần lớn vào `cau-bao-cao.csv` để báo cáo. Cột `dap_an` là mã đoạn trong `kho.py`. Chỉ mở kết quả phần báo cáo khi đã chỉnh xong.
3. Câu hỏi nghiên cứu phải khác các câu đã làm trong khoá.
4. Viết `cach_cu` và `cach_moi` trong `chang_2.py`, chạy `python chang_2.py`. Máy ghi từng kết quả vào `so-do/so-do.csv`.

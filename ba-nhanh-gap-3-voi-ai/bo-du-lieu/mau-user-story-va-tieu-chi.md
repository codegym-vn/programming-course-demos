# Mẫu user story và tiêu chí chấp nhận

CodeGym (giả định) – tài liệu học tập. Dùng ở bài 20284, 20285, 20287 và dự án cuối khoá 20300.

## Mẫu một story

- **Mã story:** US-[số]
- **Story:** Là [vai trò], tôi muốn [việc cần làm], để [lợi ích].
- **Nguồn:** [mã yêu cầu YC-xx; người nói + mã dòng; hoặc email Exx]
- **Luật liên quan:** [mã luật L-xx]
- **Ưu tiên (MoSCoW):** [Phải có / Nên có / Có thì tốt / Lần này không làm]
- **Ghi chú, giả định cần xác nhận:** [điền]

### Tiêu chí chấp nhận (Given–When–Then)

Mỗi kịch bản kiểm một hành vi, có số cụ thể từ luật đã chốt.

```text
Kịch bản 1 (thành công): [tên]
  Given [bối cảnh, có số]
  When  [hành động]
  Then  [kết quả kiểm được]

Kịch bản 2 (thất bại / từ chối): [tên]
  Given ...
  When  ...
  Then  ...

Kịch bản 3 (ca biên): [tên, ví dụ đúng ngày cuối của hạn]
  Given ...
  When  ...
  Then  ...
```

### Chấm INVEST

| Chữ | Câu hỏi | Đạt? | Sửa thế nào |
|---|---|---|---|
| I – Độc lập | Làm được mà không chờ story khác? | | |
| N – Thương lượng được | Nói nhu cầu, không chốt cứng giao diện? | | |
| V – Có giá trị | Có lợi ích cho người dùng hoặc doanh nghiệp? | | |
| E – Ước lượng được | Dev ước lượng được công sức? | | |
| S – Nhỏ | Xong trong một sprint? | | |
| T – Kiểm được | Có tiêu chí chấp nhận kiểm được? | | |

## Ví dụ đã điền (rút gọn)

- **Mã story:** US-01
- **Story:** Là khách hàng đã mua hàng, tôi muốn tự gửi yêu cầu đổi trả cho một món trong đơn, để không phải gọi tổng đài.
- **Nguồn:** [L06], E02, E08
- **Luật liên quan:** hạn đổi trả (đang chờ chốt 7 hay 30 ngày, mâu thuẫn MT01)

```text
Kịch bản 1: gửi trong hạn
  Given khách nhận hàng ngày 01/12/2026
    và hạn đổi trả là 7 ngày (giả định cần xác nhận)
  When  khách gửi yêu cầu ngày 08/12/2026 kèm 2 ảnh
  Then  hệ thống tạo yêu cầu trạng thái "Mới"
```

## Định nghĩa "Sẵn sàng" (story được đưa vào sprint khi)

- Có nguồn, có tiêu chí Given–When–Then gồm ca biên.
- Luật liên quan đã chốt, hoặc giả định đã có người quyết và hạn.
- Dev và tester đã đọc, không còn câu hỏi chặn.

## Định nghĩa "Hoàn thành" (story xong khi)

- Mọi kịch bản tiêu chí chấp nhận chạy đạt.
- Đặc tả và ma trận truy vết đã cập nhật.
- Người đặt hàng hoặc quản lý sản phẩm đã xem.

# Mẫu đặc tả rút gọn cho một tính năng

CodeGym (giả định) – tài liệu học tập. Mẫu trống; điền cho tính năng của bạn. Dùng ở bài 20287 (ráp đặc tả) và dự án cuối khoá 20300.

Quy tắc trích nguồn: mỗi yêu cầu, luật, con số ghi nguồn (người nói + mã dòng bản ghi như [H08], hoặc mã email E01–E15). Không có nguồn thì ghi "giả định cần xác nhận".

- **Tên tính năng:** [điền]
- **Phiên bản / ngày:** [điền]
- **Người viết:** [điền]   **Người duyệt phạm vi:** [điền, ví dụ quản lý sản phẩm]

## 1. Mục tiêu và chỉ số thành công

| Mục tiêu kinh doanh | Chỉ số | Hiện tại | Mong muốn | Hạn | Nguồn |
|---|---|---|---|---|---|
| [điền] | [điền, có định nghĩa cách tính] | [điền] | [điền] | [điền] | [điền] |

## 2. Phạm vi

- **Trong phạm vi (lát phát hành 1):** [điền]
- **Ngoài phạm vi / để sau:** [điền, kèm nguồn của yêu cầu bị để sau]

## 3. Các bên liên quan

| Bên | Vai trò với tính năng | Quan tâm | Người xác nhận |
|---|---|---|---|
| [điền] | [điền] | [điền] | [điền] |

## 4. Quy trình

- Quy trình hiện tại (tóm tắt hoặc mã Mermaid): [điền]
- Quy trình mới (mã Mermaid, có nhánh từ chối): [điền]

## 5. Luật nghiệp vụ

| Mã luật | Nội dung | Nguồn | Trạng thái (đã chốt / chờ chốt) |
|---|---|---|---|
| L-01 | [điền] | [điền] | [điền] |

Bảng quyết định (nếu luật có nhiều điều kiện):

| Điều kiện 1 | Điều kiện 2 | Điều kiện 3 | Kết quả | Nguồn |
|---|---|---|---|---|
| [điền] | [điền] | [điền] | [điền hoặc "Hỏi lại"] | [điền] |

## 6. User story và tiêu chí chấp nhận

Mỗi story theo mẫu `mau-user-story-va-tieu-chi.md`: mã, câu story, nguồn, tiêu chí Given–When–Then (ca thành công, ca thất bại, ca biên).

## 7. Yêu cầu phi chức năng

| Mã | Nhóm (hiệu năng, bảo mật, phân quyền, dữ liệu cá nhân, điện thoại, nhật ký…) | Yêu cầu đo được | Người xác nhận | Nguồn |
|---|---|---|---|---|
| NF-01 | [điền] | [điền] | [điền] | [điền] |

## 8. Dữ liệu

| Thực thể | Thuộc tính chính | Ai sở hữu / ai được xem | Ghi chú |
|---|---|---|---|
| [điền] | [điền] | [điền] | [điền] |

Tích hợp với hệ thống khác (API): [điền: hệ thống, dữ liệu gửi đi, dữ liệu nhận về, trường còn thiếu, tình huống lỗi]

## 9. Giả định và câu hỏi còn mở

| Mã | Câu hỏi / giả định | Phương án | Ai quyết | Hạn trả lời |
|---|---|---|---|---|
| [điền] | [điền] | [điền] | [điền] | [điền] |

## 10. Từ điển thuật ngữ

| Thuật ngữ | Nghĩa trong tài liệu này | Không dùng thay bằng |
|---|---|---|
| [điền] | [điền] | [điền, ví dụ từ đồng nghĩa dễ gây lẫn] |

## 11. Lịch sử thay đổi

| Phiên bản | Ngày | Người | Thay đổi | Phiếu yêu cầu thay đổi |
|---|---|---|---|---|
| 0.1 | [điền] | [điền] | Bản đầu | |

## Bảng kiểm 6 điểm trước khi gửi

1. Có nguồn: mọi yêu cầu, luật, con số có nguồn hoặc ghi "giả định cần xác nhận".
2. Nhất quán thuật ngữ: một khái niệm một tên (theo mục 10).
3. Không mâu thuẫn nội bộ: cùng một luật không nói hai kiểu ở hai mục.
4. Đo được: không còn chữ "nhanh", "dễ", "thân thiện" mà không có số.
5. Đủ ca ngoại lệ: có luồng từ chối, huỷ, lỗi tích hợp, ca biên.
6. Ghi rõ giả định: mọi điều chưa chốt nằm ở mục 9, có người quyết và hạn.

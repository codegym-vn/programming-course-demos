# Bộ câu lệnh kiểm từng loại câu trả lời và thói quen của nhóm

Dán vào Gemini, ChatGPT hoặc Claude (bản miễn phí dùng được). Thay phần trong ngoặc vuông. Không dán dữ liệu bí mật của công ty hay khách hàng.

## Số liệu và thống kê

```text
Liệt kê MỌI con số trong đoạn văn dưới đây thành bảng: Con số | Ai đo, năm nào, đo trên ai | Đường link nguồn gốc để tôi tự mở | Mức chắc chắn (chắc / nên kiểm / đoán).
Số nào không chỉ ra được nguồn gốc cụ thể thì ghi "không có nguồn", đừng đoán tên nguồn.
Sau bảng, viết lại đoạn văn: giữ số có nguồn (ghi nguồn và năm trong ngoặc), bỏ số không có nguồn.

Đoạn văn: [dán đoạn văn có số liệu]
```

## Phép tính, phần trăm, bảng tính

```text
Kiểm lại mọi phép tính trong câu trả lời vừa rồi (hoặc bảng dưới đây). Nếu bạn chạy được công cụ tính toán (chạy code hoặc phân tích dữ liệu), hãy dùng công cụ, không tính nhẩm.
Với mỗi dòng có phép tính, trình bày bảng: Dòng | Phép tính đầy đủ | Kết quả tính lại | Kết quả cũ | Khớp hay lệch.
Sau đó làm phép tính ngược cho dòng tổng và dòng chiết khấu, để tôi tự bấm máy tính kiểm.
Cuối cùng liệt kê giả định bạn đã dùng (ví dụ chiết khấu tính trên học phí hay trên tổng), để tôi xác nhận.

Bảng: [dán bảng hoặc đoạn có phép tính]
```

## Tóm tắt tài liệu

```text
Tóm tắt tài liệu dưới đây cho [điền người đọc, ví dụ: trưởng phòng cần quyết định có dời ngày sự kiện không].
Quy tắc:
1. Mỗi ý tóm tắt kèm vị trí trong tài liệu (điều, mục hoặc trang) và một câu trích NGUYÊN VĂN làm bằng chứng.
2. Có mục riêng "Hạn, điều kiện, ngoại lệ, chi phí, mức phạt", trích nguyên văn từng câu liên quan. Không có thì ghi "tài liệu không nói".
3. Giữ đúng mức độ của từ gốc: "nên", "phải", "có thể", "tối đa". Không thêm điều tài liệu không viết.
4. Cuối cùng liệt kê 3 ý tôi nên tự đối chiếu với bản gốc trước khi gửi.

Tài liệu: [dán tài liệu đã che thông tin]
```

## Trích dẫn, tài liệu tham khảo, đường link

```text
Kiểm từng tài liệu tham khảo dưới đây bằng tìm kiếm trên web, không dựa vào trí nhớ.
Với mỗi tài liệu, trả lời bảng: Tài liệu | Tìm thấy chưa (có / không / không chắc) | Đường link trang chính thức hoặc trang của nơi xuất bản | Tác giả và năm có khớp không | Câu trong tài liệu đỡ cho ý "[điền ý bạn định trích]" (trích nguyên văn, hoặc ghi "không tìm thấy câu này").
Không được sửa hay bổ sung thông tin cho tài liệu không tìm thấy. Không tìm thấy thì ghi "không tìm thấy".

Danh sách: [dán danh sách tài liệu]
```

## Luật, thuế, sức khoẻ (mức đỏ)

```text
Câu trả lời vừa rồi thuộc mức đỏ. Giúp tôi kiểm, không trả lời lại:
1. Liệt kê mọi khẳng định về quy định, kèm tên văn bản, số hiệu, ngày ban hành, điều, khoản. Không nêu được văn bản cụ thể thì ghi "không có văn bản".
2. Với mỗi văn bản: mở ở cổng chính thức nào, xem mục nào để kiểm hiệu lực.
3. Các ngoại lệ có thể làm câu trả lời thay đổi.
4. 3 câu hỏi cụ thể để tôi hỏi [điền: kế toán trưởng / pháp chế / bác sĩ / phòng đào tạo].
Nói rõ mốc kiến thức của bạn.
```

## Người, công ty, sự kiện mới

```text
Tôi chuẩn bị gặp [điền tên tổ chức] ở [điền thành phố], hoạt động trong ngành [điền ngành]. Hãy tìm trên web và trả lời bảng:
Thông tin | Nội dung | Nguồn (đường link trang chính thức hoặc báo) | Ngày đăng của nguồn | Mức chắc chắn (chắc / nên kiểm / đoán)
Các dòng: ngành nghề chính, người lãnh đạo hiện tại và chức vụ, địa chỉ, 3 tin gần nhất.
Quy tắc: ghi rõ mốc kiến thức của bạn; nếu có công ty cùng tên hoặc tên gần giống thì liệt kê riêng để tôi không nhầm; thông tin không có nguồn kèm ngày thì ghi "chưa xác minh". Không đưa thông tin đời tư của cá nhân.
```

## Ảnh, video, tin tức

```text
Tôi nhận được ảnh (hoặc tin) này qua [điền kênh: nhóm Zalo / Facebook / email], kèm lời: "[chép lời kèm theo]". Tôi định [điền việc: chia sẻ / đăng lên trang công ty / đưa vào báo cáo].
Đừng kết luận thật hay giả. Hãy:
1. Mô tả những chi tiết trong ảnh có thể kiểm được (địa điểm, chữ, biển hiệu, thời tiết, trang phục, sự kiện).
2. Gợi ý từ khoá để tôi tìm ảnh ngược và tìm tin ở báo lớn.
3. Liệt kê 3 câu hỏi tôi nên hỏi người đăng đầu tiên hoặc người ở hiện trường.
4. Nếu bạn kiểm được dấu nhận biết nội dung AI trên ảnh này, nói rõ kết quả và giới hạn của cách kiểm đó.
```

## Soạn bảng kiểm một trang cho nhóm

```text
Tôi làm ở nhóm [điền tên nhóm, ví dụ: phòng kinh doanh / phòng kế toán / tổ chuyên môn Toán]. Nhóm hay dùng AI chat cho các việc sau: [liệt kê 5 đến 8 loại việc].
Hãy soạn "bảng kiểm một trang" dạng bảng với các cột: Loại việc | Mức rủi ro (xanh / vàng / đỏ) | Khẳng định phải kiểm | Nguồn chuẩn của nhóm | Người duyệt khi mức đỏ.
Quy tắc xếp mức: xanh là ý tưởng, nháp, chỉ mình dùng; vàng là gửi người khác, có số, tên, ngày; đỏ là tiền, luật, thuế, sức khoẻ, hợp đồng, thông tin công bố công khai.
Ở cột "Nguồn chuẩn", nếu bạn không biết nguồn nội bộ của chúng tôi thì ghi "[nhóm điền]", đừng đoán.
Sau bảng, viết 3 câu giới thiệu bảng cho nhóm, giọng nhẹ nhàng, nhấn mạnh bảng giúp tiết kiệm thời gian chứ không thêm thủ tục.
```

## Ghi chú kiểm chứng khi gửi người khác

```text
Viết giúp tôi một ghi chú kiểm chứng ngắn (tối đa 2 dòng) để đặt ở [điền vị trí: cuối email gửi khách / cuối báo cáo gửi sếp / chân slide].
AI đã giúp: [điền: soạn nháp / tóm tắt / tính toán / gợi ý số liệu].
Tôi đã kiểm: [điền nội dung đã kiểm, nguồn, ngày].
Chưa kiểm: [điền, hoặc "không có"].
Giọng: [điền: lịch sự với khách / ngắn gọn với sếp / trung tính cho slide]. Không xin lỗi, không đổ trách nhiệm cho AI, không dùng từ chuyên môn.
```

## Tin đính chính khi lỗi đã lọt ra ngoài

```text
Một nội dung có lỗi đã gửi ra ngoài. Thông tin:
- Nội dung sai: [điền]
- Thông tin đúng: [điền]
- Ai đã nhận: [điền: khách hàng trên trang công ty / nhóm phụ huynh / sếp và phòng ban]
- Quyết định của người có thẩm quyền về quyền lợi của người nhận (nếu có): [điền]
Hãy:
1. Soạn tin đính chính tối đa 4 câu: thông tin sai, thông tin đúng, việc người nhận cần làm, một lời xin lỗi ngắn. Không nhắc tới AI, không đổ lỗi cho ai.
2. Dựa vào quy trình 4 bước Rủi ro, Khẳng định, Nguồn, Chốt, gợi ý lỗi có thể đã lọt ở bước nào (đặt câu hỏi để tôi tự trả lời, không kết luận thay tôi).
3. Đề xuất một dòng cần thêm hoặc sửa trong bảng kiểm một trang của nhóm.
```

## Xem lại ghi chú kiểm chứng cuối tuần

```text
Dưới đây là các ghi chú kiểm chứng của tôi trong tuần (mỗi dòng: việc, mức rủi ro, đã kiểm gì, nguồn, kết quả).
Hãy:
1. Đếm số lần gặp từng kiểu sai: bịa số, bịa nguồn, lỗi thời, nhầm người, tính sai, hiểu sai câu hỏi, chiều theo bạn.
2. Chỉ ra loại việc nào hay có lỗi nhất và nguồn nào tôi dùng nhiều nhất.
3. Đề xuất 1 dòng nên thêm vào bảng kiểm một trang của nhóm và 1 câu nên thêm vào bản hướng dẫn trợ lý Người soát.
4. Chỉ ra ghi chú nào chưa đủ (thiếu nguồn, thiếu ngày), để tôi viết lại.
Không đoán thêm thông tin ngoài các ghi chú.

Ghi chú: [dán các ghi chú kiểm chứng trong tuần]
```

Công ty CodeGym (giả định) – tài liệu học tập của khoá "Không tin AI mù quáng: kiểm chứng câu trả lời của AI trong 2 phút".

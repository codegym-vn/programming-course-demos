# Bộ câu lệnh kiểm chứng: tự khai, phản biện và các câu lệnh đi kèm

Khoá "Không tin AI mù quáng: kiểm chứng câu trả lời của AI trong 2 phút" (CodeGym Learn). Dùng được trên Gemini, ChatGPT, Claude bản miễn phí. Thay chỗ [điền ...]. Không dán dữ liệu bí mật của công ty hoặc khách hàng.

## 1. Câu lệnh tự khai (dán ngay sau câu trả lời cần dùng, cùng cuộc trò chuyện)

```text
Trước khi tôi dùng câu trả lời trên, hãy tự khai:
1. Liệt kê mọi khẳng định kiểm được trong câu trả lời (con số, tên người, tên tổ chức, ngày, trích dẫn, tên văn bản, đường link, phép tính, so sánh "nhất/đầu tiên/duy nhất"). Trích nguyên văn.
2. Với mỗi khẳng định, ghi mức chắc chắn: CHẮC (kiến thức phổ biến, ít thay đổi) / NÊN KIỂM (có thể đã đổi hoặc dễ nhầm) / ĐOÁN (bạn không có nguồn cụ thể).
3. Ghi cách kiểm nhanh nhất: nguồn gốc nên mở, hoặc từ khoá để tìm.
4. Ghi điều bạn không biết hoặc không thể biết (thông tin nội bộ, sự kiện sau mốc kiến thức của bạn).
Trình bày bảng: STT | Khẳng định | Mức chắc chắn | Cách kiểm.
Không thêm thông tin mới. Không chắc thì ghi ĐOÁN, đừng làm đẹp.
```

## 2. Tự khai gộp ngay trong câu hỏi

```text
[điền câu hỏi của bạn]
Sau câu trả lời, thêm mục "Tự khai": bảng STT | Khẳng định | Mức chắc chắn (CHẮC / NÊN KIỂM / ĐOÁN) | Cách kiểm, và một dòng "Điều tôi không biết". Không chắc thì ghi ĐOÁN.
```

## 3. Hỏi lại trước khi trả lời (chặn kiểu sai "hiểu sai câu hỏi")

```text
Trước khi trả lời, nếu câu hỏi của tôi có chỗ chưa rõ (phạm vi, thời gian, đối tượng, mục đích sử dụng), hãy hỏi lại tôi tối đa 3 câu. Chỉ trả lời sau khi tôi đã trả lời các câu hỏi đó. Nếu câu hỏi đã đủ rõ, nói "Câu hỏi đã rõ" rồi trả lời.
Câu hỏi: [điền câu hỏi]
```

## 4. Soát trích dẫn (khi AI đã bật tìm kiếm web)

```text
Với từng trích dẫn trong câu trả lời trên, hãy kiểm lại và trình bày bảng:
Khẳng định | Số trích dẫn | Câu nguyên văn trong trang nguồn đỡ khẳng định đó | Trang thuộc ai, ngày đăng | Khớp hoàn toàn / khớp một phần (ghi khác ở đâu: năm, phạm vi, "dự kiến" hay "đã đạt") / không tìm thấy câu.
Nếu không mở được trang, ghi "không mở được". Không tự diễn giải thay cho trang nguồn.
```

## 5. Câu lệnh phản biện (dán vào AI thứ hai, khác hãng)

```text
Bạn là người phản biện khó tính. Đọc câu trả lời dưới đây (do một AI khác viết) như một người sắp hỏi vặn tôi.
Liệt kê:
1. 3 khẳng định yếu nhất và vì sao (không có nguồn, có thể đã cũ, có thể nhầm người, phép tính sai, hiểu sai câu hỏi).
2. Chỗ nào có thể là thông tin không có thật.
3. Những câu tôi sẽ bị hỏi lại.
4. Tôi nên kiểm gì trước, ở nguồn nào.
Không sửa văn, không khen, không thêm số liệu mới. Không chắc thì nói "không chắc".
Câu hỏi gốc: [điền câu hỏi]
Câu trả lời cần phản biện: [dán câu trả lời]
```

## 6. So hai câu trả lời của hai AI

```text
Dưới đây là hai câu trả lời của hai AI khác nhau cho cùng một câu hỏi. So sánh và trình bày bảng: Khẳng định | AI A nói | AI B nói | Giống/Khác | Cần kiểm ở nguồn nào.
Chỉ ra chỗ hai câu trả lời mâu thuẫn và chỗ cả hai có thể cùng đoán (không có nguồn). Không tự chọn bên đúng nếu không có nguồn.
Câu hỏi: [điền]
AI A: [dán]
AI B: [dán]
```

## 7. Viết lại bản cuối và ghi chú kiểm chứng (sau khi đã tự kiểm)

```text
Dưới đây là câu trả lời của bạn và kết quả tôi đã tự kiểm.
Hãy viết lại câu trả lời theo đúng kết quả kiểm: câu "dùng" giữ nguyên, câu "sửa" thay bằng thông tin tôi đưa (chép đúng con số, điều kiện), câu "bỏ" xoá đi mà vẫn giữ đoạn văn mạch lạc. Không thêm con số, tên hay nguồn mới.
Sau đó viết một ghi chú kiểm chứng dưới 40 chữ theo mẫu: "AI hỗ trợ soạn [...]. Đã kiểm [...] với [...] ngày [...]. Đã sửa [...]. Đã bỏ [...]."
Kết quả kiểm:
- [khẳng định 1]: dùng, nguồn [...]
- [khẳng định 2]: sửa thành [...], nguồn [...]
- [khẳng định 3]: bỏ, lý do [...]
```

Nhớ: nhãn CHẮC/NÊN KIỂM/ĐOÁN và kết quả phản biện là AI tự đánh giá. Chúng chỉ ra chỗ cần kiểm, không thay việc mở nguồn. Mức đỏ (tiền, luật, thuế, sức khoẻ, hợp đồng, thông tin công khai) luôn cần văn bản gốc hoặc người có chuyên môn.

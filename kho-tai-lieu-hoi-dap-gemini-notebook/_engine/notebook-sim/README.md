# notebook-sim

Engine mô phỏng Gemini Notebook (NotebookLM): 3 cột Nguồn / Trò chuyện / Studio (màn ≤640px thành 3 tab). Tự chứa, không tài nguyên ngoài, có dark mode. Giao diện vẽ trung tính, không logo.

## Cách dùng
1. Viết `data.json` (xem mẫu: `_planning/A04/A04-illus/pages/nbsim_pages_A.py` dựng sẵn nguồn của bộ khởi đầu: QC26, QC24, ST, MS).
2. `python3 build.py data.json <thu-muc-trang>/index.html` (kiểm id đoạn trùng và trích dẫn hỏng rồi ghép vào `template.html`).

## Dữ liệu
```json
{"title":"Tiêu đề trang", "embed_height":600, "height":470,
 "lead":"Câu dẫn một dòng, **đậm** được",
 "notebook":"Tên notebook",
 "sources":[{"id":"qc26","name":"quy-che-cong-tac-phi-2026.pdf","type":"PDF","on":true,
             "paras":[{"id":"d7","text":"Điều 7. ..."}]}],
 "turns":[{"q":"Câu hỏi (hiện thành nút gợi ý)","note":"tên ghi chú khi lưu",
           "a":[{"t":"Ý trả lời, **đậm** được","c":["qc26:d7"],"p":1},
                {"t":"Ý gạch đầu dòng","c":["qc26:d8","qc26:d3"]}],
           "after":"(tuỳ chọn) khung nhận xét sau câu trả lời"}],
 "studio":[{"label":"Tổng quan bằng âm thanh","desc":"mô tả ngắn","view":"nội dung hiện khi bấm"}],
 "welcome":"(tuỳ chọn) lời chào đầu khung chat",
 "sourceNote":"(tuỳ chọn) ghi chú dưới danh sách nguồn",
 "foot":"(tuỳ chọn) dòng chân trang; mặc định nhắc tên nút có thể khác",
 "mode":"thuong | tim-loi",
 "timLoi":{"turn":0,"giaiThich":"giải thích khi bấm đúng ý sai","mo":"qc26:d11","hint":"(tuỳ chọn)","lead":"(tuỳ chọn)"}}
```
- `c`: danh sách trích dẫn `idNguồn:idĐoạn`; số trích dẫn tự đánh 1, 2, 3 theo thứ tự xuất hiện. Bấm số → cột Nguồn mở đúng tài liệu, cuộn và tô vàng đoạn gốc.
- `p:1`: ý là một đoạn văn (không gạch đầu dòng).
- Chế độ tìm lỗi (`mode:"tim-loi"` hoặc `?che-do=tim-loi`): trong lượt `timLoi.turn`, mỗi ý có nút "Ý này sai?". Đặt `sai:true` cho đúng 1 ý; ý khác có thể có `vi` (phản hồi khi học viên bấm nhầm). Bấm đúng → hiện `giaiThich` và mở đoạn `mo`.
- Tham số URL: `?vd=N` tự hỏi câu N; `?mo=qc26:d7` mở sẵn đoạn; `?nhanh` bỏ hiệu ứng chờ.

## Trang đang dùng engine
- `module-1-.../1-1-.../notebook-dau-tien/` (bài 1.1)
- `module-2-.../2-2-.../tim-y-sai/` (bài 2.2, chế độ tìm lỗi)

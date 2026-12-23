#!/bin/sh
# Dựng lại mọi trang Module 4–6 (agent B). Chạy trong thư mục kiem-chung-cau-tra-loi-ai/.
M4A=module-4-kiem-tung-loai-cau-tra-loi/4-1-so-phep-tinh-va-tom-tat
M4B=module-4-kiem-tung-loai-cau-tra-loi/4-2-nguon-quy-dinh-nguoi-va-anh
M5=module-5-kiem-chung-thanh-thoi-quen-cua-ca-nhom/5-1-quy-tac-chung-cua-nhom
M6=module-6-tong-ket/6-1-do-lai-va-du-an-cuoi-khoa
python3 engine-b/build.py calc-check engine-b/data/kiem-phep-tinh.json $M4A/kiem-phep-tinh
python3 engine-b/build.py card-sorter engine-b/data/kiem-trich-dan.json $M4B/kiem-trich-dan
python3 engine-b/build.py card-sorter engine-b/data/kiem-anh-va-tin.json $M4B/kiem-anh-va-tin
python3 engine-b/build.py checklist-builder engine-b/data/bang-kiem-mot-trang.json $M5/bang-kiem-mot-trang
# Bài đo cuối khoá dùng engine verdict-timer của agent A (engine/), dữ liệu ở engine-b/data.
python3 engine/build.py verdict-timer engine-b/data/bai-do-cuoi-khoa.json $M6/bai-do-cuoi-khoa

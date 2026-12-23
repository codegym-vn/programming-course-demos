#!/bin/sh
# Dựng lại 8 trang mô phỏng của agent A (Module 1-3). Chạy từ bất kỳ đâu.
cd "$(dirname "$0")/.." || exit 1
M1=module-1-vi-sao-tu-hoc-cham/1-1-bat-dau
M2=module-2-muc-tieu-ban-do-ke-hoach-30-ngay/2-1-lap-ke-hoach-hoc
M3=module-3-hieu-nhanh-cung-gia-su-ai/3-1-hieu-nhanh-va-hieu-dung
python3 engine/build.py chat-replay       engine/data/che-do-thuong-va-che-do-hoc.json $M1/che-do-thuong-va-che-do-hoc
python3 engine/build.py assistant-builder engine/data/dung-gia-su-rieng.json          $M1/dung-gia-su-rieng
python3 engine/build.py before-after      engine/data/moc-ngay-1.json                 $M2/moc-ngay-1
python3 engine/build.py skill-map         engine/data/ban-do-ky-nang.json             $M2/ban-do-ky-nang
python3 engine/build.py weekly-planner    engine/data/ke-hoach-30-ngay.json           $M2/ke-hoach-30-ngay
python3 engine/build.py chat-replay       engine/data/giai-thich-ba-muc.json          $M3/giai-thich-ba-muc
python3 engine/build.py chat-replay       engine/data/hoi-nguoc-sumifs.json           $M3/hoi-nguoc-sumifs
python3 engine/build.py chat-replay       engine/data/gia-su-chieu-theo.json          $M3/gia-su-chieu-theo

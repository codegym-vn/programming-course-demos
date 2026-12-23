#!/bin/sh
# Dựng lại mọi trang Module 1–3 (agent A). Chạy trong thư mục engine/.
M1=../module-1-ai-vao-nghe-kiem-thu/1-1-bat-dau
M2=../module-2-tu-yeu-cau-ra-test-case
M3=../module-3-tham-do-va-bao-loi/3-1-tham-do-va-bao-loi
python3 build.py data-masker data/che-du-lieu-log.json $M1/che-du-lieu-log
python3 build.py prompt-builder data/cau-lenh-4-phan.json $M1/cau-lenh-4-phan
python3 build.py doc-review data/soat-dac-ta-ma-giam-gia.json $M2/2-1-soat-yeu-cau-va-thiet-ke-test-case/soat-dac-ta-ma-giam-gia
python3 build.py boundary-explorer data/gia-tri-bien.json $M2/2-1-soat-yeu-cau-va-thiet-ke-test-case/gia-tri-bien
python3 build.py state-machine data/trang-thai-don-hang.json $M2/2-1-soat-yeu-cau-va-thiet-ke-test-case/trang-thai-don-hang
python3 build.py verdict data/ra-test-case-ai-viet.json $M2/2-2-kiem-bo-test-case-va-du-lieu-test/ra-test-case-ai-viet
python3 build.py charter-timer data/phien-tham-do-30-phut.json $M3/phien-tham-do-30-phut
python3 build.py verdict data/bao-loi-tu-ghi-chu.json $M3/bao-loi-tu-ghi-chu

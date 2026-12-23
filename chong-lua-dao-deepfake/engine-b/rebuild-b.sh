#!/bin/sh
# Dựng lại mọi trang Module 4–6 (agent B). Chạy trong thư mục engine-b/.
M4=../module-4-phong-thu-cho-cong-ty/4-1-phong-thu-cho-cong-ty
M5=../module-5-phong-thu-cho-gia-dinh/5-1-phong-thu-cho-gia-dinh
M6A=../module-6-khi-lo-bi-lua-va-ke-hoach-phong-thu/6-1-xu-ly-su-co
M6B=../module-6-khi-lo-bi-lua-va-ke-hoach-phong-thu/6-2-ke-hoach-phong-thu-va-du-an-cuoi-khoa
python3 build.py builder data/quy-trinh-chuyen-tien.json $M4/quy-trinh-chuyen-tien
python3 build.py checklist data/bao-ve-tai-khoan-cong-viec.json $M4/bao-ve-tai-khoan-cong-viec
python3 build.py checklist data/cai-dat-dien-thoai-bo-me.json $M5/cai-dat-dien-thoai-bo-me
python3 build.py timer-checklist data/30-phut-dau.json $M6A/30-phut-dau
python3 build.py builder data/ke-hoach-phong-thu.json $M6B/ke-hoach-phong-thu

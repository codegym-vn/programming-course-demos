#!/bin/sh
# Dựng lại mọi trang Module 3–4 (agent B). Chạy trong thư mục engine-b/.
M31=../module-3-cv-rieng-trong-15-phut/3-1-viet-cv
M32=../module-3-cv-rieng-trong-15-phut/3-2-hoan-thien-cv
M41=../module-4-thu-xin-viec-va-ho-so-truc-tuyen/4-1-duoc-nhin-thay
python3 build.py bullet-builder data/ghep-gach-dau-dong.json $M31/ghep-gach-dau-dong
python3 build.py skill-bridge data/cau-noi-ky-nang.json $M31/cau-noi-ky-nang
python3 build.py step-timer data/quy-trinh-15-phut.json $M32/quy-trinh-15-phut
python3 build.py checklist-scorer data/bang-kiem-12-diem.json $M32/bang-kiem-12-diem
python3 build.py letter-compare data/so-sanh-hai-thu.json $M41/so-sanh-hai-thu
python3 build.py chat-replay data/nhan-tin-xin-loi-khuyen.json $M41/nhan-tin-xin-loi-khuyen

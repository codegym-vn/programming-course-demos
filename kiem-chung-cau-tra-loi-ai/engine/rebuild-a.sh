#!/bin/sh
# Dựng lại mọi trang Module 1–3 (agent A). Chạy trong thư mục engine/.
M1=../module-1-vi-sao-ai-tra-loi-troi-chay-ma-van-sai/1-1-ai-sai-the-nao
M21=../module-2-quy-trinh-kiem-chung-2-phut/2-1-bon-buoc-trong-2-phut
M22=../module-2-quy-trinh-kiem-chung-2-phut/2-2-luyen-den-khi-du-2-phut
M3=../module-3-de-ai-kiem-ai/3-1-ai-lam-thay-phan-kiem
python3 build.py chat-replay data/hoi-ba-lan-ba-con-so.json $M1/hoi-ba-lan-ba-con-so
python3 build.py verdict-timer data/bai-do-dau-khoa.json $M1/bai-do-dau-khoa
python3 build.py claim-highlighter data/gach-khang-dinh.json $M21/gach-khang-dinh
python3 build.py step-timer data/bam-gio-tung-buoc.json $M22/bam-gio-tung-buoc
python3 build.py chat-replay data/cau-lenh-tu-khai.json $M3/cau-lenh-tu-khai
python3 build.py compare-two data/ai-thu-hai-phan-bien.json $M3/ai-thu-hai-phan-bien
python3 build.py assistant-builder data/tro-ly-nguoi-soat.json $M3/tro-ly-nguoi-soat

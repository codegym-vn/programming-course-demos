#!/bin/sh
# Dựng lại 9 trang của Module 4–6 (agent B). CodeGym (giả định) – tài liệu học tập.
cd "$(dirname "$0")"
M4=../module-4-kiem-thu-api/4-1-api-tu-tai-lieu-den-bo-kiem-thu
M51=../module-5-tu-dong-hoa-giao-dien/5-1-tu-test-case-den-code-test
M52=../module-5-tu-dong-hoa-giao-dien/5-2-ra-code-test-va-test-chap-chon
M61=../module-6-kiem-thu-tinh-nang-ai/6-1-kiem-thu-tinh-nang-dung-ai
M62=../module-6-kiem-thu-tinh-nang-ai/6-2-rap-thanh-quy-trinh-va-du-an-cuoi-khoa
python3 build.py api-anatomy data/giai-phau-yeu-cau-api.json $M4/giai-phau-yeu-cau-api
python3 build.py chat-replay data/postman-agent-mode.json $M4/postman-agent-mode
python3 build.py flow-runner data/luong-dat-hang.json $M4/luong-dat-hang
python3 build.py code-explainer data/doc-test-playwright.json $M51/doc-test-playwright
python3 build.py chat-replay data/ai-viet-test-dang-nhap.json $M51/ai-viet-test-dang-nhap
python3 build.py step-reveal data/ba-agent-kiem-thu.json $M51/ba-agent-kiem-thu
python3 build.py flaky-sim data/test-chap-chon.json $M52/test-chap-chon
python3 build.py eval-scorer data/cham-chatbot.json $M61/cham-chatbot
python3 build.py weekly-planner data/ke-hoach-vong-phat-hanh.json $M62/ke-hoach-vong-phat-hanh

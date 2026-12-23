#!/bin/sh
# Dựng lại 7 trang của Module 1–3 (agent A). Chạy từ thư mục chong-lua-dao-deepfake.
set -e
cd "$(dirname "$0")/.."
B="python3 engine/build.py"
$B chat-replay engine/data/tro-ly-soat-tin.json module-1-lua-dao-thoi-ai/1-1-bat-dau/tro-ly-soat-tin
$B sorter engine/data/nut-bam-tam-ly.json module-1-lua-dao-thoi-ai/1-1-bat-dau/nut-bam-tam-ly
$B phone-inbox engine/data/hop-tin-nhan.json module-2-nhan-dien-tin-nhan-va-cuoc-goi-gia/2-1-tin-nhan-email-duong-link-ung-dung/hop-tin-nhan
$B link-check engine/data/kiem-duong-link.json module-2-nhan-dien-tin-nhan-va-cuoc-goi-gia/2-1-tin-nhan-email-duong-link-ung-dung/kiem-duong-link
$B call-sim engine/data/cuoc-goi-gia-danh.json module-2-nhan-dien-tin-nhan-va-cuoc-goi-gia/2-2-cuoc-goi-va-loi-moi/cuoc-goi-gia-danh
$B flow-steps engine/data/hanh-trinh-lam-nhiem-vu.json module-2-nhan-dien-tin-nhan-va-cuoc-goi-gia/2-2-cuoc-goi-va-loi-moi/hanh-trinh-lam-nhiem-vu
$B call-sim engine/data/thu-thach-video-call.json module-3-deepfake-va-xac-minh/3-1-nhan-dien-va-xac-minh/thu-thach-video-call

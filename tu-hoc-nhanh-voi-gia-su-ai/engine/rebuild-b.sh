#!/bin/sh
# Dựng lại 7 trang của Module 4–6 (agent B). Chạy được từ bất kỳ đâu.
set -e
cd "$(dirname "$0")/.."
B="python3 engine/build.py"
M4=module-4-nho-lau-va-luyen-thanh-phan-xa/4-1-nho-lau-va-luyen-tap
M5=module-5-hoc-qua-du-an-va-giu-nhip/5-1-du-an-va-giu-nhip
M6=module-6-do-ket-qua-va-dung-lai/6-1-do-ket-qua-va-dung-lai
$B flashcard-sim engine/data/the-ghi-nho-cua-minh.json $M4/the-ghi-nho-cua-minh
$B scorer engine/data/vung-vua-ngoai-tam.json $M4/vung-vua-ngoai-tam
$B chat-replay engine/data/cuoc-goi-luyen-noi.json $M4/cuoc-goi-luyen-noi
$B flow-steps engine/data/du-an-nho-cua-ha.json $M5/du-an-nho-cua-ha
$B step-reveal engine/data/thang-goi-y-3-nac.json $M5/thang-goi-y-3-nac
$B habit-tracker engine/data/lich-30-ngay.json $M5/lich-30-ngay
$B before-after engine/data/so-sanh-ngay-1-ngay-30.json $M6/so-sanh-ngay-1-ngay-30

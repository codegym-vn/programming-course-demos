#!/bin/sh
# Dựng lại 4 trang của Module 1–2 (agent A). Chạy từ bất kỳ đâu.
set -e
cd "$(dirname "$0")/.."
B="python3 engine-a/build.py"
$B ats-view engine-a/data/ats-view.json module-1-nha-tuyen-dung-doc-ho-so-the-nao/1-1-bat-dau/ats-view
$B chat-kho engine-a/data/phong-van-lap-kho.json module-1-nha-tuyen-dung-doc-ho-so-the-nao/1-1-bat-dau/phong-van-lap-kho
$B jd-highlighter engine-a/data/mo-xe-tin-tuyen-dung.json module-2-doc-tin-tuyen-dung-va-chon-noi-nop/2-1-chon-dung-noi-nop/mo-xe-tin-tuyen-dung
$B sorter engine-a/data/phan-loai-tin-lua.json module-2-doc-tin-tuyen-dung-va-chon-noi-nop/2-1-chon-dung-noi-nop/phan-loai-tin-lua

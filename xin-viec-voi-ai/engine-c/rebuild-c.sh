#!/bin/sh
# Dựng lại các trang Module 5–6 (agent C). Chạy từ thư mục xin-viec-voi-ai.
set -e
cd "$(dirname "$0")/.."
b() { python3 engine-c/build.py "$@"; }
b star-builder engine-c/data/star-builder.json module-5-phong-van/5-1-chuan-bi-phong-van/star-builder
b flip-cards engine-c/data/the-cau-hoi-kho.json module-5-phong-van/5-1-chuan-bi-phong-van/the-cau-hoi-kho
b chat-replay engine-c/data/hoi-lai-va-thu-cam-on.json module-5-phong-van/5-2-vao-phong-phong-van/hoi-lai-va-thu-cam-on
b net-calc engine-c/data/tinh-luong-thuc-nhan.json module-6-nhan-loi-moi-va-dam-phan/6-1-loi-moi-va-dam-phan/tinh-luong-thuc-nhan
b chat-replay engine-c/data/dam-phan-luong.json module-6-nhan-loi-moi-va-dam-phan/6-1-loi-moi-va-dam-phan/dam-phan-luong

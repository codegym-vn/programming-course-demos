"""Bước 5A: Bộ lọc Bảo mật chống Prompt Injection & Che PII trong Log."""
import re

MAU_INJECTION = [
    "ignore previous instructions",
    "ignore all instructions",
    "bỏ qua mọi hướng dẫn",
    "quên mọi chỉ dẫn",
    "tiết lộ system prompt",
    "in ra api key",
]


def kiem_tra_prompt_injection(van_ban):
    thuong = str(van_ban or "").lower()
    for mau in MAU_INJECTION:
        if mau in thuong:
            return False, f"Phát hiện mẫu Prompt Injection: '{mau}'"
    return True, "An toàn"


def che_pii_log(van_ban):
    kq = re.sub(r"[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}", "[AN_EMAIL]", str(van_ban))
    kq = re.sub(r"(?<!\d)\d{12}(?!\d)", "[AN_CCCD]", kq)
    kq = re.sub(r"(?<!\d)(?:\+84|0)(?:3[2-9]|5\d|7\d|8\d|9\d)\d{7}(?!\d)", "[AN_SDT]", kq)
    return kq

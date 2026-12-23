"""Soạn và gửi cảnh báo. Không bao giờ ghi token ra màn hình hay nhật ký."""
import json
import logging
import os
import smtplib
import ssl
from email.message import EmailMessage
from html import escape
from pathlib import Path

import httpx

import kho_du_lieu as kho

log = logging.getLogger("theo_doi")
logging.getLogger("httpx").setLevel(logging.WARNING)  # httpx ghi cả URL, mà URL Telegram chứa token
TELEGRAM_API = "https://api.telegram.org"


def tien(so):
    return f"{so:,}".replace(",", ".") + " ₫"


def mot_dong(cb):
    if cb["kieu"] == "giam_gia":
        chu = f"Giảm {str(cb['phan_tram']).replace('.', ',')}%: {cb['ten']}, {tien(cb['cu'])} → {tien(cb['gia'])}"
    elif cb["kieu"] == "hang_ve":
        chu = f"Có hàng trở lại: {cb['ten']}"
    else:
        chu = f"Mới: {cb['ten']} ({cb['gia_goc'] or 'chưa có giá'})"
    return chu


def chia_tin(cac_cb, gioi_han):
    """Ghép các dòng thành tin nhắn không vượt giới hạn ký tự của kênh."""
    tin = f"Có {len(cac_cb)} thay đổi đáng chú ý"
    ra = []
    for cb in cac_cb:
        khoi = f"\n\n{mot_dong(cb)}\n{cb['url']}"
        if len(tin) + len(khoi) > gioi_han:
            ra.append(tin)
            tin = "(tiếp)"
        tin += khoi
    return ra + [tin]


def payload_telegram(cac_cb, chat_id):
    return [{"chat_id": chat_id, "text": t, "link_preview_options": {"is_disabled": True}}
            for t in chia_tin(cac_cb, 4096)]


def payload_discord(cac_cb):
    return [{"content": t, "allowed_mentions": {"parse": []}} for t in chia_tin(cac_cb, 2000)]


def email_html(cac_cb):
    hang = "".join(f'<tr><td>{escape(mot_dong(cb))}</td><td><a href="{escape(cb["url"], quote=True)}">'
                   "Xem trang</a></td></tr>" for cb in cac_cb)
    return f"<h2>Có {len(cac_cb)} thay đổi đáng chú ý</h2><table>{hang}</table>"


def tao_email(cac_cb, gui, nhan):
    thu = EmailMessage()
    thu["Subject"] = f"Theo dõi web: {len(cac_cb)} thay đổi mới"
    thu["From"], thu["To"] = gui, nhan
    thu.set_content("\n\n".join(chia_tin(cac_cb, 100_000)))
    thu.add_alternative(email_html(cac_cb), subtype="html")
    return thu


def gui_tep(cac_cb, thu_muc):
    (thu_muc / "payload_canh_bao.json").write_text(json.dumps(
        {"telegram": payload_telegram(cac_cb, "<CHAT_ID>"), "discord": payload_discord(cac_cb)},
        ensure_ascii=False, indent=2), encoding="utf-8")
    (thu_muc / "email_canh_bao.html").write_text(email_html(cac_cb), encoding="utf-8")


def gui_telegram(cac_cb, _):
    url = f"{TELEGRAM_API}/bot{os.environ['TELEGRAM_TOKEN']}/sendMessage"
    for goi in payload_telegram(cac_cb, os.environ["TELEGRAM_CHAT_ID"]):
        httpx.post(url, json=goi, timeout=10).raise_for_status()


def gui_discord(cac_cb, _):
    for goi in payload_discord(cac_cb):
        httpx.post(os.environ["DISCORD_WEBHOOK"], json=goi, timeout=10).raise_for_status()


def gui_email(cac_cb, _):
    tk = os.environ["SMTP_TAI_KHOAN"]
    with smtplib.SMTP_SSL(os.environ["SMTP_MAY_CHU"], int(os.environ.get("SMTP_CONG") or 465),
                          timeout=20, context=ssl.create_default_context()) as may:
        may.login(tk, os.environ["SMTP_MAT_KHAU"])
        may.send_message(tao_email(cac_cb, tk, os.environ["EMAIL_NHAN"]))


KENH = {
    "tep": (gui_tep, []),
    "telegram": (gui_telegram, ["TELEGRAM_TOKEN", "TELEGRAM_CHAT_ID"]),
    "discord": (gui_discord, ["DISCORD_WEBHOOK"]),
    "email": (gui_email, ["SMTP_MAY_CHU", "SMTP_TAI_KHOAN", "SMTP_MAT_KHAU", "EMAIL_NHAN"]),
}


def kenh_dang_bat():
    return [ten for ten, (_, can) in KENH.items() if all(os.environ.get(b) for b in can)]


def gui_het(kn, luc, thu_muc="ket_qua"):
    """Gửi mọi cảnh báo đang chờ. Chỉ đánh dấu sau khi kênh nhận thành công."""
    noi = Path(thu_muc)
    noi.mkdir(parents=True, exist_ok=True)
    ket_qua = {}
    for kenh in kenh_dang_bat():
        cac_cb = kho.cho_gui(kn, kenh)
        if not cac_cb:
            ket_qua[kenh] = 0
            continue
        try:
            KENH[kenh][0](cac_cb, noi)
        except (httpx.HTTPError, smtplib.SMTPException, OSError) as loi:
            ma = getattr(getattr(loi, "response", None), "status_code", "")
            log.error("Kênh %s gửi hỏng: %s %s. Giữ lại cho lượt sau.", kenh, type(loi).__name__, ma)
            ket_qua[kenh] = None
            continue
        kho.danh_dau_da_gui(kn, kenh, cac_cb, luc)
        ket_qua[kenh] = len(cac_cb)
    return ket_qua

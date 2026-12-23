"""Thu thập trang động bằng Playwright: tôn trọng robots.txt, giữ nhịp, có giới hạn."""
import logging
import random
import time
from pathlib import Path
from urllib.parse import urljoin
from urllib.robotparser import RobotFileParser

import httpx
from playwright.sync_api import Error as LoiPlaywright
from playwright.sync_api import sync_playwright

USER_AGENT = "HocPythonBot/1.0 (du an hoc tap)"
NGHI_TOI_THIEU = 1.0
CHO_TOI_DA_MS = 10_000
log = logging.getLogger("theo_doi")


class BiCam(Exception):
    """robots.txt không cho phép đường dẫn này."""


def doc_robots(goc):
    """404: trang không đặt luật. Lỗi khác: coi như bị cấm, để an toàn."""
    luat = RobotFileParser()
    tra = httpx.get(urljoin(goc + "/", "robots.txt"),
                    headers={"User-Agent": USER_AGENT}, timeout=10, follow_redirects=True)
    if tra.status_code in (404, 410):
        luat.allow_all = True
    elif tra.status_code != 200:
        luat.disallow_all = True
    else:
        luat.parse(tra.text.splitlines())
    return luat


class NhipTruyCap:
    def __init__(self, crawl_delay=None):
        self.nghi = max(NGHI_TOI_THIEU, float(crawl_delay or 0))

    def cho(self):
        time.sleep(self.nghi + random.uniform(0, 0.3))


def lay_chu(the, selector):
    phan_tu = the.locator(selector)
    if phan_tu.count() == 0:
        return None
    return " ".join(phan_tu.first.inner_text().split()) or None


def doc_cac_the(page, ch):
    ket_qua = []
    for the in page.locator(ch["the"]).all():
        ban_ghi = {t: lay_chu(the, s) for t, s in ch["truong"].items()}
        ban_ghi["ma"] = the.get_attribute(ch["ma"]) if ch.get("ma") else None
        link = the.locator(ch["link"])
        ban_ghi["link"] = link.first.get_attribute("href") if link.count() else None
        ket_qua.append(ban_ghi)
    return ket_qua


def tim_kiem(page, ch):
    tk = ch["tim_kiem"]
    page.get_by_label(tk["nhan"]).fill(tk["tu_khoa"])
    page.get_by_role("button", name=tk["nut"]).click()
    page.locator(ch["the"]).or_(page.get_by_text(tk["khong_co"])).first.wait_for()


def thu_mot_trang(page, goc, ch, nhip):
    """Trả về (danh sách bản ghi, số trang đã đọc)."""
    page.goto(urljoin(goc + "/", ch["duong_dan"]))
    page.locator(ch["the"]).first.wait_for()
    if ch.get("tim_kiem"):
        nhip.cho()
        tim_kiem(page, ch)
    trang, gioi_han = 1, ch.get("toi_da_trang", 10)

    if ch.get("nut_xem_them"):
        nut = page.get_by_role("button", name=ch["nut_xem_them"])
        while nut.is_visible() and trang < gioi_han:
            nhip.cho()
            da_co = page.locator(ch["the"]).count()
            nut.click()
            page.locator(ch["the"]).nth(da_co).wait_for()
            trang += 1
        return doc_cac_the(page, ch), trang

    ket_qua = doc_cac_the(page, ch)
    if ch.get("nut_trang_sau"):
        nut = page.get_by_role("button", name=ch["nut_trang_sau"])
        while nut.is_enabled() and trang < gioi_han:
            nhip.cho()
            nut.click()
            page.locator(ch["the"]).first.wait_for()
            ket_qua += doc_cac_the(page, ch)
            trang += 1
    return ket_qua, trang


def luu_bang_chung(page, ten, thu_muc="bang_chung"):
    noi = Path(thu_muc)
    noi.mkdir(exist_ok=True)
    try:
        page.screenshot(path=noi / f"{ten}.png", full_page=True)
        (noi / f"{ten}.html").write_text(page.content(), encoding="utf-8")
    except LoiPlaywright as loi:
        log.warning("Không lưu được bằng chứng: %s", type(loi).__name__)


def thu_thap(goc, cac_trang, so_lan=3, hien=False):
    """Đọc mọi trang trong cấu hình. Một trang hỏng không làm dừng trang khác."""
    goc = goc.rstrip("/")
    luat = doc_robots(goc)
    nhip = NhipTruyCap(luat.crawl_delay(USER_AGENT))
    ket_qua = {}
    with sync_playwright() as p:
        browser = p.chromium.launch(headless=not hien)
        try:
            for ch in cac_trang:
                ten = ch["ten"]
                url = urljoin(goc + "/", ch["duong_dan"])
                if not luat.can_fetch(USER_AGENT, url):
                    log.warning("%s: robots.txt không cho phép, bỏ qua", ten)
                    ket_qua[ten] = {"loi": "BiCam", "ban_ghi": [], "so_trang": 0}
                    continue
                for lan in range(1, so_lan + 1):
                    context = browser.new_context(user_agent=USER_AGENT)
                    context.set_default_timeout(CHO_TOI_DA_MS)
                    page = context.new_page()
                    try:
                        ban_ghi, so_trang = thu_mot_trang(page, goc, ch, nhip)
                        ket_qua[ten] = {"loi": None, "ban_ghi": ban_ghi, "so_trang": so_trang}
                        log.info("%s: %d bản ghi / %d trang", ten, len(ban_ghi), so_trang)
                        break
                    except LoiPlaywright as loi:
                        log.warning("%s: lần %d/%d hỏng (%s)", ten, lan, so_lan, type(loi).__name__)
                        ket_qua[ten] = {"loi": type(loi).__name__, "ban_ghi": [], "so_trang": 0}
                        if lan == so_lan:
                            luu_bang_chung(page, ten)
                        else:
                            time.sleep(2 ** lan)
                    finally:
                        context.close()
                nhip.cho()
        finally:
            browser.close()
    return ket_qua

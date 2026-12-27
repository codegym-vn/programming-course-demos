"""Giải nén 4 gói vào thư mục có dấu, chạy đúng các lệnh trong HUONG-DAN.md."""
import re, subprocess, sys, tempfile, zipfile
from pathlib import Path
G = Path(__file__).resolve().parents[1] / "khoa-76"
sys.stdout.reconfigure(encoding="utf-8")
hong = 0
with tempfile.TemporaryDirectory(ignore_cleanup_errors=True) as t:
    o = Path(t) / "Luận văn thạc sĩ tháng mười hai"; o.mkdir()
    def chay(d, *l):
        r = subprocess.run([sys.executable, *l], cwd=d, capture_output=True)
        s = (r.stdout + r.stderr).decode("utf-8", "replace")
        print(f"--- {d.name}: {' '.join(l)} -> {r.returncode}\n{s[-1500:]}", flush=True)
        return r.returncode
    for z in ("du-an-mau", "chang-1", "chang-2", "do-an"):
        n = o / z; zipfile.ZipFile(G / f"{z}.zip").extractall(n)
        d = next(p.parent for p in n.rglob("HUONG-DAN.md"))
        if z == "du-an-mau":
            hong += chay(d, "kiem_tra_may.py") > 1
            hong += chay(d, "-m", "pip", "install", "-q", "-r", "requirements.txt") != 0
        hong += chay(d, "kiem_tra_may.py") != 0
        hong += chay(d, "chay_lai.py") != 0
        if (d / "dong_goi.py").exists(): chay(d, "dong_goi.py")
        if z == "du-an-mau":
            kq = (d / "ra/ket-qua.txt").read_text(encoding="utf-8"); (Path("ket-qua-mau.txt")).write_text(kq, encoding="utf-8")
            for so in ("0.811", "0.792", "0.762", "0.818", "0.419", "1363.7"):
                co = so in kq or so.replace(".", ",") in kq; hong += not co; print(so, "có" if co else "THIẾU")
print("HỎNG:", hong); sys.exit(bool(hong))

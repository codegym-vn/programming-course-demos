// Web Worker chạy Python cho phong-thu.html.
// Ghim đúng một bản Pyodide: đổi bản thì phải chạy lại mọi ví dụ của khoá.
const GOC = "https://cdn.jsdelivr.net/pyodide/v314.0.8/full/";
// Tệp trong du-lieu/. Mã của người học đọc bằng tên trần hoặc "du-lieu/<tên>".
const TEP = ["gia-lap-hoc-truc-tuyen.csv", "gia-lap-chua-dao.csv", "gia-lap-da-lam-sach.csv", "thong_ke.py"];
const TOI_DA_CHU = 100000; // chặn vòng lặp in vô tận làm treo trang
// Dung lượng ước lượng để vẽ thanh tiến độ (MB), đo ngày 27/12/2026.
const NANG = {loi: 12.3e6, pandas: 7.9e6, statsmodels: 22.4e6, matplotlib: 9.5e6};

const gui = (loai, them, chuyen) => postMessage({loai, ...them}, chuyen || []);
const duLieu = new Map(); // tên tệp -> nội dung, gồm cả tệp người học mở
let py, daIn, dem, choGui, lanGui, giaiMa;

/* ---------- Đếm số byte đã tải, và nhớ lỗi mạng ---------- */
let daTai = 0, tong = 0, loiMang = null, lanBao = 0;
const fetchGoc = self.fetch.bind(self);
self.fetch = async (u, o) => {
  try {
    const r = await fetchGoc(u, o);
    if (!r.ok) throw new Error("HTTP " + r.status);
    if (!r.body) return r;
    const doc = r.body.getReader();
    const s = new ReadableStream({
      async pull(c) {
        try {
          const {done, value} = await doc.read();
          if (done) return c.close();
          daTai += value.byteLength;
          if (performance.now() - lanBao > 100) { lanBao = performance.now(); gui("tai", {da: daTai, tong}); }
          c.enqueue(value);
        } catch (e) { loiMang = e; c.error(e); }
      },
      cancel(l) { return doc.cancel(l); },
    });
    return new Response(s, {status: r.status, statusText: r.statusText, headers: r.headers});
  } catch (e) { loiMang = e; throw e; }
};

async function taiTep(ten) {
  if (duLieu.has(ten)) return;
  const r = await fetch(new URL("du-lieu/" + ten, self.location.href), {signal: AbortSignal.timeout(20000)});
  duLieu.set(ten, new Uint8Array(await r.arrayBuffer()));
}
function day() {
  if (choGui) gui("in", {s: choGui});
  choGui = ""; lanGui = performance.now();
}
function ghi(buf) {
  const s = giaiMa.decode(buf, {stream: true});
  if (daIn < TOI_DA_CHU) {
    choGui += s.slice(0, TOI_DA_CHU - daIn);
    if (daIn + s.length >= TOI_DA_CHU) choGui += "\n[Đã in quá nhiều, phần sau không hiện.]\n";
  }
  daIn += s.length;
  // Gửi ngay lúc đầu để không mất chữ khi bị dừng; in dồn dập thì gom lại.
  if (++dem < 300 || performance.now() - lanGui > 100) day();
  return buf.length;
}

/* ---------- Phần Python phụ: hình, bảng, tệp kết quả ---------- */
const PHU = `
import io, os, shutil, sys, warnings
from js import _hinh, _bang, _tep
from pyodide.ffi import to_js

def _ve():
    plt = sys.modules.get("matplotlib.pyplot")
    if not plt:
        return
    for so in plt.get_fignums():
        b = io.BytesIO()
        with warnings.catch_warnings():      # cảnh báo nội bộ của matplotlib, không phải lỗi của người học
            warnings.simplefilter("ignore")
            plt.figure(so).savefig(b, format="png", dpi=110, bbox_inches="tight")
        _hinh(to_js(b.getvalue()))
    plt.close("all")

def _chuan_bi():
    shutil.rmtree("ra", ignore_errors=True)
    os.makedirs("ra")
    if "pandas" in sys.modules:
        import pandas as pd
        pd.set_option("display.max_columns", 30, "display.width", 120)
    if "matplotlib" in sys.modules:
        import matplotlib.pyplot as plt
        plt.close("all")
        plt.rcParams["figure.figsize"] = (4.8, 3.6)   # nhỏ hơn mặc định để chữ còn đọc được khi hình bị thu
        plt.show = lambda *a, **k: _ve()

def _xong(gia_tri):
    sys.stdout.flush()
    pd = sys.modules.get("pandas")
    if pd and isinstance(gia_tri, (pd.DataFrame, pd.Series)):
        b = gia_tri
        if isinstance(b, pd.Series):             # Series không tên thì để trống tiêu đề, không hiện số 0
            b = b.to_frame("" if b.name is None else b.name)
        viet = lambda v: "" if v is None or v != v else (so(v) if isinstance(v, float) else str(v))
        # số rất nhỏ viết dạng 2.3e-04, không để p hiện thành 0
        so = lambda v: f"{v:.1e}" if v and abs(v) < 0.0005 else f"{v:.3f}".rstrip("0").rstrip(".")
        d = b.head(50)
        _bang(to_js([[str(b.index.name or "")] + [str(c) for c in b.columns]]
                    + [[str(i)] + [viet(v) for v in dong] for i, dong in zip(d.index, d.itertuples(index=False, name=None))]), len(b))
    elif gia_tri is not None and type(gia_tri).__module__.split(".")[0] not in ("matplotlib", "seaborn"):
        if not isinstance(gia_tri, (list, tuple)) or "matplotlib" not in str(gia_tri):
            print(repr(gia_tri))
    _ve()
    for ten in sorted(os.listdir("ra"))[:6]:
        p = os.path.join("ra", ten)
        if os.path.isfile(p) and os.path.getsize(p) < 5_000_000:
            _tep(ten, to_js(open(p, "rb").read()))
`;
self._hinh = u8 => { day(); gui("hinh", {u8}, [u8.buffer]); };
self._bang = (dong, tong) => { day(); gui("bang", {dong, tong}); };
self._tep = (ten, u8) => gui("tep", {ten, u8}, [u8.buffer]);

async function moi() {
  gui("buoc", {s: "Đang tải Python"});
  tong = NANG.loi;
  const {loadPyodide} = await import(GOC + "pyodide.mjs");
  py = await loadPyodide({indexURL: GOC});
  await Promise.all(TEP.map(t => taiTep(t).catch(() => {}))); // thiếu tệp thì thử lại lúc chạy
  loiMang = null;
  const ra = {write: ghi, isatty: false};
  py.setStdout(ra); py.setStderr(ra);
  py.setStdin({stdin: () => undefined}); // input() báo EOFError thay vì treo
  py.FS.mkdirTree("du-lieu");
  py.runPython(PHU);
}
const san = moi().then(() => true, e => { gui("hong", {s: String(e && e.message || e)}); return false; });

// Chỉ tải thư viện mà mã cần: soi phiếu thì không phải tải phần vẽ hình.
const daCo = new Set();
async function taiThuVien(ma) {
  const can = [];
  if (/\b(pandas|numpy|thong_ke|statsmodels|scipy|matplotlib)\b/.test(ma)) can.push("pandas");
  if (/\b(thong_ke|statsmodels|scipy)\b/.test(ma)) can.push("statsmodels");
  if (/\bmatplotlib\b/.test(ma)) can.push("matplotlib");
  const thieu = can.filter(x => !daCo.has(x));
  if (!thieu.length) return;
  gui("buoc", {s: "Đang tải thư viện"});
  tong = daTai + thieu.reduce((s, x) => s + NANG[x], 0);
  gui("tai", {da: daTai, tong});
  await py.loadPackage(thieu, {messageCallback() {}, errorCallback() {}});
  if (loiMang) throw loiMang;
  gui("buoc", {s: "Đang chuẩn bị thư viện"}); gui("tai", {da: 1, tong: 0});
  py.runPython(thieu.map(x => "import " + {pandas: "pandas", statsmodels: "statsmodels.formula.api", matplotlib: "matplotlib; matplotlib.use('agg'); import matplotlib.pyplot"}[x]).join("\n"));
  thieu.forEach(x => daCo.add(x));
}

onmessage = async ({data}) => {
  if (!await san) return;
  if (data.tep) for (const [t, nd] of data.tep) duLieu.set(t, nd);
  for (const t of TEP) if (!duLieu.has(t)) {
    try { await taiTep(t); } catch { loiMang = null; if (data.ma.includes(t.replace(".py", ""))) gui("thieu-tep", {ten: t}); }
  }
  try { await taiThuVien(data.ma); } catch (e) { gui("hong", {s: String(e && e.message || e)}); return; }
  for (const [t, nd] of duLieu) { py.FS.writeFile(t, nd); if (!t.endsWith(".py")) py.FS.writeFile("du-lieu/" + t, nd); }
  daIn = 0; dem = 0; choGui = ""; lanGui = 0; giaiMa = new TextDecoder();
  const ban = py.runPython(`import sys
"Python " + sys.version.split()[0] + "".join(f", {t} {sys.modules[t].__version__}" for t in ("numpy", "pandas", "scipy", "statsmodels", "matplotlib") if t in sys.modules and hasattr(sys.modules[t], "__version__"))`);
  py.globals.get("_chuan_bi")();
  gui("bat-dau", {ban});
  const ns = py.toPy({__name__: "__main__"});
  let loi = null, chet = false;
  try {
    const gt = await py.runPythonAsync(data.ma, {globals: ns, filename: "bai.py"});
    py.globals.get("_xong")(gt);
    if (gt && gt.destroy) gt.destroy();
  } catch (e) {
    chet = !!(e && e.pyodide_fatal_error) || !(e && e.type);
    const t = String(e && e.message || e), i = t.indexOf('  File "bai.py"');
    loi = {ten: e && e.type || "Lỗi môi trường", chu: (i < 0 ? t : t.slice(i)).trimEnd()};
  }
  if (!chet) try {
    py.runPython("import sys; sys.stdout.flush(); sys.stderr.flush()");
    ns.destroy();
  } catch { chet = true; }
  day();
  gui("xong", {loi, chet});
};

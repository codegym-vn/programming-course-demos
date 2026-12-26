// Web Worker chạy Python cho phong-thu.html và kiem-thu.html.
// Ghim đúng một bản Pyodide: đổi bản thì phải chạy lại mọi ví dụ của khoá.
const GOC = "https://cdn.jsdelivr.net/pyodide/v314.0.8/full/";
// File trong du-lieu/: mã của người học đọc bằng tên trần, ví dụ "don_giao.csv".
const TEP = ["don_giao.csv", "thu_nghiem.csv", "quan_ca_phe.csv", "nhac_bai.csv", "giao_hang.csv"];
const TOI_DA_CHU = 100000; // chặn vòng lặp in vô tận làm treo trang

const gui = (loai, them) => postMessage({loai, ...them});
const duLieu = new Map(); // tên file -> nội dung
let py, daIn, dem, choGui, lanGui, giaiMa;

async function taiTep(ten) {
  if (duLieu.has(ten)) return;
  const r = await fetch(new URL("du-lieu/" + ten, self.location.href),
    {signal: AbortSignal.timeout(20000)}); // một file treo không được giữ cả trang
  if (!r.ok) throw new Error("HTTP " + r.status);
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

async function moi() {
  gui("buoc", {s: "Đang tải Python"});
  const {loadPyodide} = await import(GOC + "pyodide.mjs");
  py = await loadPyodide({indexURL: GOC});
  gui("buoc", {s: "Đang tải NumPy"});
  await Promise.all([
    py.loadPackage("numpy", {messageCallback() {}, errorCallback() {}}),
    ...TEP.map(t => taiTep(t).catch(() => {})), // thiếu file thì báo lúc chạy
  ]);
  const ban = py.runPython("import sys, numpy; sys.version.split()[0] + ' ' + numpy.__version__").split(" ");
  const ra = {write: ghi, isatty: false};
  py.setStdout(ra); py.setStderr(ra);
  py.setStdin({stdin: () => undefined}); // input() báo EOFError thay vì treo
  gui("san", {python: ban[0], numpy: ban[1]});
}
const san = moi().then(() => true, e => { gui("hong", {s: String(e && e.message || e)}); return false; });

onmessage = async ({data}) => {
  if (!await san) return;
  // File mà mã nhắc tới nhưng lúc đầu tải hỏng thì thử lại một lần.
  for (const t of TEP) if (data.ma.includes(t) && !duLieu.has(t)) {
    try { await taiTep(t); } catch { gui("thieu-tep", {ten: t}); }
  }
  for (const [t, nd] of duLieu) py.FS.writeFile(t, nd);
  daIn = 0; dem = 0; choGui = ""; lanGui = 0; giaiMa = new TextDecoder();
  gui("bat-dau");
  const ns = py.toPy({__name__: "__main__"});
  let loi = null, chet = false;
  try { await py.runPythonAsync(data.ma, {globals: ns, filename: "bai.py"}); }
  catch (e) {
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

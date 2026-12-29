/* Kotlin Lab: luyện tập tự chấm. Code học viên + hàm main kiểm thử ẩn -> api.kotlinlang.org (Kotlin 2.5.0) -> so từng test. */
(function () {
  const VER = '2.5.0', API = 'https://api.kotlinlang.org/api/' + VER + '/compiler/run';
  const SEP = '@@KL@@';
  function esc(s) { return String(s).replace(/[&<>]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' }[c])); }
  function unesc(s) { const t = document.createElement('textarea'); t.innerHTML = s; return t.value; }
  async function chay(code) {
    const r = await fetch(API, { method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ args: '', files: [{ name: 'File.kt', text: code, publicId: '' }], confType: 'java' }) });
    if (!r.ok) throw new Error('Máy chủ chạy Kotlin trả lỗi ' + r.status);
    return r.json();
  }
  function taoMain(bai) {
    const dong = bai.tests.map((t, i) =>
      '    try { println("' + SEP + i + '"); println(' + t.goi + ') } catch (e: Throwable) { println("NGOAI LE: " + e) }');
    return '\n\nfun main() {\n' + dong.join('\n') + '\n}\n';
  }
  function phanTich(txt, n) {
    const out = unesc((txt.match(/<outStream>([\s\S]*?)<\/outStream>/g) || []).map(s => s.replace(/<\/?outStream>/g, '')).join(''));
    const kq = new Array(n).fill(null);
    out.split(new RegExp(SEP + '(\\d+)\\n')).forEach((p, k, a) => { if (k % 2 === 1) kq[+p] = (a[k + 1] || '').replace(/\n$/, ''); });
    return kq;
  }
  function dungBai(bai, goc) {
    const el = document.createElement('div'); el.className = 'kl-bai';
    el.innerHTML = '<h3>' + esc(bai.tieuDe) + '</h3><div class="kl-de">' + bai.de + '</div><textarea></textarea>' +
      '<div class="kl-nut"><button class="kl-kiem">▶ Kiểm tra</button><button class="kl-hint">Gợi ý</button><button class="kl-lai">Làm lại</button></div>' +
      '<div class="kl-goiybox">' + (bai.goiY || 'Đọc kỹ đề và ví dụ.') + '</div><div class="kl-kq"></div>';
    goc.appendChild(el);
    const ta = el.querySelector('textarea'); ta.value = bai.khoiDau;
    const cm = CodeMirror.fromTextArea(ta, { mode: 'text/x-kotlin', lineNumbers: true, lineWrapping: true, indentUnit: 4, tabSize: 4, viewportMargin: Infinity,
      extraKeys: { Tab: c => c.replaceSelection('    ') } });
    const kq = el.querySelector('.kl-kq'), nut = el.querySelector('.kl-kiem');
    el.querySelector('.kl-hint').onclick = () => { const g = el.querySelector('.kl-goiybox'); g.style.display = g.style.display === 'block' ? 'none' : 'block'; };
    el.querySelector('.kl-lai').onclick = () => { cm.setValue(bai.khoiDau); kq.innerHTML = ''; };
    nut.onclick = async () => {
      nut.disabled = true; nut.textContent = 'Đang chạy...'; kq.innerHTML = '';
      try {
        const r = await chay(cm.getValue() + taoMain(bai));
        const loi = []; Object.values(r.errors || {}).forEach(a => a.forEach(e => { if (e.severity === 'ERROR') loi.push(e); }));
        if (loi.length) {
          kq.innerHTML = '<div class="tong sai">Chưa biên dịch được</div><pre>' + loi.map(e =>
            'Dòng ' + ((e.interval && e.interval.start && e.interval.start.line + 1) || '?') + ': ' + esc(e.message)).join('\n') + '</pre>';
        } else {
          const got = phanTich(r.text || '', bai.tests.length); let dat = 0;
          const html = bai.tests.map((t, i) => {
            const ok = got[i] !== null && got[i] === t.mongDoi; if (ok) dat++;
            return '<div class="' + (ok ? 'ok' : 'sai') + '">' + (ok ? '✓ ' : '✗ ') + esc(t.goi) + ' → ' + esc(got[i] === null ? '(không chạy tới)' : got[i]) +
              (ok ? '' : '   (mong đợi: ' + esc(t.mongDoi) + ')') + '</div>';
          }).join('');
          kq.innerHTML = '<div class="tong ' + (dat === bai.tests.length ? 'ok' : 'sai') + '">' +
            (dat === bai.tests.length ? 'Đạt ' : 'Qua ') + dat + '/' + bai.tests.length + ' test' + (dat === bai.tests.length ? ' 🎉' : '') + '</div>' + html;
        }
      } catch (e) { kq.innerHTML = '<div class="tong sai">Không kết nối được máy chủ chạy Kotlin. Kiểm tra mạng rồi thử lại.</div>'; }
      nut.disabled = false; nut.textContent = '▶ Kiểm tra';
    };
  }
  window.KotlinLab = { khoiTao(cfg) { const goc = document.getElementById('kl-bai-tap'); cfg.bai.forEach(b => dungBai(b, goc)); } };
})();

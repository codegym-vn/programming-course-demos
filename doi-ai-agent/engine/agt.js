/* doi-ai-agent/engine/agt.js – trình chạy từng bước dùng chung (Bước tiếp / Lùi lại / Chạy hết / Làm lại, phím mũi tên, ?buoc=N). */
window.AGT = (function () {
  const esc = t => String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  const tien = n => Math.round(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.') + ' đ';
  function stepper(o) {
    // o: { n: số bước, show(i) vẽ trạng thái sau bước i (0 = ban đầu), bar: phần tử chứa nút, info: phần tử dòng giải thích, notes: [chuỗi] }
    let i = 0;
    const bar = o.bar;
    bar.innerHTML = '<button class="btn" data-a="next">Bước tiếp</button><button class="btn sec" data-a="prev">Lùi lại</button>' +
      '<button class="btn sec" data-a="all">Chạy hết</button><button class="btn sec" data-a="reset">Làm lại</button><span class="note" data-a="cnt"></span>';
    const q = a => bar.querySelector('[data-a="' + a + '"]');
    function go(k) {
      i = Math.max(0, Math.min(o.n, k)); o.show(i);
      if (o.info) o.info.innerHTML = o.notes ? o.notes[i] || '' : '';
      q('next').disabled = i >= o.n; q('prev').disabled = i <= 0; q('cnt').textContent = 'Bước ' + i + '/' + o.n;
    }
    q('next').onclick = () => go(i + 1); q('prev').onclick = () => go(i - 1);
    q('all').onclick = () => go(o.n); q('reset').onclick = () => go(0);
    document.addEventListener('keydown', e => { if (e.key === 'ArrowRight') go(i + 1); if (e.key === 'ArrowLeft') go(i - 1); });
    const b = +(new URLSearchParams(location.search).get('buoc') || 0);
    go(b);
    return { go };
  }
  function tabs(el, names, onPick, start) {
    let cur = start || 0;
    function draw() {
      el.innerHTML = names.map((n, k) => '<button class="tab' + (k === cur ? ' on' : '') + '" data-k="' + k + '">' + esc(n) + '</button>').join('');
      el.querySelectorAll('.tab').forEach(b => b.onclick = () => { cur = +b.dataset.k; draw(); onPick(cur); });
    }
    draw(); onPick(cur);
  }
  return { esc, tien, stepper, tabs };
})();

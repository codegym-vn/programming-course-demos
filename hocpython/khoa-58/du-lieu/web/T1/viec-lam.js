// Trang việc làm: lọc theo từ khoá và phân trang bằng JavaScript.
const TRE_MS = 600;
const MOI_TRANG = 4;
const khung = document.querySelector('#danh-sach-tin');
const o = document.querySelector('#tu-khoa');
const truoc = document.querySelector('#trang-truoc');
const sau = document.querySelector('#trang-sau');
const so = document.querySelector('#so-trang');
let tatCa = [], dangLoc = [], trang = 1;

function ve() {
  const tong = Math.max(1, Math.ceil(dangLoc.length / MOI_TRANG));
  khung.textContent = dangLoc.length ? '' : 'Không có tin phù hợp.';
  dangLoc.slice((trang - 1) * MOI_TRANG, trang * MOI_TRANG).forEach(t => {
    const the = document.createElement('article');
    the.className = 'tin';
    the.dataset.ma = t.ma;
    the.innerHTML = '<h2><a class="chuc-danh"></a></h2><p class="cong-ty"></p>' +
      '<p class="dia-diem"></p><p class="luong"></p>';
    const a = the.querySelector('.chuc-danh');
    a.textContent = t.chuc_danh;
    a.href = t.link;
    the.querySelector('.cong-ty').textContent = t.cong_ty;
    the.querySelector('.dia-diem').textContent = t.dia_diem;
    the.querySelector('.luong').textContent = t.luong;
    khung.append(the);
  });
  so.textContent = 'Trang ' + trang + '/' + tong;
  truoc.disabled = trang <= 1;
  sau.disabled = trang >= tong;
}

function veTre() {
  khung.textContent = 'Đang tải...';
  truoc.disabled = sau.disabled = true;
  setTimeout(ve, TRE_MS);
}

document.querySelector('#bo-loc').addEventListener('submit', e => {
  e.preventDefault();
  const k = o.value.trim().toLowerCase();
  dangLoc = tatCa.filter(t => t.chuc_danh.toLowerCase().includes(k));
  trang = 1;
  veTre();
});
truoc.addEventListener('click', () => { trang -= 1; veTre(); });
sau.addEventListener('click', () => { trang += 1; veTre(); });

fetch('du-lieu-trang/viec-lam.json')
  .then(r => r.json())
  .then(goi => { tatCa = dangLoc = goi.tin; veTre(); });

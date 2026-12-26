// Trang sản phẩm: dữ liệu chỉ xuất hiện sau khi JavaScript chạy.
const TRE_MS = 800;
const khung = document.querySelector('#danh-sach');
const nut = document.querySelector('#xem-them');
let trang = 1;

function taoThe(sp) {
  const the = document.createElement('article');
  the.className = 'san-pham';
  the.dataset.ma = sp.ma;
  the.innerHTML = '<h2 class="ten"></h2><p class="gia"></p>' +
    '<p class="tinh-trang"></p><a class="chi-tiet">Xem chi tiết</a>';
  the.querySelector('.ten').textContent = sp.ten;
  const gia = the.querySelector('.gia');
  if (sp.gia_cu) {
    const cu = document.createElement('span');
    cu.className = 'gia-cu';
    cu.textContent = sp.gia_cu;
    gia.append(cu);
  }
  const ban = document.createElement('span');
  ban.className = 'gia-ban';
  ban.textContent = sp.gia;
  gia.append(ban);
  the.querySelector('.tinh-trang').textContent = sp.tinh_trang;
  the.querySelector('.chi-tiet').href = sp.link;
  return the;
}

async function taiTrang() {
  nut.disabled = true;
  const tra = await fetch('du-lieu-trang/san-pham-' + trang + '.json');
  const goi = await tra.json();
  setTimeout(() => {
    if (trang === 1) khung.textContent = '';
    goi.san_pham.forEach(sp => khung.append(taoThe(sp)));
    nut.disabled = false;
    nut.hidden = !goi.con_trang_sau;
    trang += 1;
  }, TRE_MS);
}

nut.addEventListener('click', taiTrang);
taiTrang();

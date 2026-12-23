/**
 * 04-agent-bao-cao.gs – Agent báo cáo bản đầy đủ (Module 3; cần 00-chung.gs trong cùng dự án).
 * Thay cho tệp agent-dau-tien-bao-cao-toi.gs của Module 1 (xoá tệp cũ và trigger cũ trước khi dán).
 * Chạy: baoCaoToi 22 giờ; tomTatTuan 7 giờ thứ Hai; kiemNguong mỗi giờ.
 * Mọi con số do đoạn mã cộng từ bảng. AI CHỈ viết nhận xét từ các con số đã tính sẵn.
 */

const AGENT_BAO_CAO = 'Agent báo cáo';
const BON_AGENT = ['Agent bán hàng', 'Agent chăm khách', 'Agent kế toán', 'Agent báo cáo'];

/** Cộng doanh thu một ngày theo chi nhánh. boTiec = true: chỉ tính doanh thu quán (Tại quán + Giao đi). */
function doanhThu_(don, ngay, cn, boTiec, cacCa) {
  return don.filter(function (o) {
    return cungNgay_(o['Ngày'], ngay) && o['Chi nhánh'] === cn && !(boTiec && o['Ca'] === 'Tiệc') &&
           (!cacCa || cacCa.indexOf(o['Ca']) >= 0);
  }).reduce(function (s, o) { return s + Number(o['Doanh thu (đ)']); }, 0);
}

function phanTram_(a, b) { return b ? Math.round((a / b - 1) * 1000) / 10 : null; }

/** Gom các con số của một ngày (dùng chung cho báo cáo tối và kiểm ngưỡng). */
function soLieuNgay_(ngay) {
  const cd = caiDat_();
  const don = layBang_('Đơn').dong;
  const ca = layBang_('Báo cáo ca').dong.filter(function (r) { return cungNgay_(r['Ngày'], ngay); });
  const truoc = congNgay_(ngay, -7);
  const cn = ['CN1', 'CN2'].map(function (c) {
    const quan = doanhThu_(don, ngay, c, true), quanTruoc = doanhThu_(don, truoc, c, true);
    return { cn: c, tong: doanhThu_(don, ngay, c, false), quan: quan, quanTuanTruoc: quanTruoc,
             soVoiTuanTruoc: phanTram_(quan, quanTruoc), daCoSo: ca.some(function (r) { return r['Chi nhánh'] === c; }) };
  });
  const ket = ca.filter(function (r) { return Math.abs(Number(r['Chênh lệch két (đ)'])) > Number(cd['Ngưỡng két lệch (đ)']); })
    .map(function (r) { return r['Chi nhánh'] + ' ' + r['Ca'] + ': ' + dinhDangTien_(r['Chênh lệch két (đ)']) + ' (' + r['Người chốt'] + ')'; });
  const suCo = ca.filter(function (r) { return r['Sự cố']; }).map(function (r) { return r['Chi nhánh'] + ': ' + r['Sự cố']; });
  const tiec = don.filter(function (o) { return cungNgay_(o['Ngày'], ngay) && o['Ca'] === 'Tiệc'; })
    .map(function (o) { return o['Chi nhánh'] + ' ' + o['Ghi chú'] + ' – ' + dinhDangTien_(o['Doanh thu (đ)']); });
  const choDuyet = layBang_('Hàng chờ').dong.filter(function (d) { return d['Quyết định'] === ''; }).length;
  return { ngay: dinhDangNgay_(ngay), chiNhanh: cn, ketLech: ket, suCo: suCo, tiec: tiec, hangChoChuaDuyet: choDuyet };
}

/** Sức khoẻ của đội: agent nào không có Nhật ký 24 giờ qua, agent nào có dòng LỖI. */
function sucKhoeDoi_() {
  const tu = new Date(Date.now() - 24 * 3600 * 1000);
  const nk = layBang_('Nhật ký').dong.filter(function (d) { return d['Thời gian'] instanceof Date && d['Thời gian'] >= tu; });
  return BON_AGENT.map(function (a) {
    const cua = nk.filter(function (d) { return d['Agent'] === a; });
    const loi = cua.filter(function (d) { return String(d['Kết quả']).indexOf('LỖI') === 0; }).length;
    return a + ': ' + (cua.length === 0 ? 'KHÔNG CHẠY trong 24 giờ' : (loi ? loi + ' lần lỗi' : 'bình thường') + ', ' + cua.length + ' dòng nhật ký');
  });
}

/** 22 giờ mỗi ngày. */
function baoCaoToi() {
  chayAnToan_(AGENT_BAO_CAO, 'Báo cáo tối', function () {
    const s = soLieuNgay_(homNay_());
    const so = s.chiNhanh.map(function (c) {
      if (!c.daCoSo) return c.cn + ': CHƯA CÓ SỐ (chưa chốt ca) – không đoán';
      return c.cn + ': ' + dinhDangTien_(c.tong) + ' (quán ' + dinhDangTien_(c.quan) + ', cùng thứ tuần trước ' +
        dinhDangTien_(c.quanTuanTruoc) + (c.soVoiTuanTruoc === null ? '' : ', ' + (c.soVoiTuanTruoc > 0 ? '+' : '') + c.soVoiTuanTruoc + '%') + ')';
    });
    const nhanXet = goiAI_(banMoTa_(AGENT_BAO_CAO) + '\n\nViết đúng 5 dòng nhận xét ngắn cho chủ quán từ số liệu dưới đây. ' +
      'Mỗi dòng dẫn một con số có trong số liệu. Không tự cộng, không thêm số mới, không đoán nguyên nhân nếu không có trong mục sự cố.\n' + JSON.stringify(s));
    const than = 'BÁO CÁO NGÀY ' + s.ngay + '\n\n' + so.join('\n') +
      '\nKét lệch quá ngưỡng: ' + (s.ketLech.join('; ') || 'không') +
      '\nSự cố: ' + (s.suCo.join('; ') || 'không') +
      '\nTiệc: ' + (s.tiec.join('; ') || 'không') +
      '\nHàng chờ chưa duyệt: ' + s.hangChoChuaDuyet + ' mục' +
      '\n\nNHẬN XÉT (AI viết từ các số trên):\n' + nhanXet +
      '\n\nSỨC KHOẺ ĐỘI AGENT:\n' + sucKhoeDoi_().join('\n');
    guiEmail_(caiDat_()['Email chủ (nhận báo cáo)'], 'Báo cáo ngày ' + s.ngay, than);
    ghiNhatKy_(AGENT_BAO_CAO, 'Báo cáo ngày ' + s.ngay, 'Đã gửi email cho chủ', 'Xanh', 1);
  });
}

/** 7 giờ thứ Hai: tóm tắt 7 ngày trước (thứ Hai đến Chủ nhật). */
function tomTatTuan() {
  chayAnToan_(AGENT_BAO_CAO, 'Tóm tắt tuần', function () {
    const hn = homNay_();
    const ngay = [];
    for (let i = 7; i >= 1; i--) ngay.push(soLieuNgay_(congNgay_(hn, -i)));
    const tong = ngay.reduce(function (t, s) { return t + s.chiNhanh[0].tong + s.chiNhanh[1].tong; }, 0);
    const nhanXet = goiAI_(banMoTa_(AGENT_BAO_CAO) + '\n\nTừ số liệu 7 ngày dưới đây, viết: 3 điều tốt, 3 điều cần chú ý, 3 câu hỏi cho quản lý. ' +
      'Mỗi nhận định dẫn con số có trong số liệu; không tự tính số mới.\nTổng doanh thu tuần: ' + tong + '\n' + JSON.stringify(ngay));
    guiEmail_(caiDat_()['Email chủ (nhận báo cáo)'], 'Tóm tắt tuần ' + ngay[0].ngay + ' – ' + ngay[6].ngay,
      'Tổng doanh thu tuần: ' + dinhDangTien_(tong) + '\n\n' + nhanXet);
    ghiNhatKy_(AGENT_BAO_CAO, 'Tóm tắt tuần', 'Đã gửi email cho chủ', 'Xanh', 1);
  });
}

/** Mỗi giờ: chỉ báo khi vượt ngưỡng, mỗi cảnh báo chỉ gửi một lần trong ngày. Không gọi AI. */
function kiemNguong() {
  chayAnToan_(AGENT_BAO_CAO, 'Kiểm ngưỡng', function () {
    const cd = caiDat_();
    const hn = homNay_();
    const canh = [];
    const don = layBang_('Đơn').dong;
    const ca = layBang_('Báo cáo ca').dong.filter(function (r) { return cungNgay_(r['Ngày'], hn); });
    ca.forEach(function (r) {
      if (Math.abs(Number(r['Chênh lệch két (đ)'])) > Number(cd['Ngưỡng két lệch (đ)']))
        canh.push('Két lệch ' + r['Chi nhánh'] + ' ' + r['Ca'] + ': ' + dinhDangTien_(r['Chênh lệch két (đ)']));
    });
    ['CN1', 'CN2'].forEach(function (c) {
      const caDaChot = ca.filter(function (r) { return r['Chi nhánh'] === c; }).map(function (r) { return r['Ca']; });
      if (!caDaChot.length) return;                       // chưa chốt ca nào: chưa so
      const nay = doanhThu_(don, hn, c, true, caDaChot), truoc = doanhThu_(don, congNgay_(hn, -7), c, true, caDaChot);
      const pt = phanTram_(nay, truoc);
      if (pt !== null && pt <= -Number(cd['Ngưỡng doanh thu thấp hơn cùng kỳ (%)']))
        canh.push('Doanh thu quán ' + c + ' (' + caDaChot.join(', ') + ') thấp hơn cùng thứ tuần trước ' + Math.abs(pt) + '%: ' + dinhDangTien_(nay) + ' so với ' + dinhDangTien_(truoc));
    });
    const gio = Number(cd['Ngưỡng Hàng chờ quá (giờ)'] || 4);
    layBang_('Hàng chờ').dong.forEach(function (d) {
      if (d['Quyết định'] === '' && d['Thời gian'] instanceof Date && (Date.now() - d['Thời gian']) / 3600000 > gio)
        canh.push('Hàng chờ ' + d['Mã'] + ' chờ quá ' + gio + ' giờ: ' + d['Việc']);
    });
    const daGui = layBang_('Nhật ký').dong.filter(function (d) {
      return d['Agent'] === AGENT_BAO_CAO && d['Thời gian'] instanceof Date && cungNgay_(d['Thời gian'], new Date()) && d['Việc'] === 'Cảnh báo';
    }).map(function (d) { return d['Ghi chú']; });
    const moi = canh.filter(function (c) { return daGui.indexOf(c) < 0; });
    if (!moi.length) return;                              // không vượt ngưỡng: im lặng
    guiEmail_(cd['Email chủ (nhận báo cáo)'], '[CẢNH BÁO] ' + moi.length + ' việc vượt ngưỡng', moi.join('\n'));
    moi.forEach(function (c) { ghiNhatKy_(AGENT_BAO_CAO, 'Cảnh báo', 'Đã báo chủ', 'Đỏ', 0, c); });
  });
}

/** Chạy MỘT LẦN để đặt 3 lịch của agent báo cáo. */
function datLichAgentBaoCao() {
  ScriptApp.newTrigger('baoCaoToi').timeBased().everyDays(1).atHour(22).create();
  ScriptApp.newTrigger('tomTatTuan').timeBased().onWeekDay(ScriptApp.WeekDay.MONDAY).atHour(7).create();
  ScriptApp.newTrigger('kiemNguong').timeBased().everyHours(1).create();
}

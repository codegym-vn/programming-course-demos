/**
 * 03-agent-ke-toan.gs – Agent kế toán (cần 00-chung.gs trong cùng dự án).
 * Chạy: 7 giờ và 17 giờ.
 * Đọc: thư mục ảnh hoá đơn trên Drive, Chi, Công nợ, Kho, Cài đặt. Ghi: Chi, Hàng chờ, Nhật ký.
 * KHÔNG BAO GIỜ chuyển tiền. KHÔNG đưa số tài khoản thật vào AI. KHÔNG xoá dòng.
 */

const AGENT_KE_TOAN = 'Agent kế toán';

function chayAgentKeToan() {
  chayAnToan_(AGENT_KE_TOAN, 'Việc kế toán', function () {
    const luot = docAnhHoaDon_();
    nhacCongNo_();
    deXuatNhapHang_();
    if (homNay_().getDay() === 1 && new Date().getHours() < 12) dongTien2Tuan_();   // sáng thứ Hai
    ghiNhatKy_(AGENT_KE_TOAN, 'Lượt chạy ' + (new Date().getHours() < 12 ? 'sáng' : 'chiều'), 'Xong', 'Xanh', luot);
  });
}

/** (1) Ảnh hoá đơn mới trong thư mục Drive -> dòng trang Chi. Trả về số lượt gọi AI. */
function docAnhHoaDon_() {
  const cd = caiDat_();
  const idThuMuc = cd['Thư mục ảnh hoá đơn (ID)'];
  if (!idThuMuc) return 0;
  const nguong = Number(cd['Chi tự ghi dưới (đ)'] || 2000000);
  const tep = DriveApp.getFolderById(idThuMuc).getFiles();
  let luot = 0;
  while (tep.hasNext()) {
    const f = tep.next();
    if (f.getDescription() === 'Đã đọc') continue;        // đánh dấu để không đọc lại
    const blob = f.getBlob();
    if (!/^image\//.test(blob.getContentType())) continue;
    const kq = goiAIJson_('Đây là ảnh hoá đơn mua hàng của quán cà phê. Đọc và trả JSON: ' +
      '{"ngay":"dd/mm/yyyy","nha_cung_cap":"","noi_dung":"","so_tien":0,"chi_nhanh":"CN1|CN2|","chac_chan":true}. ' +
      'Chỗ nào mờ, không đọc được thì để trống và đặt chac_chan=false. Không đoán số.',
      { mimeType: blob.getContentType(), base64: Utilities.base64Encode(blob.getBytes()) });
    luot++;
    const soTien = Number(kq.so_tien || 0);
    const chac = kq.chac_chan && soTien > 0;
    const p = String(kq.ngay || '').split('/');
    themDong_('Chi', {
      'Mã': 'C' + ('000' + (layBang_('Chi').dong.length + 1)).slice(-4),
      'Ngày': p.length === 3 ? new Date(+p[2], +p[1] - 1, +p[0]) : homNay_(),
      'Chi nhánh': kq.chi_nhanh || '', 'Nhà cung cấp': kq.nha_cung_cap || '', 'Nội dung': kq.noi_dung || '',
      'Số tiền (đ)': soTien || '', 'Nguồn': 'Ảnh hoá đơn', 'Độ chắc': chac ? 'Chắc' : 'Không chắc',
      'Người ghi': AGENT_KE_TOAN, 'Trạng thái': soTien >= nguong ? 'Chờ duyệt' : 'Đã ghi'
    });
    if (soTien >= nguong) themHangCho_(AGENT_KE_TOAN, 'Khoản chi ' + (kq.noi_dung || f.getName()), soTien,
      'Khoản chi từ ' + dinhDangTien_(nguong), 'Ảnh: ' + f.getUrl(), 'Vàng');
    f.setDescription('Đã đọc');
  }
  return luot;
}

/** (2) Công nợ: sắp đến hạn 3 ngày -> nhắc kế toán; quá hạn -> soạn email nhắc vào Hàng chờ. */
function nhacCongNo_() {
  const cd = caiDat_();
  const bang = layBang_('Công nợ');
  const sapDen = bang.dong.filter(function (d) { return d['Trạng thái'] === 'Sắp đến hạn'; });
  if (sapDen.length) {
    guiEmail_(cd['Email kế toán'], 'Công nợ sắp đến hạn (' + sapDen.length + ' khoản)', sapDen.map(function (d) {
      return '- ' + d['Loại'] + ': ' + d['Đối tác'] + ' – còn ' + dinhDangTien_(d['Còn lại (đ)']) + ', hạn ' + dinhDangNgay_(d['Hạn']);
    }).join('\n'));
  }
  bang.dong.filter(function (d) { return d['Trạng thái'] === 'Quá hạn' && d['Loại'] === 'Phải thu'; }).forEach(function (d) {
    const viec = 'Nhắc nợ ' + d['Mã'] + ' ' + d['Đối tác'];
    if (daCoTrongHangCho_(viec)) return;                  // đã đề xuất, đang chờ duyệt: không đề xuất lại
    const khachQuen = d['Khách quen'] === 'Có';
    const thu = 'Kính gửi ' + d['Đối tác'] + ',\nCodeGym Coffee xin nhắc khoản ' + d['Nội dung'] + ' còn ' +
      dinhDangTien_(d['Còn lại (đ)']) + ', hạn thanh toán ' + dinhDangNgay_(d['Hạn']) + '. ' +
      (khachQuen ? 'Có thể anh/chị đã chuyển mà quán chưa đối soát kịp, nếu vậy xin bỏ qua email này. ' : '') +
      'Thông tin chuyển khoản: xem hoá đơn đã gửi. Trân trọng.';
    themHangCho_(AGENT_KE_TOAN, viec, d['Còn lại (đ)'], 'Công nợ quá hạn' + (khachQuen ? ' – khách quen, người xem giọng văn trước' : ''), thu, 'Vàng');
  });
}

/** (3) Kho dưới mức tối thiểu -> đề xuất nhập vào Hàng chờ (không lặp lại nếu đề xuất cũ chưa duyệt). */
function deXuatNhapHang_() {
  layBang_('Kho').dong.filter(function (d) { return d['Cần nhập'] === 'Cần nhập'; }).forEach(function (d) {
    const viec = 'Nhập ' + d['Mã hàng'] + ' ' + d['Tên hàng'] + ' ' + d['Chi nhánh'];
    if (daCoTrongHangCho_(viec)) return;
    const can = Math.ceil(Number(d['Mức tối thiểu']) + Number(d['Dùng TB/ngày']) * 7 - Number(d['Tồn hiện tại']));
    themHangCho_(AGENT_KE_TOAN, viec, '', 'Tồn ' + d['Tồn hiện tại'] + ' ' + d['Đơn vị'] + ' < mức tối thiểu ' + d['Mức tối thiểu'],
      'Đề xuất nhập ' + can + ' ' + d['Đơn vị'] + ' (đủ 7 ngày dùng + mức tối thiểu) từ ' + d['Nhà cung cấp'], 'Vàng');
  });
}

/** (4) Sáng thứ Hai: dòng tiền 2 tuần tới (phải thu, phải trả theo hạn) gửi chủ. */
function dongTien2Tuan_() {
  const hn = homNay_(), het = congNgay_(hn, 14);
  let thu = 0, tra = 0;
  const dong = layBang_('Công nợ').dong.filter(function (d) {
    return d['Còn lại (đ)'] > 0 && d['Hạn'] instanceof Date && d['Hạn'] <= het;
  });
  dong.forEach(function (d) { if (d['Loại'] === 'Phải thu') thu += d['Còn lại (đ)']; else tra += d['Còn lại (đ)']; });
  guiEmail_(caiDat_()['Email chủ (nhận báo cáo)'], 'Dòng tiền 2 tuần tới (' + dinhDangNgay_(hn) + ' – ' + dinhDangNgay_(het) + ')',
    'Phải thu (kể cả quá hạn): ' + dinhDangTien_(thu) + '\nPhải trả: ' + dinhDangTien_(tra) + '\n\n' +
    dong.map(function (d) { return '- ' + dinhDangNgay_(d['Hạn']) + ' ' + d['Loại'] + ' ' + d['Đối tác'] + ': ' + dinhDangTien_(d['Còn lại (đ)']) + ' (' + d['Trạng thái'] + ')'; }).join('\n') +
    '\n\nAgent kế toán không chuyển tiền. Mọi khoản trả do người duyệt và chuyển.');
}

/** Chạy MỘT LẦN để đặt lịch 7 giờ và 17 giờ. */
function datLichAgentKeToan() {
  ScriptApp.newTrigger('chayAgentKeToan').timeBased().everyDays(1).atHour(7).create();
  ScriptApp.newTrigger('chayAgentKeToan').timeBased().everyDays(1).atHour(17).create();
}

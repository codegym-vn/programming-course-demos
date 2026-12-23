/**
 * hang-cho.gs – HÀNG CHỜ DUYỆT: gom email, nút Duyệt / Từ chối, agent làm tiếp sau khi duyệt.
 * Tổng hành dinh CodeGym Coffee (giả định). Khoá "Đội 4 AI agent chạy công ty nhỏ cho bạn", bài 4.2.
 * Đoạn mã là ví dụ do AI viết theo tài liệu chính thức của Google; AI của bạn sẽ viết khác đi.
 * Cần tệp 00-chung.gs trong cùng dự án (layBang_, ghiO_, caiDat_, ghiNhatKy_, chayAnToan_, dinhDangTien_).
 * Agent thêm mục bằng themHangCho_ (00-chung.gs); mục quá 4 giờ được nhắc trong kiemNguong (04-agent-bao-cao.gs).
 *
 * Trang "Hàng chờ", cột: Mã | Thời gian | Agent đề xuất | Việc | Mã phiếu | Số tiền (đ) | Lý do vào Hàng chờ |
 *   Bản nháp | Mức | Quyết định | Người duyệt | Thời gian duyệt | Ghi chú của chủ | Số giờ chờ
 * Cột "Quyết định" là danh sách thả xuống Duyệt / Sửa / Từ chối (tạo sẵn trên máy tính; trên điện thoại chạm để chọn).
 *   Duyệt  : agent làm tiếp đúng bản nháp.
 *   Sửa    : bạn sửa ô Bản nháp trước, rồi chọn Sửa; agent làm tiếp với bản đã sửa.
 *   Từ chối: agent không làm; ghi lý do ở Ghi chú của chủ để sửa bản mô tả.
 *
 * Hàm trong tệp:
 *  - gomHangCho()          : đặt lịch 11 giờ và 20 giờ. Một email cho chủ, mỗi mục có nút Duyệt / Từ chối.
 *  - layQuyetDinhMoi(agent): agent gọi đầu mỗi lần chạy; trả các mục đã có Quyết định mà agent chưa làm tiếp (mỗi mục một lần).
 *  - doGet(e), xacNhanQuyetDinh(): ứng dụng web cho nút trong email.
 *  - datLichGomHangCho()   : chạy MỘT LẦN để đặt 2 lịch.
 *
 * AN TOÀN cho nút trong email:
 *  - Triển khai → Tùy chọn triển khai mới → loại Ứng dụng web. "Thực thi với tư cách": Tôi.
 *    "Ai có quyền truy cập": CHỈ MÌNH TÔI. Nút chỉ chạy khi chính chủ đang đăng nhập đúng tài khoản Google đó.
 *    Không chọn "Bất kỳ ai". (Tên nút có thể khác.)
 *  - Mỗi nút kèm một mã một lần (cất trong Thuộc tính tập lệnh, dùng xong xoá). Mở link KHÔNG duyệt ngay:
 *    trang hiện nội dung mục và nút "Xác nhận", tránh duyệt nhầm khi lỡ bấm hoặc khi phần mềm quét email tự mở link.
 *  - Dán link triển khai (kết thúc bằng /exec) vào trang Cài đặt, dòng "Link ứng dụng duyệt".
 *  - Không chuyển tiền qua nút này. Mục có tiền thì mở chứng từ trong Sheets trước khi duyệt.
 */

/** Điền công thức "Số giờ chờ" cho dòng mới còn trống (giống dòng mẫu), để trang Điều hành đếm được mục quá 4 giờ. */
function datCongThucGioCho_() {
  var bang = layBang_('Hàng chờ');
  var j = bang.cot.indexOf('Số giờ chờ') + 1, jQd = bang.cot.indexOf('Quyết định') + 1, jTg = bang.cot.indexOf('Thời gian') + 1;
  var chuQd = String.fromCharCode(64 + jQd), chuTg = String.fromCharCode(64 + jTg);
  bang.dong.forEach(function (d) {
    if (d['Số giờ chờ'] === '' && d['Quyết định'] === '') {
      var h = d._hang;
      bang.sheet.getRange(h, j).setFormula('=IF(' + chuQd + h + '="",ROUND((NOW()-' + chuTg + h + ')*24,1),"")');
    }
  });
}

/** Mục đang chờ: có Mã, chưa có Quyết định. */
function mucDangCho_() {
  return layBang_('Hàng chờ').dong.filter(function (d) { return d['Mã'] && d['Quyết định'] === ''; });
}

/** 11 giờ và 20 giờ: MỘT email gom mọi mục đang chờ. Không có mục nào thì không gửi. */
function gomHangCho() {
  chayAnToan_('Agent báo cáo', 'Gom Hàng chờ', function () {
    datCongThucGioCho_();
    var ds = mucDangCho_();
    if (!ds.length) { ghiNhatKy_('Agent báo cáo', 'Gom Hàng chờ', 'Không có mục chờ', 'Xanh', 0, 'Hệ thống'); return; }
    var cd = caiDat_(), link = cd['Link ứng dụng duyệt'] || '';
    var props = PropertiesService.getScriptProperties();
    var html = '<p>Hàng chờ có <b>' + ds.length + '</b> mục. Muốn sửa bản nháp: mở trang Hàng chờ trên ứng dụng Sheets, sửa ô Bản nháp, chọn Sửa.</p>';
    ds.forEach(function (d) {
      var ma = d['Mã'], token = Utilities.getUuid();           // mã một lần
      props.setProperty('tok_' + ma, token);
      var tien = d['Số tiền (đ)'] ? ' – ' + dinhDangTien_(Number(d['Số tiền (đ)'])) : '';
      html += '<hr><p><b>' + ma + '</b> · ' + d['Agent đề xuất'] + ' · ' + d['Mức'] + '<br>' + d['Việc'] + tien +
        '<br><i>Lý do:</i> ' + d['Lý do vào Hàng chờ'] + '</p>';
      if (link) {
        var q = '?ma=' + encodeURIComponent(ma) + '&t=' + token + '&qd=';
        html += '<p><a href="' + link + q + 'duyet">Duyệt</a> &nbsp; <a href="' + link + q + 'tuchoi">Từ chối</a></p>';
      }
    });
    MailApp.sendEmail({ to: cd['Email chủ (nhận báo cáo)'], subject: 'Hàng chờ duyệt: ' + ds.length + ' mục', htmlBody: html });
    ghiNhatKy_('Agent báo cáo', 'Gom Hàng chờ', 'Đã gửi email ' + ds.length + ' mục', 'Xanh', 0, 'Hệ thống');
  });
}

/** Agent gọi đầu mỗi lần chạy: các mục CỦA AGENT NÀY đã có Quyết định mà agent chưa làm tiếp. Mỗi mục trả về đúng một lần. */
function layQuyetDinhMoi(tenAgent) {
  var props = PropertiesService.getScriptProperties();
  return layBang_('Hàng chờ').dong.filter(function (d) {
    return d['Agent đề xuất'] === tenAgent && d['Quyết định'] !== '' && !props.getProperty('xong_' + d['Mã']);
  }).map(function (d) {
    props.setProperty('xong_' + d['Mã'], '1');
    return { ma: d['Mã'], quyetDinh: d['Quyết định'], banNhap: d['Bản nháp'], ghiChu: d['Ghi chú của chủ'], maPhieu: d['Mã phiếu'] };
  });
}

/** Ứng dụng web: mở từ nút trong email. Chỉ hiện trang xác nhận, CHƯA ghi gì. */
function doGet(e) {
  var p = (e && e.parameter) || {};
  var ma = p.ma, qd = p.qd === 'duyet' ? 'Duyệt' : (p.qd === 'tuchoi' ? 'Từ chối' : '');
  var tok = ma ? PropertiesService.getScriptProperties().getProperty('tok_' + ma) : null;
  if (!ma || !qd || !tok || tok !== p.t) return HtmlService.createHtmlOutput('<p>Link đã dùng hoặc không hợp lệ. Mở trang Hàng chờ để xem.</p>');
  var d = layBang_('Hàng chờ').dong.filter(function (x) { return x['Mã'] === ma; })[0] || {};
  var t = HtmlService.createTemplate(
    '<p>Mục <b><?= ma ?></b>: <?= viec ?></p><p>Quyết định: <b><?= qd ?></b></p>' +
    '<button onclick="google.script.run.withSuccessHandler(function(m){document.body.innerHTML=m}).xacNhanQuyetDinh(\'<?= ma ?>\',\'<?= qd ?>\',\'<?= tk ?>\')">Xác nhận</button>');
  t.ma = ma; t.qd = qd; t.tk = p.t; t.viec = d['Việc'] || '';
  return t.evaluate().setTitle('Duyệt ' + ma);
}

/** Gọi từ nút Xác nhận: ghi Quyết định, xoá mã một lần. Chạy riêng (không qua chayAnToan_) nên tự giữ khoá. */
function xacNhanQuyetDinh(ma, qd, token) {
  var props = PropertiesService.getScriptProperties();
  if (!token || props.getProperty('tok_' + ma) !== token) return 'Link đã dùng hoặc không hợp lệ.';
  if (qd !== 'Duyệt' && qd !== 'Từ chối') return 'Quyết định không hợp lệ.';
  var lock = LockService.getScriptLock();
  if (!lock.tryLock(30000)) return 'Hệ thống đang bận, thử lại sau 1 phút.';
  try {
    var bang = layBang_('Hàng chờ');
    var d = bang.dong.filter(function (x) { return x['Mã'] === ma; })[0];
    props.deleteProperty('tok_' + ma);
    if (!d) return 'Không tìm thấy mục ' + ma;
    if (d['Quyết định'] !== '') return 'Mục ' + ma + ' đã được quyết trước đó: ' + d['Quyết định'];
    ghiO_(bang, d, 'Quyết định', qd);
    ghiO_(bang, d, 'Người duyệt', Session.getActiveUser().getEmail() || 'chủ');
    ghiO_(bang, d, 'Thời gian duyệt', new Date());
    if (qd === 'Từ chối') ghiO_(bang, d, 'Ghi chú của chủ', 'Từ chối qua email – mở Sheets ghi lý do');
    SpreadsheetApp.flush();
    ghiNhatKy_('Agent báo cáo', 'Duyệt qua email ' + ma, qd, 'Xanh', 0, 'Hệ thống');
    return 'Đã ghi: ' + ma + ' – ' + qd + '. Có thể đóng trang này.';
  } finally { lock.releaseLock(); }
}

/** Chạy MỘT LẦN để đặt lịch gom Hàng chờ lúc 11 giờ và 20 giờ (atHour chạy trong khung giờ đó, có thể lệch vài chục phút). */
function datLichGomHangCho() {
  ScriptApp.newTrigger('gomHangCho').timeBased().everyDays(1).atHour(11).create();
  ScriptApp.newTrigger('gomHangCho').timeBased().everyDays(1).atHour(20).create();
}

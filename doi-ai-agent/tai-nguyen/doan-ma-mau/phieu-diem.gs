/**
 * phieu-diem.gs – PHIẾU ĐIỂM AGENT HẰNG TUẦN (Tổng hành dinh CodeGym Coffee, giả định).
 * Khoá "Đội 4 AI agent chạy công ty nhỏ cho bạn", bài 5.1.
 * Đoạn mã là ví dụ do AI viết theo tài liệu chính thức của Google; AI của bạn sẽ viết khác đi.
 * Cần tệp 00-chung.gs trong cùng dự án (layBang_, ghiNhatKy_, chayAnToan_).
 *
 * 6 giờ sáng thứ Hai (trước tóm tắt tuần 7 giờ, để hai đoạn mã không chạy cùng lúc): đọc Nhật ký và Hàng chờ của tuần trước (thứ Hai 0 giờ → thứ Hai tuần này 0 giờ), ghi mỗi agent
 * một dòng vào trang "Phiếu điểm" (tự tạo nếu chưa có), chọn ngẫu nhiên 5 việc agent tự làm để chủ đọc lại.
 * Chủ điền cột "Số việc sai (chủ điền)"; hai cột cuối là công thức:
 *   - có lỗi trong tuần hoặc tỉ lệ đúng dưới 80%  → siết lại, sửa bản mô tả, chạy lại 10 tình huống thử;
 *   - tỉ lệ đúng trên 95% hai tuần liền, không lỗi → nới ngưỡng một bậc;
 *   - còn lại → giữ nguyên.  Quyết định cuối là của chủ; agent không tự nới ngưỡng của chính nó.
 * Đếm từ Nhật ký: "việc tự làm" = dòng Mức Xanh (bỏ dòng Ghi chú "Hệ thống" và dòng "Vào Hàng chờ");
 * "lỗi" = dòng có Ghi chú "Lỗi" (người thấy agent sai thì ghi) hoặc Kết quả bắt đầu bằng "LỖI" (đoạn mã báo lỗi).
 */

var DS_AGENT = ['Agent bán hàng', 'Agent chăm khách', 'Agent kế toán', 'Agent báo cáo'];
var COT_PHIEU = ['Tuần', 'Agent', 'Việc tự làm', 'Đề xuất', 'Duyệt', 'Sửa', 'Từ chối', 'Tỉ lệ từ chối (%)', 'Lỗi',
  'Lượt gọi AI', '5 việc để đọc lại', 'Số việc sai (chủ điền)', 'Tỉ lệ đúng (%)', 'Quyết định gợi ý'];

/** Lịch 6 giờ sáng thứ Hai gọi hàm này. */
function chamDiemTuan() {
  chayAnToan_('Agent báo cáo', 'Phiếu điểm tuần', function () { tinhPhieuDiem_(new Date()); });
}

function dauTuan_(d) {                 // thứ Hai 0 giờ của tuần chứa ngày d
  var x = new Date(d.getFullYear(), d.getMonth(), d.getDate());
  x.setDate(x.getDate() - (x.getDay() + 6) % 7);
  return x;
}

function tinhPhieuDiem_(bayGio) {
  var den = dauTuan_(bayGio), tu = new Date(den); tu.setDate(tu.getDate() - 7);
  var trong = function (t) { return t instanceof Date && t >= tu && t < den; };
  var nk = layBang_('Nhật ký').dong, hc = layBang_('Hàng chờ').dong;
  var tz = Session.getScriptTimeZone();
  var nhan = Utilities.formatDate(tu, tz, 'dd/MM') + '–' + Utilities.formatDate(new Date(den.getTime() - 86400000), tz, 'dd/MM');

  var ketQua = DS_AGENT.map(function (ag) {
    var tuLam = [], loi = 0, ai = 0;
    nk.forEach(function (r) {
      if (r['Agent'] !== ag || !trong(r['Thời gian'])) return;
      ai += Number(r['Số lượt gọi AI']) || 0;
      var kq = String(r['Kết quả']);
      if (r['Ghi chú'] === 'Lỗi' || kq.indexOf('LỖI') === 0) { loi++; return; }
      if (r['Ghi chú'] === 'Hệ thống') return;
      if (r['Mức'] === 'Xanh' && kq.indexOf('Vào Hàng chờ') < 0) tuLam.push(r['Việc']);
    });
    var q = hc.filter(function (r) { return r['Agent đề xuất'] === ag && trong(r['Thời gian']); });
    var dem = function (v) { return q.filter(function (r) { return r['Quyết định'] === v; }).length; };
    var tuChoi = dem('Từ chối');
    return [nhan, ag, tuLam.length, q.length, dem('Duyệt'), dem('Sửa'), tuChoi,
      q.length ? Math.round(1000 * tuChoi / q.length) / 10 : 0, loi, ai, chonNgauNhien_(tuLam, 5).join(' | '), '', '', ''];
  });

  var ss = SpreadsheetApp.getActive();
  var sh = ss.getSheetByName('Phiếu điểm');
  if (!sh) { sh = ss.insertSheet('Phiếu điểm'); sh.appendRow(COT_PHIEU); }
  var dau = sh.getLastRow() + 1;
  sh.getRange(dau, 1, ketQua.length, COT_PHIEU.length).setValues(ketQua);
  ketQua.forEach(function (_, k) {
    var h = dau + k, truoc = h - DS_AGENT.length;      // dòng cùng agent tuần trước
    // M = tỉ lệ đúng = (việc đọc lại mà đúng + đề xuất được duyệt nguyên) / (số việc đọc lại + số đề xuất)
    sh.getRange(h, 13).setFormula('=IF(MIN(5,C' + h + ')+D' + h + '=0,100,ROUND(100*(MIN(5,C' + h + ')-N(L' + h + ')+E' + h +
      ')/(MIN(5,C' + h + ')+D' + h + '),1))');
    var tuanTruocTot = truoc > 1 ? 'AND(M' + truoc + '>95,I' + truoc + '=0)' : 'FALSE';
    sh.getRange(h, 14).setFormula('=IF(AND(D' + h + '=0,I' + h + '=0),"Giữ nguyên (không có ngưỡng để nới)",IF(OR(I' + h +
      '>0,M' + h + '<80),"Siết lại, sửa bản mô tả, chạy lại 10 tình huống",IF(AND(M' + h + '>95,' + tuanTruocTot +
      '),"Nới ngưỡng một bậc","Giữ nguyên")))');
  });
  SpreadsheetApp.flush();
  ghiNhatKy_('Agent báo cáo', 'Phiếu điểm tuần ' + nhan, 'Đã ghi ' + ketQua.length + ' dòng', 'Xanh', 0, 'Hệ thống');
  return ketQua;
}

function chonNgauNhien_(ds, n) {
  var a = ds.slice();
  for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; }
  return a.slice(0, n);
}

/** Chạy MỘT LẦN để đặt lịch 6 giờ sáng thứ Hai. */
function datLichPhieuDiem() {
  ScriptApp.newTrigger('chamDiemTuan').timeBased().onWeekDay(ScriptApp.WeekDay.MONDAY).atHour(6).create();
}

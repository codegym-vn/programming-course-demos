/**
 * agent-dau-tien-bao-cao-toi.gs – Agent đầu tiên (Module 1, bài 1.2). Một tệp, dán là chạy.
 * Việc: đọc trang Đơn của "hôm nay", cộng doanh thu từng chi nhánh, nhờ Gemini viết 5 dòng nhận xét,
 * gửi email cho chủ, ghi 1 dòng vào Nhật ký. Đặt lịch 22 giờ bằng hàm datLichBaoCaoToi.
 * Đoạn mã là ví dụ do AI viết; AI của bạn sẽ viết khác đi. Đến Module 3 thay bằng 00-chung.gs + 04-agent-bao-cao.gs.
 *
 * Trước khi chạy: Cài đặt dự án > Thuộc tính tập lệnh > thêm GEMINI_API_KEY = khoá của bạn.
 */

function baoCaoToiDauTien() {
  const ss = SpreadsheetApp.getActive();
  // 0) Công tắc dừng: ô TẠM DỪNG của Agent báo cáo trong trang Hồ sơ agent
  const hoSo = ss.getSheetByName('Hồ sơ agent').getDataRange().getValues();
  const dongBC = hoSo.filter(function (r) { return r[0] === 'Agent báo cáo'; })[0];
  if (dongBC && dongBC[hoSo[0].indexOf('TẠM DỪNG')] === true) return;

  // 1) Đọc Cài đặt
  const cd = {};
  ss.getSheetByName('Cài đặt').getDataRange().getValues().slice(1).forEach(function (r) { cd[r[0]] = r[1]; });
  const ngay = (cd['Ngày làm việc'] instanceof Date) ? new Date(cd['Ngày làm việc']) : new Date();
  const tz = Session.getScriptTimeZone();
  const khoaNgay = Utilities.formatDate(ngay, tz, 'dd/MM/yyyy');

  // 2) Cộng doanh thu hôm nay theo chi nhánh (đoạn mã cộng, không để AI cộng)
  const don = ss.getSheetByName('Đơn').getDataRange().getValues();
  const cot = don[0];
  const cNgay = cot.indexOf('Ngày'), cCN = cot.indexOf('Chi nhánh'), cDT = cot.indexOf('Doanh thu (đ)'), cCa = cot.indexOf('Ca');
  const tong = { CN1: 0, CN2: 0 }, tiec = { CN1: 0, CN2: 0 };
  don.slice(1).forEach(function (r) {
    if (!(r[cNgay] instanceof Date) || Utilities.formatDate(r[cNgay], tz, 'dd/MM/yyyy') !== khoaNgay) return;
    tong[r[cCN]] += Number(r[cDT]);
    if (r[cCa] === 'Tiệc') tiec[r[cCN]] += Number(r[cDT]);
  });
  const soLieu = 'Ngày ' + khoaNgay + ': CN1 ' + tong.CN1 + ' đ (trong đó tiệc ' + tiec.CN1 + ' đ); CN2 ' + tong.CN2 +
    ' đ (trong đó tiệc ' + tiec.CN2 + ' đ); cộng ' + (tong.CN1 + tong.CN2) + ' đ.';

  // 3) Nhờ Gemini viết 5 dòng nhận xét từ số đã cộng
  const khoa = PropertiesService.getScriptProperties().getProperty('GEMINI_API_KEY');
  const res = UrlFetchApp.fetch('https://generativelanguage.googleapis.com/v1beta/models/' + cd['Tên mô hình AI'] + ':generateContent', {
    method: 'post', contentType: 'application/json', headers: { 'x-goog-api-key': khoa }, muteHttpExceptions: true,
    payload: JSON.stringify({ contents: [{ parts: [{ text:
      'Bạn là agent báo cáo của một quán cà phê 2 chi nhánh. Viết đúng 5 dòng nhận xét ngắn cho chủ, mỗi dòng dẫn một con số có trong số liệu, ' +
      'không thêm số mới, không đoán nguyên nhân.\nSố liệu: ' + soLieu }] }] })
  });
  let nhanXet;
  if (res.getResponseCode() === 200) {
    nhanXet = JSON.parse(res.getContentText()).candidates[0].content.parts[0].text;
  } else {
    nhanXet = '(Không gọi được AI, mã lỗi ' + res.getResponseCode() + '. Số liệu vẫn đúng.)';
  }

  // 4) Gửi email cho chủ
  MailApp.sendEmail(cd['Email chủ (nhận báo cáo)'], 'Báo cáo ngày ' + khoaNgay, soLieu + '\n\n' + nhanXet);

  // 5) Ghi 1 dòng Nhật ký
  ss.getSheetByName('Nhật ký').appendRow([new Date(), 'Agent báo cáo', 'Báo cáo ngày ' + khoaNgay, 'Đã gửi email cho chủ', 'Xanh', 1, '']);
}

/** Chạy MỘT LẦN: đặt lịch chạy lúc 22 giờ mỗi ngày (thực tế chạy trong khoảng 22:00–23:00). */
function datLichBaoCaoToi() {
  ScriptApp.newTrigger('baoCaoToiDauTien').timeBased().everyDays(1).atHour(22).create();
}

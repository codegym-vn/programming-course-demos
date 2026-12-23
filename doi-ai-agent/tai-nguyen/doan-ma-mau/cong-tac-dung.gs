/**
 * cong-tac-dung.gs – CÔNG TẮC DỪNG KHẨN cho cả đội agent (Tổng hành dinh CodeGym Coffee, giả định).
 * Khoá "Đội 4 AI agent chạy công ty nhỏ cho bạn", bài 5.1.
 * Đoạn mã là ví dụ do AI viết theo tài liệu chính thức của Google; AI của bạn sẽ viết khác đi.
 *
 * Cần tệp 00-chung.gs trong cùng dự án (dùng hoSo_, caiDat_, layBang_, ghiO_, ghiNhatKy_, guiEmail_).
 *
 * Cách dừng (làm được trên ứng dụng Sheets ở điện thoại):
 *  - Dừng MỘT agent: trang "Hồ sơ agent", cột "TẠM DỪNG" ở dòng agent đó chọn TRUE.
 *  - Dừng CẢ ĐỘI: trang "Cài đặt", dòng "Tạm dừng cả đội" cột Giá trị ghi CÓ.
 * Đổi lại FALSE / xoá chữ CÓ để chạy lại. Chỉ chủ hoặc người bảo trì được BỎ dừng; agent không bao giờ tự bỏ dừng.
 *
 * Cách dùng trong đoạn mã: dòng đầu của mọi hàm chạy theo lịch là
 *     if (dangTamDung('Agent bán hàng')) return;
 * Các agent dựng bằng chayAnToan_ (00-chung.gs) đã tự đọc cả ô TẠM DỪNG của chính agent đó lẫn dòng "Tạm dừng cả đội";
 * hàm dangTamDung dưới đây dùng cho đoạn mã bạn tự viết thêm (không đi qua chayAnToan_).
 */

/** Đang dừng cả đội? Đọc dòng "Tạm dừng cả đội" trong Cài đặt; không có dòng đó thì coi như không dừng. */
function tamDungCaDoi_() {
  return laCo_(caiDat_()['Tạm dừng cả đội']);
}

/** true nếu agent này (hoặc cả đội) đang tạm dừng; khi đó ghi một dòng Nhật ký để biết lần chạy đã bị bỏ qua. */
function dangTamDung(tenAgent) {
  var caDoi = tamDungCaDoi_();
  var motAgent = false;
  try { motAgent = laCo_(hoSo_(tenAgent)['TẠM DỪNG']); } catch (e) { /* việc hệ thống, không có dòng trong Hồ sơ agent */ }
  if (caDoi || motAgent) {
    ghiNhatKy_(tenAgent, 'Bỏ qua lần chạy', caDoi ? 'Bỏ qua vì cả đội đang tạm dừng' : 'Bỏ qua vì đang tạm dừng', 'Vàng', 0, 'Hệ thống');
    return true;
  }
  return false;
}

/** Ô TRUE / ô đánh dấu đã tích / chữ "CÓ", "x" đều tính là đang dừng. */
function laCo_(giaTri) {
  if (giaTri === true) return true;
  var s = String(giaTri === undefined || giaTri === null ? '' : giaTri).trim().toUpperCase();
  return s === 'TRUE' || s === 'CÓ' || s === 'CO' || s === 'X';
}

/**
 * Ngoại lệ duy nhất agent được tự BẬT công tắc: khi phát hiện chạy lặp hoặc lượt gọi AI vượt gấp đôi ngưỡng (bài 5.2).
 * Bật xong gửi [BÁO ĐỎ] cho chủ. Bỏ dừng vẫn chỉ do người làm.
 */
function batTamDung(tenAgent, lyDo) {
  var bang = layBang_('Hồ sơ agent');
  var d = bang.dong.filter(function (x) { return x['Agent'] === tenAgent; })[0];
  if (!d) return false;
  ghiO_(bang, d, 'TẠM DỪNG', true);
  ghiNhatKy_(tenAgent, 'Tự bật TẠM DỪNG', lyDo, 'Đỏ', 0, 'Hệ thống');
  guiEmail_(caiDat_()['Email chủ (nhận báo cáo)'], '[BÁO ĐỎ] ' + tenAgent + ' đã tự tạm dừng',
    'Lý do: ' + lyDo + '\nXem Nhật ký, sửa nguyên nhân, rồi mới đổi ô TẠM DỪNG về FALSE trong trang Hồ sơ agent.');
  return true;
}

/** Chạy thử bằng tay: chọn hàm này rồi bấm Chạy, xem nhật ký thực thi và trang Nhật ký. */
function thuCongTacDung() {
  ['Agent bán hàng', 'Agent chăm khách', 'Agent kế toán', 'Agent báo cáo'].forEach(function (a) {
    Logger.log(a + ': ' + (dangTamDung(a) ? 'ĐANG TẠM DỪNG' : 'đang chạy'));
  });
}

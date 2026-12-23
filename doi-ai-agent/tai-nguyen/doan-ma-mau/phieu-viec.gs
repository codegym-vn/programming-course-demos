/**
 * phieu-viec.gs – PHIẾU VIỆC CHUNG để các agent bàn giao cho nhau (Tổng hành dinh CodeGym Coffee, giả định).
 * Khoá "Đội 4 AI agent chạy công ty nhỏ cho bạn", bài 4.1.
 * Đoạn mã là ví dụ do AI viết theo tài liệu chính thức của Google; AI của bạn sẽ viết khác đi.
 * Cần tệp 00-chung.gs trong cùng dự án (layBang_, themDong_, ghiO_, ghiNhatKy_).
 *
 * Trang "Việc", cột: Mã phiếu | Ngày tạo | Loại việc | Mã khách | Tên khách | Mô tả | Trạng thái |
 *                    Agent đang giữ | Bước tiếp theo | Hạn | Cập nhật lúc | Ghi chú
 *
 * Quy tắc bàn giao (mọi agent làm theo):
 *  1. Mỗi lúc chỉ MỘT người hoặc một agent giữ phiếu (cột Agent đang giữ).
 *  2. Agent chỉ nhận phiếu đang ở đúng trạng thái của mình (bảng LUONG_TIEC).
 *  3. Làm xong thì đổi Trạng thái bằng chuyenPhieu(); KHÔNG gọi thẳng agent kia, không gửi email cho agent kia.
 *  4. Trước khi tạo phiếu, kiểm phiếu đang mở cùng loại việc và cùng khách (chống tạo trùng, chống vòng lặp).
 * Các hàm dưới đây được gọi BÊN TRONG chayAnToan_ của từng agent: chayAnToan_ đã giữ khoá LockService,
 * nên hai agent không ghi trang Việc cùng lúc.
 */

var TOI_DA_PHIEU_MOI_LAN_CHAY = 10;   // chốt chặn kiểu sai "chạy lặp": mỗi lần chạy nhận tối đa 10 phiếu

/** Luồng một đơn tiệc: [trạng thái, ai giữ]. Sửa bảng này nếu quy trình của bạn khác. */
var LUONG_TIEC = [
  ['Mới', 'Agent bán hàng'],              // khách hỏi, agent soạn báo giá
  ['Chờ duyệt', 'Agent bán hàng'],        // xin giảm hoặc trên 50 khách: mục nằm trong Hàng chờ
  ['Chờ cọc', 'Agent kế toán'],           // khách chốt: ghi công nợ, nhắc cọc 30%
  ['Chờ làm tiệc', 'Quản lý chi nhánh'],  // đã cọc: người chuẩn bị và làm tiệc
  ['Chờ cảm ơn', 'Agent chăm khách'],     // làm tiệc xong: 3 ngày sau gửi cảm ơn, xin đánh giá
  ['Chờ thu đủ', 'Agent kế toán'],        // thu phần còn lại trong 7 ngày sau tiệc
  ['Xong', '']                             // agent báo cáo cộng vào tuần; không ai giữ
];

/** Mã mới = số lớn nhất đang có + 1 (V-0001, V-0002...). Xoá dòng cũng không bị trùng mã. */
function maMoi_(tienTo, dsMa) {
  var lon = 0;
  dsMa.forEach(function (m) { var s = String(m); if (s.indexOf(tienTo) === 0) lon = Math.max(lon, parseInt(s.slice(tienTo.length), 10) || 0); });
  return tienTo + ('000' + (lon + 1)).slice(-4);
}

/** Tạo phiếu mới. Đã có phiếu đang mở cùng loại việc + cùng khách thì trả mã phiếu cũ, không tạo thêm. */
function taoPhieu(loaiViec, maKhach, tenKhach, moTa, agentGiu, buocTiep, han) {
  var bang = layBang_('Việc');
  var cu = bang.dong.filter(function (d) {
    return d['Loại việc'] === loaiViec && String(d['Mã khách']) === String(maKhach) && d['Trạng thái'] !== 'Xong';
  })[0];
  if (cu) return cu['Mã phiếu'];
  var ma = maMoi_('V-', bang.dong.map(function (d) { return d['Mã phiếu']; }));
  var bayGio = new Date();
  themDong_('Việc', {
    'Mã phiếu': ma, 'Ngày tạo': bayGio, 'Loại việc': loaiViec, 'Mã khách': maKhach, 'Tên khách': tenKhach, 'Mô tả': moTa,
    'Trạng thái': 'Mới', 'Agent đang giữ': agentGiu, 'Bước tiếp theo': buocTiep || '', 'Hạn': han || '', 'Cập nhật lúc': bayGio
  });
  ghiNhatKy_(agentGiu, 'Tạo phiếu ' + ma, loaiViec + ' – ' + tenKhach, 'Xanh', 0, 'Hệ thống');
  return ma;
}

/** Các phiếu agent này đang giữ ở đúng trạng thái của nó (tối đa TOI_DA_PHIEU_MOI_LAN_CHAY phiếu). */
function nhanPhieu(tenAgent, trangThai) {
  return layBang_('Việc').dong.filter(function (d) {
    return d['Agent đang giữ'] === tenAgent && d['Trạng thái'] === trangThai;
  }).slice(0, TOI_DA_PHIEU_MOI_LAN_CHAY);
}

/**
 * Chuyển phiếu sang bước sau. Chỉ đổi được khi phiếu đang ở đúng trangThaiCu VÀ đúng người giữ:
 * hai agent cùng nhắm một phiếu thì chỉ một agent đổi được, agent kia ghi Nhật ký "Bỏ qua" (không nhắn khách lần hai).
 */
function chuyenPhieu(maPhieu, nguoiGiuCu, trangThaiCu, trangThaiMoi, buocTiep, han) {
  var moi = LUONG_TIEC.filter(function (x) { return x[0] === trangThaiMoi; })[0];
  if (!moi) throw new Error('Trạng thái lạ: ' + trangThaiMoi);
  var bang = layBang_('Việc');
  var d = bang.dong.filter(function (x) { return x['Mã phiếu'] === maPhieu; })[0];
  if (!d) return false;
  if (d['Trạng thái'] !== trangThaiCu || d['Agent đang giữ'] !== nguoiGiuCu) {
    ghiNhatKy_(nguoiGiuCu, 'Chuyển phiếu ' + maPhieu, 'Bỏ qua: phiếu đang ở ' + d['Trạng thái'] + ' / ' + (d['Agent đang giữ'] || 'không ai'), 'Vàng', 0, 'Hệ thống');
    return false;
  }
  ghiO_(bang, d, 'Trạng thái', trangThaiMoi);
  ghiO_(bang, d, 'Agent đang giữ', moi[1]);
  ghiO_(bang, d, 'Bước tiếp theo', buocTiep || '');
  ghiO_(bang, d, 'Hạn', han || '');
  ghiO_(bang, d, 'Cập nhật lúc', new Date());
  ghiNhatKy_(nguoiGiuCu, 'Chuyển phiếu ' + maPhieu, trangThaiCu + ' → ' + trangThaiMoi + ' (giao ' + (moi[1] || 'không ai') + ')', 'Xanh', 0, 'Hệ thống');
  return true;
}

/** Phiếu treo: quá hạn, hoặc chưa Xong mà không ai giữ. Gọi trong lần kiểm ngưỡng mỗi giờ, đưa vào cảnh báo. */
function kiemPhieuTreo(bayGio) {
  bayGio = bayGio || new Date();
  return layBang_('Việc').dong.filter(function (d) { return d['Mã phiếu'] && d['Trạng thái'] !== 'Xong'; })
    .map(function (d) {
      if (!d['Agent đang giữ']) return d['Mã phiếu'] + ': không ai giữ (' + d['Trạng thái'] + ')';
      if (d['Hạn'] instanceof Date && d['Hạn'] < bayGio) return d['Mã phiếu'] + ': quá hạn (' + d['Trạng thái'] + ', ' + d['Agent đang giữ'] + ')';
      return '';
    }).filter(String);
}

/** Chạy tay MỘT LẦN để thử: tạo phiếu cho một khách giả định, tạo lại lần hai (phải ra cùng mã), rồi chuyển sai trạng thái (phải bị bỏ qua).
 *  Xong thì xoá dòng thử trên trang Việc. */
function thuPhieuViec() {
  var ma1 = taoPhieu('Đặt tiệc', 'KH999', 'Khách thử (giả định)', 'Tiệc thử 20 khách', 'Agent bán hàng', 'Soạn báo giá', '');
  var ma2 = taoPhieu('Đặt tiệc', 'KH999', 'Khách thử (giả định)', 'Tiệc thử 20 khách', 'Agent bán hàng', 'Soạn báo giá', '');
  var saiNguoi = chuyenPhieu(ma1, 'Agent kế toán', 'Mới', 'Chờ cọc', 'Nhắc cọc', '');
  Logger.log('Lần 1: ' + ma1 + ' | Lần 2: ' + ma2 + (ma1 === ma2 ? ' (đúng: không tạo trùng)' : ' (SAI: tạo trùng)') +
    ' | Agent kế toán chuyển phiếu không phải của mình: ' + (saiNguoi ? 'SAI: được chuyển' : 'đúng: bị bỏ qua'));
}

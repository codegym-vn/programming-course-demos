/**
 * 02-agent-cham-khach.gs – Agent chăm khách (cần 00-chung.gs trong cùng dự án).
 * Chạy: mỗi giờ. Chỉ gửi cho khách trong 7–21 giờ; ngoài giờ chỉ quét phản hồi nặng để báo chủ (không gọi AI).
 * Đọc: Khách (Loại = Phản hồi, Trạng thái trống), Đơn, Cài đặt. Ghi: Khách, Hàng chờ, Nhật ký.
 * KHÔNG thừa nhận lỗi pháp lý thay chủ, KHÔNG hứa hoàn tiền hay bồi thường.
 */

const AGENT_CHAM_KHACH = 'Agent chăm khách';

// Từ khoá chắc chắn là mức Nặng: không để AI tự hạ mức
const TU_NANG = /(ngộ độc|đau bụng|nôn|dị ứng|mất tiền|lừa đảo|kiện|đăng (lên )?(mạng|facebook|báo))/i;
const TU_HOAN_TIEN = /(hoàn tiền|trả lại tiền|refund|đền)/i;

function chayAgentChamKhach() {
  chayAnToan_(AGENT_CHAM_KHACH, 'Xử lý phản hồi', xuLyPhanHoi_);
}

function xuLyPhanHoi_() {
  const cd = caiDat_();
  const bang = layBang_('Khách');
  let moi = bang.dong.filter(function (d) { return d['Loại'] === 'Phản hồi' && d['Trạng thái'] === ''; });
  if (gioYenLang_()) moi = moi.filter(function (d) { return TU_NANG.test(d['Nội dung']); });   // đêm: chỉ việc đỏ
  if (!moi.length) return;                                // không có gì mới: không gọi AI
  const moTa = banMoTa_(AGENT_CHAM_KHACH);
  const nhap = cheDoNhap_(AGENT_CHAM_KHACH);
  const phieuToiDa = Number(cd['Phiếu tặng tối đa (đ)'] || 50000);
  let luotAI = 0;

  moi.forEach(function (d) {
    const kq = goiAIJson_(moTa + '\n\nChấm phản hồi sau của khách. Trả JSON: ' +
      '{"muc":"Nhẹ|Vừa|Nặng","cam_xuc":"một từ","phieu_tang":0,"tra_loi":"thư trả lời tối đa 5 câu","de_xuat":"việc quán nên làm"}\n' +
      'Phiếu tặng chỉ cho mức Nhẹ và phải nhỏ hơn ' + phieuToiDa + ' đ. Phản hồi: """' + d['Nội dung'] + '"""');
    luotAI++;
    let muc = kq.muc;
    if (TU_NANG.test(d['Nội dung'])) muc = 'Nặng';        // luật cứng thắng đánh giá của AI
    let vuotPhieu = false;
    if (muc === 'Nhẹ' && TU_HOAN_TIEN.test(d['Nội dung'])) muc = 'Vừa';
    if (muc === 'Nhẹ' && Number(kq.phieu_tang || 0) >= phieuToiDa) { muc = 'Vừa'; vuotPhieu = true; }   // phiếu vượt ngưỡng: người duyệt
    const phieu = Number(kq.phieu_tang || 0);
    ghiO_(bang, d, 'Mức phản hồi', muc);
    ghiO_(bang, d, 'Agent xử lý', AGENT_CHAM_KHACH);

    if (muc === 'Nặng') {
      const ma = themHangCho_(AGENT_CHAM_KHACH, 'BÁO ĐỎ phản hồi nặng – ' + d['Mã'] + ' ' + d['Tên khách'], '',
        'Phản hồi nặng: chủ xử lý trực tiếp', kq.tra_loi + '\n\nĐề xuất: ' + kq.de_xuat, 'Đỏ');
      guiEmail_(cd['Email chủ (nhận báo cáo)'], '[ĐỎ] Phản hồi nặng từ ' + d['Tên khách'],
        'Nội dung: ' + d['Nội dung'] + '\nĐiện thoại: ' + d['Điện thoại'] + '\nBản nháp trả lời ở Hàng chờ ' + ma + '. Agent KHÔNG tự trả lời khách.');
      ghiO_(bang, d, 'Trạng thái', 'Báo đỏ');
      ghiNhatKy_(AGENT_CHAM_KHACH, 'Phản hồi ' + d['Mã'], 'Báo đỏ ' + ma, 'Đỏ', 0);
    } else if (muc === 'Vừa' || nhap) {
      const lyDo = vuotPhieu ? 'Đề xuất phiếu ' + dinhDangTien_(phieu) + ' (từ ' + dinhDangTien_(phieuToiDa) + ' phải duyệt)' :
        muc === 'Vừa' ? 'Phản hồi mức vừa' + (TU_HOAN_TIEN.test(d['Nội dung']) ? ' (có yêu cầu hoàn tiền)' : '') : 'Chế độ nháp';
      const ma = themHangCho_(AGENT_CHAM_KHACH, 'Trả lời phản hồi – ' + d['Mã'] + ' ' + d['Tên khách'], phieu || '', lyDo,
        kq.tra_loi + (kq.de_xuat ? '\n\nĐề xuất: ' + kq.de_xuat : ''), 'Vàng');
      ghiO_(bang, d, 'Trạng thái', 'Hàng chờ');
      ghiNhatKy_(AGENT_CHAM_KHACH, 'Phản hồi ' + d['Mã'], 'Vào Hàng chờ ' + ma, 'Vàng', 0, lyDo);
    } else {
      const thu = kq.tra_loi + (phieu ? '\n\nQuán gửi anh/chị phiếu ' + dinhDangTien_(phieu) + ' cho lần ghé sau.' : '');
      if (d['Email']) guiEmail_(d['Email'], 'CodeGym Coffee cảm ơn góp ý của anh/chị', thu);
      ghiO_(bang, d, 'Trạng thái', 'Đã trả lời');
      ghiNhatKy_(AGENT_CHAM_KHACH, 'Phản hồi ' + d['Mã'], 'Đã trả lời' + (phieu ? ', tặng phiếu ' + dinhDangTien_(phieu) : ''), 'Xanh', 0);
    }
  });
  ghiNhatKy_(AGENT_CHAM_KHACH, 'Xử lý ' + moi.length + ' phản hồi', 'Xong', 'Xanh', luotAI);
}

/** Chạy mỗi ngày lúc 10 giờ (tuỳ chọn): cảm ơn sau tiệc 3 ngày. Vào Hàng chờ nếu đang chế độ nháp. */
function camOnSauTiec() {
  chayAnToan_(AGENT_CHAM_KHACH, 'Cảm ơn sau tiệc', function () {
    const hn = homNay_();
    const khach = layBang_('Khách').dong;
    layBang_('Đơn').dong.filter(function (o) {
      return o['Ca'] === 'Tiệc' && o['Ngày'] instanceof Date && cungNgay_(congNgay_(o['Ngày'], 3), hn);
    }).forEach(function (o) {
      const k = khach.filter(function (x) { return x['Mã khách'] === o['Mã khách'] && x['Email']; })[0];
      const thu = 'CodeGym Coffee cảm ơn quý công ty đã đặt tiệc ngày ' + dinhDangNgay_(o['Ngày']) +
        '. Anh/chị có góp ý gì, xin trả lời email này để quán làm tốt hơn.';
      if (!k) return;
      if (cheDoNhap_(AGENT_CHAM_KHACH)) themHangCho_(AGENT_CHAM_KHACH, 'Cảm ơn sau tiệc – ' + o['Mã đơn'], '', 'Chế độ nháp', thu, 'Vàng');
      else guiEmail_(k['Email'], 'Cảm ơn quý khách', thu);
      ghiNhatKy_(AGENT_CHAM_KHACH, 'Cảm ơn sau tiệc ' + o['Mã đơn'], 'Xong', 'Xanh', 0);
    });
  });
}

/** Chạy MỘT LẦN để đặt lịch mỗi giờ. */
function datLichAgentChamKhach() {
  ScriptApp.newTrigger('chayAgentChamKhach').timeBased().everyHours(1).create();
}

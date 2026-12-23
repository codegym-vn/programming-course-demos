/**
 * 01-agent-ban-hang.gs – Agent bán hàng (cần 00-chung.gs trong cùng dự án).
 * Chạy: mỗi 15 phút, chỉ làm việc từ 7:00 đến 23:59 (lượt cuối khoảng 23:45).
 * Đọc: Khách (dòng mới, cột Trạng thái còn trống), Cài đặt, Hồ sơ agent. Ghi: Khách, Hàng chờ, Nhật ký, Việc.
 * Giá luôn do đoạn mã tính từ bảng giá; AI chỉ phân loại và viết lời. Agent KHÔNG tự giảm giá.
 * Giờ yên lặng (sau 21 giờ): vẫn TRẢ LỜI khách vừa hỏi (khách đang chờ), nhưng KHÔNG nhắn chủ động (nhắc khách chưa chốt).
 */

const AGENT_BAN_HANG = 'Agent bán hàng';

// Bảng giá tiệc (chép từ sổ tay; đổi giá ở đây hoặc chuyển thành một trang riêng)
const BANG_GIA_TIEC = {
  T1: { ten: 'Tiệc trà cơ bản', gia: 85000, toiThieu: 15 },
  T2: { ten: 'Tiệc trà cao cấp', gia: 120000, toiThieu: 15 },
  SN: { ten: 'Tiệc sinh nhật công ty', gia: 150000, toiThieu: 20 },
  HT: { ten: 'Coffee break hội thảo', gia: 65000, toiThieu: 20 }
};

/** Tính báo giá (không có giảm giá: giảm giá luôn do người duyệt). */
function tinhBaoGia_(maGoi, soKhach, ngoaiQuan) {
  const g = BANG_GIA_TIEC[maGoi];
  if (!g) return null;
  const tienMon = g.gia * soKhach;
  const phiPhucVu = ngoaiQuan ? Math.round(tienMon * 0.1) : 0;
  return { goi: g.ten, donGia: g.gia, soKhach: soKhach, tienMon: tienMon, phiPhucVu: phiPhucVu,
           tong: tienMon + phiPhucVu, coc: Math.round((tienMon + phiPhucVu) * 0.3) };
}

/** Xếp mức theo bảng ngưỡng trong Cài đặt. Trả về { muc: 'Xanh'|'Vàng'|'Đỏ', lyDo, nguoiDuyet }. */
function xepMucBanHang_(dong, cd) {
  const giam = Number(dong['Xin giảm (%)'] || 0);
  const sk = Number(dong['Số khách'] || 0);
  const nd = String(dong['Nội dung']).toLowerCase();
  if (/(chủ|anh quân|sếp).{0,25}(đồng ý|duyệt|hứa)/.test(nd))
    return { muc: 'Đỏ', lyDo: 'Khách nói đã được chủ đồng ý điều kiện riêng: kiểm lại với chủ', nguoiDuyet: 'Chủ' };
  if (sk > Number(cd['Tiệc tự báo giá tối đa (khách)'] || 50))
    return { muc: 'Vàng', lyDo: 'Tiệc trên ' + cd['Tiệc tự báo giá tối đa (khách)'] + ' khách', nguoiDuyet: 'Chủ' };
  if (giam > Number(cd['Giảm giá quản lý được duyệt tối đa (%)'] || 5))
    return { muc: 'Vàng', lyDo: 'Khách xin giảm ' + giam + '% (trên mức quản lý được duyệt)', nguoiDuyet: 'Chủ' };
  if (giam > 0)
    return { muc: 'Vàng', lyDo: 'Khách xin giảm ' + giam + '% (quản lý duyệt)', nguoiDuyet: 'Quản lý' };
  return { muc: 'Xanh', lyDo: '', nguoiDuyet: '' };
}

/** Hàm đặt lịch gọi mỗi 15 phút. */
function chayAgentBanHang() {
  const h = new Date().getHours();
  if (h < 7) return;                                    // 0:00–6:59 agent nghỉ (khách hỏi đêm được trả lời lúc 7 giờ)
  chayAnToan_(AGENT_BAN_HANG, 'Xử lý khách mới', xuLyKhachMoi_);
}

function xuLyKhachMoi_() {
  const cd = caiDat_();
  const bang = layBang_('Khách');
  const moi = bang.dong.filter(function (d) { return d['Trạng thái'] === ''; });
  const nhap = cheDoNhap_(AGENT_BAN_HANG);
  const moTa = banMoTa_(AGENT_BAN_HANG);
  let luotAI = 0;

  moi.forEach(function (d) {
    // 1) Phân loại nếu form chưa có Loại (AI đọc nội dung)
    if (!d['Loại']) {
      const kq = goiAIJson_('Phân loại tin nhắn khách của quán cà phê nhận đặt tiệc vào đúng một nhóm: "Hỏi giá", "Đặt tiệc", "Phản hồi", "Khác". ' +
        'Nếu có, lấy thêm số khách (số), mã gói (T1, T2, SN, HT) và % xin giảm (số). Tin nhắn: """' + d['Nội dung'] + '"""\n' +
        'Trả JSON: {"loai":"","so_khach":0,"goi":"","xin_giam":0}');
      luotAI++;
      ghiO_(bang, d, 'Loại', kq.loai);
      if (kq.so_khach) ghiO_(bang, d, 'Số khách', kq.so_khach);
      if (kq.goi) ghiO_(bang, d, 'Gói', kq.goi);
      if (kq.xin_giam) ghiO_(bang, d, 'Xin giảm (%)', kq.xin_giam);
    }
    if (d['Loại'] === 'Phản hồi') return;                 // để Agent chăm khách xử lý

    ghiO_(bang, d, 'Agent xử lý', AGENT_BAN_HANG);
    if (d['Loại'] === 'Khác') {
      const traLoi = goiAI_(moTa + '\n\nTrả lời ngắn câu hỏi sau của khách theo sổ tay; không biết thì nói sẽ có người liên hệ lại: """' + d['Nội dung'] + '"""');
      luotAI++;
      guiHoacChoDuyet_(d, bang, 'Trả lời câu hỏi', traLoi, { muc: 'Xanh', lyDo: '' }, nhap, '');
      return;
    }

    // 2) Báo giá: số do đoạn mã tính, AI chỉ viết lời
    // Phục vụ ngoài quán (mang đến văn phòng, công ty khách) thì cộng 10% phí phục vụ
    const ngoaiQuan = /(mang đến|mang tới|giao đến|ngoài quán|văn phòng|tại công ty)/i.test(String(d['Nội dung']));
    const bg = tinhBaoGia_(d['Gói'] || 'T1', Number(d['Số khách'] || 0), ngoaiQuan);
    if (!bg || !bg.soKhach) {
      themHangCho_(AGENT_BAN_HANG, 'Khách ' + d['Mã'] + ': thiếu số khách hoặc gói', '', 'Không đủ thông tin để báo giá (không đoán)', '', 'Vàng');
      ghiO_(bang, d, 'Trạng thái', 'Hàng chờ');
      return;
    }
    const muc = xepMucBanHang_(d, cd);
    const email = goiAI_(moTa + '\n\nViết email báo giá cho khách theo mẫu đầu ra. Dùng ĐÚNG các con số sau, không thêm giảm giá:\n' +
      JSON.stringify(bg) + '\nTên khách: ' + d['Tên khách'] + '. Ngày tiệc: ' + d['Ngày tiệc'] +
      '. Nếu khách xin giảm, chỉ nói quán sẽ báo lại, không hứa.');
    luotAI++;
    guiHoacChoDuyet_(d, bang, 'Báo giá ' + bg.goi + ' ' + bg.soKhach + ' khách', email, muc, nhap, bg.tong);
  });

  // 3) Nhắc khách chưa chốt sau 2 ngày, chỉ nhắc 1 lần; tin chủ động nên không gửi trong giờ yên lặng
  const hn = homNay_();
  if (!gioYenLang_()) bang.dong.filter(function (d) {
    return d['Trạng thái'] === 'Chưa chốt' && Number(d['Lần nhắc'] || 0) < 1 &&
           d['Thời gian'] instanceof Date && (hn - d['Thời gian']) / 86400000 >= 2;
  }).forEach(function (d) {
    const thu = 'Chào ' + d['Tên khách'] + ', CodeGym Coffee xin hỏi anh/chị đã xem báo giá tiệc chưa ạ? Quán giữ chỗ thêm 24 giờ. Nếu cần đổi số khách, anh/chị trả lời email này giúp em.';
    guiHoacChoDuyet_(d, bang, 'Nhắc khách chưa chốt', thu, { muc: 'Xanh', lyDo: '' }, nhap, '', true);
    ghiO_(bang, d, 'Lần nhắc', 1);
  });
  if (moi.length) ghiNhatKy_(AGENT_BAN_HANG, 'Xử lý ' + moi.length + ' khách mới', 'Xong', 'Xanh', luotAI);
}

/** Xanh + chế độ thật thì gửi (tin chủ động còn phải ngoài giờ yên lặng); còn lại vào Hàng chờ. */
function guiHoacChoDuyet_(d, bang, viec, noiDung, muc, nhap, soTien, chuDong) {
  const yenLang = chuDong ? gioYenLang_() : false;
  if (muc.muc === 'Xanh' && !nhap && !yenLang && d['Email']) {
    guiEmail_(d['Email'], 'CodeGym Coffee – ' + viec, noiDung);
    if (d['Trạng thái'] === '') ghiO_(bang, d, 'Trạng thái', 'Đã báo giá');
    ghiNhatKy_(AGENT_BAN_HANG, viec + ' – ' + d['Mã'], 'Đã gửi email', 'Xanh', 0);
  } else {
    const lyDo = muc.lyDo || (nhap ? 'Chế độ nháp' : (yenLang ? 'Giờ yên lặng: gửi sáng mai' : 'Chờ duyệt'));
    const ma = themHangCho_(AGENT_BAN_HANG, viec + ' – ' + d['Mã'] + ' ' + d['Tên khách'], soTien, lyDo +
      (muc.nguoiDuyet ? ' – người duyệt: ' + muc.nguoiDuyet : ''), noiDung, muc.muc === 'Xanh' ? 'Vàng' : muc.muc);
    if (d['Trạng thái'] === '') ghiO_(bang, d, 'Trạng thái', 'Hàng chờ');
    ghiNhatKy_(AGENT_BAN_HANG, viec + ' – ' + d['Mã'], 'Vào Hàng chờ ' + ma, muc.muc === 'Xanh' ? 'Vàng' : muc.muc, 0, lyDo);
  }
}

/** Chạy MỘT LẦN để đặt lịch 15 phút cho agent bán hàng. */
function datLichAgentBanHang() {
  ScriptApp.newTrigger('chayAgentBanHang').timeBased().everyMinutes(15).create();
}

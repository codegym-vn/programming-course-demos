/**
 * 00-chung.gs – Hàm dùng chung cho cả đội agent (Tổng hành dinh CodeGym Coffee).
 * Dán tệp này TRƯỚC, rồi mới dán tệp của từng agent vào cùng dự án Apps Script.
 * Đoạn mã là ví dụ do AI viết theo tài liệu chính thức của Google; AI của bạn sẽ viết khác đi.
 * Dữ liệu trong bảng mẫu là giả định.
 *
 * Khoá Gemini API: KHÔNG dán vào đây, KHÔNG dán vào ô bảng.
 * Cất trong: Cài đặt dự án (bánh răng) > Thuộc tính tập lệnh > Thuộc tính GEMINI_API_KEY.
 */

// ---------- Đọc / ghi bảng ----------

/** Đọc cả một trang thành danh sách dòng (mỗi dòng là một object theo tên cột). */
function layBang_(tenTrang) {
  const sh = SpreadsheetApp.getActive().getSheetByName(tenTrang);
  if (!sh) throw new Error('Không thấy trang "' + tenTrang + '" trong Tổng hành dinh.');
  const values = sh.getDataRange().getValues();
  const cot = values[0];
  const dong = [];
  for (let i = 1; i < values.length; i++) {
    if (values[i].every(function (v) { return v === '' || v === null; })) continue;
    const o = { _hang: i + 1 };              // _hang = số hàng trên trang (để ghi lại)
    cot.forEach(function (c, j) { o[c] = values[i][j]; });
    dong.push(o);
  }
  return { sheet: sh, cot: cot, dong: dong };
}

/** Thêm một dòng vào cuối trang; chỉ điền các cột có trong obj. */
function themDong_(tenTrang, obj) {
  const sh = SpreadsheetApp.getActive().getSheetByName(tenTrang);
  const cot = sh.getRange(1, 1, 1, sh.getLastColumn()).getValues()[0];
  sh.appendRow(cot.map(function (c) { return obj[c] !== undefined ? obj[c] : ''; }));
}

/** Ghi một ô theo tên cột cho dòng đã đọc bằng layBang_. */
function ghiO_(bang, dong, tenCot, giaTri) {
  const j = bang.cot.indexOf(tenCot);
  if (j < 0) throw new Error('Thiếu cột "' + tenCot + '"');
  bang.sheet.getRange(dong._hang, j + 1).setValue(giaTri);
  dong[tenCot] = giaTri;
}

// ---------- Cài đặt, ngày giờ ----------

/** Đọc trang Cài đặt thành object { 'Khoá': giá trị }. */
function caiDat_() {
  const o = {};
  layBang_('Cài đặt').dong.forEach(function (d) { o[d['Khoá']] = d['Giá trị']; });
  return o;
}

/** "Hôm nay" của agent: ô Ngày làm việc trong Cài đặt nếu có (để thử trên dữ liệu mẫu), không thì ngày thật. */
function homNay_() {
  const v = caiDat_()['Ngày làm việc'];
  const d = (v instanceof Date) ? new Date(v) : new Date();
  d.setHours(0, 0, 0, 0);
  return d;
}

function cungNgay_(a, b) {
  return a instanceof Date && b instanceof Date &&
    a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate();
}

function congNgay_(d, n) { const x = new Date(d); x.setDate(x.getDate() + n); return x; }

function dinhDangNgay_(d) {
  return Utilities.formatDate(d, Session.getScriptTimeZone(), 'dd/MM/yyyy');
}

function dinhDangTien_(n) {
  return Math.round(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.') + ' đ';
}

/** Đang trong giờ yên lặng (không nhắn khách)? Mặc định từ 21 giờ đến 7 giờ. */
function gioYenLang_() {
  const cd = caiDat_();
  const h = new Date().getHours();
  const tu = Number(cd['Giờ yên lặng từ (giờ)'] || 21), den = Number(cd['Giờ yên lặng đến (giờ)'] || 7);
  return h >= tu || h < den;
}

// ---------- Hồ sơ agent: TẠM DỪNG, chế độ, bản mô tả ----------

function hoSo_(tenAgent) {
  const d = layBang_('Hồ sơ agent').dong.filter(function (x) { return x['Agent'] === tenAgent; })[0];
  if (!d) throw new Error('Trang Hồ sơ agent chưa có dòng "' + tenAgent + '"');
  return d;
}

/** Công tắc dừng khẩn: ô TẠM DỪNG của agent được tích, hoặc dòng "Tạm dừng cả đội" trong Cài đặt là CÓ, thì agent không làm gì. */
function dangTamDung_(tenAgent) {
  const co = function (v) { return v === true || ['TRUE', 'CÓ', 'CO'].indexOf(String(v).trim().toUpperCase()) >= 0; };
  if (co(caiDat_()['Tạm dừng cả đội'])) return true;
  return co(hoSo_(tenAgent)['TẠM DỪNG']);
}

/** Chế độ nháp: mọi việc ra ngoài (gửi khách) đều vào Hàng chờ thay vì gửi. */
function cheDoNhap_(tenAgent) {
  return String(hoSo_(tenAgent)['Chế độ']).trim() !== 'Thật';
}

/** Ghép 7 phần của bản mô tả thành chữ để đưa cho AI. Sửa hành vi agent = sửa ô trong Hồ sơ agent. */
function banMoTa_(tenAgent) {
  const d = hoSo_(tenAgent);
  return Object.keys(d).filter(function (k) { return /^[1-7]\./.test(k); })
    .map(function (k) { return k + ': ' + d[k]; }).join('\n');
}

// ---------- Nhật ký, Hàng chờ ----------

function ghiNhatKy_(agent, viec, ketQua, muc, luotAI, ghiChu) {
  themDong_('Nhật ký', {
    'Thời gian': new Date(), 'Agent': agent, 'Việc': viec, 'Kết quả': ketQua,
    'Mức': muc, 'Số lượt gọi AI': luotAI || 0, 'Ghi chú': ghiChu || ''
  });
}

/** Thêm một mục vào Hàng chờ. Trả về mã mục (Q-0001...). Việc duyệt, gom, nhắc do đoạn mã Hàng chờ xử lý. */
function themHangCho_(agent, viec, soTien, lyDo, banNhap, muc, maPhieu) {
  const n = layBang_('Hàng chờ').dong.length + 1;
  const ma = 'Q-' + ('000' + n).slice(-4);
  themDong_('Hàng chờ', {
    'Mã': ma, 'Thời gian': new Date(), 'Agent đề xuất': agent, 'Việc': viec, 'Mã phiếu': maPhieu || '',
    'Số tiền (đ)': soTien || '', 'Lý do vào Hàng chờ': lyDo, 'Bản nháp': banNhap || '', 'Mức': muc || 'Vàng'
  });
  return ma;
}

/** Đã có mục Hàng chờ CHƯA DUYỆT cho cùng việc chưa? (chống đề xuất lặp lại mỗi lần chạy) */
function daCoTrongHangCho_(chuoiViec) {
  return layBang_('Hàng chờ').dong.some(function (d) {
    return d['Quyết định'] === '' && String(d['Việc']).indexOf(chuoiViec) >= 0;
  });
}

// ---------- Email ----------

/** Gửi email. Đếm số người nhận: tài khoản Gmail thường có hạn mức người nhận mỗi ngày. */
function guiEmail_(den, tieuDe, noiDung) {
  MailApp.sendEmail(den, tieuDe, noiDung);
}

// ---------- Gọi AI (Gemini API) ----------

/**
 * Gửi một câu lệnh cho Gemini, trả về chữ AI viết.
 * Tên mô hình đọc từ ô "Tên mô hình AI" trong Cài đặt (tên mô hình có thể đổi; xem ai.google.dev).
 * anh (tuỳ chọn): { mimeType: 'image/jpeg', base64: '...' } để AI đọc ảnh hoá đơn.
 */
function goiAI_(cauLenh, anh) {
  const khoa = PropertiesService.getScriptProperties().getProperty('GEMINI_API_KEY');
  if (!khoa) throw new Error('Chưa có GEMINI_API_KEY trong Thuộc tính tập lệnh.');
  const moHinh = caiDat_()['Tên mô hình AI'];
  const parts = [];
  if (anh) parts.push({ inline_data: { mime_type: anh.mimeType, data: anh.base64 } });
  parts.push({ text: cauLenh });
  const res = UrlFetchApp.fetch(
    'https://generativelanguage.googleapis.com/v1beta/models/' + encodeURIComponent(moHinh) + ':generateContent', {
      method: 'post',
      contentType: 'application/json',
      headers: { 'x-goog-api-key': khoa },
      payload: JSON.stringify({ contents: [{ parts: parts }] }),
      muteHttpExceptions: true
    });
  const ma = res.getResponseCode();
  if (ma !== 200) {
    // 429 = hết lượt (hạn mức gói miễn phí); 404 = sai tên mô hình; 400/403 = khoá sai
    throw new Error('Gemini trả lỗi ' + ma + ': ' + res.getContentText().slice(0, 300));
  }
  const data = JSON.parse(res.getContentText());
  return data.candidates[0].content.parts.map(function (p) { return p.text || ''; }).join('').trim();
}

/** Gọi AI và đọc kết quả dạng JSON (AI hay bọc trong ```json ... ```). */
function goiAIJson_(cauLenh, anh) {
  const t = goiAI_(cauLenh + '\nChỉ trả về JSON, không giải thích.', anh);
  const s = t.replace(/^```(?:json)?\s*/i, '').replace(/```\s*$/, '');
  return JSON.parse(s);
}

/** Chạy một việc của agent, có khoá chống chạy chồng và ghi lỗi vào Nhật ký. */
function chayAnToan_(tenAgent, tenViec, fn) {
  const lock = LockService.getScriptLock();
  if (!lock.tryLock(30000)) { ghiNhatKy_(tenAgent, tenViec, 'Bỏ lượt: đoạn mã khác đang chạy', 'Vàng', 0); return; }
  try {
    if (dangTamDung_(tenAgent)) { ghiNhatKy_(tenAgent, tenViec, 'Đang TẠM DỪNG, không làm gì', 'Vàng', 0); return; }
    fn();
  } catch (e) {
    ghiNhatKy_(tenAgent, tenViec, 'LỖI: ' + e.message, 'Đỏ', 0);
  } finally {
    lock.releaseLock();
  }
}

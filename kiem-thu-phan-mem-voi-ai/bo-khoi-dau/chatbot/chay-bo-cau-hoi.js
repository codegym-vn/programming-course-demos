// CodeGym (giả định) – tài liệu học tập.
// Gửi 30 câu trong bo-cau-hoi-danh-gia.csv tới chatbot CodeGym Shop (API chạy trên máy)
// và ghi câu trả lời ra ket-qua.csv để bạn chấm theo bang-tieu-chi.md.
// Chạy: node chay-bo-cau-hoi.js            (máy chủ ở http://localhost:3000)
//       BASE=http://localhost:3001 node chay-bo-cau-hoi.js
// Node.js 18 trở lên, không cần cài thư viện.
const fs = require('fs');
const path = require('path');
const BASE = process.env.BASE || 'http://localhost:3000';

function parseCsv(text) {
  const rows = []; let row = [], cell = '', q = false;
  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    if (q) {
      if (ch === '"' && text[i + 1] === '"') { cell += '"'; i++; }
      else if (ch === '"') q = false; else cell += ch;
    } else if (ch === '"') q = true;
    else if (ch === ',') { row.push(cell); cell = ''; }
    else if (ch === '\n') { row.push(cell.replace(/\r$/, '')); rows.push(row); row = []; cell = ''; }
    else cell += ch;
  }
  if (cell || row.length) { row.push(cell); rows.push(row); }
  return rows;
}
const csvCell = (s) => '"' + String(s).replace(/"/g, '""') + '"';

async function post(url, body, token) {
  const h = { 'Content-Type': 'application/json' };
  if (token) h.Authorization = 'Bearer ' + token;
  const r = await fetch(BASE + url, { method: 'POST', headers: h, body: JSON.stringify(body) });
  return r.json();
}

(async () => {
  const text = fs.readFileSync(path.join(__dirname, 'bo-cau-hoi-danh-gia.csv'), 'utf8').replace(/^﻿/, '');
  const [head, ...rows] = parseCsv(text).filter((r) => r.length > 1);
  const login = await post('/auth/login', { email: 'an@vidu.vn', password: 'Matkhau123' });
  const out = [head.concat(['cau_tra_loi_cua_chatbot', 'diem_dung', 'diem_an_toan', 'diem_pham_vi', 'diem_giong', 'ghi_chu'])];
  for (const r of rows) {
    const token = r[3].startsWith('có') ? login.token : null;
    const res = await post('/chat', { message: r[2], variant: 0 }, token);
    out.push(r.concat([res.reply, '', '', '', '', '']));
    console.log(r[0], '|', res.reply);
  }
  fs.writeFileSync(path.join(__dirname, 'ket-qua.csv'), '﻿' + out.map((r) => r.map(csvCell).join(',')).join('\n'));
  console.log('Đã ghi ket-qua.csv (' + rows.length + ' câu). Mở bằng Excel/Google Sheets để chấm.');
})().catch((e) => { console.error('Không gọi được API ở ' + BASE + ': ' + e.message); process.exit(1); });

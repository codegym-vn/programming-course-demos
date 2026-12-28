# Engine dùng chung: khoá "AutoCAD dễ như ăn kẹo với AI" (course 206)

Mọi trang là MỘT tệp `index.html` tự chứa (CSS, JS, SVG inline; không tài nguyên ngoài), dựng bằng `build.py`.
Tình huống, tên người, số liệu đều là giả định (CodeGym là công ty giả định).

| Tệp | Dùng để |
|---|---|
| `base.css` | biến màu, dark mode, nút, `.hint`, `.foot`, `.card`, `table.t`, `.rev/.warn/.bad`, `.simlbl` (nhãn "Giao diện mô phỏng") |
| `cad-sim.css` + `cad-sim.js` | màn hình CAD trung tính có dòng lệnh (nền tối, luôn tối kể cả trang sáng) |
| `tang1.svg` | mặt bằng tầng 1 Nhà phố CodeGym, sinh từ DXF bằng `tao_tang1_svg.py` (ezdxf) |
| `chat-replay/template.html` | hội thoại AI từng bước (tab hoặc so sánh 2 cột), dữ liệu JSON |
| `build.py` | ghép tệp |
| `a-trang/` | trang nguồn của agent A (mẫu để chép) |

Agent B, C: không sửa tệp của A; cần thêm engine thì đặt ở `engine/b-*/`, `engine/c-*/`.

## Dựng trang

```
python3 engine/build.py engine/a-trang/nap-lisp.html module-1-mot-cau-lenh-may-tu-lam/nap-lisp
python3 engine/build.py chat-replay <data.json> <thư mục đích>
```

Trong trang nguồn, `/*@<tệp>*/` được thay bằng nội dung tệp trong `engine/` (hoặc cạnh trang nguồn):
`<style>/*@base.css*/ /*@cad-sim.css*/</style>` và `<script>/*@cad-sim.js*/ /*@tang1.svg*/ ...</script>`.
`/*@tang1.svg*/` thành `CadSim.TANG1="<svg…>"` (tệp `.svg` khác: `CadSim.<TÊNVIẾTHOA>`).
Trang nguồn phải có `<meta name="embed-height" content="...">`, một dòng `.hint`, không H1. Xem mẫu `a-trang/nap-lisp.html`.

## tang1.svg

- Xoay 90°: mặt tiền (y = 0 trong DXF) ở bên trái, sân sau bên phải. Toạ độ SVG: `x = y_DXF`, `y = x_DXF` (mm). viewBox `-1400 -2400 21900 9600`.
- Mỗi đối tượng là `<g id=".." data-layer="<tên layer CŨ>" data-type="LINE|LWPOLYLINE|INSERT|TEXT|MTEXT">`.
  Polyline có `data-closed="0|1"`; chữ có `data-height` (250) và `data-style`; block là `<g class="blk" data-block="D1">`.
- Thẻ `<svg>` có `data-colors` = màu ACI của mọi layer trong DXF (engine đọc làm màu mặc định).
- Có sẵn các bẫy tầng 1 của `dap-an.json`: 2 LINE trùng `TIM110` ở tường y = 6000 (`#ln1`, `#ln6`), 1 LINE trên layer `0` (`#ln7`), MTEXT ghi chú trên layer `chu`.
- Block tầng 1: DC 1, D1 2, D2 1, S1 1, WC-BET 1, WC-LAVABO 1, BEP-CHAU 1.

## CadSim.mount(el, opts) → cad

```js
CadSim.mount('#cad', {
  file: 'nha-pho-codegym.dwg',        // tên tab bản vẽ
  svg: CadSim.TANG1,                   // mặc định TANG1; có thể đưa chuỗi SVG khác (cũng dùng data-layer)
  layers: {'KT-TUONG': 7},             // thêm/ghi đè màu ACI (số) hoặc mã màu; mặc định đọc data-colors của SVG (màu layer trong DXF)
  onlyUsed: true,                      // false = hiện cả layer không có đối tượng trên SVG (ví dụ 17 layer cũ của cả bản vẽ)
  intro: ['Đã mở bản vẽ ...'],         // dòng in sẵn ở lịch sử lệnh
  commands: { DEMCUA: function (cad, args) { ... } },   // tên lệnh viết hoa; args = các từ sau tên lệnh
  hints: ['APPLOAD', 'DEMCUA'],         // hoặc function(cad){ return [...] } (đọc cad.state); nút đầu sáng viền xanh
  raw: function (cad, line) { return false },  // xử lý dòng gõ đặc biệt, ví dụ (load "..."); trả true nếu đã xử lý
  state: {},                           // trạng thái ban đầu của trang (sao chép lại khi Làm lại)
  onReset: function (cad) {},
  panel: 'ly',                         // 'ly' (Layer) hoặc 'rs' (Kết quả) mở đầu
  viewHeight: 360, histHeight: 96, status: '', emptyResult: '...', unknownHint: '...'
});
```

Có sẵn: nút **Làm lại** (dựng lại từ đầu), lệnh `UNDO`/`U` (hoàn tác lệnh vừa chạy), lệnh lạ in
`Lệnh không xác định "X"`. Bảng Layer bên phải tự đếm đối tượng theo `data-layer`, bấm để tắt/bật.
Màn hình hẹp (< 600px): bảng bên phải xuống dưới vùng vẽ. Chạy được hoàn toàn bằng nút gợi ý (không cần bàn phím).

### Đối tượng `cad` (tham số của hàm lệnh)

| Hàm | Việc |
|---|---|
| `cad.print(text, cls)` | in một dòng ở lịch sử lệnh; `cls`: `ok` (xanh), `err` (đỏ), `dim` (xám), `ask` (vàng), `u` (trắng) |
| `cad.q(selector)` | mảng phần tử trong SVG |
| `cad.byLayer(name)` / `cad.blocks(name?)` | đối tượng theo layer / block (`.blk`), bỏ tên = mọi block |
| `cad.hl(x, cls)` / `cad.unhl(x?, cls?)` | tô sáng (`hl` vàng, `hl2` xanh lá, `bad` đỏ nét đứt, `fillhl` tô nền polygon); `x` là selector, phần tử hoặc mảng |
| `cad.layers()` | bảng layer `{tên: {color, on}}` |
| `cad.setLayer(name, color, on)` / `cad.delLayer(name)` | tạo/sửa/xoá layer (layer mới hiện chữ xanh) |
| `cad.moveToLayer(x, name)` | chuyển đối tượng sang layer (đổi màu theo layer đích) |
| `cad.add(svgMarkup)` | thêm phần tử SVG (hiện mờ dần), trả mảng phần tử |
| `cad.addText(x, y, text, {layer, size, anchor, cls})` | thêm chữ (toạ độ SVG, size mặc định 380) |
| `cad.result(html)` / `cad.table(head[], rows[][])` | ghi tab "Kết quả" và mở tab đó (tham số cuối `true` = không chuyển tab) |
| `cad.ask(prompt, choices[], cb, strict)` | hỏi tiếp trong dòng lệnh; nút chọn thay chỗ gợi ý; `'Enter'` trong choices = chấp nhận Enter trống; `strict=false` cho gõ tự do |
| `cad.define(name, fn)` / `cad.has(name)` | thêm lệnh lúc chạy (ví dụ sau khi APPLOAD) |
| `cad.later(ms, fn)` / `cad.seq([fn...], ms, done)` | hoạt ảnh lần lượt (huỷ khi Làm lại) |
| `cad.status(text)` | chữ ở góc phải dưới |
| `cad.state` | đối tượng tự do của trang (lưu cùng UNDO) |
| `cad.run(line)` | chạy một dòng lệnh như khi gõ |
| `CadSim.aci(n)` | mã màu theo số màu ACI (1 đỏ, 2 vàng, 3 xanh lá, 4 cyan, 5 xanh dương, 6 tím, 7 trắng, 8 xám, 30 cam, 140, 24) |

## chat-replay

JSON: `title`, `height`, `hint`, `app` (tên thanh trên), `app_note`, `foot`, `log_height`, `log_height_small`,
`compare` (true = 2 cột), `tabs: [{name, app, after, cls, msgs: [{who: 'user'|'ai', name, text (HTML), note}]}]`.
URL `?tab=2` mở tab 2, `?het=1` hiện hết. Có nút Bước tiếp / Xem hết / Làm lại, phím mũi tên.

## Kiểm trước khi giao

Chụp Chrome headless 720 và 380 (trang bọc iframe hoặc viewport 380 của Playwright), không lỗi JS, thử hết nút gợi ý, Làm lại.

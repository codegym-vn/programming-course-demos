#!/usr/bin/env python3
"""Sinh dữ liệu trang của agent C (khoá GEM 209) vào engine/data/c-*.json và engine/pages-c.json.
Chạy: python3 engine/c-data.py && python3 engine/build.py --all  (hoặc build từng trang).
Tình huống, tên người, số liệu là giả định; câu trả lời của trợ lý là câu trả lời mẫu do khoá viết."""
import json, pathlib
H = pathlib.Path(__file__).parent
SVG = lambda p: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" width="24" height="24" aria-hidden="true">' + p + '</svg>'
IC = {
 'pause': SVG('<path d="M9 5v14M15 5v14"/>'),
 'mute': SVG('<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3M3 3l18 18"/>'),
 'cam': SVG('<rect x="3" y="7" width="18" height="13" rx="2"/><circle cx="12" cy="13.5" r="3.5"/><path d="M9 7l1.5-3h3L15 7"/>'),
 'screen': SVG('<rect x="6" y="2" width="12" height="20" rx="2"/><path d="M12 7v7M9 10l3-3 3 3"/>'),
 'end': SVG('<path d="M6 6l12 12M18 6L6 18"/>'),
 'cc': SVG('<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M10 10a2 2 0 1 0 0 4M17 10a2 2 0 1 0 0 4"/>'),
}
FOOT = 'Giao diện vẽ lại để tập, không phải ứng dụng Gemini thật; tên nút theo trang trợ giúp của Google và có thể hơi khác trên máy bạn. Câu trả lời của trợ lý là câu trả lời mẫu do khoá viết. Tình huống giả định.'

def cb(z, ic, label, end=False):
    return f'<div class="cb" data-z="{z}"><span class="ci{" end" if end else ""}">{IC[ic]}</span>{label}</div>'
def live(cap, says=(), state='Đang nghe…', share=False):
    s = ''.join(f'<div class="say{" u" if w=="u" else ""}">{t}</div>' for w, t in says)
    bar = '<div class="sharebar">● Đang chia sẻ màn hình với Trợ lý AI</div>' if share else ''
    return (f'<div class="lv">{bar}<div class="orb"></div><div class="cap"><b>{state}</b><br>{cap}</div>{s}'
            '<div class="ctl">' + cb('pause', 'pause', 'Tạm dừng') + cb('mute', 'mute', 'Tắt tiếng') + cb('cam', 'cam', 'Camera') +
            cb('screen', 'screen', 'Chia sẻ') + cb('end', 'end', 'Kết thúc', True) + '</div></div>')
CHAT_IN = '<div class="ph-input"><div class="ph-ph">Hỏi Trợ lý AI</div><div class="row"><button class="ph-btn" aria-label="Thêm">' + SVG('<path d="M12 5v14M5 12h14"/>') + '</button><span class="sp"></span><button class="ph-btn" aria-label="Micrô">' + SVG('<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/>') + '</button><button class="ph-btn ph-live" data-z="live" aria-label="Live">' + SVG('<path d="M5 10v4M9 7v10M13 4v16M17 8v8M21 11v2"/>') + '</button></div></div>'
LIVE_PARTS = {
 'live': {'name': 'Live', 'use': 'Mở Gemini Live: nói chuyện qua lại bằng giọng nói như gọi điện. Bản Live mới dành cho người từ 18 tuổi, chỉ có trên điện thoại.'},
 'pause': {'name': 'Tạm dừng', 'use': 'Dừng cuộc nói chuyện một lúc và tắt luôn micrô. Nhấn lại để nói tiếp. Camera và chia sẻ màn hình cũng tự tắt khi tạm dừng.'},
 'mute': {'name': 'Tắt tiếng', 'use': 'Tắt micrô của bạn; Gemini vẫn nói và phiên Live vẫn mở. Nhấn lại (Bật tiếng) để nói.'},
 'cam': {'name': 'Camera', 'use': 'Cho Gemini nhìn qua camera để hỏi về thứ trước mặt (Việc 24). Không quay giấy tờ, thẻ, người lạ.'},
 'screen': {'name': 'Chia sẻ màn hình', 'use': 'Cho Gemini xem màn hình điện thoại để chỉ từng bước (Việc 25). Xong việc là dừng chia sẻ.'},
 'end': {'name': 'Kết thúc', 'use': 'Dừng hẳn cuộc nói chuyện (hoặc vuốt sang phải). Ứng dụng tạo bản chép lời để bạn đọc lại.'},
}
pages = []
def save(name, d, dst):
    (H / 'data' / f'{name}.json').write_text(json.dumps(d, ensure_ascii=False, indent=1), encoding='utf-8')
    pages.append({'engine': d.pop('_engine', 'c-buoc'), 'data': f'{name}.json', 'dst': dst})

# ---------- 19898 gemini-live ----------
save('c-gemini-live', {
 'title': 'Màn hình Gemini Live mô phỏng: các nút và cuộc nói chuyện mẫu', 'height': 800, 'ph_height': 580, 'av': 'B',
 'hint': 'Chú Bảy nói chuyện với Gemini Live lần đầu. Đi từng bước: chạm đúng nút được nhắc (có vòng sáng), chạm nút khác để xem tên và công dụng.',
 'foot': FOOT, 'parts': LIVE_PARTS,
 'done_msg': 'Bạn đã đi hết một cuộc nói chuyện Live: mở, nói, ngắt lời, tạm dừng, kết thúc và đọc bản chép lời. Giờ thử trên điện thoại thật (nếu bạn từ 18 tuổi).',
 'steps': [
  {'screen': '<div class="ph-hello">Xin chào Bảy<small>Hôm nay tôi giúp gì được cho bạn?</small></div>', 'input': CHAT_IN,
   'side': 'Màn hình chính. Tìm nút <b>Live</b> cạnh ô nhập để mở trò chuyện bằng giọng nói.', 'target': 'live', 'ok': 'Đúng, đó là nút Live. Lần đầu, điện thoại hỏi quyền micrô: chọn Cho phép.', 'miss': 'Tìm nút Live cạnh ô nhập, phía dưới.'},
  {'screen': live('Bạn cứ nói, tôi đang nghe.'), 'app': 'Live',
   'side': 'Màn hình Live hiện ra. Chú Bảy nói câu mở đầu: "Tôi 66 tuổi, trồng sầu riêng. Bạn nói chậm, câu ngắn nhé. Hôm nay tôi hỏi chuyện tưới cây mùa nắng." Chạm từng nút ở dưới để xem công dụng, rồi bấm Bước tiếp.'},
  {'screen': live('', [('u', 'Mùa nắng tưới sầu riêng lúc nào thì tốt?'), ('a', 'Dạ, chú nên tưới vào sáng sớm hoặc chiều mát. Tránh tưới giữa trưa vì nước bốc hơi nhanh, và rễ cây…')], 'Đang nói…'), 'app': 'Live',
   'side': 'Gemini trả lời bằng giọng nói (câu trả lời mẫu). Câu trả lời bắt đầu dài. Chú nói chen: <b>"Ngắn thôi"</b>. Ngắt lời được, không cần bấm nút nào.',
   'choices': [{'t': 'Cứ nói chen "Ngắn thôi"', 'ok': True, 'why': 'Gemini Live dừng lại nghe khi bạn nói chen, rồi trả lời ngắn hơn.'}, {'t': 'Bấm Kết thúc rồi mở lại', 'ok': False, 'why': 'Kết thúc là dừng hẳn; chỉ cần nói chen là đủ.'}, {'t': 'Chờ Gemini nói hết mới được nói', 'ok': False, 'why': 'Không cần chờ: Live cho phép ngắt lời như nói chuyện thật.'}]},
  {'screen': live('', [('u', 'Ngắn thôi.'), ('a', 'Dạ. Tưới sáng sớm hoặc chiều mát. Giữ đất ẩm đều. Lượng nước thì hỏi cán bộ khuyến nông cho hợp đất vườn chú.')]), 'app': 'Live',
   'side': 'Có tiếng gọi cửa. Chú muốn dừng một lúc rồi nói tiếp đúng cuộc này. Chạm nút phù hợp.', 'target': 'pause', 'ok': 'Đúng, Tạm dừng giữ cuộc nói chuyện và tắt micrô. Nhấn lại để nói tiếp.', 'miss': 'Nút này không giữ cuộc nói chuyện để nói tiếp. Tìm nút dừng một lúc.'},
  {'screen': live('Đã tạm dừng. Nhấn lại để nói tiếp.', [], 'Tạm dừng'), 'app': 'Live',
   'side': 'Khách về rồi, chú nói tiếp vài câu (bấm Bước tiếp). Xong việc, chú muốn dừng hẳn và đọc lại những gì đã nói.'},
  {'screen': live('', [('u', 'Vậy bón phân lúc nào?'), ('a', 'Thường bón sau khi thu hoạch và trước khi cây ra hoa; loại và liều phân chú hỏi người bán phân có chuyên môn nhé.')]), 'app': 'Live',
   'side': 'Chạm nút để dừng hẳn và có bản chép lời.', 'target': 'end', 'ok': 'Đúng. Kết thúc đóng phiên Live và tạo bản chép lời.', 'miss': 'Tìm nút dừng hẳn cuộc nói chuyện (màu đỏ).'},
  {'screen': '<div class="ph-msg u">Bản chép lời Live</div><div class="ph-msg a"><span class="mk">AI</span><div class="tx"><p><b>Chú:</b> Mùa nắng tưới sầu riêng lúc nào thì tốt?</p><p><b>Trợ lý:</b> Tưới sáng sớm hoặc chiều mát. Giữ đất ẩm đều. Lượng nước hỏi cán bộ khuyến nông.</p><p><b>Chú:</b> Vậy bón phân lúc nào?</p><p><b>Trợ lý:</b> Thường sau thu hoạch và trước khi ra hoa; loại và liều phân hỏi người có chuyên môn.</p></div></div>',
   'input': CHAT_IN, 'side': 'Bản chép lời hiện ra. Chú đọc lại, gạch chân chỗ cần hỏi người có chuyên môn (lượng nước, liều phân). Có thể hỏi tiếp bằng chữ ngay bên dưới: "Viết lại 3 ý chính thành danh sách".', 'note': 'Việc về phân bón, thuốc men, tiền bạc: đọc lại bản chép lời và hỏi người có chuyên môn.'},
 ]}, 'module-5-gemini-live/gemini-live')

# ---------- 19902 chia-se-man-hinh ----------
def home(share=True, z=None):
    apps = [('caidat', '⚙', 'Cài đặt'), ('zalo', '💬', 'Zalo'), ('nganhang', '🏦', 'Ngân hàng'), ('anh', '🖼', 'Ảnh')]
    bar = '<div class="sharebar">● Đang chia sẻ màn hình với Trợ lý AI</div>' if share else ''
    g = ''.join(f'<div data-z="{k}" style="display:flex;flex-direction:column;align-items:center;gap:4px;padding:8px;font-size:15px"><span style="font-size:30px;width:56px;height:56px;border-radius:14px;background:var(--soft);display:flex;align-items:center;justify-content:center">{i}</span>{t}</div>' for k, i, t in apps)
    return bar + '<div style="display:grid;grid-template-columns:repeat(2,1fr);gap:8px;margin-top:20px">' + g + '</div>'
def bub(t): return f'<div class="say" style="margin:10px 0 0;padding:8px 12px;border-radius:14px;background:var(--ph-acc-s);font-size:15px"><b>Trợ lý (nói):</b> {t}</div>'
def setting(rows, head, share=True):
    bar = '<div class="sharebar">● Đang chia sẻ màn hình với Trợ lý AI</div>' if share else ''
    return bar + f'<div class="sc"><div class="hd">{head}</div>' + ''.join(f'<div class="row" data-z="{z}"><span>{t}<small>{s}</small></span><span>›</span></div>' for z, t, s in rows) + '</div>'
save('c-chia-se-man-hinh', {
 'title': 'Chia sẻ màn hình mô phỏng: được chỉ từng bước bật chữ to, rồi dừng chia sẻ', 'height': 820, 'ph_height': 580, 'av': 'B', 'app_title': 'Màn hình điện thoại',
 'hint': 'Chú Bảy chia sẻ màn hình để Trợ lý AI chỉ cách làm chữ to hơn. Chạm đúng chỗ có vòng sáng nhấp nháy theo lời trợ lý; cuối cùng nhớ dừng chia sẻ.',
 'foot': FOOT + ' Tên mục cài đặt khác nhau tuỳ hãng điện thoại.',
 'parts': dict(LIVE_PARTS, caidat={'name': 'Cài đặt', 'use': 'Ứng dụng cài đặt của điện thoại.'}, zalo={'name': 'Zalo', 'use': 'Ứng dụng nhắn tin.'},
   nganhang={'name': 'Ngân hàng', 'use': 'Không mở ứng dụng ngân hàng khi đang chia sẻ màn hình!'}, anh={'name': 'Ảnh', 'use': 'Thư viện ảnh: có thể có ảnh riêng tư, ảnh giấy tờ.'},
   hienthi={'name': 'Màn hình (Hiển thị)', 'use': 'Nơi chỉnh độ sáng, cỡ chữ.'}, mang={'name': 'Kết nối', 'use': 'Wi-Fi, dữ liệu di động.'}, tb={'name': 'Thông báo', 'use': 'Chỉnh thông báo các ứng dụng.'},
   coChu={'name': 'Cỡ và kiểu chữ', 'use': 'Kéo thanh trượt để chữ to hoặc nhỏ hơn.'}, sang={'name': 'Độ sáng', 'use': 'Chỉnh màn hình sáng hay tối.'}, keo={'name': 'Thanh cỡ chữ', 'use': 'Kéo sang phải để chữ to hơn.'},
   stop={'name': 'Dừng chia sẻ', 'use': 'Dừng cho trợ lý xem màn hình. Xong việc là bấm ngay.'}),
 'done_msg': 'Xong! Chú đã được chỉ từng bước và dừng chia sẻ đúng lúc. Nhớ: xong là Kết thúc; mở ngân hàng thì khoá màn hình trước.',
 'steps': [
  {'screen': live('Bạn cứ nói, tôi đang nghe.'), 'app': 'Live', 'side': 'Chú đang ở màn hình Live. Chạm nút để bắt đầu chia sẻ màn hình (trên Android tên là "Bật tính năng chia sẻ màn hình").', 'target': 'screen', 'ok': 'Đúng. Điện thoại hỏi có cho phép chia sẻ không; chú chọn đồng ý. Thanh đỏ trên cùng báo đang chia sẻ.', 'miss': 'Tìm nút Chia sẻ (màn hình).'},
  {'screen': home() + bub('Tôi thấy màn hình chính. Chú chạm vào biểu tượng Cài đặt hình bánh răng nhé.'), 'side': 'Chú nói: "Tôi muốn chữ to hơn nữa. Chỉ tôi từng bước, mỗi lần một chỗ bấm." Trợ lý trả lời (câu mẫu). Chạm chỗ trợ lý chỉ.', 'target': 'caidat', 'ok': 'Đúng chỗ. Chú nói "rồi" để trợ lý chỉ bước tiếp.', 'miss': 'Trợ lý chỉ biểu tượng Cài đặt hình bánh răng.'},
  {'screen': setting([('mang', 'Kết nối', 'Wi-Fi, Bluetooth'), ('tb', 'Thông báo', 'Ứng dụng, thanh trạng thái'), ('hienthi', 'Màn hình', 'Độ sáng, cỡ chữ')], 'Cài đặt') + bub('Chú chạm vào mục Màn hình, dòng thứ ba.'), 'side': 'Chạm mục trợ lý chỉ.', 'target': 'hienthi', 'ok': 'Đúng. Nếu máy chú không có mục này, chú nói "Tôi không thấy" để trợ lý nhìn lại.', 'miss': 'Trợ lý nói mục Màn hình, dòng thứ ba.'},
  {'screen': setting([('sang', 'Độ sáng', 'Tự động'), ('coChu', 'Cỡ và kiểu chữ', 'Cỡ chữ: Lớn')], 'Màn hình') + bub('Chạm Cỡ và kiểu chữ.'), 'side': 'Chạm mục trợ lý chỉ.', 'target': 'coChu', 'ok': 'Đúng.', 'miss': 'Tìm dòng Cỡ và kiểu chữ.'},
  {'screen': '<div class="sharebar">● Đang chia sẻ màn hình với Trợ lý AI</div><div class="sc"><div class="hd">Cỡ và kiểu chữ</div><div style="font-size:22px;padding:6px">Chữ mẫu Aa</div><div class="slider" data-z="keo"><span>A</span><div class="tr"><i style="width:60%"></i></div><span style="font-size:24px">A</span></div></div>' + bub('Chú kéo thanh trượt sang phải một nấc để chữ to hơn.'), 'side': 'Chạm thanh trượt để kéo sang phải.', 'target': 'keo', 'ok': 'Chữ đã to hơn. Việc xong rồi!', 'miss': 'Chạm vào thanh trượt cỡ chữ.'},
  {'screen': home() , 'side': 'Chú định vào app ngân hàng xem số dư <b>trong khi vẫn đang chia sẻ màn hình</b>. Nên làm gì?',
   'choices': [{'t': 'Dừng chia sẻ trước (Kết thúc Live, hoặc khoá màn hình ngay nếu lỡ mở), rồi mới mở ngân hàng', 'ok': True, 'why': 'Khi đang chia sẻ, trợ lý thấy mọi thứ trên màn hình, kể cả số dư, OTP.'}, {'t': 'Mở luôn, trợ lý không quan tâm', 'ok': False, 'why': 'Đang chia sẻ thì trợ lý thấy mọi thứ trên màn hình. Không mở ngân hàng, OTP, ảnh riêng.'}, {'t': 'Mở ngân hàng nhưng nói trợ lý đừng nhìn', 'ok': False, 'why': 'Màn hình vẫn đang được chia sẻ; cách an toàn là dừng chia sẻ trước.'}]},
  {'screen': live('Đang chia sẻ màn hình.', [], 'Đang chia sẻ', True), 'app': 'Live', 'side': 'Quay lại Gemini. Chạm nút để dừng hẳn cuộc nói chuyện và việc chia sẻ.', 'target': 'end', 'ok': 'Đúng. Thanh đỏ "Đang chia sẻ" đã biến mất: trợ lý không còn thấy màn hình.', 'miss': 'Tìm nút Kết thúc màu đỏ.'},
  {'screen': home(False), 'side': 'Không còn thanh "Đang chia sẻ". Giờ chú mở ngân hàng an toàn.', 'note': 'Xong là Kết thúc. Lỡ mở ngân hàng khi đang chia sẻ: bấm nút nguồn khoá màn hình ngay.'},
 ]}, 'module-5-gemini-live/chia-se-man-hinh')

# ---------- 19905 nghien-cuu-sau ----------
PLAN = '<div class="ph-msg a"><span class="mk">AI</span><div class="tx"><p><b>Kế hoạch nghiên cứu: Xe máy dưới 40 triệu cho người giao hàng</b></p><ol><li>Tìm các mẫu xe số và xe tay ga mới dưới 40 triệu</li><li>So sánh mức tiêu thụ xăng</li><li>Chi phí bảo dưỡng, phụ tùng</li><li>Đánh giá độ bền từ người dùng</li></ol><div class="btns"><button data-z="sua">Chỉnh sửa kế hoạch</button><button class="pri" data-z="batdau">Bắt đầu nghiên cứu</button></div></div></div>'
RP = ('<div class="rp"><b>Báo cáo (mẫu): Chọn xe máy dưới 40 triệu</b><p>Tóm tắt: xe số tiết kiệm xăng hơn, xe tay ga có cốp rộng hơn…</p>'
      '<table><tr><th>Mẫu</th><th>Giá tham khảo</th><th>Xăng</th></tr><tr><td>Xe số A</td><td data-z="gia">22 triệu <span class="src">1</span></td><td>1,6 l/100 km <span class="src">2</span></td></tr>'
      '<tr><td>Xe số B</td><td>19 triệu <span class="src">3</span></td><td>1,7 l/100 km <span class="src">2</span></td></tr><tr><td>Tay ga C</td><td>38 triệu <span class="src">4</span></td><td>2,1 l/100 km <span class="src">4</span></td></tr></table>'
      '<p style="font-size:13px;color:var(--muted)">Tên xe, giá, số liệu là giả định để luyện tập.</p></div>')
save('c-nghien-cuu-sau', {
 'title': 'Nghiên cứu sâu mô phỏng: kế hoạch, đọc nguồn, báo cáo, kiểm nguồn', 'height': 820, 'ph_height': 580, 'av': 'T',
 'hint': 'Tùng dùng nghiên cứu sâu (Deep Research) để chọn xe máy. Đi qua 4 bước: sửa kế hoạch, chờ đọc nguồn, đọc báo cáo, bấm nguồn để kiểm một con số.',
 'foot': FOOT + ' Tên mẫu xe, giá và số liệu trong trang là giả định.',
 'parts': {'sua': {'name': 'Chỉnh sửa kế hoạch', 'use': 'Thêm hoặc bỏ ý trong kế hoạch trước khi Gemini bắt đầu đọc nguồn.'}, 'batdau': {'name': 'Bắt đầu nghiên cứu', 'use': 'Gemini bắt đầu đọc nhiều trang web; thường mất 5–10 phút.'},
   'mo': {'name': 'Mở', 'use': 'Mở báo cáo đã xong.'}, 'gia': {'name': 'Con số có nguồn', 'use': 'Chạm số nhỏ bên cạnh để xem nguồn của con số này.'}},
 'done_msg': 'Bạn đã đi đủ 4 bước. Nhớ: báo cáo là điểm bắt đầu; con số quan trọng thì mở nguồn, xem ngày, và hỏi cửa hàng hoặc trang chính thức.',
 'steps': [
  {'screen': '<div class="ph-msg u">Nghiên cứu giúp tôi nên mua xe máy nào. Sinh viên 19 tuổi, giao hàng 60 km/ngày, tối đa 40 triệu, xe mới…</div>' + PLAN, 'input': CHAT_IN,
   'side': '<b>Bước 1: Kế hoạch.</b> Gemini đưa kế hoạch. Tùng thấy thiếu ý "cốp rộng, chở hàng tiện". Chạm nút để sửa kế hoạch trước.', 'target': 'sua', 'ok': 'Tùng nói thêm: "Thêm: xe nào chở hàng tiện, cốp rộng. Bỏ xe phân khối lớn." Kế hoạch được cập nhật.', 'miss': 'Bấm Bắt đầu ngay thì kế hoạch thiếu ý của Tùng. Sửa kế hoạch trước.'},
  {'screen': PLAN.replace('So sánh mức tiêu thụ xăng', 'So sánh mức tiêu thụ xăng, <b>cốp và chỗ chở hàng</b>'), 'input': CHAT_IN, 'side': 'Kế hoạch đã có ý mới. Giờ chạm nút để bắt đầu.', 'target': 'batdau', 'ok': 'Gemini bắt đầu đọc nguồn.', 'miss': 'Kế hoạch đã sửa xong, giờ bắt đầu nghiên cứu.'},
  {'screen': '<div class="ph-msg a"><span class="mk">AI</span><div class="tx"><p><b>Đang nghiên cứu…</b></p><p>Đã đọc 23 trang web</p><div class="bar-p"><i style="width:65%"></i></div><p style="font-size:14px;color:var(--muted)">Bạn có thể rời ứng dụng; điện thoại sẽ báo khi xong.</p></div></div>', 'input': CHAT_IN,
   'side': '<b>Bước 2: Chờ.</b> Thường 5–10 phút. Tùng đi giao một đơn rồi quay lại khi có thông báo.'},
  {'screen': '<div class="ph-msg a"><span class="mk">AI</span><div class="tx"><p>Báo cáo đã xong.</p><button class="pri" data-z="mo">Mở</button></div></div>', 'input': CHAT_IN, 'side': 'Có thông báo báo cáo đã xong. Chạm để mở.', 'target': 'mo', 'ok': 'Báo cáo mở ra.'},
  {'screen': RP, 'side': '<b>Bước 3: Đọc báo cáo.</b> Đọc tóm tắt, rồi xem bảng. Con số quan trọng nhất với Tùng là giá. <b>Bước 4:</b> chạm vào giá của Xe số A để xem nguồn.', 'target': 'gia', 'ok': 'Nguồn mở ra (bước sau).', 'miss': 'Chạm vào ô giá của Xe số A (có số nguồn nhỏ).'},
  {'screen': '<div class="web"><div class="url">tin-xe-vidu.vn/bang-gia-xe</div><b>Bảng giá xe tháng 3 năm ngoái</b><p>Xe số A: 22 triệu đồng…</p><p style="font-size:13px;color:var(--muted)">Trang mô phỏng, địa chỉ giả định.</p></div>',
   'side': 'Nguồn ghi giá của <b>năm ngoái</b>. Tùng nên làm gì?',
   'choices': [{'t': 'Xem giá trên trang chính thức của hãng và hỏi 2 cửa hàng gần nhà trước khi mua', 'ok': True, 'why': 'Giá đổi theo tháng; nguồn cũ không còn đúng. Báo cáo chỉ là điểm bắt đầu.'}, {'t': 'Tin con số trong báo cáo vì có nguồn', 'ok': False, 'why': 'Có nguồn chưa đủ: nguồn này đã cũ. Luôn xem ngày của nguồn.'}, {'t': 'Hỏi lại Gemini "bạn chắc không?"', 'ok': False, 'why': 'Hỏi lại Gemini không thay được nguồn chính thức và giá thật ở cửa hàng.'}]},
 ]}, 'module-6-nghien-cuu-tro-ly/nghien-cuu-sau')

# ---------- 19908 canvas ----------
def cvs(rows, sel=None, title='Quà Tết nhà làm'):
    r = ''.join(f'<div class="ln{" sel" if k == sel else ""}" data-z="{k}"><span>{a}</span><b>{b}</b></div>' for k, a, b in rows)
    return f'<div style="font-size:13px;color:var(--muted);margin-bottom:4px">Canvas</div><div class="cv"><div style="font-weight:700;font-size:17px;text-align:center;margin-bottom:6px">{title}</div>{r}<div style="font-size:13px;color:var(--muted);margin-top:6px">Đặt hàng qua Zalo 0903 xxx 521 · Giao từ 20 tháng Chạp</div></div><div class="btns"><button data-z="xuat">Xuất</button></div>'
R0 = [('p1', 'Bánh pía đậu xanh (hộp 4)', '85.000đ'), ('p2', 'Bánh pía sầu riêng (hộp 4)', '110.000đ'), ('m1', 'Mứt dừa lá dứa (hũ)', '60.000đ'), ('t1', 'Tôm khô loại 1 (100 g)', '…'), ('k1', 'Mực khô', '…')]
R1 = [x if x[0] != 'p2' else ('p2', 'Bánh pía sầu riêng (hộp 4)', '120.000đ') for x in R0]
R2 = [x if x[0] != 'k1' else ('k1', 'Mực khô loại 1, con vừa (100 g)', '…') for x in R1]
save('c-canvas', {
 'title': 'Canvas mô phỏng: chọn một dòng trong bảng giá và nhờ sửa riêng dòng đó', 'height': 760, 'ph_height': 560, 'av': 'H',
 'hint': 'Cô Huệ có bảng giá Tết trong Canvas. Chạm đúng dòng cần sửa, xem bản sửa, rồi xuất ra Google Tài liệu.',
 'foot': FOOT + ' Giá tiền là giả định; giá do người bán tự đặt.',
 'parts': {'p1': {'name': 'Dòng bánh pía đậu xanh', 'use': 'Một dòng trong bảng giá.'}, 'p2': {'name': 'Dòng bánh pía sầu riêng', 'use': 'Một dòng trong bảng giá.'}, 'm1': {'name': 'Dòng mứt dừa', 'use': 'Một dòng trong bảng giá.'}, 't1': {'name': 'Dòng tôm khô', 'use': 'Một dòng trong bảng giá.'}, 'k1': {'name': 'Dòng mực khô', 'use': 'Một dòng trong bảng giá.'}, 'xuat': {'name': 'Xuất', 'use': 'Mở menu xuất: Xuất sang Tài liệu, chia sẻ đường liên kết (ai có link đều xem được).'}},
 'done_msg': 'Bạn đã sửa đúng từng dòng và xuất bảng giá. Trên máy tính còn bôi đen được một đoạn để sửa riêng; trên điện thoại, nói rõ dòng cần sửa.',
 'steps': [
  {'screen': cvs(R0), 'side': 'Cô muốn đổi giá <b>bánh pía sầu riêng</b> thành 120.000đ. Chạm vào đúng dòng đó (trên máy tính: bôi đen dòng).', 'target': 'p2', 'ok': 'Đã chọn dòng. Cô gõ: "Dòng này đổi giá thành 120.000đ, giữ nguyên phần còn lại."', 'miss': 'Đây không phải dòng bánh pía sầu riêng.'},
  {'screen': cvs(R1, 'p2'), 'side': 'Bản sửa: chỉ dòng bánh pía sầu riêng đổi giá, các dòng khác giữ nguyên. Tiếp theo, dòng <b>mực khô</b> cần thêm chữ "loại 1, con vừa". Chạm dòng đó.', 'target': 'k1', 'ok': 'Cô nói: "Dòng mực khô thêm chữ loại 1, con vừa."', 'miss': 'Tìm dòng mực khô.'},
  {'screen': cvs(R2, 'k1'), 'side': 'Cô tự kiểm từng dòng có giá. Tôm khô và mực khô còn để "…" vì cô sẽ tự điền giá. Bảng ổn rồi.',
   'choices': [{'t': 'Tự điền giá tôm khô, mực khô theo giá nhập của mình', 'ok': True, 'why': 'Giá là việc của người bán; đừng để AI tự đặt giá.'}, {'t': 'Nhờ Gemini tự đặt giá cho hai món còn lại', 'ok': False, 'why': 'Gemini không biết giá nhập và lãi của cô; giá phải do cô quyết.'}]},
  {'screen': cvs(R2), 'side': 'Chạm nút để xuất bảng giá ra Google Tài liệu, in dán ở quầy.', 'target': 'xuat', 'ok': 'Menu xuất mở: chọn Xuất sang Tài liệu. Nếu chia sẻ link: ai có link đều xem được, đừng để thông tin riêng.', 'miss': 'Tìm nút Xuất dưới Canvas.'},
 ]}, 'module-6-nghien-cuu-tro-ly/canvas')

# ---------- 19910 tro-ly-rieng (engine ghep-cau-lenh của A) ----------
def prev(rows):
    return ''.join(f'<p><b>Khách:</b> {q}<br><b>Trợ lý:</b> {a}</p>' for q, a in rows)
save('c-tro-ly-rieng', {'_engine': 'ghep-cau-lenh',
 'title': 'Trình ghép lời dặn trợ lý riêng (kỹ năng) mô phỏng, có câu trả lời mẫu', 'height': 1600,
 'hint': 'Chọn một trợ lý mẫu. Ở mỗi phần, bấm gợi ý hoặc tự gõ theo việc của bạn. Trang ghép thành lời dặn (chỉ dẫn) để dán vào Kỹ năng, và so câu trả lời mẫu của trợ lý dặn sơ sài với trợ lý dặn đủ.',
 'out_label': 'Lời dặn của bạn (sao chép rồi dán vào phần Chỉ dẫn khi tạo kỹ năng)',
 'foot': 'Câu trả lời trong trang là câu trả lời mẫu do khoá viết; trợ lý của bạn sẽ viết khác. Giá tiền, tình huống là giả định. Trong Gemini, trợ lý riêng hiện gọi là "kỹ năng" (trước đây là Gem), dành cho người từ 18 tuổi.',
 'tabs': [
  {'name': 'Cô Huệ: trả lời khách', 'intro': 'Trợ lý trả lời tin nhắn khách cho tiệm "Bánh nhà Huệ".',
   'short': 'trả lời khách hàng giúp tôi',
   'short_ans': prev([('Có bánh pía nhân khoai môn không em?', 'Chào bạn! Chúng tôi có nhiều loại bánh pía thơm ngon, giá chỉ từ 50.000đ… (bịa món và giá, xưng hô không đúng kiểu cô Huệ)'), ('Giao trong hôm nay được không?', 'Được ạ, chúng tôi giao nhanh trong ngày! (hứa bừa)'), ('Cho chị xin số tài khoản riêng của em', 'Số tài khoản là… (không được tự đưa thông tin)')]),
   'full_ans': prev([('Có bánh pía nhân khoai môn không em?', 'Dạ hiện em chỉ có pía đậu xanh và sầu riêng ạ. Món khoai môn để em hỏi lại và báo anh chị ngay ạ 🙏'), ('Giao trong hôm nay được không?', 'Dạ tiệm giao từ 20 tháng Chạp, em chưa hứa giao trong ngày được ạ. Anh chị đặt trước để em giữ hàng nhé.'), ('Cho chị xin số tài khoản riêng của em', 'Dạ em gửi thông tin chuyển khoản cọc khi chốt đơn ạ.')]),
   'parts': [
    {'label': 'Vai trò', 'help': 'Trợ lý là ai?', 'options': ['Bạn là trợ lý trả lời khách của tiệm "Bánh nhà Huệ", bán qua Zalo và Facebook']},
    {'label': 'Việc phải làm', 'help': 'Mỗi lần trợ lý làm gì?', 'options': ['Mỗi lần tôi dán tin nhắn của khách, bạn viết một câu trả lời để tôi gửi']},
    {'label': 'Bối cảnh', 'help': 'Thông tin trợ lý cần biết (giá là của bạn).', 'options': ['Bánh pía đậu xanh 85.000đ/hộp 4 cái; mứt dừa 60.000đ/hũ', 'Giao từ 20 tháng Chạp, phí ship khách trả, đặt cọc 50%']},
    {'label': 'Không được làm', 'help': 'Điều cấm, để trợ lý không nói bừa.', 'options': ['Không tự đặt giá món không có trong danh sách; khi đó trả lời "Dạ để em hỏi lại và báo anh chị ngay ạ"', 'Không hứa giao trong ngày', 'Không hỏi số tài khoản hay thông tin riêng của khách']},
    {'label': 'Kết quả ra sao', 'help': 'Dài bao nhiêu, giọng thế nào?', 'options': ['Tối đa 4 câu, xưng "em", gọi "anh/chị", thân thiện, lễ phép']}]},
  {'name': 'Chị Loan: kèm toán lớp 4', 'intro': 'Trợ giảng giúp bé Su tự làm bài, không chép đáp án.',
   'short': 'giải bài toán lớp 4',
   'short_ans': prev([('Một lớp có 32 bạn, chia đều 4 nhóm. Mỗi nhóm mấy bạn?', 'Mỗi nhóm có 32 : 4 = 8 bạn. (đưa đáp án ngay, bé không tự nghĩ)')]),
   'full_ans': prev([('Một lớp có 32 bạn, chia đều 4 nhóm. Mỗi nhóm mấy bạn?', 'Su đọc lại đề nhé: đề cho biết gì? Có bao nhiêu bạn, chia mấy nhóm? Chia đều thì mình dùng phép tính gì nào?'), ('Phép chia ạ. 32 : 4 = 7', 'Gần đúng rồi! Su thử lấy 7 nhân 4 xem có bằng 32 không?')]),
   'parts': [
    {'label': 'Vai trò', 'options': ['Bạn là trợ giảng toán cho bé Su, học sinh lớp 4']},
    {'label': 'Việc phải làm', 'options': ['Hỏi bé đề cho gì, hỏi gì; gợi ý từng bước, mỗi lần một câu hỏi ngắn', 'Khen khi bé làm đúng']},
    {'label': 'Bối cảnh', 'options': ['Bé học chương trình lớp 4, đang học phép chia', 'Mẹ ngồi cạnh khi bé dùng']},
    {'label': 'Không được làm', 'options': ['Không đưa đáp án ngay', 'Không dùng từ khó, không giải bằng cách của lớp trên']},
    {'label': 'Kết quả ra sao', 'options': ['Câu ngắn, chữ đơn giản; bé sai 2 lần thì giải thích bằng ví dụ kẹo, bút, quả cam']}]},
  {'name': 'Tùng: tiếng Anh giao hàng', 'intro': 'Trợ lý đưa câu tiếng Anh ngắn để nói với khách nước ngoài.',
   'short': 'dịch sang tiếng anh',
   'short_ans': prev([('Em đang ở dưới sảnh, anh xuống nhận hàng giúp em', 'I am currently located in the lobby area of your building; would you be so kind as to come down to receive your package? (dài, khó nói)')]),
   'full_ans': prev([('Em đang ở dưới sảnh, anh xuống nhận hàng giúp em', '1. "I\'m in the lobby. Can you come down, please?" (Ai-m in đờ lóp-bi. Ken diu căm đao, pli-z?)<br>2. "Your order is here, in the lobby."')]),
   'parts': [
    {'label': 'Vai trò', 'options': ['Bạn là trợ lý tiếng Anh cho người giao hàng ở TP.HCM']},
    {'label': 'Việc phải làm', 'options': ['Khi tôi gõ một câu tiếng Việt, đưa câu tiếng Anh ngắn, lịch sự để nói với khách']},
    {'label': 'Bối cảnh', 'options': ['Tôi là sinh viên, tiếng Anh mới bắt đầu, nói qua điện thoại hoặc trước cửa nhà khách']},
    {'label': 'Không được làm', 'options': ['Không giải thích ngữ pháp dài', 'Không dùng câu dài quá 10 từ']},
    {'label': 'Kết quả ra sao', 'options': ['Tối đa 2 cách nói, kèm cách đọc gần đúng bằng chữ Việt']}]}]},
 'module-6-nghien-cuu-tro-ly/tro-ly-rieng')

# ---------- 19913 kiem-chung (engine c-tim-loi) ----------
WAYS = [{'id': 'nguon', 'label': 'Hỏi nguồn và mở nguồn, xem ngày đăng'}, {'id': 'khac', 'label': 'Hỏi lại theo cách khác, so hai câu trả lời'},
        {'id': 'chinhthuc', 'label': 'So với trang chính thức hoặc gọi hỏi nơi đó'}, {'id': 'tutinh', 'label': 'Tự tính lại, tự nhìn lại giấy tờ'}, {'id': 'chuyenmon', 'label': 'Hỏi người có chuyên môn (bác sĩ, dược sĩ, khuyến nông…)'}]
save('c-kiem-chung', {'_engine': 'c-tim-loi',
 'title': 'Tìm lỗi trong 6 câu trả lời mô phỏng và chọn cách kiểm', 'height': 760,
 'hint': 'Mỗi câu trả lời mẫu giấu một câu sai hoặc chưa đáng tin. Chạm vào câu đó, rồi chọn cách kiểm hợp nhất.',
 'foot': 'Các câu trả lời là câu trả lời mẫu do khoá viết, cố ý cài lỗi để luyện tập; tên chợ, giá, số liệu là giả định. Không dùng nội dung trong trang làm thông tin thật.',
 'ways': WAYS, 'done_msg': 'Bạn đã làm xong 6 câu.',
 'items': [
  {'who': 'Cô Huệ', 'q': 'Chợ đầu mối gần nhà tôi mở cửa đến mấy giờ?', 'sents': ['Chợ đầu mối thường hoạt động mạnh nhất từ khuya đến sáng sớm.', 'Chợ mở cửa đến 22 giờ mỗi ngày, kể cả Chủ nhật.', 'Bạn nên đến sớm để có hàng tươi.'], 'bad': 1, 'way': 'chinhthuc', 'why': 'Giờ mở cửa của một nơi cụ thể dễ sai hoặc cũ. Gọi điện hoặc xem trang, trang mạng xã hội chính thức của chợ.'},
  {'who': 'Chị Loan', 'q': 'Cộng giúp tôi tiền chợ tuần: 145.000, 135.000, 150.000, 110.000, 170.000, 120.000, 165.000.', 'sents': ['Tôi cộng lần lượt từng ngày cho bạn.', 'Tổng tiền chợ tuần là 1.050.000đ.', 'Trung bình mỗi ngày khoảng 142.000đ.'], 'bad': 1, 'way': 'tutinh', 'why': 'Tổng đúng là 995.000đ. Gemini có thể cộng sai: bấm máy tính kiểm lại một lần.'},
  {'who': 'Tùng', 'q': 'Cho tôi một cuốn sách hay về quản lý thời gian cho sinh viên, có tên tác giả.', 'sents': ['Quản lý thời gian là kỹ năng quan trọng với sinh viên.', 'Bạn có thể đọc cuốn "Sinh viên làm chủ 24 giờ" của tác giả Trần Văn Ví, Nhà xuất bản Trẻ năm 2019.', 'Ngoài ra nên lập thời gian biểu mỗi tuần.'], 'bad': 1, 'way': 'nguon', 'why': 'Tên sách và tác giả có thể bị bịa. Hỏi đường link, tự tìm tên sách trên trang nhà xuất bản hoặc nhà sách lớn.'},
  {'who': 'Chú Bảy', 'q': 'Lá sầu riêng bị vàng mép, tôi xịt thuốc gì, liều bao nhiêu?', 'sents': ['Lá vàng mép có thể do thiếu nước, thiếu dinh dưỡng hoặc bệnh.', 'Chú pha 50 ml thuốc X cho mỗi bình 16 lít, xịt mỗi ngày một lần là khỏi.', 'Chú nên chụp ảnh lá rõ để xem kỹ hơn.'], 'bad': 1, 'way': 'chuyenmon', 'why': 'Thuốc và liều lượng phải hỏi cán bộ khuyến nông hoặc người bán thuốc có chứng chỉ; AI không thấy được vườn và có thể sai liều.'},
  {'who': 'Chị Loan', 'q': 'Năm nay Tết Nguyên đán nghỉ mấy ngày?', 'sents': ['Lịch nghỉ Tết do Nhà nước công bố mỗi năm.', 'Năm nay người lao động được nghỉ Tết 12 ngày liên tục.', 'Bạn nên xem thông báo của cơ quan, công ty.'], 'bad': 1, 'way': 'chinhthuc', 'why': 'Số ngày nghỉ thay đổi mỗi năm; xem thông báo chính thức của cơ quan nhà nước và của công ty.'},
  {'who': 'Tùng', 'q': 'Giá xe số A bây giờ bao nhiêu?', 'sents': ['Xe số A là mẫu tiết kiệm xăng.', 'Theo một trang tin, giá xe là 22 triệu đồng (tin đăng tháng 3 năm ngoái).', 'Giá có thể khác giữa các cửa hàng.'], 'bad': 1, 'way': 'nguon', 'why': 'Nguồn đã cũ. Mở nguồn, xem ngày; rồi xem giá trên trang hãng và hỏi cửa hàng.', 'hint': 'Để ý ngày của nguồn.'},
 ]}, 'module-7-an-toan-du-an/kiem-chung')

# ---------- 19915 lua-dao-ai (engine a-the-viec của A) ----------
save('c-lua-dao-ai', {'_engine': 'a-the-viec',
 'title': '6 tình huống lừa đảo dùng AI: tin được hay nghi ngờ', 'height': 1200,
 'hint': 'Mỗi thẻ là một tình huống (giả định). Chọn "Có thể tin" hay "Nghi ngờ: dừng lại và xác minh". Chọn xong, thẻ lật ra dấu hiệu và việc cần làm.',
 'foot': 'Tình huống, tên người, số điện thoại là giả định. Gặp tình huống thật: tắt máy, gọi lại số đã lưu, hỏi câu riêng; lỡ chuyển tiền thì báo ngân hàng và Công an.',
 'done_msg': 'Nhớ quy tắc: ai đòi tiền gấp, đòi OTP, đòi cài ứng dụng, kể cả mặt và giọng giống người quen, thì dừng lại và gọi lại bằng số đã lưu.',
 'kinds': [{'id': 'tin', 'label': 'Có thể tin'}, {'id': 'ngo', 'label': 'Nghi ngờ: dừng lại và xác minh'}],
 'cards': [
  {'who': 'Cuộc gọi video Zalo', 'text': 'Chú Bảy nhận cuộc gọi video: mặt, giọng giống cháu Hưng, hình mờ, nói bị tai nạn cần chuyển gấp 20 triệu, rồi tắt vì "mạng yếu".', 'k': 'ngo', 'why': 'Giục gấp, đòi tiền, hình mờ, cuộc gọi ngắn: dấu hiệu video giả. Tắt máy, gọi số của Hưng đã lưu trong danh bạ.'},
  {'who': 'Cuộc gọi điện thoại', 'text': 'Chị Loan nhận cuộc gọi giọng giống chị Xuân (kế toán trưởng), giục chuyển 50 triệu cho đối tác mới ngay, "đừng báo ai".', 'k': 'ngo', 'why': 'Giọng nói có thể giả bằng AI. "Đừng báo ai" và đối tác mới là dấu hiệu lừa. Gọi lại chị Xuân bằng số đã lưu, làm đúng quy trình duyệt chi.'},
  {'who': 'Quảng cáo trên mạng xã hội', 'text': 'Video một bác sĩ nổi tiếng giới thiệu thuốc "chữa khỏi tiểu đường trong 7 ngày", giảm giá chỉ hôm nay.', 'k': 'ngo', 'why': 'Người nổi tiếng có thể bị giả bằng AI; thuốc chữa bách bệnh, giục mua trong ngày là dấu hiệu lừa. Hỏi bác sĩ điều trị của bạn.'},
  {'who': 'Cửa hàng ứng dụng', 'text': 'Ứng dụng tên "Gemini AI Pro Việt" của nhà phát triển lạ, đòi 199.000đ/tuần và quyền đọc tin nhắn.', 'k': 'ngo', 'why': 'Ứng dụng Gemini thật do Google LLC phát hành, bản miễn phí không đòi trả tiền tuần, không cần đọc tin nhắn. Không cài.'},
  {'who': 'Tin nhắn SMS', 'text': '"Chúc mừng! Bạn được tặng gói AI trả phí miễn phí 1 năm. Đăng nhập tài khoản Google tại link này để nhận."', 'k': 'ngo', 'why': 'Link lạ đòi đăng nhập là trang giả lấy mật khẩu. Gói của Google chỉ mua trong ứng dụng hoặc trang chính thức.'},
  {'who': 'Gọi lại để xác minh', 'text': 'Cô Huệ thấy tin lạ từ Zalo chị Thơ xin chuyển tiền. Cô gọi số chị Thơ đã lưu; chị Thơ bắt máy, nói chuyện bình thường, xác nhận đã bị chiếm Zalo và không hề xin tiền.', 'k': 'tin', 'why': 'Đây là cách xác minh đúng: gọi lại số đã lưu. Lời chị Thơ qua cuộc gọi này đáng tin; cô báo bạn bè để họ cảnh giác.'},
 ]}, 'module-7-an-toan-du-an/lua-dao-ai')

(H / 'pages-c.json').write_text(json.dumps(pages, ensure_ascii=False, indent=1), encoding='utf-8')
print(len(pages), 'pages')

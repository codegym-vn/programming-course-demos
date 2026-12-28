// Kiểm thử bộ chuyển Telex: node engine/tests/telex.test.js
var T = require('../telex.js'), fail = 0, n = 0;
function eq(inp, exp) { n++; var got = T.convert(inp); if (got.normalize('NFC') !== exp.normalize('NFC')) { fail++; console.log('SAI', JSON.stringify(inp), '->', JSON.stringify(got), 'cần', JSON.stringify(exp)); } }
// 5 câu luyện và câu trong du-lieu-chung.json
eq('Chusc muwngf nawm mowis', 'Chúc mừng năm mới');
eq('Tapj hoas Coo Dung', 'Tạp hoá Cô Dung');
eq('Phieeus nhaapj kho', 'Phiếu nhập kho');
eq('Con chaof boos', 'Con chào bố');
eq('DDuwowngf veef nhaf', 'Đường về nhà');
// bảng chữ
eq('aa aw ee oo ow uw dd', 'â ă ê ô ơ ư đ');
eq('as af ar ax aj', 'á à ả ã ạ');
eq('vuwofwn', 'vườn'); eq('vuwowfn', 'vườn'); // ví dụ trong tài liệu Microsoft
// dấu đặt đúng chỗ, tự dời khi gõ thêm
eq('hoaf', 'hoà'); eq('hofa', 'hoà'); eq('toans', 'toán'); eq('hoangf', 'hoàng');
eq('khoer', 'khoẻ'); eq('thuyr', 'thuỷ'); eq('quys', 'quý'); eq('quas', 'quá');
eq('gif', 'gì'); eq('giuwax', 'giữa'); eq('gias', 'giá');
eq('nguowif', 'người'); eq('ruowuj', 'rượu'); eq('khuyeens', 'khuyến'); eq('xoays', 'xoáy');
eq('ngoaif', 'ngoài'); eq('muoons', 'muốn'); eq('tieengs', 'tiếng'); eq('Vieetj', 'Việt');
eq('mias', 'mía'); eq('muas', 'múa'); eq('tais', 'tái'); eq('keos', 'kéo'); eq('cuwus', 'cứu');
eq('mafy tinhs', 'mày tính'); eq('mays tinhs', 'máy tính');
// dấu gõ trước hoặc sau đều được
eq('nhaajp', 'nhập'); eq('tieesng', 'tiếng');
// xoá dấu, gõ lại phím dấu
eq('asz', 'a'); eq('ass', 'as'); eq('aaa', 'aa'); eq('ddd', 'dd'); eq('uww', 'uw');
// chữ hoa
eq('VIEETJ NAM', 'VIỆT NAM'); eq('DDaf Nawngx', 'Đà Nẵng');
// w đứng riêng
eq('nhw', 'như'); eq('tw', 'tư');
// không đụng chữ không phải tiếng Việt khi không có quy tắc
eq('email@vidu.vn', 'email@vidu.vn');
eq('Hieeus', 'Hiếu'); eq('Khasnh', 'Khánh'); eq('Luwcj', 'Lực'); eq('Thafnh', 'Thành');
eq('chuyeenj', 'chuyện'); eq('yeeu', 'yêu'); eq('huwu', 'hưu');
// bảng quy tắc trên trang go-telex
[['chos','chó'],['nhaf','nhà'],['hoir','hỏi'],['ngax','ngã'],['nawngj','nặng'],['chosz','cho'],['caan','cân'],['awn','ăn'],['ddeem','đêm'],['coo','cô'],['mow','mơ'],['thuw','thư'],['nuowcs','nước'],['ddi','đi']].forEach(function(a){eq(a[0],a[1])});
// gõ chữ tiếng Anh khi đang bật tiếng Việt: lỗi hay gặp (bài 19135)
eq('password', 'păsỏd'); eq('google', 'gôgle');
console.log(n - fail + '/' + n + ' đúng');
process.exit(fail ? 1 : 0);

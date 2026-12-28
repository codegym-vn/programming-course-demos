// Du lieu chay that tren may soan (PHP 8.6.1, Laravel 13, ban gia cho 4 giay), gia su hom nay la 28/12/2026.
// Du lieu CodeGym TaskHub la gia dinh.
var DATA = {
 "sync_total": 4.040036,
 "queue_total": 0.032971,
 "worker_running": "2026-12-28 08:32:59",
 "worker_done": "2026-12-28 08:33:03",
 "worker_secs": 4,
 "sync_cmd": "curl -w \"%{time_total}\" ... POST /tasks/3/ai/summary",
 "note": "Do bang mot ban gia cho dung 4 giay (chi de do, khong co trong TaskHub).",
 "sync_out": "Tóm tắt (đồng bộ)          : 302 4.040036s",
 "queue_out": "Gợi ý (đưa vào hàng đợi)   : 302 0.032971s",
 "worker_log": [
  "  2026-12-28 08:32:59 App\\Jobs\\SuggestPriorityJob ........ RUNNING",
  "  2026-12-28 08:33:03 App\\Jobs\\SuggestPriorityJob ........ 4s DONE"
 ]
};

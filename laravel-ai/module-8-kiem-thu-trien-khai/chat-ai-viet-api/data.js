// Code va output chay that tren may soan (PHP 8.6.1, Laravel 13). Du lieu CodeGym TaskHub la gia dinh.
var DATA = {
 "messages": [
  {
   "who": "ban",
   "text": "Laravel 13, dự án TaskHub. Viết API GET /api/v1/projects/{project}/report trả JSON: tên dự án, tổng số việc, số việc đã xong, phần trăm hoàn thành, danh sách việc (id, tiêu đề, trạng thái, người phụ trách, thẻ). Đặt trong App\\Http\\Controllers\\Api\\ProjectReportController."
  },
  {
   "who": "ai",
   "text": "Đây là controller cho báo cáo tiến độ:",
   "code": "class ProjectReportController extends Controller\n{\n    /**\n     * GET /api/v1/projects/{project}/report\n     * Bao cao tien do mot du an (code do tro ly AI sinh).\n     */\n    public function show(Project $project)\n    {\n        $tasks = $project->tasks()->get();\n        $total = $tasks->count();\n        $done = $tasks->where('status.value', 'done')->count();\n\n        $items = [];\n        foreach ($tasks as $task) {\n            $items[] = [\n                'id' => $task->id,\n                'title' => $task->title,\n                'status' => $task->status->value,\n                'assignee' => $task->assignee?->name,\n                'tags' => $task->tags->pluck('name'),\n            ];\n        }\n\n        try {\n            $percent = intdiv($done, $total) * 100;\n        } catch (\\Throwable $e) {\n            // bo qua loi\n        }\n\n        return response()->json([\n            'project' => $project->name,\n            'total' => $total,\n            'done' => $done,\n            'percent' => $percent ?? 0,\n            'tasks' => $items,\n        ], options: JSON_UNESCAPED_UNICODE);\n    }\n}",
   "lang": "php"
  },
  {
   "who": "ban",
   "text": "Trước khi nhận, mình viết 3 test theo đúng yêu cầu nghiệp vụ: chủ dự án thấy 25% (dự án 1 có 1/4 việc xong), người chỉ được giao việc bị 403, và không quá 6 câu SQL.",
   "code": "class ProjectReportTest extends TestCase\n{\n    use RefreshDatabase;\n\n    protected $seed = true;\n\n    public function test_owner_sees_correct_percent(): void\n    {\n        Sanctum::actingAs(User::find(2)); // An, chu du an 1\n\n        $this->getJson('/api/v1/projects/1/report')\n            ->assertOk()\n            ->assertJsonPath('total', 4)\n            ->assertJsonPath('done', 1)\n            ->assertJsonPath('percent', 25);\n    }\n\n    public function test_assignee_cannot_view_report(): void\n    {\n        Sanctum::actingAs(User::find(4)); // Cuong, chi duoc giao #2\n\n        $this->getJson('/api/v1/projects/1/report')\n            ->assertForbidden();\n    }\n\n    public function test_report_has_no_n_plus_one(): void\n    {\n        Sanctum::actingAs(User::find(2));\n        DB::enableQueryLog();\n\n        $this->getJson('/api/v1/projects/1/report')->assertOk();\n\n        $this->assertLessThanOrEqual(6, count(DB::getQueryLog()));\n    }\n}",
   "lang": "php"
  },
  {
   "who": "run",
   "text": "php artisan test --filter=ProjectReportTest",
   "out": "   FAIL  Tests\\Feature\\ProjectReportTest\n  ⨯ owner sees correct percent                                           0.19s\n  ⨯ assignee cannot view report                                          0.01s\n  ⨯ report has no n plus one                                             0.01s\n  ────────────────────────────────────────────────────────────────────────────\n   FAILED  Tests\\Feature\\ProjectReportTest > owner sees correct percent\n  Failed asserting that 0 is identical to 25.\n  at tests/Feature/ProjectReportTest.php:25\n  ➜  25▕             ->assertJsonPath('percent', 25);\n  ────────────────────────────────────────────────────────────────────────────\n   FAILED  Tests\\Feature\\ProjectReportTest > assignee cannot view report\n  Expected response status code [403] but received 200.\nFailed asserting that 200 is identical to 403.\n  at tests/Feature/ProjectReportTest.php:33\n  ➜  33▕             ->assertForbidden();\n  ────────────────────────────────────────────────────────────────────────────\n   FAILED  Tests\\Feature\\ProjectReportTest > report has no n plus one\n  Failed asserting that 9 is equal to 6 or is less than 6.\n  at tests/Feature/ProjectReportTest.php:43\n  ➜  43▕         $this->assertLessThanOrEqual(6, count(DB::getQueryLog()));\n  Tests:    3 failed (8 assertions)\n  Duration: 0.38s"
  },
  {
   "who": "mai",
   "text": "Chị Mai (review): ba lỗi, đúng như test báo.\n1. Không có authorize: Cường chỉ được giao #2 mà xem được báo cáo cả dự án.\n2. intdiv(1, 4) = 0, nên phần trăm luôn 0 tới khi xong hết. try/catch rỗng còn giấu lỗi chia cho 0.\n3. $task->assignee và $task->tags trong vòng lặp: N+1, 9 câu SQL cho 4 việc."
  },
  {
   "who": "ban",
   "text": "Sửa ProjectReportController: (1) authorize('update', $project), chỉ chủ dự án và admin xem báo cáo; (2) eager load assignee và tags; (3) phần trăm = round(done * 100 / total), trả 0 khi total = 0, bỏ try/catch. Giữ nguyên khuôn JSON. Chạy được 3 test trong tests/Feature/ProjectReportTest.php."
  },
  {
   "who": "ai",
   "text": "Bản đã sửa:",
   "code": "class ProjectReportController extends Controller\n{\n    /** GET /api/v1/projects/{project}/report */\n    public function show(Project $project)\n    {\n        $this->authorize('update', $project); // chu du an, admin\n\n        $tasks = $project->tasks()\n            ->with(['assignee', 'tags'])\n            ->orderBy('id')\n            ->get();\n        $total = $tasks->count();\n        $done = $tasks->where('status', TaskStatus::Done)->count();\n\n        return response()->json([\n            'project' => $project->name,\n            'total' => $total,\n            'done' => $done,\n            'percent' => $total > 0\n                ? (int) round($done * 100 / $total)\n                : 0,\n            'tasks' => $tasks->map(fn (Task $task) => [\n                'id' => $task->id,\n                'title' => $task->title,\n                'status' => $task->status->value,\n                'assignee' => $task->assignee?->name,\n                'tags' => $task->tags->pluck('name'),\n            ]),\n        ], options: JSON_UNESCAPED_UNICODE);\n    }\n}",
   "lang": "php"
  },
  {
   "who": "run",
   "text": "php artisan test --filter=ProjectReportTest",
   "out": "   PASS  Tests\\Feature\\ProjectReportTest\n  ✓ owner sees correct percent                                           0.18s\n  ✓ assignee cannot view report                                          0.05s\n  ✓ report has no n plus one                                             0.10s\n\n  Tests:    3 passed (8 assertions)\n  Duration: 0.43s"
  },
  {
   "who": "ban",
   "text": "Đọc lại diff từng dòng: có authorize, có with(), không còn try/catch, không có khoá hay .env. Số câu SQL giảm từ 9 xuống 4. Nhận code."
  }
 ]
};

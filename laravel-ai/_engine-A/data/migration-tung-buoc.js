// Output that cua cac lenh migrate tren TaskHub (Laravel 13.49, PHP 8.6.1, SQLite).
// tables: danh sach bang trong database.sqlite ngay sau lenh (doc bang sqlite3).
// Buoc cuoi: so dong dem bang tinker sau migrate:fresh --seed.
var DATA = [
 {
  "cmd": "php artisan migrate:status",
  "out": [
   " Migration name .. Batch / Status",
   " 0001_01_01_000000_create_users_table .. [1] Ran",
   " 0001_01_01_000001_create_cache_table .. [1] Ran",
   " 0001_01_01_000002_create_jobs_table .. [1] Ran",
   " 2026_12_28_145735_create_projects_table .. Pending",
   " 2026_12_28_145736_create_tasks_table .. Pending",
   " 2026_12_28_145737_create_tags_table .. Pending",
   " 2026_12_28_145738_create_task_tag_table .. Pending"
  ],
  "tables": [
   "cache",
   "cache_locks",
   "failed_jobs",
   "job_batches",
   "jobs",
   "migrations",
   "password_reset_tokens",
   "sessions",
   "users"
  ]
 },
 {
  "cmd": "php artisan migrate",
  "out": [
   " INFO Running migrations.",
   "",
   " 2026_12_28_145735_create_projects_table .. 4.04ms DONE",
   " 2026_12_28_145736_create_tasks_table .. 6.12ms DONE",
   " 2026_12_28_145737_create_tags_table .. 0.94ms DONE",
   " 2026_12_28_145738_create_task_tag_table .. 0.73ms DONE"
  ],
  "tables": [
   "cache",
   "cache_locks",
   "failed_jobs",
   "job_batches",
   "jobs",
   "migrations",
   "password_reset_tokens",
   "projects",
   "sessions",
   "tags",
   "task_tag",
   "tasks",
   "users"
  ]
 },
 {
  "cmd": "php artisan migrate:status",
  "out": [
   " Migration name .. Batch / Status",
   " 0001_01_01_000000_create_users_table .. [1] Ran",
   " 0001_01_01_000001_create_cache_table .. [1] Ran",
   " 0001_01_01_000002_create_jobs_table .. [1] Ran",
   " 2026_12_28_145735_create_projects_table .. [2] Ran",
   " 2026_12_28_145736_create_tasks_table .. [2] Ran",
   " 2026_12_28_145737_create_tags_table .. [2] Ran",
   " 2026_12_28_145738_create_task_tag_table .. [2] Ran"
  ],
  "tables": [
   "cache",
   "cache_locks",
   "failed_jobs",
   "job_batches",
   "jobs",
   "migrations",
   "password_reset_tokens",
   "projects",
   "sessions",
   "tags",
   "task_tag",
   "tasks",
   "users"
  ]
 },
 {
  "cmd": "php artisan migrate:rollback",
  "out": [
   " INFO Rolling back migrations.",
   "",
   " 2026_12_28_145738_create_task_tag_table .. 3.29ms DONE",
   " 2026_12_28_145737_create_tags_table .. 1.18ms DONE",
   " 2026_12_28_145736_create_tasks_table .. 1.68ms DONE",
   " 2026_12_28_145735_create_projects_table .. 0.59ms DONE"
  ],
  "tables": [
   "cache",
   "cache_locks",
   "failed_jobs",
   "job_batches",
   "jobs",
   "migrations",
   "password_reset_tokens",
   "sessions",
   "users"
  ]
 },
 {
  "cmd": "php artisan migrate:status",
  "out": [
   " Migration name .. Batch / Status",
   " 0001_01_01_000000_create_users_table .. [1] Ran",
   " 0001_01_01_000001_create_cache_table .. [1] Ran",
   " 0001_01_01_000002_create_jobs_table .. [1] Ran",
   " 2026_12_28_145735_create_projects_table .. Pending",
   " 2026_12_28_145736_create_tasks_table .. Pending",
   " 2026_12_28_145737_create_tags_table .. Pending",
   " 2026_12_28_145738_create_task_tag_table .. Pending"
  ],
  "tables": [
   "cache",
   "cache_locks",
   "failed_jobs",
   "job_batches",
   "jobs",
   "migrations",
   "password_reset_tokens",
   "sessions",
   "users"
  ]
 },
 {
  "cmd": "php artisan migrate",
  "out": [
   " INFO Running migrations.",
   "",
   " 2026_12_28_145735_create_projects_table .. 2.84ms DONE",
   " 2026_12_28_145736_create_tasks_table .. 2.74ms DONE",
   " 2026_12_28_145737_create_tags_table .. 1.21ms DONE",
   " 2026_12_28_145738_create_task_tag_table .. 0.79ms DONE"
  ],
  "tables": [
   "cache",
   "cache_locks",
   "failed_jobs",
   "job_batches",
   "jobs",
   "migrations",
   "password_reset_tokens",
   "projects",
   "sessions",
   "tags",
   "task_tag",
   "tasks",
   "users"
  ]
 },
 {
  "cmd": "php artisan migrate:fresh",
  "out": [
   " Dropping all tables .. 4.97ms DONE",
   "",
   " INFO Preparing database.",
   "",
   " Creating migration table .. 2.38ms DONE",
   "",
   " INFO Running migrations.",
   "",
   " 0001_01_01_000000_create_users_table .. 3.19ms DONE",
   " 0001_01_01_000001_create_cache_table .. 1.96ms DONE",
   " 0001_01_01_000002_create_jobs_table .. 2.88ms DONE",
   " 2026_12_28_145735_create_projects_table .. 0.52ms DONE",
   " 2026_12_28_145736_create_tasks_table .. 2.52ms DONE",
   " 2026_12_28_145737_create_tags_table .. 0.92ms DONE",
   " 2026_12_28_145738_create_task_tag_table .. 0.53ms DONE"
  ],
  "tables": [
   "cache",
   "cache_locks",
   "failed_jobs",
   "job_batches",
   "jobs",
   "migrations",
   "password_reset_tokens",
   "projects",
   "sessions",
   "tags",
   "task_tag",
   "tasks",
   "users"
  ]
 },
 {
  "cmd": "php artisan migrate:fresh --seed",
  "out": [
   " Dropping all tables .. 5.39ms DONE",
   "",
   " INFO Preparing database.",
   "",
   " Creating migration table .. 2.78ms DONE",
   "",
   " INFO Running migrations.",
   "",
   " 0001_01_01_000000_create_users_table .. 4.20ms DONE",
   " 0001_01_01_000001_create_cache_table .. 1.74ms DONE",
   " 0001_01_01_000002_create_jobs_table .. 2.82ms DONE",
   " 2026_12_28_145735_create_projects_table .. 0.71ms DONE",
   " 2026_12_28_145736_create_tasks_table .. 4.97ms DONE",
   " 2026_12_28_145737_create_tags_table .. 1.14ms DONE",
   " 2026_12_28_145738_create_task_tag_table .. 0.78ms DONE",
   "",
   " INFO Seeding database.",
   "",
   " Database\\Seeders\\UserSeeder .. RUNNING",
   " Database\\Seeders\\UserSeeder .. 1,150 ms DONE",
   "",
   " Database\\Seeders\\TaskHubSeeder .. RUNNING",
   " Database\\Seeders\\TaskHubSeeder .. 24 ms DONE"
  ],
  "tables": [
   "cache",
   "cache_locks",
   "failed_jobs",
   "job_batches",
   "jobs",
   "migrations",
   "password_reset_tokens",
   "projects",
   "sessions",
   "tags",
   "task_tag",
   "tasks",
   "users"
  ],
  "rows": {
   "users": 4,
   "projects": 3,
   "tags": 4,
   "tasks": 12,
   "task_tag": 16
  }
 }
];

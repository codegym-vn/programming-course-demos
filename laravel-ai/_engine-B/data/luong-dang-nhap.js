var STEPS = [
{
"n": 1,
"method": "GET",
"path": "/tasks",
"body": null,
"desc": "Khách chưa đăng nhập mở trang Công việc.",
"status": "HTTP/1.1 302 Found",
"location": "http://127.0.0.1:8000/login",
"cookies": [
"XSRF-TOKEN=eyJpdiI6ImZrVUhFUUhoS1E0…",
"laravel-session=eyJpdiI6InNHdmdvSUJiTnYw…"
],
"sessions": [
[
"8i0JHxoI2Q2EPj561DSoqnmLaJeIWsJKuaOxipM1",
"NULL"
]
],
"log": "local.INFO: GET tasks -> 302 (4 ms)",
"page": [
"Redirecting to http://127.0.0.1:8000/login"
]
},
{
"n": 2,
"method": "GET",
"path": "/login",
"body": null,
"desc": "Trình duyệt đi theo Location tới trang đăng nhập.",
"status": "HTTP/1.1 200 OK",
"location": null,
"cookies": [
"XSRF-TOKEN=eyJpdiI6ImdGNGsrOUgzR3lk…",
"laravel-session=eyJpdiI6IkthN08xKzdCT2FK…"
],
"sessions": [
[
"8i0JHxoI2Q2EPj561DSoqnmLaJeIWsJKuaOxipM1",
"NULL"
]
],
"log": "local.INFO: GET login -> 200 (3 ms)",
"page": [
"Đăng nhập · CodeGym TaskHub"
]
},
{
"n": 3,
"method": "POST",
"path": "/login",
"body": "_token=…&email=an@example.com&password=sai123",
"desc": "Gửi form với mật khẩu sai.",
"status": "HTTP/1.1 302 Found",
"location": "http://127.0.0.1:8000/login",
"cookies": [
"XSRF-TOKEN=eyJpdiI6InlyT3VKayt0cmhv…",
"laravel-session=eyJpdiI6IlQxaGRhWlhzUTFY…"
],
"sessions": [
[
"8i0JHxoI2Q2EPj561DSoqnmLaJeIWsJKuaOxipM1",
"NULL"
]
],
"log": "local.INFO: POST login -> 302 (273 ms)",
"page": [
"Redirecting to http://127.0.0.1:8000/login"
]
},
{
"n": 4,
"method": "GET",
"path": "/login",
"body": null,
"desc": "Quay lại form, đọc lỗi từ session (flash).",
"status": "HTTP/1.1 200 OK",
"location": null,
"cookies": [
"XSRF-TOKEN=eyJpdiI6ImtYRzhYWmRNL0g2…",
"laravel-session=eyJpdiI6IlpFQUt4RFR1aWhF…"
],
"sessions": [
[
"8i0JHxoI2Q2EPj561DSoqnmLaJeIWsJKuaOxipM1",
"NULL"
]
],
"log": "local.INFO: GET login -> 200 (2 ms)",
"page": [
"Đăng nhập · CodeGym TaskHub",
"Email hoặc mật khẩu không đúng."
]
},
{
"n": 5,
"method": "POST",
"path": "/login",
"body": "_token=…&email=an@example.com&password=Task@2026",
"desc": "Gửi form với mật khẩu đúng.",
"status": "HTTP/1.1 302 Found",
"location": "http://127.0.0.1:8000/tasks",
"cookies": [
"XSRF-TOKEN=eyJpdiI6Im43elppVWczYTVa…",
"laravel-session=eyJpdiI6IklWM0VJUVdwRyt0…"
],
"sessions": [
[
"1h1rAg84xNXXs5xIznaRi9vumh9aw58oSTLR0EaG",
"2"
]
],
"log": "local.INFO: POST login -> 302 (256 ms)",
"page": [
"Redirecting to http://127.0.0.1:8000/tasks"
]
},
{
"n": 6,
"method": "GET",
"path": "/tasks",
"body": null,
"desc": "Trình duyệt đi theo Location, mang cookie phiên mới.",
"status": "HTTP/1.1 200 OK",
"location": null,
"cookies": [
"XSRF-TOKEN=eyJpdiI6IkV3MC8xOVJ4OC9J…",
"laravel-session=eyJpdiI6IlMrZDZja1IrRWFK…"
],
"sessions": [
[
"1h1rAg84xNXXs5xIznaRi9vumh9aw58oSTLR0EaG",
"2"
]
],
"log": "local.INFO: GET tasks -> 200 (5 ms)",
"page": [
"Công việc · CodeGym TaskHub",
"Tìm thấy 9 công việc"
]
},
{
"n": 7,
"method": "POST",
"path": "/logout",
"body": "_token=…",
"desc": "Bấm Đăng xuất.",
"status": "HTTP/1.1 302 Found",
"location": "http://127.0.0.1:8000/login",
"cookies": [
"XSRF-TOKEN=eyJpdiI6ImowSWVBcjNtaXlt…",
"laravel-session=eyJpdiI6Ik1GcU56VkpaeFcr…"
],
"sessions": [
[
"vPuJzF7nFpK5B1LFehVwDbF9NBsgIsUpeJ7ESA83",
"NULL"
]
],
"log": "local.INFO: POST logout -> 302 (3 ms)",
"page": [
"Redirecting to http://127.0.0.1:8000/login"
]
},
{
"n": 8,
"method": "GET",
"path": "/tasks",
"body": null,
"desc": "Mở lại trang Công việc sau khi đăng xuất.",
"status": "HTTP/1.1 302 Found",
"location": "http://127.0.0.1:8000/login",
"cookies": [
"XSRF-TOKEN=eyJpdiI6InNZWFFqR3NTK1FR…",
"laravel-session=eyJpdiI6InhhbTdZdkRSVm9P…"
],
"sessions": [
[
"vPuJzF7nFpK5B1LFehVwDbF9NBsgIsUpeJ7ESA83",
"NULL"
]
],
"log": "local.INFO: GET tasks -> 302 (2 ms)",
"page": [
"Redirecting to http://127.0.0.1:8000/login"
]
},
{
"n": 9,
"method": "POST",
"path": "/login",
"body": "_token=(token cũ trước khi đăng xuất)&email=an@example.com&password=Task@2026",
"desc": "Gửi lại form bằng token CSRF cũ.",
"status": "HTTP/1.1 419 unknown status",
"location": null,
"cookies": [
"laravel-session=eyJpdiI6IlMwN0J3N0dXZld2…"
],
"sessions": [
[
"vPuJzF7nFpK5B1LFehVwDbF9NBsgIsUpeJ7ESA83",
"NULL"
]
],
"log": "local.INFO: POST login -> 419 (4 ms)",
"page": [
"Page Expired"
]
}
];
var HASH = "$2y$12$MQiAcf2W1AaTBk85VWUiJOSYrlHs0D6DN74HnFr6pbAYvGXdaQ4P6";

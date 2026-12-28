// Chay that: Laravel 13.49, PHP 8.6.1, SQLite, du lieu mau TaskHub (12 cong viec).
var DATA = {
    "lazy": {
        "steps": [
            {
                "line": null,
                "sql": [
                    "select * from \"tasks\""
                ]
            },
            {
                "line": "#1 Website tuyển sinh 2027 | Trần Thị Bình",
                "sql": [
                    "select * from \"projects\" where \"projects\".\"id\" = 1 limit 1",
                    "select * from \"users\" where \"users\".\"id\" = 3 limit 1"
                ]
            },
            {
                "line": "#2 Website tuyển sinh 2027 | Lê Hoàng Cường",
                "sql": [
                    "select * from \"projects\" where \"projects\".\"id\" = 1 limit 1",
                    "select * from \"users\" where \"users\".\"id\" = 4 limit 1"
                ]
            },
            {
                "line": "#3 Website tuyển sinh 2027 | Nguyễn Văn An",
                "sql": [
                    "select * from \"projects\" where \"projects\".\"id\" = 1 limit 1",
                    "select * from \"users\" where \"users\".\"id\" = 2 limit 1"
                ]
            },
            {
                "line": "#4 Website tuyển sinh 2027 | chưa giao",
                "sql": [
                    "select * from \"projects\" where \"projects\".\"id\" = 1 limit 1"
                ]
            },
            {
                "line": "#5 App học từ vựng | Trần Thị Bình",
                "sql": [
                    "select * from \"projects\" where \"projects\".\"id\" = 2 limit 1",
                    "select * from \"users\" where \"users\".\"id\" = 3 limit 1"
                ]
            },
            {
                "line": "#6 App học từ vựng | Nguyễn Văn An",
                "sql": [
                    "select * from \"projects\" where \"projects\".\"id\" = 2 limit 1",
                    "select * from \"users\" where \"users\".\"id\" = 2 limit 1"
                ]
            },
            {
                "line": "#7 App học từ vựng | Trần Thị Bình",
                "sql": [
                    "select * from \"projects\" where \"projects\".\"id\" = 2 limit 1",
                    "select * from \"users\" where \"users\".\"id\" = 3 limit 1"
                ]
            },
            {
                "line": "#8 App học từ vựng | Lê Hoàng Cường",
                "sql": [
                    "select * from \"projects\" where \"projects\".\"id\" = 2 limit 1",
                    "select * from \"users\" where \"users\".\"id\" = 4 limit 1"
                ]
            },
            {
                "line": "#9 Chuyển đổi số phòng kế toán | Lê Hoàng Cường",
                "sql": [
                    "select * from \"projects\" where \"projects\".\"id\" = 3 limit 1",
                    "select * from \"users\" where \"users\".\"id\" = 4 limit 1"
                ]
            },
            {
                "line": "#10 Chuyển đổi số phòng kế toán | Nguyễn Văn An",
                "sql": [
                    "select * from \"projects\" where \"projects\".\"id\" = 3 limit 1",
                    "select * from \"users\" where \"users\".\"id\" = 2 limit 1"
                ]
            },
            {
                "line": "#11 Chuyển đổi số phòng kế toán | Trần Thị Bình",
                "sql": [
                    "select * from \"projects\" where \"projects\".\"id\" = 3 limit 1",
                    "select * from \"users\" where \"users\".\"id\" = 3 limit 1"
                ]
            },
            {
                "line": "#12 Chuyển đổi số phòng kế toán | chưa giao",
                "sql": [
                    "select * from \"projects\" where \"projects\".\"id\" = 3 limit 1"
                ]
            }
        ],
        "total": 23
    },
    "with": {
        "steps": [
            {
                "line": null,
                "sql": [
                    "select * from \"tasks\"",
                    "select * from \"projects\" where \"projects\".\"id\" in (1, 2, 3)",
                    "select * from \"users\" where \"users\".\"id\" in (2, 3, 4)"
                ]
            },
            {
                "line": "#1 Website tuyển sinh 2027 | Trần Thị Bình",
                "sql": []
            },
            {
                "line": "#2 Website tuyển sinh 2027 | Lê Hoàng Cường",
                "sql": []
            },
            {
                "line": "#3 Website tuyển sinh 2027 | Nguyễn Văn An",
                "sql": []
            },
            {
                "line": "#4 Website tuyển sinh 2027 | chưa giao",
                "sql": []
            },
            {
                "line": "#5 App học từ vựng | Trần Thị Bình",
                "sql": []
            },
            {
                "line": "#6 App học từ vựng | Nguyễn Văn An",
                "sql": []
            },
            {
                "line": "#7 App học từ vựng | Trần Thị Bình",
                "sql": []
            },
            {
                "line": "#8 App học từ vựng | Lê Hoàng Cường",
                "sql": []
            },
            {
                "line": "#9 Chuyển đổi số phòng kế toán | Lê Hoàng Cường",
                "sql": []
            },
            {
                "line": "#10 Chuyển đổi số phòng kế toán | Nguyễn Văn An",
                "sql": []
            },
            {
                "line": "#11 Chuyển đổi số phòng kế toán | Trần Thị Bình",
                "sql": []
            },
            {
                "line": "#12 Chuyển đổi số phòng kế toán | chưa giao",
                "sql": []
            }
        ],
        "total": 3
    }
};

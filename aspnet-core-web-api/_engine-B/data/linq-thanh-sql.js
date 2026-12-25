// SQL that do EF Core 10.0.16 sinh ra (ToQueryString va log) tren MartDbContext; ket qua chay cau SQL do bang sqlite3 tren du lieu mau 12 san pham
var DATA = {
 "queries": [
  {
   "key": "Q1",
   "title": "Where + OrderBy",
   "linq": [
    "db.Products",
    "    .Where(p => p.CategoryId == 2 && p.Stock > 0)",
    "    .OrderBy(p => p.Price)"
   ],
   "sql": "SELECT \"p\".\"Id\", \"p\".\"CategoryId\", \"p\".\"CostPrice\", \"p\".\"IsActive\", \"p\".\"Name\", \"p\".\"Price\", \"p\".\"Sku\", \"p\".\"Stock\"\nFROM \"Products\" AS \"p\"\nWHERE \"p\".\"CategoryId\" = 2 AND \"p\".\"Stock\" > 0\nORDER BY \"p\".\"Price\"",
   "params": {},
   "cols": [
    "Id",
    "CategoryId",
    "CostPrice",
    "IsActive",
    "Name",
    "Price",
    "Sku",
    "Stock"
   ],
   "rows": [
    [
     "6",
     "2",
     "70000",
     "1",
     "Trà ô long 200g",
     "120000",
     "TP-002",
     "35"
    ],
    [
     "5",
     "2",
     "95000",
     "1",
     "Cà phê rang xay 500g",
     "165000",
     "TP-001",
     "60"
    ],
    [
     "7",
     "2",
     "150000",
     "1",
     "Hạt điều rang muối 500g",
     "210000",
     "TP-003",
     "18"
    ],
    [
     "8",
     "2",
     "160000",
     "1",
     "Mật ong rừng 500ml",
     "250000",
     "TP-004",
     "5"
    ]
   ]
  },
  {
   "key": "Q2",
   "title": "Select chi lay 2 cot",
   "linq": [
    "db.Products",
    "    .Where(p => p.Price >= 200000)",
    "    .Select(p => new { p.Sku, p.Name })"
   ],
   "sql": "SELECT \"p\".\"Sku\", \"p\".\"Name\"\nFROM \"Products\" AS \"p\"\nWHERE \"p\".\"Price\" >= 200000",
   "params": {},
   "cols": [
    "Sku",
    "Name"
   ],
   "rows": [
    [
     "GD-002",
     "Nồi chiên không dầu 5L"
    ],
    [
     "GD-003",
     "Bộ dao inox 5 món"
    ],
    [
     "TP-003",
     "Hạt điều rang muối 500g"
    ],
    [
     "TP-004",
     "Mật ong rừng 500ml"
    ],
    [
     "VP-004",
     "Đèn bàn LED chống cận"
    ]
   ]
  },
  {
   "key": "Q3",
   "title": "Contains + OrderByDescending + Take",
   "linq": [
    "db.Products",
    "    .Where(p => p.Name.Contains(\"500\"))",
    "    .OrderByDescending(p => p.Price)",
    "    .Take(3)"
   ],
   "sql": "SELECT \"p\".\"Id\", \"p\".\"CategoryId\", \"p\".\"CostPrice\", \"p\".\"IsActive\", \"p\".\"Name\", \"p\".\"Price\", \"p\".\"Sku\", \"p\".\"Stock\"\nFROM \"Products\" AS \"p\"\nWHERE instr(\"p\".\"Name\", '500') > 0\nORDER BY \"p\".\"Price\" DESC\nLIMIT @p",
   "params": {
    "@p": "3"
   },
   "cols": [
    "Id",
    "CategoryId",
    "CostPrice",
    "IsActive",
    "Name",
    "Price",
    "Sku",
    "Stock"
   ],
   "rows": [
    [
     "8",
     "2",
     "160000",
     "1",
     "Mật ong rừng 500ml",
     "250000",
     "TP-004",
     "5"
    ],
    [
     "7",
     "2",
     "150000",
     "1",
     "Hạt điều rang muối 500g",
     "210000",
     "TP-003",
     "18"
    ],
    [
     "1",
     "1",
     "110000",
     "1",
     "Bình giữ nhiệt 500ml",
     "189000",
     "GD-001",
     "40"
    ]
   ]
  },
  {
   "key": "Q4",
   "title": "Count theo danh muc",
   "linq": [
    "db.Products",
    "    .GroupBy(p => p.CategoryId)",
    "    .Select(g => new { CategoryId = g.Key,",
    "        SoLuong = g.Count() })"
   ],
   "sql": "SELECT \"p\".\"CategoryId\", COUNT(*) AS \"SoLuong\"\nFROM \"Products\" AS \"p\"\nGROUP BY \"p\".\"CategoryId\"",
   "params": {},
   "cols": [
    "CategoryId",
    "SoLuong"
   ],
   "rows": [
    [
     "1",
     "4"
    ],
    [
     "2",
     "4"
    ],
    [
     "3",
     "4"
    ]
   ]
  },
  {
   "key": "Q5",
   "title": "Skip + Take",
   "linq": [
    "db.Products",
    "    .OrderBy(p => p.Id).Skip(5).Take(5)"
   ],
   "sql": "SELECT \"p\".\"Id\", \"p\".\"CategoryId\", \"p\".\"CostPrice\", \"p\".\"IsActive\", \"p\".\"Name\", \"p\".\"Price\", \"p\".\"Sku\", \"p\".\"Stock\"\nFROM \"Products\" AS \"p\"\nORDER BY \"p\".\"Id\"\nLIMIT @p OFFSET @p",
   "params": {
    "@p": "5"
   },
   "cols": [
    "Id",
    "CategoryId",
    "CostPrice",
    "IsActive",
    "Name",
    "Price",
    "Sku",
    "Stock"
   ],
   "rows": [
    [
     "6",
     "2",
     "70000",
     "1",
     "Trà ô long 200g",
     "120000",
     "TP-002",
     "35"
    ],
    [
     "7",
     "2",
     "150000",
     "1",
     "Hạt điều rang muối 500g",
     "210000",
     "TP-003",
     "18"
    ],
    [
     "8",
     "2",
     "160000",
     "1",
     "Mật ong rừng 500ml",
     "250000",
     "TP-004",
     "5"
    ],
    [
     "9",
     "3",
     "30000",
     "1",
     "Bút bi CodeGym (hộp 20 cây)",
     "60000",
     "VP-001",
     "100"
    ],
    [
     "10",
     "3",
     "40000",
     "1",
     "Sổ tay A5 bìa da",
     "85000",
     "VP-002",
     "50"
    ]
   ]
  },
  {
   "key": "Q6",
   "title": "Sum gia tri ton kho",
   "linq": [
    "db.Products",
    "    .Where(p => p.IsActive)",
    "    .GroupBy(p => p.CategoryId)",
    "    .Select(g => new { CategoryId = g.Key,",
    "        GiaTriTon = g.Sum(p => p.Price * p.Stock) })"
   ],
   "sql": "SELECT \"p\".\"CategoryId\", COALESCE(SUM(\"p\".\"Price\" * CAST(\"p\".\"Stock\" AS INTEGER)), 0) AS \"GiaTriTon\"\nFROM \"Products\" AS \"p\"\nWHERE \"p\".\"IsActive\"\nGROUP BY \"p\".\"CategoryId\"",
   "params": {},
   "cols": [
    "CategoryId",
    "GiaTriTon"
   ],
   "rows": [
    [
     "1",
     "34415000"
    ],
    [
     "2",
     "19130000"
    ],
    [
     "3",
     "20030000"
    ]
   ]
  },
  {
   "key": "E1",
   "title": "IQueryable: loc o database",
   "linq": [
    "await db.Products",
    "    .Where(p => p.Stock == 0)",
    "    .ToListAsync();"
   ],
   "sql": "SELECT \"p\".\"Id\", \"p\".\"CategoryId\", \"p\".\"CostPrice\", \"p\".\"IsActive\", \"p\".\"Name\", \"p\".\"Price\", \"p\".\"Sku\", \"p\".\"Stock\"\nFROM \"Products\" AS \"p\"\nWHERE \"p\".\"Stock\" = 0",
   "params": {},
   "cols": [],
   "rows": [],
   "sqlRows": 1,
   "result": 1
  },
  {
   "key": "E2",
   "title": "ToList truoc Where: loc trong RAM",
   "linq": [
    "db.Products.ToList()",
    "    .Where(p => p.Stock == 0)",
    "    .ToList();"
   ],
   "sql": "SELECT \"p\".\"Id\", \"p\".\"CategoryId\", \"p\".\"CostPrice\", \"p\".\"IsActive\", \"p\".\"Name\", \"p\".\"Price\", \"p\".\"Sku\", \"p\".\"Stock\"\nFROM \"Products\" AS \"p\"",
   "params": {},
   "cols": [],
   "rows": [],
   "sqlRows": 12,
   "result": 1
  },
  {
   "key": "E3",
   "title": "AsEnumerable truoc Where",
   "linq": [
    "IEnumerable<Product> all = db.Products;",
    "all.Where(p => p.Stock == 0)",
    "    .ToList();"
   ],
   "sql": "SELECT \"p\".\"Id\", \"p\".\"CategoryId\", \"p\".\"CostPrice\", \"p\".\"IsActive\", \"p\".\"Name\", \"p\".\"Price\", \"p\".\"Sku\", \"p\".\"Stock\"\nFROM \"Products\" AS \"p\"",
   "params": {},
   "cols": [],
   "rows": [],
   "sqlRows": 12,
   "result": 1
  }
 ],
 "untranslatable": "The LINQ expression 'DbSet<Product>()\n    .Where(p => PriceRules.IsCheap(p))' could not be translated. Either rewrite the query in a form that can be translated, or switch to client evaluation explicitly by inserting a call to 'AsEnumerable', 'AsAsyncEnumerable', 'ToList', or 'ToListAsync'. See https://go.microsoft.com/fwlink/?linkid=2101038 for more information."
};

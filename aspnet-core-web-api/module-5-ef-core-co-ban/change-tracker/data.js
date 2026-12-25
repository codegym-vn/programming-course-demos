// ChangeTracker.DebugView.LongView that sau tung thao tac (EF Core 10.0.16, SQLite, du an CodeGymMart.Api Module 5)
var DATA = [
 {
  "name": "start",
  "sql": [],
  "out": [],
  "entities": []
 },
 {
  "name": "find1",
  "sql": [
   "SELECT \"p\".\"Id\", \"p\".\"CategoryId\", \"p\".\"CostPrice\", \"p\".\"IsActive\", \"p\".\"Name\", \"p\".\"Price\", \"p\".\"Sku\", \"p\".\"Stock\"\nFROM \"Products\" AS \"p\"\nWHERE \"p\".\"Id\" = @p\nLIMIT 1"
  ],
  "out": [],
  "entities": [
   {
    "id": 1,
    "state": "Unchanged",
    "props": [
     "Id: 1 PK",
     "CategoryId: 1 FK",
     "CostPrice: 110000",
     "IsActive: 'True'",
     "Name: 'Bình giữ nhiệt 500ml'",
     "Price: 189000",
     "Sku: 'GD-001'",
     "Stock: 40"
    ]
   }
  ]
 },
 {
  "name": "price",
  "sql": [],
  "out": [],
  "entities": [
   {
    "id": 1,
    "state": "Modified",
    "props": [
     "Id: 1 PK",
     "CategoryId: 1 FK",
     "CostPrice: 110000",
     "IsActive: 'True'",
     "Name: 'Bình giữ nhiệt 500ml'",
     "Price: 199000 Modified Originally 189000",
     "Sku: 'GD-001'",
     "Stock: 40"
    ]
   }
  ]
 },
 {
  "name": "find4",
  "sql": [
   "SELECT \"p\".\"Id\", \"p\".\"CategoryId\", \"p\".\"CostPrice\", \"p\".\"IsActive\", \"p\".\"Name\", \"p\".\"Price\", \"p\".\"Sku\", \"p\".\"Stock\"\nFROM \"Products\" AS \"p\"\nWHERE \"p\".\"Id\" = @p\nLIMIT 1"
  ],
  "out": [],
  "entities": [
   {
    "id": 1,
    "state": "Modified",
    "props": [
     "Id: 1 PK",
     "CategoryId: 1 FK",
     "CostPrice: 110000",
     "IsActive: 'True'",
     "Name: 'Bình giữ nhiệt 500ml'",
     "Price: 199000 Modified Originally 189000",
     "Sku: 'GD-001'",
     "Stock: 40"
    ]
   },
   {
    "id": 4,
    "state": "Unchanged",
    "props": [
     "Id: 4 PK",
     "CategoryId: 1 FK",
     "CostPrice: 80000",
     "IsActive: 'True'",
     "Name: 'Hộp cơm thuỷ tinh 3 ngăn'",
     "Price: 149000",
     "Sku: 'GD-004'",
     "Stock: 0"
    ]
   }
  ]
 },
 {
  "name": "remove4",
  "sql": [],
  "out": [],
  "entities": [
   {
    "id": 1,
    "state": "Modified",
    "props": [
     "Id: 1 PK",
     "CategoryId: 1 FK",
     "CostPrice: 110000",
     "IsActive: 'True'",
     "Name: 'Bình giữ nhiệt 500ml'",
     "Price: 199000 Modified Originally 189000",
     "Sku: 'GD-001'",
     "Stock: 40"
    ]
   },
   {
    "id": 4,
    "state": "Deleted",
    "props": [
     "Id: 4 PK",
     "CategoryId: 1 FK",
     "CostPrice: 80000",
     "IsActive: 'True'",
     "Name: 'Hộp cơm thuỷ tinh 3 ngăn'",
     "Price: 149000",
     "Sku: 'GD-004'",
     "Stock: 0"
    ]
   }
  ]
 },
 {
  "name": "find2",
  "sql": [
   "SELECT \"p\".\"Id\", \"p\".\"CategoryId\", \"p\".\"CostPrice\", \"p\".\"IsActive\", \"p\".\"Name\", \"p\".\"Price\", \"p\".\"Sku\", \"p\".\"Stock\"\nFROM \"Products\" AS \"p\"\nWHERE \"p\".\"Id\" = @p\nLIMIT 1"
  ],
  "out": [],
  "entities": [
   {
    "id": 1,
    "state": "Modified",
    "props": [
     "Id: 1 PK",
     "CategoryId: 1 FK",
     "CostPrice: 110000",
     "IsActive: 'True'",
     "Name: 'Bình giữ nhiệt 500ml'",
     "Price: 199000 Modified Originally 189000",
     "Sku: 'GD-001'",
     "Stock: 40"
    ]
   },
   {
    "id": 2,
    "state": "Unchanged",
    "props": [
     "Id: 2 PK",
     "CategoryId: 1 FK",
     "CostPrice: 1050000",
     "IsActive: 'True'",
     "Name: 'Nồi chiên không dầu 5L'",
     "Price: 1490000",
     "Sku: 'GD-002'",
     "Stock: 12"
    ]
   },
   {
    "id": 4,
    "state": "Deleted",
    "props": [
     "Id: 4 PK",
     "CategoryId: 1 FK",
     "CostPrice: 80000",
     "IsActive: 'True'",
     "Name: 'Hộp cơm thuỷ tinh 3 ngăn'",
     "Price: 149000",
     "Sku: 'GD-004'",
     "Stock: 0"
    ]
   }
  ]
 },
 {
  "name": "add",
  "sql": [],
  "out": [],
  "entities": [
   {
    "id": -2147482647,
    "state": "Added",
    "props": [
     "Id: -2147482647 PK Temporary",
     "CategoryId: 1 FK",
     "CostPrice: 170000",
     "IsActive: 'True'",
     "Name: 'Chảo chống dính 26cm'",
     "Price: 285000",
     "Sku: 'GD-005'",
     "Stock: 20"
    ]
   },
   {
    "id": 1,
    "state": "Modified",
    "props": [
     "Id: 1 PK",
     "CategoryId: 1 FK",
     "CostPrice: 110000",
     "IsActive: 'True'",
     "Name: 'Bình giữ nhiệt 500ml'",
     "Price: 199000 Modified Originally 189000",
     "Sku: 'GD-001'",
     "Stock: 40"
    ]
   },
   {
    "id": 2,
    "state": "Unchanged",
    "props": [
     "Id: 2 PK",
     "CategoryId: 1 FK",
     "CostPrice: 1050000",
     "IsActive: 'True'",
     "Name: 'Nồi chiên không dầu 5L'",
     "Price: 1490000",
     "Sku: 'GD-002'",
     "Stock: 12"
    ]
   },
   {
    "id": 4,
    "state": "Deleted",
    "props": [
     "Id: 4 PK",
     "CategoryId: 1 FK",
     "CostPrice: 80000",
     "IsActive: 'True'",
     "Name: 'Hộp cơm thuỷ tinh 3 ngăn'",
     "Price: 149000",
     "Sku: 'GD-004'",
     "Stock: 0"
    ]
   }
  ]
 },
 {
  "name": "save",
  "sql": [
   "DELETE FROM \"Products\"\nWHERE \"Id\" = @p0\nRETURNING 1;",
   "UPDATE \"Products\" SET \"Price\" = @p0\nWHERE \"Id\" = @p1\nRETURNING 1;",
   "INSERT INTO \"Products\" (\"CategoryId\", \"CostPrice\", \"IsActive\", \"Name\", \"Price\", \"Sku\", \"Stock\")\nVALUES (@p0, @p1, @p2, @p3, @p4, @p5, @p6)\nRETURNING \"Id\";"
  ],
  "out": [
   "So dong thay doi: 3"
  ],
  "entities": [
   {
    "id": 1,
    "state": "Unchanged",
    "props": [
     "Id: 1 PK",
     "CategoryId: 1 FK",
     "CostPrice: 110000",
     "IsActive: 'True'",
     "Name: 'Bình giữ nhiệt 500ml'",
     "Price: 199000",
     "Sku: 'GD-001'",
     "Stock: 40"
    ]
   },
   {
    "id": 2,
    "state": "Unchanged",
    "props": [
     "Id: 2 PK",
     "CategoryId: 1 FK",
     "CostPrice: 1050000",
     "IsActive: 'True'",
     "Name: 'Nồi chiên không dầu 5L'",
     "Price: 1490000",
     "Sku: 'GD-002'",
     "Stock: 12"
    ]
   },
   {
    "id": 13,
    "state": "Unchanged",
    "props": [
     "Id: 13 PK",
     "CategoryId: 1 FK",
     "CostPrice: 170000",
     "IsActive: 'True'",
     "Name: 'Chảo chống dính 26cm'",
     "Price: 285000",
     "Sku: 'GD-005'",
     "Stock: 20"
    ]
   }
  ]
 }
];

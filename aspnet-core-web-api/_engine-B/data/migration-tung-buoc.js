// Output that cua dotnet ef 10.0.16 va sqlite3 tren du an CodeGymMart.Api (Module 5); da luoc cac cau lenh khoa migration
var DATA = [
 {
  "cmd": "dotnet ef migrations add InitialCreate",
  "out": [
   "Build started...",
   "Build succeeded.",
   "Done. To undo this action, use 'ef migrations remove'"
  ],
  "files": [
   "Migrations/20261225073153_InitialCreate.cs",
   "Migrations/20261225073153_InitialCreate.Designer.cs",
   "Migrations/MartDbContextModelSnapshot.cs"
  ],
  "db": null
 },
 {
  "cmd": "dotnet ef database update",
  "out": [
   "Build started...",
   "Build succeeded.",
   "Applying migration '20261225073153_InitialCreate'.",
   "CREATE TABLE \"Categories\" (",
   "    \"Id\" INTEGER NOT NULL CONSTRAINT \"PK_Categories\" PRIMARY KEY AUTOINCREMENT,",
   "    \"Name\" TEXT NOT NULL",
   ");",
   "CREATE TABLE \"Customers\" (",
   "    \"Id\" INTEGER NOT NULL CONSTRAINT \"PK_Customers\" PRIMARY KEY AUTOINCREMENT,",
   "    \"FullName\" TEXT NOT NULL,",
   "    \"Email\" TEXT NOT NULL,",
   "    \"Phone\" TEXT NOT NULL",
   ");",
   "CREATE TABLE \"Products\" (",
   "    \"Id\" INTEGER NOT NULL CONSTRAINT \"PK_Products\" PRIMARY KEY AUTOINCREMENT,",
   "    \"Sku\" TEXT NOT NULL,",
   "    \"Name\" TEXT NOT NULL,",
   "    \"Price\" INTEGER NOT NULL,",
   "    \"CostPrice\" INTEGER NOT NULL,",
   "    \"Stock\" INTEGER NOT NULL,",
   "    \"IsActive\" INTEGER NOT NULL,",
   "    \"CategoryId\" INTEGER NOT NULL,",
   "    CONSTRAINT \"FK_Products_Categories_CategoryId\" FOREIGN KEY (\"CategoryId\") REFERENCES \"Categories\" (\"Id\") ON DELETE CASCADE",
   ");",
   "CREATE INDEX \"IX_Products_CategoryId\" ON \"Products\" (\"CategoryId\");",
   "INSERT INTO \"__EFMigrationsHistory\" (\"MigrationId\", \"ProductVersion\")",
   "VALUES ('20261225073153_InitialCreate', '10.0.16');",
   "Done."
  ],
  "files": null,
  "db": {
   "tables": [
    "Categories             Products               __EFMigrationsLock   ",
    "Customers              __EFMigrationsHistory"
   ],
   "history": [
    "20261225073153_InitialCreate"
   ],
   "categories": [
    "0|Id|INTEGER|1||1",
    "1|Name|TEXT|1||0"
   ]
  }
 },
 {
  "cmd": "sqlite3 mart.db \".tables\"",
  "out": [
   "Categories             Products               __EFMigrationsLock   ",
   "Customers              __EFMigrationsHistory"
  ],
  "files": null,
  "db": null
 },
 {
  "cmd": "dotnet ef migrations add AddCategorySlug",
  "out": [
   "Build started...",
   "Build succeeded.",
   "Done. To undo this action, use 'ef migrations remove'"
  ],
  "files": [
   "Migrations/20261225073209_AddCategorySlug.cs",
   "Migrations/20261225073209_AddCategorySlug.Designer.cs",
   "Migrations/MartDbContextModelSnapshot.cs (cập nhật)"
  ],
  "db": null
 },
 {
  "cmd": "dotnet ef migrations list",
  "out": [
   "Build started...",
   "Build succeeded.",
   "20261225073153_InitialCreate",
   "20261225073209_AddCategorySlug (Pending)"
  ],
  "files": null,
  "db": null
 },
 {
  "cmd": "dotnet ef database update",
  "out": [
   "Build started...",
   "Build succeeded.",
   "Applying migration '20261225073209_AddCategorySlug'.",
   "ALTER TABLE \"Categories\" ADD \"Slug\" TEXT NOT NULL DEFAULT '';",
   "INSERT INTO \"__EFMigrationsHistory\" (\"MigrationId\", \"ProductVersion\")",
   "VALUES ('20261225073209_AddCategorySlug', '10.0.16');",
   "Done."
  ],
  "files": null,
  "db": {
   "tables": [
    "Categories             Products               __EFMigrationsLock   ",
    "Customers              __EFMigrationsHistory"
   ],
   "history": [
    "20261225073153_InitialCreate",
    "20261225073209_AddCategorySlug"
   ],
   "categories": [
    "0|Id|INTEGER|1||1",
    "1|Name|TEXT|1||0",
    "2|Slug|TEXT|1|''|0"
   ]
  }
 },
 {
  "cmd": "sqlite3 mart.db \"PRAGMA table_info(Categories)\"",
  "out": [
   "0|Id|INTEGER|1||1",
   "1|Name|TEXT|1||0",
   "2|Slug|TEXT|1|''|0"
  ],
  "files": null,
  "db": null
 }
];

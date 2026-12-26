// So cau SQL that khi lay N don (N = 1..8) bang vong lap va bang projection; SQL va ket qua tu EF Core 10.0.16 tren du lieu mau 8 don
var DATA = {
 "sweep": [
  {
   "n": 1,
   "loop": 2,
   "proj": 1
  },
  {
   "n": 2,
   "loop": 3,
   "proj": 1
  },
  {
   "n": 3,
   "loop": 4,
   "proj": 1
  },
  {
   "n": 4,
   "loop": 5,
   "proj": 1
  },
  {
   "n": 5,
   "loop": 6,
   "proj": 1
  },
  {
   "n": 6,
   "loop": 7,
   "proj": 1
  },
  {
   "n": 7,
   "loop": 8,
   "proj": 1
  },
  {
   "n": 8,
   "loop": 9,
   "proj": 1
  }
 ],
 "ordersSql": "SELECT \"o\".\"Id\", \"o\".\"CreatedAt\", \"o\".\"CustomerId\", \"o\".\"Status\"\nFROM \"Orders\" AS \"o\"\nORDER BY \"o\".\"Id\"",
 "itemsSql": "SELECT \"o\".\"Id\", \"o\".\"OrderId\", \"o\".\"ProductId\", \"o\".\"Quantity\", \"o\".\"UnitPrice\"\nFROM \"OrderItems\" AS \"o\"\nWHERE \"o\".\"OrderId\" = @o_Id",
 "projSql": "SELECT \"o\".\"Id\", \"c\".\"FullName\" AS \"Customer\", (\n    SELECT COUNT(*)\n    FROM \"OrderItems\" AS \"o0\"\n    WHERE \"o\".\"Id\" = \"o0\".\"OrderId\") AS \"Lines\", (\n    SELECT COALESCE(SUM(\"o1\".\"UnitPrice\" * CAST(\"o1\".\"Quantity\" AS INTEGER)), 0)\n    FROM \"OrderItems\" AS \"o1\"\n    WHERE \"o\".\"Id\" = \"o1\".\"OrderId\") AS \"Total\"\nFROM \"Orders\" AS \"o\"\nINNER JOIN \"Customers\" AS \"c\" ON \"o\".\"CustomerId\" = \"c\".\"Id\"\nORDER BY \"o\".\"Id\"",
 "orders": [
  {
   "id": 1,
   "customer": "Nguyễn Văn An",
   "lines": 2,
   "total": "543.000"
  },
  {
   "id": 2,
   "customer": "Trần Thị Bình",
   "lines": 1,
   "total": "1.490.000"
  },
  {
   "id": 3,
   "customer": "Nguyễn Văn An",
   "lines": 2,
   "total": "350.000"
  },
  {
   "id": 4,
   "customer": "Lê Hoàng Cường",
   "lines": 2,
   "total": "900.000"
  },
  {
   "id": 5,
   "customer": "Phạm Thu Dung",
   "lines": 1,
   "total": "420.000"
  },
  {
   "id": 6,
   "customer": "Võ Minh Em",
   "lines": 2,
   "total": "548.000"
  },
  {
   "id": 7,
   "customer": "Trần Thị Bình",
   "lines": 2,
   "total": "670.000"
  },
  {
   "id": 8,
   "customer": "Lê Hoàng Cường",
   "lines": 2,
   "total": "435.000"
  }
 ]
};

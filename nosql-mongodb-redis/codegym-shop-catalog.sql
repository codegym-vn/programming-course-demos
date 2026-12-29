-- CodeGym Shop: danh muc san pham (du lieu mau gia dinh), chay duoc tren MySQL 8 / PostgreSQL / SQLite
CREATE TABLE categories (
  id VARCHAR(20) PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  slug VARCHAR(100) NOT NULL UNIQUE
);

CREATE TABLE products (
  id VARCHAR(10) PRIMARY KEY,
  name VARCHAR(200) NOT NULL,
  category_id VARCHAR(20) NOT NULL REFERENCES categories(id),
  price INT NOT NULL,            -- VND, so nguyen
  tags VARCHAR(200),             -- cac tag cach nhau dau phay
  rating_count INT NOT NULL DEFAULT 0,
  rating_avg DECIMAL(2,1),
  active BOOLEAN NOT NULL DEFAULT TRUE
);

CREATE TABLE product_variants (
  sku VARCHAR(20) PRIMARY KEY,
  product_id VARCHAR(10) NOT NULL REFERENCES products(id),
  size VARCHAR(30) NOT NULL,
  stock INT NOT NULL CHECK (stock >= 0)
);

INSERT INTO categories (id, name, slug) VALUES
  ('ao', 'Áo', 'ao'),
  ('coc', 'Cốc', 'coc'),
  ('sticker', 'Sticker', 'sticker'),
  ('balo', 'Balo', 'balo'),
  ('sach', 'Sách', 'sach');

INSERT INTO products (id, name, category_id, price, tags, rating_count, rating_avg, active) VALUES
  ('p01', 'Áo thun Hello World', 'ao', 199000, 'ao,cotton,hot', 48, 4.6, TRUE),
  ('p02', 'Áo hoodie Null Pointer', 'ao', 459000, 'ao,hoodie,hot', 31, 4.8, TRUE),
  ('p03', 'Áo polo CodeGym', 'ao', 289000, 'ao,polo', 9, 4.1, TRUE),
  ('p04', 'Cốc sứ git push --force', 'coc', 129000, 'coc,hot', 76, 4.7, TRUE),
  ('p05', 'Cốc giữ nhiệt 404', 'coc', 249000, 'coc,giu-nhiet', 22, 4.3, TRUE),
  ('p06', 'Bộ sticker JavaScript', 'sticker', 39000, 'sticker,js', 120, 4.5, TRUE),
  ('p07', 'Bộ sticker C#', 'sticker', 39000, 'sticker,csharp', 35, 4.4, TRUE),
  ('p08', 'Balo laptop Debugger', 'balo', 690000, 'balo,laptop', 14, 4.9, TRUE),
  ('p09', 'Balo mini Commit', 'balo', 390000, 'balo', 5, 3.9, FALSE),
  ('p10', 'Sách Clean Code tiếng Việt', 'sach', 210000, 'sach,clean-code', 60, 4.8, TRUE),
  ('p11', 'Sổ tay Big O', 'sach', 79000, 'sach,so-tay', 18, 4.2, TRUE),
  ('p12', 'Áo thun Ctrl+Z', 'ao', 199000, 'ao,cotton', 27, 4.4, TRUE);

INSERT INTO product_variants (sku, product_id, size, stock) VALUES
  ('p01-M', 'p01', 'M', 12),
  ('p01-L', 'p01', 'L', 0),
  ('p01-XL', 'p01', 'XL', 5),
  ('p02-M', 'p02', 'M', 3),
  ('p02-L', 'p02', 'L', 7),
  ('p03-M', 'p03', 'M', 0),
  ('p03-L', 'p03', 'L', 0),
  ('p04-STD', 'p04', '350ml', 40),
  ('p05-STD', 'p05', '500ml', 8),
  ('p06-STD', 'p06', '20 cái', 150),
  ('p07-STD', 'p07', '20 cái', 0),
  ('p08-15', 'p08', '15 inch', 6),
  ('p08-17', 'p08', '17 inch', 2),
  ('p09-STD', 'p09', '13 inch', 11),
  ('p10-STD', 'p10', 'bìa mềm', 25),
  ('p11-STD', 'p11', 'A5', 0),
  ('p12-M', 'p12', 'M', 4),
  ('p12-L', 'p12', 'L', 9);

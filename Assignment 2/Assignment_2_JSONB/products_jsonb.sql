CREATE TABLE products (
 id INTEGER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
 name VARCHAR(100) NOT NULL,
 category VARCHAR(50) NOT NULL,
 price NUMERIC(10,2) NOT NULL,
 attributes JSONB
);

INSERT INTO products (name,category,price,attributes) VALUES
('Clean Code','book',499.00,'{"author":"Robert C. Martin","pages":464}'),
('Database System Concepts','book',799.00,'{"author":"Abraham Silberschatz","pages":1376}'),
('Pro Laptop','laptop',75000.00,'{"ram_gb":16,"cpu":"Intel i7","storage_gb":512}'),
('Gaming Laptop','laptop',95000.00,'{"ram_gb":32,"cpu":"AMD Ryzen 7","storage_gb":1000}'),
('Wireless Mouse','accessory',1499.00,'{"color":"black","wireless":true}');

SELECT name, attributes ->> 'author' AS author FROM products
WHERE category='book' AND attributes ->> 'author'='Robert C. Martin';

SELECT name, attributes ->> 'cpu' AS cpu FROM products
WHERE category='laptop' AND (attributes ->> 'ram_gb')::int >= 16;

SELECT name, attributes ->> 'color' AS color FROM products
WHERE category='accessory' AND (attributes ->> 'wireless')::boolean=true;

SELECT name FROM products WHERE attributes @> '{"wireless":true}';

UPDATE products SET attributes=attributes || '{"discount_pct":10}'
WHERE name='Wireless Mouse';

EXPLAIN ANALYZE SELECT name FROM products WHERE attributes @> '{"wireless":true}';
CREATE INDEX idx_products_attributes ON products USING GIN(attributes);
EXPLAIN ANALYZE SELECT name FROM products WHERE attributes @> '{"wireless":true}';

CREATE TABLE customers (customer_id INT PRIMARY KEY, customer_name VARCHAR(100) NOT NULL, customer_email VARCHAR(100) UNIQUE NOT NULL);
CREATE TABLE products (product_id INT PRIMARY KEY, product_name VARCHAR(100) NOT NULL, product_price DECIMAL(10,2) NOT NULL);
CREATE TABLE orders (order_id INT PRIMARY KEY, customer_id INT NOT NULL REFERENCES customers(customer_id));
CREATE TABLE order_items (
  order_id INT REFERENCES orders(order_id), product_id INT REFERENCES products(product_id), quantity INT NOT NULL,
  PRIMARY KEY (order_id, product_id)
);
INSERT INTO customers VALUES (1,'Aarav','aarav@email'),(2,'Diya','diya@email');
INSERT INTO products VALUES (1,'Laptop',65000),(2,'Mouse',500),(3,'Keyboard',1500);
INSERT INTO orders VALUES (1,1),(2,2);
INSERT INTO order_items VALUES (1,1,1),(1,2,2),(2,3,1);

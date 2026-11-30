CREATE TABLE members (id INT PRIMARY KEY, name VARCHAR(100) NOT NULL, email VARCHAR(100) UNIQUE);
CREATE TABLE books (id INT PRIMARY KEY, title VARCHAR(200) NOT NULL);
CREATE TABLE authors (id INT PRIMARY KEY, name VARCHAR(100) NOT NULL);
CREATE TABLE book_authors (
  book_id INT REFERENCES books(id), author_id INT REFERENCES authors(id),
  PRIMARY KEY (book_id, author_id)
);
CREATE TABLE loans (
  id INT PRIMARY KEY,
  member_id INT NOT NULL REFERENCES members(id),
  book_id INT NOT NULL REFERENCES books(id),
  loan_date DATE NOT NULL,
  return_date DATE
);

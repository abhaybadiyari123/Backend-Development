CREATE DATABASE studentmanagement;
-- Connect to studentmanagement before running the remaining statements.
CREATE TABLE students (
    id INTEGER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    branch VARCHAR(50) NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    enrollment_date DATE
);
INSERT INTO students (name, branch, email, enrollment_date) VALUES
('Aarav','CSE','aarav@upes.ac.in','2024-08-01'),
('Diya','ECE','diya@upes.ac.in','2024-07-15'),
('Rohan','IT','rohan@upes.ac.in','2023-12-20'),
('Priya','CSE','priya@upes.ac.in','2024-02-10'),
('Kabir','CSE','kabir@upes.ac.in','2025-01-05');
SELECT * FROM students WHERE branch = 'CSE';
SELECT * FROM students WHERE enrollment_date > '2024-01-31';
UPDATE students SET branch = 'ECE' WHERE id = 1;
DELETE FROM students WHERE id = 4;


/workspaces/Backend-Development/Theory/Lecture 14
# Lecture 4 – REST API Endpoints and Python Scripting

Built a basic REST API service in Node.js/Express to manage student data and created companion Python scripts for data manipulation and task processing.

## What We Have Used in This
- **Express.js Server (`server.js`):** `express.json()` middleware for payload parsing, route parameter extraction (`req.params.id`).
- **REST Endpoints:** Structured GET routes for `/students` and `/students/:id` returning JSON responses and proper 404 error handling.
- **Python Integration (`Task5.py`):** Standalone Python script executing automation and data handling tasks alongside the Node service.

## What I Learned from This
- How to design RESTful endpoints adhering to standard API routing conventions.
- How route parameters (`:id`) enable targeted lookups against server-side data stores.
- How to handle resource not found errors using proper HTTP status codes (`404 Not Found`).
- How polyglot scripting environments (Node.js and Python) can complement each other in backend workflows.

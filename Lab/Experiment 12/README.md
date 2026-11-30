# Experiment 12 – Express REST API + EJS

Built a full REST API for a student management system using Express.js. Covered all CRUD routes (GET, POST, PUT, DELETE) and integrated EJS as the server-side template engine to render dynamic HTML pages.

## What We Have Used in This
- **Express.js Framework:** HTTP routing with `express()`, `app.listen()`, and port configuration.
- **HTTP Methods & Status Codes:** GET, POST, PUT, DELETE with appropriate HTTP codes (`200 OK`, `201 Created`, `404 Not Found`).
- **Middleware:** `express.json()` for parsing JSON payloads, `express.urlencoded()` for form submissions, and `express.static()` for assets.
- **Route Parameters & Query Parsing:** `req.params.id` for item lookups and `req.body` for payload extraction.
- **EJS Template Engine:** `app.set("view engine", "ejs")` and dynamic data injection in views.

## What I Learned from This
- How to design and structure RESTful API endpoints following standard CRUD conventions.
- The difference between handling JSON requests via API endpoints and rendering HTML pages with EJS.
- How Express middleware parses incoming request bodies before route handlers receive them.
- How route parameters (`:id`) enable targeted database or in-memory resource operations.
- Proper HTTP error handling and status code conventions for web APIs.

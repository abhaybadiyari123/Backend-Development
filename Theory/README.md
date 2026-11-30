# Theory Lectures – Backend Development

This directory contains theory exercises, practical tasks, code demonstrations, and architectural comparisons covering full-stack backend development with Node.js, Express, Python, FastAPI, and Django.

## Lectures Overview

| Lecture | Topic / Area | Core Technologies | Focus & Key Concepts |
|---|---|---|---|
| **[Lecture](./Lecture)** | Express Server Basics & Tasks | Node.js, Express | Task-based server routing, middleware, responses |
| **[Lecture 4](./Lecture%204)** | REST API Endpoints & Python Scripting | Node.js, Express, Python | In-memory REST API, JSON request/response handling |
| **[Lecture 5](./Lecture%205)** | FastAPI Student Management API | Python, FastAPI, Pydantic, Uvicorn | Type hinting, query parameters, status codes, Swagger |
| **[Lecture 6](./Lecture%206)** | State Management: Cookies & Sessions | Express, `cookie-parser`, `express-session` | Query strings, browser cookies, server-side sessions |
| **[Lecture 7](./Lecture%207)** | Frontend Integration (Notes App) | HTML5, CSS3, DOM API | Dynamic client-side notes interface for backend consumption |
| **[Lecture 8](./Lecture%208)** | Framework Comparison: Express vs FastAPI | Express (EJS), FastAPI (Jinja2) | Server-side template rendering, static assets in Node vs Python |
| **[Lecture 13](./Lecture%2013)** | SQL & MongoDB Integration | MySQL/PostgreSQL, MongoDB, Node.js | Relational schema modeling vs NoSQL document collections |
| **[Lecture 14](./Lecture%2014)** | Database Normalization & Schema Design | SQL, Relational Schema | 1NF, 2NF, 3NF design, foreign keys, integrity constraints |
| **[Lecture 15](./Lecture%2015)** | ORM and ODM Modeling | Mongoose (MongoDB), SQLAlchemy (Python) | Object Data Modeling (ODM) vs Object-Relational Mapping (ORM) |
| **[Lecture 19](./Lecture%2019)** | FastAPI with SQLAlchemy & SQLite | FastAPI, SQLAlchemy, Pydantic, SQLite | Enterprise database session management, CRUD API architecture |
| **[Lecture 25](./Lecture%2025)** | Modular Express Architecture | Node.js, Express | Clean architectural patterns, modular routes, middleware chains |
| **[Lecture 26](./Lecture%2026)** | Django Student Management System | Python, Django, SQLite, Django Admin | Django project structure, ORM migrations, admin dashboard |

---

## What We Have Used Across the Theory Curriculum
- **Backend Frameworks:** Node.js with Express.js; Python with FastAPI and Django.
- **Data Modeling & Databases:** SQL schemas (normalization, constraints), MongoDB (document storage, Mongoose ODM), SQLite with SQLAlchemy ORM and Django ORM.
- **State & HTTP Protocols:** Query parameters, headers, HTTP cookies (`cookie-parser`), sessions (`express-session`).
- **Template Engines:** EJS (Node.js) and Jinja2 / Django Template Language (Python).
- **Validation & Tooling:** Pydantic models for strict data validation, Uvicorn ASGI server, Swagger/OpenAPI docs.

## What All I Have Learned Across Theory Work
- How request-response cycles operate across both asynchronous Node.js event loops and Python ASGI/WSGI servers.
- When and how to apply database normalization (1NF, 2NF, 3NF) versus document-oriented NoSQL schema designs.
- How ORMs (SQLAlchemy, Django ORM) and ODMs (Mongoose) bridge programming objects and persistent database storage.
- The mechanics of maintaining state across stateless HTTP connections using cookies and server sessions.
- Architectural patterns for scaling backend applications from microservices (FastAPI/Express) to monolithic systems (Django).

# Lecture 5 – FastAPI Student Management API

Built a RESTful student management API using FastAPI, Pydantic, and Uvicorn. Implemented full CRUD operations with path parameters, query parameters for branch filtering, request validation via Pydantic models, and custom HTTP exception handling.

## What We Have Used in This
- **FastAPI Framework:** Declarative API routing with `@app.get`, `@app.post`, `@app.put`, and `@app.delete`.
- **Pydantic Validation:** `BaseModel` schemas (`Student`, `StudentCreate`) providing compile-time and runtime type validation.
- **Query & Path Parameters:** `Query(None)` for optional branch filtering and typed path parameters (`student_id: int`).
- **HTTP Exceptions:** `HTTPException(status_code=404, detail="Student not found")` and status code declarations (`status_code=201`, `status_code=204`).
- **ASGI Server:** Uvicorn ASGI server with automatic hot-reloading (`uvicorn.run("main:app", reload=True)`).

## What I Learned from This
- How FastAPI leverages Python type hints for automated request validation and response serialization.
- How automatic interactive OpenAPI/Swagger documentation (`/docs`) is generated without manual schema definition.
- The distinction between path parameters (identifying a specific resource) and query parameters (filtering/sorting collections).
- How to structure full CRUD operations following modern REST best practices in Python.

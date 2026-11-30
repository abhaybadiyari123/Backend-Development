# Lecture 19 – FastAPI with SQLAlchemy and SQLite

Developed a production-ready REST API backend integrating FastAPI, SQLAlchemy ORM, and Pydantic schemas with SQLite database persistence and environment variable configuration.

## What We Have Used in This
- **FastAPI Framework (`main.py`):** Route handlers with dependency injection (`Depends`) for managing database sessions.
- **SQLAlchemy ORM (`models.py`, `database.py`):** Engine creation (`create_engine`), sessionmakers (`SessionLocal`), and declarative database models.
- **Pydantic Schemas (`schemas.py`):** Request validation schemas and response serialization models (`orm_mode = True`).
- **Configuration (`.env`):** Environment-level secrets and database connection strings loaded dynamically.

## What I Learned from This
- How to implement the Dependency Injection pattern in FastAPI to supply database sessions cleanly to route handlers and ensure automatic cleanup.
- How to separate application concerns into dedicated modules: data models (`models.py`), serialization schemas (`schemas.py`), and API routers (`main.py`).
- How Pydantic's `from_attributes` / `orm_mode` bridges raw ORM database entities into serialized JSON responses safely.
- Best practices for securing sensitive configuration using `.env` environment files.

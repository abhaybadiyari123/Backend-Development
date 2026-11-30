# Lecture 15 – Mongoose and SQLAlchemy ORM Modeling

Modeled complex data entities across two major abstraction layers: Mongoose ODM for MongoDB and SQLAlchemy ORM for Python relational databases.

## What We Have Used in This
- **Mongoose SQL/ODM Script (`mongoose_students.sql`):** Schema definitions translating relational student concepts into document representations.
- **SQLAlchemy Entity Model (`student_alchemymodel.py`):** Declarative base classes (`declarative_base()`), column definitions (`Column`, `Integer`, `String`), and table mapping.

## What I Learned from This
- How Object-Relational Mapping (ORM) and Object-Document Mapping (ODM) abstract underlying database syntax into native programming classes and objects.
- How declarative class-based models enforce data constraints and business logic directly in application code.
- The differences between relational mapping patterns (SQLAlchemy) and document schema validation (Mongoose).
- How ORM/ODM models enhance developer productivity, security (preventing SQL injection), and code maintainability.

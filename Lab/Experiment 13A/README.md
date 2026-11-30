# Experiment 13A – MongoDB with Mongoose

Connected an Express.js backend to a MongoDB database using the Mongoose ODM. Defined structured data schemas with field-level validations and implemented user registration, login, and retrieval routes.

## What We Have Used in This
- **Mongoose ODM:** Connecting to MongoDB (`mongoose.connect`) using local and MongoDB Atlas connection URIs.
- **Schema & Model Definition:** `mongoose.Schema` defining fields, types (`String`), and constraints (`required: true`, `unique: true`).
- **Database CRUD Queries:** `User.find()`, `User.findOne()`, and `new User().save()`.
- **Asynchronous Execution:** Async/await and Promise handling (`.then()` / `.catch()`) for database operations.
- **Error Handling:** Handling duplicate key errors (`code: 11000`) and schema validation failures.

## What I Learned from This
- How Mongoose acts as an Object Data Modeling (ODM) layer to enforce schemas on non-relational MongoDB databases.
- How to connect and manage database connection lifecycles in an Express server.
- The importance of schema validation (`required`, `unique`) to prevent invalid or duplicate data entries.
- How to execute asynchronous database queries and handle errors gracefully without crashing the server.

# Exam 1 – Notes App (MongoDB + Express + EJS)

Built an end-to-end full-stack notes management application using Express, EJS, and the native MongoDB driver. Users can create notes with a title, content, and category — all stored in a MongoDB collection. Notes are displayed sorted by newest first and can be deleted.

## What We Have Used in This
- **Express.js Framework (`app.js`):** REST routing, body parser middleware (`express.urlencoded`), and static asset serving.
- **Native MongoDB Driver (`mongodb`):** `MongoClient` connection handling, database selection, collection references, and asynchronous document operations (`find()`, `insertOne()`, `deleteOne()`, `ObjectId`).
- **EJS Template Engine:** Dynamic rendering of note cards, conditional empty state messaging, and delete action triggers.
- **Frontend Assets (`public/style.css`):** Responsive card layout, category badge styling, and form inputs.

## What I Learned from This
- How to connect and interact directly with MongoDB using the official native driver rather than an ODM like Mongoose.
- How to execute asynchronous CRUD operations: querying with sorting (`sort({ createdAt: -1 })`), inserting documents, and deleting documents by `ObjectId`.
- How to wire a complete full-stack web application end-to-end connecting UI forms, Express controllers, and persistent database storage.
- The importance of proper connection pooling and error resilience in database-backed applications.

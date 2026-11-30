# Lecture 14 – Database Normalization and Schema Design

Designed relational database schemas and practiced data normalization techniques for a library management system.

## What We Have Used in This
- **Library Schema SQL (`libary_schema.sql`):** Table definitions modeling books, authors, members, and borrowing transactions.
- **Normalization Script (`normalization.sql`):** Deconstructing unnormalized data representations into structured relational entities adhering to normal forms.

## What I Learned from This
- The stages of database normalization: First Normal Form (1NF - atomicity), Second Normal Form (2NF - eliminating partial dependency), and Third Normal Form (3NF - eliminating transitive dependency).
- How normalization prevents data anomalies: insertion, update, and deletion anomalies.
- How to model many-to-many relationships using junction/bridge tables with composite foreign keys.
- The balance between database normalization for write integrity and denormalization for read query performance.

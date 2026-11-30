# Experiment 7-8 – ES6 To-Do App

Made an interactive to-do list application using vanilla JavaScript with modern ECMAScript 6+ (ES6) features. Implemented full client-side state management for adding, completing, and deleting tasks with optimized event handling.

## What We Have Used in This
- **ES6 Classes:** `class Task` with constructor functions and unique ID generation using `Date.now()`.
- **Modern Syntax:** Arrow functions (`() => {}`), template literals (`` `...` ``), and object destructuring (`{ id, title, completed }`).
- **Array Methods:** `forEach`, `filter`, and immutable state updates for rendering tasks.
- **Event Delegation:** A single click listener attached to the parent container (`<ul>`) to handle delete and toggle actions.
- **DOM Manipulation:** `document.createElement`, `classList.toggle`, `dataset.id`, and `append`.

## What I Learned from This
- How ES6 features (classes, arrow functions, destructuring) make JavaScript code cleaner, shorter, and more maintainable.
- The performance benefit of event delegation: attaching one listener to a parent instead of individual listeners to every dynamically created button.
- How to manage client-side state in an array and re-render the UI synchronously.
- How to store metadata directly on DOM nodes using `data-*` attributes (`dataset.id`).

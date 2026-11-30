# Lab Experiment 05

## Programs to demonstrate JavaScript array, object and functions

### Files
- `script.js` - Basic arrays, objects and functions.
- `script2.js` - String, array and object manipulation methods.
- `index.html` - Runs `script.js` in a browser.
- `library.js` - PBL activity for managing library books using an array of objects and functions.

## What I Learned
- How to create and manipulate JavaScript arrays.
- How to create objects and access/update their properties.
- How to define and call JavaScript functions.
- How to use string methods such as `toUpperCase()`, `toLowerCase()` and `split()`.
- How to add, read and update array and object data.
- How to run JavaScript using both a browser and Node.js.
- How arrays of objects and functions can be used for simple in-memory data management.

## Requirements
Install Node.js to run the JavaScript files from the terminal.

Check installation:
```
node --version
```

## How to Run

### Basic JavaScript
```
node script.js
```

### Advanced JavaScript Methods
```
node script2.js
```

### PBL Library Activity
```
node library.js
```

### Browser Execution
Open `index.html` in a browser, press `F12`, and open the **Console** tab.

## PBL Activity
The PBL program defines a `library` array, an `addBook(title, author)` function to add book objects, and a `findBook(title)` function to search for a book by title.

---

# Experiment 5 – JavaScript Basics and External Scripts

Created an interactive web page integrating multiple external JavaScript files and custom helper libraries. Demonstrated script loading order, modular code separation using external utility scripts (`libary.js`), and event-driven DOM manipulation across scripts (`scripit.js` and `scripit2.js`).

## What We Have Used in This
- **External Script Linking:** `<script src="..."></script>` tags connecting `libary.js`, `scripit.js`, and `scripit2.js` to `index.html`.
- **Modular Utility Library (`libary.js`):** Reusable helper functions for calculations and DOM utility operations.
- **Client Scripts (`scripit.js`, `scripit2.js`):** Page initialization, form handling, and event listeners.
- **DOM API:** `document.getElementById`, `addEventListener`, and DOM element manipulation.
- **JavaScript Core:** Functions, variable scopes (`let`, `const`), event handling, and console debugging.

## What I Learned from This
- How the browser parses, loads, and executes external JavaScript files in relation to the HTML DOM.
- How to organize JavaScript logic into modular files and reusable helper libraries.
- How multiple scripts share and interact within the global window scope.
- How event-driven programming works in client-side JavaScript to handle user actions dynamically.
- Best practices for structuring and separating HTML markup from JavaScript application logic.

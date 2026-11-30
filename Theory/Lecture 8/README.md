# Lecture 8 – Express vs FastAPI Comparison

Built and compared server-side rendered web applications in both Node.js (Express with EJS templates) and Python (FastAPI with Jinja2 templates and static asset mounting).

## What We Have Used in This
- **Express Module (`Express/app.js`):** EJS view engine (`app.set('view engine', 'ejs')`), static file serving with `express.static('public')`, dynamic template rendering with `res.render()`.
- **FastAPI Module (`FastAPI/main.py`):** Jinja2 template rendering (`Jinja2Templates`), static file mounting (`StaticFiles`), and asynchronous endpoint definitions.
- **Frontend Assets:** Custom CSS stylesheets and SVG vector graphics shared across template views.

## What I Learned from This
- The conceptual similarities and syntactical differences between Node.js (Express) and Python (FastAPI) when rendering server-side templates.
- How EJS and Jinja2 inject dynamic server data into HTML markup.
- How static assets (CSS, images) are served and mounted in production architectures across both runtimes.
- When to select a lightweight Node.js event-driven server versus a typed Python ASGI framework.

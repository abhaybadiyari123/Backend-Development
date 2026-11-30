# Lecture 6 – Cookies, Query Strings, and Sessions

Implemented dedicated Express servers demonstrating how client state, parameters, and user sessions are managed across HTTP requests.

## What We Have Used in This
- **Query Strings Module (`Query strings/app.js`):** Parsing incoming URL parameters with `req.query` for dynamic server responses.
- **Cookies Module (`Cookies/app.js`):** Setting and reading browser cookies with `cookie-parser` middleware and `res.cookie()`.
- **Session Module (`Session/app.js`):** Server-side session management using `express-session`, maintaining session stores and session identifiers.

## What I Learned from This
- How query strings pass optional data in URL query strings without altering endpoint route definitions.
- The lifecycle of browser cookies: transmission via HTTP response headers and persistence on client browsers.
- Why sessions are essential for sensitive state data: user details stay secure on the server while the client holds only an encrypted session token.
- How to configure session persistence options including secrets, max age, and session destruction.

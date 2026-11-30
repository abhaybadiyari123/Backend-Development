# Experiment 12B – Sessions and Cookies

Implemented a user authentication and session management workflow using `express-session` and `cookie-parser`. Stored authenticated user sessions on the server and user theme preferences as client cookies, with secure session destruction on logout.

## What We Have Used in This
- **express-session Middleware:** Server-side session management with configurable session secrets, `resave`, and `saveUninitialized` settings.
- **cookie-parser Middleware:** Parsing HTTP cookie headers into accessible `req.cookies` properties.
- **Cookie Settings:** Setting cookies via `res.cookie()` with attributes like `maxAge` and `httpOnly: true`.
- **Session API:** `req.session.username` assignment and `req.session.destroy()` for user logout.
- **Express Routes:** Route protection checking active session data before rendering protected views.

## What I Learned from This
- The critical distinction between cookies and sessions: cookies are stored in the client browser, while sessions live on the server with only a session ID in the cookie.
- How session cookies enable persistent authentication across multiple HTTP requests.
- Why security flags like `httpOnly` protect cookies from client-side script access (preventing XSS cookie theft).
- How to properly terminate a session and purge associated cookies upon user logout.

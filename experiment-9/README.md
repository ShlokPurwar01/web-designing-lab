# Experiment 09 — Secure User Authentication

**Aim:** Implement registration, login, protected profile and logout using Node.js, Express, MongoDB and JWT.

**Resources:** VS Code, Node.js, Express.js, MongoDB, Mongoose, JWT, bcryptjs and browser.

## Run locally
1. Install Node.js and start MongoDB.
2. Copy `.env.example` to `.env` and set `MONGO_URI` and a strong `JWT_SECRET`.
3. Run `npm install`, then `npm start`.
4. Open `http://localhost:5000`.

## Routes
- `POST /api/register` — hashes the password and creates a user.
- `POST /api/login` — verifies credentials and sets an HTTP-only JWT cookie.
- `GET /api/profile` — returns the logged-in user's profile.
- `POST /api/logout` — clears the authentication cookie.

Passwords are stored as bcrypt hashes. Never commit the real `.env` file. The MongoDB database must be running for the application to start.

**Result:** Secure registration, login, protected profile and logout endpoints are implemented.
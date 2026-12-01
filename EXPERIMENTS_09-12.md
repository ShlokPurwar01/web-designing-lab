# Web Designing Lab — Experiments 09–12
**Student:** Shlok Purwar

Experiments 09–12 are added as new work. Experiments 01–08 are intentionally left unchanged.

## Experiment 09 — User Authentication
**Aim:** Implement registration, login, protected profile and logout using Node.js, Express, MongoDB and JWT.
**Resources:** VS Code, Node.js, Express, MongoDB, Mongoose, bcryptjs, jsonwebtoken, cookie-parser.
**Files in source archive:** `server.js`, `models/User.js`, `middleware/auth.js`, `public/index.html`, `public/style.css`, `public/app.js`, `.env.example`, `package.json`.
**Key logic:**
```js
const hash = await bcrypt.hash(password, 10);
const user = await User.create({ name, email, password: hash });
const valid = await bcrypt.compare(password, user.password);
const token = jwt.sign({ id: user.id }, process.env.JWT_SECRET, { expiresIn: "1h" });
res.cookie("token", token, { httpOnly: true, sameSite: "strict" });
```
Routes: POST /register, POST /login, GET /profile (JWT protected), POST /logout. Passwords are hashed; JWT_SECRET and MONGO_URI belong in a local .env file and must not be committed.
**Result:** Registration, login, protected profile and logout are implemented.

## Experiment 10 — Static and Dynamic Website Deployment
**Aim:** Prepare a static website for Netlify and a dynamic Express website for a Node.js cloud host such as AWS Elastic Beanstalk.
**Files:** `server.js`, `public/index.html`, `public/style.css`, `public/app.js`, `netlify.toml`, `package.json`.
**Static deployment:** Import the repository in Netlify and set the publish directory to `experiment-10/public`.
**Dynamic deployment:** Deploy the folder to a Node.js host, install dependencies and run `npm start`. Test /api/health, POST /api/register and GET /api/students.
**Important:** The demo uses in-memory storage, so records reset when the server restarts. No public URL is claimed until deployed in the hosting account.
**Result:** Static and dynamic deployment configurations are prepared.

## Experiment 11 — Website Performance Optimization
**Aim:** Improve performance through caching, minification, compression and lazy loading.
**Files:** `server.js`, `public/index.html`, `public/style.min.css`, `public/app.min.js`, `package.json`.
**Caching and compression:**
```js
app.use(compression());
app.use(express.static("public", { maxAge: "1d", etag: true }));
```
**Lazy loading:**
```html
<img src="campus.jpg" alt="College building" loading="lazy">
```
CSS and JavaScript are served as compact files; the script uses defer. Test cache headers and compressed responses in browser developer tools.
**Result:** Browser caching, compressed responses, compact assets and lazy-loaded images reduce page loading work.

## Experiment 12 — MERN Full-Stack Cloud Application
**Aim:** Build a community-help application using MongoDB, Express, React and Node.js, ready for cloud deployment.
**Files:** `server/server.js`, `server/models/Request.js`, `server/routes/requests.js`, `client/src/main.jsx`, `client/src/style.css`, `client/package.json`, `.env.example`.
**Features:** React form to create help requests; Express API to list, create and delete requests; MongoDB persistence through Mongoose.
**Routes:** GET /api/requests, POST /api/requests, DELETE /api/requests/:id, GET /api/health.
**Mongoose model:**
```js
const schema = new mongoose.Schema({
  title: { type: String, required: true },
  description: { type: String, required: true },
  category: { type: String, default: "General" },
  createdBy: { type: String, default: "Shlok Purwar" }
}, { timestamps: true });
```
**Run locally:** Start MongoDB, copy .env.example to .env, set MONGO_URI, install dependencies in the root and client folders, then run `npm run dev`.
**Cloud deployment:** Build the client, set NODE_ENV=production, MONGO_URI and PORT on the Node.js host, and deploy the server with the production build. A live URL is not claimed until deployed.
**Result:** A MERN application with React frontend, Express API and MongoDB storage is prepared for cloud deployment.

## Source package
The complete runnable source files for all four experiments are supplied in the accompanying `experiments-09-12-source.zip` archive.
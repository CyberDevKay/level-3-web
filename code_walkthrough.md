# Code Walkthrough: Express + MongoDB + JWT Authentication App

This document explains every file in your project, line by line, in the order
a request actually flows through the system: **server setup → routes →
database model → controller logic → frontend pages**.

---

## 1. `index.js` — The Entry Point

This is the file that boots up the whole server.

```js
const express = require('express');
const app = express();
```
- Imports the Express framework and creates an `app` object. This `app` is
  the central object you attach routes and middleware to.

```js
require("dotenv").config();
```
- Loads variables from a `.env` file into `process.env`. This is how
  `PORT` and `MONGO_URI` (used further down) get their values without
  hardcoding secrets into the code.

```js
const userRouter = require("./routes/user.router");
const mongoose = require("mongoose");
const cors = require("cors");
```
- `userRouter`: imports the router file that defines `/register`, `/login`,
  `/dashboard` endpoints (explained in section 2).
- `mongoose`: the library used to talk to MongoDB.
- `cors`: middleware that allows your frontend (running on a different
  origin/port, e.g. opened as a local HTML file) to make requests to this
  API without the browser blocking them.

```js
app.use(cors());
```
- Applies CORS to **every** route, with default settings (allow all
  origins). Convenient for development, but worth tightening for
  production.

```js
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
```
- `express.urlencoded`: parses form-encoded request bodies (e.g. classic
  HTML `<form>` submissions) into `req.body`.
- `express.json()`: parses JSON request bodies into `req.body`. Your
  frontend pages send JSON, so this is the one actually doing the work for
  `register`/`login`.

```js
app.use("/api/user", userRouter);
```
- Mounts the user router under the `/api/user` prefix. So a route defined
  as `POST /register` inside the router becomes `POST /api/user/register`.

```js
const port = process.env.PORT;
const mongoURI = process.env.MONGO_URI;
```
- Reads the port number and MongoDB connection string from environment
  variables (set in your `.env` file, loaded earlier by `dotenv`).

```js
mongoose
  .connect(mongoURI, {dbName:'users'})
  .then(() => {
    console.log("Connected to MongoDB");
  })
  .catch((err) => {
    console.log(err);
  });
```
- Connects to MongoDB using the URI, explicitly targeting a database named
  `users`. `.then()` logs success; `.catch()` logs any connection error.
  Note: the app still calls `app.listen()` below regardless of whether this
  connection succeeds — there's no logic that stops the server from
  starting if the database fails to connect.

```js
app.listen(port, () => {
  console.log(`Example app listening on port ${port}`);
});
```
- Starts the HTTP server listening on the configured port.

---

## 2. `user.router.js` — Defining the Routes

This file maps URLs + HTTP methods to controller functions.

```js
const express = require("express");
const {
  register,
  login,
  dashboard,
} = require("../controllers/user.controller");
const router = express.Router();
```
- Imports Express's `Router`, which lets you group routes in their own file
  instead of cluttering `index.js`.
- Destructures the three handler functions (`register`, `login`,
  `dashboard`) out of the controller file.

```js
router.post("/register", register);
router.post("/login", login);
router.get("/dashboard", dashboard);
```
- `POST /register` → runs the `register` function when a signup form is
  submitted.
- `POST /login` → runs `login` when a user logs in.
- `GET /dashboard` → runs `dashboard` when the dashboard page asks "who am
  I?" using a token.

```js
module.exports = router;
```
- Exports the configured router so `index.js` can mount it.

---

## 3. `user.model.js` — The Database Schema

This defines what a "User" document looks like in MongoDB and adds
automatic password hashing.

```js
const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
```
- `mongoose`: used to define the schema/model.
- `bcryptjs`: used to hash passwords so plain-text passwords are never
  stored in the database.

```js
const userSchema = new mongoose.Schema({
  firstName: { type: String, required: true },
  lastName: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
});
```
- Declares the shape of every user document: four required string fields.
  `unique: true` on `email` tells MongoDB to enforce that no two users can
  share the same email (it creates a unique index).

```js
userSchema.pre("save", async function () {
  try {
    const salt_round = 10;
    const rawPassword = this.password;
    const hashedPassword = await bcrypt.hash(rawPassword, salt_round);
    this.password = hashedPassword;
    console.log(this.password, hashedPassword);
    // next();
  } catch (err) {
    // next(err);
    return err;
  }
});
```
- A **pre-save hook**: this function runs automatically right before any
  user document is saved to the database.
- `this` refers to the document being saved (because of the `function`
  keyword, not an arrow function — arrow functions don't get their own
  `this`).
- It takes the plain-text password, hashes it with bcrypt using a "cost
  factor" of 10 (higher = slower but more secure), and overwrites
  `this.password` with the hash before it's persisted.
- **Worth noticing:** the `next()` calls are commented out. In older
  Mongoose middleware style, you call `next()` to signal "done, continue
  saving." Here the function is `async`, and modern Mongoose treats an
  `async` pre-hook as done when its promise resolves — so omitting `next()`
  works in this case, but the leftover commented code suggests this was
  copied from an older callback-style example. Also, if hashing throws,
  `return err` just returns the error as a value rather than rejecting the
  promise or calling `next(err)`, so the save would proceed with an
  **unhashed** password on error instead of being stopped.

```js
const User = mongoose.model("User", userSchema);
module.exports = User;
```
- Compiles the schema into a usable Model named `"User"` (Mongoose will
  store it in a collection called `users`), then exports it so the
  controller can use it to query/save users.

---

## 4. `user.controller.js` — The Business Logic

This is where the actual request-handling logic lives.

```js
const User = require("../models/user.model");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
```
- Imports the `User` model, bcrypt (for password comparison), and
  `jsonwebtoken` (for creating/verifying login tokens).

### `register`
```js
const register = async (req, res) => {
  try {
    console.log(req.body);
    const newUser = new User(req.body);
    const result = await newUser.save();
    res.send({ message: "User Registered Successfully" });
  } catch (err) {
    res.send({ message: err.message });
  }
};
```
- Logs the incoming body for debugging.
- Creates a new `User` instance directly from whatever the client sent
  (`req.body`) — this means firstName, lastName, email, password are taken
  as-is from the request.
- `.save()` triggers the `pre("save")` hook from the model, which hashes
  the password before writing to MongoDB.
- On success, sends a simple success message. On failure (e.g. duplicate
  email, missing field), it sends the raw error message back to the
  client — handy for debugging, but exposing raw error internals to the
  client isn't ideal for production.

### `login`
```js
const login = async (req, res) => {
  try {
    console.log(req.body);
    const { email, password } = req.body;
    const user = await User.findOne({ email });
    if (!user) return res.send({ message: "user does not exist" });

    const verify = await bcrypt.compare(password, user.password);
    if (!verify) return res.send({ message: "password does not match" });

    const token = jwt.sign({ data: user }, "myverytopsecret", {
      expiresIn: "1600s",
    });
    console.log(token);
    res.send({ message: "user logged in successfully", token: token });
  } catch (err) {
    console.log(err);
    res.send({ message: err.message });
  }
};
```
- Pulls `email` and `password` out of the request body.
- Looks up a user by email. If none is found, responds with a "does not
  exist" message.
- Uses `bcrypt.compare` to check the submitted plain-text password against
  the stored hash (this is why passwords are hashed, not encrypted — you
  never decrypt them, you just compare hashes).
- If the password matches, it signs a **JWT** containing the entire `user`
  document (including the hashed password!) as payload, using the secret
  string `"myverytopsecret"`, expiring in 1600 seconds (~26.5 minutes).
- Sends the token back to the client, which the frontend stores and uses
  for future authenticated requests.
- **Worth noticing:** embedding the full `user` object (with the password
  hash) inside the JWT payload means that hash travels to the browser and
  is readable by anyone who decodes the token (JWTs are signed, not
  encrypted — their payload is just base64, not secret). A more typical
  pattern signs only non-sensitive fields like `{ id: user._id, email:
  user.email }`. The hardcoded secret string is also something you'd
  normally move into an environment variable, same as `MONGO_URI`.

### `dashboard`
```js
const dashboard = (req, res) => {
  const token = req.headers.authorization.split(" ")[1];
  console.log(token);
  const decoded = jwt.verify(token, "myverytopsecret");
  console.log(decoded);
  res.send("dashboard");
};
```
- Reads the `Authorization` header, which the frontend sends as
  `Bearer <token>`. Splitting on the space and taking index `[1]` extracts
  just the token part.
- `jwt.verify` checks the token's signature against the same secret used to
  sign it, and decodes the payload if valid (throws if invalid/expired).
- Sends back the plain string `"dashboard"`.
- **Worth noticing:** this function isn't wrapped in `try/catch`. If the
  `Authorization` header is missing entirely, `req.headers.authorization`
  is `undefined`, and calling `.split(" ")` on `undefined` throws — which
  would crash this handler with an unhandled exception rather than
  returning a clean error response. Also, the decoded payload is never
  sent back in the response — it's only logged to the server console —
  even though `dashboard.html` (see below) expects `data.email` to come
  back from this endpoint.

```js
module.exports = { register, login, dashboard };
```
- Exports all three handlers so the router can use them.

---

## 5. `signup.html` — The Signup Page

```html
<input type="text" name="firstName" id="firstName" />
<input type="text" name="lastName" id="lastName" />
<input type="text" name="email" id="email" />
<input type="password" name="password" id="password" />
<button onclick="submit()">Submit</button>
```
- A plain, unstyled form (note: it's not actually a `<form>` element — the
  real `<form>` tag is commented out — these are just standalone inputs).
  Each input has an `id` so JavaScript can read its value directly.
- The button calls a JavaScript function named `submit` when clicked.

```js
const submit = async () => {
  const firstName = document.getElementById("firstName").value;
  const lastName = document.getElementById("lastName").value;
  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;

  console.log({ firstName, lastName, email, password });
  const res = await fetch("http://localhost:3100/api/user/register", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      firstName,
      lastName,
      email,
      password,
    }),
  });
  const data = await res.json();
  console.log(data);
  if (data.token) {
    localStorage.setItem("token", data.token);
    window.location.href = "/dashboard.html";
  } else {
    alert(data.message);
  }
};
```
- Reads all four field values from the DOM.
- Sends them as JSON to the `/api/user/register` endpoint.
- Parses the JSON response.
- **Worth noticing:** the `register` controller never sends back a
  `token` (only `{ message: "User Registered Successfully" }`), so
  `data.token` will always be `undefined` here, and this code will always
  fall into the `else` branch and `alert(data.message)` — even on a
  successful registration. The redirect-to-dashboard logic seems to have
  been copied from the login page but doesn't actually apply to
  registration.
- **Note on `submit`:** naming the function `submit` shadows the browser's
  built-in `HTMLFormElement.submit()`. It works here only because there's
  no real `<form>` element wrapping these inputs; if there were, this
  naming could cause conflicts.

---

## 6. `login.html` — The Login Page

```html
<input type="text" name="email" id="email" />
<input type="password" name="password" id="password" />
<button onclick="submit()">Submit</button>
```
- Same pattern as signup: two inputs, one button triggering a `submit`
  function.

```js
const submit = async () => {
  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;

  const res = await fetch("http://localhost:3100/api/user/login", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      email,
      password,
    }),
  });
  const data = await res.json();
  console.log(data);
  if (data.token) {
    localStorage.setItem("token", data.token);
    window.location.href = "/dashboard.html";
  } else {
    alert(data.message);
  }
};
```
- Sends email/password to `/api/user/login`.
- If the response includes a `token` (which the `login` controller *does*
  send on success), it's saved into `localStorage` — the browser's
  persistent key-value storage — and the user is redirected to the
  dashboard.
- Otherwise, shows whatever message the server sent (e.g. "user does not
  exist", "password does not match").

---

## 7. `dashboard.html` — The Protected Page

```html
<body>
welcome <span id="userInfo"></span>
</body>
```
- A simple page with an empty `<span>` meant to be filled in with the
  user's info once it's fetched.

```js
const getUser = async () => {
  const token = localStorage.getItem("token");
  if (!token) {
    alert("No token found. Please login first.");
    window.location.href = "/login.html";
    return;
  }
```
- Reads the token saved during login. If there isn't one, the user is
  bounced back to the login page immediately — a basic client-side route
  guard.

```js
  try {
    const res = await fetch("http://localhost:3100/api/user/dashboard", {
      method: "GET",
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    const data = await res.json();

    if (data.email) {
      document.getElementById("userInfo").textContent = data.email;
    } else {
      alert(data.message || "Failed to fetch user data");
      window.location.href = "/login.html";
    }
  } catch (error) {
    console.error("Error fetching user:", error);
    alert("An error occurred. Please try again.");
  }
};
getUser();
```
- Calls the `/api/user/dashboard` endpoint, attaching the token in the
  standard `Bearer <token>` format the server expects.
- Expects the response to be JSON with an `email` field, and displays it.
- **Worth noticing:** two mismatches with the backend here:
  1. `dashboard` controller calls `res.send("dashboard")` — a plain string,
     not JSON, and not `res.json(...)`. `res.json()` on the client
     (`res.json()` in this fetch call) will fail to parse it as the JSON
     shape it expects, or at best parse it into something with no `.email`
     field.
  2. Even if it were JSON, the controller never includes `email` (or
     anything from `decoded`) in the response body — it only logs `decoded`
     to the server console.
  - As written, every dashboard visit will hit the `else` branch, alert
    "Failed to fetch user data" (or a parsing error caught by `catch`), and
    redirect back to login — meaning the dashboard page can't actually
    display the logged-in user's email yet.

---

## Summary: How a Request Flows End-to-End

1. **Signup** (`signup.html`) → `POST /api/user/register` → `register()` in
   the controller → `new User(...).save()` → Mongoose's `pre("save")` hook
   hashes the password → document stored in MongoDB.
2. **Login** (`login.html`) → `POST /api/user/login` → `login()` →
   `User.findOne` + `bcrypt.compare` → on success, a JWT is signed and
   returned → frontend stores it in `localStorage`.
3. **Dashboard** (`dashboard.html`) → `GET /api/user/dashboard` with
   `Authorization: Bearer <token>` → `dashboard()` verifies the token with
   `jwt.verify` → currently just logs the decoded payload and sends back
   the string `"dashboard"` rather than the user's data the frontend is
   expecting.

## Quick List of Things to Revisit
- `dashboard` controller should return JSON (e.g. `res.json({ email:
  decoded.data.email })`) and should be wrapped in a `try/catch` to handle
  a missing/invalid `Authorization` header gracefully.
- JWT secret (`"myverytopsecret"`) and Mongo URI should both come from
  environment variables consistently; right now the secret is hardcoded
  in two places in the controller.
- Signing the entire `user` document (including the password hash) into
  the JWT payload is unnecessary exposure — sign only the fields you need.
- `signup.html`'s success/redirect logic assumes a `token` comes back from
  registration, but the `register` controller never sends one.
- The commented-out `next()`/`next(err)` calls in the Mongoose pre-save
  hook are leftover from a different middleware style and the `catch`
  block's `return err` doesn't actually stop a failed hash from silently
  proceeding.

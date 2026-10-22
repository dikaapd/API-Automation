# API-Automation

Automated API tests for the **Belajar Bareng** user-management API, written with [Mocha](https://mochajs.org/) and [Chai](https://www.chaijs.com/) and reported with [Mochawesome](https://github.com/adamgruber/mochawesome). This is the Session 7 homework project.

- **API under test:** `https://belajar-bareng.onrender.com/api`
- **Test style:** plain Node.js `fetch` calls (Node 18+), no extra HTTP client

## Project Structure

```
API-Automation/
├── API-Automation_Session7/
│   ├── GetMethod.js              # Login + GET /users
│   ├── PostMethod-negative.js    # POST /add-user failure cases
│   └── PostMethod-positive.js    # POST /add-user success case
├── mochawesome-report/           # Generated HTML/JSON test report
├── package.json                  # Scripts, dependencies, base URL config
└── package-lock.json
```

## Prerequisites

- [Node.js](https://nodejs.org/) **18 or newer** (needed for the built-in `fetch`)
- npm (bundled with Node.js)

## Installation

```bash
git clone https://github.com/dikaapd/Homework-session7.git
cd Homework-session7
npm install
```

## Running the Tests

```bash
npm run API-Automation_Session7
```

This runs every test file in `API-Automation_Session7/` and writes a report to `mochawesome-report/`. Open `mochawesome-report/mochawesome.html` in a browser to view it.

To run a single file:

```bash
npx mocha API-Automation_Session7/GetMethod.js
```

> Run tests through `npm run` or `npm test`-style scripts. The base URL is read from `process.env.npm_package_config_baseUrl`, which npm only sets when it launches the script. Running `npx mocha` directly will leave `baseUrl` undefined unless you set it yourself:
>
> ```bash
> npm_package_config_baseUrl=https://belajar-bareng.onrender.com/api npx mocha API-Automation_Session7/GetMethod.js
> ```

## Configuration

The API base URL lives in `package.json`:

```json
"config": {
  "baseUrl": "https://belajar-bareng.onrender.com/api"
}
```

Change it there to point the tests at a different environment.

## Test Coverage

Every suite logs in first as `admin` / `admin` and reuses the returned bearer token.

| File | Suite | Test | Expected result |
| --- | --- | --- | --- |
| `GetMethod.js` | View User Feature | Login Valid | `200`, message `Login successful` |
| | | Get User | `200` on `GET /users` |
| `PostMethod-positive.js` | Add User Feature | Login Valid | `200`, message `Login successful` |
| | | Add User positive | `201`, message `User successfully added, Hi Test User 1!` |
| `PostMethod-negative.js` | Add User Feature | Login Valid | `200`, message `Login successful` |
| | | Empty Username | `400`, error `Missing username or age` |
| | | Invalid Age (`"abc"`) | `400`, message `Age must be numeric, not text!` |
| | | Duplicate Username | `409`, error `Username already exists` |

### Endpoints used

| Method | Endpoint | Auth |
| --- | --- | --- |
| `POST` | `/login` | None |
| `GET` | `/users` | Bearer token |
| `POST` | `/add-user` | Bearer token |

## Known Issues

- **Duplicate Username test depends on test order.** It tries to add `Test User 1`, which is only created by `PostMethod-positive.js`. Mocha loads files alphabetically, so `PostMethod-negative.js` runs first. On a fresh server the user doesn't exist yet, the API returns `201` instead of `409`, and the test fails. The last saved report shows exactly this (7 of 8 passing). Possible fixes:
  - create `Test User 1` in a `before` hook inside the negative suite, or
  - rename the files so the positive test runs first (e.g. `1-PostMethod-positive.js`).
- **The tests aren't repeatable against a persistent server.** Once `Test User 1` exists, the positive test will fail with a duplicate error on the next run unless the API resets its data.
- **The hosted API is on Render's free tier**, so the first request after idle time can be slow. If tests time out, raise Mocha's timeout, e.g. `--timeout 20000`.
- **Credentials are hard-coded** in the test files. Consider moving them into environment variables if this project grows.

## Tech Stack

| Package | Purpose |
| --- | --- |
| `mocha` | Test runner |
| `chai` | Assertions (`expect`) |
| `mochawesome` | HTML/JSON test reports |
| `ajv` | JSON schema validation (installed, not yet used in the tests) |
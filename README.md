# API Automation: Belajar Bareng User API

[![API tests](https://github.com/dikaapd/API-Automation/actions/workflows/api-tests.yml/badge.svg)](https://github.com/dikaapd/API-Automation/actions/workflows/api-tests.yml)

Automated REST API tests for the **Belajar Bareng** user-management API. The suite covers login with a bearer token, reading users, and adding users with positive and negative cases.

| | |
| --- | --- |
| **API under test** | `https://belajar-bareng.onrender.com/api` |
| **Stack** | Node.js 22 (built-in `fetch`), Mocha, Chai, Mochawesome |
| **CI** | GitHub Actions runs the stable suite on every push and pull request, runs the known-bug tests separately, and uploads the HTML report |

## Test cases

| ID | Endpoint | Scenario | Expected result |
| --- | --- | --- | --- |
| TC-API-01 | `POST /login` | Valid credentials | `200`, message `Login successful`, token returned |
| TC-API-02 | `GET /users` | Valid bearer token | `200` |
| TC-API-03 | `POST /add-user` | New, unique username | `201`, message `User successfully added, Hi <name>!` |
| TC-API-04 | `POST /add-user` | Empty username | `400`, error `Missing username or age` |
| TC-API-05 | `POST /add-user` | Age is text (`"abc"`) | `400`, message `Age must be numeric, not text!` (known bug BUG-API-01) |
| TC-API-06 | `POST /add-user` | Username that already exists | `409`, error `Username already exists` (known bug BUG-API-02) |

Each test creates its own data with a unique username, so the suite gives the same result on every run and does not depend on test order.

## Known bugs

Two tests are tagged `@KNOWN_BUG`. They describe the API's expected behaviour and fail because of open defects. CI runs them on every build in a separate step that does not fail the job, so a fix shows up as soon as it lands.

| ID | Test | Expected | Actual (23 Dec 2026) | Notes |
| --- | --- | --- | --- | --- |
| BUG-API-01 | TC-API-05 | `400`, `Age must be numeric, not text!` | `201`, user saved with `"age": "abc"` | Regression: the August 2026 run returned `400`. Invalid data is stored. |
| BUG-API-02 | TC-API-06 | `409`, `Username already exists` | `400`, `Username "<name>" already exists!` | Duplicate is still rejected, but with the wrong status code and a changed message. |

## Project structure

```
API-Automation/
├── tests/
│   ├── helpers/api.js            # Base URL, login, add-user helpers, unique test data
│   ├── get-users.test.js         # TC-API-01, TC-API-02
│   ├── add-user-positive.test.js # TC-API-03
│   └── add-user-negative.test.js # TC-API-04 to TC-API-06
├── .github/workflows/api-tests.yml
├── .mocharc.json                 # Test file pattern and timeout
└── package.json
```

## How to run

Requirements: Node.js 22.12 or newer and npm.

```bash
git clone https://github.com/dikaapd/API-Automation.git
cd API-Automation
npm ci

npm test                  # run all tests, including known bugs
npm run test:stable       # run all tests except known bugs
npm run test:known-bugs   # run only the known-bug tests
npm run test:report       # stable tests with an HTML report
```

Open `mochawesome-report/index.html` to see the report. The report from each CI run can be downloaded from the **Actions** tab.

### Configuration

Defaults point at the public Belajar Bareng demo API. Override them with environment variables:

| Variable | Default |
| --- | --- |
| `API_BASE_URL` | `https://belajar-bareng.onrender.com/api` |
| `API_USERNAME` | `admin` (public demo account) |
| `API_PASSWORD` | `admin` (public demo account) |

In CI, the workflow reads `API_USERNAME` and `API_PASSWORD` from the repository secrets (**Settings > Secrets and variables > Actions**).

> The API runs on a free Render instance that sleeps when idle, so the first request can take up to a minute. The test timeout is set to 60 seconds for this reason.

## Related projects

- [LoadTest](https://github.com/dikaapd/LoadTest): the same API under load with Apache JMeter
- [QA portfolio overview](https://github.com/dikaapd)

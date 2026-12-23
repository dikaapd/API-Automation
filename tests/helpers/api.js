// Shared settings and helpers for the Belajar Bareng API tests.
// Values can be overridden with environment variables, so the same
// suite can run against another environment without code changes.
const BASE_URL =
  process.env.API_BASE_URL || "https://belajar-bareng.onrender.com/api";

// Public demo account of the Belajar Bareng training API.
const API_USERNAME = process.env.API_USERNAME || "admin";
const API_PASSWORD = process.env.API_PASSWORD || "admin";

async function login(username = API_USERNAME, password = API_PASSWORD) {
  return fetch(`${BASE_URL}/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ username, password }),
  });
}

async function getToken() {
  const response = await login();
  if (response.status !== 200) {
    const body = await response.text();
    throw new Error(`Login failed with HTTP ${response.status}: ${body}`);
  }
  const data = await response.json();
  return data.token;
}

async function addUser(token, payload) {
  return fetch(`${BASE_URL}/add-user`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(payload),
  });
}

// Unique name per run, so tests do not depend on data left by earlier runs.
function uniqueUsername(prefix = "QA User") {
  return `${prefix} ${Date.now()}-${Math.floor(Math.random() * 1000)}`;
}

module.exports = { BASE_URL, login, getToken, addUser, uniqueUsername };

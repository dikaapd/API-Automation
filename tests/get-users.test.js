const { expect } = require("chai");
const { BASE_URL, login, getToken } = require("./helpers/api");

describe("View User feature", function () {
  let token;

  it("TC-API-01 Login with valid credentials returns a token", async function () {
    const response = await login();
    expect(response.status).to.equal(200);

    const data = await response.json();
    expect(data.message).to.equal("Login successful");
    expect(data.token).to.be.a("string").and.not.be.empty;
  });

  it("TC-API-02 GET /users with a valid token returns 200", async function () {
    token = await getToken();
    const response = await fetch(`${BASE_URL}/users`, {
      headers: { Authorization: `Bearer ${token}` },
    });

    expect(response.status).to.equal(200);
  });
});

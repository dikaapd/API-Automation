const { expect } = require("chai");
const { getToken, addUser, uniqueUsername } = require("./helpers/api");

describe("Add User feature (negative)", function () {
  let token;

  before(async function () {
    token = await getToken();
  });

  it("TC-API-04 Empty username returns 400", async function () {
    const response = await addUser(token, { username: "", age: 25 });

    const data = await response.json();
    expect(response.status, JSON.stringify(data)).to.equal(400);
    expect(data.error).to.equal("Missing username or age");
  });

  // Known bug BUG-API-01 (found 23 Dec 2026): the API now accepts a text age and returns 201.
  it("TC-API-05 Non-numeric age returns 400 @KNOWN_BUG", async function () {
    const response = await addUser(token, {
      username: uniqueUsername(),
      age: "abc",
    });

    const data = await response.json();
    expect(response.status, JSON.stringify(data)).to.equal(400);
    expect(data.message).to.equal("Age must be numeric, not text!");
  });

  // Known bug BUG-API-02 (found 23 Dec 2026): the API now returns 400 instead of 409.
  it("TC-API-06 Duplicate username returns 409 @KNOWN_BUG", async function () {
    // Arrange: create the user first, so the test does not rely on old data.
    const username = uniqueUsername();
    const first = await addUser(token, { username, age: 30 });
    expect(first.status, await first.clone().text()).to.equal(201);

    // Act: add the same username again.
    const response = await addUser(token, { username, age: 30 });

    const data = await response.json();
    expect(response.status, JSON.stringify(data)).to.equal(409);
    expect(data.error).to.equal("Username already exists");
  });
});

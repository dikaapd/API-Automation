const { expect } = require("chai");
const { getToken, addUser, uniqueUsername } = require("./helpers/api");

describe("Add User feature (negative)", function () {
  let token;

  before(async function () {
    token = await getToken();
  });

  it("TC-API-04 Empty username returns 400", async function () {
    const response = await addUser(token, { username: "", age: 25 });

    expect(response.status).to.equal(400);
    const data = await response.json();
    expect(data.error).to.equal("Missing username or age");
  });

  it("TC-API-05 Non-numeric age returns 400", async function () {
    const response = await addUser(token, {
      username: uniqueUsername(),
      age: "abc",
    });

    expect(response.status).to.equal(400);
    const data = await response.json();
    expect(data.message).to.equal("Age must be numeric, not text!");
  });

  it("TC-API-06 Duplicate username returns 409", async function () {
    // Arrange: create the user first, so the test does not rely on old data.
    const username = uniqueUsername();
    const first = await addUser(token, { username, age: 30 });
    expect(first.status).to.equal(201);

    // Act: add the same username again.
    const response = await addUser(token, { username, age: 30 });

    expect(response.status).to.equal(409);
    const data = await response.json();
    expect(data.error).to.equal("Username already exists");
  });
});

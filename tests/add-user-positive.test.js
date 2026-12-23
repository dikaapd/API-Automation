const { expect } = require("chai");
const { getToken, addUser, uniqueUsername } = require("./helpers/api");

describe("Add User feature (positive)", function () {
  let token;

  before(async function () {
    token = await getToken();
  });

  it("TC-API-03 Add a new user returns 201 and a greeting", async function () {
    const username = uniqueUsername();
    const response = await addUser(token, { username, age: 25 });

    const data = await response.json();
    expect(response.status, JSON.stringify(data)).to.equal(201);
    expect(data.message).to.equal(`User successfully added, Hi ${username}!`);
  });
});

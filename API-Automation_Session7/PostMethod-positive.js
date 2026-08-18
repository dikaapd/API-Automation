const { describe } = require("mocha");
const assert = require("assert");
const { expect } = require("chai");

const baseUrl = "https://belajar-bareng.onrender.com/api";
let token;

describe("Add User Feature", function () {
  it("Login Valid", async function () {
    const response = await fetch(`${baseUrl}/login`, {
      headers: {
        "Content-Type": "application/json",
      },
      method: "POST",
      body: JSON.stringify({
        username: "admin",
        password: "admin",
      }),
    });

    expect(response.status).to.equal(200);

    const data = await response.json();
    console.log(data);
    expect(data.message).to.eql("Login successful");

    token = data.token;
    // console.log(token);
  });

  it("Add User positive", async function () {
    const response = await fetch(`${baseUrl}/add-user`, {
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      method: "POST",
      body: JSON.stringify({
        username: "Test User 1",
        age: 999,
      }),
    });

    expect(response.status).to.equal(201);

    const data = await response.json();
    console.log(data);

    expect(data.message).to.eql("User successfully added, Hi Test User 1!");
  });
});

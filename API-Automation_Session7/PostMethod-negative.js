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

  it("Add User Negative - Empty Username", async function () {
    const response = await fetch(`${baseUrl}/add-user`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({
        username: "",
        age: 25,
      }),
    });

    const responseBody = await response.json();

    console.log(responseBody);

    expect(response.status).to.equal(400);
    expect(responseBody.error).to.equal("Missing username or age");
  });

  it("Add User Negative - Invalid Age", async function () {
    const response = await fetch(`${baseUrl}/add-user`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({
        username: "Test User 2",
        age: "abc",
      }),
    });

    const responseBody = await response.json();

    console.log("Status:", response.status);
    console.log("Response:", responseBody);

    expect(response.status).to.equal(400);
    expect(responseBody.message).to.equal("Age must be numeric, not text!");
  });

  it("Add User Negative - Duplicate Username", async function () {
    const response = await fetch(`${baseUrl}/add-user`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({
        username: "Test User 1",
        age: 999,
      }),
    });
    const responseBody = await response.json();

    console.log(responseBody);
    expect(response.status).to.equal(409);
    expect(responseBody).to.have.property("error");
    expect(responseBody.error).to.equal("Username already exists");
  });
});

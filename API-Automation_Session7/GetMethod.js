const { describe } = require("mocha");
const assert = require("assert");
const { expect } = require("chai");

const baseUrl = "https://belajar-bareng.onrender.com/api";

let token;

describe("View User Feature", function () {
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

  it("Get User", async function () {
    const response = await fetch(`${baseUrl}/users`, {
      headers: {
        "Content-Type": "application/json",
        authorization: `Bearer ${token}`,
      },
    });

    expect(response.status).to.equal(200);

    const data = await response.json();
    console.log(data);
  });
});

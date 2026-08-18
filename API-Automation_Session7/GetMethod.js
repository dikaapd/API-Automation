const { describe } = require("mocha");
const assert = require("assert");
const { expect } = require("chai");

let token;

describe("Login Feature", function () {
  it("Login Valid", async function () {
    const response = await fetch(
      "https://belajar-bareng.onrender.com/api/login",
      {
        headers: {
          "Content-Type": "application/json",
        },
        method: "POST",
        body: JSON.stringify({
          username: "admin",
          password: "admin",
        }),
      }
    );

    //  assert.strictEqual(response.status, 200);
    expect(response.status).to.equal(200);

    // Mencetak Response Body
    const data = await response.json();
    console.log(data);
    expect(data.message).to.eql("Login successful");

    // Simpan Token
    //token = data.token;
    console.log(token);
  });

  it("Get User", async function () {
    const response = await fetch(
      "https://belajar-bareng.onrender.com/api/users",
      {
        headers: {
          "Content-Type": "application/json",
          authorization: `Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VybmFtZSI6ImFkbWluIiwiaWF0IjoxNzg3MDM0MTEyLCJleHAiOjE3ODcwMzc3MTJ9.q1vywwALTlb8KtjKg1iFBy44vQljLwWRIwanbRakVbE`,
        },
      }
    );

    //  assert.strictEqual(response.status, 200);
    expect(response.status).to.equal(200);

    // Mencetak Response Body
    const data = await response.json();
   console.log(data);
  });
});
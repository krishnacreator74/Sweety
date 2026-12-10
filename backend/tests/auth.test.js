const request = require("supertest");
const app = require("../src/app");

describe("Authentication API", () => {
  test("should register a new user", async () => {
    const response = await request(app).post("/api/auth/signup").send({
      name: "Test User",
      email: "test@example.com",
      password: "password123",
    });

    expect(response.status).toBe(201);
    expect(response.body.user.email).toBe("test@example.com");
    expect(response.body.user.password_hash).toBeUndefined();
  });

  test("should reject duplicate email registration", async () => {
    const user = {
      name: "Test User",
      email: "test@example.com",
      password: "password123",
    };

    await request(app).post("/api/auth/signup").send(user);

    const response = await request(app).post("/api/auth/signup").send(user);

    expect(response.status).toBe(409);
  });

  test("should login with valid credentials", async () => {
    const user = {
      name: "Test User",
      email: "test@example.com",
      password: "password123",
    };

    await request(app).post("/api/auth/signup").send(user);

    const response = await request(app).post("/api/auth/login").send({
      email: user.email,
      password: user.password,
    });

    expect(response.status).toBe(200);
    expect(response.body.token).toBeDefined();
  });

  test("should reject incorrect password", async () => {
    await request(app).post("/api/auth/signup").send({
      name: "Test User",
      email: "test@example.com",
      password: "password123",
    });

    const response = await request(app).post("/api/auth/login").send({
      email: "test@example.com",
      password: "wrongpassword",
    });

    expect(response.status).toBe(401);
  });
});

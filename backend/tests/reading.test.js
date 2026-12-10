const request = require("supertest");
const app = require("../src/app");

async function createUser(email) {
  await request(app).post("/api/auth/signup").send({
    name: "Test User",
    email,
    password: "password123",
  });

  const response = await request(app).post("/api/auth/login").send({
    email,
    password: "password123",
  });

  return response.body.token;
}

function yesterday() {
  const date = new Date();
  date.setDate(date.getDate() - 1);

  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
}

function getReadings(body) {
  return Array.isArray(body) ? body : body.readings;
}

describe("Reading API", () => {
  test("should reject requests without authentication", async () => {
    const response = await request(app).get("/api/reading");

    expect(response.status).toBe(401);
  });

  test("should create a glucose reading", async () => {
    const token = await createUser("user1@example.com");

    const response = await request(app)
      .post("/api/reading")
      .set("Authorization", `Bearer ${token}`)
      .send({
        reading_date: yesterday(),
        slot: "Morning fasting",
        glucose_level: 110,
      });

    expect(response.status).toBe(201);
  });

  test("should retrieve the user's readings", async () => {
    const token = await createUser("user2@example.com");

    await request(app)
      .post("/api/reading")
      .set("Authorization", `Bearer ${token}`)
      .send({
        reading_date: yesterday(),
        slot: "Morning fasting",
        glucose_level: 110,
      });

    const response = await request(app)
      .get("/api/reading")
      .set("Authorization", `Bearer ${token}`);

    expect(response.status).toBe(200);
    expect(getReadings(response.body)).toHaveLength(1);
  });

  test("should update an existing reading", async () => {
    const token = await createUser("user3@example.com");

    await request(app)
      .post("/api/reading")
      .set("Authorization", `Bearer ${token}`)
      .send({
        reading_date: yesterday(),
        slot: "Morning fasting",
        glucose_level: 110,
      });

    const list = await request(app)
      .get("/api/reading")
      .set("Authorization", `Bearer ${token}`);

    const reading = getReadings(list.body)[0];

    const response = await request(app)
      .put(`/api/reading/${reading.id}`)
      .set("Authorization", `Bearer ${token}`)
      .send({
        reading_date: yesterday(),
        slot: "Morning fasting",
        glucose_level: 125,
      });

    expect(response.status).toBe(200);
  });

  test("should delete an existing reading", async () => {
    const token = await createUser("user4@example.com");

    await request(app)
      .post("/api/reading")
      .set("Authorization", `Bearer ${token}`)
      .send({
        reading_date: yesterday(),
        slot: "Morning fasting",
        glucose_level: 110,
      });

    const list = await request(app)
      .get("/api/reading")
      .set("Authorization", `Bearer ${token}`);

    const reading = getReadings(list.body)[0];

    const response = await request(app)
      .delete(`/api/reading/${reading.id}`)
      .set("Authorization", `Bearer ${token}`);

    expect(response.status).toBe(200);
  });

  test("should prevent users from accessing another user's readings", async () => {
    const ownerToken = await createUser("owner@example.com");
    const otherToken = await createUser("other@example.com");

    await request(app)
      .post("/api/reading")
      .set("Authorization", `Bearer ${ownerToken}`)
      .send({
        reading_date: yesterday(),
        slot: "Morning fasting",
        glucose_level: 110,
      });

    const ownerList = await request(app)
      .get("/api/reading")
      .set("Authorization", `Bearer ${ownerToken}`);

    const reading = getReadings(ownerList.body)[0];

    const updateResponse = await request(app)
      .put(`/api/reading/${reading.id}`)
      .set("Authorization", `Bearer ${otherToken}`)
      .send({
        reading_date: yesterday(),
        slot: "Morning fasting",
        glucose_level: 130,
      });

    expect(updateResponse.status).toBe(404);

    const otherList = await request(app)
      .get("/api/reading")
      .set("Authorization", `Bearer ${otherToken}`);

    expect(getReadings(otherList.body)).toHaveLength(0);
  });
});

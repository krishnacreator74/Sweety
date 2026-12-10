const request = require("supertest");
const app = require("../src/app");

async function createUser() {
  await request(app).post("/api/auth/signup").send({
    name: "Report Tester",
    email: "reports@example.com",
    password: "password123",
  });

  const response = await request(app).post("/api/auth/login").send({
    email: "reports@example.com",
    password: "password123",
  });

  return response.body.token;
}

function localDate(date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
}

describe("Reports API", () => {
  let token;

  beforeEach(async () => {
    token = await createUser();
  });

  test("should return an empty daily report", async () => {
    const response = await request(app)
      .get("/api/reading/reports/daily")
      .set("Authorization", `Bearer ${token}`);

    expect(response.status).toBe(200);
    expect(response.body.readings).toEqual([]);
    expect(response.body.stats.count).toBe(0);
  });

  test("should calculate daily minimum, maximum and average", async () => {
    const date = localDate(new Date());

    for (const [slot, glucose_level] of [
      ["Morning fasting", 100],
      ["After breakfast", 140],
      ["After lunch", 120],
    ]) {
      const insertResponse = await request(app)
        .post("/api/reading")
        .set("Authorization", `Bearer ${token}`)
        .send({ reading_date: date, slot, glucose_level });

      expect(insertResponse.status).toBe(201);
    }

    const response = await request(app)
      .get("/api/reading/reports/daily")
      .query({ date })
      .set("Authorization", `Bearer ${token}`);

    expect(response.status).toBe(200);
    expect(response.body.stats).toEqual({
      min: 100,
      max: 140,
      average: "120.0",
      count: 3,
    });
    expect(response.body.readings).toHaveLength(3);
  });

  test("should return month-to-date report", async () => {
    const response = await request(app)
      .get("/api/reading/reports/month-to-date")
      .set("Authorization", `Bearer ${token}`);

    expect(response.status).toBe(200);
    expect(response.body.readings).toEqual([]);
    expect(response.body.stats.count).toBe(0);
  });

  test("should return previous-month report", async () => {
    const response = await request(app)
      .get("/api/reading/reports/previous-month")
      .set("Authorization", `Bearer ${token}`);

    expect(response.status).toBe(200);
    expect(response.body.readings).toEqual([]);
    expect(response.body.stats.count).toBe(0);
  });
});

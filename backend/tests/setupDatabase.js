const pool = require("../src/config/db");

beforeAll(async () => {
  await pool.query(`
    CREATE TABLE IF NOT EXISTS users (
      id SERIAL PRIMARY KEY,
      name VARCHAR(255) NOT NULL,
      email VARCHAR(255) UNIQUE NOT NULL,
      password_hash VARCHAR(255) NOT NULL
    );

    CREATE TABLE IF NOT EXISTS readings (
      id SERIAL PRIMARY KEY,
      user_id INTEGER NOT NULL REFERENCES users(id),
      reading_date DATE NOT NULL,
      slot VARCHAR(30) NOT NULL,
      glucose_level INTEGER NOT NULL CHECK (glucose_level BETWEEN 40 AND 600),
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      CONSTRAINT valid_reading_slot CHECK (
        slot IN (
          'Morning fasting',
          'After breakfast',
          'After lunch',
          'After dinner'
        )
      ),
      CONSTRAINT unique_daily_slot UNIQUE (user_id, reading_date, slot)
    );
  `);
});

afterAll(async () => {
  await pool.end();
});

beforeEach(async () => {
  await pool.query("TRUNCATE TABLE readings, users RESTART IDENTITY CASCADE");
});

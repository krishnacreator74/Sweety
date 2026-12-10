require("dotenv").config();

const { Pool } = require("pg");
const bcrypt = require("bcrypt");

const pool = new Pool();

async function seed() {
  const client = await pool.connect();

  try {
    await client.query("BEGIN");

    const passwordHash = await bcrypt.hash("SweetyDemo123!", 10);

    // Create or update demo user
    const userResult = await client.query(
      `INSERT INTO users (name, email, password_hash)
       VALUES ($1, $2, $3)
       ON CONFLICT (email)
       DO UPDATE SET
         name = EXCLUDED.name,
         password_hash = EXCLUDED.password_hash
       RETURNING id`,
      ["Demo User", "demo@sweety.com", passwordHash],
    );

    const userId = userResult.rows[0].id;

    // Sample readings for today and yesterday
    const readings = [
      ["CURRENT_DATE", "Morning fasting", 105],
      ["CURRENT_DATE", "After breakfast", 142],
      ["CURRENT_DATE", "After lunch", 135],
      ["CURRENT_DATE", "After dinner", 128],
      ["CURRENT_DATE - INTERVAL '1 day'", "Morning fasting", 110],
      ["CURRENT_DATE - INTERVAL '1 day'", "After breakfast", 150],
      ["CURRENT_DATE - INTERVAL '1 day'", "After lunch", 138],
      ["CURRENT_DATE - INTERVAL '1 day'", "After dinner", 125],
    ];

    for (const [dateExpression, slot, glucoseLevel] of readings) {
      await client.query(
        `INSERT INTO readings
          (user_id, reading_date, slot, glucose_level)
         VALUES (
           $1,
           (${dateExpression})::date,
           $2,
           $3
         )
         ON CONFLICT (user_id, reading_date, slot)
         DO UPDATE SET glucose_level = EXCLUDED.glucose_level`,
        [userId, slot, glucoseLevel],
      );
    }

    await client.query("COMMIT");

    console.log("Database seeded successfully!");
    console.log("Demo email: demo@sweety.com");
    console.log("Demo password: SweetyDemo123!");
  } catch (error) {
    await client.query("ROLLBACK");
    console.error("Seeding failed:", error);
    process.exitCode = 1;
  } finally {
    client.release();
    await pool.end();
  }
}

seed();

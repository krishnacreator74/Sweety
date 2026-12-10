const express = require("express");
const middleware = require("../middleware/authMiddleware");
const pool = require("../config/db");

const router = express.Router();
router.use(middleware);

const validSlots = [
  "Morning fasting",
  "After breakfast",
  "After lunch",
  "After dinner",
];

router.post("/", async (req, res) => {
  const { reading_date, slot, glucose_level } = req.body;

  if (reading_date == null || slot == null || glucose_level == null) {
    return res.status(400).json({ message: "invalid message" });
  }
  if (
    40 > glucose_level ||
    glucose_level > 600 ||
    !Number.isInteger(glucose_level)
  ) {
    return res.status(400).json({ message: "invalid glucose level" });
  }
  if (!validSlots.includes(slot)) {
    return res.status(400).json({ message: "invalid slot" });
  }

  const today = new Date();
  const todayString = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, "0")}-${String(today.getDate()).padStart(2, "0")}`;

  if (
    !/^\d{4}-\d{2}-\d{2}$/.test(reading_date) ||
    Number.isNaN(Date.parse(reading_date)) ||
    new Date(`${reading_date}T00:00:00Z`).toISOString().slice(0, 10) !==
      reading_date ||
    reading_date > todayString
  ) {
    return res.status(400).json({ message: "invalid date" });
  }

  try {
    const result = await pool.query(
      "INSERT INTO readings (user_id, reading_date, slot, glucose_level) VALUES ($1, $2, $3, $4) RETURNING *",
      [req.user, reading_date, slot, glucose_level],
    );
    return res.status(201).json({
      message: "Reading created successfully",
      reading: result.rows[0],
    });
  } catch (error) {
    console.error(error);
    if (error.code === "23505") {
      return res.status(409).json({
        message: "Reading already exists for this slot and date",
      });
    }
    return res.status(500).json({
      message: "Error while inserting reading",
    });
  }
});

router.get("/", async (req, res) => {
  if (req.user == null) {
    return res.status(400).json({ message: "invalid message" });
  }

  try {
    const result = await pool.query(
      "SELECT * FROM readings WHERE user_id = $1 ORDER BY reading_date DESC",
      [req.user],
    );
    return res
      .status(200)
      .json({ message: "found data", readings: result.rows });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: "Error while reading the data" });
  }
});

router.put("/:id", async (req, res) => {
  const item_id = req.params.id;
  const { reading_date, slot, glucose_level } = req.body;
  if (!item_id) {
    return res.status(400).json({ message: "invalid message" });
  }
  if (reading_date == null || slot == null || glucose_level == null) {
    return res.status(400).json({ message: "invalid message" });
  }
  if (
    40 > glucose_level ||
    glucose_level > 600 ||
    !Number.isInteger(glucose_level)
  ) {
    return res.status(400).json({ message: "invalid glucose level" });
  }
  if (!validSlots.includes(slot)) {
    return res.status(400).json({ message: "invalid slot" });
  }
  const submitted_date = new Date(reading_date);
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  if (isNaN(submitted_date.getTime()) || submitted_date > today) {
    return res.status(400).json({ message: "invalid date" });
  }
  try {
    const result = await pool.query(
      "UPDATE readings SET reading_date = $1, slot = $2, glucose_level = $3 WHERE id = $4 AND user_id = $5 RETURNING * ",
      [reading_date, slot, glucose_level, item_id, req.user],
    );
    if (result.rows.length === 0) {
      return res.status(404).json({
        message: "Reading not found",
      });
    }
    return res
      .status(200)
      .json({ message: "Success fully updated", reading: result.rows[0] });
  } catch (error) {
    console.error(error);
    if (error.code === "23505") {
      return res.status(409).json({
        message: "Reading already exists for this slot and date",
      });
    }
    return res.status(500).json({ message: "Errror while updating the data" });
  }
});

router.delete("/:id", async (req, res) => {
  const item_id = req.params.id;
  if (!item_id) {
    return res.status(400).json({ message: "invalid date" });
  }
  try {
    const result = await pool.query(
      "DELETE FROM readings WHERE id = $1 AND user_id = $2 RETURNING *",
      [item_id, req.user],
    );
    if (result.rows.length === 0) {
      return res.status(404).json({
        message: "Reading not found",
      });
    }
    return res.status(200).json({
      message: "Successfully removed reading",
      reading: result.rows[0],
    });
  } catch (error) {
    console.error(error);
    if (error.code === "23505") {
      return res.status(409).json({
        message: "Reading already exists for this slot and date",
      });
    }
    return res.status(500).json({ message: "Error while deleting the data" });
  }
});

router.get("/reports/daily", async (req, res) => {
  let date = req.query.date;

  if (!date) {
    const today = new Date();
    date = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, "0")}-${String(today.getDate()).padStart(2, "0")}`;
  }

  try {
    const result = await pool.query(
      `
    SELECT
        COALESCE(json_agg(r), '[]'::json) AS readings,
        MIN(r.glucose_level) AS min_glucose,
        MAX(r.glucose_level) AS max_glucose,
        ROUND(AVG(r.glucose_level), 1) AS avg_glucose,
        COUNT(r.id)::int AS total_readings
    FROM readings r
    WHERE r.user_id = $1
    AND r.reading_date = $2`,
      [req.user, date],
    );
    const report = result.rows[0];
    return res.status(200).json({
      message: "Successfully retrived data",
      readings: report.readings,
      stats: {
        min: report.min_glucose,
        max: report.max_glucose,
        average: report.avg_glucose,
        count: report.total_readings,
      },
    });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: "Error while reading the data" });
  }
});

router.get("/reports/month-to-date", async (req, res) => {
  try {
    const result = await pool.query(
      `
            SELECT
                COALESCE(json_agg(r ORDER BY r.reading_date, r.slot), '[]'::json) AS readings,
                MIN(r.glucose_level) AS min_glucose,
                MAX(r.glucose_level) AS max_glucose,
                ROUND(AVG(r.glucose_level), 1) AS avg_glucose,
                COUNT(r.id)::int AS total_readings
            FROM readings r
            WHERE r.user_id = $1
            AND r.reading_date >= DATE_TRUNC('month', CURRENT_DATE)::date
            AND r.reading_date <= CURRENT_DATE
        `,
      [req.user],
    );

    const report = result.rows[0];

    return res.status(200).json({
      message: "Successfully retrieved monthly report",
      readings: report.readings,
      stats: {
        min: report.min_glucose,
        max: report.max_glucose,
        average: report.avg_glucose,
        count: report.total_readings,
      },
    });
  } catch (error) {
    console.error(error);
    return res.status(500).json({
      message: "Error while retrieving monthly report",
    });
  }
});

router.get("/reports/previous-month", async (req, res) => {
  try {
    const result = await pool.query(
      `
            SELECT
                COALESCE(json_agg(r ORDER BY r.reading_date, r.slot), '[]'::json) AS readings,
                MIN(r.glucose_level) AS min_glucose,
                MAX(r.glucose_level) AS max_glucose,
                ROUND(AVG(r.glucose_level), 1) AS avg_glucose,
                COUNT(r.id)::int AS total_readings
            FROM readings r
            WHERE r.user_id = $1
            AND r.reading_date >= (DATE_TRUNC('month', CURRENT_DATE) - INTERVAL '1 month')::date
            AND r.reading_date < DATE_TRUNC('month', CURRENT_DATE)::date
        `,
      [req.user],
    );

    const report = result.rows[0];

    return res.status(200).json({
      message: "Successfully retrieved previous month report",
      readings: report.readings,
      stats: {
        min: report.min_glucose,
        max: report.max_glucose,
        average: report.avg_glucose,
        count: report.total_readings,
      },
    });
  } catch (error) {
    console.error(error);
    return res.status(500).json({
      message: "Error while retrieving previous month report",
    });
  }
});

module.exports = router;

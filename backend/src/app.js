const express = require("express");
const cors = require("cors");

const app = express();

const router = require("./routes/authRoutes");
const readingRoute = require("./routes/readingRoutes");

app.use(cors());
app.use(express.json());

app.get("/api/health", (req, res) => {
  res.status(200).json({ status: "ok" });
});

app.use("/api/auth", router);
app.use("/api/reading", readingRoute);

module.exports = app;

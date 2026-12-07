
//Import
const dotenv = require("dotenv");
dotenv.config();
const pool = require("./config/db")
const express = require("express");
const cors  = require("cors")
const app = express();
const router = require("./routes/authRoutes")

// variables
const PORT = process.env.PORT || 5000;

//register
app.use(cors());
app.use(express.json());
app.use("/api/auth", router)

app.listen(PORT, () =>{
    console.log(`Server running on port ${PORT}`);
})
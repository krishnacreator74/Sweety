
//Import
const dotenv = require("dotenv");
dotenv.config();
const pool = require("./config/db")
const express = require("express");
const cors  = require("cors")
const app = express();

// variables
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());
app.listen(PORT, () =>{
    console.log(`Server running on port ${PORT}`);
})
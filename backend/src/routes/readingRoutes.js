const express = require("express");
const middleware = require("../middleware/authMiddleware")  ;
const pool = require("../config/db")

const router = express.Router();
router.use(middleware);

router.post("/", async(req,res) => {

    const {reading_date, slot, glucose_level} = req.body;
    const validSlots = [
    "Morning fasting",
    "After breakfast",
    "After lunch",
    "After dinner"
    ];
    
    if(reading_date == null || slot == null || glucose_level == null){
        return res.status(400).json({message: "invalid message"});
    }
    if(40 > glucose_level|| glucose_level > 600 || !Number.isInteger(glucose_level)){
        return res.status(400).json({message: "invalid glucose level"});
    }
    if(!validSlots.includes(slot)){
        return res.status(400).json({message: "invalid slot"});
    }
    const submitted_date = new Date(reading_date).getTime()
    const today = new Date();
    today.setHours(0,0,0,0);


    if(isNaN(submitted_date) || submitted_date > today){
        return res.status(400).json({message: "invalid date"});
    }

    try{
        const result = await pool.query("INSERT INTO readings (user_id, reading_date, slot, glucose_level) VALUES ($1, $2, $3, $4) RETURNING *",[req.user,reading_date,slot,glucose_level]);
        return res.status(201).json({message: "Reading created successfully", reading: result.rows[0]});
    }
    catch(error){
        console.error(error);
        if (error.code === "23505") {
            return res.status(409).json({
                message: "Reading already exists for this slot and date"
            });
        }
        return res.status(500).json({
            message: "Error while inserting reading"
        });

    }


})

module.exports = router;

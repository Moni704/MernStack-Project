const express = require("express");
const router = express.Router();
const Location = require("../models/Location");
const CourseType = require("../models/CourseType");

// GET all active locations
router.get("/locations", async (req, res) => {
    try {
        const locations = await Location.find({ isActive: true }).select("name city");
        res.json(locations);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// GET all active course types
router.get("/courses", async (req, res) => {
    try {
        const courses = await CourseType.find({ isActive: true }).select("name");
        res.json(courses);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

module.exports = router;

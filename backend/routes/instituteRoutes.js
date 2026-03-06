const express = require("express");
const router = express.Router();
const Institute = require("../models/Institute");

// GET all institutes
router.get("/", async (req, res) => {
  try {
    console.log("📍 GET /api/institutes called - fetching from MongoDB");
    const institutes = await Institute.find();
    console.log(`✅ Found ${institutes.length} institutes`);
    res.json(institutes);
  } catch (error) {
    console.error("❌ Error fetching institutes:", error);
    res.status(500).json({ error: error.message });
  }
});

// POST - Create a new institute
router.post("/", async (req, res) => {
  try {
    console.log("📍 POST /api/institutes - Creating new institute");
    const institute = new Institute(req.body);
    await institute.save();
    console.log(`✅ Institute created: ${institute.name}`);
    res.status(201).json(institute);
  } catch (error) {
    console.error("❌ Error creating institute:", error);
    res.status(400).json({ error: error.message });
  }
});

// DELETE INSTITUTE BY ID (with cascade delete of courses)
router.delete("/:id", async (req, res) => {
  try {
    console.log(`🗑️ DELETE /api/institutes/${req.params.id}`);
    const institute = await Institute.findByIdAndDelete(req.params.id);

    if (!institute) {
      return res.status(404).json({ error: "Institute not found" });
    }

    // Also delete all courses associated with this institute
    const Course = require("../models/Course");
    const deletedCourses = await Course.deleteMany({ instituteId: req.params.id });

    console.log(`✅ Institute deleted: ${institute.name}`);
    console.log(`✅ Also deleted ${deletedCourses.deletedCount} associated courses`);

    res.json({
      message: "Institute and associated courses deleted successfully",
      institute,
      coursesDeleted: deletedCourses.deletedCount
    });
  } catch (error) {
    console.error("❌ Error deleting institute:", error);
    res.status(500).json({ error: error.message });
  }
});

// GET single institute by ID
router.get("/:id", async (req, res) => {
  try {
    const institute = await Institute.findById(req.params.id);

    if (!institute) {
      return res.status(404).json({ error: "Institute not found" });
    }

    res.json(institute);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;

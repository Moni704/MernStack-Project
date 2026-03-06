const express = require("express");
const router = express.Router();
const Course = require("../models/Course");

// CREATE COURSE
router.post("/", async (req, res) => {
  try {
    console.log("🔥 Course API HIT:", req.body);

    const course = new Course(req.body);
    await course.save();

    res.status(201).json(course);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// 🔍 SEARCH COURSES
router.get("/search", async (req, res) => {
  try {
    const { place, course, domain } = req.query;

    const query = {};

    if (course) {
      query.courseName = { $regex: course, $options: "i" };
    }

    if (place) {
      query.location = { $regex: place, $options: "i" };
    }

    if (domain) {
      // Search in domains array (case-insensitive)
      query.domains = { $regex: domain, $options: "i" };
    }

    const courses = await Course.find(query);

    res.json(courses);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// GET OTHER COURSES FROM SAME INSTITUTE
router.get("/other-domains/:instituteId/:currentCourseId", async (req, res) => {
  try {
    const { instituteId, currentCourseId } = req.params;

    // Find other courses from the same institute, excluding the current course
    const otherCourses = await Course.find({
      instituteId: instituteId,
      _id: { $ne: currentCourseId }
    })
      .limit(3)
      .select("courseName"); // Only return course names

    res.json(otherCourses);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// GET SINGLE COURSE BY ID
router.get("/:id", async (req, res) => {
  try {
    const course = await Course.findById(req.params.id);

    if (!course) {
      return res.status(404).json({ error: "Course not found" });
    }

    res.json(course);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// DELETE COURSE BY ID
router.delete("/:id", async (req, res) => {
  try {
    console.log(`🗑️ DELETE /api/courses/${req.params.id}`);
    const course = await Course.findByIdAndDelete(req.params.id);

    if (!course) {
      return res.status(404).json({ error: "Course not found" });
    }

    console.log(`✅ Course deleted: ${course.courseName}`);
    res.json({ message: "Course deleted successfully", course });
  } catch (error) {
    console.error("❌ Error deleting course:", error);
    res.status(500).json({ error: error.message });
  }
});

// GET ALL COURSES
router.get("/", async (req, res) => {
  const courses = await Course.find();
  res.json(courses);
});

module.exports = router;

const express = require("express");
const router = express.Router();
const Application = require("../models/Application");
const Course = require("../models/Course");
const auth = require("../middleware/authMiddleware");

// Check if user has already applied to an institute (NO AUTH REQUIRED - just a check)
router.get("/check/:instituteName", async (req, res) => {
    try {
        const { instituteName } = req.params;

        // Get token from header if available
        const token = req.headers.authorization?.split(" ")[1];
        if (!token) {
            // If no token, user is not logged in, so they haven't applied
            return res.json({ hasApplied: false });
        }

        // Verify token and get userId
        const jwt = require("jsonwebtoken");
        try {
            const decoded = jwt.verify(token, "secretkey");
            const userId = decoded.id;

            const existingApplication = await Application.findOne({
                userId,
                instituteName
            });

            res.json({ hasApplied: !!existingApplication });
        } catch (error) {
            // Invalid token, treat as not logged in
            res.json({ hasApplied: false });
        }
    } catch (error) {
        console.error("Error checking application:", error);
        res.status(500).json({ error: error.message });
    }
});

// Submit application
router.post("/apply", auth, async (req, res) => {
    try {
        const { courseId } = req.body;
        const userId = req.user.id;

        console.log("📝 Application attempt:", { userId, courseId });

        // Get user details
        const User = require("../models/User");
        const user = await User.findById(userId);
        if (!user) {
            console.log("❌ User not found:", userId);
            return res.status(404).json({ error: "User not found" });
        }

        // Get course details
        const course = await Course.findById(courseId);
        if (!course) {
            console.log("❌ Course not found:", courseId);
            return res.status(404).json({ error: "Course not found" });
        }

        console.log("✅ Course found:", course.courseName, "at", course.instituteName);

        // Check if user already applied to this institute
        const existingApplication = await Application.findOne({
            userId,
            instituteName: course.instituteName
        });

        if (existingApplication) {
            console.log("⚠️ Duplicate application detected:", existingApplication);
            return res.status(400).json({
                error: "You have already applied for a course at this institute",
                existingCourse: existingApplication.courseName
            });
        }

        console.log("✅ No existing application found, creating new one...");

        // Create new application
        const application = new Application({
            userId,
            courseId,
            instituteName: course.instituteName,
            courseName: course.courseName
        });

        await application.save();

        console.log("✅ Application saved successfully:", application._id);

        // Save application log with all required details
        const ApplicationLog = require("../models/ApplicationLog");
        const applicationLog = new ApplicationLog({
            userId: user._id,
            loginId: "temp", // Temporary value, will be updated after save
            userName: user.name,
            appliedInstituteName: course.instituteName,
            appliedInstituteId: course.instituteId,
            appliedCourseName: course.courseName,
            appliedCourseId: course._id,
            status: "pending"
        });

        await applicationLog.save();

        // Update loginId to match the document's _id
        applicationLog.loginId = applicationLog._id.toString();
        await applicationLog.save();

        console.log("✅ Application log saved successfully:", applicationLog._id);

        res.status(201).json({
            message: "Application submitted successfully",
            application,
            logId: applicationLog._id
        });
    } catch (error) {
        console.error("❌ Error submitting application:", error);

        // Handle duplicate key error from MongoDB unique index
        if (error.code === 11000) {
            return res.status(400).json({
                error: "You have already applied for a course at this institute"
            });
        }

        res.status(500).json({ error: error.message });
    }
});

// Get user's applications
router.get("/my-applications", auth, async (req, res) => {
    try {
        const userId = req.user.id;
        const applications = await Application.find({ userId }).sort({ appliedAt: -1 });
        res.json(applications);
    } catch (error) {
        console.error("Error fetching applications:", error);
        res.status(500).json({ error: error.message });
    }
});

// Get all application logs (admin/analytics)
router.get("/logs", async (req, res) => {
    try {
        const ApplicationLog = require("../models/ApplicationLog");
        const logs = await ApplicationLog.find()
            .populate("userId", "name mobile")
            .populate("appliedCourseId", "courseName")
            .sort({ appliedAt: -1 })
            .limit(100); // Limit to last 100 logs

        res.json(logs);
    } catch (error) {
        console.error("Error fetching application logs:", error);
        res.status(500).json({ error: error.message });
    }
});

// Get application logs for a specific user
router.get("/logs/user/:userId", async (req, res) => {
    try {
        const { userId } = req.params;
        const ApplicationLog = require("../models/ApplicationLog");

        const logs = await ApplicationLog.find({ userId })
            .populate("appliedCourseId", "courseName duration")
            .sort({ appliedAt: -1 });

        res.json(logs);
    } catch (error) {
        console.error("Error fetching user logs:", error);
        res.status(500).json({ error: error.message });
    }
});

// Get application logs for a specific institute
router.get("/logs/institute/:instituteId", async (req, res) => {
    try {
        const { instituteId } = req.params;
        const ApplicationLog = require("../models/ApplicationLog");

        const logs = await ApplicationLog.find({ appliedInstituteId: instituteId })
            .populate("userId", "name mobile")
            .sort({ appliedAt: -1 });

        res.json(logs);
    } catch (error) {
        console.error("Error fetching institute logs:", error);
        res.status(500).json({ error: error.message });
    }
});

module.exports = router;

const mongoose = require("mongoose");

const applicationSchema = new mongoose.Schema({
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    courseId: { type: mongoose.Schema.Types.ObjectId, ref: "Course", required: true },
    instituteName: { type: String, required: true },
    courseName: { type: String, required: true },
    status: {
        type: String,
        enum: ["pending", "approved", "rejected"],
        default: "pending"
    },
    appliedAt: { type: Date, default: Date.now }
});

// Create compound index to prevent duplicate applications
applicationSchema.index({ userId: 1, instituteName: 1 }, { unique: true });

module.exports = mongoose.model("Application", applicationSchema);

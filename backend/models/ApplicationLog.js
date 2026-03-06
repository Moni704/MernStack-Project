const mongoose = require("mongoose");

const applicationLogSchema = new mongoose.Schema({
    // User Information
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
    },
    loginId: {
        type: String,
        required: true
    },
    userName: {
        type: String,
        required: true
    },

    // Institute Information
    appliedInstituteName: {
        type: String,
        required: true
    },
    appliedInstituteId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Institute",
        required: true
    },

    // Course Information
    appliedCourseName: {
        type: String,
        required: true
    },
    appliedCourseId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Course",
        required: true
    },

    // Metadata
    appliedAt: {
        type: Date,
        default: Date.now
    },
    status: {
        type: String,
        enum: ["pending", "approved", "rejected"],
        default: "pending"
    }
}, {
    timestamps: true // Adds createdAt and updatedAt automatically
});

// Create indexes for efficient querying
applicationLogSchema.index({ userId: 1, appliedAt: -1 });
applicationLogSchema.index({ appliedInstituteId: 1 });
applicationLogSchema.index({ appliedCourseId: 1 });

module.exports = mongoose.model("ApplicationLog", applicationLogSchema);

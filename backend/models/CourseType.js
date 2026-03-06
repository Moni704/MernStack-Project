const mongoose = require("mongoose");

const courseTypeSchema = new mongoose.Schema({
    name: { type: String, required: true, unique: true },
    isActive: { type: Boolean, default: true }
});

module.exports = mongoose.model("CourseType", courseTypeSchema);

const mongoose = require("mongoose");

const courseSchema = new mongoose.Schema({
  courseName: { type: String, required: true },
  duration: { type: String, required: true },

  minPrice: { type: Number, required: true },
  maxPrice: { type: Number, required: true },

  rating: { type: Number, required: true },
  mode: { type: String, required: true },

  instituteId: { type: mongoose.Schema.Types.ObjectId, ref: "Institute", required: true },
  instituteName: { type: String, required: true },
  location: { type: String, required: true },
  instituteLogo: { type: String, required: true },

  domains: [String],

  // New fields for course detail page
  description: { type: String, default: "" },
  syllabus: [String],
  demoVideo: { type: String, default: "" },
  studentsCompleted: { type: Number, default: 0 }
});

module.exports = mongoose.model("Course", courseSchema);

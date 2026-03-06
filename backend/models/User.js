const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  name: { type: String, required: true },
  mobile: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  category: {
    type: String,
    enum: ["Student", "Graduate", "Working Professional"],
    required: true,
  },
});

module.exports = mongoose.model("User", userSchema);

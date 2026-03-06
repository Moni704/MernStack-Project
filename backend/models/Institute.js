
const mongoose = require("mongoose");

const instituteSchema = new mongoose.Schema({
  name: { type: String, required: true },
  location: { type: String, required: true },
  logo: { type: String, required: true },

  // Detail page fields
  locationsCount: { type: Number, default: 1 },
  yearEstablished: { type: Number, required: true },
  officialPartners: [String],
  rating: { type: Number, default: 4.5 },
  reviewsCount: { type: Number, default: 0 },
  about: { type: String, default: "" },

  // Contact details
  contactDetails: {
    phone: { type: String, default: "" },
    email: { type: String, default: "" },
    address: { type: String, default: "" },
    website: { type: String, default: "" }
  },

  // Multiple locations
  locations: [{
    city: String,
    address: String,
    mapLink: String
  }]
});

module.exports = mongoose.model("Institute", instituteSchema);

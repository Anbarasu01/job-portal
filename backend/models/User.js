const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  profileImage: {
    type: String,
    required: true,
  },
  fullName: {
    type: String,
    required: true,
  },
  email: {
    type: String,
    required: true,
    unique: true,
  },
  mobile: {
    type: String,
    required: true,
  },
  password: {
    type: String,
    required: true,
  },
  city: {
    type: String,
    required: true,
  },

  education: {
    highestQualification: {
      type: String,
      required: true,
    },
    collegeName: {
      type: String,
      required: true,
    },
    graduationYear: {
      type: Number,
      required: true,
    },
  },

  professional: {
    skills: [{
      type: String,
    }],
    experience: {
      type: Number,
      required: true,
    },
    preferredJobRole: {
      type: String,
      required: true,
    },
    aboutMe: {
      type: String,
      required: true,
    },
  },

  role: {
    type: String,
    enum: ["USER", "ADMIN"],
    default: "USER",
  },
}, { timestamps: true });

module.exports = mongoose.model("User", userSchema);
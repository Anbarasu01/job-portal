const express = require("express");
const multer = require("multer");
const { registerUser, loginUser, getAllCandidates,getProfile, updateProfileImage } = require("../controllers/userController");
const { protect } = require("../middleware/authMiddleware");

const router = express.Router();

// Multer configuration
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "uploads/");
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + "-" + file.originalname);
  },
});

const upload = multer({ storage });

// Routes
router.post("/register", upload.single("profileImage"), registerUser);
router.post("/login", loginUser);
router.get("/candidates", getAllCandidates);
router.get("/profile", protect, getProfile);
router.put("/profile/image", protect, upload.single("profileImage"), updateProfileImage);

module.exports = router;
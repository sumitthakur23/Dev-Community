const express = require("express");
const { createProfile, getProfile } = require("../controllers/profileController");
const authMiddleware = require("../middleware/authMiddleware");

const router = express.Router();

router.post("/", getProfile);
router.post("/", authMiddleware, createProfile);

module.exports = router;

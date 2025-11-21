const express = require('express');
const router = express.Router();
const authController = require("../Controller/authController");

router.post("/register", authController.registerStudent);
router.post("/login", authController.loginStudent);
router.get("/profile", authController.verifyToken, authController.getCurrentStudent);

module.exports = router;
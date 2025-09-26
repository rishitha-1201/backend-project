// routes/admin.routes.js
const express = require("express");
const router = express.Router();
const adminController = require("../controllers/admin.controller");
const { authMiddleware, roleMiddleware } = require("../middlewares/auth");

// Register Admin
router.post("/register", adminController.registerAdmin);

// Login Admin
router.post("/login", adminController.loginAdmin);

// Get All Users (Admin-only)
router.get("/users", authMiddleware, roleMiddleware(["admin"]), adminController.getAllUsers);

module.exports = router;

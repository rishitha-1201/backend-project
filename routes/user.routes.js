const { Router } = require("express");
const ctrl = require("../controllers/user.controller");
const { authMiddleware } = require("../middlewares/auth");
const { check, validationResult } = require("express-validator");

const router = Router();

// Validation middleware for user registration
const validateRegister = [
  check("name").notEmpty().withMessage("Name is required"),
  check("email").isEmail().withMessage("Valid email is required"),
  check("password")
    .isLength({ min: 6 })
    .withMessage("Password must be at least 6 characters"),
  check("phone").notEmpty().withMessage("Phone is required"),
  (req, res, next) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res
        .status(400)
        .json({ success: false, errors: errors.array() });
    }
    next();
  },
];

// Validation middleware for user login
const validateLogin = [
  check("email").isEmail().withMessage("Valid email is required"),
  check("password").notEmpty().withMessage("Password is required"),
  (req, res, next) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res
        .status(400)
        .json({ success: false, errors: errors.array() });
    }
    next();
  },
];

// User registration route
router.post("/register", validateRegister, ctrl.register);

// User login route
router.post("/login", validateLogin, ctrl.login);

// Get logged-in user's profile
router.get("/me", authMiddleware, ctrl.getProfile);

module.exports = router;

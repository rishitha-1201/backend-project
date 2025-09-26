const User = require("../models/User");
const jwt = require("jsonwebtoken");

// Register a user
exports.register = async (req, res) => {
  try {
    console.log("Request Body:", req.body); // Debug log
    const { name, email, password, phone, role, address } = req.body;

    const existingUser = await User.findOne({ email });
    console.log("Existing User:", existingUser); // Debug log

    if (existingUser) {
      return res.status(400).json({ message: "Email already registered" });
    }

    const user = new User({ name, email, password, phone, role, address });
    const savedUser = await user.save();
    console.log("Saved User:", savedUser); // Debug log

    res.status(201).json({
      message: "User registered successfully",
      user: savedUser,
    });
  } catch (err) {
    console.error("Error:", err.message); // Debug log
    res.status(500).json({ message: "Registration failed", error: err.message });
  }
};

// Login a user
exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email });
    if (!user) return res.status(404).json({ message: "User not found" });

    const isMatch = await user.comparePassword(password);
    if (!isMatch)
      return res.status(400).json({ message: "Invalid credentials" });

    const token = jwt.sign(
      { id: user._id, role: user.role },
      process.env.JWT_SECRET,
      { expiresIn: process.env.JWT_EXPIRES_IN }
    );
    res.json({ message: "Login successful", token });
  } catch (err) {
    res.status(500).json({ message: "Login failed", error: err.message });
  }
};

// Get logged-in user's profile
exports.getProfile = async (req, res) => {
  try {
    const user = await User.findById(req.user.id).select("-password");
    if (!user) return res.status(404).json({ message: "User not found" });
    res.json(user);
  } catch (err) {
    res.status(500).json({ message: "Error fetching profile", error: err.message });
  }
};
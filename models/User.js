const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");

const userSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  phone: { type: String, required: true },
  role: { type: String, enum: ["user", "admin"], default: "user" },
  address: { type: String, required: false }, // Add the address field
});

// Hash password
userSchema.pre("save", async function (next) {
  console.log("Password before hashing:", this.password); // Log the plain password
  if (!this.isModified("password")) return next();
  const salt = await bcrypt.genSalt(10);
  this.password = await bcrypt.hash(this.password, salt);
  console.log("Password after hashing:", this.password); // Log the hashed password
  next();
});

// Compare password
userSchema.methods.comparePassword = function (plain) {
  console.log("Comparing passwords:", plain, this.password); // Log both passwords
  return bcrypt.compare(plain, this.password);
};

module.exports = mongoose.model("User", userSchema);

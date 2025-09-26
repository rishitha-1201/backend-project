// app.js
const express = require("express");
const cors = require("cors");

const userRoutes = require("./routes/user.routes");
const adminRoutes = require("./routes/admin.routes");
const requestRoutes = require("./routes/request.routes");

const app = express();
app.use(express.json());
app.use(cors());

// Routes
app.use("/api/users", userRoutes);
app.use("/api/admin", adminRoutes);
app.use("/api/requests", requestRoutes);

module.exports = app;

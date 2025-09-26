const mongoose = require("mongoose");
const ServiceRequest = require("../models/ServiceRequest");
const User = require("../models/User");

// Allowed status transitions
const ALLOWED_NEXT = {
  pending: ["accepted", "cancelled"],
  accepted: ["in_progress", "cancelled"],
  in_progress: ["completed", "cancelled"],
  completed: [],
  cancelled: []
};

// Create a service request
exports.create = async (req, res) => {
  try {
    console.log("Request Body:", req.body); // Debugging: Log the incoming request body

    const { userId, serviceType, description, address, scheduledAt } = req.body;

    if (!userId || !serviceType || !description || !address || !scheduledAt) {
      return res.status(400).json({ message: "All fields are required" });
    }

    const request = await ServiceRequest.create({
      user: userId,
      serviceType,
      description,
      address,
      scheduledAt,
    });

    res.status(201).json({ message: "Service request created successfully", request });
  } catch (err) {
    console.error("Error:", err.message); // Debugging: Log the error message
    res.status(500).json({ message: "Failed to create service request", error: err.message });
  }
};

// List all service requests (with filters)
exports.list = async (req, res) => {
  const { userId, status } = req.query;
  const filter = {};
  if (userId) filter.user = userId;
  if (status) filter.status = status;

  try {
    const items = await ServiceRequest.find(filter)
      .populate("user", "name email phone")
      .sort({ createdAt: -1 });

    return res.json({ success: true, data: items });
  } catch (e) {
    return res.status(500).json({ success: false, message: e.message });
  }
};

// Get request by ID
exports.getById = async (req, res) => {
  const { id } = req.params;
  if (!mongoose.Types.ObjectId.isValid(id))
    return res.status(400).json({ success: false, message: "Invalid request id" });

  try {
    const item = await ServiceRequest.findById(id)
      .populate("user", "name email phone");

    if (!item) return res.status(404).json({ success: false, message: "Request not found" });
    return res.json({ success: true, data: item });
  } catch (e) {
    return res.status(500).json({ success: false, message: e.message });
  }
};

// Update service request status
exports.updateStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;
    const request = await ServiceRequest.findById(id);
    if (!request) return res.status(404).json({ message: "Service request not found" });

    // Check if transition is allowed
    const allowed = ALLOWED_NEXT[request.status] || [];
    if (!allowed.includes(status)) {
      return res.status(400).json({
        success: false,
        message: `Invalid transition from ${request.status} to ${status}`
      });
    }

    request.status = status;
    await request.save();
    res.json({ message: "Service request status updated successfully", request });
  } catch (err) {
    res.status(500).json({ message: "Failed to update service request status", error: err.message });
  }
};

// Delete a service request
exports.remove = async (req, res) => {
  try {
    const { id } = req.params;
    const request = await ServiceRequest.findByIdAndDelete(id);
    if (!request) return res.status(404).json({ message: "Service request not found" });
    res.json({ message: "Service request deleted successfully", request });
  } catch (err) {
    res.status(500).json({ message: "Failed to delete service request", error: err.message });
  }
};
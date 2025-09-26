const request = require("supertest");
const mongoose = require("mongoose");
const app = require("../../server");
const User = require("../../models/User");

beforeEach(async () => {
  // Clear the users collection before each test
  await User.deleteMany({});
});

afterAll(async () => {
  // Close the database connection after all tests
  await mongoose.connection.close();
});

describe("User Routes - Integration", () => {
  test("POST /api/users/register should register a user with address", async () => {
    const response = await request(app)
      .post("/api/users/register")
      .send({
        name: "Unique User",
        email: "unique@example.com", // Use a unique email
        password: "123456",
        phone: "1234567890",
        role: "user",
        address: "123 Main St",
      });

    expect(response.status).toBe(201);
    expect(response.body).toHaveProperty("message", "User registered successfully");
    expect(response.body.user).toHaveProperty("address", "123 Main St");
  });

  test("POST /api/users/register should return 400 for duplicate email", async () => {
    // First registration
    await request(app)
      .post("/api/users/register")
      .send({
        name: "Test User",
        email: "duplicate@example.com",
        password: "123456",
        phone: "1234567890",
        role: "user",
        address: "123 Main St",
      });

    // Attempt to register with the same email
    const response = await request(app)
      .post("/api/users/register")
      .send({
        name: "Another User",
        email: "duplicate@example.com", // Duplicate email
        password: "654321",
        phone: "9876543210",
        role: "user",
        address: "456 Another St",
      });

    expect(response.status).toBe(400);
    expect(response.body).toHaveProperty("message", "Email already registered");
  });
});
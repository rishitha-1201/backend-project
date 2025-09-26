const request = require('supertest');
const mongoose = require('mongoose');
const { MongoMemoryServer } = require('mongodb-memory-server');
const app = require('../../app'); // import app.js, not server.js
const User = require("../../models/User"); // Import the User model

let mongod;

beforeAll(async () => {
  mongod = await MongoMemoryServer.create();
  const uri = mongod.getUri();
  await mongoose.connect(uri);
});

afterAll(async () => {
  // Close the database connection after all tests
  await mongoose.connection.close();
  await mongod.stop();
});

beforeEach(async () => {
  // Clear the users collection before each test
  await User.deleteMany({});
});

describe("User Routes - Integration", () => {
  it("POST /api/users/register → creates user", async () => {
    const res = await request(app)
      .post("/api/users/register")
      .send({
        name: "Test User",
        email: "testuser@example.com",
        password: "pw123456", 
        phone: "9999999999"    
      });

    expect(res.status).toBe(201);
    expect(res.body.user).toBeDefined();
    expect(res.body.user.email).toBe("testuser@example.com");
  });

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

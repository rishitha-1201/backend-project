const { register } = require("../../controllers/user.controller");
const User = require("../../models/User");

jest.mock("../../models/User"); // Mock the User model

describe("User Controller - Unit", () => {
  let req, res;

  beforeEach(() => {
    req = {
      body: {
        name: "Test",
        email: "test@example.com",
        password: "123456",
        phone: "1234567890",
        role: "user",
      },
    };
    res = {
      status: jest.fn().mockReturnThis(),
      json: jest.fn((data) => console.log("res.json called with:", data)),
    };
  });

  afterEach(() => {
    jest.restoreAllMocks();
  });

  it("should create a new user", async () => {
    jest.spyOn(User, "findOne").mockResolvedValue(null); // Mock no existing user
    console.log("Mocked User.findOne:", await User.findOne({ email: "test@example.com" })); // Should log `null`

    jest.spyOn(User.prototype, "save").mockResolvedValue({
      _id: "mocked-id",
      name: "Test",
      email: "test@example.com",
      password: "123456",
      role: "user",
    });
    console.log("Mocked User.save:", await new User().save()); // Should log the mocked user object

    await register(req, res);

    expect(res.status).toHaveBeenCalledWith(201);
    expect(res.json).toHaveBeenCalledWith({
      message: "User registered successfully",
      user: {
        _id: "mocked-id",
        name: "Test",
        email: "test@example.com",
        password: "123456",
        role: "user",
      },
    });
  });
});
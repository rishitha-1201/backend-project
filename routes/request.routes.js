const { Router } = require("express");
const ctrl = require("../controllers/request.controller");
const { authMiddleware, roleMiddleware } = require("../middlewares/auth");

const router = Router();

// Only logged-in users can create requests
router.post("/", authMiddleware, roleMiddleware(["user"]), ctrl.create);

module.exports = router;

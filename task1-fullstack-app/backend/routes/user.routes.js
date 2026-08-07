const express = require("express");
const router = express.Router();
const { verifyToken, authorize } = require("../middleware/auth.middleware");
router.get("/profile", verifyToken, (req, res) => {
  res.json({ message: "This is a protected route", userId: req.userId });
});
router.get("/admin", verifyToken, authorize("admin"), (req, res) => {
  res.json({ message: "Welcome admin!", userId: req.userId });
});
module.exports = router;

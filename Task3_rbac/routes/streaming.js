const express = require("express");
const router = express.Router();
const { authenticateToken, authorizeRole } = require("../middleware/auth");

// All routes require: Authorization: Bearer <token>

router.get("/admin/system-stats", authenticateToken, authorizeRole(["admin"]), (req, res) => {
  res.json({
    message: "System stats",
    stats: { totalUsers: 1042, activeStreams: 317, serverLoad: "38%", uptime: "99.98%" },
  });
});

router.get("/creator/upload-video", authenticateToken, authorizeRole(["content creator", "admin"]), (req, res) => {
  res.json({ message: "Video upload panel", uploadUrl: "/uploads/video" });
});

router.get("/viewer/stream-video", authenticateToken, authorizeRole(["viewer", "content creator", "admin"]), (req, res) => {
  res.json({ message: "Stream video", streamUrl: "https://stream.example.com/video123" });
});

module.exports = router;

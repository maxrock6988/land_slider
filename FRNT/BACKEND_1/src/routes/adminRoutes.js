
const express = require("express");
const router = express.Router();

const User = require("../models/User");
const authMiddleware = require("../middleware/authMiddleware");
const adminMiddleware = require("../middleware/adminMiddleware");

// GET ADMIN STATISTICS
router.get("/stats", authMiddleware, adminMiddleware, async (req, res) => {
    try {
        const totalUsers = await User.countDocuments();

        const activeUsers = await User.countDocuments({
            status: "active"
        });

        const inactiveUsers = await User.countDocuments({
            status: "inactive"
        });

        const blockedUsers = await User.countDocuments({
            status: "blocked"
        });

        const adminUsers = await User.countDocuments({
            role: "admin"
        });

        res.status(200).json({
            success: true,
            stats: {
                totalUsers,
                activeUsers,
                inactiveUsers,
                blockedUsers,
                adminUsers
            }
        });

    } catch (error) {
        console.error("Admin Stats Error:", error);

        res.status(500).json({
            success: false,
            message: "Failed to fetch admin statistics"
        });
    }
});

module.exports = router;

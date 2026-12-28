const express = require("express");
const router = express.Router();

const sendEmail = require("../utils/sendEmail");
const protect = require("../middleware/authMiddleWare");

router.get("/send-email", protect, async (req, res) => {
    try {
        if (!sendEmail.isEmailConfigured()) {
            return res.status(503).json({
                message: "Email service is not configured"
            });
        }

        await sendEmail({
            email: process.env.EMAIL_USER.trim(),
            subject: "Smart AI Farming Test",
            message: "Email service is working successfully!"
        });

        res.json({
            message: "Email sent successfully"
        });

    } catch (error) {
        if (error && error.code === "EMAIL_NOT_CONFIGURED") {
            return res.status(503).json({
                message: "Email service is not configured"
            });
        }

        console.error("Test email error:", error);
        res.status(500).json({
            message: "Failed to send test email"
        });
    }
});

module.exports = router;
const User = require("../models/User");
const crypto = require("crypto");
const sendEmail = require("../utils/sendEmail");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const { getFrontendBaseUrl } = require("../utils/network");

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const RESET_TOKEN_PATTERN = /^[a-f0-9]{40,128}$/i;
const MIN_PASSWORD_LENGTH = 6;

const normalizeEmail = (value) =>
    typeof value === "string" ? value.trim().toLowerCase() : "";

const hashResetToken = (rawToken) =>
    crypto.createHash("sha256").update(rawToken).digest("hex");

const registerUser = async (req, res) => {
    try {
        const body = req.body && typeof req.body === "object" ? req.body : {};
        const name = typeof body.name === "string" ? body.name.trim() : "";
        const email = normalizeEmail(body.email);
        const password = typeof body.password === "string" ? body.password : "";

        if (!name || !email || !password) {
            return res.status(400).json({
                message: "Name, email, and password are required"
            });
        }

        if (name.length > 255) {
            return res.status(400).json({
                message: "Name must be 255 characters or fewer"
            });
        }

        if (!EMAIL_PATTERN.test(email) || email.length > 255) {
            return res.status(400).json({
                message: "Please enter a valid email address"
            });
        }

        if (password.length < MIN_PASSWORD_LENGTH) {
            return res.status(400).json({
                message: `Password must be at least ${MIN_PASSWORD_LENGTH} characters`
            });
        }

        const userExists = await User.findByEmail(email);

        if (userExists) {
            return res.status(400).json({
                message: "User already exists"
            });
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const user = await User.create({
            name,
            email,
            password: hashedPassword
        });

        res.status(201).json({
            message: "User registered successfully",
            user
        });

    } catch (error) {
        if (error && error.code === "ER_DUP_ENTRY") {
            return res.status(400).json({
                message: "User already exists"
            });
        }

        console.error("registerUser error:", error);
        res.status(500).json({
            message: "Registration failed due to a server error"
        });
    }
};

const loginUser = async (req, res) => {
    try {
        if (!process.env.JWT_SECRET) {
            console.error("loginUser error: JWT_SECRET is not configured");
            return res.status(500).json({
                message: "Server authentication configuration error"
            });
        }

        const body = req.body && typeof req.body === "object" ? req.body : {};
        const email = normalizeEmail(body.email);
        const password = typeof body.password === "string" ? body.password : "";

        if (!email || !password) {
            return res.status(400).json({
                message: "Email and password are required"
            });
        }

        const user = await User.findByEmail(email);

        if (!user) {
            return res.status(400).json({
                message: "Invalid email or password"
            });
        }

        const isMatch = await bcrypt.compare(
            password,
            user.password
        );

        if (!isMatch) {
            return res.status(400).json({
                message: "Invalid email or password"
            });
        }

        const token = jwt.sign(
            {
                id: user.id
            },
            process.env.JWT_SECRET,
            {
                algorithm: "HS256",
                expiresIn: "7d"
            }
        );

        res.status(200).json({
            message: "Login successful",
            token
        });

    } catch (error) {
        console.error("loginUser error:", error);
        res.status(500).json({
            message: "Login failed due to a server error"
        });
    }
};

const getProfile = async (req, res) => {
    try {

        const user = await User.findById(req.user);

        if (!user) {
            return res.status(401).json({
                message: "Not authorized, user not found"
            });
        }

        res.status(200).json(user);

    } catch (error) {
        console.error("getProfile error:", error);
        res.status(500).json({
            message: "Failed to load profile due to a server error"
        });
    }
};

const forgotPassword = async (req, res) => {
    let savedUserId = null;

    try {
        if (!sendEmail.isEmailConfigured()) {
            return res.status(503).json({
                message: "Password reset email is currently disabled"
            });
        }

        const body = req.body && typeof req.body === "object" ? req.body : {};
        const email = normalizeEmail(body.email);

        if (!email || !EMAIL_PATTERN.test(email)) {
            return res.status(400).json({
                message: "Please enter a valid email address"
            });
        }

        const user = await User.findByEmail(email);

        if (!user) {
            return res.status(404).json({
                message: "User not found"
            });
        }

        const resetToken = crypto.randomBytes(32).toString("hex");
        const resetTokenHash = hashResetToken(resetToken);
        const resetPasswordExpire = new Date(Date.now() + 10 * 60 * 1000);

        await User.saveResetToken(
            user.id,
            resetTokenHash,
            resetPasswordExpire
        );
        savedUserId = user.id;

        const baseUrl = getFrontendBaseUrl(req);

        const resetUrl =
            `${baseUrl}/reset-password/${resetToken}`;

        const message = `
Password Reset Request

Click the link below to reset your password:

${resetUrl}

This link expires in 10 minutes.
`;

        await sendEmail({
            email: user.email,
            subject: "Smart AI Farming Password Reset",
            message
        });

        res.status(200).json({
            message: "Password reset email sent"
        });

    } catch (error) {
        if (savedUserId !== null) {
            await User.clearResetToken(savedUserId).catch((cleanupErr) => {
                console.error("forgotPassword cleanup error:", cleanupErr);
            });
        }

        if (error && error.code === "EMAIL_NOT_CONFIGURED") {
            return res.status(503).json({
                message: "Password reset email is currently disabled"
            });
        }

        console.error("forgotPassword error:", error);
        res.status(500).json({
            message: "Failed to send password reset email"
        });
    }
};

const resetPassword = async (req, res) => {
    try {
        const token = typeof req.params.token === "string" ? req.params.token.trim() : "";
        const body = req.body && typeof req.body === "object" ? req.body : {};
        const password = typeof body.password === "string" ? body.password : "";

        if (!RESET_TOKEN_PATTERN.test(token)) {
            return res.status(400).json({
                message: "Invalid or expired token"
            });
        }

        if (password.length < MIN_PASSWORD_LENGTH) {
            return res.status(400).json({
                message: `Password must be at least ${MIN_PASSWORD_LENGTH} characters`
            });
        }

        const tokenHash = hashResetToken(token);
        const now = new Date();

        const user = await User.findByValidResetToken(
            tokenHash,
            now
        );

        if (!user) {
            return res.status(400).json({
                message: "Invalid or expired token"
            });
        }

        const hashedPassword =
            await bcrypt.hash(password, 10);

        const updated = await User.updatePasswordAndClearReset(
            user.id,
            tokenHash,
            now,
            hashedPassword
        );

        if (!updated) {
            return res.status(400).json({
                message: "Invalid or expired token"
            });
        }

        res.status(200).json({
            message: "Password reset successful"
        });

    } catch (error) {
        console.error("resetPassword error:", error);
        res.status(500).json({
            message: "Password reset failed due to a server error"
        });
    }
};

module.exports = {
    registerUser,
    loginUser,
    getProfile,
    forgotPassword,
    resetPassword
};
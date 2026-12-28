const nodemailer = require("nodemailer");

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PLACEHOLDER_EMAIL_USERS = new Set([
    "your_gmail_address@gmail.com",
    "disabled@example.com",
    "noreply@example.com",
    "example@example.com",
]);
const PLACEHOLDER_EMAIL_PASSES = new Set([
    "your_gmail_app_password",
    "disabled",
    "changeme",
    "change_me",
]);

const getEmailCredentials = () => ({
    user: typeof process.env.EMAIL_USER === "string" ? process.env.EMAIL_USER.trim() : "",
    pass: typeof process.env.EMAIL_PASS === "string" ? process.env.EMAIL_PASS.trim() : "",
});

const isEmailConfigured = () => {
    const { user, pass } = getEmailCredentials();
    const userLower = user.toLowerCase();
    const passLower = pass.toLowerCase();

    if (!user || !pass) {
        return false;
    }

    if (
        PLACEHOLDER_EMAIL_USERS.has(userLower) ||
        PLACEHOLDER_EMAIL_PASSES.has(passLower) ||
        userLower.endsWith("@example.com") ||
        userLower.endsWith(".invalid")
    ) {
        return false;
    }

    return EMAIL_PATTERN.test(user);
};

const createNotConfiguredError = () => {
    const err = new Error("Email service is not configured");
    err.code = "EMAIL_NOT_CONFIGURED";
    err.statusCode = 503;
    return err;
};

const sendEmail = async (options) => {
    if (!isEmailConfigured()) {
        throw createNotConfiguredError();
    }

    const { user, pass } = getEmailCredentials();

    const transporter = nodemailer.createTransport({
        service: "gmail",
        auth: {
            user,
            pass
        }
    });

    const mailOptions = {
        from: user,
        to: options.email,
        subject: options.subject,
        text: options.message
    };

    await transporter.sendMail(mailOptions);
};

sendEmail.isEmailConfigured = isEmailConfigured;

module.exports = sendEmail;
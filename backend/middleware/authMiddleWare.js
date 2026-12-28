const jwt = require("jsonwebtoken");

const protect = async (req, res, next) => {
    try {
        if (!process.env.JWT_SECRET) {
            console.error("Auth error: JWT_SECRET is not configured");
            return res.status(500).json({
                message: "Server authentication configuration error"
            });
        }

        const authHeader = req.headers.authorization;

        if (!authHeader || !authHeader.startsWith("Bearer ")) {
            return res.status(401).json({
                message: "Not authorized, no token"
            });
        }

        const token = authHeader.slice(7).trim();

        if (!token) {
            return res.status(401).json({
                message: "Not authorized, no token"
            });
        }

        const decoded = jwt.verify(
            token,
            process.env.JWT_SECRET,
            { algorithms: ["HS256"] }
        );

        const userId = Number(decoded.id);
        if (!Number.isInteger(userId) || userId <= 0) {
            return res.status(401).json({
                message: "Not authorized, token failed"
            });
        }

        req.user = userId;

        next();

    } catch (error) {
        if (error && error.name === "TokenExpiredError") {
            return res.status(401).json({
                message: "Not authorized, token expired"
            });
        }

        return res.status(401).json({
            message: "Not authorized, token failed"
        });
    }
};

module.exports = protect;
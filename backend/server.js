require("dotenv").config();
const connectDB = require("./config/db");
const express = require("express");
const authRoutes = require("./routes/authRoutes");
const cors = require("cors");
const testRoutes = require("./routes/testRoutes");
const { router: aiRoutes, checkAiServices } = require("./routes/aiRoutes");
const { isOriginAllowed } = require("./utils/network");
const app = express();

app.use(
    cors({
        origin: (origin, callback) => {
            callback(null, isOriginAllowed(origin));
        },
    })
);
app.use(express.json());
if (process.env.NODE_ENV !== "production") {
    app.use("/api/test", testRoutes);
}
app.use("/api/auth", authRoutes);
app.use("/api/ai", aiRoutes);
app.get("/api/health", async (req, res) => {
    let database = "disconnected";
    try {
        await connectDB.pool.query("SELECT 1");
        database = "connected";
    } catch {
        database = "disconnected";
    }

    const services = await checkAiServices();
    const ok = database === "connected";

    res.status(ok ? 200 : 503).json({
        status: ok ? "ok" : "degraded",
        database,
        services,
    });
});
app.get("/", (req, res) => {
    res.send("SMART AI FARMING BACKEND RUNNING");
});

const PORT = process.env.PORT || 5000;

connectDB();

app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on port ${PORT}`);
});
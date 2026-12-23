require("dotenv").config(); // must be first, before anything reads process.env

const express = require("express");
const cors = require("cors");
const cookieParser = require("cookie-parser");
const connectDB = require("./config/db");

const authRoute = require("./routes/authRoutes");
const feedbackRoutes = require("./routes/feedbackRoutes");

const app = express();

// Middleware
app.use(express.json());
app.use(cookieParser());
app.use(
    cors({
        origin: process.env.CLIENT_URL, // e.g. http://localhost:5173
        credentials: true
    })
);

// Routes
app.use("/api/auth", authRoute);
app.use("/api/feedback", feedbackRoutes);

app.get("/", (req, res) => {
    res.send("Database api running..");
});

// 404 for unknown routes
app.use((req, res) => {
    res.status(404).json({ success: false, message: "Route not found" });
});

// Central error handler
app.use((err, req, res, next) => {
    console.error(err);
    res.status(500).json({ success: false, message: "Something went wrong." });
});

// Start the server only after the database connects
const port = process.env.PORT || 5000;

connectDB()
    .then(() => {
        app.listen(port, () => console.log(`Server running: http://localhost:${port}`));
    })
    .catch((err) => {
        console.error("Database connection failed:", err.message);
        process.exit(1);
    });
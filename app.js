const express = require("express");

const profileRoutes = require("./routes/profileRoutes");

const app = express();

const PORT = 3000;

// Parse JSON requests
app.use(express.json());

// Request logging middleware
app.use((req, res, next) => {
    console.log(req.method, req.url);
    next();
});

// Profile routes
app.use("/api/profiles", profileRoutes);

// Unknown routes
app.use((req, res) => {
    res.status(404).json({
        error: "Route not found"
    });
});

// Centralized error handling
app.use((err, req, res, next) => {
    console.error(err.message);

    if (err.type === "entity.parse.failed") {
        return res.status(400).json({
            error: "Invalid JSON"
        });
    }

    res.status(500).json({
        error: "Internal server error"
    });
});

// Start server
app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});
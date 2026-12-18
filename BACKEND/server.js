const express = require("express");
const cors = require("cors");
require("dotenv").config();

// Import Database Connection
const connectDB = require("./config/db");

// Import Product and Contact Routes
const productRoutes = require("./routes/productRoutes");
const contactRoutes = require("./routes/contactRoutes");

// Create Express Application
const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Home Route
app.get("/", (req, res) => {
    res.json({
        success: true,
        message: "Welcome to LUMÉRA Beauty API!"
    });
});

// Product Routes
app.use("/api/products", productRoutes);

// Contact Routes
app.use("/api/contact", contactRoutes);

// Server Port
const PORT = process.env.PORT || 5000;

// Connect Database First, Then Start Server
const startServer = async () => {
    try {
        await connectDB();

        app.listen(PORT, () => {
            console.log(`LUMÉRA Server running on port ${PORT}`);
        });
    } catch (error) {
        console.error("Server startup failed:", error.message);
        process.exit(1);
    }
};

startServer();
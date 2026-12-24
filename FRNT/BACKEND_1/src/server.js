
const express = require("express");
const cors = require("cors");
require("dotenv").config();


const protect = require("./middleware/authMiddleware");

const connectDB = require("./config/db");

const app = express();
const authRoutes = require("./routes/authRoutes");

app.use(cors());
app.use(express.json());

app.use("/api/auth", authRoutes);

app.get("/", (req, res) => {
    res.send("CampusFix Backend is Running!");
});

app.get("/api/auth/profile", protect, (req, res) => {
    res.status(200).json({
        message: "Authenticated user profile",
        user: req.user
    });
});

const PORT = process.env.PORT || 5000;

const startServer = async () => {
    await connectDB();

    app.listen(PORT, () => {
        console.log(`Server running on http://localhost:${PORT}`);
    });
};

startServer();

require("dotenv").config();

const express = require("express");
const { sequelize } = require("./models");
const parkingRoutes = require("./routes/parking.routes");
const errorMiddleware = require("./middlewares/error.middleware");

const app = express();

app.use(express.json());

app.get("/", (req, res) => {
    res.json({ success: true, message: "Smart Parking System API is running" });
});

app.use("/api/parking", parkingRoutes);
app.use(errorMiddleware);

const PORT = process.env.PORT || 5000;

const startServer = async () => {
    try {
        await sequelize.authenticate();
        console.log("MySQL connected successfully");

        app.listen(PORT, () => {
            console.log(`Server running on port ${PORT}`);
        });
    } catch (error) {
        console.error("Unable to connect to database:", error.message);
        process.exit(1);
    }
};

startServer();
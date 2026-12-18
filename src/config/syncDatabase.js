require("dotenv").config();
const { sequelize } = require("../models");

(async () => {
    try {
        await sequelize.authenticate();
        await sequelize.sync({ alter: true });
        console.log("Database tables created/updated successfully");
        process.exit(0);
    } catch (error) {
        console.error(error);
        process.exit(1);
    }
})();
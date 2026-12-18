const { DataTypes } = require("sequelize");

module.exports = (sequelize) => sequelize.define("Vehicle", {
    vehicleNumber: {
        type: DataTypes.STRING,
        allowNull: false,
        unique: true
    },
    vehicleType: {
        type: DataTypes.ENUM("MOTORCYCLE", "CAR", "BUS"),
        allowNull: false
    }
});
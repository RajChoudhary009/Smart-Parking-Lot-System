const { DataTypes } = require("sequelize");

module.exports = (sequelize) => sequelize.define("ParkingFloor", {
    floorNumber: {
        type: DataTypes.INTEGER,
        allowNull: false
    }
});
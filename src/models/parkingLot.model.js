const { DataTypes } = require("sequelize");

module.exports = (sequelize) => sequelize.define("ParkingLot", {
    name: {
        type: DataTypes.STRING,
        allowNull: false
    },
    address: {
        type: DataTypes.STRING,
        allowNull: false
    }
});
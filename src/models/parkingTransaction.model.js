const { DataTypes } = require("sequelize");

module.exports = (sequelize) => sequelize.define("ParkingTransaction", {
    entryTime: {
        type: DataTypes.DATE,
        allowNull: false
    },
    exitTime: {
        type: DataTypes.DATE,
        allowNull: true
    },
    totalAmount: {
        type: DataTypes.DECIMAL(10, 2),
        allowNull: true
    },
    status: {
        type: DataTypes.ENUM("ACTIVE", "COMPLETED"),
        defaultValue: "ACTIVE"
    }
});
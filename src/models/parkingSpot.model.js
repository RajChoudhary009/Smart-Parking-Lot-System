const { DataTypes } = require("sequelize");

module.exports = (sequelize) => sequelize.define("ParkingSpot", {
    spotNumber: {
        type: DataTypes.STRING,
        allowNull: false
    },
    spotType: {
        type: DataTypes.ENUM("MOTORCYCLE", "CAR", "BUS"),
        allowNull: false
    },
    isAvailable: {
        type: DataTypes.BOOLEAN,
        defaultValue: true
    }
}, {
    indexes: [
        { unique: true, fields: ["floorId", "spotNumber"] }
    ]
});
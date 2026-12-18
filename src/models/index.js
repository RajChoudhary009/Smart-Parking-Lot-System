const sequelize = require("../config/database");

const ParkingLot = require("./parkingLot.model")(sequelize);
const ParkingFloor = require("./parkingFloor.model")(sequelize);
const ParkingSpot = require("./parkingSpot.model")(sequelize);
const Vehicle = require("./vehicle.model")(sequelize);
const ParkingTransaction = require("./parkingTransaction.model")(sequelize);

ParkingLot.hasMany(ParkingFloor, { foreignKey: "parkingLotId", onDelete: "CASCADE" });
ParkingFloor.belongsTo(ParkingLot, { foreignKey: "parkingLotId" });

ParkingFloor.hasMany(ParkingSpot, { foreignKey: "floorId", onDelete: "CASCADE" });
ParkingSpot.belongsTo(ParkingFloor, { foreignKey: "floorId" });

Vehicle.hasMany(ParkingTransaction, { foreignKey: "vehicleId" });
ParkingTransaction.belongsTo(Vehicle, { foreignKey: "vehicleId" });

ParkingSpot.hasMany(ParkingTransaction, { foreignKey: "parkingSpotId" });
ParkingTransaction.belongsTo(ParkingSpot, { foreignKey: "parkingSpotId" });

module.exports = {
    sequelize,
    ParkingLot,
    ParkingFloor,
    ParkingSpot,
    Vehicle,
    ParkingTransaction
};
const {
    sequelize,
    ParkingLot,
    ParkingFloor,
    ParkingSpot,
    Vehicle,
    ParkingTransaction
} = require("../models");

const HOURLY_RATES = {
    MOTORCYCLE: 20,
    CAR: 40,
    BUS: 80
};

const createParkingLot = (data) => ParkingLot.create(data);

const getParkingLots = () => ParkingLot.findAll({
    include: [{ model: ParkingFloor, include: [ParkingSpot] }]
});

const createFloor = async (data) => {
    const lot = await ParkingLot.findByPk(data.parkingLotId);
    if (!lot) throw new Error("Parking lot not found");
    return ParkingFloor.create(data);
};

const createSpot = async (data) => {
    const floor = await ParkingFloor.findByPk(data.floorId);
    if (!floor) throw new Error("Parking floor not found");
    return ParkingSpot.create(data);
};

const getAvailability = async () => {
    const spots = await ParkingSpot.findAll({
        attributes: ["spotType", "isAvailable"]
    });

    const result = {
        MOTORCYCLE: { total: 0, available: 0 },
        CAR: { total: 0, available: 0 },
        BUS: { total: 0, available: 0 }
    };

    spots.forEach((spot) => {
        result[spot.spotType].total++;
        if (spot.isAvailable) result[spot.spotType].available++;
    });

    return result;
};


const updateRecord = async (Model, id, data, label) => {
    const record = await Model.findByPk(id);
    if (!record) throw new Error(`${label} not found`);
    await record.update(data);
    return record;
};

const deleteRecord = async (Model, id, label) => {
    const record = await Model.findByPk(id);
    if (!record) throw new Error(`${label} not found`);
    await record.destroy();
    return { message: `${label} deleted successfully` };
};

const getVehicles = () => Vehicle.findAll();
const updateVehicle = (id, data) => updateRecord(Vehicle, id, data, "Vehicle");
const deleteVehicle = (id) => deleteRecord(Vehicle, id, "Vehicle");
const updateParkingLot = (id, data) => updateRecord(ParkingLot, id, data, "Parking lot");
const deleteParkingLot = (id) => deleteRecord(ParkingLot, id, "Parking lot");
const updateFloor = (id, data) => updateRecord(ParkingFloor, id, data, "Floor");
const deleteFloor = (id) => deleteRecord(ParkingFloor, id, "Floor");
const updateSpot = (id, data) => updateRecord(ParkingSpot, id, data, "Spot");
const deleteSpot = (id) => deleteRecord(ParkingSpot, id, "Spot");

const vehicleEntry = async (data) => {
    const vehicleType = String(data.vehicleType || "").toUpperCase();
    const vehicleNumber = String(data.vehicleNumber || "").trim().toUpperCase();

    if (!vehicleNumber) throw new Error("Vehicle number is required");
    if (!HOURLY_RATES[vehicleType]) throw new Error("Invalid vehicle type");

    return sequelize.transaction(async (t) => {
        let vehicle = await Vehicle.findOne({
            where: { vehicleNumber },
            transaction: t
        });

        if (vehicle && vehicle.vehicleType !== vehicleType) {
            throw new Error("Vehicle type does not match existing vehicle");
        }

        if (!vehicle) {
            vehicle = await Vehicle.create(
                { vehicleNumber, vehicleType },
                { transaction: t }
            );
        }

        const activeTransaction = await ParkingTransaction.findOne({
            where: { vehicleId: vehicle.id, status: "ACTIVE" },
            transaction: t
        });

        if (activeTransaction) throw new Error("Vehicle is already parked");

        const spot = await ParkingSpot.findOne({
            where: { spotType: vehicleType, isAvailable: true },
            order: [["id", "ASC"]],
            transaction: t,
            lock: t.LOCK.UPDATE
        });

        if (!spot) throw new Error("No parking spot available for this vehicle type");

        await spot.update({ isAvailable: false }, { transaction: t });

        const parking = await ParkingTransaction.create({
            vehicleId: vehicle.id,
            parkingSpotId: spot.id,
            entryTime: new Date(),
            status: "ACTIVE"
        }, { transaction: t });

        return { vehicle, spot, parking };
    });
};

const calculateFee = (vehicleType, entryTime, exitTime) => {
    const durationInMs = new Date(exitTime) - new Date(entryTime);
    const hours = Math.max(1, Math.ceil(durationInMs / (1000 * 60 * 60)));
    const amount = hours * HOURLY_RATES[vehicleType];

    return { hours, hourlyRate: HOURLY_RATES[vehicleType], amount };
};

const vehicleExit = async (vehicleNumber) => {
    if (!vehicleNumber) throw new Error("Vehicle number is required");

    return sequelize.transaction(async (t) => {
        const vehicle = await Vehicle.findOne({
            where: { vehicleNumber: vehicleNumber.trim().toUpperCase() },
            transaction: t
        });

        if (!vehicle) throw new Error("Vehicle not found");

        const parking = await ParkingTransaction.findOne({
            where: { vehicleId: vehicle.id, status: "ACTIVE" },
            include: [{ model: ParkingSpot }],
            transaction: t,
            lock: t.LOCK.UPDATE
        });

        if (!parking) throw new Error("No active parking found for this vehicle");

        const exitTime = new Date();
        const fee = calculateFee(vehicle.vehicleType, parking.entryTime, exitTime);

        await parking.update({
            exitTime,
            totalAmount: fee.amount,
            status: "COMPLETED"
        }, { transaction: t });

        await parking.ParkingSpot.update(
            { isAvailable: true },
            { transaction: t }
        );

        return { vehicle, parking, fee };
    });
};

const getTransactions = () => ParkingTransaction.findAll({
    include: [Vehicle, ParkingSpot],
    order: [["createdAt", "DESC"]]
});

module.exports = {
    createParkingLot,
    getParkingLots,
    createFloor,
    createSpot,
    getAvailability,
    vehicleEntry,
    vehicleExit,
    getTransactions,
    getVehicles,
    updateVehicle,
    deleteVehicle,
    updateParkingLot,
    deleteParkingLot,
    updateFloor,
    deleteFloor,
    updateSpot,
    deleteSpot
};
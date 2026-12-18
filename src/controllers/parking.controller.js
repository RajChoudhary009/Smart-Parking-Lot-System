
const parkingService = require("../services/parking.service");

// Create Parking Lot
exports.createParkingLot = async (req, res) => {
    try {
        const lot = await parkingService.createParkingLot(req.body);

        res.status(201).json({
            success: true,
            message: "Parking lot created",
            data: lot
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// Get All Parking Lots
exports.getParkingLots = async (req, res) => {
    try {
        const lots = await parkingService.getParkingLots();

        res.json({
            success: true,
            data: lots
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// Create Floor
exports.createFloor = async (req, res) => {
    try {
        const floor = await parkingService.createFloor(req.body);

        res.status(201).json({
            success: true,
            message: "Floor created",
            data: floor
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// Create Parking Spot
exports.createSpot = async (req, res) => {
    try {
        const spot = await parkingService.createSpot(req.body);

        res.status(201).json({
            success: true,
            message: "Spot created",
            data: spot
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// Get Parking Availability
exports.getAvailability = async (req, res) => {
    try {
        const availability = await parkingService.getAvailability();

        res.json({
            success: true,
            data: availability
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// Vehicle Entry
exports.vehicleEntry = async (req, res) => {
    try {
        const result = await parkingService.vehicleEntry(req.body);

        res.status(201).json({
            success: true,
            message: "Vehicle checked in",
            data: result
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// Vehicle Exit
exports.vehicleExit = async (req, res) => {
    try {
        const result = await parkingService.vehicleExit(req.body.vehicleNumber);

        res.json({
            success: true,
            message: "Vehicle checked out",
            data: result
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// Update Parking Lot
exports.updateParkingLot = async (req, res) => {
    try {
        const data = await parkingService.updateParkingLot(
            req.params.id,
            req.body
        );

        res.json({
            success: true,
            message: "Parking lot updated",
            data
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// Delete Parking Lot
exports.deleteParkingLot = async (req, res) => {
    try {
        const data = await parkingService.deleteParkingLot(req.params.id);

        res.json({
            success: true,
            ...data
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// Update Floor
exports.updateFloor = async (req, res) => {
    try {
        const data = await parkingService.updateFloor(
            req.params.id,
            req.body
        );

        res.json({
            success: true,
            message: "Floor updated",
            data
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// Delete Floor
exports.deleteFloor = async (req, res) => {
    try {
        const data = await parkingService.deleteFloor(req.params.id);

        res.json({
            success: true,
            ...data
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// Update Spot
exports.updateSpot = async (req, res) => {
    try {
        const data = await parkingService.updateSpot(
            req.params.id,
            req.body
        );

        res.json({
            success: true,
            message: "Spot updated",
            data
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// Delete Spot
exports.deleteSpot = async (req, res) => {
    try {
        const data = await parkingService.deleteSpot(req.params.id);

        res.json({
            success: true,
            ...data
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// Get All Vehicles
exports.getVehicles = async (req, res) => {
    try {
        const data = await parkingService.getVehicles();

        res.json({
            success: true,
            data
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// Update Vehicle
exports.updateVehicle = async (req, res) => {
    try {
        const data = await parkingService.updateVehicle(
            req.params.id,
            req.body
        );

        res.json({
            success: true,
            message: "Vehicle updated",
            data
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// Delete Vehicle
exports.deleteVehicle = async (req, res) => {
    try {
        const data = await parkingService.deleteVehicle(req.params.id);

        res.json({
            success: true,
            ...data
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// Get All Transactions
exports.getTransactions = async (req, res) => {
    try {
        const transactions = await parkingService.getTransactions();

        res.json({
            success: true,
            data: transactions
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

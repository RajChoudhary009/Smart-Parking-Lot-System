const express = require("express");
const controller = require("../controllers/parking.controller");

const router = express.Router();

router.post("/lots", controller.createParkingLot);
router.get("/lots", controller.getParkingLots);
router.put("/lots/:id", controller.updateParkingLot);
router.delete("/lots/:id", controller.deleteParkingLot);
router.post("/floors", controller.createFloor);
router.put("/floors/:id", controller.updateFloor);
router.delete("/floors/:id", controller.deleteFloor);
router.post("/spots", controller.createSpot);
router.put("/spots/:id", controller.updateSpot);
router.delete("/spots/:id", controller.deleteSpot);
router.get("/availability", controller.getAvailability);
router.post("/entry", controller.vehicleEntry);
router.post("/exit", controller.vehicleExit);
router.get("/transactions", controller.getTransactions);
router.get("/vehicles", controller.getVehicles);
router.put("/vehicles/:id", controller.updateVehicle);
router.delete("/vehicles/:id", controller.deleteVehicle);

module.exports = router;
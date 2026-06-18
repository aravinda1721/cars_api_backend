const express = require("express");
const router = express.Router();

const {
    createCar,
    getCars,
    getCarById,
    updateCar,
    deleteCar
} = require("../controller/carsController");

router.post("/",createCar);

router.get("/",getCars);

router.get("/:id",getCarById);

router.put("/:id",updateCar);

router.delete("/:id",deleteCar);

module.exports = router;
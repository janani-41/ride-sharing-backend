const express = require("express");
const { v4: uuid } = require("uuid");
const router = express.Router();
let drivers = [];
let rides = [];
router.post("/driver/register", (req, res) => {
    const { name, location } = req.body;
    const driver = {
        id: uuid(),
        name,
        location,
        available: true
    };
    drivers.push(driver);
    res.json(driver);
});
router.put("/driver/:id/status", (req, res) => {
    const driver = drivers.find(d => d.id === req.params.id);
    if (!driver)
        return res.status(404).json({ message: "Driver not found" });
    driver.available = req.body.available;
    res.json(driver);
});
router.post("/ride/request", (req, res) => {
    const { passenger, pickup, destination } = req.body;
    const availableDriver = drivers.find(d => d.available);
    if (!availableDriver)
        return res.json({
            message: "No Drivers Available"
        });
    availableDriver.available = false;
    const ride = {
        id: uuid(),
        passenger,
        pickup,
        destination,
        driver: availableDriver.name,
        status: "Booked"
    };
    rides.push(ride);
    res.json(ride);
});
router.put("/ride/:id/cancel", (req, res) => {
    const ride = rides.find(r => r.id === req.params.id);
    if (!ride)
        return res.status(404).json({
            message: "Ride not found"
        });
    ride.status = "Cancelled";
    const driver = drivers.find(d => d.name === ride.driver);
    if (driver)
        driver.available = true;
    res.json(ride);
});
router.post("/fare", (req, res) => {
    const {
        distance,
        traffic,
        demand
    } = req.body;
    let fare = distance * 12;
    fare *= traffic;
    fare *= demand;
    res.json({
        fare: fare.toFixed(2)
    });
});
router.get("/drivers", (req, res) => {
    res.json(drivers);

});
router.get("/rides", (req, res) => {
    res.json(rides);

});
module.exports = router;
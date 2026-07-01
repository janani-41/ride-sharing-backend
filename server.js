const express = require("express");

const app = express();

app.use(express.json());

const rideRoutes = require("./routes/rides");

app.use("/", rideRoutes);

const PORT = 3000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
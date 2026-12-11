const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const app = express();
app.use(cors());
app.use(express.json());

mongoose.connect(process.env.MONGO_URI).then(() => {
        console.log("MongoDB connected successfully");
})
.catch((error) => {
        console.error("MongoDB connection failed:", error.message);
});
app.get("/", (req, res) => {
    res.send("backend connected successfully");
});
app.listen(process.env.PORT, () => {
    console.log("Server is running on port 5000");
});


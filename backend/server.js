const express = require("express");
const dotenv = require("dotenv");
const connectDB = require("./config/config/db");

dotenv.config();

connectDB();

const app = express();

app.use(express.json());

app.listen(5000, () => {
  console.log("Server running");
});
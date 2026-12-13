const express = require("express");
const { gethome } = require("../controller/homecontroller");
const homerouter = express.Router();

homerouter.get("/", gethome);

module.exports = homerouter;

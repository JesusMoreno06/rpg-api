const express = require("express");
const router = express.Router();
const { batallar } = require("../controllers/battle.controller");

router.post("/", batallar);

module.exports = router;

const { scrap } = require("../controllers/scrap.controller");
const express = require("express");
const router = express.Router();

router.get("/", scrap);

module.exports = router;

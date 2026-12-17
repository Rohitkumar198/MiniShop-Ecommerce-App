const express = require("express");
const { chatWithSupport } = require("../controllers/supportController");

const router = express.Router();
router.post("/chat", chatWithSupport);

module.exports = router;

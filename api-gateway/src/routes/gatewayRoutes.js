const express = require("express");
const router = express.Router();
const gatewayController = require("../controllers/gatewayController");

router.post("/login", gatewayController.login);
router.get("/balance/:accountNumber", gatewayController.getBalance);
router.post("/deposit", gatewayController.deposit);
router.post("/withdraw", gatewayController.withdraw);
router.get("/transactions/:accountNumber", gatewayController.getTransactions);

module.exports = router;
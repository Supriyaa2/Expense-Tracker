const router = require("express").Router();
const auth = require("../middleware/auth");
const { addInvestment, getInvestments, deleteInvestment } = require("../controllers/investment");

router.post("/add-investment", auth, addInvestment);
router.get("/get-investments", auth, getInvestments);
router.delete("/delete-investment/:id", auth, deleteInvestment);

module.exports = router;

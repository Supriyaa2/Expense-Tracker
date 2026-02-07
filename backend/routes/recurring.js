const router = require("express").Router();
const auth = require("../middleware/auth");
const { addRecurring, getRecurring, deleteRecurring } = require("../controllers/recurring");

router.post("/add-recurring", auth, addRecurring);
router.get("/get-recurring", auth, getRecurring);
router.delete("/delete-recurring/:id", auth, deleteRecurring);

module.exports = router;

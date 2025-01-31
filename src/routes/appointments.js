const router = require("express").Router();

router.get("/appointments", (req, res) => {
  res.send("Appointment Routes!");
});

module.exports = router;

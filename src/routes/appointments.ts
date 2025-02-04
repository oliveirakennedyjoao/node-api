import { Router } from "express";

const appointmentsRouter = Router();

appointmentsRouter.get("/appointments", (req, res, next) => {
  res.send("Appointment Routes!");
});

export default appointmentsRouter;

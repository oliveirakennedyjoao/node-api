import { Router } from "express";

const usersRouter = Router();

usersRouter.get("/users", (req, res, next) => {
  res.send("User Routes!");
});

export default usersRouter;

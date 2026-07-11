import { Router } from "express";
import { UserRepository } from "@model/user.repository";

const usersRouter = Router();

usersRouter.get("/users", async (req, res, next) => {
  const users = await UserRepository.findAll();

  res.json({ data: users });
});

usersRouter.get("/users", async (req, res, next) => {
  const users = await UserRepository.findAll();

  res.json({ data: users });
});

usersRouter.post<any, any, { name: string; email: string }>(
  "/users",
  async (req, res) => {
    const { name, email } = req.body;

    const createdUser = await UserRepository.create({
      name,
      email,
    });

    res.status(200).send(createdUser);
  },
);

usersRouter.patch("/users", async (req, res) => {
  const { id, name, email } = req.body;
  const updatedUser = await UserRepository.update(id, { name, email });

  res.json(updatedUser);
});

usersRouter.delete("/users/:id", async (req, res) => {
  const { id } = req.params;

  try {
    const deletedUserId = await UserRepository.delete(Number(id));

    if (deletedUserId) {
      res.sendStatus(204);
    }
  } catch (error) {
    res.status(500).send("Erro no servidor.");
  }
});

export default usersRouter;

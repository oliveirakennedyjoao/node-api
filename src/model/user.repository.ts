import { getDB } from "@app/configs/database.config";
import { CreateUserDto, UpdateUserDto, User } from "@model/user.types";

export const UserRepository = {
  async create(user: CreateUserDto): Promise<User> {
    const db = await getDB();
    const result = await db.run(
      "INSERT INTO users (name, email) VALUES (?, ?)",
      [user.name, user.email],
    );
    return { id: result.lastID!, ...user };
  },

  async findAll(): Promise<User[]> {
    const db = await getDB();
    return db.all<User[]>("SELECT * FROM users");
  },

  async findOne(id: number): Promise<User | undefined> {
    const db = await getDB();
    return db.get<User>("SELECT * FROM users WHERE id = ?", [id]);
  },

  async update(id: number, user: UpdateUserDto): Promise<User | undefined> {
    const fields: string[] = [];
    const values: unknown[] = [];

    for (const [key, value] of Object.entries(user)) {
      if (value !== undefined) {
        fields.push(`${key} = ?`);
        values.push(user[key as keyof UpdateUserDto]);
      }
    }

    const db = await getDB();
    await db.run(`UPDATE users SET ${fields.join(", ")} WHERE id = ?`, [
      ...values,
      id,
    ]);
    return this.findOne(id);
  },

  async delete(id: number): Promise<{ deletedId: number }> {
    const db = await getDB();
    const deleteOperation = await db.run("DELETE FROM users WHERE id = ?", [
      id,
    ]);

    return { deletedId: deleteOperation.lastID! };
  },
};

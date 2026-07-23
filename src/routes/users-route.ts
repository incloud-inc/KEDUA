import Elysia, { t } from "elysia";
import { registerUser } from "../services/users-service";

export const usersRoute = new Elysia().post(
  "/api/users",
  async ({ body, set }) => {
    try {
      const user = await registerUser(body);
      set.status = 201;
      return user;
    } catch (error) {
      set.status = 400;
      return { error: (error as Error).message };
    }
  },
  {
    body: t.Object({
      name: t.String(),
      email: t.String({ format: "email" }),
      password: t.String({ minLength: 8 }),
    }),
  }
);

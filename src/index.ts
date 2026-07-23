import { Elysia } from "elysia";
import { usersRoute } from "./routes/users-route";

const PORT = Number(process.env.PORT ?? 3000);

const app = new Elysia()
  .get("/health", () => ({
    status: "ok",
    timestamp: new Date().toISOString(),
  }))
  .use(usersRoute)
  .listen(PORT);

console.log(`🦊 Server running at http://localhost:${PORT}`);

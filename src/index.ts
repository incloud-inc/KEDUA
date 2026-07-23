import { Elysia } from "elysia";
import { healthRoutes } from "./routes/health";

const PORT = Number(process.env.PORT ?? 3000);

const app = new Elysia()
  .use(healthRoutes)
  .listen(PORT);

console.log(`🦊 Server running at http://localhost:${PORT}`);

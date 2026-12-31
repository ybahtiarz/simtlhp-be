import { Hono } from "hono";
import { logger } from "hono/logger";
import { routes as lhpRoutes } from "./modules/lhp/lhp.routes";
import { routes as temuanRoutes } from "./modules/temuan/temuan.routes";
import { errorHandler } from "./lib/errors";

const app = new Hono();

// middleware global
app.use("*", logger());

// error yang ditrhow ditangani di sini
app.onError(errorHandler);
// route not found tidak menyebabkan throw error, hono langsung panggil notFound()
app.notFound((c) =>
  c.json(
    { error: { code: "NOT_FOUND", message: "Route tidak ditemukan" } },
    404,
  ),
);

const routes = app
  .basePath("/api/v1")
  .route("/lhp", lhpRoutes)
  .route("/temuan", temuanRoutes);

export type AppType = typeof routes;
export default app;

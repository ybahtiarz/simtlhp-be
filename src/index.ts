import { Hono } from "hono";
import { logger } from "hono/logger";
import { lhpRoutes } from "./modules/lhp/lhp.routes";

const app = new Hono();

app.use("*", logger());

const routes = app.basePath("/api/v1").route("/lhp", lhpRoutes);

export type AppType = typeof routes;
export default app;

import { Hono } from "hono";
import {
  createLhpHandler,
  deleteLhpHandler,
  getAllLhpHandler,
  getLhpHandler,
  updateLhpHandler,
} from "./lhp.handlers";

export const lhpRoutes = new Hono()
  // GET /api/v1/lhp/:id
  .get("/:id", ...getLhpHandler)
  // GET /api/v1/lhp?page=<number>&limit<number>&keyword=<string>&status=<number>
  .get("/", ...getAllLhpHandler)
  // POST /api/v1/lhp
  .post("/", ...createLhpHandler)
  // PATCH /api/v1/lhp/:id
  .patch("/:id", ...updateLhpHandler)
  // DELETE /api/v1/lhp/:id
  .delete("/:id", ...deleteLhpHandler);

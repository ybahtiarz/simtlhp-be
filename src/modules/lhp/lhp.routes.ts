import { Hono } from "hono";
import { validate } from "../../lib/validate";
import {
  createLhpSchema,
  idParamSchema,
  listQuerySchema,
  updateLhpSchema,
} from "./lhp.schema";
import { createLHP, deleteLHP, getLHP, listLHP } from "./lhp.service";
import { update } from "./lhp.repo";

export const routes = new Hono()
  // GET /api/v1/lhp/:id
  .get("/:id", validate("param", idParamSchema), async (c) => {
    const { id } = c.req.valid("param");
    const result = await getLHP(id);

    return c.json({
      message: "Berhasil mengambil LHP",
      data: result,
    });
  })
  // GET /api/v1/lhp?page=<number>&limit<number>&keyword=<string>&status=<number>
  .get("/", validate("query", listQuerySchema), async (c) => {
    const query = c.req.valid("query");
    const { data, meta } = await listLHP(query);

    return c.json({
      message: "Berhasil mengambil LHP",
      data,
      meta,
    });
  })
  // POST /api/v1/lhp
  .post("/", validate("json", createLhpSchema), async (c) => {
    const data = c.req.valid("json");
    await createLHP(data);

    return c.json(
      {
        message: "Berhasil membuat LHP",
      },
      201,
    );
  })
  // PATCH /api/v1/lhp/:id
  .patch(
    "/:id",
    validate("param", idParamSchema),
    validate("json", updateLhpSchema),
    async (c) => {
      const { id } = c.req.valid("param");
      const updates = c.req.valid("json");
      const result = await update(id, updates);

      return c.json({ message: "Berhasil mengubah LHP", data: result });
    },
  )
  // DELETE /api/v1/lhp/:id
  .delete("/:id", validate("param", idParamSchema), async (c) => {
    const { id } = c.req.valid("param");
    await deleteLHP(id);

    return c.json({ message: "Berhasil menghapus LHP" });
  });

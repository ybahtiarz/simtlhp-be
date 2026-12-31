import { Hono } from "hono";
import { validate } from "../../lib/validate";
import { createTemuanSchema, updateTemuanSchema } from "./temuan.schema";
import {
  createTemuan,
  deleteTemuan,
  getTemuan,
  listTemuan,
  updateTemuan,
} from "./temuan.service";
import {
  idParamSchema,
  lhpIdParamSchema,
  listQuerySchema,
} from "../../shared/schema";

export const routes = new Hono()
  .get("/:id", validate("param", idParamSchema), async (c) => {
    const { id } = c.req.valid("param");
    const result = await getTemuan(id);

    return c.json({
      message: "Berhasil mengambil Temuan",
      data: result,
    });
  })
  .get("/", validate("query", listQuerySchema), async (c) => {
    const query = c.req.valid("query");
    const { data, meta } = await listTemuan(query);

    return c.json({
      message: "Berhasil mengambil Temuan",
      data,
      meta,
    });
  })
  .post(
    "/lhp/:lhpId",
    validate("param", lhpIdParamSchema),
    validate("json", createTemuanSchema),
    async (c) => {
      const { lhpId } = c.req.valid("param");
      const data = c.req.valid("json");
      const { id } = await createTemuan(lhpId, data);

      return c.json(
        {
          data: { id },
          message: "Berhasil membuat Temuan",
        },
        201,
      );
    },
  )
  .patch(
    "/:id",
    validate("param", idParamSchema),
    validate("json", updateTemuanSchema),
    async (c) => {
      const { id } = c.req.valid("param");
      const updates = c.req.valid("json");
      const result = await updateTemuan(id, updates);

      return c.json({ message: "Berhasil mengubah Temuan", data: result });
    },
  )
  .delete("/:id", validate("param", idParamSchema), async (c) => {
    const { id } = c.req.valid("param");
    await deleteTemuan(id);

    return c.json({ message: "Berhasil menghapus Temuan" });
  });

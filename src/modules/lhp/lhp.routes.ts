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

/**
 * Definisi endpoint HTTP untuk modul manajemen data umum LHP (`/api/v1/lhp`).
 *
 * @remarks
 * Daftar `route` yang tersedia:
 *
 * | Method | Endpoint | Validasi | Deskripsi |
 * | :--- | :--- | :--- | :--- |
 * | `GET` | `/:id` | {@link idParamSchema} | Mengambil detail LHP berdasarkan `id`. |
 * | `GET` | `/` | {@link listQuerySchema} | Mengambil daftar ringkasan LHP beserta metadata paginasi. |
 * | `POST` | `/` | {@link createLhpSchema} | Membuat data LHP baru (HTTP `201`). |
 * | `PATCH` | `/:id` | {@link idParamSchema}, {@link updateLhpSchema} | Memperbarui sebagian data LHP berdasarkan `id`. |
 * | `DELETE` | `/:id` | {@link idParamSchema} | Menghapus data LHP secara soft delete. |
 */
export const routes = new Hono()
  .get("/:id", validate("param", idParamSchema), async (c) => {
    const { id } = c.req.valid("param");
    const result = await getLHP(id);

    return c.json({
      message: "Berhasil mengambil LHP",
      data: result,
    });
  })
  .get("/", validate("query", listQuerySchema), async (c) => {
    const query = c.req.valid("query");
    const { data, meta } = await listLHP(query);

    return c.json({
      message: "Berhasil mengambil LHP",
      data,
      meta,
    });
  })
  .post("/", validate("json", createLhpSchema), async (c) => {
    const data = c.req.valid("json");
    const { id } = await createLHP(data);

    return c.json(
      {
        message: "Berhasil membuat LHP",
        data: { id },
      },
      201,
    );
  })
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
  .delete("/:id", validate("param", idParamSchema), async (c) => {
    const { id } = c.req.valid("param");
    await deleteLHP(id);

    return c.json({ message: "Berhasil menghapus LHP" });
  });

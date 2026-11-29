import { createFactory, Factory } from "hono/factory";
import { zValidator } from "@hono/zod-validator";
import {
  createLhpSchema,
  idParamSchema,
  lhpFilterSchema,
  updateLhpSchema,
} from "./lhp.schema";
import { lhpService } from "./lhp.service";

const factory = createFactory();

export const getAllLhpHandler = factory.createHandlers(
  zValidator("query", lhpFilterSchema),
  async (c) => {
    const query = c.req.valid("query");
    const result = await lhpService.findAll(query);

    if (!result) {
      return c.json({
        message: "LHP tidak ditemukan",
        data: null,
      });
    }

    return c.json({
      message: `${result.items.length} LHP ditemukan`,
      data: result.items,
      meta: {
        page: result.page,
        limit: result.limit,
        total: result.total,
        totalPages: result.totalPages,
      },
    });
  },
);

export const getLhpHandler = factory.createHandlers(
  zValidator("query", lhpFilterSchema),
  async (c) => {
    const query = c.req.valid("query");
    const result = await lhpService.findAll(query);

    if (!result) {
      return c.json({
        message: "LHP tidak ditemukan",
        data: null,
      });
    }

    return c.json({
      message: `${result.items.length} LHP ditemukan`,
      data: result.items,
    });
  },
);

export const createLhpHandler = factory.createHandlers(
  zValidator("json", createLhpSchema),
  async (c) => {
    const body = c.req.valid("json");
    const created = await lhpService.create(body);

    return c.json({ message: "LHP berhasil ditambahkan", data: created }, 201);
  },
);

export const updateLhpHandler = factory.createHandlers(
  zValidator("param", idParamSchema),
  zValidator("json", updateLhpSchema),
  async (c) => {
    const { id } = c.req.valid("param");
    const body = c.req.valid("json");

    const updated = await lhpService.update(id, body);
    if (!updated) {
      return c.json(
        {
          message: "LHP tidak ditemukan",
          data: null,
        },
        404,
      );
    }

    return c.json({
      message: "LHP berhasil diubah",
      data: updated,
    });
  },
);

export const deleteLhpHandler = factory.createHandlers(
  zValidator("param", idParamSchema),
  async (c) => {
    const { id } = c.req.valid("param");
    const deleted = await lhpService.remove(id);

    if (!deleted) {
      return c.json(
        {
          message: "LHP tidak ditemukan",
          data: null,
        },
        404,
      );
    }

    return c.json({
      message: "LHP berhasil dihapus",
      data: deleted,
    });
  },
);

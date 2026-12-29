import type { ValidationTargets } from "hono";
import { zValidator } from "@hono/zod-validator";
import type { ZodType } from "zod";
import { AppError } from "./errors";

export const validate = <T extends ZodType, K extends keyof ValidationTargets>(
  target: K,
  schema: T,
) =>
  zValidator(target, schema, (result) => {
    if (!result.success) {
      const msg = result.error.issues
        .map((i) => `${i.path.join(".")}: ${i.message}`)
        .join(", ");
      throw new AppError(422, "VALIDATION", msg);
    }
  });

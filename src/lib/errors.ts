import type { ErrorHandler } from "hono";
import { HTTPException } from "hono/http-exception";

export class AppError extends Error {
  constructor(
    public status: 400 | 401 | 403 | 404 | 409 | 422,
    public code: string,
    message: string,
  ) {
    super(message);
  }
}

export const notFound = (what: string) =>
  new AppError(404, "NOT_FOUND", `${what} tidak ditemukan`);

export const errorHandler: ErrorHandler = (err, c) => {
  if (err instanceof AppError) {
    return c.json(
      { error: { code: err.code, message: err.message } },
      err.status,
    );
  }
  if (err instanceof HTTPException) {
    return c.json(
      { error: { code: "HTTP_ERROR", message: err.message } },
      err.status,
    );
  }
  console.error(err); // detail lempar ke log
  return c.json(
    { error: { code: "INTERNAL", message: "Terjadi kesalahan" } },
    500,
  );
};

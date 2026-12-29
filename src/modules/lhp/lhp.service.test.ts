import { beforeEach, describe, expect, mock, test } from "bun:test";

const findById = mock();
const findMany = mock();
const countAll = mock();
const insert = mock();
const update = mock();
const softDelete = mock();

mock.module("./lhp.repo", () => ({
  findById,
  findMany,
  countAll,
  insert,
  update,
  softDelete,
}));

// import setelah mock dipasang
const { getLHP, deleteLHP } = await import("./lhp.service");

beforeEach(() => {
  findById.mockReset();
  softDelete.mockReset();
});

describe("getLHP", () => {
  test("mengembalikan data", async () => {
    const fake = { id: 1 } as Awaited<ReturnType<typeof getLHP>>;
    findById.mockResolvedValue({ id: 1 });

    expect(await getLHP(1)).toEqual(fake);
    expect(findById).toHaveBeenCalledWith(1);
  });

  test("404 kalau tidak ada", async () => {
    findById.mockResolvedValue(undefined);

    await expect(getLHP(1)).rejects.toMatchObject({ status: 404 });
  });
});

describe("deleteLHP", () => {
  test("404 kalau tidak ada atau sudah dihapus", async () => {
    softDelete.mockResolvedValue(undefined);

    await expect(deleteLHP(1)).rejects.toMatchObject({ status: 404 });
  });
});

const { studentPath, studentData, pageOf } = require("../public/logic");
describe("studentPath", () => {
  test.each([
    [" Informatika ", "/students?jurusan=Informatika"],
    ["   ", "/students"],
    ["A & B", "/students?jurusan=A%20%26%20B"],
  ])('filter "%s"', (input, expected) => {
    const path = studentPath(input);
    expect(path).toBe(expected);
  });
});
describe("studentData", () => {
  test.each([
    ["Raka", "Raka"],
    [" Raka Putra ", "Raka Putra"],
    ["   ", ""],
  ])('nama "%s"', (name, expected) => {
    const fields = {
      nim: { value: " 001 " },
      nama: { value: name },
      jurusan: { value: " TI " },
      extra: { value: "x" },
    };
    const result = studentData(fields);
    expect(result).toEqual({ nim: "001", nama: expected, jurusan: "TI" });
  });
});
describe("pageOf", () => {
  test.each([
    [9, 2, 2, [9]],
    [0, 1, 1, []],
    [2, -1, 1, [1, 2]],
    [9, 99, 2, [9]],
  ])("%i baris, permintaan halaman %i", (n, request, page, rows) => {
    const data = Array.from({ length: n }, (_, i) => i + 1);
    const result = pageOf(data, request);
    expect(result).toEqual({
      page,
      pages: Math.max(1, Math.ceil(n / 8)),
      rows,
    });
    expect(data).toHaveLength(n);
  });
});

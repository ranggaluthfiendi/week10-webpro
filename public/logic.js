function studentPath(jurusan) {
  const q = jurusan.trim();
  return q ? "/students?jurusan=" + encodeURIComponent(q) : "/students";
}
function studentData(fields) {
  return {
    nim: fields.nim.value.trim(),
    nama: fields.nama.value.trim(),
    jurusan: fields.jurusan.value.trim(),
  };
}
function pageOf(items, requested) {
  const pages = Math.max(1, Math.ceil(items.length / 8));
  const page = Math.min(
    pages,
    Math.max(1, Number.isInteger(requested) ? requested : 1),
  );
  return { page, pages, rows: items.slice((page - 1) * 8, page * 8) };
}
if (typeof module !== "undefined")
  module.exports = { studentPath, studentData, pageOf };

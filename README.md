# Data Mahasiswa | Pemrograman Web

Rangga Luthfiendi • 103022400021

Aplikasi CRUD mahasiswa dengan NestJS, Prisma dan PostgreSQL. Pengembangan dari [versi awal](https://github.com/ranggaluthfiendi/week10-webpro/tree/73955c3). Antarmuka HTML, CSS dan JavaScript mendukung filter jurusan serta tampilan seluler.

## Menjalankan lokal

1. Gunakan Node.js 24 atau 26 dan PostgreSQL 16. Jalankan `npm ci`.
2. Salin `.env.example` menjadi `.env`. Isi DATABASE_URL untuk database baru milik sendiri.
3. Jalankan `npm run db:generate`, `npx prisma migrate dev`, kemudian `npm run build`.
4. Opsional, isi database lokal kosong dengan `node scripts/seed-demo.cjs` untuk mengulang audit.
5. Jalankan `npm start` lalu akses http://127.0.0.1:3001 sesuai PORT. Jalankan `npm test` untuk Jest.

## Pekan 12 | Kontrak dan pengujian

Fungsi murni ada di public/logic.js. Setiap pengujian di scripts/frontend.test.js menyiapkan masukan, menjalankan fungsi, lalu membandingkan hasilnya dengan ekspektasi.

| Fungsi | Perilaku yang diharapkan | Kasus tepi |
| --- | --- | --- |
| studentPath | Pangkas spasi dan encode jurusan di URL | Filter kosong tidak menambah query. Karakter & tidak memecah parameter. |
| studentData | Ambil NIM, nama dan jurusan. Pertahankan nol di depan NIM. | Abaikan properti lain. Nama berisi spasi menjadi string kosong. |
| pageOf | Ambil maksimal delapan baris tanpa mengubah array | Batasi nomor halaman ke rentang yang tersedia. Daftar kosong tetap halaman 1. |

![Keluaran pengujian Jest](docs/screenshots/jest.png)

## Audit Chrome Lighthouse

Satu pengukuran per versi menggunakan Lighthouse 13.9.1 mode mobile di Chrome 159, NestJS lokal dan 1.500 mahasiswa fiktif pada PostgreSQL yang sama. Audit sesudah dilakukan sebelum penambahan fitur AI. Nilai bisa berbeda saat diulang.

| Metrik | Sebelum | Sesudah |
| --- | ---: | ---: |
| Skor performa | 96 | 100 |
| Total Blocking Time | 243,5 ms | 0 ms |
| Largest Contentful Paint | 839 ms | 759 ms |
| Elemen DOM | 12.040 | 109 |

Lighthouse menyoroti latensi dokumen (potensi penghematan sekitar 5 KiB dengan kompresi), rantai permintaan kritis dan tugas panjang pada main thread. Tabel semula membentuk 1.500 baris beserta tombolnya. Pagination sisi klien membatasi render menjadi delapan baris. Data tetap diunduh seluruhnya sehingga pagination server masih bisa mengurangi transfer.

Filter lama memakai tombol Terapkan. Pencarian otomatis kini menunggu 350 ms setelah ketikan terakhir. Uji mengetik Informatika dengan interval 35 ms menghasilkan satu permintaan filter. Tombol Terapkan tetap bisa dipakai langsung. Debounce membantu saat interaksi, sehingga tidak menjelaskan kenaikan skor pemuatan awal.

| Sebelum | Sesudah |
| --- | --- |
| ![Sebelum](docs/screenshots/awal.png) | ![Sesudah](docs/screenshots/akhir.png) |

### Tampilan desktop dan mobile

![Desktop](docs/screenshots/desktop.png)

<img src="docs/screenshots/mobile.png" width="320" alt="Mobile">

## Pekan 13 | Draf mahasiswa dari teks

[Rancangan dan batas kepercayaan](docs/arsitektur.md) • [Endpoint dan normalisasi](src/ai.controller.ts)

- Isi GROQ_API_KEY dari Groq Console dan OPERATOR_TOKEN dengan nilai acak privat minimal 24 karakter. Contoh pembuat token lokal: `node -e "console.log(require('crypto').randomBytes(24).toString('hex'))"`.
- Masukkan OPERATOR_TOKEN ke kolom token operator. Token ini berbeda dari kunci Groq. Token hanya dipakai untuk AI dan perubahan data. GET bersifat publik. Gunakan data fiktif saja.
- Coba teks “Nadia Putri, 123456789012, Informatika”. Klik Buat draf AI, periksa hasilnya lalu klik Simpan. Jika kunci salah, operator tetap bisa mengisi formulir manual.
- POST /ai/draft menerima JSON dengan field text sepanjang 8 sampai 400 karakter. Respons dibatasi pada nim, nama dan jurusan. Kolom yang tidak lolos pemeriksaan menjadi string kosong.
- Uji CRUD lengkap dengan `npm run test:e2e` setelah build pada database uji lokal kosong yang sudah dimigrasi, dengan Microsoft Edge terpasang.

## Pekan 14 | Vercel dan Neon

[Frontend](https://webpro-103022400021.vercel.app/) • [API](https://webpro-103022400021-api.vercel.app/students) • [Jumlah data](https://webpro-103022400021-api.vercel.app/students/count)

Dua proyek Vercel terpisah. Untuk backend pilih preset NestJS, isi environment production dari .env.example dan gunakan koneksi Neon di DATABASE_URL. Set HOST ke 0.0.0.0 dan FRONTEND_URL ke origin frontend tanpa garis miring di akhir. Build menggunakan `npx prisma generate && npx prisma migrate deploy && npm run build`. Gunakan modul ESM dengan NodeNext.

Publikasikan index.html dan logic.js dari public bersama config.js yang dibuat saat rilis frontend. Isi config.js hanya alamat API publik, misalnya `window.API_URL="https://webpro-103022400021-api.vercel.app"`. Untuk pengembangan lokal NestJS melayani config.js dengan origin yang sama. Jangan sertakan berkas .env dalam rilis.
## Bukti pengujian AI

| Kondisi | Hasil |
| --- | --- |
| [Draf normal](docs/screenshots/normal.png) | Tiga isian muncul. POST /students baru dikirim setelah klik Simpan. |
| [Kunci salah](docs/screenshots/invalid.png) | HTTP 503, formulir manual tetap tersedia. |
| [Prompt injection](docs/screenshots/injection.png) | HTTP 200, hanya tiga field lolos. |

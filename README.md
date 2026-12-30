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

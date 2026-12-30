# Rancangan fitur draf mahasiswa

```mermaid
sequenceDiagram
    participant F as Browser
    participant B as NestJS
    participant G as Groq
    participant D as PostgreSQL
    F->>B: Batas 1 • POST /ai/draft + Bearer + teks fiktif
    B->>B: Guard dan validasi DTO
    B->>G: Batas 2 • instruksi tetap dan teks
    G-->>B: JSON tidak tepercaya
    B->>B: normalize dan cek bukti di teks
    B-->>F: nim, nama, jurusan
    F->>F: Periksa dan koreksi
    F->>B: Klik Simpan • POST /students
    B->>D: INSERT
```

Browser tidak tepercaya. Server memeriksa token operator dan panjang teks sebelum memanggil model.
Di batas kedua, penyedia eksternal tidak mendapat akses ke basis data atau token operator.
Hanya backend membaca GROQ_API_KEY dari .env atau secret hosting saat menangani POST /ai/draft.
Contoh masukan "Nadia Putri, 123456789012, Informatika" menjadi tiga isian formulir.
Kolom yang tidak bisa dipastikan harus kosong supaya operator dapat melengkapinya.

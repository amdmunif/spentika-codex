# Website Fullstack SMP Negeri 3 Kaliakajar

Website sekolah modern berbasis fullstack dengan:
- Front-end: React + Tailwind CSS
- Back-end: Node.js + Express
- Database: MySQL

Bahasa konten menggunakan Bahasa Indonesia formal, dengan desain responsif, clean, dan siap dikembangkan.

## 1. Struktur Folder

```txt
buatkan-sebuah-website-sekolah-berbasis-fullstack/
├── client/                      # Front-end React
│   ├── src/
│   │   ├── api/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   ├── index.html
│   ├── package.json
│   └── tailwind.config.js
├── server/                      # Back-end Express API
│   ├── src/
│   │   ├── config/
│   │   ├── controllers/
│   │   ├── middleware/
│   │   ├── routes/
│   │   ├── scripts/
│   │   ├── utils/
│   │   ├── app.js
│   │   └── server.js
│   ├── uploads/
│   │   ├── news/
│   │   └── gallery/
│   ├── .env.example
│   └── package.json
├── db/
│   └── schema.sql               # Struktur tabel + seed data awal
├── .gitignore
└── README.md
```

## 2. Fitur yang Tersedia

### Front-end
- Homepage modern dengan hero, statistik, highlight, CTA PPDB.
- Halaman: Tentang Kami, Akademik, Berita (search + pagination), Detail Berita, Galeri, PPDB, Kontak.
- Form PPDB online dan form pesan kontak dengan notifikasi setelah submit.
- Layout responsif untuk desktop, tablet, dan mobile.
- Smooth scroll, whitespace luas, tipografi modern (Poppins).

### Back-end
- REST API publik dan admin.
- Login admin berbasis JWT.
- CRUD:
  - Berita
  - Galeri
  - Data pendaftaran siswa (PPDB)
  - Pesan kontak
- Validasi input menggunakan `express-validator`.
- Upload gambar berita & galeri menggunakan `multer`.
- Proteksi endpoint admin dengan middleware autentikasi.
- Sanitasi input dasar dan security header (`helmet`).

### Database (MySQL)
Tabel sesuai kebutuhan:
- `users`
- `students_applications`
- `news`
- `gallery`
- `contacts`

Setiap tabel memiliki:
- `id` (primary key)
- `created_at`
- `updated_at`

## 3. Cara Menjalankan Project

### Prasyarat
- Node.js 18+
- MySQL 8+

### A. Setup Database
1. Buat database & tabel dari file SQL:
   ```bash
   mysql -u root -p < db/schema.sql
   ```
2. File SQL sudah menyertakan seed admin dan contoh berita.

### B. Jalankan Back-end
1. Masuk ke folder server:
   ```bash
   cd server
   ```
2. Install dependency:
   ```bash
   npm install
   ```
3. Salin env:
   ```bash
   cp .env.example .env
   ```
4. Sesuaikan isi `.env` dengan konfigurasi MySQL lokal.
5. Jalankan server:
   ```bash
   npm run dev
   ```
6. API berjalan di:
   - `http://localhost:5000/api`
   - Health check: `http://localhost:5000/api/health`

### C. Jalankan Front-end
1. Buka terminal baru, lalu:
   ```bash
   cd client
   npm install
   ```
2. (Opsional) buat file `.env` di folder `client`:
   ```env
   VITE_API_URL=http://localhost:5000/api
   ```
3. Jalankan:
   ```bash
   npm run dev
   ```
4. Akses website:
   - `http://localhost:5173`

## 4. Login Admin

- URL login: `http://localhost:5173/admin`
- Email awal dari seed SQL:
  - `admin@smpn3kaliakajar.sch.id`
- Password awal:
  - Sesuaikan hash pada `db/schema.sql` dengan password yang Anda inginkan.

Untuk membuat hash password baru:
```bash
cd server
npm run hash:password -- "PasswordBaruAnda"
```
Lalu update kolom `password_hash` pada tabel `users`.

## 5. Ringkasan Endpoint API

### Public
- `GET /api/public/stats`
- `GET /api/public/news?page=1&limit=6&search=...`
- `GET /api/public/news/:slug`
- `GET /api/public/gallery`
- `POST /api/public/applications`
- `POST /api/public/contacts`

### Auth
- `POST /api/auth/login`

### Admin (butuh Bearer token)
- `GET/POST/PUT/DELETE /api/admin/news`
- `GET/POST/PUT/DELETE /api/admin/gallery`
- `GET/PATCH/DELETE /api/admin/applications`
- `GET/PATCH/DELETE /api/admin/contacts`

## 6. Penjelasan Singkat Tiap Bagian

- `client/src/pages`: seluruh halaman website (publik + admin).
- `client/src/api/http.js`: konfigurasi axios, base URL API, token interceptor.
- `server/src/controllers`: logika bisnis per modul.
- `server/src/routes`: definisi endpoint API.
- `server/src/middleware`: autentikasi JWT, upload, error handler.
- `server/src/utils`: helper sanitasi input dan slug URL berita.
- `db/schema.sql`: struktur database, relasi sederhana, seed data awal.

## 7. Catatan Skalabilitas

Arsitektur sudah modular dan siap dikembangkan:
- Mudah menambah modul baru (contoh: agenda, e-learning, alumni).
- Dapat diperluas dengan Redis cache, reverse proxy Nginx, atau object storage.
- Siap dipisah ke microservices bila kebutuhan trafik meningkat.

## 8. CI/CD ke cPanel

Panduan lengkap CI/CD GitHub Actions ke cPanel tersedia di:
- [DEPLOY_CPANEL.md](/Users/ahmadmunif/Documents/Codex/2026-04-27/buatkan-sebuah-website-sekolah-berbasis-fullstack/DEPLOY_CPANEL.md)

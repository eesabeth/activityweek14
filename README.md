# Task Manager — Tugas Week 14

Aplikasi pengelola task sederhana dengan frontend React, TypeScript, Vite, dan Tailwind CSS. Frontend memakai Fetch API untuk mengelola data pada backend Express; backend memakai Prisma untuk menyimpan task di PostgreSQL/Neon.

## Endpoint API Week 10

Backend berjalan di `http://localhost:3000`. Semua route task menggunakan prefix `/api/tasks`.

| Method | Path | Request | Response |
| --- | --- | --- | --- |
| `GET` | `/api/tasks` | — | `200`, array task `{ id, title, createdAt }`, diurutkan dari yang lama. |
| `POST` | `/api/tasks` | JSON `{ "title": "..." }` | `201`, task yang dibuat. Jika gagal: `500` dan JSON `{ "error": "Gagal menambahkan tugas" }`. |
| `PUT` | `/api/tasks/:id` | `:id` adalah ID task; JSON `{ "title": "..." }` | `200`, task yang diperbarui. Jika tidak ditemukan: `404` dengan teks `Tugas tidak ditemukan`. |
| `DELETE` | `/api/tasks/:id` | `:id` adalah ID task | `204`, tanpa body. Jika tidak ditemukan: `404` dengan teks `Tugas tidak ditemukan`. |

`GET` mengembalikan `500` dengan JSON `{ "error": "Gagal mengambil data dari database" }` bila gagal mengambil data. Route create dan update menerima judul sebagai string di body JSON.

## Menjalankan backend

```bash
cd backend
npm install
```

Salin `backend/.env.example` menjadi `backend/.env`, lalu isi `DATABASE_URL` dengan URL database PostgreSQL/Neon milik Anda. Jangan commit file `.env`.

```bash
npx prisma generate
npm start
```

Server tersedia di `http://localhost:3000`.

## Menjalankan frontend

Di terminal lain dari root repository:

```bash
cd frontend
npm install
```

Opsional, salin `frontend/.env.example` menjadi `frontend/.env` untuk mengatur `VITE_API_URL`. Nilai default-nya adalah `http://localhost:3000/api`.

```bash
npm run dev
```

Buka URL Vite yang ditampilkan di terminal (umumnya `http://localhost:5173`). Pastikan backend sudah berjalan. Frontend memuat daftar task saat halaman dibuka dan memuat ulang data setelah task ditambah, diedit, atau dihapus.

## Tangkapan layar

- [Halaman utama](screenshots/halaman-utama.png)
- [Form edit](screenshots/form-edit.png)

Simpan tangkapan layar aplikasi dengan nama tersebut di folder `screenshots/` agar tautan ini dapat ditampilkan.

## Pemeriksaan lokal

```bash
cd frontend
npm run build
```

Sebelum mengumpulkan tugas, coba tambah task, edit, muat ulang halaman, hapus task, lalu muat ulang kembali untuk memastikan data sinkron dengan database.

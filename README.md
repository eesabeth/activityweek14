# Tugas Week 14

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

```bash
npx prisma generate
npm start
```

Server tersedia di `http://localhost:3000`.

## Menjalankan frontend

Di terminal lain dari root repo yang sama:

```bash
cd frontend
npm install
```

Pastikan isi `.env` sudah berisi URL Database yang benar, lalu:

```bash
npm run dev
```

Buka URL Vite yang ditampilkan di terminal (umumnya `http://localhost:5173`). Pastikan backend sudah berjalan. Frontend memuat daftar task saat halaman dibuka dan memuat ulang data setelah task ditambah, diedit, atau dihapus.

## Screenshots

Berikut beberapa hasil uji di website:  
- Edit task:
  <img src="screenshots/editTask.png" width="450">
  <img src="screenshots/editdeleteTask.png" width="450">  
- Add task:
  <img src="screenshots/addTask.png" width="450">
  <img src="screenshots/addTask2.png" width="450">
- Delete task:
  <img src="screenshots/deleteTask2.png" width="450">


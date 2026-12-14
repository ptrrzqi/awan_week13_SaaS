# Twelve-Factor App (Front-End & Back-End)
Repositori ini berisi aplikasi front-end dan back-end yang menerapkan tiga prinsip Twelve-Factor App: Codebase, Dependencies, dan Config.
## Daftar File
### Root
- `.gitignore`: Git mengecualikan `node_modules/`, `dist/`, dan `.env` dari riwayat commit agar repositori bebas dari hasil build dan konfigurasi lokal.
- `README.md`: Ringkasan isi proyek serta perintah untuk menjalankan aplikasi.
### Back-End (`backend/`)
- `package.json`: Daftar library back-end (`express`, `dotenv`) dan skrip `npm start`.
- `package-lock.json`: Kunci versi paket agar `npm install` memasang dependensi identik di mesin lain.
- `.env.example`: Contoh variabel `PORT` dan `CORS_ORIGIN`. Kamu menyalin file ini ke `.env` sebelum menjalankan server.
- `server.js`: Menjalankan Express pada `PORT` dari `.env`, memasang header `CORS_ORIGIN`, dan melayani endpoint `GET /api/hello`.
### Front-End (`frontend/`)
- `package.json`: Daftar paket front-end (`vite`) beserta skrip `npm run dev` dan `npm run build`.
- `package-lock.json`: Kunci versi paket front-end untuk menjaga konsistensi instalasi.
- `.env.example`: Contoh variabel `VITE_API_URL`. Kamu menyalin file ini ke `.env` lalu mengisi alamat back-end di sana.
- `index.html`: Halaman utama yang memuat `main.js` sebagai modul ES.
- `main.js`: Membaca `VITE_API_URL`, memanggil `/api/hello` lewat `fetch`, lalu menulis hasil atau pesan galat ke elemen `#output`.
## Cara Menjalankan
1. Masuk ke `backend/`, salin `.env.example` menjadi `.env`, jalankan `npm install`, lalu `npm start`.
2. Masuk ke `frontend/`, salin `.env.example` menjadi `.env`, jalankan `npm install`, lalu `npm run dev`.

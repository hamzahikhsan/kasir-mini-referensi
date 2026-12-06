# Kasir Mini — Repo Referensi Mentor

Aplikasi kasir sederhana untuk kelas **Vibe Coding — Bikin Aplikasi Kasir Pakai AI** (Crygle Academy).
Repo ini dipakai mentor untuk demo, uji coba alur kelas, dan **titik susul** bagi peserta yang tertinggal.

Stack: React + Vite (JavaScript), CSS biasa + variabel, data di `localStorage`. Tanpa backend, tanpa API key.

## Cabang

| Cabang | Isi | Dipakai kapan |
|---|---|---|
| `malam-1` | Identitas toko, navigasi tab, katalog produk (tambah/ubah/hapus) | Awal malam 2, untuk yang tertinggal |
| `malam-2` | + Layar kasir, keranjang, bayar & kembalian, simpan transaksi, riwayat | Awal malam 3, untuk yang tertinggal |
| `main` (= malam 3) | + Bonus B-1 stok & badge "Kosong", B-3 struk cetak, B-4 mode gelap, B-5 ringkasan hari ini | Demo malam 1 & penutup |

Pindah cabang: `git switch malam-1` (kembali: `git switch main`).

## Menjalankan

```bash
npm install
npm run dev      # buka http://localhost:5173
npm test         # cek otomatis skenario uji U-1..U-6 + bonus
npm run build    # yang dijalankan Vercel saat deploy
```

## Deploy ke Vercel

Push repo ke GitHub → vercel.com → login dengan GitHub → **Import** repo → framework terdeteksi **Vite** → **Deploy**. Tidak perlu pengaturan tambahan.

## Ganti jadi toko sendiri

1. `src/config/toko.js`: nama, emoji, alamat, warna utama & aksen.
2. `src/data/produkAwal.js`: daftar produk awal.
3. Di browser yang sudah pernah membuka aplikasi, data lama tetap tersimpan. Untuk melihat produk awal yang baru, hapus data situs atau jalankan `localStorage.clear()` di console.

## Aturan untuk AI

`AGENTS.md` dibaca otomatis oleh Antigravity. Isinya sama dengan `Claude-Brainstorming/starter/AGENTS.md`.

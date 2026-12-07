# HANDOFF — Kelas Vibe Coding "Kasir Mini" (Crygle Academy)

Dokumen ini untuk AI agent berikutnya yang melanjutkan pekerjaan ini. Ditulis 7 Desember 2026 oleh Claude (Claude Code) bersama mentor.
Bahasa kerja dengan mentor: **Bahasa Indonesia**.

---

## 1. Konteks singkat

- **Pengguna** adalah mentor kelas **"Vibe Coding — Bikin Aplikasi Kasir Pakai AI"** di Crygle Academy.
- **Format kelas:**
  - 3 malam, masing-masing 90 menit (19.30–21.00 WIB), daring.
  - Peserta siswa SMP/SMK.
  - AI agent yang dipakai peserta: **Google Antigravity**.
- **Tujuan kelas:** peserta pulang membawa:
  1. aplikasi kasir milik sendiri yang jalan dan online;
  2. pemahaman cara memakai AI agent untuk membuat website atau aplikasi.
- **Kondisi peserta:** memakai laptop sendiri, sudah punya akun Google dan GitHub. Instalasi Node.js, Git, dan Antigravity dipandu di awal kelas.
- **Keputusan teknis mentor (Opsi A):**
  - React + Vite (JavaScript).
  - Data disimpan di `localStorage` browser.
  - Kode di GitHub, lalu deploy ke Vercel.
  - Supabase, login, dan mode offline masuk ke misi bonus atau Versi Lanjutan, bukan jalur inti.

## 2. Lokasi file

Root workspace: `/media/hamzah-pc/data1/Workspace 2/POS APP CRYGLE ACADEMY/`

| Path (relatif ke root) | Isi |
|---|---|
| `docs/pos/` | Dokumen lama milik mentor (versi produksi, terlalu besar untuk kelas). **Jangan dihapus**; dipetakan ke Versi Lanjutan. |
| `Claude-Brainstorming/README.md` | Indeks folder + ringkasan keputusan + langkah berikutnya |
| `Claude-Brainstorming/00-audit-dokumen-lama.md` | Audit dokumen lama |
| `Claude-Brainstorming/01-prd-kelas.md` | PRD kelas: jalur inti, misi bonus B-1…B-n, aturan bisnis, skenario uji U-1…U-6 |
| `Claude-Brainstorming/02-sistem-desain.md` | Token warna/huruf/jarak, tata letak, komponen, bahasa UI |
| `Claude-Brainstorming/03-arsitektur.md` | Stack, struktur folder, bentuk data, alur Git & deploy, risiko |
| `Claude-Brainstorming/04-panduan-kelas-3-malam.md` | Rundown per menit + prompt Antigravity per malam |
| `Claude-Brainstorming/05-versi-lanjutan.md` | Jalan naik ke versi produksi |
| `Claude-Brainstorming/starter/AGENTS.md` | Aturan yang dibaca Antigravity di project peserta |
| `Claude-Brainstorming/starter/tokens.css` | Token desain siap salin |
| `Claude-Brainstorming/kasir-mini-referensi/` | **Repo referensi yang sudah jadi**; dokumen ini berada di dalamnya |
| `.claude/launch.json` | Konfigurasi preview `kasir-mini` (port 5173) untuk Browser pane di Claude desktop |

## 3. Repo referensi `kasir-mini-referensi`

**Status:** selesai, dan sudah di-push ke GitHub (publik).

- **URL:** https://github.com/hamzahikhsan/kasir-mini-referensi
- **Cabang default:** `main`

**Catatan penting:** repo ini dibuat oleh Claude, **bukan** lewat Antigravity. Jadi belum terbukti bahwa peserta bisa mengikutinya dalam 90 menit per malam.

### Cabang (titik susul peserta)

| Cabang | Commit | Isi |
|---|---|---|
| `malam-1` | ef425fe | Identitas toko, navigasi tab, katalog produk (tambah/ubah/hapus) |
| `malam-2` | 81660e8 | + layar kasir, keranjang, bayar & kembalian, simpan transaksi, riwayat |
| `malam-3` = `main` | 53f9e17 | + bonus B-1 stok & badge "Kosong", B-3 struk cetak, B-4 mode gelap, B-5 ringkasan hari ini |

Ketiga cabang di GitHub sudah dicek dan cocok dengan commit lokal. Commit berikutnya memakai atribusi `Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>`.

> **Perhatian untuk mengubah cabang:** `main` dan `malam-3` menunjuk commit yang sama. Kalau ada perbaikan yang juga relevan untuk cabang lebih awal, terapkan di cabang yang tepat lalu bawa ke cabang sesudahnya. Jangan sampai `malam-1` berisi fitur malam 2.

### Stack & perintah

- React 19, Vite 8, JavaScript.
- oxlint.
- CSS biasa + variabel.
- Tanpa router: tab disimpan sebagai state di `App.jsx`.
- Tanpa backend, tanpa API key.

```bash
npm install
npm run dev      # http://localhost:5173
npm test         # node --test "src/**/*.test.js" — 9 tes, semua lulus
npm run lint     # bersih
npm run build    # bersih (yang dijalankan Vercel)
```

### Struktur kode

```
src/
  config/toko.js          nama, emoji, alamat, warnaUtama, warnaAksen (Warung Crygle 🏪, #2563EB / #FACC15)
  data/produkAwal.js      6 produk awal dengan stok
  data/penyimpanan.js     SATU-SATUNYA tempat akses localStorage
  utils/rupiah.js         formatRupiah ("Rp 12.500"), formatWaktu ("27 Des 2026, 19.45")
  utils/transaksi.js      hitungSubtotal, hitungTotal, hitungKembalian, buatNomorTransaksi,
                          buatTransaksi, ringkasanHarian (B-5), kurangiStok (B-1)
  utils/transaksi.test.js tes U-1, U-2, U-3, U-5/U-6, keranjang kosong, penomoran, format, B-5, B-1
  components/             Tombol, Badge, Modal (Esc menutup), Toast (2,5 dtk), KeadaanKosong,
                          KartuProduk, BarisKeranjang, PanelTotal, Struk (#struk-cetak)
  pages/                  HalamanKasir, HalamanProduk, HalamanRiwayat
  styles/tokens.css       token desain (+ --teks-pada-aksen)
  styles/global.css       semua gaya; mobile @media (max-width: 899px); @media print hanya struk
  App.jsx                 state tab, produk, transaksi, keranjang, pengaturan, struk, toast
```

### Aturan bisnis yang sudah dipakai di kode

Ikuti aturan ini kalau mengubah kode.

**Data dan uang**
- Kunci `localStorage`: `kasirmini.produk`, `kasirmini.transaksi`, `kasirmini.pengaturan`.
- Kalau JSON rusak, aplikasi kembali ke data default dan menulis `console.warn`.
- Uang selalu **integer rupiah**.

**Transaksi**
- Item transaksi adalah **snapshot** nama dan harga. Mengubah atau menghapus produk tidak mengubah riwayat (U-5, U-6).
- Transaksi tidak pernah dihapus; pembatalan hanya mengubah `status`.
- Nomor transaksi berformat `TRX-YYYYMMDD-NNN`, urut per hari.
- Simpan Transaksi ditolak kalau keranjang kosong atau uang kurang (tampil "Uang kurang Rp …").

**Stok**
- `stok: null` berarti stok tidak dilacak.
- Kalau stok 0, kartu produk menampilkan badge "Kosong" dan tidak bisa diklik.
- Jumlah di keranjang dibatasi stok, dengan toast sebagai peringatan.

**Tampilan**
- Tidak boleh ada warna langsung di CSS komponen; selalu pakai token.
- Target sentuh minimal 44px.

### Verifikasi yang sudah dilakukan

- **Browser desktop:**
  - U-1 sampai U-4.
  - Batas stok dan badge "Kosong".
  - Modal struk.
  - Mode gelap.
  - Ringkasan B-5.
  - Tidak ada error di console.
- **Lebar HP:**
  - Bar bawah dan sheet keranjang.
  - Teks rupiah dan tombol "Uang pas" tidak terlipat.
- **U-5 dan U-6:** hanya diverifikasi lewat tes otomatis, belum diklik di browser.

## 4. Perubahan lain di luar repo

- `--teks-pada-aksen: #0F172A` ditambahkan ke `starter/tokens.css` dan `02-sistem-desain.md`, supaya teks di atas warna aksen tidak memakai warna langsung.
- `04-panduan-kelas-3-malam.md` mendapat catatan **"Jebakan"** setelah Prompt 1.3:
  - **Masalah:** kalau `produkAwal.js` diubah setelah aplikasi pernah dibuka, produk baru tidak muncul karena data lama tersimpan di `localStorage`.
  - **Solusi:** hapus data situs atau jalankan `localStorage.clear()`.
- `Claude-Brainstorming/README.md` mendapat baris repo referensi. Langkah berikutnya nomor 2 menegaskan bahwa uji coba dengan Antigravity masih perlu dilakukan.

## 5. Yang BELUM dikerjakan (kandidat langkah berikutnya)

Urutkan sesuai prioritas mentor; tanyakan dulu sebelum memulai.

1. **Deploy repo referensi ke Vercel.** Akan dipakai untuk demo di awal malam 1.
   - Login di vercel.com dengan GitHub, Import repo, lalu Deploy. Tidak perlu pengaturan tambahan.
   - Ini memakai akun mentor, jadi mentor yang mengklik. Jangan membuat akun atau menyetujui izin OAuth atas nama mentor.
2. **Uji coba memakai Antigravity** dengan prompt di `04-panduan-kelas-3-malam.md`.
   - Catat waktu per prompt: apakah 90 menit per malam cukup?
   - Revisi prompt berdasarkan hasilnya (langkah 3 di README).
3. **Cek syarat usia akun Vercel dan GitHub** untuk peserta di bawah umur, lalu siapkan cadangan GitHub Pages. Ada di checklist mentor di `04`.
4. **Kirim checklist persiapan ke peserta** pada H-3 (template ada di `04`).
5. Belum diputuskan: misi bonus B-6 (diskon) dan bonus lain di PRD belum diimplementasikan di repo referensi. Tanyakan mentor apakah perlu.

## 6. Pelajaran dan preferensi dari sesi ini

- **Jangan klaim sesuatu sudah ada sebelum benar-benar dibuat atau dicek.** Mentor pernah menegur karena folder dokumen diklaim ada padahal belum ditulis. Selalu verifikasi dengan `ls` atau `git` sebelum melapor.
- Mentor suka **pilihan dengan rekomendasi yang jelas**, dan memutuskan sendiri hal-hal yang berdampak keluar, seperti visibilitas repo, nama repo, dan deploy.
- Prompt untuk peserta harus **contoh yang diubah sendiri, bukan disalin persis**. Setiap prompt punya bagian "Ubah sendiri" agar aplikasi tiap peserta berbeda.
- Bahasa UI dan dokumen: Indonesia sederhana untuk siswa SMP/SMK. Nama variabel dan fungsi juga berbahasa Indonesia (`hitungTotal`, `ambilProduk`, `HalamanKasir`).
- **Jebakan teknis yang sudah ditemui:**
  - `node --test src/` gagal; pakai glob `"src/**/*.test.js"`.
  - `preview_start` di Claude desktop butuh `.claude/launch.json` di **root workspace**, bukan di dalam repo.

## 7. Catatan keamanan

- Repo ini **publik**. Jangan pernah commit password, token, API key, atau file `.env` (`.env*` sudah ada di `.gitignore`).
- **File `HANDOFF.md` ini belum di-commit.** Kalau di-commit dan di-push, file ini ikut terbaca publik. Kalau mentor tidak menginginkannya, pindahkan ke luar repo atau tambahkan ke `.gitignore`.

// SATU-SATUNYA file yang boleh menyentuh localStorage.
// Kalau nanti pindah ke database online (Supabase), cukup file ini yang diganti.
import produkAwal from './produkAwal.js'

const KUNCI = {
  produk: 'kasirmini.produk',
  transaksi: 'kasirmini.transaksi',
  pengaturan: 'kasirmini.pengaturan',
}

function baca(kunci, cadangan) {
  const teks = localStorage.getItem(kunci)
  if (teks === null) return null
  try {
    return JSON.parse(teks)
  } catch {
    console.warn(`Data "${kunci}" rusak, memakai data cadangan.`)
    return cadangan
  }
}

function tulis(kunci, nilai) {
  localStorage.setItem(kunci, JSON.stringify(nilai))
}

// ——— Produk ———
export function ambilProduk() {
  const daftar = baca(KUNCI.produk, produkAwal)
  if (!Array.isArray(daftar)) {
    tulis(KUNCI.produk, produkAwal)
    return produkAwal
  }
  return daftar
}

export function simpanProduk(daftar) {
  tulis(KUNCI.produk, daftar)
}

// ——— Transaksi ———
export function ambilTransaksi() {
  const daftar = baca(KUNCI.transaksi, [])
  return Array.isArray(daftar) ? daftar : []
}

// Transaksi baru ditaruh paling depan. Mengembalikan daftar baru.
export function tambahTransaksi(trx) {
  const daftarBaru = [trx, ...ambilTransaksi()]
  tulis(KUNCI.transaksi, daftarBaru)
  return daftarBaru
}

// Transaksi TIDAK PERNAH dihapus. Pembatalan cukup mengubah status.
export function ubahStatusTransaksi(id, status) {
  const daftarBaru = ambilTransaksi().map((t) => (t.id === id ? { ...t, status } : t))
  tulis(KUNCI.transaksi, daftarBaru)
  return daftarBaru
}

// ——— Pengaturan ———
export function ambilPengaturan() {
  const p = baca(KUNCI.pengaturan, {})
  return { tema: 'terang', ...(p && typeof p === 'object' ? p : {}) }
}

export function simpanPengaturan(pengaturan) {
  tulis(KUNCI.pengaturan, pengaturan)
}

// Untuk tombol "Reset data demo". Pemanggil WAJIB minta konfirmasi dulu.
export function resetSemuaData() {
  Object.values(KUNCI).forEach((k) => localStorage.removeItem(k))
}

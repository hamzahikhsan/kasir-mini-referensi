// Logika hitung kasir. Semua fungsi "murni": tidak menyentuh localStorage atau tampilan,
// jadi mudah dicek dengan contoh angka. Semua uang = bilangan bulat rupiah.

export function hitungSubtotal(item) {
  return item.harga * item.jumlah
}

export function hitungTotal(keranjang) {
  return keranjang.reduce((jumlah, item) => jumlah + hitungSubtotal(item), 0)
}

// Hasil negatif berarti uangnya kurang.
export function hitungKembalian(total, bayar) {
  return bayar - total
}

function tanggalPendek(tanggal) {
  const y = tanggal.getFullYear()
  const m = String(tanggal.getMonth() + 1).padStart(2, '0')
  const d = String(tanggal.getDate()).padStart(2, '0')
  return `${y}${m}${d}`
}

// TRX-YYYYMMDD-NNN, NNN urut per hari (mulai dari 001).
export function buatNomorTransaksi(daftarTrx, tanggal = new Date()) {
  const awalan = `TRX-${tanggalPendek(tanggal)}-`
  const terbesar = daftarTrx
    .filter((t) => typeof t.nomor === 'string' && t.nomor.startsWith(awalan))
    .reduce((maks, t) => Math.max(maks, Number(t.nomor.slice(awalan.length)) || 0), 0)
  return awalan + String(terbesar + 1).padStart(3, '0')
}

// Membuat objek transaksi sesuai bentuk data di AGENTS.md.
// Nama & harga DISALIN dari keranjang supaya transaksi lama tidak ikut berubah
// kalau produknya nanti diubah atau dihapus.
export function buatTransaksi({ keranjang, bayar, daftarTrx, waktu = new Date(), metode = 'tunai' }) {
  const item = keranjang.map((i) => ({
    produkId: i.produkId,
    nama: i.nama,
    harga: i.harga,
    jumlah: i.jumlah,
    subtotal: hitungSubtotal(i),
  }))
  const total = hitungTotal(keranjang)
  return {
    id: `t_${waktu.getTime()}`,
    nomor: buatNomorTransaksi(daftarTrx, waktu),
    waktu: waktu.toISOString(),
    item,
    total,
    bayar,
    kembalian: hitungKembalian(total, bayar),
    metode,
    status: 'selesai',
  }
}

// Bonus B-5: ringkasan penjualan pada tanggal tertentu (transaksi dibatalkan tidak dihitung).
export function ringkasanHarian(daftarTrx, tanggal = new Date()) {
  const hari = tanggalPendek(tanggal)
  const hariIni = daftarTrx.filter((t) => t.status !== 'dibatalkan' && tanggalPendek(new Date(t.waktu)) === hari)
  const perProduk = {}
  hariIni.forEach((t) =>
    t.item.forEach((i) => {
      perProduk[i.nama] = (perProduk[i.nama] || 0) + i.jumlah
    }),
  )
  const terlaris = Object.entries(perProduk).sort((a, b) => b[1] - a[1])[0]
  return {
    jumlahTransaksi: hariIni.length,
    totalPenjualan: hariIni.reduce((n, t) => n + t.total, 0),
    terlaris: terlaris ? { nama: terlaris[0], jumlah: terlaris[1] } : null,
  }
}

// Bonus B-1: kurangi stok sesuai isi keranjang. Stok null = tidak dihitung.
export function kurangiStok(daftarProduk, keranjang) {
  return daftarProduk.map((p) => {
    const item = keranjang.find((i) => i.produkId === p.id)
    if (!item || p.stok == null) return p
    return { ...p, stok: Math.max(0, p.stok - item.jumlah) }
  })
}

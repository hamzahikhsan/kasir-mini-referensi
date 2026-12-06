// Cek otomatis skenario uji PRD. Jalankan: npm test
// Memakai node:test bawaan Node.js, jadi tidak perlu memasang paket tambahan.
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { buatNomorTransaksi, buatTransaksi, hitungKembalian, hitungTotal, kurangiStok, ringkasanHarian } from './transaksi.js'
import { formatRupiah } from './rupiah.js'

const keranjang = [
  { produkId: 'p_1', nama: 'Indomie Goreng', harga: 3500, jumlah: 2 },
  { produkId: 'p_2', nama: 'Es Teh Manis', harga: 4000, jumlah: 1 },
]

test('U-1: 2 × 3.500 + 1 × 4.000 = 11.000', () => {
  assert.equal(hitungTotal(keranjang), 11000)
})

test('U-2: bayar 10.000 → kurang 1.000', () => {
  assert.equal(hitungKembalian(11000, 10000), -1000)
})

test('U-3: bayar 15.000 → kembalian 4.000', () => {
  assert.equal(hitungKembalian(11000, 15000), 4000)
})

test('keranjang kosong → total 0', () => {
  assert.equal(hitungTotal([]), 0)
})

test('nomor transaksi urut per hari', () => {
  const tgl = new Date(2026, 11, 27, 19, 45)
  assert.equal(buatNomorTransaksi([], tgl), 'TRX-20261227-001')
  const lama = [{ nomor: 'TRX-20261227-003' }, { nomor: 'TRX-20261226-009' }]
  assert.equal(buatNomorTransaksi(lama, tgl), 'TRX-20261227-004')
  assert.equal(buatNomorTransaksi(lama, new Date(2026, 11, 28)), 'TRX-20261228-001')
})

test('U-5/U-6: item transaksi menyimpan salinan nama & harga', () => {
  const trx = buatTransaksi({ keranjang, bayar: 15000, daftarTrx: [], waktu: new Date(2026, 11, 27) })
  keranjang[0].harga = 9999
  keranjang[0].nama = 'Diubah'
  assert.equal(trx.item[0].harga, 3500)
  assert.equal(trx.item[0].nama, 'Indomie Goreng')
  assert.equal(trx.item[0].subtotal, 7000)
  assert.equal(trx.total, 11000)
  assert.equal(trx.kembalian, 4000)
  assert.equal(trx.status, 'selesai')
})

test('formatRupiah', () => {
  assert.equal(formatRupiah(12500), 'Rp 12.500')
  assert.equal(formatRupiah(0), 'Rp 0')
  assert.equal(formatRupiah(-2000), '-Rp 2.000')
})

test('B-5: ringkasan harian mengabaikan transaksi dibatalkan & hari lain', () => {
  const tgl = new Date(2026, 11, 27, 20, 0)
  const daftar = [
    { status: 'selesai', waktu: new Date(2026, 11, 27, 19, 0).toISOString(), total: 11000, item: [{ nama: 'Indomie Goreng', jumlah: 2 }, { nama: 'Es Teh Manis', jumlah: 1 }] },
    { status: 'selesai', waktu: new Date(2026, 11, 27, 19, 30).toISOString(), total: 4000, item: [{ nama: 'Es Teh Manis', jumlah: 1 }] },
    { status: 'dibatalkan', waktu: new Date(2026, 11, 27, 19, 40).toISOString(), total: 99000, item: [{ nama: 'Nasi Ayam', jumlah: 9 }] },
    { status: 'selesai', waktu: new Date(2026, 11, 26, 19, 0).toISOString(), total: 5000, item: [{ nama: 'Kopi Susu', jumlah: 1 }] },
  ]
  const r = ringkasanHarian(daftar, tgl)
  assert.equal(r.jumlahTransaksi, 2)
  assert.equal(r.totalPenjualan, 15000)
  assert.equal(r.terlaris.jumlah, 2)
})

test('B-1: stok berkurang, tidak negatif, null tetap null', () => {
  const produk = [
    { id: 'p_1', stok: 5 },
    { id: 'p_2', stok: 1 },
    { id: 'p_3', stok: null },
  ]
  const hasil = kurangiStok(produk, [
    { produkId: 'p_1', jumlah: 2 },
    { produkId: 'p_2', jumlah: 3 },
    { produkId: 'p_3', jumlah: 1 },
  ])
  assert.deepEqual(hasil.map((p) => p.stok), [3, 0, null])
})

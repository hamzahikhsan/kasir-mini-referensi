import { useState } from 'react'
import Badge from '../components/Badge.jsx'
import KeadaanKosong from '../components/KeadaanKosong.jsx'
import Modal from '../components/Modal.jsx'
import Struk from '../components/Struk.jsx'
import Tombol from '../components/Tombol.jsx'
import { formatRupiah, formatWaktu } from '../utils/rupiah.js'
import { ringkasanHarian } from '../utils/transaksi.js'

export default function HalamanRiwayat({ transaksi }) {
  const [dipilih, setDipilih] = useState(null)
  const ringkasan = ringkasanHarian(transaksi)

  return (
    <section className="halaman">
      <div className="halaman-kepala">
        <h1>Riwayat</h1>
      </div>

      {/* Bonus B-5: ringkasan hari ini */}
      <div className="ringkasan">
        <div className="ringkasan-kotak">
          <div className="ringkasan-label">Transaksi hari ini</div>
          <div className="ringkasan-angka">{ringkasan.jumlahTransaksi}</div>
        </div>
        <div className="ringkasan-kotak">
          <div className="ringkasan-label">Penjualan hari ini</div>
          <div className="ringkasan-angka">{formatRupiah(ringkasan.totalPenjualan)}</div>
        </div>
        <div className="ringkasan-kotak">
          <div className="ringkasan-label">Terlaris</div>
          <div className="ringkasan-angka">{ringkasan.terlaris ? `${ringkasan.terlaris.nama} (${ringkasan.terlaris.jumlah})` : '—'}</div>
        </div>
      </div>

      {transaksi.length === 0 ? (
        <KeadaanKosong emoji="🧾" judul="Belum ada transaksi" keterangan="Transaksi yang disimpan di halaman Kasir akan muncul di sini." />
      ) : (
        <ul className="daftar-riwayat">
          {transaksi.map((t) => (
            <li key={t.id}>
              <button type="button" className="baris-riwayat" onClick={() => setDipilih(t)}>
                <div>
                  <div className="riwayat-nomor">{t.nomor}</div>
                  <div className="riwayat-waktu">
                    {formatWaktu(t.waktu)} · {t.item.reduce((n, i) => n + i.jumlah, 0)} item
                  </div>
                </div>
                <div className="riwayat-kanan">
                  {t.status === 'dibatalkan' && <Badge warna="bahaya">Dibatalkan</Badge>}
                  <span className="uang">{formatRupiah(t.total)}</span>
                </div>
              </button>
            </li>
          ))}
        </ul>
      )}

      {dipilih && (
        <Modal judul="Detail transaksi" onTutup={() => setDipilih(null)}>
          <Struk trx={dipilih} />
          <div className="form-aksi">
            <Tombol varian="sekunder" onClick={() => setDipilih(null)}>Tutup</Tombol>
            <Tombol onClick={() => window.print()}>🖨️ Cetak struk</Tombol>
          </div>
        </Modal>
      )}
    </section>
  )
}

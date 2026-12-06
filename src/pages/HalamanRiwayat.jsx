import { useState } from 'react'
import Badge from '../components/Badge.jsx'
import KeadaanKosong from '../components/KeadaanKosong.jsx'
import Modal from '../components/Modal.jsx'
import { formatRupiah, formatWaktu } from '../utils/rupiah.js'

export default function HalamanRiwayat({ transaksi }) {
  const [dipilih, setDipilih] = useState(null)

  return (
    <section className="halaman">
      <div className="halaman-kepala">
        <h1>Riwayat</h1>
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
        <Modal judul={dipilih.nomor} onTutup={() => setDipilih(null)}>
          <p className="riwayat-waktu">{formatWaktu(dipilih.waktu)}</p>
          <table className="tabel-item">
            <tbody>
              {dipilih.item.map((i) => (
                <tr key={i.produkId}>
                  <td>
                    {i.nama}
                    <div className="riwayat-waktu">{i.jumlah} × {formatRupiah(i.harga)}</div>
                  </td>
                  <td className="uang">{formatRupiah(i.subtotal)}</td>
                </tr>
              ))}
            </tbody>
            <tfoot>
              <tr><td>Total</td><td className="uang">{formatRupiah(dipilih.total)}</td></tr>
              <tr><td>Bayar ({dipilih.metode})</td><td className="uang">{formatRupiah(dipilih.bayar)}</td></tr>
              <tr><td>Kembalian</td><td className="uang">{formatRupiah(dipilih.kembalian)}</td></tr>
            </tfoot>
          </table>
        </Modal>
      )}
    </section>
  )
}

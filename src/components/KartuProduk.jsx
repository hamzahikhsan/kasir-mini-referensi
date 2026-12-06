import { formatRupiah } from '../utils/rupiah.js'
import Badge from './Badge.jsx'

// Kalau onKlik diisi, seluruh kartu bisa diklik (dipakai di halaman Kasir).
// Kalau aksi diisi, tombol-tombol aksi tampil di bawah (dipakai di halaman Produk).
export default function KartuProduk({ produk, onKlik, aksi }) {
  const adaStok = produk.stok != null // null = stok tidak dihitung
  const kosong = adaStok && produk.stok <= 0

  const isi = (
    <>
      {kosong ? (
        <span className="kartu-badge"><Badge warna="bahaya">Kosong</Badge></span>
      ) : (
        adaStok && produk.stok <= 5 && <span className="kartu-badge"><Badge warna="peringatan">Sisa {produk.stok}</Badge></span>
      )}
      <div className="kartu-emoji" aria-hidden="true">{produk.emoji || '📦'}</div>
      <div className="kartu-nama">{produk.nama}</div>
      <div className="kartu-harga">{formatRupiah(produk.harga)}</div>
      <div className="kartu-kategori">
        {produk.kategori}
        {adaStok && !onKlik && ` · Stok ${produk.stok}`}
      </div>
    </>
  )

  if (onKlik) {
    return (
      <button type="button" className={`kartu kartu-klik ${kosong ? 'kartu-kosong' : ''}`} onClick={() => onKlik(produk)} disabled={kosong}>
        {isi}
      </button>
    )
  }

  return (
    <div className={`kartu ${kosong ? 'kartu-kosong' : ''}`}>
      {isi}
      {aksi && <div className="kartu-aksi">{aksi}</div>}
    </div>
  )
}

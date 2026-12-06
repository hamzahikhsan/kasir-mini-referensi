import { formatRupiah } from '../utils/rupiah.js'

// Kalau onKlik diisi, seluruh kartu bisa diklik (dipakai di halaman Kasir).
// Kalau aksi diisi, tombol-tombol aksi tampil di bawah (dipakai di halaman Produk).
export default function KartuProduk({ produk, onKlik, aksi }) {
  const isi = (
    <>
      <div className="kartu-emoji" aria-hidden="true">{produk.emoji || '📦'}</div>
      <div className="kartu-nama">{produk.nama}</div>
      <div className="kartu-harga">{formatRupiah(produk.harga)}</div>
      {produk.kategori && <div className="kartu-kategori">{produk.kategori}</div>}
    </>
  )

  if (onKlik) {
    return (
      <button type="button" className="kartu kartu-klik" onClick={() => onKlik(produk)}>
        {isi}
      </button>
    )
  }

  return (
    <div className="kartu">
      {isi}
      {aksi && <div className="kartu-aksi">{aksi}</div>}
    </div>
  )
}

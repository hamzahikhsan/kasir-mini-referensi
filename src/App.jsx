import { useCallback, useEffect, useState } from 'react'
import toko from './config/toko.js'
import { ambilProduk, ambilTransaksi, simpanProduk, tambahTransaksi } from './data/penyimpanan.js'
import HalamanKasir from './pages/HalamanKasir.jsx'
import HalamanProduk from './pages/HalamanProduk.jsx'
import HalamanRiwayat from './pages/HalamanRiwayat.jsx'
import Toast from './components/Toast.jsx'
import { buatTransaksi, hitungTotal } from './utils/transaksi.js'

const TAB = [
  { id: 'kasir', label: 'Kasir', emoji: '🧾' },
  { id: 'produk', label: 'Produk', emoji: '📦' },
  { id: 'riwayat', label: 'Riwayat', emoji: '🕘' },
]

export default function App() {
  const [halamanAktif, setHalamanAktif] = useState('kasir')
  const [produk, setProduk] = useState(ambilProduk)
  const [transaksi, setTransaksi] = useState(ambilTransaksi)
  const [keranjang, setKeranjang] = useState([]) // disimpan di sini supaya tidak hilang saat pindah tab
  const [toast, setToast] = useState(null)

  // Warna toko dari config/toko.js dipasang ke variabel CSS.
  useEffect(() => {
    const akar = document.documentElement.style
    akar.setProperty('--warna-utama', toko.warnaUtama)
    akar.setProperty('--warna-aksen', toko.warnaAksen)
    document.title = `${toko.nama} · Kasir`
  }, [])

  const tampilkanToast = useCallback((pesan, jenis = 'sukses') => setToast({ pesan, jenis, id: Date.now() }), [])
  const tutupToast = useCallback(() => setToast(null), [])

  function ubahProduk(daftarBaru) {
    simpanProduk(daftarBaru)
    setProduk(daftarBaru)
  }

  // Mengembalikan true kalau transaksi tersimpan.
  function simpanTransaksi(bayar) {
    const total = hitungTotal(keranjang)
    if (keranjang.length === 0 || bayar < total) return false

    const trx = buatTransaksi({ keranjang, bayar, daftarTrx: transaksi })
    setTransaksi(tambahTransaksi(trx))
    setKeranjang([])
    tampilkanToast(`Transaksi ${trx.nomor} tersimpan`)
    return true
  }

  return (
    <div className="aplikasi">
      <header className="header">
        <div className="header-toko">
          <span className="header-emoji" aria-hidden="true">{toko.emoji}</span>
          <span className="header-nama">{toko.nama}</span>
        </div>
        <nav className="tab" aria-label="Menu utama">
          {TAB.map((t) => (
            <button
              key={t.id}
              type="button"
              className="tab-item"
              aria-current={halamanAktif === t.id ? 'page' : undefined}
              onClick={() => setHalamanAktif(t.id)}
            >
              <span aria-hidden="true">{t.emoji}</span> {t.label}
            </button>
          ))}
        </nav>
      </header>

      <main className="isi">
        {halamanAktif === 'kasir' && (
          <HalamanKasir produk={produk} keranjang={keranjang} onUbahKeranjang={setKeranjang} onSimpanTransaksi={simpanTransaksi} />
        )}
        {halamanAktif === 'produk' && <HalamanProduk produk={produk} onUbahProduk={ubahProduk} tampilkanToast={tampilkanToast} />}
        {halamanAktif === 'riwayat' && <HalamanRiwayat transaksi={transaksi} />}
      </main>

      {toast && <Toast key={toast.id} pesan={toast.pesan} jenis={toast.jenis} onSelesai={tutupToast} />}
    </div>
  )
}

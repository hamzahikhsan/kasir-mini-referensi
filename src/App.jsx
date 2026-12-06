import { useCallback, useEffect, useState } from 'react'
import toko from './config/toko.js'
import { ambilProduk, simpanProduk } from './data/penyimpanan.js'
import HalamanProduk from './pages/HalamanProduk.jsx'
import KeadaanKosong from './components/KeadaanKosong.jsx'
import Toast from './components/Toast.jsx'

const TAB = [
  { id: 'kasir', label: 'Kasir', emoji: '🧾' },
  { id: 'produk', label: 'Produk', emoji: '📦' },
  { id: 'riwayat', label: 'Riwayat', emoji: '🕘' },
]

export default function App() {
  const [halamanAktif, setHalamanAktif] = useState('produk')
  const [produk, setProduk] = useState(ambilProduk)
  const [toast, setToast] = useState(null)

  // Warna toko dari config/toko.js dipasang ke variabel CSS.
  useEffect(() => {
    const akar = document.documentElement.style
    akar.setProperty('--warna-utama', toko.warnaUtama)
    akar.setProperty('--warna-aksen', toko.warnaAksen)
    document.title = `${toko.nama} · Kasir`
  }, [])

  function ubahProduk(daftarBaru) {
    simpanProduk(daftarBaru)
    setProduk(daftarBaru)
  }

  const tampilkanToast = useCallback((pesan, jenis = 'sukses') => setToast({ pesan, jenis, id: Date.now() }), [])
  const tutupToast = useCallback(() => setToast(null), [])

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
        {halamanAktif === 'kasir' && <KeadaanKosong emoji="🚧" judul="Segera hadir" keterangan="Layar kasir dibuat di malam 2." />}
        {halamanAktif === 'produk' && <HalamanProduk produk={produk} onUbahProduk={ubahProduk} tampilkanToast={tampilkanToast} />}
        {halamanAktif === 'riwayat' && <KeadaanKosong emoji="🚧" judul="Segera hadir" keterangan="Riwayat transaksi dibuat di malam 2." />}
      </main>

      {toast && <Toast key={toast.id} pesan={toast.pesan} jenis={toast.jenis} onSelesai={tutupToast} />}
    </div>
  )
}

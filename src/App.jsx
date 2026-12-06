import { useCallback, useEffect, useState } from 'react'
import toko from './config/toko.js'
import {
  ambilPengaturan,
  ambilProduk,
  ambilTransaksi,
  simpanPengaturan,
  simpanProduk,
  tambahTransaksi,
} from './data/penyimpanan.js'
import HalamanKasir from './pages/HalamanKasir.jsx'
import HalamanProduk from './pages/HalamanProduk.jsx'
import HalamanRiwayat from './pages/HalamanRiwayat.jsx'
import Modal from './components/Modal.jsx'
import Struk from './components/Struk.jsx'
import Toast from './components/Toast.jsx'
import Tombol from './components/Tombol.jsx'
import { buatTransaksi, hitungTotal, kurangiStok } from './utils/transaksi.js'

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
  const [pengaturan, setPengaturan] = useState(ambilPengaturan)
  const [strukTerakhir, setStrukTerakhir] = useState(null)
  const [toast, setToast] = useState(null)

  // Warna toko dari config/toko.js dipasang ke variabel CSS.
  useEffect(() => {
    const akar = document.documentElement.style
    akar.setProperty('--warna-utama', toko.warnaUtama)
    akar.setProperty('--warna-aksen', toko.warnaAksen)
    document.title = `${toko.nama} · Kasir`
  }, [])

  // Bonus B-4: mode gelap memakai atribut data-tema di <html>.
  useEffect(() => {
    document.documentElement.dataset.tema = pengaturan.tema
  }, [pengaturan.tema])

  function gantiTema() {
    const baru = { ...pengaturan, tema: pengaturan.tema === 'gelap' ? 'terang' : 'gelap' }
    simpanPengaturan(baru)
    setPengaturan(baru)
  }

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
    ubahProduk(kurangiStok(produk, keranjang)) // bonus B-1
    setKeranjang([])
    setStrukTerakhir(trx) // bonus B-3
    tampilkanToast(`Transaksi ${trx.nomor} tersimpan`)
    return true
  }

  return (
    <div className="aplikasi">
      <header className="header">
        <div className="header-toko">
          <span className="header-emoji" aria-hidden="true">{toko.emoji}</span>
          <span className="header-nama">{toko.nama}</span>
          <button
            type="button"
            className="tombol-tema"
            onClick={gantiTema}
            aria-label={pengaturan.tema === 'gelap' ? 'Pakai mode terang' : 'Pakai mode gelap'}
          >
            {pengaturan.tema === 'gelap' ? '☀️' : '🌙'}
          </button>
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
          <HalamanKasir
            produk={produk}
            keranjang={keranjang}
            onUbahKeranjang={setKeranjang}
            onSimpanTransaksi={simpanTransaksi}
            tampilkanToast={tampilkanToast}
          />
        )}
        {halamanAktif === 'produk' && <HalamanProduk produk={produk} onUbahProduk={ubahProduk} tampilkanToast={tampilkanToast} />}
        {halamanAktif === 'riwayat' && <HalamanRiwayat transaksi={transaksi} />}
      </main>

      {strukTerakhir && (
        <Modal judul="Transaksi tersimpan ✅" onTutup={() => setStrukTerakhir(null)}>
          <Struk trx={strukTerakhir} />
          <div className="form-aksi">
            <Tombol varian="sekunder" onClick={() => setStrukTerakhir(null)}>Transaksi baru</Tombol>
            <Tombol onClick={() => window.print()}>🖨️ Cetak struk</Tombol>
          </div>
        </Modal>
      )}

      {toast && <Toast key={toast.id} pesan={toast.pesan} jenis={toast.jenis} onSelesai={tutupToast} />}
    </div>
  )
}

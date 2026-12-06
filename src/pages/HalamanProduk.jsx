import { useState } from 'react'
import KartuProduk from '../components/KartuProduk.jsx'
import KeadaanKosong from '../components/KeadaanKosong.jsx'
import Modal from '../components/Modal.jsx'
import Tombol from '../components/Tombol.jsx'

const FORM_KOSONG = { nama: '', harga: '', kategori: '', emoji: '', stok: '' }

export default function HalamanProduk({ produk, onUbahProduk, tampilkanToast }) {
  const [form, setForm] = useState(null) // null = modal tertutup
  const [idDiubah, setIdDiubah] = useState(null)
  const [pesanError, setPesanError] = useState('')
  const [akanDihapus, setAkanDihapus] = useState(null)

  function bukaTambah() {
    setForm(FORM_KOSONG)
    setIdDiubah(null)
    setPesanError('')
  }

  function bukaUbah(p) {
    setForm({ nama: p.nama, harga: String(p.harga), kategori: p.kategori || '', emoji: p.emoji || '', stok: p.stok == null ? '' : String(p.stok) })
    setIdDiubah(p.id)
    setPesanError('')
  }

  function tutupForm() {
    setForm(null)
  }

  function simpan(e) {
    e.preventDefault()
    const nama = form.nama.trim()
    const harga = Number(form.harga)
    if (!nama) return setPesanError('Nama produk belum diisi.')
    if (!Number.isInteger(harga) || harga <= 0) return setPesanError('Harga harus angka bulat lebih dari 0, contoh 3500.')

    const stokTeks = form.stok.trim()
    const stok = stokTeks === '' ? null : Number(stokTeks)
    if (stok !== null && (!Number.isInteger(stok) || stok < 0)) return setPesanError('Stok harus angka bulat 0 atau lebih, atau dikosongkan.')

    const data = { nama, harga, kategori: form.kategori.trim() || 'Lainnya', emoji: form.emoji.trim() || '📦', stok }

    if (idDiubah) {
      onUbahProduk(produk.map((p) => (p.id === idDiubah ? { ...p, ...data } : p)))
      tampilkanToast(`${nama} berhasil diubah`)
    } else {
      onUbahProduk([...produk, { id: `p_${Date.now()}`, ...data }])
      tampilkanToast(`${nama} berhasil ditambahkan`)
    }
    setForm(null)
  }

  function hapus() {
    onUbahProduk(produk.filter((p) => p.id !== akanDihapus.id))
    tampilkanToast(`${akanDihapus.nama} dihapus`)
    setAkanDihapus(null)
  }

  return (
    <section className="halaman">
      <div className="halaman-kepala">
        <h1>Produk</h1>
        <Tombol onClick={bukaTambah}>+ Tambah produk</Tombol>
      </div>

      {produk.length === 0 ? (
        <KeadaanKosong emoji="📦" judul="Belum ada produk" keterangan="Tambahkan produk pertamamu dulu.">
          <Tombol onClick={bukaTambah}>+ Tambah produk</Tombol>
        </KeadaanKosong>
      ) : (
        <div className="grid-produk">
          {produk.map((p) => (
            <KartuProduk
              key={p.id}
              produk={p}
              aksi={
                <>
                  <Tombol varian="sekunder" onClick={() => bukaUbah(p)}>Ubah</Tombol>
                  <Tombol varian="hantu" onClick={() => setAkanDihapus(p)}>Hapus</Tombol>
                </>
              }
            />
          ))}
        </div>
      )}

      {form && (
        <Modal judul={idDiubah ? 'Ubah produk' : 'Tambah produk'} onTutup={tutupForm}>
          <form className="form" onSubmit={simpan}>
            <label>
              Nama produk
              <input value={form.nama} onChange={(e) => setForm({ ...form, nama: e.target.value })} placeholder="Indomie Goreng" autoFocus />
            </label>
            <label>
              Harga (rupiah)
              <input type="number" inputMode="numeric" min="1" step="1" value={form.harga} onChange={(e) => setForm({ ...form, harga: e.target.value })} placeholder="3500" />
            </label>
            <div className="form-baris">
              <label>
                Kategori
                <input value={form.kategori} onChange={(e) => setForm({ ...form, kategori: e.target.value })} placeholder="Makanan" />
              </label>
              <label>
                Emoji
                <input value={form.emoji} onChange={(e) => setForm({ ...form, emoji: e.target.value })} placeholder="🍜" />
              </label>
            </div>
            <label>
              Stok (kosongkan kalau tidak dihitung)
              <input type="number" inputMode="numeric" min="0" step="1" value={form.stok} onChange={(e) => setForm({ ...form, stok: e.target.value })} placeholder="20" />
            </label>
            {pesanError && <p className="pesan-error">{pesanError}</p>}
            <div className="form-aksi">
              <Tombol varian="sekunder" onClick={tutupForm}>Batal</Tombol>
              <Tombol type="submit">Simpan</Tombol>
            </div>
          </form>
        </Modal>
      )}

      {akanDihapus && (
        <Modal judul="Hapus produk?" onTutup={() => setAkanDihapus(null)}>
          <p>
            <strong>{akanDihapus.nama}</strong> akan dihapus dari katalog. Transaksi lama yang berisi produk ini tetap aman.
          </p>
          <div className="form-aksi">
            <Tombol varian="sekunder" onClick={() => setAkanDihapus(null)}>Batal</Tombol>
            <Tombol varian="bahaya" onClick={hapus}>Ya, hapus</Tombol>
          </div>
        </Modal>
      )}
    </section>
  )
}

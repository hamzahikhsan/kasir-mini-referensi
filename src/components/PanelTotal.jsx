import { formatRupiah } from '../utils/rupiah.js'
import { hitungKembalian } from '../utils/transaksi.js'
import Tombol from './Tombol.jsx'

const UANG_CEPAT = [10000, 20000, 50000, 100000]

export default function PanelTotal({ total, bayar, onUbahBayar, onSimpan }) {
  const bayarAngka = Number(bayar) || 0
  const selisih = hitungKembalian(total, bayarAngka)
  const keranjangKosong = total === 0
  const uangKurang = selisih < 0
  const bisaSimpan = !keranjangKosong && !uangKurang

  return (
    <div className="panel-total">
      <div className="total-baris">
        <span>TOTAL</span>
        <span className="total-angka uang">{formatRupiah(total)}</span>
      </div>

      <label className="label-bayar">
        Uang diterima
        <input
          type="number"
          inputMode="numeric"
          min="0"
          step="500"
          value={bayar}
          onChange={(e) => onUbahBayar(e.target.value)}
          placeholder="0"
          disabled={keranjangKosong}
        />
      </label>

      <div className="uang-cepat">
        <Tombol varian="sekunder" onClick={() => onUbahBayar(String(total))} disabled={keranjangKosong}>Uang pas</Tombol>
        {UANG_CEPAT.map((n) => (
          <Tombol key={n} varian="sekunder" onClick={() => onUbahBayar(String(n))} disabled={keranjangKosong}>
            {n / 1000}rb
          </Tombol>
        ))}
      </div>

      {!keranjangKosong && bayar !== '' && (
        uangKurang ? (
          <p className="pesan-error">Uang kurang {formatRupiah(-selisih)}</p>
        ) : (
          <div className="total-baris kembalian">
            <span>Kembalian</span>
            <span className="uang">{formatRupiah(selisih)}</span>
          </div>
        )
      )}

      <Tombol besar onClick={onSimpan} disabled={!bisaSimpan}>Simpan Transaksi</Tombol>
    </div>
  )
}

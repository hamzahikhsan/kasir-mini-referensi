import toko from '../config/toko.js'
import { formatRupiah, formatWaktu } from '../utils/rupiah.js'

// Bonus B-3: struk seperti kertas kasir. Saat dicetak, hanya bagian ini yang muncul.
export default function Struk({ trx }) {
  return (
    <div className="struk" id="struk-cetak">
      <div className="struk-tengah">
        <div className="struk-toko">{toko.emoji} {toko.nama}</div>
        {toko.alamat && <div>{toko.alamat}</div>}
      </div>
      <div className="struk-garis" />
      <div>{trx.nomor}</div>
      <div>{formatWaktu(trx.waktu)}</div>
      {trx.status === 'dibatalkan' && <div className="struk-tengah">*** DIBATALKAN ***</div>}
      <div className="struk-garis" />
      {trx.item.map((i) => (
        <div key={i.produkId}>
          <div>{i.nama}</div>
          <div className="struk-baris">
            <span>{i.jumlah} x {formatRupiah(i.harga)}</span>
            <span>{formatRupiah(i.subtotal)}</span>
          </div>
        </div>
      ))}
      <div className="struk-garis" />
      <div className="struk-baris struk-tebal"><span>TOTAL</span><span>{formatRupiah(trx.total)}</span></div>
      <div className="struk-baris"><span>Bayar ({trx.metode})</span><span>{formatRupiah(trx.bayar)}</span></div>
      <div className="struk-baris"><span>Kembalian</span><span>{formatRupiah(trx.kembalian)}</span></div>
      <div className="struk-garis" />
      <div className="struk-tengah">Terima kasih! 🙏</div>
    </div>
  )
}

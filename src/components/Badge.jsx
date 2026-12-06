// warna: "netral" | "sukses" | "bahaya" | "peringatan"
export default function Badge({ warna = 'netral', children }) {
  return <span className={`badge badge-${warna}`}>{children}</span>
}

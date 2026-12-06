// varian: "utama" | "sekunder" | "bahaya" | "hantu"
export default function Tombol({ varian = 'utama', besar = false, className = '', type = 'button', ...props }) {
  const kelas = ['tombol', `tombol-${varian}`, besar ? 'tombol-besar' : '', className].filter(Boolean).join(' ')
  return <button type={type} className={kelas} {...props} />
}

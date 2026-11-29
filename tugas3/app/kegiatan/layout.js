export default function KegiatanLayout({ children }) {
  return (
    <>
      <aside className="pemberitahuan" aria-label="Informasi kegiatan">
        <strong>Agenda kampus</strong>
        <p>Jadwal memakai WIB. Datang 15 menit sebelum kegiatan dimulai.</p>
      </aside>
      {children}
    </>
  );
}

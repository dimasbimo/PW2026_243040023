import Navbar from '@/components/Navbar';
import './globals.css';

export const metadata = {
  title: { default: 'Ruang Temu', template: '%s | Ruang Temu' },
  description: 'Katalog kegiatan mahasiswa, dari lokakarya hingga diskusi kampus.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="id">
      <body>
        <header className="header"><Navbar /></header>
        <main className="wadah konten">{children}</main>
        <footer className="footer"><div className="wadah">Ruang Temu - Praktikum Web</div></footer>
      </body>
    </html>
  );
}

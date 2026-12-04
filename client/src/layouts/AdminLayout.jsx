import { useState } from 'react';
import { Outlet, useLocation } from '@tanstack/react-router';
import Sidebar from '../components/admin/Sidebar';
import Navbar from '../components/admin/Navbar';

export default function AdminLayout() {
  const location = useLocation();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  // Menentukan judul header berdasarkan rute aktif saat ini
  const getPageTitle = () => {
    switch (location.pathname) {
      case '/admin/dashboard': return 'Ringkasan Data';
      case '/admin/profil-sekolah': return 'Identitas Madrasah';
      case '/admin/profil-sekolah/kontak': return 'Kontak Madrasah';
      case '/admin/profil-sekolah/visi-misi': return 'Visi & Misi';
      case '/admin/profil-sekolah/sejarah': return 'Sejarah Singkat';
      case '/admin/profil-sekolah/struktur': return 'Struktur Organisasi';
      case '/admin/profil-sekolah/fasilitas': return 'Fasilitas Madrasah';
      case '/admin/berita': return 'Kelola Berita';
      case '/admin/spmb': return 'Verifikasi SPMB';
      case '/admin/rdm': return 'Rapor Digital (RDM)';
      case '/admin/unduhan': return 'Pusat Unduhan';
      case '/admin/faq': return 'Tanya Jawab (FAQ)';
      case '/admin/pengumuman': return 'Pengumuman';
      case '/admin/agenda': return 'Agenda Kegiatan';
      case '/admin/prestasi': return 'Prestasi Madrasah';
      case '/admin/galeri': return 'Galeri Madrasah';
      case '/admin/pengelola': return 'Kelola Pengelola';
      case '/admin/pengaturan-profil': return 'Pengaturan Profil';
      default: return 'Panel Administrator';
    }
  };

  return (
    <div className="flex min-h-[100dvh] bg-canvas font-sans text-ink">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-brand focus:px-4 focus:py-2 focus:text-xs focus:font-semibold focus:text-white focus:shadow-lg"
      >
        Lewati ke konten utama
      </a>

      <Sidebar sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} />

      <div className="flex min-h-[100dvh] min-w-0 flex-1 flex-col">
        <Navbar sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} getPageTitle={getPageTitle} />

        <main id="main-content" tabIndex={-1} className="flex-1 px-4 py-6 outline-none sm:px-6 lg:px-8 lg:py-8">
          <div className="mx-auto w-full max-w-[1240px]">
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  );
}

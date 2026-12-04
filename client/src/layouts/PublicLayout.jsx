import { Outlet } from '@tanstack/react-router';
import Navbar from '../components/public/Navbar';
import Footer from '../components/public/Footer';

// Membungkus seluruh halaman publik dengan navigasi dan footer resmi madrasah
export default function PublicLayout() {
  return (
    <div className="flex min-h-[100dvh] flex-col bg-canvas font-sans text-ink">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-brand focus:px-4 focus:py-2 focus:text-xs focus:font-semibold focus:text-white focus:shadow-lg"
      >
        Lewati ke konten utama
      </a>

      <Navbar />

      <main id="main-content" tabIndex={-1} className="flex-1 outline-none">
        <Outlet />
      </main>

      <Footer />
    </div>
  );
}

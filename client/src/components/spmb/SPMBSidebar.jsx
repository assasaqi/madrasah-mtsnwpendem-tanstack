import { Link, useLocation } from '@tanstack/react-router';
import { FileEdit, LayoutDashboard, X } from 'lucide-react';
import useSchoolProfile from '../../hooks/useSchoolProfile';
import { getFileUrl } from '../../utils/helpers';
import { cx } from '../ui';

const MENU_UTAMA = [
  { path: '/spmb/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { path: '/spmb/formulir', label: 'Formulir & Dokumen', icon: FileEdit }
];

// Menampilkan navigasi samping portal pendaftar dengan gaya yang sama seperti panel admin
export default function SPMBSidebar({ sidebarOpen, setSidebarOpen }) {
  const location = useLocation();
  const { profil } = useSchoolProfile();
  const namaSekolah = profil?.namaSekolah || 'Madrasah';
  const logo = profil?.logo ? getFileUrl(profil.logo) : '';

  // Menyusun kelas satu item menu sesuai status aktifnya
  const itemClass = (active) =>
    cx(
      'relative flex items-center gap-2.5 rounded-md px-2.5 py-2 transition-colors',
      active
        ? 'bg-white/[0.08] font-semibold text-slate-50'
        : 'text-slate-300 hover:bg-white/[0.05] hover:text-white'
    );

  // Menyusun kelas ikon item menu sesuai status aktifnya
  const iconClass = (active) => (active ? 'text-[#34d399]' : 'text-slate-400');

  return (
    <>
      <aside
        className={cx(
          'fixed inset-y-0 left-0 z-40 flex w-[268px] shrink-0 flex-col bg-[#0f172a] text-slate-200 transition-transform duration-200 ease-out lg:sticky lg:bottom-auto lg:top-0 lg:h-[100dvh] lg:self-start lg:translate-x-0 print:hidden',
          sidebarOpen ? 'translate-x-0' : '-translate-x-full'
        )}
      >
        <div className="admin-scroll flex-1 overflow-y-auto">
          <div className="flex items-center justify-between px-5 pb-5 pt-5">
            <div className="flex min-w-0 items-center gap-3">
              {logo ? (
                <span className="flex h-9 w-9 shrink-0 items-center justify-center overflow-hidden rounded-md bg-white p-1">
                  <img src={logo} alt={`Logo ${namaSekolah}`} className="h-full w-full object-contain" />
                </span>
              ) : (
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md border border-slate-700 bg-emerald-500/10 text-[15px] font-semibold leading-none text-[#34d399]">
                  {namaSekolah.charAt(0).toUpperCase()}
                </span>
              )}
              <div className="min-w-0">
                <p className="truncate text-[13.5px] font-semibold leading-tight tracking-[-0.01em] text-slate-50">
                  {namaSekolah}
                </p>
                <p className="mt-0.5 text-[10px] uppercase tracking-[0.18em] text-slate-400">
                  Portal SPMB
                </p>
              </div>
            </div>
            <button
              onClick={() => setSidebarOpen(false)}
              className="inline-flex h-11 w-11 items-center justify-center rounded-md text-slate-400 transition-colors hover:bg-white/5 hover:text-slate-50 lg:hidden"
              aria-label="Tutup menu"
            >
              <X size={18} />
            </button>
          </div>

          <div className="mx-5 border-t border-white/10" />

          <nav aria-label="Portal SPMB" className="px-3 py-4 text-[12.5px]">
            <p className="px-2.5 pb-2 text-[9.5px] font-semibold uppercase tracking-[0.22em] text-slate-500">
              Pendaftaran
            </p>

            <div className="space-y-0.5">
              {MENU_UTAMA.map((item) => {
                const Icon = item.icon;
                const active = location.pathname === item.path;

                return (
                  <Link
                    key={item.path}
                    to={item.path}
                    onClick={() => setSidebarOpen(false)}
                    className={itemClass(active)}
                  >
                    {active && (
                      <span className="absolute left-0 top-1/2 h-4 w-[2px] -translate-y-1/2 rounded-full bg-[#10b981]" />
                    )}
                    <Icon size={15} className={iconClass(active)} />
                    <span>{item.label}</span>
                  </Link>
                );
              })}
            </div>
          </nav>
        </div>
      </aside>

      {sidebarOpen && (
        <div
          onClick={() => setSidebarOpen(false)}
          className="fixed inset-0 z-30 bg-slate-900/60 backdrop-blur-sm lg:hidden print:hidden"
        />
      )}
    </>
  );
}

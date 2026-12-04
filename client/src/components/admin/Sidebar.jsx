import { useContext, useEffect, useId, useRef, useState } from 'react';
import { Link, useLocation, useNavigate } from '@tanstack/react-router';
import {
  LayoutDashboard,
  School,
  Users,
  FileText,
  Megaphone,
  Images,
  LogOut,
  X,
  ChevronDown,
  IdCard,
  MapPin,
  Target,
  History,
  Network,
  Landmark,
  CalendarDays,
  Trophy,
  FolderDown,
  HelpCircle,
  Info,
  Layers,
  BookOpenCheck,
  ShieldCheck,
  PanelLeftClose,
  PanelLeftOpen
} from 'lucide-react';
import { AuthContext } from '../../context/authContextObject';
import useSchoolProfile from '../../hooks/useSchoolProfile';
import { getFileUrl } from '../../utils/helpers';
import { cx } from './uiStyles';

const RAIL_STORAGE_KEY = 'mts_admin_sidebar_collapsed';

// Membaca preferensi mode ringkas sidebar desktop secara aman
function readCollapsedPref() {
  if (typeof window === 'undefined') return false;
  try {
    return window.localStorage.getItem(RAIL_STORAGE_KEY) === '1';
  } catch {
    return false;
  }
}

export default function Sidebar({ sidebarOpen, setSidebarOpen }) {
  const location = useLocation();
  const navigate = useNavigate();
  const navIdPrefix = useId();
  const { user, logout } = useContext(AuthContext);
  const { profil } = useSchoolProfile();

  const closeBtnRef = useRef(null);
  const [collapsed, setCollapsed] = useState(readCollapsedPref);
  const [isMobileViewport, setIsMobileViewport] = useState(() =>
    typeof window !== 'undefined' ? window.matchMedia('(max-width: 1023px)').matches : false
  );
  // Menyimpan pilihan buka/tutup pengguna per grup; grup yang memiliki rute aktif terbuka secara bawaan
  const [menuOverrides, setMenuOverrides] = useState({});

  const isMainAdmin = String(user?.role || '').toUpperCase() === 'ADMIN';
  const namaSekolah = profil?.namaSekolah || 'Madrasah';
  const logo = profil?.logo ? getFileUrl(profil.logo) : '';

  // Pantau breakpoint mobile/desktop agar atribut inert hanya aktif saat drawer mobile tertutup
  useEffect(() => {
    if (typeof window === 'undefined') return undefined;
    const mq = window.matchMedia('(max-width: 1023px)');
    const syncViewport = () => setIsMobileViewport(mq.matches);
    syncViewport();
    mq.addEventListener('change', syncViewport);
    return () => mq.removeEventListener('change', syncViewport);
  }, []);

  // Tangani tombol Escape dan manajemen fokus untuk drawer mobile
  useEffect(() => {
    if (!sidebarOpen || !isMobileViewport) return undefined;

    const previousFocus = document.activeElement;
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') setSidebarOpen(false);
    };

    document.addEventListener('keydown', handleKeyDown);
    closeBtnRef.current?.focus();

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      if (previousFocus && typeof previousFocus.focus === 'function') {
        previousFocus.focus();
      }
    };
  }, [sidebarOpen, isMobileViewport, setSidebarOpen]);

  const toggleCollapsed = () => {
    setCollapsed((prev) => {
      const next = !prev;
      try {
        window.localStorage.setItem(RAIL_STORAGE_KEY, next ? '1' : '0');
      } catch {
        // Abaikan jika penyimpanan lokal dibatasi
      }
      return next;
    });
  };

  const handleLogout = async () => {
    setSidebarOpen(false);
    await logout();
    navigate({ to: '/login' });
  };

  const navSections = [
    {
      id: 'utama',
      label: 'Ringkasan',
      items: [{ path: '/admin/dashboard', label: 'Dashboard', icon: LayoutDashboard }]
    },
    {
      id: 'publikasi',
      label: 'Publikasi & Layanan',
      items: [
        { path: '/admin/berita', label: 'Berita', icon: FileText },
        {
          path: '/admin/informasi',
          label: 'Informasi',
          icon: Info,
          children: [
            { path: '/admin/pengumuman', label: 'Pengumuman', icon: Megaphone },
            { path: '/admin/agenda', label: 'Agenda Kegiatan', icon: CalendarDays },
            { path: '/admin/prestasi', label: 'Prestasi', icon: Trophy }
          ]
        },
        {
          path: '/admin/layanan',
          label: 'Layanan',
          icon: Layers,
          children: [
            { path: '/admin/spmb', label: 'Pendaftaran SPMB', icon: Users },
            ...(isMainAdmin ? [{ path: '/admin/rdm', label: 'Rapor Digital (RDM)', icon: BookOpenCheck }] : []),
            { path: '/admin/unduhan', label: 'Pusat Unduhan', icon: FolderDown },
            { path: '/admin/faq', label: 'Tanya Jawab (FAQ)', icon: HelpCircle }
          ]
        },
        { path: '/admin/galeri', label: 'Galeri', icon: Images }
      ]
    },
    ...(isMainAdmin
      ? [
          {
            id: 'tatakelola',
            label: 'Tata Kelola',
            items: [
              {
                path: '/admin/profil-sekolah',
                label: 'Profil Madrasah',
                icon: School,
                children: [
                  { path: '/admin/profil-sekolah', label: 'Identitas Madrasah', icon: IdCard },
                  { path: '/admin/profil-sekolah/kontak', label: 'Kontak Madrasah', icon: MapPin },
                  { path: '/admin/profil-sekolah/visi-misi', label: 'Visi & Misi', icon: Target },
                  { path: '/admin/profil-sekolah/sejarah', label: 'Sejarah Singkat', icon: History },
                  { path: '/admin/profil-sekolah/struktur', label: 'Struktur Organisasi', icon: Network },
                  { path: '/admin/profil-sekolah/fasilitas', label: 'Fasilitas', icon: Landmark }
                ]
              },
              { path: '/admin/pengelola', label: 'Kelola Pengelola', icon: ShieldCheck }
            ]
          }
        ]
      : [])
  ];

  const isCompactDesktop = collapsed && !isMobileViewport;
  const isHiddenMobileDrawer = isMobileViewport && !sidebarOpen;

  const isChildMatch = (childPath) =>
    location.pathname === childPath || location.pathname.startsWith(`${childPath}/`);

  const handleGroupClick = (item, currentlyOpen) => {
    if (isCompactDesktop) {
      setCollapsed(false);
      try {
        window.localStorage.setItem(RAIL_STORAGE_KEY, '0');
      } catch {
        // Abaikan jika penyimpanan lokal dibatasi
      }
      setMenuOverrides((prev) => ({ ...prev, [item.path]: true }));
      return;
    }

    setMenuOverrides((prev) => ({ ...prev, [item.path]: !currentlyOpen }));
  };

  return (
    <>
      <aside
        id="admin-sidebar"
        role={isMobileViewport && sidebarOpen ? 'dialog' : undefined}
        aria-modal={isMobileViewport && sidebarOpen ? 'true' : undefined}
        aria-label={isMobileViewport && sidebarOpen ? 'Menu panel admin' : undefined}
        inert={isHiddenMobileDrawer}
        className={cx(
          'fixed inset-y-0 left-0 z-40 flex shrink-0 flex-col border-r border-white/[0.08] bg-[#0f172a] text-slate-200 transition-[transform,width] duration-200 ease-out motion-reduce:transition-none lg:sticky lg:top-0 lg:h-[100dvh] lg:self-start lg:translate-x-0',
          isCompactDesktop ? 'lg:w-[74px]' : 'w-[272px]',
          sidebarOpen ? 'translate-x-0 shadow-2xl lg:shadow-none' : '-translate-x-full'
        )}
      >
        {/* Header Identitas Madrasah & Kontrol Rail */}
        <div
          className={cx(
            'flex h-16 shrink-0 items-center border-b border-white/[0.08]',
            isCompactDesktop ? 'justify-center px-2.5' : 'justify-between gap-2 px-4'
          )}
        >
          <Link
            to="/admin/dashboard"
            onClick={() => setSidebarOpen(false)}
            title={isCompactDesktop ? namaSekolah : undefined}
            aria-label={isCompactDesktop ? `${namaSekolah} — Dashboard` : undefined}
            className={cx(
              'flex min-w-0 items-center gap-3 rounded-lg p-1 transition-colors hover:bg-white/[0.04]',
              isCompactDesktop && 'justify-center'
            )}
          >
            {logo ? (
              <span className="flex h-9 w-9 shrink-0 items-center justify-center overflow-hidden rounded-lg bg-white p-1 shadow-xs">
                <img
                  src={logo}
                  alt={`Logo ${namaSekolah}`}
                  decoding="async"
                  className="h-full w-full object-contain"
                />
              </span>
            ) : (
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-emerald-400/25 bg-emerald-500/10 text-[15px] font-semibold leading-none text-[#34d399]">
                {namaSekolah.charAt(0).toUpperCase()}
              </span>
            )}

            {!isCompactDesktop && (
              <div className="min-w-0">
                <p className="truncate text-[13.5px] font-semibold leading-tight tracking-[-0.01em] text-slate-50">
                  {namaSekolah}
                </p>
              </div>
            )}
          </Link>

          {!isCompactDesktop && (
            <button
              type="button"
              onClick={toggleCollapsed}
              title="Ciutkan sidebar"
              aria-label="Ciutkan sidebar"
              aria-expanded="true"
              className="hidden h-8 w-8 shrink-0 items-center justify-center rounded-lg text-slate-400 transition-colors hover:bg-white/[0.06] hover:text-slate-100 cursor-pointer lg:inline-flex"
            >
              <PanelLeftClose size={16} aria-hidden="true" />
            </button>
          )}

          <button
            ref={closeBtnRef}
            type="button"
            onClick={() => setSidebarOpen(false)}
            className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-lg text-slate-400 transition-colors hover:bg-white/[0.06] hover:text-slate-50 lg:hidden"
            aria-label="Tutup menu navigasi"
          >
            <X size={18} aria-hidden="true" />
          </button>
        </div>

        {/* Tombol bentangkan kembali saat dalam mode rail ringkas di desktop */}
        {isCompactDesktop && (
          <div className="hidden justify-center border-b border-white/[0.06] py-2 lg:flex">
            <button
              type="button"
              onClick={toggleCollapsed}
              title="Bentangkan sidebar"
              aria-label="Bentangkan sidebar"
              aria-expanded="false"
              className="inline-flex h-8 w-10 items-center justify-center rounded-lg text-slate-400 transition-colors hover:bg-white/[0.06] hover:text-slate-100 cursor-pointer"
            >
              <PanelLeftOpen size={16} aria-hidden="true" />
            </button>
          </div>
        )}

        {/* Daftar Navigasi Terkelompok */}
        <nav
          aria-label="Admin"
          className={cx(
            'admin-scroll flex-1 overflow-y-auto overscroll-contain py-4 text-[12.5px]',
            isCompactDesktop ? 'px-2.5' : 'px-3'
          )}
        >
          <div className="space-y-5">
            {navSections.map((section, sectionIdx) => (
              <div
                key={section.id}
                className={cx(sectionIdx > 0 && isCompactDesktop && 'border-t border-white/[0.06] pt-4')}
              >
                {!isCompactDesktop && (
                  <p className="px-2.5 pb-1.5 text-[10px] font-semibold uppercase tracking-[0.18em] text-slate-400">
                    {section.label}
                  </p>
                )}

                <div className="space-y-0.5">
                  {section.items.map((item) => {
                    const Icon = item.icon;

                    if (!item.children) {
                      const isActive = location.pathname === item.path;
                      return (
                        <Link
                          key={item.path}
                          to={item.path}
                          aria-current={isActive ? 'page' : undefined}
                          title={isCompactDesktop ? item.label : undefined}
                          aria-label={isCompactDesktop ? item.label : undefined}
                          onClick={() => setSidebarOpen(false)}
                          className={cx(
                            'group relative flex min-h-[44px] items-center rounded-lg transition-colors lg:min-h-[38px]',
                            isCompactDesktop ? 'justify-center px-0' : 'gap-2.5 px-2.5',
                            isActive
                              ? 'bg-emerald-500/[0.14] font-semibold text-white'
                              : 'text-slate-300 hover:bg-white/[0.06] hover:text-white'
                          )}
                        >
                          {isActive && (
                            <span
                              aria-hidden="true"
                              className="absolute left-0 top-1/2 h-5 w-[3px] -translate-y-1/2 rounded-r-full bg-[#10b981]"
                            />
                          )}
                          <Icon
                            size={16}
                            aria-hidden="true"
                            className={cx(
                              'shrink-0 transition-colors',
                              isActive ? 'text-[#34d399]' : 'text-slate-400 group-hover:text-slate-200'
                            )}
                          />
                          {!isCompactDesktop && <span className="truncate">{item.label}</span>}
                        </Link>
                      );
                    }

                    const isGroupActive = item.children.some((child) => isChildMatch(child.path));
                    const isOpen =
                      menuOverrides[item.path] !== undefined ? menuOverrides[item.path] : isGroupActive;
                    const submenuId = `${navIdPrefix}-${item.path.replace(/[^a-z0-9]/gi, '-')}`;

                    return (
                      <div key={item.path}>
                        <button
                          type="button"
                          onClick={() => handleGroupClick(item, isOpen)}
                          aria-expanded={isCompactDesktop ? false : isOpen}
                          aria-controls={isCompactDesktop ? undefined : submenuId}
                          title={isCompactDesktop ? `${item.label} (bentangkan menu)` : undefined}
                          aria-label={isCompactDesktop ? `${item.label}, bentangkan submenu` : undefined}
                          className={cx(
                            'group relative flex min-h-[44px] w-full items-center rounded-lg text-left transition-colors cursor-pointer lg:min-h-[38px]',
                            isCompactDesktop ? 'justify-center px-0' : 'gap-2.5 px-2.5',
                            isGroupActive
                              ? 'bg-white/[0.05] font-semibold text-white'
                              : 'text-slate-300 hover:bg-white/[0.06] hover:text-white'
                          )}
                        >
                          {isGroupActive && (
                            <span
                              aria-hidden="true"
                              className="absolute left-0 top-1/2 h-5 w-[3px] -translate-y-1/2 rounded-r-full bg-[#10b981]"
                            />
                          )}
                          <Icon
                            size={16}
                            aria-hidden="true"
                            className={cx(
                              'shrink-0 transition-colors',
                              isGroupActive ? 'text-[#34d399]' : 'text-slate-400 group-hover:text-slate-200'
                            )}
                          />
                          {!isCompactDesktop && (
                            <>
                              <span className="flex-1 truncate">{item.label}</span>
                              <ChevronDown
                                size={14}
                                aria-hidden="true"
                                className={cx(
                                  'shrink-0 text-slate-400 transition-transform duration-200 motion-reduce:transition-none',
                                  isOpen && 'rotate-180 text-slate-200'
                                )}
                              />
                            </>
                          )}
                        </button>

                        {!isCompactDesktop && (
                          <div
                            id={submenuId}
                            inert={!isOpen}
                            className={cx(
                              'grid transition-[grid-template-rows,opacity] duration-200 ease-out motion-reduce:transition-none',
                              isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                            )}
                          >
                            <div className="overflow-hidden">
                              <div className="ml-4 mt-1 space-y-0.5 border-l border-white/[0.1] pl-2.5 pb-1">
                                {item.children.map((child) => {
                                  const isChildActive = location.pathname === child.path;
                                  const ChildIcon = child.icon;

                                  return (
                                    <Link
                                      key={child.path}
                                      to={child.path}
                                      aria-current={isChildActive ? 'page' : undefined}
                                      onClick={() => setSidebarOpen(false)}
                                      className={cx(
                                        'flex min-h-[40px] items-center gap-2 rounded-md px-2.5 py-1.5 text-[12px] transition-colors lg:min-h-[34px]',
                                        isChildActive
                                          ? 'bg-emerald-500/[0.14] font-semibold text-white'
                                          : 'text-slate-300/90 hover:bg-white/[0.05] hover:text-white'
                                      )}
                                    >
                                      {ChildIcon && (
                                        <ChildIcon
                                          size={14}
                                          aria-hidden="true"
                                          className={cx(
                                            'shrink-0',
                                            isChildActive ? 'text-[#34d399]' : 'text-slate-400'
                                          )}
                                        />
                                      )}
                                      <span className="truncate">{child.label}</span>
                                    </Link>
                                  );
                                })}
                              </div>
                            </div>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </nav>

        {/* Footer: Keluar */}
        <div
          className={cx(
            'shrink-0 border-t border-white/[0.08] bg-[#0b1220]/70',
            isCompactDesktop ? 'p-2.5' : 'p-3'
          )}
        >
          <button
            type="button"
            onClick={handleLogout}
            title={isCompactDesktop ? 'Keluar dari panel' : undefined}
            aria-label={isCompactDesktop ? 'Keluar dari panel' : undefined}
            className={cx(
              'flex min-h-[44px] w-full items-center rounded-lg text-[12px] font-medium text-slate-300 transition-colors hover:bg-rose-500/20 hover:text-rose-200 cursor-pointer lg:min-h-[38px]',
              isCompactDesktop ? 'justify-center px-0' : 'gap-2.5 px-2.5'
            )}
          >
            <LogOut size={16} aria-hidden="true" className="shrink-0" />
            {!isCompactDesktop && <span>Keluar dari panel</span>}
          </button>
        </div>
      </aside>

      {sidebarOpen && (
        <div
          aria-hidden="true"
          onClick={() => setSidebarOpen(false)}
          className="fixed inset-0 z-30 bg-slate-900/60 backdrop-blur-[2px] transition-opacity motion-reduce:transition-none lg:hidden"
        />
      )}
    </>
  );
}

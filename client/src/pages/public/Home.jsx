import { useEffect, useState } from 'react';
import { Link } from '@tanstack/react-router';
import { ArrowRight, ExternalLink } from 'lucide-react';
import { publicService } from '../../services/publicService';
import { getFileUrl } from '../../utils/helpers';
import useSchoolProfile from '../../hooks/useSchoolProfile';
import CardRow from '../../components/public/CardRow';
import NewsCard from '../../components/public/NewsCard';
import AnnouncementCard from '../../components/public/AnnouncementCard';
import { Alert } from '../../components/ui';

// Menampilkan beranda publik dengan konten yang seluruhnya berasal dari basis data
export default function Home() {
  const { profil: profilCache } = useSchoolProfile();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState('');

  useEffect(() => {
    let masihAktif = true;

    const muat = async () => {
      setErrorMsg('');
      try {
        const hasil = await publicService.getHomeData();
        if (masihAktif) setData(hasil || null);
      } catch (error) {
        console.error('Gagal memuat beranda:', error);
        if (masihAktif) {
          setData(null);
          setErrorMsg('Konten beranda belum dapat dimuat. Coba muat ulang halaman.');
        }
      } finally {
        if (masihAktif) setLoading(false);
      }
    };

    muat();

    return () => {
      masihAktif = false;
    };
  }, []);

  const profil = data?.schoolProfile || profilCache;
  const berita = Array.isArray(data?.latestNews) ? data.latestNews.slice(0, 6) : [];
  const pengumuman = Array.isArray(data?.announcements) ? data.announcements.slice(0, 6) : [];

  const namaSekolah = profil?.namaSekolah || 'Madrasah';
  const banner = profil?.banner ? getFileUrl(profil.banner) : '';
  const rdmUrl = profil?.rdmUrl || 'https://rdm-mtsnwpendem.rasmantech.web.id/';

  const kontenBanner = (
    <div className="absolute inset-0 flex items-center">
      <div className="mx-auto w-full max-w-6xl px-5 sm:px-8">
        <h1 className="sr-only">{namaSekolah}</h1>

        <div className="inline-flex flex-col items-stretch gap-3.5 sm:gap-4">
          <a
            href={rdmUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-between gap-2 whitespace-nowrap rounded-md bg-brand px-3.5 py-2 sm:px-4 sm:py-2 lg:min-w-[230px] lg:rounded-lg lg:px-6 lg:py-3.5 text-[12px] sm:text-[12.5px] lg:text-[15px] font-semibold text-white shadow-md transition-all duration-150 hover:bg-[#065f46] active:scale-[0.97]"
          >
            <span>Rapor Digital (RDM)</span>
            <ExternalLink className="h-[13px] w-[13px] lg:h-4 lg:w-4 shrink-0" />
          </a>
          <Link
            to="/spmb"
            className="inline-flex items-center justify-start gap-1.5 whitespace-nowrap rounded-md border border-white/40 bg-white/10 px-3.5 py-2 sm:px-4 sm:py-2 lg:min-w-[230px] lg:rounded-lg lg:px-6 lg:py-3.5 text-[12px] sm:text-[12.5px] lg:text-[15px] font-semibold text-white backdrop-blur-sm transition-all duration-150 hover:bg-white/20 active:scale-[0.97]"
          >
            SPMB
          </Link>
          <Link
            to="/login"
            className="inline-flex items-center justify-start gap-1.5 whitespace-nowrap rounded-md border border-white/40 bg-white/10 px-3.5 py-2 sm:px-4 sm:py-2 lg:min-w-[230px] lg:rounded-lg lg:px-6 lg:py-3.5 text-[12px] sm:text-[12.5px] lg:text-[15px] font-semibold text-white backdrop-blur-sm transition-all duration-150 hover:bg-white/20 active:scale-[0.97]"
          >
            Portal Pengelola
          </Link>
        </div>
      </div>
    </div>
  );

  return (
    <div className="pb-4">
      {/* Bagian Banner (Min-height nyaman di ponsel, rasio 16:6 di layar lebih besar) */}
      <section className="relative overflow-hidden border-b border-line bg-slate-900">
        {banner ? (
          <div className="relative w-full min-h-[240px] sm:min-h-0 sm:aspect-[16/6] overflow-hidden">
            <img
              src={banner}
              alt={`Banner ${namaSekolah}`}
              fetchPriority="high"
              decoding="async"
              className="absolute inset-0 h-full w-full object-cover object-top"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-slate-950/90 via-slate-900/65 to-slate-950/30 sm:from-slate-950/85 sm:via-slate-900/50 sm:to-transparent" />
            {kontenBanner}
          </div>
        ) : (
          <div className="relative w-full min-h-[240px] sm:min-h-0 sm:aspect-[16/6] bg-gradient-to-r from-slate-950 via-slate-900 to-[#064e3b]">
            {kontenBanner}
          </div>
        )}
      </section>

      <section className="mx-auto w-full max-w-6xl px-5 py-4 sm:px-8">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <h2 className="mt-2 text-[18px] font-semibold tracking-[-0.02em] text-ink sm:text-[26px]">
              Berita terbaru
            </h2>
          </div>
          <Link
            to="/berita"
            className="inline-flex items-center gap-1 text-[12px] font-semibold text-brand hover:underline"
          >
            Semua berita <ArrowRight size={13} />
          </Link>
        </div>

        {loading ? (
          <div className="mt-4 sm:mt-6 grid grid-cols-2 gap-2 sm:gap-6 lg:grid-cols-3">
            {[0, 1, 2, 3, 4, 5].map((item) => (
              <div
                key={item}
                className="h-44 sm:h-80 animate-pulse rounded-lg sm:rounded-xl border border-line bg-paper"
              />
            ))}
          </div>
        ) : errorMsg ? (
          <div className="mt-4">
            <Alert tone="error">{errorMsg}</Alert>
          </div>
        ) : berita.length > 0 ? (
          <div role="list" aria-label="Berita terbaru" className="mt-4 sm:mt-6 grid grid-cols-2 gap-2 sm:gap-6 lg:grid-cols-3">
            {berita.map((item) => (
              <NewsCard key={item.id} item={item} />
            ))}
          </div>
        ) : (
          <p className="mt-4 text-[13px] text-muted">
            Info data belum tersedia.
          </p>
        )}
      </section>

      <section className="mx-auto w-full max-w-6xl px-5 py-8 sm:px-8">
        <div className="flex flex-wrap items-end justify-between gap-3 pt-8">
          <div>
            <h2 className="mt-2 text-[18px] font-semibold tracking-[-0.02em] text-ink sm:text-[26px]">
              Pengumuman
            </h2>
          </div>
          <Link to="/pengumuman" className="text-[12px] font-semibold text-brand hover:underline">
            Lihat semua
          </Link>
        </div>

        {loading ? (
          <CardRow ariaLabel="Memuat pengumuman" className="mt-5">
            {[0, 1, 2, 3, 4].map((item) => (
              <div
                key={item}
                role="listitem"
                className="h-48 animate-pulse rounded-lg border border-line bg-paper"
              />
            ))}
          </CardRow>
        ) : pengumuman.length > 0 ? (
          <CardRow ariaLabel="Pengumuman terbaru" className="mt-5">
            {pengumuman.map((item) => (
              <AnnouncementCard key={item.id} item={item} />
            ))}
          </CardRow>
        ) : (
          <p className="mt-5 text-[13px] text-muted">
            Info data belum tersedia.
          </p>
        )}
      </section>
    </div>
  );
}

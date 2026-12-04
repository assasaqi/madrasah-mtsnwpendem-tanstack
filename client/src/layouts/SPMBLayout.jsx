import { useState } from 'react';
import { Outlet } from '@tanstack/react-router';
import SPMBSidebar from '../components/spmb/SPMBSidebar';
import SPMBTopbar from '../components/spmb/SPMBTopbar';

// Membungkus seluruh halaman portal SPMB dengan sidebar dan bilah atas bergaya panel admin
export default function SPMBLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="flex min-h-[100dvh] bg-canvas font-sans text-ink">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-brand focus:px-4 focus:py-2 focus:text-xs focus:font-semibold focus:text-white focus:shadow-lg"
      >
        Lewati ke konten utama
      </a>

      <SPMBSidebar sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} />

      <div className="flex min-h-[100dvh] min-w-0 flex-1 flex-col">
        <SPMBTopbar setSidebarOpen={setSidebarOpen} />

        <main id="main-content" tabIndex={-1} className="flex-1 px-4 py-6 outline-none sm:px-6 lg:px-8 lg:py-8 print:p-0">
          <div className="mx-auto w-full max-w-[1180px]">
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  );
}

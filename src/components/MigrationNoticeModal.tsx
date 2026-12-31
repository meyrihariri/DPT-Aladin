import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { AlertTriangle, ExternalLink } from 'lucide-react';

export const SIM_ETEKS_URL = 'https://sim-eteks.vercel.app/';

interface MigrationNoticeModalProps {
  isOpen?: boolean;
}

export const MigrationNoticeModal: React.FC<MigrationNoticeModalProps> = ({
  isOpen = true
}) => {
  if (!isOpen) return null;

  const handleRedirect = () => {
    window.location.href = SIM_ETEKS_URL;
  };

  return (
    <AnimatePresence>
      <div
        className="fixed inset-0 z-[100000] flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm select-none"
        role="dialog"
        aria-modal="true"
        aria-labelledby="migration-notice-title"
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.94, y: 16 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.96, y: -10 }}
          transition={{ duration: 0.2, ease: 'easeOut' }}
          className="relative w-full max-w-md sm:max-w-lg max-h-[90vh] flex flex-col bg-white rounded-3xl shadow-2xl border border-slate-200/90 overflow-hidden"
        >
          {/* Top Accent Bar */}
          <div className="h-2 w-full shrink-0 bg-gradient-to-r from-maroon-800 via-rose-600 to-amber-500" />

          <div className="p-6 sm:p-8 flex flex-col items-center text-center overflow-y-auto">
            {/* Prominent Warning Icon */}
            <div className="w-16 h-16 rounded-2xl bg-rose-50 border-2 border-rose-200 flex items-center justify-center mb-4 shadow-xs">
              <AlertTriangle className="w-8 h-8 text-maroon-800" />
            </div>

            {/* Title */}
            <h2
              id="migration-notice-title"
              className="text-lg sm:text-xl font-black text-slate-900 tracking-tight leading-snug"
            >
              Pemberitahuan Penting: Aplikasi Telah Ditutup
            </h2>

            {/* Body Message */}
            <div className="mt-4 w-full bg-slate-50/90 border border-slate-200/80 rounded-2xl p-4 sm:p-5 text-left space-y-3 text-xs sm:text-sm text-slate-700 leading-relaxed">
              <p>
                Berdasarkan kebijakan pengembang, kami informasikan bahwa{' '}
                <strong className="font-bold text-slate-900">aplikasi ini sudah resmi ditutup</strong>{' '}
                dan seluruh layanannya telah dialihkan ke aplikasi terbaru, yaitu{' '}
                <strong className="font-bold text-maroon-800">
                  sim-eteks (Sistem Manajemen Elektronik Teknisi)
                </strong>
                .
              </p>

              <div className="p-3 bg-white border border-maroon-200/80 rounded-xl flex items-center justify-between gap-2">
                <div className="min-w-0">
                  <span className="block text-[10px] font-bold uppercase tracking-wider text-slate-500">
                    Alamat Baru Aplikasi
                  </span>
                  <span className="block text-xs sm:text-sm font-extrabold text-maroon-800 break-all">
                    {SIM_ETEKS_URL}
                  </span>
                </div>
                <ExternalLink className="w-4 h-4 text-maroon-700 shrink-0" />
              </div>

              <p>
                Silakan klik tombol <strong className="font-bold text-slate-900">OK / Mengerti</strong>{' '}
                di bawah ini untuk langsung diarahkan ke halaman aplikasi terbaru{' '}
                <strong className="font-bold text-maroon-800">sim-eteks</strong>.
              </p>

              <p className="font-medium text-slate-800">
                Terima kasih atas perhatian, pengertian, dan kerja sama Anda.
              </p>
            </div>

            {/* Primary Action Button */}
            <div className="mt-6 w-full">
              <button
                type="button"
                onClick={handleRedirect}
                className="w-full py-3 px-5 bg-maroon-800 hover:bg-maroon-900 text-white font-extrabold text-sm rounded-xl shadow-md shadow-maroon-900/20 transition-all active:scale-[0.98] cursor-pointer flex items-center justify-center gap-2 focus:outline-hidden focus:ring-2 focus:ring-maroon-700 focus:ring-offset-2"
              >
                <span>OK / Mengerti</span>
                <ExternalLink className="w-4 h-4" />
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};

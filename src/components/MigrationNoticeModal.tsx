import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { AlertTriangle } from 'lucide-react';

// Batas akhir penayangan notifikasi: 31 Desember 2026 pukul 23:59:59.999 waktu lokal
const MIGRATION_NOTICE_DEADLINE = new Date(2026, 11, 31, 23, 59, 59, 999);

export function isMigrationNoticeActive(now: Date = new Date()): boolean {
  return now.getTime() <= MIGRATION_NOTICE_DEADLINE.getTime();
}

interface MigrationNoticeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const MigrationNoticeModal: React.FC<MigrationNoticeModalProps> = ({
  isOpen,
  onClose
}) => {
  if (!isOpen || !isMigrationNoticeActive()) return null;

  return (
    <AnimatePresence>
      <div
        className="fixed inset-0 z-[9998] flex items-center justify-center p-4 bg-slate-950/75 backdrop-blur-xs select-none"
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
            <div className="w-16 h-16 rounded-2xl bg-amber-50 border-2 border-amber-200 flex items-center justify-center mb-4 shadow-xs">
              <AlertTriangle className="w-8 h-8 text-amber-600" />
            </div>

            {/* Title */}
            <h2
              id="migration-notice-title"
              className="text-lg sm:text-xl font-black text-slate-900 tracking-tight leading-snug"
            >
              Pemberitahuan Penting: Penutupan &amp; Migrasi Aplikasi
            </h2>

            {/* Body Message */}
            <div className="mt-4 w-full bg-slate-50/90 border border-slate-200/80 rounded-2xl p-4 sm:p-5 text-left space-y-3 text-xs sm:text-sm text-slate-700 leading-relaxed">
              <p>
                Berdasarkan kebijakan pengembang, kami informasikan bahwa mulai tanggal{' '}
                <strong className="font-bold text-slate-900">1 Januari 2027</strong>, aplikasi ini
                akan resmi ditutup dan seluruh layanannya akan dialihkan ke aplikasi terbaru, yaitu{' '}
                <strong className="font-bold text-maroon-800">
                  sim-eteks (Sistem Manajemen Elektronik Teknisi)
                </strong>
                .
              </p>

              <p>
                Bagi pengguna yang masih aktif menggunakan aplikasi ini, mohon segera mencatat atau
                mencadangkan (backup) seluruh data penting yang dibutuhkan sebelum batas waktu
                tersebut. Setelah tanggal penutupan, aplikasi beserta seluruh basis data (database)
                akan dinonaktifkan secara permanen dan tidak dapat diakses kembali.
              </p>

              <p className="font-medium text-slate-800">
                Terima kasih atas perhatian, pengertian, dan kerja sama Anda.
              </p>
            </div>

            {/* Primary Action Button */}
            <div className="mt-6 w-full">
              <button
                type="button"
                onClick={onClose}
                className="w-full py-3 px-5 bg-maroon-800 hover:bg-maroon-900 text-white font-extrabold text-sm rounded-xl shadow-md shadow-maroon-900/20 transition-all active:scale-[0.98] cursor-pointer focus:outline-hidden focus:ring-2 focus:ring-maroon-700 focus:ring-offset-2"
              >
                Saya Mengerti
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};

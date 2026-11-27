import React from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { AlertCircle, AlertTriangle, CheckCircle2, Info } from 'lucide-react';
import { ToastMessage } from '../types/app';

interface ToastBannerProps {
  toast: ToastMessage | null;
}

export const ToastBanner: React.FC<ToastBannerProps> = ({ toast }) => {
  return (
    <div
      aria-live="polite"
      className="no-print fixed top-16 md:top-20 left-1/2 -translate-x-1/2 z-50 pointer-events-none px-4 w-full max-w-md flex justify-center"
    >
      <AnimatePresence>
        {toast && (
          <motion.div
            key={toast.id}
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.16, ease: [0.22, 1, 0.36, 1] }}
            className="pointer-events-auto rounded-lg bg-[#173B35] text-white px-4 py-3 shadow-[0_8px_24px_rgba(23,59,53,0.16)] border border-white/15 flex items-center gap-2.5 text-xs md:text-sm font-medium"
          >
            {toast.tone === 'success' ? (
              <CheckCircle2 className="w-4 h-4 text-[#4ADE80] shrink-0" strokeWidth={1.5} aria-hidden="true" />
            ) : toast.tone === 'warning' ? (
              <AlertTriangle className="w-4 h-4 text-[#F2B544] shrink-0" strokeWidth={1.5} aria-hidden="true" />
            ) : toast.tone === 'error' ? (
              <AlertCircle className="w-4 h-4 text-red-300 shrink-0" strokeWidth={1.5} aria-hidden="true" />
            ) : (
              <Info className="w-4 h-4 text-[#F2B544] shrink-0" strokeWidth={1.5} aria-hidden="true" />
            )}
            <span>{toast.text}</span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

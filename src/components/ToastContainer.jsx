import React from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { AlertTriangle, CheckCircle2, Info, X } from 'lucide-react';
import { usePharmacy } from '../context/PharmacyContext';

export function ToastContainer() {
  const { toasts, dismissToast } = usePharmacy();

  return (
    <div className="fixed bottom-5 right-5 z-[100] flex flex-col gap-2.5 max-w-sm w-full pointer-events-none px-4 sm:px-0">
      <AnimatePresence>
        {toasts.map((toast) => {
          const Icon =
            toast.variant === 'warning'
              ? AlertTriangle
              : toast.variant === 'info'
              ? Info
              : CheckCircle2;
          const accent =
            toast.variant === 'warning'
              ? 'text-amber-600 bg-amber-50'
              : toast.variant === 'info'
              ? 'text-sky-600 bg-sky-50'
              : 'text-[#087F5B] bg-[#D3F9E7]';

          return (
            <motion.div
              key={toast.id}
              initial={{ opacity: 0, y: 18, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.96 }}
              transition={{ duration: 0.22 }}
              className="pointer-events-auto bg-white/95 backdrop-blur-md border border-slate-200/80 shadow-elevated rounded-2xl p-3.5 flex items-start gap-3"
            >
              <div className={`w-8 h-8 rounded-xl flex items-center justify-center flex-shrink-0 ${accent}`}>
                <Icon className="w-4 h-4" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-semibold text-[#101C2C]">{toast.title}</p>
                {toast.description && (
                  <p className="text-xs text-slate-600 mt-0.5">{toast.description}</p>
                )}
              </div>
              <button
                onClick={() => dismissToast(toast.id)}
                className="text-slate-400 hover:text-slate-600 p-1 rounded-lg transition-colors"
                aria-label="Dismiss notification"
              >
                <X className="w-4 h-4" />
              </button>
            </motion.div>
          );
        })}
      </AnimatePresence>
    </div>
  );
}

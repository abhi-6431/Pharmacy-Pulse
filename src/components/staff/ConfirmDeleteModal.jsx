import React from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { AlertTriangle } from 'lucide-react';

export function ConfirmDeleteModal({ medicine, onCancel, onConfirm }) {
  if (!medicine) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 !mt-0 z-50 bg-[#101C2C]/60 backdrop-blur-sm flex items-center justify-center p-4"
        onClick={onCancel}
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          onClick={(e) => e.stopPropagation()}
          className="bg-white w-full max-w-md rounded-3xl p-6 shadow-elevated border border-slate-200 space-y-4"
        >
          <div className="w-12 h-12 rounded-2xl bg-rose-50 text-rose-600 flex items-center justify-center">
            <AlertTriangle className="w-6 h-6" />
          </div>
          <div>
            <h3 className="text-lg font-extrabold text-[#101C2C]">Delete Medicine?</h3>
            <p className="text-sm text-slate-600 mt-1">
              Are you sure you want to remove <strong>{medicine.name}</strong> ({medicine.batchNumber})
              from campus inventory? This action cannot be undone.
            </p>
          </div>
          <div className="flex items-center justify-end gap-2.5 pt-2">
            <button
              onClick={onCancel}
              className="px-4 py-2 rounded-xl border border-slate-200 text-sm font-semibold text-slate-700 hover:bg-slate-50"
            >
              Cancel
            </button>
            <button
              onClick={() => onConfirm(medicine.id)}
              className="px-4 py-2 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-sm font-semibold"
            >
              Delete Item
            </button>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}

import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { X } from 'lucide-react';
import { MEDICINE_CATEGORIES } from '../../utils/inventoryUtils';

const CATEGORIES = MEDICINE_CATEGORIES.filter((c) => c !== 'All Categories');

export function MedicineFormModal({ isOpen, initialData, onClose, onSave }) {
  const isEditing = Boolean(initialData);

  const [form, setForm] = useState({
    name: '',
    genericLabel: '',
    category: CATEGORIES[0],
    description: '',
    quantity: 20,
    price: 25,
    unit: 'strip',
    expiryDate: '2027-08-01',
    batchNumber: '',
    shelfLocation: 'Rack A-01',
  });
  const [error, setError] = useState('');

  useEffect(() => {
    if (initialData) {
      setForm({
        name: initialData.name || '',
        genericLabel: initialData.genericLabel || '',
        category: initialData.category || CATEGORIES[0],
        description: initialData.description || '',
        quantity: initialData.quantity ?? 0,
        price: initialData.price ?? 0,
        unit: initialData.unit || 'strip',
        expiryDate: initialData.expiryDate || '2027-08-01',
        batchNumber: initialData.batchNumber || '',
        shelfLocation: initialData.shelfLocation || 'Rack A-01',
      });
    } else {
      setForm({
        name: '',
        genericLabel: '',
        category: CATEGORIES[0],
        description:
          'Standard campus dispensary over-the-counter item. Indicative availability only; verify with pharmacy staff.',
        quantity: 25,
        price: 25,
        unit: 'strip',
        expiryDate: '2027-08-01',
        batchNumber: `PP-${Math.floor(100 + Math.random() * 899)}`,
        shelfLocation: 'Rack A-02',
      });
    }
    setError('');
  }, [initialData, isOpen]);

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.genericLabel.trim() || !form.expiryDate) {
      setError('Medicine Name, Pack Label, and Expiry Date are required.');
      return;
    }
    if (Number(form.quantity) < 0 || Number(form.price) < 0) {
      setError('Quantity and Price cannot be negative.');
      return;
    }
    onSave(form);
    onClose();
  };

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 !mt-0 z-50 bg-[#101C2C]/60 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto"
        onClick={onClose}
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 14 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 14 }}
          onClick={(e) => e.stopPropagation()}
          className="bg-white w-full max-w-xl rounded-3xl shadow-elevated border border-slate-200 overflow-hidden my-8"
        >
          <div className="px-6 py-4 bg-[#101C2C] text-white flex items-center justify-between">
            <h3 className="text-lg font-bold">
              {isEditing ? `Edit Medicine: ${initialData.name}` : 'Add New Medicine'}
            </h3>
            <button
              onClick={onClose}
              className="p-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-white"
              aria-label="Close modal"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <form onSubmit={handleSubmit} className="p-6 space-y-4 max-h-[80vh] overflow-y-auto">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Medicine Name *
                </label>
                <input
                  type="text"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="e.g., Paracetamol"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#12B886]/30 focus:border-[#087F5B]"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Pack / Strength Label *
                </label>
                <input
                  type="text"
                  value={form.genericLabel}
                  onChange={(e) => setForm({ ...form, genericLabel: e.target.value })}
                  placeholder="e.g., 500mg Standard Pack (10 Tabs)"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#12B886]/30 focus:border-[#087F5B]"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Category</label>
                <select
                  value={form.category}
                  onChange={(e) => setForm({ ...form, category: e.target.value })}
                  className="w-full px-3 py-2.5 rounded-xl border border-slate-200 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-[#12B886]/30 focus:border-[#087F5B]"
                >
                  {CATEGORIES.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Quantity *
                </label>
                <input
                  type="number"
                  min={0}
                  value={form.quantity}
                  onChange={(e) => setForm({ ...form, quantity: Number(e.target.value) })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#12B886]/30 focus:border-[#087F5B]"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Unit</label>
                <select
                  value={form.unit}
                  onChange={(e) => setForm({ ...form, unit: e.target.value })}
                  className="w-full px-3 py-2.5 rounded-xl border border-slate-200 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-[#12B886]/30 focus:border-[#087F5B]"
                >
                  <option value="strip">strip</option>
                  <option value="bottle">bottle</option>
                  <option value="sachet">sachet</option>
                  <option value="box">box</option>
                  <option value="pack">pack</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Price (₹)
                </label>
                <input
                  type="number"
                  min={0}
                  value={form.price}
                  onChange={(e) => setForm({ ...form, price: Number(e.target.value) })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#12B886]/30 focus:border-[#087F5B]"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Expiry Date *
                </label>
                <input
                  type="date"
                  value={form.expiryDate}
                  onChange={(e) => setForm({ ...form, expiryDate: e.target.value })}
                  className="w-full px-3 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#12B886]/30 focus:border-[#087F5B]"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Shelf Location
                </label>
                <input
                  type="text"
                  value={form.shelfLocation}
                  onChange={(e) => setForm({ ...form, shelfLocation: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#12B886]/30 focus:border-[#087F5B]"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Administrative Description
              </label>
              <textarea
                rows={2}
                value={form.description}
                onChange={(e) => setForm({ ...form, description: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#12B886]/30 focus:border-[#087F5B]"
              />
            </div>

            {error && (
              <p className="text-xs font-medium text-rose-600 bg-rose-50 px-3 py-2 rounded-xl border border-rose-200">
                {error}
              </p>
            )}

            <div className="flex items-center justify-end gap-3 pt-2">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2.5 rounded-xl border border-slate-200 text-sm font-semibold text-slate-600 hover:bg-slate-50"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-5 py-2.5 rounded-xl bg-[#087F5B] hover:bg-[#066649] text-white text-sm font-semibold shadow-sm"
              >
                {isEditing ? 'Save Changes' : 'Add Medicine'}
              </button>
            </div>
          </form>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}

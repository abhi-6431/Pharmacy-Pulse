import React, { useMemo, useState } from 'react';
import { Edit3, Filter, Minus, Plus, Search, Trash2 } from 'lucide-react';
import { usePharmacy } from '../../context/PharmacyContext';
import { StatusBadge } from '../StatusBadge';
import { MEDICINE_CATEGORIES, formatDate } from '../../utils/inventoryUtils';
import { MedicineFormModal } from './MedicineFormModal';
import { ConfirmDeleteModal } from './ConfirmDeleteModal';

export function InventorySection() {
  const { medicines, addMedicine, updateMedicine, deleteMedicine, adjustMedicineQuantity } =
    usePharmacy();

  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All Categories');
  const [stockFilter, setStockFilter] = useState('All');
  const [formModal, setFormModal] = useState({ open: false, medicine: null });
  const [deleteTarget, setDeleteTarget] = useState(null);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return medicines.filter((m) => {
      const matchQ =
        !q ||
        m.name.toLowerCase().includes(q) ||
        m.batchNumber.toLowerCase().includes(q) ||
        m.shelfLocation.toLowerCase().includes(q);
      const matchCat = category === 'All Categories' || m.category === category;
      const matchStatus = stockFilter === 'All' || m.stockStatus === stockFilter;
      return matchQ && matchCat && matchStatus;
    });
  }, [medicines, search, category, stockFilter]);

  const handleSave = (payload) => {
    if (formModal.medicine) {
      updateMedicine(formModal.medicine.id, payload);
    } else {
      addMedicine(payload);
    }
  };

  return (
    <div className="space-y-5">
      {/* Header + Add CTA */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-extrabold text-[#101C2C]">Medicine Inventory</h2>
          <p className="text-xs text-slate-500 mt-0.5">
            Stock status and expiry alerts are automatically calculated from quantity and expiry dates.
          </p>
        </div>
        <button
          onClick={() => setFormModal({ open: true, medicine: null })}
          className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#087F5B] hover:bg-[#066649] text-white text-xs font-semibold shadow-sm transition-colors"
        >
          <Plus className="w-4 h-4" />
          Add Medicine
        </button>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-2xl p-4 border border-slate-200/80 shadow-soft grid grid-cols-1 md:grid-cols-12 gap-3">
        <div className="md:col-span-5 relative">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by medicine, batch, or shelf..."
            className="w-full pl-9 pr-3 py-2 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#12B886]/30 focus:border-[#087F5B]"
          />
        </div>
        <div className="md:col-span-4 relative">
          <Filter className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="w-full pl-9 pr-3 py-2 rounded-xl border border-slate-200 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-[#12B886]/30 focus:border-[#087F5B]"
          >
            {MEDICINE_CATEGORIES.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </div>
        <div className="md:col-span-3">
          <select
            value={stockFilter}
            onChange={(e) => setStockFilter(e.target.value)}
            className="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-[#12B886]/30 focus:border-[#087F5B]"
          >
            <option value="All">All Stock Statuses</option>
            <option value="Available">Available</option>
            <option value="Low Stock">Low Stock</option>
            <option value="Out of Stock">Out of Stock</option>
          </select>
        </div>
      </div>

      {/* Table */}
      <div className="bg-white rounded-3xl border border-slate-200/80 shadow-soft overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-[#F7FAF9] border-b border-slate-200/80 text-[11px] font-bold uppercase tracking-wider text-slate-500">
                <th className="py-3.5 px-4">Medicine</th>
                <th className="py-3.5 px-4">Category</th>
                <th className="py-3.5 px-4">Quantity</th>
                <th className="py-3.5 px-4">Stock Status</th>
                <th className="py-3.5 px-4">Expiry</th>
                <th className="py-3.5 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-sm">
              {filtered.length === 0 ? (
                <tr>
                  <td colSpan={6} className="py-10 text-center text-slate-500">
                    No inventory items match the selected filters.
                  </td>
                </tr>
              ) : (
                filtered.map((med) => (
                  <tr key={med.id} className="hover:bg-[#F7FAF9]/70 transition-colors">
                    <td className="py-3.5 px-4">
                      <p className="font-bold text-[#101C2C]">{med.name}</p>
                      <p className="text-[11px] text-slate-500">
                        {med.batchNumber} · {med.shelfLocation} · ₹{med.price}/{med.unit}
                      </p>
                    </td>
                    <td className="py-3.5 px-4 text-xs text-slate-600">{med.category}</td>
                    <td className="py-3.5 px-4">
                      <div className="inline-flex items-center gap-1.5">
                        <button
                          onClick={() => adjustMedicineQuantity(med.id, -1)}
                          className="w-6 h-6 rounded-lg border border-slate-200 flex items-center justify-center hover:bg-slate-100 text-slate-600"
                          title="Decrease by 1"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="w-10 text-center font-bold text-[#101C2C] text-xs">
                          {med.quantity}
                        </span>
                        <button
                          onClick={() => adjustMedicineQuantity(med.id, 1)}
                          className="w-6 h-6 rounded-lg border border-slate-200 flex items-center justify-center hover:bg-slate-100 text-slate-600"
                          title="Increase by 1"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>
                    </td>
                    <td className="py-3.5 px-4">
                      <StatusBadge status={med.stockStatus} />
                    </td>
                    <td className="py-3.5 px-4">
                      <div className="space-y-1">
                        <p className="text-xs font-medium text-slate-700">
                          {formatDate(med.expiryDate)}
                        </p>
                        {med.expiryInfo.status !== 'Valid' && (
                          <StatusBadge status={med.expiryInfo.status} className="text-[10px]" />
                        )}
                      </div>
                    </td>
                    <td className="py-3.5 px-4 text-right">
                      <div className="inline-flex items-center gap-1.5">
                        <button
                          onClick={() => setFormModal({ open: true, medicine: med })}
                          className="p-2 rounded-xl border border-slate-200 hover:bg-[#D3F9E7]/60 hover:text-[#087F5B] text-slate-600 transition-colors"
                          title="Edit medicine"
                        >
                          <Edit3 className="w-3.5 h-3.5" />
                        </button>
                        <button
                          onClick={() => setDeleteTarget(med)}
                          className="p-2 rounded-xl border border-slate-200 hover:bg-rose-50 hover:text-rose-600 text-slate-600 transition-colors"
                          title="Delete medicine"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      <MedicineFormModal
        isOpen={formModal.open}
        initialData={formModal.medicine}
        onClose={() => setFormModal({ open: false, medicine: null })}
        onSave={handleSave}
      />

      <ConfirmDeleteModal
        medicine={deleteTarget}
        onCancel={() => setDeleteTarget(null)}
        onConfirm={(id) => {
          deleteMedicine(id);
          setDeleteTarget(null);
        }}
      />
    </div>
  );
}

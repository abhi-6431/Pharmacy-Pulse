import React, { useState } from 'react';
import { Download, RotateCcw, Save } from 'lucide-react';
import { usePharmacy } from '../../context/PharmacyContext';
import { StatusBadge } from '../StatusBadge';
import { formatDate } from '../../utils/inventoryUtils';

export function ReportsSection() {
  const { medicines, reservations, restockRequests, metrics } = usePharmacy();

  const handleExportCsv = () => {
    const headers = ['ID', 'Name', 'Category', 'Quantity', 'Unit', 'StockStatus', 'ExpiryDate', 'Batch'];
    const rows = medicines.map((m) => [
      m.id,
      `"${m.name}"`,
      `"${m.category}"`,
      m.quantity,
      m.unit,
      m.stockStatus,
      m.expiryDate,
      m.batchNumber,
    ]);
    const csv = [headers.join(','), ...rows.map((r) => r.join(','))].join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'pharmacy-pulse-inventory-report.csv';
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-extrabold text-[#101C2C]">Inventory &amp; Activity Reports</h2>
          <p className="text-xs text-slate-500 mt-0.5">
            Illustrative campus dispensary summary ready for academic review or CSV export.
          </p>
        </div>
        <button
          onClick={handleExportCsv}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#087F5B] hover:bg-[#066649] text-white text-xs font-semibold shadow-sm transition-colors"
        >
          <Download className="w-4 h-4" />
          Export Inventory CSV
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-white rounded-2xl p-5 border border-slate-200/80 shadow-soft">
          <p className="text-xs font-semibold text-slate-500">Total Stocked SKUs</p>
          <p className="text-2xl font-extrabold text-[#101C2C] mt-1">{metrics.totalMedicines}</p>
        </div>
        <div className="bg-white rounded-2xl p-5 border border-slate-200/80 shadow-soft">
          <p className="text-xs font-semibold text-slate-500">Total Reservations Logged</p>
          <p className="text-2xl font-extrabold text-[#087F5B] mt-1">{reservations.length}</p>
        </div>
        <div className="bg-white rounded-2xl p-5 border border-slate-200/80 shadow-soft">
          <p className="text-xs font-semibold text-slate-500">Total Restock Requests</p>
          <p className="text-2xl font-extrabold text-[#101C2C] mt-1">{restockRequests.length}</p>
        </div>
      </div>

      <div className="bg-white rounded-3xl border border-slate-200/80 shadow-soft overflow-hidden">
        <div className="px-5 py-4 border-b border-slate-100">
          <h3 className="text-sm font-bold text-[#101C2C]">Complete Stock &amp; Expiry Audit</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-[#F7FAF9] text-[11px] font-bold uppercase tracking-wider text-slate-500 border-b border-slate-200/80">
                <th className="py-3 px-4">Medicine</th>
                <th className="py-3 px-4">Batch</th>
                <th className="py-3 px-4">Qty</th>
                <th className="py-3 px-4">Stock Status</th>
                <th className="py-3 px-4">Expiry</th>
                <th className="py-3 px-4">Expiry Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-xs">
              {medicines.map((m) => (
                <tr key={m.id}>
                  <td className="py-3 px-4 font-bold text-[#101C2C]">{m.name}</td>
                  <td className="py-3 px-4 text-slate-500">{m.batchNumber}</td>
                  <td className="py-3 px-4 font-semibold">
                    {m.quantity} {m.unit}
                  </td>
                  <td className="py-3 px-4">
                    <StatusBadge status={m.stockStatus} />
                  </td>
                  <td className="py-3 px-4 text-slate-600">{formatDate(m.expiryDate)}</td>
                  <td className="py-3 px-4">
                    <StatusBadge status={m.expiryInfo.status} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export function SettingsSection() {
  const { settings, updateSettings, resetDemoData } = usePharmacy();
  const [form, setForm] = useState(settings);

  const handleSave = (e) => {
    e.preventDefault();
    updateSettings({
      ...form,
      lowStockThreshold: Math.max(1, Number(form.lowStockThreshold) || 10),
      expiryAlertDays: Math.max(7, Number(form.expiryAlertDays) || 60),
      maxReservePerStudent: Math.max(1, Number(form.maxReservePerStudent) || 5),
    });
  };

  return (
    <div className="space-y-6 max-w-2xl">
      <div>
        <h2 className="text-xl font-extrabold text-[#101C2C]">Dispensary Settings</h2>
        <p className="text-xs text-slate-500 mt-0.5">
          Configure automatic alert thresholds and campus dispensary metadata.
        </p>
      </div>

      <form
        onSubmit={handleSave}
        className="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-soft space-y-4"
      >
        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-1">
            Campus Dispensary Name
          </label>
          <input
            type="text"
            value={form.campusName}
            onChange={(e) => setForm({ ...form, campusName: e.target.value })}
            className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#12B886]/30"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-1">
            Dispensary Operating Hours
          </label>
          <input
            type="text"
            value={form.pharmacyHours}
            onChange={(e) => setForm({ ...form, pharmacyHours: e.target.value })}
            className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#12B886]/30"
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              Low-Stock Threshold
            </label>
            <input
              type="number"
              min={1}
              value={form.lowStockThreshold}
              onChange={(e) => setForm({ ...form, lowStockThreshold: Number(e.target.value) })}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#12B886]/30"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              Expiry Alert Window (Days)
            </label>
            <input
              type="number"
              min={7}
              value={form.expiryAlertDays}
              onChange={(e) => setForm({ ...form, expiryAlertDays: Number(e.target.value) })}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#12B886]/30"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              Max Qty / Reservation
            </label>
            <input
              type="number"
              min={1}
              max={20}
              value={form.maxReservePerStudent}
              onChange={(e) => setForm({ ...form, maxReservePerStudent: Number(e.target.value) })}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#12B886]/30"
            />
          </div>
        </div>

        <div className="pt-2 flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={resetDemoData}
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl border border-slate-200 hover:bg-slate-50 text-xs font-semibold text-slate-700"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Reset Prototype Demo Data
          </button>
          <button
            type="submit"
            className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-[#087F5B] hover:bg-[#066649] text-white text-xs font-semibold shadow-sm"
          >
            <Save className="w-3.5 h-3.5" />
            Save Settings
          </button>
        </div>
      </form>
    </div>
  );
}

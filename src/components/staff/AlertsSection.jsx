import React from 'react';
import { AlertTriangle, CalendarClock, CheckCircle2, Plus } from 'lucide-react';
import { usePharmacy } from '../../context/PharmacyContext';
import { StatusBadge } from '../StatusBadge';
import { formatDate } from '../../utils/inventoryUtils';

export function LowStockAlertsSection() {
  const { medicines, settings, adjustMedicineQuantity } = usePharmacy();

  const alertItems = medicines.filter(
    (m) => m.stockStatus === 'Low Stock' || m.stockStatus === 'Out of Stock'
  );

  return (
    <div className="space-y-5">
      <div>
        <h2 className="text-xl font-extrabold text-[#101C2C]">Low Stock &amp; Out-of-Stock Alerts</h2>
        <p className="text-xs text-slate-500 mt-0.5">
          Automatically triggered when quantity is at or below {settings.lowStockThreshold} units.
        </p>
      </div>

      {alertItems.length === 0 ? (
        <div className="bg-white rounded-3xl p-10 text-center border border-slate-200 space-y-2">
          <CheckCircle2 className="w-10 h-10 text-[#087F5B] mx-auto" />
          <p className="font-bold text-[#101C2C]">All medicines are well stocked</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {alertItems.map((med) => (
            <div
              key={med.id}
              className="bg-white rounded-2xl p-5 border border-slate-200/80 shadow-soft flex items-center justify-between gap-4"
            >
              <div className="flex items-start gap-3.5 min-w-0">
                <div
                  className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 ${
                    med.stockStatus === 'Out of Stock'
                      ? 'bg-rose-50 text-rose-600'
                      : 'bg-amber-50 text-amber-600'
                  }`}
                >
                  <AlertTriangle className="w-5 h-5" />
                </div>
                <div className="min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <h3 className="text-sm font-extrabold text-[#101C2C]">{med.name}</h3>
                    <StatusBadge status={med.stockStatus} />
                  </div>
                  <p className="text-xs text-slate-500 mt-1">
                    {med.category} · {med.shelfLocation} · Remaining:{' '}
                    <strong className="text-[#101C2C]">
                      {med.quantity} {med.unit}(s)
                    </strong>
                  </p>
                </div>
              </div>

              <button
                onClick={() => adjustMedicineQuantity(med.id, 15)}
                className="inline-flex items-center gap-1 px-3 py-2 rounded-xl bg-[#087F5B] hover:bg-[#066649] text-white text-xs font-semibold flex-shrink-0 transition-colors"
              >
                <Plus className="w-3.5 h-3.5" />
                +15 Stock
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export function ExpiryAlertsSection() {
  const { medicines, settings } = usePharmacy();

  const expiringItems = medicines
    .filter((m) => m.expiryInfo.status === 'Expiring Soon' || m.expiryInfo.status === 'Expired')
    .sort((a, b) => (a.expiryInfo.daysRemaining ?? 999) - (b.expiryInfo.daysRemaining ?? 999));

  return (
    <div className="space-y-5">
      <div>
        <h2 className="text-xl font-extrabold text-[#101C2C]">Expiry Alerts</h2>
        <p className="text-xs text-slate-500 mt-0.5">
          Batches expiring within {settings.expiryAlertDays} days or already past expiry date.
        </p>
      </div>

      {expiringItems.length === 0 ? (
        <div className="bg-white rounded-3xl p-10 text-center border border-slate-200 space-y-2">
          <CheckCircle2 className="w-10 h-10 text-[#087F5B] mx-auto" />
          <p className="font-bold text-[#101C2C]">No upcoming expiry alerts</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {expiringItems.map((med) => (
            <div
              key={med.id}
              className="bg-white rounded-2xl p-5 border border-amber-200/80 shadow-soft flex items-start justify-between gap-4"
            >
              <div className="flex items-start gap-3.5">
                <div className="w-10 h-10 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center flex-shrink-0">
                  <CalendarClock className="w-5 h-5" />
                </div>
                <div>
                  <div className="flex items-center gap-2 flex-wrap">
                    <h3 className="text-sm font-extrabold text-[#101C2C]">{med.name}</h3>
                    <StatusBadge status={med.expiryInfo.status} />
                  </div>
                  <p className="text-xs text-slate-600 mt-1">
                    Batch <strong>{med.batchNumber}</strong> · Expiry:{' '}
                    <strong>{formatDate(med.expiryDate)}</strong>
                  </p>
                  <p className="text-[11px] text-amber-700 font-semibold mt-1">
                    {med.expiryInfo.daysRemaining < 0
                      ? `Expired ${Math.abs(med.expiryInfo.daysRemaining)} days ago`
                      : `${med.expiryInfo.daysRemaining} days remaining`}
                  </p>
                </div>
              </div>
              <span className="text-xs font-bold text-slate-500">
                {med.quantity} {med.unit}s
              </span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

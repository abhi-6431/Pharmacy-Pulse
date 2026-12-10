import React, { useState } from 'react';
import { usePharmacy } from '../../context/PharmacyContext';
import { StatusBadge } from '../StatusBadge';
import {
  RESERVATION_STATUSES,
  RESTOCK_STATUSES,
  formatDateTime,
} from '../../utils/inventoryUtils';

export function ReservationsSection() {
  const { reservations, updateReservationStatus } = usePharmacy();
  const [filter, setFilter] = useState('All');

  const filtered =
    filter === 'All' ? reservations : reservations.filter((r) => r.status === filter);

  return (
    <div className="space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h2 className="text-xl font-extrabold text-[#101C2C]">Student Reservations</h2>
          <p className="text-xs text-slate-500 mt-0.5">
            Update reservation status to coordinate counter pickup. Confirming deducts indicative stock.
          </p>
        </div>
        <select
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
          className="px-3.5 py-2 rounded-xl border border-slate-200 text-xs font-semibold bg-white focus:outline-none focus:ring-2 focus:ring-[#12B886]/30"
        >
          <option value="All">All Statuses ({reservations.length})</option>
          {RESERVATION_STATUSES.map((s) => (
            <option key={s} value={s}>
              {s}
            </option>
          ))}
        </select>
      </div>

      <div className="bg-white rounded-3xl border border-slate-200/80 shadow-soft overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-[#F7FAF9] border-b border-slate-200/80 text-[11px] font-bold uppercase tracking-wider text-slate-500">
                <th className="py-3.5 px-4">ID</th>
                <th className="py-3.5 px-4">Student</th>
                <th className="py-3.5 px-4">Medicine &amp; Qty</th>
                <th className="py-3.5 px-4">Pickup Window</th>
                <th className="py-3.5 px-4">Current Status</th>
                <th className="py-3.5 px-4 text-right">Update Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-sm">
              {filtered.map((res) => (
                <tr key={res.id} className="hover:bg-[#F7FAF9]/70 transition-colors">
                  <td className="py-3.5 px-4 font-bold text-[#087F5B]">{res.id}</td>
                  <td className="py-3.5 px-4">
                    <p className="font-semibold text-[#101C2C]">{res.studentName}</p>
                    <p className="text-[11px] text-slate-500">{res.studentId}</p>
                  </td>
                  <td className="py-3.5 px-4">
                    <p className="font-semibold text-[#101C2C]">{res.medicineName}</p>
                    <p className="text-[11px] text-slate-500">Qty: {res.quantity}</p>
                  </td>
                  <td className="py-3.5 px-4 text-xs text-slate-600">
                    <p>{res.preferredPickupSlot}</p>
                    <p className="text-[11px] text-slate-400">{formatDateTime(res.createdAt)}</p>
                  </td>
                  <td className="py-3.5 px-4">
                    <StatusBadge status={res.status} />
                  </td>
                  <td className="py-3.5 px-4 text-right">
                    <select
                      value={res.status}
                      onChange={(e) => updateReservationStatus(res.id, e.target.value)}
                      className="px-2.5 py-1.5 rounded-xl border border-slate-200 text-xs font-semibold bg-white focus:outline-none focus:ring-2 focus:ring-[#12B886]/30"
                    >
                      {RESERVATION_STATUSES.map((s) => (
                        <option key={s} value={s}>
                          {s}
                        </option>
                      ))}
                    </select>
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

export function RestockRequestsSection() {
  const { restockRequests, updateRestockStatus } = usePharmacy();
  const [filter, setFilter] = useState('All');

  const filtered =
    filter === 'All' ? restockRequests : restockRequests.filter((r) => r.status === filter);

  return (
    <div className="space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h2 className="text-xl font-extrabold text-[#101C2C]">Restock Requests</h2>
          <p className="text-xs text-slate-500 mt-0.5">
            Review student restock requests for out-of-stock or low-stock medicines.
          </p>
        </div>
        <select
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
          className="px-3.5 py-2 rounded-xl border border-slate-200 text-xs font-semibold bg-white focus:outline-none focus:ring-2 focus:ring-[#12B886]/30"
        >
          <option value="All">All Statuses ({restockRequests.length})</option>
          {RESTOCK_STATUSES.map((s) => (
            <option key={s} value={s}>
              {s}
            </option>
          ))}
        </select>
      </div>

      <div className="bg-white rounded-3xl border border-slate-200/80 shadow-soft overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-[#F7FAF9] border-b border-slate-200/80 text-[11px] font-bold uppercase tracking-wider text-slate-500">
                <th className="py-3.5 px-4">ID</th>
                <th className="py-3.5 px-4">Medicine</th>
                <th className="py-3.5 px-4">Student</th>
                <th className="py-3.5 px-4">Urgency &amp; Reason</th>
                <th className="py-3.5 px-4">Status</th>
                <th className="py-3.5 px-4 text-right">Update Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-sm">
              {filtered.map((req) => (
                <tr key={req.id} className="hover:bg-[#F7FAF9]/70 transition-colors">
                  <td className="py-3.5 px-4 font-bold text-[#101C2C]">{req.id}</td>
                  <td className="py-3.5 px-4">
                    <p className="font-semibold text-[#101C2C]">{req.medicineName}</p>
                    <p className="text-[11px] text-slate-500">
                      Requested Qty: {req.requestedQuantity}
                    </p>
                  </td>
                  <td className="py-3.5 px-4">
                    <p className="font-semibold text-[#101C2C]">{req.studentName}</p>
                    <p className="text-[11px] text-slate-500">{req.studentId}</p>
                  </td>
                  <td className="py-3.5 px-4 text-xs text-slate-600 max-w-xs">
                    <span
                      className={`inline-block px-2 py-0.5 rounded-full text-[10px] font-bold mb-1 ${
                        req.urgency === 'High'
                          ? 'bg-rose-50 text-rose-700'
                          : 'bg-slate-100 text-slate-600'
                      }`}
                    >
                      {req.urgency} Priority
                    </span>
                    <p className="truncate">{req.reason}</p>
                  </td>
                  <td className="py-3.5 px-4">
                    <StatusBadge status={req.status} />
                  </td>
                  <td className="py-3.5 px-4 text-right">
                    <select
                      value={req.status}
                      onChange={(e) => updateRestockStatus(req.id, e.target.value)}
                      className="px-2.5 py-1.5 rounded-xl border border-slate-200 text-xs font-semibold bg-white focus:outline-none focus:ring-2 focus:ring-[#12B886]/30"
                    >
                      {RESTOCK_STATUSES.map((s) => (
                        <option key={s} value={s}>
                          {s}
                        </option>
                      ))}
                    </select>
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

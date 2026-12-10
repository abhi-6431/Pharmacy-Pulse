import React from 'react';

const STATUS_STYLES = {
  // Stock statuses
  Available: 'bg-[#D3F9E7] text-[#066649] border-[#A7F3D0]',
  'Low Stock': 'bg-amber-50 text-amber-800 border-amber-200',
  'Out of Stock': 'bg-rose-50 text-rose-700 border-rose-200',

  // Reservation statuses
  Requested: 'bg-sky-50 text-sky-700 border-sky-200',
  Confirmed: 'bg-indigo-50 text-indigo-700 border-indigo-200',
  'Ready for Pickup': 'bg-[#D3F9E7] text-[#087F5B] border-[#6EE7B7]',
  Collected: 'bg-emerald-50 text-emerald-800 border-emerald-200',
  Cancelled: 'bg-slate-100 text-slate-600 border-slate-200',

  // Restock statuses
  Submitted: 'bg-sky-50 text-sky-700 border-sky-200',
  'Under Review': 'bg-amber-50 text-amber-800 border-amber-200',
  Restocked: 'bg-[#D3F9E7] text-[#087F5B] border-[#6EE7B7]',
  Closed: 'bg-slate-100 text-slate-600 border-slate-200',

  // Expiry statuses
  Valid: 'bg-emerald-50 text-emerald-700 border-emerald-200',
  'Expiring Soon': 'bg-amber-50 text-amber-800 border-amber-200',
  Expired: 'bg-rose-50 text-rose-700 border-rose-200',
};

const DOT_COLORS = {
  Available: 'bg-[#087F5B]',
  'Low Stock': 'bg-amber-500',
  'Out of Stock': 'bg-rose-500',
  Requested: 'bg-sky-500',
  Confirmed: 'bg-indigo-500',
  'Ready for Pickup': 'bg-[#12B886]',
  Collected: 'bg-emerald-600',
  Cancelled: 'bg-slate-400',
  Submitted: 'bg-sky-500',
  'Under Review': 'bg-amber-500',
  Restocked: 'bg-[#087F5B]',
  Closed: 'bg-slate-400',
  Valid: 'bg-emerald-500',
  'Expiring Soon': 'bg-amber-500',
  Expired: 'bg-rose-600',
};

export function StatusBadge({ status, showDot = true, className = '' }) {
  const style = STATUS_STYLES[status] || 'bg-slate-100 text-slate-700 border-slate-200';
  const dot = DOT_COLORS[status] || 'bg-slate-400';

  return (
    <span
      className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold border whitespace-nowrap ${style} ${className}`}
    >
      {showDot && <span className={`w-1.5 h-1.5 rounded-full ${dot}`} />}
      {status}
    </span>
  );
}

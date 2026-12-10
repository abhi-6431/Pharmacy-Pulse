import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Calendar,
  CheckCircle2,
  MapPin,
  Minus,
  Package,
  Plus,
  RefreshCw,
  ShieldAlert,
  Tag,
  X,
} from 'lucide-react';
import { StatusBadge } from './StatusBadge';
import { formatDate } from '../utils/inventoryUtils';
import { usePharmacy } from '../context/PharmacyContext';

const PICKUP_SLOTS = [
  'Today, 12:30 PM – 1:30 PM',
  'Today, 4:00 PM – 5:30 PM',
  'Tomorrow, 9:30 AM – 11:00 AM',
  'Tomorrow, 2:00 PM – 4:00 PM',
];

export function MedicineDetailModal({ medicine, initialMode = 'details', onClose }) {
  const { user, settings, createReservation, createRestockRequest } = usePharmacy();
  const [mode, setMode] = useState(initialMode);

  // Reservation form state
  const [quantity, setQuantity] = useState(1);
  const [studentName, setStudentName] = useState(user.name || '');
  const [studentId, setStudentId] = useState(user.studentId || '');
  const [studentEmail, setStudentEmail] = useState(user.email || '');
  const [pickupSlot, setPickupSlot] = useState(PICKUP_SLOTS[0]);
  const [notes, setNotes] = useState('');

  // Restock form state
  const [restockQty, setRestockQty] = useState(2);
  const [urgency, setUrgency] = useState('Normal');
  const [reason, setReason] = useState('');

  const [error, setError] = useState('');
  const [confirmation, setConfirmation] = useState(null);

  useEffect(() => {
    setMode(initialMode);
    setQuantity(1);
    setRestockQty(2);
    setError('');
    setConfirmation(null);
  }, [medicine?.id, initialMode]);

  if (!medicine) return null;

  const isOutOfStock = medicine.stockStatus === 'Out of Stock';
  const maxAllowed = Math.max(
    1,
    Math.min(settings.maxReservePerStudent || 5, medicine.quantity)
  );

  const handleReservationSubmit = (e) => {
    e.preventDefault();
    setError('');
    if (!studentName.trim() || !studentId.trim() || !studentEmail.trim()) {
      setError('Please enter your Name, Campus Student ID, and Email.');
      return;
    }
    const res = createReservation({
      medicineId: medicine.id,
      quantity,
      studentName,
      studentId,
      studentEmail,
      preferredPickupSlot: pickupSlot,
      notes,
    });
    if (!res.ok) {
      setError(res.error);
      return;
    }
    setConfirmation({
      type: 'reservation',
      id: res.reservation.id,
      status: res.reservation.status,
      detail: `${quantity} ${medicine.unit}(s) reserved for ${pickupSlot}`,
    });
  };

  const handleRestockSubmit = (e) => {
    e.preventDefault();
    setError('');
    if (!studentName.trim() || !studentId.trim()) {
      setError('Please enter your Name and Campus Student ID.');
      return;
    }
    const res = createRestockRequest({
      medicineId: medicine.id,
      requestedQuantity: restockQty,
      studentName,
      studentId,
      urgency,
      reason,
    });
    if (!res.ok) {
      setError(res.error);
      return;
    }
    setConfirmation({
      type: 'restock',
      id: res.request.id,
      status: res.request.status,
      detail: `Restock request for ${restockQty} ${medicine.unit}(s) (${urgency} priority)`,
    });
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
          initial={{ opacity: 0, scale: 0.95, y: 16 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 16 }}
          transition={{ duration: 0.22 }}
          onClick={(e) => e.stopPropagation()}
          className="bg-white w-full max-w-2xl rounded-3xl shadow-elevated border border-slate-200 overflow-hidden my-8"
        >
          {/* Header */}
          <div className="px-6 py-5 bg-gradient-to-r from-[#101C2C] to-[#173042] text-white flex items-start justify-between gap-4">
            <div>
              <div className="flex items-center gap-2.5 flex-wrap">
                <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-white/15 text-[#D3F9E7]">
                  {medicine.category}
                </span>
                <StatusBadge status={medicine.stockStatus} />
              </div>
              <h2 className="text-xl sm:text-2xl font-extrabold mt-2">{medicine.name}</h2>
              <p className="text-xs text-slate-300 mt-0.5">{medicine.genericLabel}</p>
            </div>
            <button
              onClick={onClose}
              className="p-2 rounded-xl bg-white/10 hover:bg-white/20 text-white transition-colors"
              aria-label="Close modal"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Body */}
          <div className="p-6 space-y-5 max-h-[78vh] overflow-y-auto">
            {confirmation ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                className="py-6 text-center space-y-4"
              >
                <div className="w-16 h-16 rounded-2xl bg-[#D3F9E7] text-[#087F5B] flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-9 h-9" />
                </div>
                <div>
                  <span className="inline-block px-3 py-1 rounded-full bg-[#D3F9E7] text-[#087F5B] text-xs font-bold mb-2">
                    {confirmation.type === 'reservation'
                      ? 'RESERVATION CONFIRMED IN QUEUE'
                      : 'RESTOCK REQUEST LOGGED'}
                  </span>
                  <h3 className="text-xl font-extrabold text-[#101C2C]">
                    Reference ID: {confirmation.id}
                  </h3>
                  <p className="text-sm text-slate-600 mt-1">{confirmation.detail}</p>
                </div>
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#F7FAF9] border border-slate-200 text-xs font-medium text-slate-600">
                  Current Status: <StatusBadge status={confirmation.status} />
                </div>
                <p className="text-xs text-slate-500 max-w-md mx-auto">
                  You can track live status updates in the Reservations &amp; Request History
                  section of your Student Dashboard.
                </p>
                <div className="pt-2">
                  <button
                    onClick={onClose}
                    className="px-6 py-2.5 rounded-xl bg-[#087F5B] hover:bg-[#066649] text-white text-sm font-semibold transition-colors"
                  >
                    Done
                  </button>
                </div>
              </motion.div>
            ) : (
              <>
                {/* Info Grid */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  <div className="p-3 rounded-2xl bg-[#F7FAF9] border border-slate-200/70">
                    <p className="text-[11px] font-semibold text-slate-500 flex items-center gap-1">
                      <Package className="w-3.5 h-3.5 text-[#087F5B]" /> Indicative Stock
                    </p>
                    <p className="text-sm font-bold text-[#101C2C] mt-1">
                      {medicine.quantity} {medicine.unit}(s)
                    </p>
                  </div>
                  <div className="p-3 rounded-2xl bg-[#F7FAF9] border border-slate-200/70">
                    <p className="text-[11px] font-semibold text-slate-500 flex items-center gap-1">
                      <Tag className="w-3.5 h-3.5 text-[#087F5B]" /> Price
                    </p>
                    <p className="text-sm font-bold text-[#101C2C] mt-1">
                      ₹{medicine.price} / {medicine.unit}
                    </p>
                  </div>
                  <div className="p-3 rounded-2xl bg-[#F7FAF9] border border-slate-200/70">
                    <p className="text-[11px] font-semibold text-slate-500 flex items-center gap-1">
                      <MapPin className="w-3.5 h-3.5 text-[#087F5B]" /> Shelf
                    </p>
                    <p className="text-sm font-bold text-[#101C2C] mt-1">{medicine.shelfLocation}</p>
                  </div>
                  <div className="p-3 rounded-2xl bg-[#F7FAF9] border border-slate-200/70">
                    <p className="text-[11px] font-semibold text-slate-500 flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5 text-[#087F5B]" /> Expiry
                    </p>
                    <p className="text-sm font-bold text-[#101C2C] mt-1">
                      {formatDate(medicine.expiryDate)}
                    </p>
                  </div>
                </div>

                <p className="text-sm text-slate-600 leading-relaxed">{medicine.description}</p>

                {/* Mode Tabs */}
                <div className="flex items-center gap-2 border-b border-slate-200 pb-3">
                  {!isOutOfStock && (
                    <button
                      type="button"
                      onClick={() => {
                        setMode('reserve');
                        setError('');
                      }}
                      className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all ${
                        mode === 'reserve' || mode === 'details'
                          ? 'bg-[#087F5B] text-white'
                          : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                      }`}
                    >
                      Reserve for Pickup
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => {
                      setMode('restock');
                      setError('');
                    }}
                    className={`px-4 py-2 rounded-xl text-xs font-semibold inline-flex items-center gap-1.5 transition-all ${
                      mode === 'restock' || isOutOfStock
                        ? 'bg-[#101C2C] text-white'
                        : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                    }`}
                  >
                    <RefreshCw className="w-3.5 h-3.5" />
                    Request Restock
                  </button>
                </div>

                {/* Reservation Form */}
                {!isOutOfStock && mode !== 'restock' ? (
                  <form onSubmit={handleReservationSubmit} className="space-y-4">
                    <div className="flex items-center justify-between p-3.5 rounded-2xl bg-[#F7FAF9] border border-slate-200">
                      <div>
                        <p className="text-xs font-bold text-[#101C2C]">Select Quantity</p>
                        <p className="text-[11px] text-slate-500">
                          Max {maxAllowed} {medicine.unit}(s) per reservation
                        </p>
                      </div>
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                          className="w-8 h-8 rounded-lg bg-white border border-slate-200 flex items-center justify-center hover:bg-slate-50"
                        >
                          <Minus className="w-3.5 h-3.5" />
                        </button>
                        <span className="w-8 text-center font-bold text-sm text-[#101C2C]">
                          {quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => setQuantity((q) => Math.min(maxAllowed, q + 1))}
                          className="w-8 h-8 rounded-lg bg-white border border-slate-200 flex items-center justify-center hover:bg-slate-50"
                        >
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                      <div>
                        <label className="block text-xs font-semibold text-slate-700 mb-1">
                          Student Name
                        </label>
                        <input
                          type="text"
                          value={studentName}
                          onChange={(e) => setStudentName(e.target.value)}
                          className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#12B886]/30 focus:border-[#087F5B]"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-slate-700 mb-1">
                          Campus Student ID
                        </label>
                        <input
                          type="text"
                          value={studentId}
                          onChange={(e) => setStudentId(e.target.value)}
                          className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#12B886]/30 focus:border-[#087F5B]"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                      <div>
                        <label className="block text-xs font-semibold text-slate-700 mb-1">
                          Campus Email
                        </label>
                        <input
                          type="email"
                          value={studentEmail}
                          onChange={(e) => setStudentEmail(e.target.value)}
                          className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#12B886]/30 focus:border-[#087F5B]"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-slate-700 mb-1">
                          Preferred Pickup Window
                        </label>
                        <select
                          value={pickupSlot}
                          onChange={(e) => setPickupSlot(e.target.value)}
                          className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-[#12B886]/30 focus:border-[#087F5B]"
                        >
                          {PICKUP_SLOTS.map((slot) => (
                            <option key={slot} value={slot}>
                              {slot}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">
                        Pickup Notes (Optional)
                      </label>
                      <input
                        type="text"
                        value={notes}
                        onChange={(e) => setNotes(e.target.value)}
                        placeholder="e.g., Will collect after 4 PM lecture"
                        className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#12B886]/30 focus:border-[#087F5B]"
                      />
                    </div>

                    {error && (
                      <p className="text-xs font-medium text-rose-600 bg-rose-50 px-3 py-2 rounded-xl border border-rose-200">
                        {error}
                      </p>
                    )}

                    <div className="flex items-center justify-between gap-3 pt-1">
                      <p className="text-xs text-slate-500">
                        Estimated total:{' '}
                        <span className="font-bold text-[#101C2C]">
                          ₹{medicine.price * quantity}
                        </span>{' '}
                        (pay at counter)
                      </p>
                      <button
                        type="submit"
                        className="px-6 py-2.5 rounded-xl bg-[#087F5B] hover:bg-[#066649] text-white text-sm font-semibold shadow-md shadow-[#087F5B]/20 transition-all"
                      >
                        Submit Reservation
                      </button>
                    </div>
                  </form>
                ) : (
                  /* Restock Request Form */
                  <form onSubmit={handleRestockSubmit} className="space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                      <div>
                        <label className="block text-xs font-semibold text-slate-700 mb-1">
                          Student Name
                        </label>
                        <input
                          type="text"
                          value={studentName}
                          onChange={(e) => setStudentName(e.target.value)}
                          className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#12B886]/30 focus:border-[#087F5B]"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-slate-700 mb-1">
                          Campus Student ID
                        </label>
                        <input
                          type="text"
                          value={studentId}
                          onChange={(e) => setStudentId(e.target.value)}
                          className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#12B886]/30 focus:border-[#087F5B]"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                      <div>
                        <label className="block text-xs font-semibold text-slate-700 mb-1">
                          Requested Quantity ({medicine.unit}s)
                        </label>
                        <input
                          type="number"
                          min={1}
                          max={20}
                          value={restockQty}
                          onChange={(e) => setRestockQty(Number(e.target.value))}
                          className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#12B886]/30 focus:border-[#087F5B]"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-slate-700 mb-1">
                          Urgency
                        </label>
                        <select
                          value={urgency}
                          onChange={(e) => setUrgency(e.target.value)}
                          className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-[#12B886]/30 focus:border-[#087F5B]"
                        >
                          <option value="Normal">Normal</option>
                          <option value="High">High</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">
                        Reason / Context (Optional)
                      </label>
                      <textarea
                        rows={2}
                        value={reason}
                        onChange={(e) => setReason(e.target.value)}
                        placeholder="e.g., Needed for hostel first-aid kit replenishment"
                        className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#12B886]/30 focus:border-[#087F5B]"
                      />
                    </div>

                    {error && (
                      <p className="text-xs font-medium text-rose-600 bg-rose-50 px-3 py-2 rounded-xl border border-rose-200">
                        {error}
                      </p>
                    )}

                    <div className="flex justify-end">
                      <button
                        type="submit"
                        className="px-6 py-2.5 rounded-xl bg-[#101C2C] hover:bg-[#1A2B42] text-white text-sm font-semibold shadow-md transition-all"
                      >
                        Submit Restock Request
                      </button>
                    </div>
                  </form>
                )}

                <div className="rounded-xl bg-[#D3F9E7]/40 border border-[#087F5B]/15 px-3.5 py-2.5 flex items-start gap-2 text-[11px] text-slate-600">
                  <ShieldAlert className="w-4 h-4 text-[#087F5B] flex-shrink-0 mt-0.5" />
                  <span>
                    Availability information is illustrative and must be verified by pharmacy staff.
                    Pharmacy Pulse does not provide medical advice, diagnosis, dosage guidance, or
                    medicine recommendations.
                  </span>
                </div>
              </>
            )}
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}

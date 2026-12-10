import React, { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  CheckCircle2,
  ClipboardList,
  Clock,
  Eye,
  Filter,
  Package,
  RefreshCw,
  Search,
  ShoppingBag,
} from 'lucide-react';
import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';
import { HealthcareNotice } from '../components/HealthcareNotice';
import { StatusBadge } from '../components/StatusBadge';
import { MedicineDetailModal } from '../components/MedicineDetailModal';
import { usePharmacy } from '../context/PharmacyContext';
import {
  COMMON_CONDITIONS,
  MEDICINE_CATEGORIES,
  formatDateTime,
} from '../utils/inventoryUtils';

const PICKUP_STEPS = ['Requested', 'Confirmed', 'Ready for Pickup', 'Collected'];

export function StudentDashboard() {
  const { user, medicines, reservations, restockRequests, metrics } = usePharmacy();

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All Categories');
  const [selectedCondition, setSelectedCondition] = useState('All Conditions');
  const [stockFilter, setStockFilter] = useState('All');
  const [activeTab, setActiveTab] = useState('catalog'); // 'catalog' | 'reservations' | 'restocks'
  const [modalState, setModalState] = useState({ medicine: null, mode: 'details' });
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const t = setTimeout(() => setIsLoading(false), 260);
    return () => clearTimeout(t);
  }, []);

  const filteredMedicines = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return medicines.filter((med) => {
      const matchesSearch =
        !q ||
        med.name.toLowerCase().includes(q) ||
        med.genericLabel.toLowerCase().includes(q) ||
        med.category.toLowerCase().includes(q) ||
        (med.commonUseTag && med.commonUseTag.toLowerCase().includes(q)) ||
        med.description.toLowerCase().includes(q);
      const matchesCat =
        selectedCategory === 'All Categories' || med.category === selectedCategory;
      const matchesCond =
        selectedCondition === 'All Conditions' || med.commonUseTag === selectedCondition;
      const matchesStatus = stockFilter === 'All' || med.stockStatus === stockFilter;
      return matchesSearch && matchesCat && matchesCond && matchesStatus;
    });
  }, [medicines, searchQuery, selectedCategory, selectedCondition, stockFilter]);

  const stockCounts = useMemo(
    () => ({
      All: medicines.length,
      Available: metrics.availableCount,
      'Low Stock': metrics.lowStockCount,
      'Out of Stock': metrics.outOfStockCount,
    }),
    [medicines.length, metrics]
  );

  return (
    <div className="min-h-screen flex flex-col bg-[#F7FAF9]">
      <Navbar />

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-7">
        {/* Welcome Banner */}
        <motion.section
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="rounded-3xl bg-gradient-to-r from-[#101C2C] via-[#15283C] to-[#087F5B] text-white p-6 sm:p-8 shadow-elevated relative overflow-hidden"
        >
          {/* Animated Pulse SVG Background */}
          <svg
            viewBox="0 0 600 120"
            fill="none"
            className="pointer-events-none absolute right-0 bottom-0 w-96 opacity-20"
          >
            <motion.path
              d="M0 60 H180 L210 20 L245 100 L280 35 L310 75 L335 60 H600"
              stroke="#D3F9E7"
              strokeWidth="3"
              strokeLinecap="round"
              strokeLinejoin="round"
              initial={{ pathLength: 0, opacity: 0.2 }}
              animate={{ pathLength: 1, opacity: [0.2, 0.7, 0.2] }}
              transition={{ duration: 3.2, repeat: Infinity, ease: 'easeInOut' }}
            />
          </svg>

          <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div>
              <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 text-[#D3F9E7] text-xs font-semibold mb-3">
                <span className="w-2 h-2 rounded-full bg-[#12B886] animate-ping" />
                Campus Health Hub · {user.studentId}
              </span>
              <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
                Hey {user.name}, Skip the Dispensary Queue
              </h1>
              <p className="text-sm text-slate-300 mt-1.5 max-w-xl">
                Check indicative campus medicine stock from your hostel or lecture hall, reserve
                for counter pickup, or request a restock in seconds.
              </p>
            </div>

            <div className="grid grid-cols-3 gap-3 sm:gap-4">
              <motion.div
                whileHover={{ y: -3, scale: 1.03 }}
                className="px-4 py-3 rounded-2xl bg-white/10 border border-white/15 backdrop-blur-sm"
              >
                <p className="text-[11px] text-slate-300 font-medium">Available</p>
                <p className="text-2xl font-extrabold text-[#D3F9E7]">{metrics.availableCount}</p>
              </motion.div>
              <motion.div
                whileHover={{ y: -3, scale: 1.03 }}
                className="px-4 py-3 rounded-2xl bg-white/10 border border-white/15 backdrop-blur-sm"
              >
                <p className="text-[11px] text-slate-300 font-medium">Low Stock</p>
                <p className="text-2xl font-extrabold text-amber-300">{metrics.lowStockCount}</p>
              </motion.div>
              <motion.div
                whileHover={{ y: -3, scale: 1.03 }}
                className="px-4 py-3 rounded-2xl bg-white/10 border border-white/15 backdrop-blur-sm"
              >
                <p className="text-[11px] text-slate-300 font-medium">Out of Stock</p>
                <p className="text-2xl font-extrabold text-rose-300">{metrics.outOfStockCount}</p>
              </motion.div>
            </div>
          </div>
        </motion.section>

        <HealthcareNotice compact />

        {/* Navigation Tabs with Sliding Pill */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="inline-flex p-1.5 rounded-2xl bg-white border border-slate-200/80 shadow-sm">
            {[
              { id: 'catalog', label: 'Medicine Catalog', icon: Package },
              {
                id: 'reservations',
                label: `My Reservations (${reservations.length})`,
                icon: ShoppingBag,
              },
              {
                id: 'restocks',
                label: `Restock History (${restockRequests.length})`,
                icon: ClipboardList,
              },
            ].map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`relative inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-colors ${
                    isActive ? 'text-white' : 'text-slate-600 hover:text-[#101C2C]'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="student-tab-pill"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      className="absolute inset-0 rounded-xl bg-gradient-to-r from-[#087F5B] to-[#12B886] shadow-sm"
                    />
                  )}
                  <span className="relative z-10 inline-flex items-center gap-2">
                    <Icon className="w-4 h-4" />
                    {tab.label}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* TAB 1: MEDICINE CATALOG */}
        {activeTab === 'catalog' && (
          <div className="space-y-6">
            {/* Search & Filters */}
            <div className="bg-white rounded-3xl p-4 sm:p-5 border border-slate-200/80 shadow-soft space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-12 gap-3.5">
                <div className="md:col-span-4 relative">
                  <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search medicine or condition (e.g., Fever, Eye)..."
                    className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#12B886]/30 focus:border-[#087F5B] transition-all"
                  />
                </div>
                <div className="md:col-span-4 relative">
                  <Filter className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <select
                    value={selectedCategory}
                    onChange={(e) => setSelectedCategory(e.target.value)}
                    className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-[#12B886]/30 focus:border-[#087F5B]"
                  >
                    {MEDICINE_CATEGORIES.map((cat) => (
                      <option key={cat} value={cat}>
                        {cat}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="md:col-span-4 relative">
                  <Filter className="w-4 h-4 text-[#087F5B] absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <select
                    value={selectedCondition}
                    onChange={(e) => setSelectedCondition(e.target.value)}
                    className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-[#12B886]/30 focus:border-[#087F5B]"
                  >
                    {COMMON_CONDITIONS.map((cond) => (
                      <option key={cond} value={cond}>
                        {cond}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Stock Status Filter Pills */}
              <div className="flex flex-wrap items-center gap-2">
                {['All', 'Available', 'Low Stock', 'Out of Stock'].map((status) => {
                  const active = stockFilter === status;
                  return (
                    <button
                      key={status}
                      onClick={() => setStockFilter(status)}
                      className={`relative px-3.5 py-1.5 rounded-full text-xs font-semibold border transition-colors ${
                        active
                          ? 'text-white border-transparent'
                          : 'bg-[#F7FAF9] text-slate-600 border-slate-200 hover:border-slate-300'
                      }`}
                    >
                      {active && (
                        <motion.span
                          layoutId="stock-filter-pill"
                          transition={{ type: 'spring', stiffness: 450, damping: 34 }}
                          className="absolute inset-0 rounded-full bg-[#101C2C]"
                        />
                      )}
                      <span className="relative z-10">
                        {status} ({stockCounts[status]})
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Medicine Grid */}
            {isLoading ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                {[1, 2, 3, 4, 5, 6].map((n) => (
                  <div
                    key={n}
                    className="h-60 rounded-3xl bg-white border border-slate-200/70 p-6 animate-pulse space-y-4"
                  >
                    <div className="flex justify-between">
                      <div className="h-5 w-24 bg-slate-200 rounded-full" />
                      <div className="h-5 w-20 bg-slate-200 rounded-full" />
                    </div>
                    <div className="h-6 w-40 bg-slate-200 rounded-lg" />
                    <div className="h-12 w-full bg-slate-100 rounded-xl" />
                    <div className="h-9 w-full bg-slate-200 rounded-xl" />
                  </div>
                ))}
              </div>
            ) : filteredMedicines.length === 0 ? (
              <div className="bg-white rounded-3xl p-12 text-center border border-slate-200/80">
                <p className="text-base font-bold text-[#101C2C]">No matching medicines found</p>
                <p className="text-sm text-slate-500 mt-1">
                  Try clearing your search query or switching category filters.
                </p>
                <button
                  onClick={() => {
                    setSearchQuery('');
                    setSelectedCategory('All Categories');
                    setSelectedCondition('All Conditions');
                    setStockFilter('All');
                  }}
                  className="mt-4 px-4 py-2 rounded-xl bg-[#D3F9E7] text-[#087F5B] text-xs font-bold"
                >
                  Reset Filters
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                {filteredMedicines.map((med, idx) => {
                  const isOut = med.stockStatus === 'Out of Stock';
                  const isLow = med.stockStatus === 'Low Stock';
                  const cardTint = isOut
                    ? 'card-tint-rose border-rose-200/80'
                    : isLow
                    ? 'card-tint-amber border-amber-200/80'
                    : 'card-tint-emerald border-[#A7F3D0]/80';

                  return (
                    <motion.div
                      key={med.id}
                      layout
                      initial={{ opacity: 0, y: 14 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.3, delay: idx * 0.03 }}
                      whileHover={{ y: -5, scale: 1.01 }}
                      className={`${cardTint} rounded-3xl p-5 border shadow-soft hover:shadow-elevated transition-all flex flex-col justify-between relative overflow-hidden`}
                    >
                      <div
                        className={`absolute top-0 left-0 right-0 h-1.5 ${
                          isOut
                            ? 'bg-gradient-to-r from-rose-500 to-pink-500'
                            : isLow
                            ? 'bg-gradient-to-r from-amber-500 to-orange-400'
                            : 'bg-gradient-to-r from-[#087F5B] to-[#12B886]'
                        }`}
                      />
                      <div className="pt-1">
                        <div className="flex items-center justify-between gap-2 mb-3">
                          <span className="text-[11px] font-semibold px-2.5 py-1 rounded-full bg-white/90 border border-slate-200/80 text-slate-700 shadow-sm">
                            {med.category}
                          </span>
                          <StatusBadge status={med.stockStatus} />
                        </div>

                        <h3 className="text-lg font-extrabold text-[#101C2C]">{med.name}</h3>
                        <p className="text-xs font-medium text-slate-500 mt-0.5">
                          {med.genericLabel}
                        </p>
                        {med.commonUseTag && (
                          <span className="inline-block mt-2 text-[11px] font-semibold px-2.5 py-0.5 rounded-lg bg-[#D3F9E7]/65 text-[#087F5B]">
                            Condition: {med.commonUseTag}
                          </span>
                        )}
                        <p className="text-xs text-slate-600 mt-2.5 line-clamp-2 leading-relaxed">
                          {med.description}
                        </p>
                      </div>

                      <div className="mt-5 pt-4 border-t border-slate-200/60 space-y-3">
                        <div className="space-y-1.5">
                          <div className="flex items-center justify-between text-xs">
                            <span className="text-slate-600">
                              Indicative Stock:{' '}
                              <strong className="text-[#101C2C]">
                                {med.quantity} {med.unit}(s)
                              </strong>
                            </span>
                            <span className="font-bold text-[#087F5B] bg-[#D3F9E7]/70 px-2.5 py-0.5 rounded-full">
                              ₹{med.price} / {med.unit}
                            </span>
                          </div>
                          <div className="h-1.5 w-full rounded-full bg-slate-200/70 overflow-hidden">
                            <motion.div
                              initial={{ width: 0 }}
                              animate={{
                                width: `${Math.min(100, Math.round((med.quantity / 85) * 100))}%`,
                              }}
                              transition={{ duration: 0.7, ease: 'easeOut' }}
                              className={`h-full rounded-full ${
                                isOut
                                  ? 'bg-rose-400'
                                  : isLow
                                  ? 'bg-amber-500'
                                  : 'bg-gradient-to-r from-[#087F5B] to-[#12B886]'
                              }`}
                            />
                          </div>
                        </div>

                        <div className="grid grid-cols-2 gap-2">
                          <button
                            onClick={() => setModalState({ medicine: med, mode: 'details' })}
                            className="inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl border border-slate-200 hover:border-[#087F5B]/40 bg-white text-xs font-semibold text-[#101C2C] transition-all"
                          >
                            <Eye className="w-3.5 h-3.5" />
                            View Details
                          </button>

                          {isOut ? (
                            <button
                              onClick={() => setModalState({ medicine: med, mode: 'restock' })}
                              className="inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl bg-gradient-to-r from-[#101C2C] to-slate-800 hover:from-slate-800 hover:to-[#101C2C] text-white text-xs font-semibold shadow-sm transition-all"
                            >
                              <RefreshCw className="w-3.5 h-3.5" />
                              Request Restock
                            </button>
                          ) : (
                            <button
                              onClick={() => setModalState({ medicine: med, mode: 'reserve' })}
                              className="inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl bg-gradient-to-r from-[#087F5B] to-[#12B886] hover:from-[#066649] hover:to-[#087F5B] text-white text-xs font-semibold shadow-sm transition-all"
                            >
                              Reserve
                            </button>
                          )}
                        </div>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            )}
          </div>
        )}

        {/* TAB 2: RESERVATIONS & PICKUP TRACKING */}
        {activeTab === 'reservations' && (
          <div className="space-y-4">
            {reservations.length === 0 ? (
              <div className="bg-white rounded-3xl p-10 text-center border border-slate-200">
                <p className="text-sm font-semibold text-slate-600">No reservations yet.</p>
              </div>
            ) : (
              reservations.map((res) => {
                const activeStepIndex = PICKUP_STEPS.indexOf(res.status);
                const isCancelled = res.status === 'Cancelled';

                return (
                  <motion.div
                    key={res.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="bg-white rounded-3xl p-5 sm:p-6 border border-slate-200/80 shadow-soft space-y-4"
                  >
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                      <div>
                        <div className="flex items-center gap-2.5 flex-wrap">
                          <span className="text-xs font-bold text-[#087F5B] bg-[#D3F9E7] px-2.5 py-0.5 rounded-full">
                            {res.id}
                          </span>
                          <h3 className="text-base font-extrabold text-[#101C2C]">
                            {res.medicineName} × {res.quantity}
                          </h3>
                        </div>
                        <p className="text-xs text-slate-500 mt-1 flex items-center gap-2 flex-wrap">
                          <span className="inline-flex items-center gap-1">
                            <Clock className="w-3.5 h-3.5" /> {res.preferredPickupSlot}
                          </span>
                          <span>· Requested {formatDateTime(res.createdAt)}</span>
                        </p>
                      </div>
                      <StatusBadge status={res.status} />
                    </div>

                    {/* Pickup Stepper */}
                    {!isCancelled && (
                      <div className="grid grid-cols-4 gap-2 pt-2">
                        {PICKUP_STEPS.map((step, i) => {
                          const completed = activeStepIndex >= i;
                          return (
                            <div key={step} className="space-y-1.5">
                              <div
                                className={`h-1.5 rounded-full transition-colors ${
                                  completed ? 'bg-[#12B886]' : 'bg-slate-200'
                                }`}
                              />
                              <p
                                className={`text-[11px] font-semibold flex items-center gap-1 ${
                                  completed ? 'text-[#087F5B]' : 'text-slate-400'
                                }`}
                              >
                                {completed && <CheckCircle2 className="w-3 h-3 flex-shrink-0" />}
                                <span className="truncate">{step}</span>
                              </p>
                            </div>
                          );
                        })}
                      </div>
                    )}
                  </motion.div>
                );
              })
            )}
          </div>
        )}

        {/* TAB 3: RESTOCK REQUEST HISTORY */}
        {activeTab === 'restocks' && (
          <div className="bg-white rounded-3xl border border-slate-200/80 shadow-soft overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-[#F7FAF9] border-b border-slate-200/80 text-[11px] font-bold uppercase tracking-wider text-slate-500">
                    <th className="py-3.5 px-5">Request ID</th>
                    <th className="py-3.5 px-5">Medicine</th>
                    <th className="py-3.5 px-5">Qty</th>
                    <th className="py-3.5 px-5">Urgency</th>
                    <th className="py-3.5 px-5">Submitted</th>
                    <th className="py-3.5 px-5">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-sm">
                  {restockRequests.map((req) => (
                    <tr key={req.id} className="hover:bg-[#F7FAF9]/70 transition-colors">
                      <td className="py-3.5 px-5 font-bold text-[#101C2C]">{req.id}</td>
                      <td className="py-3.5 px-5 font-semibold text-[#101C2C]">
                        {req.medicineName}
                      </td>
                      <td className="py-3.5 px-5 text-slate-600">{req.requestedQuantity}</td>
                      <td className="py-3.5 px-5">
                        <span
                          className={`text-xs font-semibold px-2 py-0.5 rounded-full ${
                            req.urgency === 'High'
                              ? 'bg-rose-50 text-rose-700'
                              : 'bg-slate-100 text-slate-600'
                          }`}
                        >
                          {req.urgency}
                        </span>
                      </td>
                      <td className="py-3.5 px-5 text-xs text-slate-500">
                        {formatDateTime(req.createdAt)}
                      </td>
                      <td className="py-3.5 px-5">
                        <StatusBadge status={req.status} />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </main>

      <Footer />

      <MedicineDetailModal
        medicine={modalState.medicine}
        initialMode={modalState.mode}
        onClose={() => setModalState({ medicine: null, mode: 'details' })}
      />
    </div>
  );
}

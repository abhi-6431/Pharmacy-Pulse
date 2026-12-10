import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  AlertTriangle,
  ArrowLeft,
  BarChart3,
  CalendarClock,
  CheckCircle2,
  ClipboardList,
  LayoutDashboard,
  Menu,
  Package,
  Pill,
  Plus,
  RefreshCw,
  Settings,
  ShoppingBag,
  X,
} from 'lucide-react';
import {
  Area,
  AreaChart,
  CartesianGrid,
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { BrandLogo } from '../components/BrandLogo';
import { NotificationBell } from '../components/NotificationBell';
import { HealthcareNotice } from '../components/HealthcareNotice';
import { StatusBadge } from '../components/StatusBadge';
import { AnimatedCounter } from '../components/AnimatedCounter';
import { InventorySection } from '../components/staff/InventorySection';
import {
  ReservationsSection,
  RestockRequestsSection,
} from '../components/staff/RequestsSection';
import {
  ExpiryAlertsSection,
  LowStockAlertsSection,
} from '../components/staff/AlertsSection';
import {
  ReportsSection,
  SettingsSection,
} from '../components/staff/ReportsSettingsSection';
import { usePharmacy } from '../context/PharmacyContext';
import { formatDate, formatDateTime } from '../utils/inventoryUtils';

const NAV_ITEMS = [
  { id: 'overview', label: 'Overview', icon: LayoutDashboard },
  { id: 'inventory', label: 'Medicine Inventory', icon: Pill },
  { id: 'reservations', label: 'Reservations', icon: ShoppingBag },
  { id: 'restocks', label: 'Restock Requests', icon: ClipboardList },
  { id: 'low-stock', label: 'Low Stock Alerts', icon: AlertTriangle },
  { id: 'expiry', label: 'Expiry Alerts', icon: CalendarClock },
  { id: 'reports', label: 'Reports', icon: BarChart3 },
  { id: 'settings', label: 'Settings', icon: Settings },
];

export function StaffDashboard() {
  const {
    medicines,
    reservations,
    restockRequests,
    activityTrend,
    metrics,
    adjustMedicineQuantity,
  } = usePharmacy();

  const [activeSection, setActiveSection] = useState('overview');
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);

  const stockDistribution = useMemo(
    () => [
      { name: 'Available', value: metrics.availableCount, color: '#087F5B' },
      { name: 'Low Stock', value: metrics.lowStockCount, color: '#F59E0B' },
      { name: 'Out of Stock', value: metrics.outOfStockCount, color: '#E11D48' },
    ],
    [metrics]
  );

  const categoryStock = useMemo(() => {
    const map = {};
    medicines.forEach((m) => {
      if (!map[m.category]) map[m.category] = { totalQty: 0, count: 0 };
      map[m.category].totalQty += m.quantity;
      map[m.category].count += 1;
    });
    const maxQty = Math.max(1, ...Object.values(map).map((v) => v.totalQty));
    return Object.entries(map).map(([cat, data]) => ({
      category: cat,
      totalQty: data.totalQty,
      count: data.count,
      percent: Math.round((data.totalQty / maxQty) * 100),
    }));
  }, [medicines]);

  const lowStockList = useMemo(
    () =>
      medicines
        .filter((m) => m.stockStatus === 'Low Stock' || m.stockStatus === 'Out of Stock')
        .slice(0, 4),
    [medicines]
  );

  const expiryList = useMemo(
    () =>
      medicines
        .filter((m) => m.expiryInfo.status === 'Expiring Soon' || m.expiryInfo.status === 'Expired')
        .slice(0, 4),
    [medicines]
  );

  const recentActivity = useMemo(() => {
    const resItems = reservations.slice(0, 4).map((r) => ({
      id: r.id,
      type: 'Reservation',
      title: `${r.medicineName} (×${r.quantity})`,
      actor: r.studentName,
      status: r.status,
      time: r.createdAt,
    }));
    const rstItems = restockRequests.slice(0, 3).map((r) => ({
      id: r.id,
      type: 'Restock',
      title: `${r.medicineName} (×${r.requestedQuantity})`,
      actor: r.studentName,
      status: r.status,
      time: r.createdAt,
    }));
    return [...resItems, ...rstItems]
      .sort((a, b) => new Date(b.time) - new Date(a.time))
      .slice(0, 6);
  }, [reservations, restockRequests]);

  const renderSidebarContent = () => (
    <div className="flex flex-col h-full bg-[#101C2C] text-slate-300">
      <div className="px-5 h-16 flex items-center justify-between border-b border-slate-800">
        <BrandLogo dark size="sm" />
        <button
          onClick={() => setMobileSidebarOpen(false)}
          className="lg:hidden p-1.5 rounded-lg text-slate-400 hover:text-white"
          aria-label="Close sidebar"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      <div className="flex-1 px-3 py-5 space-y-1 overflow-y-auto">
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          const isActive = activeSection === item.id;
          const badge =
            item.id === 'low-stock'
              ? metrics.lowStockCount + metrics.outOfStockCount
              : item.id === 'expiry'
              ? metrics.expiringSoonCount
              : item.id === 'reservations'
              ? metrics.pendingReservationsCount
              : item.id === 'restocks'
              ? metrics.pendingRestocksCount
              : null;

          return (
              <button
                key={item.id}
                onClick={() => {
                  setActiveSection(item.id);
                  setMobileSidebarOpen(false);
                }}
                className={`relative w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-semibold transition-colors ${
                  isActive ? 'text-white' : 'text-slate-300 hover:bg-white/5 hover:text-white'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="staff-nav-pill"
                    transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                    className="absolute inset-0 rounded-xl bg-gradient-to-r from-[#087F5B] to-[#12B886] shadow-md shadow-[#087F5B]/30"
                  />
                )}
                <span className="relative z-10 flex items-center gap-2.5">
                  <Icon className="w-4 h-4" />
                  {item.label}
                </span>
                {badge !== null && badge > 0 && (
                  <span
                    className={`relative z-10 px-2 py-0.5 rounded-full text-[10px] font-bold ${
                      isActive ? 'bg-white/20 text-white' : 'bg-white/10 text-[#D3F9E7]'
                    }`}
                  >
                    {badge}
                  </span>
                )}
              </button>
          );
        })}
      </div>

      <div className="p-4 border-t border-slate-800 space-y-2">
        <Link
          to="/student"
          className="w-full flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl bg-white/5 hover:bg-white/10 text-xs font-semibold text-slate-200 transition-colors"
        >
          Switch to Student Portal
        </Link>
        <Link
          to="/"
          className="w-full flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl text-xs font-medium text-slate-400 hover:text-white transition-colors"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          Back to Home
        </Link>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen flex bg-[#F7FAF9]">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:block w-64 flex-shrink-0 sticky top-0 h-screen">
        {renderSidebarContent()}
      </aside>

      {/* Mobile Sidebar Overlay */}
      <AnimatePresence>
        {mobileSidebarOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 lg:hidden bg-[#101C2C]/60 backdrop-blur-sm flex"
            onClick={() => setMobileSidebarOpen(false)}
          >
            <motion.div
              initial={{ x: -260 }}
              animate={{ x: 0 }}
              exit={{ x: -260 }}
              transition={{ duration: 0.22 }}
              onClick={(e) => e.stopPropagation()}
              className="w-64 h-full"
            >
              {renderSidebarContent()}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top Bar */}
        <header className="sticky top-0 z-30 h-16 bg-white/85 backdrop-blur-md border-b border-slate-200/80 px-4 sm:px-6 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setMobileSidebarOpen(true)}
              className="lg:hidden p-2 rounded-xl border border-slate-200 text-slate-700"
              aria-label="Open sidebar"
            >
              <Menu className="w-5 h-5" />
            </button>
            <div>
              <h1 className="text-sm sm:text-base font-extrabold text-[#101C2C]">
                Pharmacy Staff Admin
              </h1>
              <p className="text-[11px] text-slate-500 hidden sm:block">
                Campus Dispensary Operations &amp; Inventory Control
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <NotificationBell />
            <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-xl bg-[#D3F9E7]/60 text-[#087F5B] text-xs font-semibold">
              <CheckCircle2 className="w-3.5 h-3.5" />
              Staff Mode
            </div>
          </div>
        </header>

        <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-7xl w-full mx-auto space-y-6">
          <HealthcareNotice compact />

          {activeSection === 'overview' && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-6"
            >
              {/* 6 KPI Cards */}
              <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-6 gap-4">
                {[
                  {
                    label: 'Total Medicines',
                    value: metrics.totalMedicines,
                    icon: Package,
                    color: 'text-white bg-gradient-to-br from-[#101C2C] to-slate-700',
                    cardClass: 'bg-white border-slate-200/80',
                  },
                  {
                    label: 'Available',
                    value: metrics.availableCount,
                    icon: CheckCircle2,
                    color: 'text-white bg-gradient-to-br from-[#087F5B] to-[#12B886]',
                    cardClass: 'card-tint-emerald border-[#A7F3D0]/80',
                  },
                  {
                    label: 'Low Stock',
                    value: metrics.lowStockCount,
                    icon: AlertTriangle,
                    color: 'text-white bg-gradient-to-br from-amber-500 to-orange-500',
                    cardClass: 'card-tint-amber border-amber-200/80',
                  },
                  {
                    label: 'Out of Stock',
                    value: metrics.outOfStockCount,
                    icon: AlertTriangle,
                    color: 'text-white bg-gradient-to-br from-rose-500 to-pink-600',
                    cardClass: 'card-tint-rose border-rose-200/80',
                  },
                  {
                    label: 'Pending Reservations',
                    value: metrics.pendingReservationsCount,
                    icon: ShoppingBag,
                    color: 'text-white bg-gradient-to-br from-sky-500 to-cyan-600',
                    cardClass: 'card-tint-sky border-sky-200/80',
                  },
                  {
                    label: 'Pending Restocks',
                    value: metrics.pendingRestocksCount,
                    icon: RefreshCw,
                    color: 'text-white bg-gradient-to-br from-teal-600 to-emerald-500',
                    cardClass: 'card-tint-teal border-teal-200/80',
                  },
                ].map((kpi) => {
                  const Icon = kpi.icon;
                  return (
                    <motion.div
                      key={kpi.label}
                      whileHover={{ y: -3 }}
                      className={`${kpi.cardClass} rounded-2xl p-4 border shadow-soft hover:shadow-elevated transition-all`}
                    >
                      <div className="flex items-center justify-between mb-2.5">
                        <div
                          className={`w-9 h-9 rounded-xl flex items-center justify-center shadow-sm ${kpi.color}`}
                        >
                          <Icon className="w-4 h-4" />
                        </div>
                      </div>
                      <p className="text-2xl font-extrabold text-[#101C2C]">
                        <AnimatedCounter value={kpi.value} />
                      </p>
                      <p className="text-[11px] font-semibold text-slate-600 mt-0.5">{kpi.label}</p>
                    </motion.div>
                  );
                })}
              </div>

              {/* Charts Row */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                {/* Reservation Activity Area Chart */}
                <div className="lg:col-span-7 bg-white rounded-3xl p-5 sm:p-6 border border-slate-200/80 shadow-soft">
                  <div className="flex items-center justify-between mb-4">
                    <div>
                      <h3 className="text-base font-bold text-[#101C2C]">
                        Weekly Reservation &amp; Collection Activity
                      </h3>
                      <p className="text-xs text-slate-500">
                        Illustrative campus dispensary request trend
                      </p>
                    </div>
                  </div>
                  <div className="h-64 w-full">
                    <ResponsiveContainer width="100%" height="100%">
                      <AreaChart data={activityTrend}>
                        <defs>
                          <linearGradient id="resGrad" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor="#087F5B" stopOpacity={0.28} />
                            <stop offset="95%" stopColor="#087F5B" stopOpacity={0} />
                          </linearGradient>
                          <linearGradient id="colGrad" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor="#12B886" stopOpacity={0.25} />
                            <stop offset="95%" stopColor="#12B886" stopOpacity={0} />
                          </linearGradient>
                        </defs>
                        <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" vertical={false} />
                        <XAxis dataKey="day" tick={{ fontSize: 12, fill: '#64748B' }} />
                        <YAxis tick={{ fontSize: 12, fill: '#64748B' }} />
                        <Tooltip
                          contentStyle={{
                            borderRadius: '14px',
                            border: '1px solid #E2E8F0',
                            fontSize: '12px',
                          }}
                        />
                        <Area
                          type="monotone"
                          dataKey="reservations"
                          name="Reservations"
                          stroke="#087F5B"
                          strokeWidth={2.5}
                          fill="url(#resGrad)"
                        />
                        <Area
                          type="monotone"
                          dataKey="collections"
                          name="Collected"
                          stroke="#12B886"
                          strokeWidth={2}
                          fill="url(#colGrad)"
                        />
                      </AreaChart>
                    </ResponsiveContainer>
                  </div>
                </div>

                {/* Inventory Distribution Donut Chart */}
                <div className="lg:col-span-5 bg-white rounded-3xl p-5 sm:p-6 border border-slate-200/80 shadow-soft flex flex-col justify-between">
                  <div>
                    <h3 className="text-base font-bold text-[#101C2C]">Inventory Distribution</h3>
                    <p className="text-xs text-slate-500">Live breakdown by stock status</p>
                  </div>

                  <div className="h-52 w-full">
                    <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                        <Pie
                          data={stockDistribution}
                          dataKey="value"
                          nameKey="name"
                          cx="50%"
                          cy="50%"
                          innerRadius={52}
                          outerRadius={78}
                          paddingAngle={4}
                        >
                          {stockDistribution.map((entry) => (
                            <Cell key={entry.name} fill={entry.color} />
                          ))}
                        </Pie>
                        <Tooltip />
                      </PieChart>
                    </ResponsiveContainer>
                  </div>

                  <div className="grid grid-cols-3 gap-2 pt-2 border-t border-slate-100">
                    {stockDistribution.map((item) => (
                      <div key={item.name} className="text-center">
                        <div className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-slate-600">
                          <span
                            className="w-2 h-2 rounded-full"
                            style={{ backgroundColor: item.color }}
                          />
                          {item.name}
                        </div>
                        <p className="text-sm font-extrabold text-[#101C2C]">{item.value}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Stock Overview by Category + Low Stock & Expiry Cards */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                {/* Category Progress Bars */}
                <div className="lg:col-span-5 bg-white rounded-3xl p-5 sm:p-6 border border-slate-200/80 shadow-soft space-y-4">
                  <div>
                    <h3 className="text-base font-bold text-[#101C2C]">Stock Overview by Category</h3>
                    <p className="text-xs text-slate-500">Units stocked per therapeutic category</p>
                  </div>
                  <div className="space-y-3.5">
                    {categoryStock.map((c) => (
                      <div key={c.category} className="space-y-1">
                        <div className="flex items-center justify-between text-xs">
                          <span className="font-semibold text-[#101C2C]">{c.category}</span>
                          <span className="text-slate-500 font-medium">{c.totalQty} units</span>
                        </div>
                        <div className="h-2 rounded-full bg-slate-100 overflow-hidden">
                          <motion.div
                            initial={{ width: 0 }}
                            animate={{ width: `${c.percent}%` }}
                            transition={{ duration: 0.7 }}
                            className="h-full rounded-full bg-gradient-to-r from-[#087F5B] to-[#12B886]"
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Low Stock Warning Cards */}
                <div className="lg:col-span-7 bg-white rounded-3xl p-5 sm:p-6 border border-slate-200/80 shadow-soft space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="text-base font-bold text-[#101C2C]">Low-Stock Warnings</h3>
                      <p className="text-xs text-slate-500">Quick-restock items needing attention</p>
                    </div>
                    <button
                      onClick={() => setActiveSection('low-stock')}
                      className="text-xs font-semibold text-[#087F5B] hover:underline"
                    >
                      View all →
                    </button>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {lowStockList.map((med) => (
                      <div
                        key={med.id}
                        className="p-3.5 rounded-2xl bg-[#F7FAF9] border border-slate-200/80 flex items-center justify-between gap-2"
                      >
                        <div className="min-w-0">
                          <p className="text-sm font-bold text-[#101C2C] truncate">{med.name}</p>
                          <div className="flex items-center gap-2 mt-1">
                            <StatusBadge status={med.stockStatus} />
                            <span className="text-[11px] font-semibold text-slate-500">
                              {med.quantity} left
                            </span>
                          </div>
                        </div>
                        <button
                          onClick={() => adjustMedicineQuantity(med.id, 15)}
                          className="p-2 rounded-xl bg-[#087F5B] hover:bg-[#066649] text-white flex-shrink-0"
                          title="Quick add +15 units"
                        >
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Recent Activity & Expiry Alert Section */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                <div className="lg:col-span-7 bg-white rounded-3xl border border-slate-200/80 shadow-soft overflow-hidden">
                  <div className="px-5 py-4 border-b border-slate-100 flex items-center justify-between">
                    <h3 className="text-base font-bold text-[#101C2C]">Recent Activity</h3>
                    <button
                      onClick={() => setActiveSection('reservations')}
                      className="text-xs font-semibold text-[#087F5B] hover:underline"
                    >
                      Manage requests →
                    </button>
                  </div>
                  <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                      <thead>
                        <tr className="bg-[#F7FAF9] text-[11px] font-bold uppercase tracking-wider text-slate-500 border-b border-slate-200/80">
                          <th className="py-3 px-4">Ref</th>
                          <th className="py-3 px-4">Item</th>
                          <th className="py-3 px-4">Student</th>
                          <th className="py-3 px-4">Status</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100 text-xs">
                        {recentActivity.map((act) => (
                          <tr key={act.id} className="hover:bg-[#F7FAF9]/70">
                            <td className="py-3 px-4 font-bold text-[#101C2C]">
                              {act.id}
                              <span className="block text-[10px] font-medium text-slate-400">
                                {act.type}
                              </span>
                            </td>
                            <td className="py-3 px-4 font-semibold text-[#101C2C]">{act.title}</td>
                            <td className="py-3 px-4 text-slate-600">
                              {act.actor}
                              <span className="block text-[10px] text-slate-400">
                                {formatDateTime(act.time)}
                              </span>
                            </td>
                            <td className="py-3 px-4">
                              <StatusBadge status={act.status} />
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>

                {/* Expiry Alert Section */}
                <div className="lg:col-span-5 bg-white rounded-3xl p-5 sm:p-6 border border-slate-200/80 shadow-soft space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="text-base font-bold text-[#101C2C]">Expiry Alerts</h3>
                      <p className="text-xs text-slate-500">Upcoming batch expirations</p>
                    </div>
                    <button
                      onClick={() => setActiveSection('expiry')}
                      className="text-xs font-semibold text-[#087F5B] hover:underline"
                    >
                      View all →
                    </button>
                  </div>

                  <div className="space-y-3">
                    {expiryList.length === 0 ? (
                      <p className="text-xs text-slate-500">No upcoming expiry alerts.</p>
                    ) : (
                      expiryList.map((med) => (
                        <div
                          key={med.id}
                          className="p-3.5 rounded-2xl bg-amber-50/60 border border-amber-200/70 flex items-center justify-between gap-3"
                        >
                          <div>
                            <p className="text-sm font-bold text-[#101C2C]">{med.name}</p>
                            <p className="text-[11px] text-slate-600">
                              Batch {med.batchNumber} · {formatDate(med.expiryDate)}
                            </p>
                          </div>
                          <StatusBadge status={med.expiryInfo.status} />
                        </div>
                      ))
                    )}
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {activeSection === 'inventory' && <InventorySection />}
          {activeSection === 'reservations' && <ReservationsSection />}
          {activeSection === 'restocks' && <RestockRequestsSection />}
          {activeSection === 'low-stock' && <LowStockAlertsSection />}
          {activeSection === 'expiry' && <ExpiryAlertsSection />}
          {activeSection === 'reports' && <ReportsSection />}
          {activeSection === 'settings' && <SettingsSection />}
        </main>
      </div>
    </div>
  );
}

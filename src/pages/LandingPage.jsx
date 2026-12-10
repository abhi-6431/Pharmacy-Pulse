import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Activity,
  ArrowRight,
  BellRing,
  CalendarClock,
  CheckCircle2,
  ClipboardCheck,
  HeartPulse,
  LayoutDashboard,
  PackageCheck,
  Pill,
  Search,
  ShieldCheck,
  Sparkles,
  Stethoscope,
  TrendingUp,
  Users,
} from 'lucide-react';
import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';
import { HealthcareNotice } from '../components/HealthcareNotice';
import { AnimatedCounter } from '../components/AnimatedCounter';
import { StatusBadge } from '../components/StatusBadge';
import { usePharmacy } from '../context/PharmacyContext';

const fadeUp = {
  hidden: { opacity: 0, y: 26, scale: 0.97 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.55, delay: i * 0.09, ease: [0.22, 1, 0.36, 1] },
  }),
};

const FUNNY_QUIPS = [
  '💊 Paracetamol doing cardio before exam week!',
  '🏃‍♂️ Skip the dispensary queue — your hostel bed misses you!',
  '⚡ ORS on standby for 8 AM lecture survival!',
  '🩺 Vitamin C cheering up your campus immune system!',
];

export function LandingPage() {
  const { medicines, metrics, settings } = usePharmacy();
  const [quipIndex, setQuipIndex] = useState(0);

  useEffect(() => {
    const id = setInterval(() => {
      setQuipIndex((prev) => (prev + 1) % FUNNY_QUIPS.length);
    }, 3200);
    return () => clearInterval(id);
  }, []);

  const featuredMeds = medicines.slice(0, 3);

  const steps = [
    {
      step: '01',
      title: 'Search Medicine',
      description:
        'Browse campus dispensary stock by name, condition, or category to check indicative availability before walking to the counter.',
      icon: Search,
      accent: 'from-[#087F5B] to-[#12B886]',
      cardBg: 'card-tint-emerald border-[#A7F3D0]/70',
      badgeColor: 'text-[#087F5B]/20',
    },
    {
      step: '02',
      title: 'Reserve or Request Restock',
      description:
        'Submit a pickup reservation for available items or log a restock request when a medicine is currently out of stock.',
      icon: ClipboardCheck,
      accent: 'from-[#12B886] to-teal-400',
      cardBg: 'card-tint-teal border-teal-200/80',
      badgeColor: 'text-[#12B886]/20',
    },
    {
      step: '03',
      title: 'Track Pickup Status',
      description:
        'Follow live status updates from Requested to Ready for Pickup, and collect your verified item at the campus counter.',
      icon: PackageCheck,
      accent: 'from-[#101C2C] to-slate-700',
      cardBg: 'card-tint-sky border-sky-200/80',
      badgeColor: 'text-[#101C2C]/15',
    },
  ];

  const features = [
    {
      title: 'Indicative Stock Visibility',
      description:
        'Students can check Available, Low Stock, and Out of Stock items in seconds from dorms or lecture halls.',
      icon: Activity,
      tint: 'card-tint-emerald border-[#A7F3D0]/60',
      iconBg: 'bg-gradient-to-br from-[#087F5B] to-[#12B886] text-white',
    },
    {
      title: 'Smart Pickup Reservations',
      description:
        'Reserve required quantities with preferred pickup time slots to reduce counter queues and waiting time.',
      icon: CalendarClock,
      tint: 'card-tint-sky border-sky-200/70',
      iconBg: 'bg-gradient-to-br from-sky-600 to-cyan-500 text-white',
    },
    {
      title: 'Restock Request Queue',
      description:
        'Students can flag needed out-of-stock items while staff prioritize replenishment based on demand.',
      icon: BellRing,
      tint: 'card-tint-amber border-amber-200/70',
      iconBg: 'bg-gradient-to-br from-amber-500 to-orange-500 text-white',
    },
    {
      title: 'Automated Low-Stock Alerts',
      description:
        'Dynamic threshold monitoring highlights items running low so dispensary staff can reorder proactively.',
      icon: TrendingUp,
      tint: 'card-tint-rose border-rose-200/70',
      iconBg: 'bg-gradient-to-br from-rose-500 to-pink-500 text-white',
    },
    {
      title: 'Expiry Date Monitoring',
      description:
        'Track batch expiry dates with early-warning alerts to maintain safe and compliant campus inventory.',
      icon: ShieldCheck,
      tint: 'card-tint-teal border-teal-200/70',
      iconBg: 'bg-gradient-to-br from-teal-600 to-emerald-500 text-white',
    },
    {
      title: 'Analytics & Inventory Control',
      description:
        'Interactive Recharts visualizations, quick quantity adjustments, and full CRUD inventory management.',
      icon: LayoutDashboard,
      tint: 'card-tint-emerald border-[#A7F3D0]/60',
      iconBg: 'bg-gradient-to-br from-[#101C2C] to-slate-700 text-white',
    },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-[#F7FAF9]">
      <Navbar />

      {/* Hero Section */}
      <section className="relative overflow-hidden gradient-mesh pt-10 pb-16 sm:pt-14 sm:pb-24">
        {/* Big Animated Ambient Orbs */}
        <motion.div
          animate={{ x: [0, 36, 0], y: [0, -24, 0], scale: [1, 1.15, 1] }}
          transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }}
          className="pointer-events-none absolute -top-24 -right-24 w-[440px] h-[440px] rounded-full bg-[#12B886]/25 blur-3xl"
        />
        <motion.div
          animate={{ x: [0, -28, 0], y: [0, 28, 0], scale: [1, 1.14, 1] }}
          transition={{ duration: 11, repeat: Infinity, ease: 'easeInOut' }}
          className="pointer-events-none absolute -bottom-24 -left-24 w-[420px] h-[420px] rounded-full bg-[#087F5B]/20 blur-3xl"
        />

        {/* Animated Flying Super-Capsule Across Hero */}
        <motion.div
          aria-hidden="true"
          animate={{
            x: ['-12vw', '108vw'],
            y: [14, -22, 16, -18, 14],
            rotate: [8, 18, 4, 16, 8],
          }}
          transition={{ duration: 10, repeat: Infinity, ease: 'linear' }}
          className="pointer-events-none hidden md:flex items-center gap-2 absolute top-10 left-0 z-10"
        >
          <div className="flex flex-col gap-1 items-end">
            <span className="w-8 h-0.5 rounded-full bg-[#12B886]/70" />
            <span className="w-5 h-0.5 rounded-full bg-[#087F5B]/60" />
          </div>
          <div className="w-12 h-6 rounded-full bg-white shadow-lg border-2 border-[#12B886] flex overflow-hidden">
            <div className="w-1/2 h-full bg-gradient-to-br from-[#087F5B] to-[#12B886]" />
            <div className="w-1/2 h-full bg-white flex items-center justify-center">
              <span className="text-[9px] font-black text-[#101C2C]">^‿^</span>
            </div>
          </div>
        </motion.div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Hero Copy */}
            <div className="lg:col-span-6 space-y-6">
              <motion.div
                initial="hidden"
                animate="visible"
                variants={fadeUp}
                custom={0}
                className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#D3F9E7] text-[#087F5B] text-xs font-bold border border-[#12B886]/35 shadow-sm"
              >
                <Sparkles className="w-3.5 h-3.5 animate-spin" style={{ animationDuration: '5s' }} />
                <span>{settings.campusName} · Smart Dispensary</span>
              </motion.div>

              <motion.h1
                initial="hidden"
                animate="visible"
                variants={fadeUp}
                custom={1}
                className="text-4xl sm:text-5xl lg:text-[54px] font-extrabold tracking-tight text-[#101C2C] leading-[1.08]"
              >
                Your Campus Pharmacy,{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#087F5B] via-[#12B886] to-teal-500">
                  Just a Click Away.
                </span>
              </motion.h1>

              <motion.p
                initial="hidden"
                animate="visible"
                variants={fadeUp}
                custom={2}
                className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-xl"
              >
                Check indicative campus medicine availability, reserve items for counter pickup,
                submit restock requests, and empower pharmacy staff with streamlined inventory,
                low-stock, and expiry management.
              </motion.p>

              {/* Rotating Funny Campus Quip Pill */}
              <motion.div
                initial="hidden"
                animate="visible"
                variants={fadeUp}
                custom={2.5}
                className="inline-flex items-center gap-2.5 px-4 py-2 rounded-2xl bg-white/90 border border-[#A7F3D0] shadow-soft max-w-full"
              >
                <span className="w-2.5 h-2.5 rounded-full bg-[#12B886] animate-ping flex-shrink-0" />
                <div className="h-5 overflow-hidden">
                  <AnimatePresence mode="wait">
                    <motion.p
                      key={quipIndex}
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -12 }}
                      transition={{ duration: 0.3 }}
                      className="text-xs font-bold text-[#101C2C] truncate"
                    >
                      {FUNNY_QUIPS[quipIndex]}
                    </motion.p>
                  </AnimatePresence>
                </div>
              </motion.div>

              <motion.div
                initial="hidden"
                animate="visible"
                variants={fadeUp}
                custom={3}
                className="flex flex-wrap items-center gap-3.5 pt-1"
              >
                <Link
                  to="/student"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-2xl bg-gradient-to-r from-[#087F5B] to-[#12B886] hover:from-[#066649] hover:to-[#087F5B] text-white font-semibold text-sm shadow-lg shadow-[#087F5B]/30 hover:-translate-y-0.5 active:scale-[0.98] transition-all"
                >
                  Explore Medicines
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  to="/staff"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-2xl bg-white hover:bg-[#D3F9E7]/35 text-[#101C2C] font-semibold text-sm border border-slate-200/90 shadow-soft hover:-translate-y-0.5 active:scale-[0.98] transition-all"
                >
                  <LayoutDashboard className="w-4 h-4 text-[#087F5B]" />
                  Staff Dashboard
                </Link>
              </motion.div>

              <motion.div
                initial="hidden"
                animate="visible"
                variants={fadeUp}
                custom={4}
                className="pt-1"
              >
                <HealthcareNotice compact />
              </motion.div>
            </div>

            {/* Hero Right Visual Card with Rotating Halo & Floating Orbit Badges */}
            <div className="lg:col-span-6 relative">
              {/* Animated Emerald Halo Glow Behind Card */}
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 18, repeat: Infinity, ease: 'linear' }}
                className="pointer-events-none absolute -inset-3 rounded-[34px] bg-gradient-to-r from-[#12B886]/30 via-transparent to-[#087F5B]/30 blur-xl"
              />

              {/* Floating Healthcare Pill Badge (Top Right) */}
              <motion.div
                animate={{ y: [0, -10, 0], rotate: [0, 3, 0] }}
                transition={{ duration: 3.8, repeat: Infinity, ease: 'easeInOut' }}
                className="hidden sm:flex absolute -top-5 -right-3 z-30 items-center gap-2.5 px-3.5 py-2 rounded-2xl bg-white shadow-elevated border border-[#A7F3D0]"
              >
                <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-[#087F5B] to-[#12B886] text-white flex items-center justify-center">
                  <HeartPulse className="w-4 h-4 animate-pulse" />
                </div>
                <div>
                  <p className="text-[11px] font-extrabold text-[#101C2C]">Live Stock Sync</p>
                  <p className="text-[10px] text-[#087F5B] font-semibold">LPU Gate Dispensary</p>
                </div>
              </motion.div>

              {/* Floating Stethoscope Badge (Bottom Left) */}
              <motion.div
                animate={{ y: [0, 9, 0], rotate: [0, -3, 0] }}
                transition={{ duration: 4.4, repeat: Infinity, ease: 'easeInOut' }}
                className="hidden sm:flex absolute -bottom-5 -left-4 z-30 items-center gap-2.5 px-3.5 py-2 rounded-2xl bg-[#101C2C] text-white shadow-elevated border border-white/15"
              >
                <div className="w-8 h-8 rounded-xl bg-[#12B886]/25 text-[#D3F9E7] flex items-center justify-center">
                  <Stethoscope className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-[11px] font-bold text-white">Staff Verified</p>
                  <p className="text-[10px] text-[#D3F9E7]">Counter Pickup Ready</p>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, scale: 0.92, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
                className="relative z-20 rounded-3xl bg-gradient-to-br from-[#101C2C] via-[#13293D] to-[#064E3B] p-6 sm:p-7 shadow-elevated border border-white/15 text-white overflow-hidden"
              >
                {/* Decorative grid */}
                <div
                  className="absolute inset-0 opacity-20 pointer-events-none"
                  style={{
                    backgroundImage:
                      'radial-gradient(circle at 1px 1px, rgba(211,249,231,0.45) 1px, transparent 0)',
                    backgroundSize: '22px 22px',
                  }}
                />

                <div className="relative z-10 space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2.5">
                      <motion.div
                        animate={{ scale: [1, 1.08, 1] }}
                        transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
                        className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#12B886] to-[#087F5B] flex items-center justify-center text-white shadow-md"
                      >
                        <Pill className="w-5 h-5" />
                      </motion.div>
                      <div>
                        <p className="text-xs font-bold text-[#D3F9E7]">
                          Campus Dispensary Snapshot
                        </p>
                        <p className="text-[11px] text-slate-300">Illustrative Prototype Feed</p>
                      </div>
                    </div>
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#12B886]/20 border border-[#12B886]/40 text-[11px] font-semibold text-[#D3F9E7]">
                      <span className="w-2 h-2 rounded-full bg-[#12B886] animate-ping" />
                      {metrics.totalMedicines} Items Tracked
                    </span>
                  </div>

                  {/* Animated ECG Pulse Line + Flying Capsule Express */}
                  <div className="rounded-2xl bg-white/5 border border-white/10 px-4 py-2.5 space-y-2 overflow-hidden">
                    <div className="flex items-center justify-between gap-3">
                      <span className="text-[11px] font-semibold text-[#D3F9E7] whitespace-nowrap">
                        Pulse Monitor
                      </span>
                      <svg viewBox="0 0 260 34" fill="none" className="w-full h-7">
                        <motion.path
                          d="M0 17 H70 L84 6 L98 29 L112 9 L124 22 L134 17 H260"
                          stroke="#12B886"
                          strokeWidth="2.5"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          initial={{ pathLength: 0, opacity: 0.3 }}
                          animate={{ pathLength: [0, 1, 1], opacity: [0.3, 1, 0.3] }}
                          transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
                        />
                      </svg>
                      <span className="text-[10px] font-bold text-emerald-300 whitespace-nowrap">
                        ACTIVE
                      </span>
                    </div>

                    {/* Funny Flying Medicine Express Track */}
                    <div className="relative h-8 rounded-xl bg-black/25 border border-white/10 overflow-hidden flex items-center px-3">
                      <span className="text-[10px] text-slate-300 font-semibold z-10">
                        Dispensary 🏥
                      </span>
                      <motion.div
                        animate={{ x: ['-10%', '110%'], y: [0, -3, 1, -2, 0] }}
                        transition={{ duration: 3.1, repeat: Infinity, ease: 'easeInOut' }}
                        className="absolute left-16 flex items-center gap-1.5"
                      >
                        <span className="text-[10px] text-[#D3F9E7] font-semibold">💨</span>
                        <div className="w-8 h-4 rounded-full bg-white shadow-sm flex overflow-hidden rotate-[-10deg] ring-1 ring-[#12B886]/60">
                          <div className="w-1/2 h-full bg-[#12B886]" />
                          <div className="w-1/2 h-full bg-white flex items-center justify-center">
                            <span className="text-[7px] font-black text-[#101C2C]">^‿^</span>
                          </div>
                        </div>
                        <span className="text-[10px] font-bold text-[#D3F9E7] whitespace-nowrap">
                          Zooming to Counter!
                        </span>
                      </motion.div>
                      <span className="ml-auto text-[10px] text-slate-300 font-semibold z-10">
                        🎒 Student
                      </span>
                    </div>
                  </div>

                  {/* Floating Medicine Availability Cards */}
                  <div className="space-y-2.5">
                    {featuredMeds.map((med, idx) => (
                      <motion.div
                        key={med.id}
                        initial={{ opacity: 0, x: 22 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.25 + idx * 0.12, duration: 0.45 }}
                        whileHover={{ y: -3, scale: 1.015 }}
                        className="rounded-2xl bg-gradient-to-r from-white to-[#F7FAF9] text-[#101C2C] p-3.5 shadow-lg flex items-center justify-between gap-3 border border-white/80"
                      >
                        <div className="flex items-center gap-3 min-w-0">
                          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#D3F9E7] to-[#A7F3D0] text-[#087F5B] flex items-center justify-center flex-shrink-0 font-extrabold text-sm shadow-inner">
                            {med.name.slice(0, 2).toUpperCase()}
                          </div>
                          <div className="min-w-0">
                            <p className="text-sm font-bold truncate">{med.name}</p>
                            <p className="text-xs text-slate-500 truncate">
                              {med.category} · {med.quantity} {med.unit}s
                            </p>
                          </div>
                        </div>
                        <StatusBadge status={med.stockStatus} />
                      </motion.div>
                    ))}
                  </div>

                  {/* Mini Pickup Tracker Bar */}
                  <motion.div
                    animate={{ y: [0, -4, 0] }}
                    transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                    className="rounded-2xl bg-gradient-to-r from-[#12B886]/25 to-white/10 border border-[#12B886]/35 p-3.5 flex items-center justify-between gap-3"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-lg bg-[#12B886] text-white flex items-center justify-center shadow-sm">
                        <CheckCircle2 className="w-4 h-4" />
                      </div>
                      <div>
                        <p className="text-xs font-semibold text-white">
                          Reservation #RES-1042 Ready
                        </p>
                        <p className="text-[11px] text-[#D3F9E7]/90">
                          Paracetamol · Verify ID at Counter
                        </p>
                      </div>
                    </div>
                    <Link
                      to="/student"
                      className="text-xs font-bold text-[#D3F9E7] hover:text-white hover:underline flex-shrink-0"
                    >
                      View →
                    </Link>
                  </motion.div>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* Animated Statistics Section */}
      <section className="py-10 bg-white border-y border-slate-200/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-5">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              whileHover={{ y: -4, scale: 1.02 }}
              className="p-5 rounded-2xl card-tint-emerald border border-[#A7F3D0]/70 shadow-soft"
            >
              <p className="text-xs font-bold uppercase tracking-wider text-[#087F5B]">
                Medicines Cataloged
              </p>
              <p className="text-3xl font-extrabold text-[#101C2C] mt-1">
                <AnimatedCounter value={metrics.totalMedicines} suffix="+" />
              </p>
              <div className="h-1.5 w-full rounded-full bg-[#D3F9E7] mt-3 overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  whileInView={{ width: '88%' }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.9 }}
                  className="h-full rounded-full bg-gradient-to-r from-[#087F5B] to-[#12B886]"
                />
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.08 }}
              whileHover={{ y: -4, scale: 1.02 }}
              className="p-5 rounded-2xl card-tint-teal border border-teal-200/80 shadow-soft"
            >
              <p className="text-xs font-bold uppercase tracking-wider text-teal-700">
                Available Items
              </p>
              <p className="text-3xl font-extrabold text-[#087F5B] mt-1">
                <AnimatedCounter value={metrics.availableCount} />
              </p>
              <div className="h-1.5 w-full rounded-full bg-teal-100 mt-3 overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  whileInView={{ width: '74%' }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.9, delay: 0.1 }}
                  className="h-full rounded-full bg-gradient-to-r from-teal-500 to-emerald-400"
                />
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.16 }}
              whileHover={{ y: -4, scale: 1.02 }}
              className="p-5 rounded-2xl card-tint-sky border border-sky-200/80 shadow-soft"
            >
              <p className="text-xs font-bold uppercase tracking-wider text-sky-700">
                Active Reservations
              </p>
              <p className="text-3xl font-extrabold text-[#101C2C] mt-1">
                <AnimatedCounter value={metrics.pendingReservationsCount} />
              </p>
              <div className="h-1.5 w-full rounded-full bg-sky-100 mt-3 overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  whileInView={{ width: '65%' }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.9, delay: 0.2 }}
                  className="h-full rounded-full bg-gradient-to-r from-sky-500 to-cyan-400"
                />
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.24 }}
              whileHover={{ y: -4, scale: 1.02 }}
              className="p-5 rounded-2xl card-tint-amber border border-amber-200/80 shadow-soft"
            >
              <p className="text-xs font-bold uppercase tracking-wider text-amber-700">
                Stock &amp; Expiry Alerts
              </p>
              <p className="text-3xl font-extrabold text-amber-600 mt-1">
                <AnimatedCounter
                  value={metrics.lowStockCount + metrics.outOfStockCount + metrics.expiringSoonCount}
                />
              </p>
              <div className="h-1.5 w-full rounded-full bg-amber-100 mt-3 overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  whileInView={{ width: '58%' }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.9, delay: 0.3 }}
                  className="h-full rounded-full bg-gradient-to-r from-amber-500 to-orange-400"
                />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section id="how-it-works" className="py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="inline-block px-3.5 py-1 rounded-full bg-[#D3F9E7] text-[#087F5B] text-xs font-bold mb-3 border border-[#12B886]/25">
              HOW IT WORKS
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#101C2C] tracking-tight">
              Three simple steps from search to pickup
            </h2>
            <p className="text-slate-600 mt-3 text-sm sm:text-base">
              Eliminate unnecessary trips to the campus dispensary when stock is low, and streamline
              counter handoffs.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {steps.map((item, idx) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={item.step}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, margin: '-40px' }}
                  variants={fadeUp}
                  custom={idx}
                  whileHover={{ y: -6, scale: 1.015 }}
                  className={`${item.cardBg} rounded-3xl p-7 border shadow-soft hover:shadow-elevated transition-all relative overflow-hidden`}
                >
                  <div className="flex items-center justify-between mb-5">
                    <motion.div
                      whileHover={{ rotate: [0, -8, 8, 0] }}
                      transition={{ duration: 0.4 }}
                      className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${item.accent} text-white flex items-center justify-center shadow-md`}
                    >
                      <Icon className="w-6 h-6" />
                    </motion.div>
                    <span className={`text-4xl font-extrabold ${item.badgeColor}`}>
                      {item.step}
                    </span>
                  </div>
                  <h3 className="text-lg font-bold text-[#101C2C] mb-2">{item.title}</h3>
                  <p className="text-sm text-slate-600 leading-relaxed">{item.description}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Key Features */}
      <section className="py-16 bg-white border-y border-slate-200/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <span className="inline-block px-3.5 py-1 rounded-full bg-[#D3F9E7] text-[#087F5B] text-xs font-bold mb-3 border border-[#12B886]/25">
                KEY CAPABILITIES
              </span>
              <h2 className="text-3xl font-extrabold text-[#101C2C] tracking-tight">
                Built for campus speed &amp; clarity
              </h2>
            </div>
            <Link
              to="/student"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#087F5B] hover:text-[#066649]"
            >
              Try the Student Portal <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feat, idx) => {
              const Icon = feat.icon;
              return (
                <motion.div
                  key={feat.title}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, margin: '-30px' }}
                  variants={fadeUp}
                  custom={idx * 0.5}
                  whileHover={{ y: -5, scale: 1.015 }}
                  className={`p-6 rounded-2xl ${feat.tint} border hover:shadow-elevated transition-all`}
                >
                  <motion.div
                    whileHover={{ rotate: 8, scale: 1.08 }}
                    className={`w-11 h-11 rounded-xl ${feat.iconBg} flex items-center justify-center mb-4 shadow-sm`}
                  >
                    <Icon className="w-5 h-5" />
                  </motion.div>
                  <h3 className="text-base font-bold text-[#101C2C] mb-1.5">{feat.title}</h3>
                  <p className="text-sm text-slate-600 leading-relaxed">{feat.description}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Student & Staff Benefits */}
      <section id="about" className="py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <motion.div
              whileHover={{ y: -4 }}
              className="rounded-3xl card-tint-emerald p-8 border border-[#A7F3D0]/80 shadow-soft flex flex-col justify-between"
            >
              <div>
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#087F5B] text-white text-xs font-bold mb-4 shadow-sm">
                  <Users className="w-3.5 h-3.5" />
                  FOR STUDENTS
                </div>
                <h3 className="text-2xl font-extrabold text-[#101C2C] mb-3">
                  Zero guesswork before visiting the dispensary
                </h3>
                <ul className="space-y-3 text-sm text-slate-700 mt-5">
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-[#087F5B] mt-0.5 flex-shrink-0" />
                    Search medicines by category or condition and check indicative stock status.
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-[#087F5B] mt-0.5 flex-shrink-0" />
                    Reserve available items with preferred counter pickup windows.
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-[#087F5B] mt-0.5 flex-shrink-0" />
                    Submit restock requests for out-of-stock items and track review status.
                  </li>
                </ul>
              </div>
              <div className="mt-7">
                <Link
                  to="/student"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#087F5B] to-[#12B886] hover:from-[#066649] hover:to-[#087F5B] text-white text-sm font-semibold shadow-md transition-all"
                >
                  Open Student Dashboard <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </motion.div>

            <motion.div
              whileHover={{ y: -4 }}
              className="rounded-3xl bg-gradient-to-br from-[#101C2C] via-[#15263B] to-[#064E3B] text-white p-8 shadow-elevated flex flex-col justify-between"
            >
              <div>
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#12B886]/25 border border-[#12B886]/40 text-[#D3F9E7] text-xs font-bold mb-4">
                  <ShieldCheck className="w-3.5 h-3.5" />
                  FOR PHARMACY STAFF
                </div>
                <h3 className="text-2xl font-extrabold text-white mb-3">
                  Complete operational clarity in one command center
                </h3>
                <ul className="space-y-3 text-sm text-slate-200 mt-5">
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-[#12B886] mt-0.5 flex-shrink-0" />
                    Add, edit, delete, and adjust medicine stock quantities in real time.
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-[#12B886] mt-0.5 flex-shrink-0" />
                    Approve reservations, mark Ready for Pickup, and review restock requests.
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-[#12B886] mt-0.5 flex-shrink-0" />
                    Automatic Low-Stock &amp; Expiry Alerts with interactive Recharts analytics.
                  </li>
                </ul>
              </div>
              <div className="mt-7">
                <Link
                  to="/staff"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#12B886] hover:bg-[#087F5B] text-white text-sm font-semibold shadow-md transition-all"
                >
                  Open Staff Admin Dashboard <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}

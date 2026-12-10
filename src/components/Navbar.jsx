import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { LayoutDashboard, Menu, ShieldCheck, UserCircle2, X } from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { NotificationBell } from './NotificationBell';
import { usePharmacy } from '../context/PharmacyContext';

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const { user } = usePharmacy();

  const navItems = [
    { label: 'Home', to: '/' },
    { label: 'Medicines', to: '/student' },
    { label: 'How It Works', to: '/#how-it-works' },
    { label: 'About', to: '/#about' },
    { label: 'Login', to: '/login' },
  ];

  const handleNavClick = (to) => {
    setMobileOpen(false);
    if (to.startsWith('/#')) {
      const id = to.replace('/#', '');
      if (location.pathname !== '/') {
        navigate('/');
        setTimeout(() => {
          document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
        }, 120);
      } else {
        document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
      }
      return;
    }
    navigate(to);
  };

  return (
    <header className="sticky top-0 z-40 w-full glass-card border-b border-slate-200/70">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        <Link to="/" className="focus:outline-none">
          <BrandLogo />
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-1">
          {navItems.map((item) => {
            const isActive =
              item.to === location.pathname ||
              (item.to === '/student' && location.pathname === '/student');
            return (
              <button
                key={item.label}
                onClick={() => handleNavClick(item.to)}
                className={`px-3.5 py-2 rounded-xl text-sm font-medium whitespace-nowrap transition-all ${
                  isActive
                    ? 'bg-[#D3F9E7]/80 text-[#087F5B] font-semibold'
                    : 'text-slate-600 hover:text-[#101C2C] hover:bg-slate-100/80'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Right Actions */}
        <div className="hidden lg:flex items-center gap-2.5 flex-shrink-0">
          <NotificationBell />
          <Link
            to="/student"
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold whitespace-nowrap border border-slate-200 bg-white text-[#101C2C] hover:border-[#087F5B]/40 hover:bg-[#F7FAF9] transition-all"
          >
            <UserCircle2 className="w-4 h-4 text-[#087F5B]" />
            Student Portal
          </Link>
          <Link
            to="/staff"
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold whitespace-nowrap bg-[#087F5B] hover:bg-[#066649] text-white shadow-sm shadow-[#087F5B]/25 transition-all"
          >
            <LayoutDashboard className="w-4 h-4" />
            Staff Dashboard
          </Link>
        </div>

        {/* Mobile menu trigger */}
        <div className="flex lg:hidden items-center gap-2">
          <NotificationBell />
          <button
            onClick={() => setMobileOpen((prev) => !prev)}
            className="p-2 rounded-xl border border-slate-200 bg-white text-slate-700"
            aria-label="Toggle navigation menu"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden border-t border-slate-200/80 bg-white/95 backdrop-blur-md overflow-hidden"
          >
            <div className="px-4 py-4 space-y-1.5">
              {navItems.map((item) => (
                <button
                  key={item.label}
                  onClick={() => handleNavClick(item.to)}
                  className="w-full text-left px-3.5 py-2.5 rounded-xl text-sm font-medium text-slate-700 hover:bg-[#D3F9E7]/50 hover:text-[#087F5B] transition-colors"
                >
                  {item.label}
                </button>
              ))}
              <div className="pt-3 border-t border-slate-100 grid grid-cols-2 gap-2">
                <Link
                  to="/student"
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl text-xs font-semibold border border-slate-200 bg-[#F7FAF9] text-[#101C2C]"
                >
                  <UserCircle2 className="w-4 h-4 text-[#087F5B]" />
                  Student
                </Link>
                <Link
                  to="/staff"
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl text-xs font-semibold bg-[#087F5B] text-white"
                >
                  <ShieldCheck className="w-4 h-4" />
                  Staff Admin
                </Link>
              </div>
              <p className="text-[11px] text-slate-400 pt-2 px-1">
                Active session: <span className="font-semibold text-slate-600">{user.name}</span> ({user.role})
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

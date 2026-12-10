import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { AlertTriangle, Bell, CheckCheck, CheckCircle2, Info } from 'lucide-react';
import { usePharmacy } from '../context/PharmacyContext';

export function NotificationBell() {
  const { notifications, markAllNotificationsRead } = usePharmacy();
  const [open, setOpen] = useState(false);
  const containerRef = useRef(null);

  const unreadCount = notifications.filter((n) => !n.read).length;

  useEffect(() => {
    function handleOutside(e) {
      if (containerRef.current && !containerRef.current.contains(e.target)) {
        setOpen(false);
      }
    }
    document.addEventListener('mousedown', handleOutside);
    return () => document.removeEventListener('mousedown', handleOutside);
  }, []);

  return (
    <div className="relative" ref={containerRef}>
      <button
        onClick={() => setOpen((prev) => !prev)}
        className="relative p-2 rounded-xl bg-white/80 hover:bg-[#D3F9E7]/60 border border-slate-200/80 text-slate-700 hover:text-[#087F5B] transition-all"
        aria-label="Open notifications"
      >
        <Bell className="w-4 h-4" />
        {unreadCount > 0 && (
          <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-[#12B886] text-white text-[10px] font-bold flex items-center justify-center ring-2 ring-white">
            {unreadCount > 9 ? '9+' : unreadCount}
          </span>
        )}
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 8, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.96 }}
            transition={{ duration: 0.18 }}
            className="absolute right-0 mt-2 w-80 sm:w-96 bg-white rounded-2xl shadow-elevated border border-slate-200/80 overflow-hidden z-50"
          >
            <div className="px-4 py-3 border-b border-slate-100 flex items-center justify-between bg-[#F7FAF9]">
              <div>
                <h3 className="text-sm font-bold text-[#101C2C]">Notifications</h3>
                <p className="text-[11px] text-slate-500">
                  {unreadCount > 0 ? `${unreadCount} unread updates` : 'All caught up'}
                </p>
              </div>
              {unreadCount > 0 && (
                <button
                  onClick={markAllNotificationsRead}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-[#087F5B] hover:text-[#066649] px-2 py-1 rounded-lg hover:bg-[#D3F9E7]/60 transition-colors"
                >
                  <CheckCheck className="w-3.5 h-3.5" />
                  Mark all read
                </button>
              )}
            </div>

            <div className="max-h-80 overflow-y-auto divide-y divide-slate-100">
              {notifications.length === 0 ? (
                <div className="p-6 text-center text-sm text-slate-500">No notifications yet.</div>
              ) : (
                notifications.map((n) => {
                  const Icon =
                    n.type === 'warning' || n.type === 'alert'
                      ? AlertTriangle
                      : n.type === 'success'
                      ? CheckCircle2
                      : Info;
                  const iconColor =
                    n.type === 'warning' || n.type === 'alert'
                      ? 'text-amber-600 bg-amber-50'
                      : n.type === 'success'
                      ? 'text-[#087F5B] bg-[#D3F9E7]'
                      : 'text-sky-600 bg-sky-50';

                  return (
                    <div
                      key={n.id}
                      className={`px-4 py-3 flex items-start gap-3 transition-colors ${
                        n.read ? 'bg-white' : 'bg-[#F7FAF9]'
                      }`}
                    >
                      <div
                        className={`w-8 h-8 rounded-xl flex items-center justify-center flex-shrink-0 ${iconColor}`}
                      >
                        <Icon className="w-4 h-4" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between gap-2">
                          <p className="text-xs font-bold text-[#101C2C] truncate">{n.title}</p>
                          <span className="text-[10px] text-slate-400 flex-shrink-0">{n.time}</span>
                        </div>
                        <p className="text-xs text-slate-600 mt-0.5 leading-relaxed">{n.message}</p>
                      </div>
                    </div>
                  );
                })
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

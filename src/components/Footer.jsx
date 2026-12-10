import React from 'react';
import { Link } from 'react-router-dom';
import { Clock, MapPin, ShieldAlert } from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { usePharmacy } from '../context/PharmacyContext';

export function Footer() {
  const { settings } = usePharmacy();

  return (
    <footer className="bg-[#101C2C] text-slate-300 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 pb-10 border-b border-slate-800/80">
          <div className="md:col-span-2 space-y-4">
            <BrandLogo dark size="md" />
            <p className="text-sm text-slate-400 max-w-md leading-relaxed">
              Smart Campus Pharmacy Availability &amp; Inventory Management System designed to
              streamline campus medicine visibility, pickup reservations, and dispensary stock
              workflows.
            </p>
            <div className="flex flex-wrap gap-4 text-xs text-slate-400 pt-1">
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-[#12B886]" />
                {settings.campusName}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5 text-[#12B886]" />
                {settings.pharmacyHours}
              </span>
            </div>
          </div>

          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-white mb-3">
              Platform
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link to="/" className="hover:text-[#12B886] transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/student" className="hover:text-[#12B886] transition-colors">
                  Student Dashboard
                </Link>
              </li>
              <li>
                <Link to="/staff" className="hover:text-[#12B886] transition-colors">
                  Staff Admin Dashboard
                </Link>
              </li>
              <li>
                <Link to="/login" className="hover:text-[#12B886] transition-colors">
                  Role Login / Demo Switcher
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-white mb-3">
              Workflows
            </h4>
            <ul className="space-y-2.5 text-sm text-slate-400">
              <li>Indicative Stock Lookup</li>
              <li>Pickup Reservations</li>
              <li>Restock Requests</li>
              <li>Low-Stock &amp; Expiry Alerts</li>
            </ul>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex items-start gap-2.5 text-xs text-slate-400 max-w-3xl">
            <ShieldAlert className="w-4 h-4 text-[#12B886] flex-shrink-0 mt-0.5" />
            <p>
              Availability information is illustrative and must be verified by pharmacy staff.
              Pharmacy Pulse does not provide medical advice, diagnosis, dosage guidance, or
              medicine recommendations.
            </p>
          </div>
          <p className="text-xs text-slate-500 flex-shrink-0">
            © {new Date().getFullYear()} Pharmacy Pulse · Academic Prototype
          </p>
        </div>
      </div>
    </footer>
  );
}

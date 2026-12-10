import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, GraduationCap, ShieldCheck } from 'lucide-react';
import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';
import { HealthcareNotice } from '../components/HealthcareNotice';
import { usePharmacy } from '../context/PharmacyContext';

export function LoginPage() {
  const { user, loginAs } = usePharmacy();
  const navigate = useNavigate();

  const [role, setRole] = useState(user.role || 'student');
  const [name, setName] = useState(
    user.role === 'staff' ? 'Dr. Meera Krishnan' : 'Abhinav Singh'
  );
  const [identifier, setIdentifier] = useState(
    user.role === 'staff' ? 'STAFF-PHARM-01' : 'NGU-2024-1048'
  );
  const [email, setEmail] = useState(
    user.role === 'staff' ? 'pharmacy.staff@campus.edu' : 'abhinav.singh@campus.edu'
  );
  const [error, setError] = useState('');

  const handleRoleSelect = (nextRole) => {
    setRole(nextRole);
    setError('');
    if (nextRole === 'staff') {
      setName('Dr. Meera Krishnan');
      setIdentifier('STAFF-PHARM-01');
      setEmail('pharmacy.staff@campus.edu');
    } else {
      setName('Abhinav Singh');
      setIdentifier('NGU-2024-1048');
      setEmail('abhinav.singh@campus.edu');
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim() || !identifier.trim() || !email.trim()) {
      setError('Please fill in all fields to continue.');
      return;
    }
    loginAs(role, {
      name: name.trim(),
      studentId: identifier.trim(),
      staffId: identifier.trim(),
      email: email.trim(),
    });
    navigate(role === 'staff' ? '/staff' : '/student');
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F7FAF9]">
      <Navbar />

      <main className="flex-1 flex items-center justify-center px-4 py-12 gradient-mesh">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="w-full max-w-lg bg-white rounded-3xl shadow-elevated border border-slate-200/80 p-7 sm:p-9"
        >
          <div className="mb-6">
            <span className="inline-block px-3 py-1 rounded-full bg-[#D3F9E7] text-[#087F5B] text-xs font-bold mb-2">
              DEMO PORTAL ACCESS
            </span>
            <h1 className="text-2xl font-extrabold text-[#101C2C]">Sign in to Pharmacy Pulse</h1>
            <p className="text-sm text-slate-500 mt-1">
              Switch between Student and Pharmacy Staff roles for prototype demonstration.
            </p>
          </div>

          {/* Role Toggle */}
          <div className="grid grid-cols-2 gap-3 mb-6">
            <button
              type="button"
              onClick={() => handleRoleSelect('student')}
              className={`p-3.5 rounded-2xl border text-left transition-all flex items-center gap-3 ${
                role === 'student'
                  ? 'border-[#087F5B] bg-[#D3F9E7]/40 ring-2 ring-[#087F5B]/15'
                  : 'border-slate-200 hover:border-slate-300 bg-white'
              }`}
            >
              <div
                className={`w-9 h-9 rounded-xl flex items-center justify-center ${
                  role === 'student'
                    ? 'bg-[#087F5B] text-white'
                    : 'bg-slate-100 text-slate-600'
                }`}
              >
                <GraduationCap className="w-5 h-5" />
              </div>
              <div>
                <p className="text-sm font-bold text-[#101C2C]">Student</p>
                <p className="text-[11px] text-slate-500">Search &amp; Reserve</p>
              </div>
            </button>

            <button
              type="button"
              onClick={() => handleRoleSelect('staff')}
              className={`p-3.5 rounded-2xl border text-left transition-all flex items-center gap-3 ${
                role === 'staff'
                  ? 'border-[#087F5B] bg-[#D3F9E7]/40 ring-2 ring-[#087F5B]/15'
                  : 'border-slate-200 hover:border-slate-300 bg-white'
              }`}
            >
              <div
                className={`w-9 h-9 rounded-xl flex items-center justify-center ${
                  role === 'staff'
                    ? 'bg-[#087F5B] text-white'
                    : 'bg-slate-100 text-slate-600'
                }`}
              >
                <ShieldCheck className="w-5 h-5" />
              </div>
              <div>
                <p className="text-sm font-bold text-[#101C2C]">Pharmacy Staff</p>
                <p className="text-[11px] text-slate-500">Admin &amp; Inventory</p>
              </div>
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                Full Name
              </label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#12B886]/30 focus:border-[#087F5B]"
                placeholder="Enter full name"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                  {role === 'staff' ? 'Staff ID' : 'Campus Student ID'}
                </label>
                <input
                  type="text"
                  value={identifier}
                  onChange={(e) => setIdentifier(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#12B886]/30 focus:border-[#087F5B]"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                  Campus Email
                </label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#12B886]/30 focus:border-[#087F5B]"
                />
              </div>
            </div>

            {error && (
              <p className="text-xs font-medium text-rose-600 bg-rose-50 px-3 py-2 rounded-xl border border-rose-200">
                {error}
              </p>
            )}

            <button
              type="submit"
              className="w-full py-3 rounded-xl bg-[#087F5B] hover:bg-[#066649] text-white font-semibold text-sm shadow-md shadow-[#087F5B]/20 inline-flex items-center justify-center gap-2 transition-all"
            >
              Continue to {role === 'staff' ? 'Staff Admin Dashboard' : 'Student Dashboard'}
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>

          <div className="mt-6">
            <HealthcareNotice compact />
          </div>
        </motion.div>
      </main>

      <Footer />
    </div>
  );
}

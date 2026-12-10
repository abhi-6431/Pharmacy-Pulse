import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import initialMockData from '../data/mockData.json';
import { getExpiryInfo, getStockStatus } from '../utils/inventoryUtils';

const STORAGE_KEY = 'pharmacy_pulse_demo_state_v5';

const DEFAULT_USER = {
  role: 'student',
  name: 'Abhinav Singh',
  studentId: 'NGU-2024-1048',
  email: 'abhinav.singh@campus.edu',
};

function loadInitialState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed && Array.isArray(parsed.medicines)) {
        return parsed;
      }
    }
  } catch {
    // Fallback to mockData if localStorage is unavailable or corrupted
  }
  return {
    settings: initialMockData.settings,
    medicines: initialMockData.medicines,
    reservations: initialMockData.reservations,
    restockRequests: initialMockData.restockRequests,
    activityTrend: initialMockData.activityTrend,
    user: DEFAULT_USER,
    notifications: [
      {
        id: 'notif-1',
        title: 'Pickup Ready: Paracetamol',
        message: 'Reservation RES-1042 is ready for counter pickup.',
        type: 'success',
        time: '15m ago',
        read: false,
      },
      {
        id: 'notif-2',
        title: 'Low Stock Alert: Cetirizine',
        message: 'Only 9 strips remaining in Rack B-04.',
        type: 'warning',
        time: '42m ago',
        read: false,
      },
      {
        id: 'notif-3',
        title: 'Expiry Notice: Vitamin C',
        message: 'Batch PP-VTC-209 expires within 30 days.',
        type: 'alert',
        time: '2h ago',
        read: false,
      },
    ],
  };
}

const PharmacyContext = createContext(null);

export function PharmacyProvider({ children }) {
  const [state, setState] = useState(loadInitialState);
  const [toasts, setToasts] = useState([]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota errors in demo mode
    }
  }, [state]);

  const pushToast = (title, description = '', variant = 'success') => {
    const id = `toast-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
    setToasts((prev) => [...prev, { id, title, description, variant }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3800);
  };

  const dismissToast = (id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  const addNotification = (title, message, type = 'info') => {
    const notif = {
      id: `notif-${Date.now()}`,
      title,
      message,
      type,
      time: 'Just now',
      read: false,
    };
    setState((prev) => ({
      ...prev,
      notifications: [notif, ...prev.notifications].slice(0, 15),
    }));
  };

  const markAllNotificationsRead = () => {
    setState((prev) => ({
      ...prev,
      notifications: prev.notifications.map((n) => ({ ...n, read: true })),
    }));
  };

  const medicinesWithStatus = useMemo(() => {
    const threshold = state.settings.lowStockThreshold ?? 12;
    const alertDays = state.settings.expiryAlertDays ?? 60;
    return state.medicines.map((med) => {
      const stockStatus = getStockStatus(med.quantity, threshold);
      const expiryInfo = getExpiryInfo(med.expiryDate, alertDays);
      return {
        ...med,
        stockStatus,
        expiryInfo,
      };
    });
  }, [state.medicines, state.settings]);

  const metrics = useMemo(() => {
    const totalMedicines = medicinesWithStatus.length;
    const availableCount = medicinesWithStatus.filter((m) => m.stockStatus === 'Available').length;
    const lowStockCount = medicinesWithStatus.filter((m) => m.stockStatus === 'Low Stock').length;
    const outOfStockCount = medicinesWithStatus.filter((m) => m.stockStatus === 'Out of Stock').length;
    const expiringSoonCount = medicinesWithStatus.filter(
      (m) => m.expiryInfo.status === 'Expiring Soon' || m.expiryInfo.status === 'Expired'
    ).length;
    const pendingReservationsCount = state.reservations.filter((r) =>
      ['Requested', 'Confirmed', 'Ready for Pickup'].includes(r.status)
    ).length;
    const pendingRestocksCount = state.restockRequests.filter((r) =>
      ['Submitted', 'Under Review'].includes(r.status)
    ).length;

    return {
      totalMedicines,
      availableCount,
      lowStockCount,
      outOfStockCount,
      expiringSoonCount,
      pendingReservationsCount,
      pendingRestocksCount,
    };
  }, [medicinesWithStatus, state.reservations, state.restockRequests]);

  const createReservation = ({
    medicineId,
    quantity,
    studentName,
    studentId,
    studentEmail,
    preferredPickupSlot,
    notes,
  }) => {
    const med = state.medicines.find((m) => m.id === medicineId);
    if (!med) return { ok: false, error: 'Medicine not found.' };
    const qty = Number(quantity);
    if (!Number.isInteger(qty) || qty < 1) {
      return { ok: false, error: 'Please select a valid quantity (at least 1).' };
    }
    if (qty > med.quantity) {
      return { ok: false, error: `Only ${med.quantity} ${med.unit}(s) available in stock.` };
    }

    const now = new Date().toISOString();
    const newRes = {
      id: `RES-${Math.floor(1045 + Math.random() * 8900)}`,
      studentName: studentName.trim(),
      studentId: studentId.trim(),
      studentEmail: studentEmail.trim(),
      medicineId: med.id,
      medicineName: med.name,
      quantity: qty,
      preferredPickupSlot,
      notes: notes?.trim() || '',
      status: 'Requested',
      createdAt: now,
      updatedAt: now,
    };

    setState((prev) => ({
      ...prev,
      reservations: [newRes, ...prev.reservations],
    }));

    addNotification(
      `New Reservation: ${med.name}`,
      `${newRes.id} requested (${qty} ${med.unit}) by ${newRes.studentName}.`,
      'info'
    );
    pushToast('Reservation Submitted', `${newRes.id} for ${med.name} is now Requested.`, 'success');
    return { ok: true, reservation: newRes };
  };

  const updateReservationStatus = (reservationId, newStatus) => {
    const target = state.reservations.find((r) => r.id === reservationId);
    if (!target || target.status === newStatus) return;

    const prevStatus = target.status;
    let qtyDelta = 0;

    // Deduct stock when moving from Requested to Confirmed/Ready/Collected
    if (
      prevStatus === 'Requested' &&
      ['Confirmed', 'Ready for Pickup', 'Collected'].includes(newStatus)
    ) {
      qtyDelta = -target.quantity;
    }
    // Restore stock if cancelled after being confirmed/ready
    if (
      ['Confirmed', 'Ready for Pickup'].includes(prevStatus) &&
      newStatus === 'Cancelled'
    ) {
      qtyDelta = target.quantity;
    }

    setState((prev) => ({
      ...prev,
      medicines:
        qtyDelta !== 0
          ? prev.medicines.map((m) =>
              m.id === target.medicineId
                ? { ...m, quantity: Math.max(0, m.quantity + qtyDelta) }
                : m
            )
          : prev.medicines,
      reservations: prev.reservations.map((r) =>
        r.id === reservationId
          ? { ...r, status: newStatus, updatedAt: new Date().toISOString() }
          : r
      ),
    }));

    addNotification(
      `Reservation ${newStatus}`,
      `${reservationId} (${target.medicineName}) updated to ${newStatus}.`,
      newStatus === 'Cancelled' ? 'warning' : 'success'
    );
    pushToast(`Status Updated`, `${reservationId} marked as ${newStatus}.`, 'success');
  };

  const createRestockRequest = ({
    medicineId,
    requestedQuantity,
    studentName,
    studentId,
    urgency,
    reason,
  }) => {
    const med = state.medicines.find((m) => m.id === medicineId);
    if (!med) return { ok: false, error: 'Medicine not found.' };
    const qty = Number(requestedQuantity);
    if (!Number.isInteger(qty) || qty < 1) {
      return { ok: false, error: 'Please enter a valid requested quantity.' };
    }

    const now = new Date().toISOString();
    const newReq = {
      id: `RST-${Math.floor(310 + Math.random() * 680)}`,
      studentName: studentName.trim(),
      studentId: studentId.trim(),
      medicineId: med.id,
      medicineName: med.name,
      requestedQuantity: qty,
      urgency: urgency || 'Normal',
      reason: reason?.trim() || 'Requested via Campus Student Portal.',
      status: 'Submitted',
      createdAt: now,
      updatedAt: now,
    };

    setState((prev) => ({
      ...prev,
      restockRequests: [newReq, ...prev.restockRequests],
    }));

    addNotification(
      `Restock Requested: ${med.name}`,
      `${newReq.id} submitted by ${newReq.studentName} (${newReq.urgency} priority).`,
      'warning'
    );
    pushToast('Restock Request Submitted', `${newReq.id} has been sent to pharmacy staff.`, 'success');
    return { ok: true, request: newReq };
  };

  const updateRestockStatus = (requestId, newStatus) => {
    const target = state.restockRequests.find((r) => r.id === requestId);
    if (!target || target.status === newStatus) return;

    setState((prev) => ({
      ...prev,
      restockRequests: prev.restockRequests.map((r) =>
        r.id === requestId
          ? { ...r, status: newStatus, updatedAt: new Date().toISOString() }
          : r
      ),
    }));

    addNotification(
      `Restock ${newStatus}`,
      `${requestId} (${target.medicineName}) marked as ${newStatus}.`,
      'info'
    );
    pushToast('Restock Updated', `${requestId} is now ${newStatus}.`, 'success');
  };

  const addMedicine = (payload) => {
    const newMed = {
      id: `med-${Date.now()}`,
      name: payload.name.trim(),
      genericLabel: payload.genericLabel.trim(),
      category: payload.category,
      description: payload.description.trim(),
      quantity: Math.max(0, Number(payload.quantity) || 0),
      price: Math.max(0, Number(payload.price) || 0),
      unit: payload.unit || 'strip',
      expiryDate: payload.expiryDate,
      batchNumber: payload.batchNumber.trim() || `PP-${Date.now().toString().slice(-4)}`,
      shelfLocation: payload.shelfLocation.trim() || 'Rack A-01',
    };

    setState((prev) => ({
      ...prev,
      medicines: [newMed, ...prev.medicines],
    }));

    addNotification('Medicine Added', `${newMed.name} added to campus inventory.`, 'success');
    pushToast('Medicine Added', `${newMed.name} is now in the catalog.`, 'success');
    return newMed;
  };

  const updateMedicine = (id, payload) => {
    setState((prev) => ({
      ...prev,
      medicines: prev.medicines.map((m) =>
        m.id === id
          ? {
              ...m,
              ...payload,
              quantity: Math.max(0, Number(payload.quantity ?? m.quantity) || 0),
              price: Math.max(0, Number(payload.price ?? m.price) || 0),
            }
          : m
      ),
    }));
    pushToast('Inventory Updated', `${payload.name || 'Medicine'} details saved.`, 'success');
  };

  const adjustMedicineQuantity = (id, delta) => {
    const target = state.medicines.find((m) => m.id === id);
    if (!target) return;
    const nextQty = Math.max(0, target.quantity + delta);
    setState((prev) => ({
      ...prev,
      medicines: prev.medicines.map((m) => (m.id === id ? { ...m, quantity: nextQty } : m)),
    }));
    pushToast('Stock Adjusted', `${target.name}: ${nextQty} ${target.unit}(s) in stock.`, 'info');
  };

  const deleteMedicine = (id) => {
    const target = state.medicines.find((m) => m.id === id);
    setState((prev) => ({
      ...prev,
      medicines: prev.medicines.filter((m) => m.id !== id),
    }));
    if (target) {
      addNotification('Medicine Removed', `${target.name} removed from inventory.`, 'warning');
      pushToast('Medicine Deleted', `${target.name} was removed from inventory.`, 'warning');
    }
  };

  const updateSettings = (newSettings) => {
    setState((prev) => ({
      ...prev,
      settings: { ...prev.settings, ...newSettings },
    }));
    pushToast('Settings Saved', 'Thresholds and campus configuration updated.', 'success');
  };

  const loginAs = (role, customDetails = {}) => {
    const nextUser =
      role === 'staff'
        ? {
            role: 'staff',
            name: customDetails.name || 'Dr. Meera Krishnan',
            studentId: customDetails.staffId || 'STAFF-PHARM-01',
            email: customDetails.email || 'pharmacy.staff@campus.edu',
          }
        : {
            role: 'student',
            name: customDetails.name || 'Aarav Mehta',
            studentId: customDetails.studentId || 'NGU-2024-0814',
            email: customDetails.email || 'aarav.mehta@campus.edu',
          };
    setState((prev) => ({ ...prev, user: nextUser }));
    pushToast(`Signed in as ${role === 'staff' ? 'Pharmacy Staff' : 'Student'}`, nextUser.name, 'success');
  };

  const resetDemoData = () => {
    localStorage.removeItem(STORAGE_KEY);
    setState(loadInitialState());
    pushToast('Demo Data Reset', 'Restored initial campus pharmacy prototype data.', 'info');
  };

  const value = {
    settings: state.settings,
    medicines: medicinesWithStatus,
    reservations: state.reservations,
    restockRequests: state.restockRequests,
    activityTrend: state.activityTrend,
    user: state.user,
    notifications: state.notifications,
    metrics,
    toasts,
    dismissToast,
    pushToast,
    markAllNotificationsRead,
    createReservation,
    updateReservationStatus,
    createRestockRequest,
    updateRestockStatus,
    addMedicine,
    updateMedicine,
    adjustMedicineQuantity,
    deleteMedicine,
    updateSettings,
    loginAs,
    resetDemoData,
  };

  return <PharmacyContext.Provider value={value}>{children}</PharmacyContext.Provider>;
}

export function usePharmacy() {
  const ctx = useContext(PharmacyContext);
  if (!ctx) {
    throw new Error('usePharmacy must be used within a PharmacyProvider');
  }
  return ctx;
}

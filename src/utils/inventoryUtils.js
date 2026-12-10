export function getStockStatus(quantity, lowStockThreshold = 12) {
  const qty = Number(quantity) || 0;
  if (qty <= 0) return 'Out of Stock';
  if (qty <= lowStockThreshold) return 'Low Stock';
  return 'Available';
}

export function getExpiryInfo(expiryDateStr, alertDays = 60) {
  if (!expiryDateStr) {
    return { status: 'Unknown', daysRemaining: null };
  }
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const expiry = new Date(expiryDateStr);
  expiry.setHours(0, 0, 0, 0);
  const diffMs = expiry.getTime() - today.getTime();
  const daysRemaining = Math.ceil(diffMs / (1000 * 60 * 60 * 24));

  if (daysRemaining < 0) {
    return { status: 'Expired', daysRemaining };
  }
  if (daysRemaining <= alertDays) {
    return { status: 'Expiring Soon', daysRemaining };
  }
  return { status: 'Valid', daysRemaining };
}

export function formatDate(dateStr) {
  if (!dateStr) return '—';
  const date = new Date(dateStr);
  if (Number.isNaN(date.getTime())) return dateStr;
  return date.toLocaleDateString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });
}

export function formatDateTime(dateStr) {
  if (!dateStr) return '—';
  const date = new Date(dateStr);
  if (Number.isNaN(date.getTime())) return dateStr;
  return date.toLocaleString('en-IN', {
    day: '2-digit',
    month: 'short',
    hour: '2-digit',
    minute: '2-digit',
  });
}

export const MEDICINE_CATEGORIES = [
  'All Categories',
  'Pain & Fever',
  'Allergy & Cold',
  'Vitamins & Supplements',
  'Hydration & Digestive',
  'First Aid',
  'Eye & Skin Care',
];

export const COMMON_CONDITIONS = [
  'All Conditions',
  'Fever & Headache',
  'Body Ache & Fever',
  'Allergies & Sneezing',
  'Cold & Sinus',
  'Sore Throat & Cough',
  'Acidity & Heartburn',
  'Dehydration & Fatigue',
  'Stomach & Digestive Care',
  'Minor Cuts & Wounds',
  'Muscle Sprain & Joint Pain',
  'Eye Dryness & Screen Strain',
  'Skin Rash & Irritation',
  'Daily Immunity',
];

export const RESERVATION_STATUSES = [
  'Requested',
  'Confirmed',
  'Ready for Pickup',
  'Collected',
  'Cancelled',
];

export const RESTOCK_STATUSES = [
  'Submitted',
  'Under Review',
  'Restocked',
  'Closed',
];

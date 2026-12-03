import type { FurnitureCategory, FurnitureProduct } from '../data/tajBusiness';

export function buildWhatsAppUrl(phoneDigits: string, message: string): string {
  const cleanDigits = phoneDigits.replace(/\D/g, '');
  const encoded = encodeURIComponent(message.trim());
  return `https://wa.me/${cleanDigits}?text=${encoded}`;
}

export function buildProductEnquiryMessage(
  productName: string,
  category: string,
  finish?: string
): string {
  const finishSegment = finish ? ` in the "${finish}" finish` : '';
  return `Hello Taj Furniture, I would like to enquire about the ${productName} (${category})${finishSegment}. Please share availability, dimensions, and pricing.`;
}

export function buildServiceEnquiryMessage(serviceTitle: string): string {
  return `Hello Taj Furniture, I would like to enquire about your ${serviceTitle} service. Please let me know how we can discuss requirements.`;
}

export function filterCatalogueItems(
  items: FurnitureProduct[],
  category: FurnitureCategory,
  searchQuery: string
): FurnitureProduct[] {
  const normalizedQuery = searchQuery.trim().toLowerCase();

  return items.filter((item) => {
    const matchesCategory = category === 'All' || item.category === category;
    if (!matchesCategory) {
      return false;
    }
    if (!normalizedQuery) {
      return true;
    }
    const searchable = `${item.name} ${item.category} ${item.summary} ${item.materials}`.toLowerCase();
    return searchable.includes(normalizedQuery);
  });
}

export interface StoreHoursStatus {
  isOpen: boolean;
  label: string;
}

/**
 * Computes current showroom open/closed status for Taj Furniture (10:00 AM – 10:00 PM IST).
 */
export function getStoreOpenStatus(now: Date = new Date()): StoreHoursStatus {
  const istFormatter = new Intl.DateTimeFormat('en-US', {
    timeZone: 'Asia/Kolkata',
    hour: 'numeric',
    minute: 'numeric',
    hour12: false,
  });

  const parts = istFormatter.formatToParts(now);
  const hourPart = parts.find((p) => p.type === 'hour')?.value ?? '12';
  const minutePart = parts.find((p) => p.type === 'minute')?.value ?? '0';
  const hour = Number(hourPart) % 24;
  const minute = Number(minutePart);
  const totalMinutes = hour * 60 + minute;

  const openMinutes = 10 * 60; // 10:00 AM
  const closeMinutes = 22 * 60; // 10:00 PM
  const isOpen = totalMinutes >= openMinutes && totalMinutes < closeMinutes;

  return {
    isOpen,
    label: isOpen ? 'Open Now · Until 10:00 PM' : 'Closed Now · Opens 10:00 AM',
  };
}

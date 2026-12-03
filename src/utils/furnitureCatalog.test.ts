import test from 'node:test';
import assert from 'node:assert/strict';
import { TAJ_CATALOGUE } from '../data/tajBusiness';
import {
  buildProductEnquiryMessage,
  buildWhatsAppUrl,
  filterCatalogueItems,
  getStoreOpenStatus,
} from './furnitureCatalog';

test('buildWhatsAppUrl formats digits and URL-encodes message cleanly', () => {
  const url = buildWhatsAppUrl('+91 97644 23332', 'Hello Taj Furniture!');
  assert.equal(url, 'https://wa.me/919764423332?text=Hello%20Taj%20Furniture!');
});

test('buildProductEnquiryMessage includes product, category, and optional finish', () => {
  const withoutFinish = buildProductEnquiryMessage('Fluted Timber Platform Bed', 'Bedroom');
  assert.match(withoutFinish, /Fluted Timber Platform Bed \(Bedroom\)/);

  const withFinish = buildProductEnquiryMessage(
    'Fluted Timber Platform Bed',
    'Bedroom',
    'Natural Teak'
  );
  assert.match(withFinish, /in the "Natural Teak" finish/);
});

test('filterCatalogueItems filters by category and case-insensitive search query', () => {
  const all = filterCatalogueItems(TAJ_CATALOGUE, 'All', '');
  assert.equal(all.length, TAJ_CATALOGUE.length);

  const living = filterCatalogueItems(TAJ_CATALOGUE, 'Living Room', '');
  assert.equal(living.every((item) => item.category === 'Living Room'), true);
  assert.ok(living.length >= 2);

  const teakSearch = filterCatalogueItems(TAJ_CATALOGUE, 'Bedroom', 'fluted');
  assert.equal(teakSearch.length, 1);
  assert.equal(teakSearch[0].id, 'corlim-fluted-king-bed');

  const emptySearch = filterCatalogueItems(TAJ_CATALOGUE, 'All', 'nonexistent-xyz');
  assert.equal(emptySearch.length, 0);
});

test('getStoreOpenStatus accurately evaluates 10:00 AM - 10:00 PM IST hours', () => {
  // 14:30 IST = 09:00 UTC -> Open
  const afternoonUtc = new Date('2026-12-02T09:00:00.000Z');
  assert.equal(getStoreOpenStatus(afternoonUtc).isOpen, true);

  // 23:00 IST = 17:30 UTC -> Closed
  const lateNightUtc = new Date('2026-12-02T17:30:00.000Z');
  assert.equal(getStoreOpenStatus(lateNightUtc).isOpen, false);

  // 09:30 IST = 04:00 UTC -> Closed
  const earlyMorningUtc = new Date('2026-12-02T04:00:00.000Z');
  assert.equal(getStoreOpenStatus(earlyMorningUtc).isOpen, false);
});

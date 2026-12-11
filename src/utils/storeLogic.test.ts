import test from 'node:test';
import assert from 'node:assert/strict';
import { PRODUCTS } from '../data/catalog';
import {
  calculateCartSummary,
  filterAndSortProducts,
  formatPKR,
  paginateItems,
  validateCheckoutForm,
  validateContactForm,
} from './storeLogic';

test('formatPKR formats currency matching ROK Commerce style', () => {
  assert.equal(formatPKR(7500), 'Rs 7,500.00');
  assert.equal(formatPKR(999), 'Rs 999.00');
  assert.equal(formatPKR(15500), 'Rs 15,500.00');
});

test('filterAndSortProducts filters by category, price, and search query', () => {
  const health = filterAndSortProducts(PRODUCTS, { category: 'Health & Beauty' });
  assert.ok(health.length >= 4);
  assert.ok(health.every((p) => p.category === 'Health & Beauty'));

  const cheap = filterAndSortProducts(PRODUCTS, { maxPrice: 1600 });
  assert.ok(cheap.every((p) => p.price <= 1600));
  assert.ok(cheap.some((p) => p.id === 'hello-master-bottle'));

  const searched = filterAndSortProducts(PRODUCTS, { searchQuery: 'Mercusys' });
  assert.equal(searched.length, 1);
  assert.equal(searched[0].id, 'mercusys-mw300re');
});

test('filterAndSortProducts sorts ascending and descending by price', () => {
  const asc = filterAndSortProducts(PRODUCTS, { sortBy: 'price-asc' });
  for (let i = 1; i < asc.length; i++) {
    assert.ok(asc[i].price >= asc[i - 1].price);
  }

  const desc = filterAndSortProducts(PRODUCTS, { sortBy: 'price-desc' });
  for (let i = 1; i < desc.length; i++) {
    assert.ok(desc[i].price <= desc[i - 1].price);
  }
});

test('paginateItems slices items and clamps page bounds', () => {
  const page1 = paginateItems(PRODUCTS, 1, 12);
  assert.equal(page1.items.length, 12);
  assert.equal(page1.currentPage, 1);
  assert.equal(page1.totalPages, 2);

  const page2 = paginateItems(PRODUCTS, 2, 12);
  assert.equal(page2.items.length, PRODUCTS.length - 12);
  assert.equal(page2.currentPage, 2);
});

test('calculateCartSummary computes subtotal, savings, and free COD threshold', () => {
  const p1 = PRODUCTS.find((p) => p.id === 'stylish-chest-bag')!; // 1500 (orig 2000)
  const p2 = PRODUCTS.find((p) => p.id === 'mercusys-mw300re')!; // 7500 (orig 9000)

  const belowFree = calculateCartSummary([{ product: p1, quantity: 2 }]);
  assert.equal(belowFree.itemCount, 2);
  assert.equal(belowFree.subtotal, 3000);
  assert.equal(belowFree.savings, 1000);
  assert.equal(belowFree.shippingFee, 200);
  assert.equal(belowFree.total, 3200);

  const freeShipping = calculateCartSummary([{ product: p2, quantity: 1 }]);
  assert.equal(freeShipping.shippingFee, 0);
  assert.equal(freeShipping.total, 7500);
});

test('validateContactForm and validateCheckoutForm catch missing/invalid inputs', () => {
  const badContact = validateContactForm({
    name: '',
    phone: '123',
    email: 'not-an-email',
    message: 'hi',
  });
  assert.ok(badContact.name);
  assert.ok(badContact.phone);
  assert.ok(badContact.email);
  assert.ok(badContact.message);

  const goodContact = validateContactForm({
    name: 'Raza',
    phone: '03168062212',
    email: 'raza@example.com',
    message: 'Need info about HY300 projector delivery.',
  });
  assert.equal(Object.keys(goodContact).length, 0);

  const badCheckout = validateCheckoutForm({
    customerName: '',
    phone: '0300',
    city: '',
    address: 'abc',
  });
  assert.equal(Object.keys(badCheckout).length, 4);
});

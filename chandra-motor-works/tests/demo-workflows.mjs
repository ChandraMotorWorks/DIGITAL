import assert from 'node:assert/strict';

// Minimal browser globals for exercising the same data adapter used by the app.
if (!globalThis.crypto) {
  const { webcrypto } = await import('node:crypto');
  Object.defineProperty(globalThis, 'crypto', { value: webcrypto });
}
if (!globalThis.CustomEvent) {
  globalThis.CustomEvent = class CustomEvent {
    constructor(type, options = {}) { this.type = type; this.detail = options.detail; }
  };
}
globalThis.localStorage = {
  data: new Map(),
  getItem(key) { return this.data.has(key) ? this.data.get(key) : null; },
  setItem(key, value) { this.data.set(key, String(value)); },
  removeItem(key) { this.data.delete(key); }
};
globalThis.window = { dispatchEvent() {}, location: { reload() {} } };

const DB = await import('../js/services/store.js');
const productsBefore = await DB.listProducts();
assert.equal(productsBefore.length, 3, 'demo sample catalogue loads');

const locations = await DB.listLocations();
const categories = await DB.listCategories();
const tags = await DB.listTags();
const product = await DB.saveProduct({
  name: 'Test Agricultural Pump',
  sku: 'TEST-PUMP-01',
  category_id: categories[0].id,
  tags: [tags[0].id],
  variants: [{
    name: '2 HP', sku: 'TEST-PUMP-2HP', unit: 'piece', selling_price: 550,
    specifications: { Power: '2 HP' },
    stocks: locations.map((location, index) => ({ location_id: location.id, quantity: index ? 10 : 5 }))
  }]
});
assert.ok((await DB.listProducts()).some(row => row.id === product.id), 'product and variant saved');
assert.equal((await DB.listStock()).find(row => row.product_id === product.id).stocks[0].quantity, 5, 'opening stock created');

await DB.setPrice(product.variants[0].id, 600);
assert.equal((await DB.listProducts()).find(row => row.id === product.id).variants[0].price, 600, 'price changes');
assert.equal((await DB.getPriceHistory(product.variants[0].id)).length, 1, 'price history recorded');

await DB.adjustStock({ variant_id: product.variants[0].id, location_id: locations[0].id, delta: 2, note: 'Test adjustment' });
await assert.rejects(
  DB.adjustStock({ variant_id: product.variants[0].id, location_id: locations[0].id, delta: -100, note: 'Must fail' }),
  /below zero/
);
await DB.saveTarget({ variant_id: product.variants[0].id, location_id: locations[0].id, target_quantity: 20 });
const replenishment = await DB.getReplenishment();
const suggested = replenishment.find(row => row.variant_id === product.variants[0].id);
assert.equal(suggested.shortage, 13, 'replenishment shortage calculated');
assert.equal(suggested.transfer_suggestion, 10, 'Godown transfer suggestion capped by availability');
assert.equal(suggested.purchase_requirement, 3, 'purchase requirement calculated');

await DB.saveSettings({ tax_rate_percent: '18' });
const saleInput = {
  idempotency_key: 'workflow-test-idempotency-key',
  location_id: locations[0].id,
  customer_id: null,
  items: [{ variant_id: product.variants[0].id, quantity: 2, discount: 0, expected_unit_price: 600 }],
  bill_discount: 0,
  payments: [{ method: 'Cash', amount: 1000 }]
};
const sale = await DB.createSale(saleInput);
assert.equal(sale.subtotal, 1200, 'bill subtotal correct');
assert.equal(sale.tax_total, 216, 'bill tax correct');
assert.equal(sale.grand_total, 1416, 'bill total correct');
assert.equal(sale.payment_status, 'partial', 'part payment leaves a balance due');
assert.equal(sale.lines.reduce((total, line) => total + line.line_total, 0), sale.grand_total, 'line totals reconcile to bill total');
await DB.recordPayment(sale.id, { method: 'UPI', amount: 416, reference: 'test-reference' });
const settledSale = await DB.getSale(sale.id);
assert.equal(settledSale.paid_total, 1416, 'later payment settles the outstanding balance');
assert.equal(settledSale.payment_status, 'paid', 'bill status changes to paid after collection');
await assert.rejects(DB.recordPayment(sale.id, { method: 'Cash', amount: 1 }), /exceeds the outstanding balance/);
const repeatedSale = await DB.createSale(saleInput);
assert.equal(repeatedSale.id, sale.id, 'retry with same idempotency key does not create a second sale');
await assert.rejects(DB.createSale({ ...saleInput, idempotency_key: 'changed-price-test', items: [{ ...saleInput.items[0], expected_unit_price: 500 }], payments: [] }), /Price.*has changed/);

const transfer = await DB.createTransfer({
  source_location_id: locations[1].id,
  destination_location_id: locations[0].id,
  note: 'Workflow test transfer',
  lines: [{ variant_id: product.variants[0].id, quantity: 3 }]
});
await DB.dispatchTransfer(transfer.id);
await DB.receiveTransfer(transfer.id);
assert.equal((await DB.listTransfers()).find(row => row.id === transfer.id).status, 'received', 'transfer reaches received state');

const supplier = await DB.saveSupplier({ name: 'Workflow Test Supplier' });
const purchase = await DB.createPurchase({
  supplier_id: supplier.id,
  destination_location_id: locations[0].id,
  note: 'Workflow test purchase',
  lines: [{ variant_id: product.variants[0].id, quantity: 4, unit_cost: 300 }]
});
await DB.receivePurchase(purchase.id);
assert.equal((await DB.listPurchases()).find(row => row.id === purchase.id).status, 'received', 'purchase receipt updates status');

const customer = await DB.saveCustomer({ name: 'Workflow Test Customer', phone: '9123456780', tags: [tags[0].id] });
assert.ok((await DB.listCustomers()).some(row => row.id === customer.id), 'customer and phone saved');
await assert.rejects(DB.saveCustomer({ name: 'Duplicate Phone', phone: '9123456780' }), /already belongs/);

const reports = await DB.getReports('2000-01-01', '2099-12-31');
assert.ok(reports.bills >= 1, 'sales reports include completed bill');
const dashboard = await DB.getDashboard();
assert.equal(dashboard.products, 4, 'dashboard product count reflects new product');

console.log('All Demo Mode workflow checks passed.');

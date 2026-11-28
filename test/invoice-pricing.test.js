var test = require('node:test');
var assert = require('node:assert/strict');
var pricing = require('../lib/pricing');
var invoice = require('../lib/invoice');

test('invoice figures match checkout pricing for mixed HSN slabs and SAVE10', function () {
  var order = {
    coupon: 'SAVE10',
    items: [
      {
        id: 1,
        name: 'Rice',
        sku: 'RICE-1',
        hsn: '1006',
        qty: 10,
        price: 100
      },
      {
        id: 2,
        name: 'Ghee',
        sku: 'GHEE-1',
        hsn: '0405',
        qty: 5,
        price: 200
      }
    ]
  };

  var expected = pricing.computeTotals(order.items, order.coupon);
  var actual = invoice.computeInvoiceFigures(order);


  assert.deepEqual(actual, {
    subtotal: expected.subtotal,
    discount: expected.discount,
    tax: expected.tax,
    cgst: expected.cgst,
    sgst: expected.sgst,
    total: expected.total,
    rows: [
      {
        name: order.items[0].name,
        sku: order.items[0].sku,
        hsn: order.items[0].hsn,
        qty: order.items[0].qty,
        price: order.items[0].price,
        gstPercent: expected.lines[0].gstPercent,
        line: expected.lines[0].gross,
        lineTax: expected.lines[0].tax
      },
      {
        name: order.items[1].name,
        sku: order.items[1].sku,
        hsn: order.items[1].hsn,
        qty: order.items[1].qty,
        price: order.items[1].price,
        gstPercent: expected.lines[1].gstPercent,
        line: expected.lines[1].gross,
        lineTax: expected.lines[1].tax
      }
    ]
  });
});

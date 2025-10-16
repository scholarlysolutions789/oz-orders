// Simple tests to check if Order Service works
const request = require('supertest');
const app = require('../src/app');
const store = require('../src/data/memoryStore');

// Reset memory before each test
beforeEach(() => store.reset());

test('creates a new order successfully', async () => {
  const res = await request(app)
    .post('/v1/orders')
    .send({
      customerName: 'Ali',
      restaurant: 'Burger Shack',
      items: [{ name: 'Zinger', qty: 1 }]
    });
  expect(res.statusCode).toBe(201);
  expect(res.body).toHaveProperty('id');
  expect(res.body.customerName).toBe('Ali');
});

test('returns 404 when order not found', async () => {
  const res = await request(app).get('/v1/orders/999');
  expect(res.statusCode).toBe(404);
});

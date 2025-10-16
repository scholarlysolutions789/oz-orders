const express = require('express');
const store = require('../data/memoryStore');
const router = express.Router();

// Create a new order
router.post('/v1/orders', (req, res) => {
  const { customerName, restaurant, items } = req.body || {};
  if (!customerName || !restaurant || !Array.isArray(items)) {
    return res.status(400).json({ error: 'customerName, restaurant, items[] are required' });
  }
  const order = store.create({ customerName, restaurant, items });
  res.status(201).json(order);
});

// Get an order by ID
router.get('/v1/orders/:id', (req, res) => {
  const order = store.get(req.params.id);
  if (!order) return res.status(404).json({ error: 'not found' });
  res.json(order);
});

// Update an order
router.put('/v1/orders/:id', (req, res) => {
  const patch = {};
  if (req.body.status) patch.status = req.body.status;
  if (req.body.items) patch.items = req.body.items;
  const updated = store.update(req.params.id, patch);
  if (!updated) return res.status(404).json({ error: 'not found' });
  res.json(updated);
});

// List all orders
router.get('/v1/orders', (_req, res) => {
  res.json(store.list());
});

module.exports = router;

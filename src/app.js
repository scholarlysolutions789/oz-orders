const express = require('express');
const orders = require('./routes/orders');

const app = express();
app.use(express.json());
app.use(orders);

// health check
app.get('/health', (_req, res) => res.json({ ok: true }));

module.exports = app;

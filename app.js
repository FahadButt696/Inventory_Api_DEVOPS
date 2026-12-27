const express = require('express');
const client = require('prom-client');
const { remainingStock } = require('./stock');

const app = express();
app.use(express.json());

client.collectDefaultMetrics();

app.get('/metrics', async (req, res) => {
  res.set('Content-Type', client.register.contentType);
  res.end(await client.register.metrics());
});

app.get('/health', (req, res) => {
  res.json({ status: 'ok', message: 'Inventory API is running' });
});

app.post('/stock', (req, res) => {
  const { quantity, sold } = req.body ?? {};
  try {
    res.json({ remaining: remainingStock(quantity, sold) });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

module.exports = app;

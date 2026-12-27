const express = require('express');
const axios = require('axios');
const escapeHtml = require('escape-html');
const app = express();
app.get('/x', async (req, res) => {
  const u = escapeHtml(String(req.query.u ?? ''));  // wrong context for a request URL
  const r = await axios.get(u);  // SK-06 TP (CWE-918)
  res.json({ status: r.status });
});
module.exports = app;

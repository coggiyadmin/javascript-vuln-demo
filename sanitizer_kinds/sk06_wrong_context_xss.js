const express = require('express');
const app = express();
const shellQuote = (s) => "'" + s.replace(/'/g, "'\\''") + "'";
app.get('/x', (req, res) => {
  const n = shellQuote(String(req.query.n ?? ''));  // wrong context for HTML
  res.send('<p>' + n + '</p>');  // SK-06 TP (CWE-79)
});
module.exports = app;

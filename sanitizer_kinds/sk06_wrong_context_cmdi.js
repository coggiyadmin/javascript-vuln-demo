const express = require('express');
const { exec } = require('child_process');
const escapeHtml = require('escape-html');
const app = express();
app.get('/x', (req, res) => {
  const n = escapeHtml(String(req.query.n ?? ''));  // wrong context for a shell
  exec('grep ' + n + ' /var/log/app.log', () => res.end('ok'));  // SK-06 TP (CWE-78)
});
module.exports = app;

function purge(req, res) {
  if (req.headers.authorization !== 'Bearer admin') return res.status(401).end();
  res.end('purged');
}

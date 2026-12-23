const http = require('http');
const https = require('https');

module.exports = (req, res) => {
  const target = req.query?.url;
  if (!target) {
    res.status(400).send('missing ?url= param');
    return;
  }
  let u;
  try { u = new URL(target); } catch {
    res.status(400).send('bad url');
    return;
  }
  const lib = u.protocol === 'https:' ? https : http;
  const start = Date.now();
  lib.get(u, (r) => {
    res.status(200).send(`${r.statusCode} ${u.href} (${Date.now() - start}ms)`);
  }).on('error', (e) => {
    res.status(502).send(`ERROR ${u.href} (${Date.now() - start}ms): ${e.message}`);
  });
};

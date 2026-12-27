const crypto = require('crypto');
const fs = require('fs');
const body = fs.readFileSync('/var/app/install.sh');
if (crypto.createHash('sha256').update(body).digest('hex') !== 'abc') process.exit(1);

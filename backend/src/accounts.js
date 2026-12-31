const { randomBytes } = require('node:crypto')
const bcrypt = require('bcryptjs')
const fs = require('node:fs')
const demoPasswords = {
  Admin: 'OaITOOoumTKNLoQeQ7dJpA',
  Manager: 'LouvpU155s0K5A3BtoDEnQ',
  HR: 'GQ5nwGjgJXMMI0_3JI2jJg',
  Sales: 'N-NIArXglnR-TXibOng5Pw',
  Employee: 'MySLPMXp3pWiFwIAs-niuA',
  Accountant: 'xJRZ2D9v4H1oFBSSJlgw8g',
  Customer: '1bO8L2eEloHSEyI0RneGhQ',
  Tenant: 'I8plta3c8BMwEFvKX1y2GQ',
  Owner: 'gnCQBbafXaFIhbEpPz5jWQ',
  Auditor: 'VNSZxSztAbynfrlxbYC3ww',
  Marketing: 'ZeVbSDqIbG2TeoaLoWyNVg',
  Property: 'cw-HjLPg4BQpCKRYDJuerA',
}
async function accounts(db, file) {
  const lines = []
  for (const u of db.users.slice(0, 12)) {
    // These are fictional public demo accounts; keep credentials in sync with /demo.
    const password = demoPasswords[u.role] || randomBytes(16).toString('base64url')
    u.hash = await bcrypt.hash(password, 10)
    lines.push(u.role + ' ' + u.email + ' ' + password)
  }
  fs.writeFileSync(file, lines.join('\n'), { flag: 'wx', mode: 0o600 })
}
module.exports = accounts

const bcrypt = require('bcryptjs');

const users = [
  {
    name: 'Admin User',
    email: 'admin@lankapcbuilder.com',
    password: bcrypt.hashSync('123456', 10),
    isAdmin: true,
  },
  {
    name: 'Test User',
    email: 'test@example.com',
    password: bcrypt.hashSync('123456', 10),
  },
  {
    name: 'Demo User',
    email: 'demo@example.com',
    password: bcrypt.hashSync('123456', 10),
  },
];

module.exports = users;
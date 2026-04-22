require('dotenv').config();
const mongoose = require('mongoose');
const connectDB = require('../config/db');
const User = require('../models/User');
const Department = require('../models/Department');

const run = async () => {
  await connectDB();
  try {
    const depts = ['Engineering', 'HR', 'Sales', 'Marketing'];
    const created = [];
    for (const d of depts) {
      const exists = await Department.findOne({ name: d });
      if (!exists) created.push(await Department.create({ name: d }));
    }
    const adminEmail = 'admin@company.com';
    const admin = await User.findOne({ email: adminEmail });
    if (!admin) {
      await User.create({ name: 'Admin', email: adminEmail, password: 'password123', role: 'admin', leaveBalance: 999 });
      console.log('Created admin:', adminEmail);
    }
    console.log('Seeding finished');
    process.exit(0);
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
};

run();

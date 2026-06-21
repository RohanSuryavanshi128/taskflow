require('dotenv').config();
const mongoose = require('mongoose');
const User = require('./models/User');

const seedAdmin = async () => {
  await mongoose.connect(process.env.MONGO_URI);
  const adminEmail = 'admin@example.com';
  const existing = await User.findOne({ email: adminEmail });
  if (!existing) {
    const admin = new User({
      name: 'Admin User',
      email: adminEmail,
      password: 'Admin123!',
      role: 'admin',
    });
    await admin.save();
    console.log('✅ Admin user created');
  } else {
    console.log('ℹ️ Admin already exists');
  }
  mongoose.disconnect();
};

seedAdmin();
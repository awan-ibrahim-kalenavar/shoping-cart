import mongoose from 'mongoose';
import User from './models/User.js';

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/shopping-cart';

async function clearTokens() {
  try {
    await mongoose.connect(MONGODB_URI);
    const result = await User.updateMany({}, { $unset: { token: 1 } });
    console.log('Cleared tokens from', result.modifiedCount, 'users');
    await mongoose.disconnect();
  } catch (err) {
    console.error('Error:', err);
  }
}

clearTokens();

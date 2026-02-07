import 'dotenv/config';
import mongoose from 'mongoose';
import Item from '../models/Item.js';

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/shopping-cart';

const sampleItems = [
  { 
    name: 'Wireless Headphones', 
    description: 'Noise-cancelling over-ear headphones', 
    price: 89.99,
    imageUrl: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=400&fit=crop&crop=center'
  },
  { 
    name: 'USB-C Hub', 
    description: '7-in-1 adapter with HDMI and USB', 
    price: 45.00,
    imageUrl: 'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=400&h=400&fit=crop&crop=center'
  },
  { 
    name: 'Desk Lamp', 
    description: 'LED adjustable brightness', 
    price: 29.99,
    imageUrl: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRdGIDUYqkmWl_WuMzgsF-AG3espGMXzpDTUQ&s'
  },
  { 
    name: 'Mechanical Keyboard', 
    description: 'RGB backlit, Cherry MX switches', 
    price: 119.00,
    imageUrl: 'https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=400&h=400&fit=crop&crop=center'
  },
  { 
    name: 'Mouse Pad', 
    description: 'Extended XXL non-slip surface', 
    price: 19.99,
    imageUrl: 'data:image/jpeg;base64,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'
  },
  { 
    name: 'Webcam HD', 
    description: '1080p with built-in mic', 
    price: 59.99,
    imageUrl: 'https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=400&h=400&fit=crop&crop=center'
  },
];

async function seed() {
  await mongoose.connect(MONGODB_URI);
  await Item.deleteMany({});
  await Item.insertMany(sampleItems);
  console.log('Seeded', sampleItems.length, 'items');
  await mongoose.disconnect();
}

seed().catch(console.error);

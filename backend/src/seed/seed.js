const dotenv = require('dotenv')
const mongoose = require('mongoose')
const User = require('../models/User')
const Order = require('../models/Order')
const path = require('path')

dotenv.config({ path: path.resolve(__dirname, '../../.env') })

async function seed() {
  try {
    await mongoose.connect(process.env.MONGO_URI)

    await User.deleteMany()
    await Order.deleteMany()

    const user = await User.create({
      name: 'Demo User',
      email: 'demo@example.com',
      password: 'password123'
    })

    await Order.insertMany([
      {
        user: user._id,
        restaurant: 'Sushi House',
        customerName: 'Demo User',
        deliveryAddress: '123 Main St',
        status: 'pending',
        items: [{ name: 'California Roll', qty: 2, price: 7.5 }],
        notes: 'Leave at door'
      },
      {
        user: user._id,
        restaurant: 'Pizza Palace',
        customerName: 'Demo User',
        deliveryAddress: '456 Market St',
        status: 'delivered',
        items: [{ name: 'Pepperoni Pizza', qty: 1, price: 14.99 }],
        notes: 'Call on arrival'
      }
    ])

    console.log('Seed complete. Demo user: demo@example.com / password123')
    process.exit(0)
  } catch (err) {
    console.error(err)
    process.exit(1)
  }
}

seed()

const mongoose = require('mongoose')

const itemSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    qty: { type: Number, required: true, min: 1 },
    price: { type: Number, required: true, min: 0 }
  },
  { _id: false }
)

const orderSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    restaurant: { type: String, required: true, trim: true },
    customerName: { type: String, required: true, trim: true },
    deliveryAddress: { type: String, required: true, trim: true },
    items: { type: [itemSchema], required: true },
    status: {
      type: String,
      enum: ['pending', 'preparing', 'on-the-way', 'delivered', 'cancelled'],
      default: 'pending'
    },
    notes: { type: String, trim: true }
  },
  { timestamps: true }
)

module.exports = mongoose.model('Order', orderSchema)

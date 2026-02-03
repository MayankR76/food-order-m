const Order = require('../models/Order')

exports.list = async (req, res, next) => {
  try {
    const { search, status } = req.query
    const query = { user: req.user.id }

    if (search) {
      query.$or = [
        { restaurant: { $regex: search, $options: 'i' } },
        { customerName: { $regex: search, $options: 'i' } }
      ]
    }

    if (status) query.status = status

    const orders = await Order.find(query).sort({ createdAt: -1 })
    res.json({ orders })
  } catch (err) {
    next(err)
  }
}

exports.getOne = async (req, res, next) => {
  try {
    const order = await Order.findOne({ _id: req.params.id, user: req.user.id })
    if (!order) return res.status(404).json({ message: 'Order not found' })
    res.json({ order })
  } catch (err) {
    next(err)
  }
}

exports.create = async (req, res, next) => {
  try {
    const order = await Order.create({ ...req.body, user: req.user.id })
    res.status(201).json({ order })
  } catch (err) {
    next(err)
  }
}

exports.update = async (req, res, next) => {
  try {
    const order = await Order.findOneAndUpdate(
      { _id: req.params.id, user: req.user.id },
      req.body,
      { new: true, runValidators: true }
    )
    if (!order) return res.status(404).json({ message: 'Order not found' })
    res.json({ order })
  } catch (err) {
    next(err)
  }
}

exports.remove = async (req, res, next) => {
  try {
    const order = await Order.findOneAndDelete({ _id: req.params.id, user: req.user.id })
    if (!order) return res.status(404).json({ message: 'Order not found' })
    res.json({ message: 'Order deleted' })
  } catch (err) {
    next(err)
  }
}

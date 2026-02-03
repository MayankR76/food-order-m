const User = require('../models/User')
const { signToken } = require('../services/tokenService')

exports.register = async (req, res, next) => {
  try {
    const { name, email, password } = req.body
    const existing = await User.findOne({ email })
    if (existing) return res.status(400).json({ message: 'Email already in use' })

    const displayName = name && name.trim().length ? name : email.split('@')[0]
    const user = await User.create({ name: displayName, email, password })
    const token = signToken({ id: user._id, email: user.email })

    res.status(201).json({
      accessToken: token,
      user: { id: user._id, name: user.name, email: user.email }
    })
  } catch (err) {
    next(err)
  }
}

exports.login = async (req, res, next) => {
  try {
    const { email, password } = req.body
    const user = await User.findOne({ email })
    if (!user) return res.status(400).json({ message: 'Invalid credentials' })

    const match = await user.comparePassword(password)
    if (!match) return res.status(400).json({ message: 'Invalid credentials' })

    const token = signToken({ id: user._id, email: user.email })
    res.json({ accessToken: token, user: { id: user._id, name: user.name, email: user.email } })
  } catch (err) {
    next(err)
  }
}

exports.logout = async (req, res) => {
  res.json({ message: 'Logged out' })
}

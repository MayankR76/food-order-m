const express = require('express')
const { body } = require('express-validator')
const auth = require('../middleware/auth')
const { register, login, logout } = require('../controllers/authController')
const { handleValidation } = require('../utils/validate')

const router = express.Router()

router.post(
  '/register',
  [
    body('email').isEmail().withMessage('Valid email required'),
    body('password').isLength({ min: 6 }).withMessage('Password must be 6+ chars')
  ],
  handleValidation,
  register
)

router.post(
  '/login',
  [
    body('email').isEmail().withMessage('Valid email required'),
    body('password').notEmpty().withMessage('Password is required')
  ],
  handleValidation,
  login
)

router.post('/logout', auth, logout)

module.exports = router

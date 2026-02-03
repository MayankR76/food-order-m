const express = require('express')
const { body } = require('express-validator')
const auth = require('../middleware/auth')
const { handleValidation } = require('../utils/validate')
const controller = require('../controllers/orderController')

const router = express.Router()

router.use(auth)

router.get('/', controller.list)
router.get('/:id', controller.getOne)

router.post(
  '/',
  [
    body('restaurant').notEmpty().withMessage('Restaurant is required'),
    body('customerName').notEmpty().withMessage('Customer name is required'),
    body('deliveryAddress').notEmpty().withMessage('Delivery address is required'),
    body('items').isArray({ min: 1 }).withMessage('At least one item required')
  ],
  handleValidation,
  controller.create
)

router.put('/:id', controller.update)
router.delete('/:id', controller.remove)

module.exports = router

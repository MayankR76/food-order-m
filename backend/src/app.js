const express = require('express')
const cors = require('cors')
const helmet = require('helmet')
const morgan = require('morgan')
const mongoSanitize = require('express-mongo-sanitize')
const hpp = require('hpp')
const dotenv = require('dotenv')

const authRoutes = require('./routes/authRoutes')
const orderRoutes = require('./routes/orderRoutes')
const errorHandler = require('./middleware/errorHandler')

dotenv.config()

const app = express()

app.use(cors({ origin: true, credentials: true }))
app.use(helmet())
app.use(express.json({ limit: '10kb' }))
app.use(mongoSanitize())
app.use(hpp())
app.use(morgan('dev'))

app.get('/', (req, res) => {
  res.json({ status: 'ok', service: 'Food Delivery API' })
})

app.use('/api/auth', authRoutes)
app.use('/api/orders', orderRoutes)

app.use(errorHandler)

module.exports = app

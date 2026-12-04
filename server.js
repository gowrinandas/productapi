
require('dotenv').config()

const express = require('express')
const cors = require('cors')
const connectDB = require('./config/db')

const productRoutes = require('./routes/productRoutes')
const errorHandler = require('./middleware/errorMiddleware')

const app = express()

app.use(cors())
app.use(express.json())

// Home Route
app.get('/', (req, res) => {
  res.send('Product API is running')
})

// Product Routes
app.use('/api/products', productRoutes)

// 404 Error
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: 'Route not found'
  })
})

// Error Middleware
app.use(errorHandler)

// Server
const PORT = process.env.PORT || 5000

const startServer = async () => {
  try {
    await connectDB()

    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`)
    })
  } catch (error) {
    console.log('Server Error:', error.message)
    process.exit(1)
  }
}

startServer()

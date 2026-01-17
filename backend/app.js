const express = require('express')
const mongoose = require('mongoose')
const cors = require('cors')
const dotenv = require('dotenv')
const userRoutes = require('./routes/userRoutes')
const orderRoutes = require('./routes/orderRoutes')

dotenv.config()

const app = express()
app.use(cors())
app.use(express.json())

const mongoURI = process.env.MONGO_URI || 'mongodb+srv://weerasingheisuri1_db_user:RmmS17UyynPLgRm8@cluster0.xrvjxql.mongodb.net/?appName=Cluster0'

mongoose.connect(mongoURI, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
  serverSelectionTimeoutMS: 5000, // Timeout after 5s instead of 30s
  socketTimeoutMS: 45000, // Close sockets after 45s of inactivity
}).then(() => {
  console.log('✅ MongoDB connected successfully')
  console.log('📊 Database: zomoto')
  console.log('🔗 Connection state:', mongoose.connection.readyState === 1 ? 'Connected' : 'Disconnected')
}).catch(err => {
  console.error('❌ MongoDB connection error:', err.message)
  
  // Provide helpful error messages
  if (err.message.includes('IP') || err.message.includes('whitelist')) {
    console.error('\n🔒 IP WHITELIST ERROR:')
    console.error('Your IP address is not whitelisted in MongoDB Atlas.')
    console.error('To fix this:')
    console.error('1. Go to https://cloud.mongodb.com/')
    console.error('2. Navigate to: Network Access → Add IP Address')
    console.error('3. Click "Allow Access from Anywhere" (0.0.0.0/0) for development')
    console.error('4. Or add your current IP address')
    console.error('5. Wait 1-2 minutes for changes to take effect')
  } else if (err.message.includes('authentication')) {
    console.error('\n🔑 AUTHENTICATION ERROR:')
    console.error('Check your MongoDB username and password in the connection string.')
  } else {
    console.error('\n📋 Full error details:', err)
  }
  
  // Don't exit, let server start for debugging
})

app.use('/api/users', userRoutes)
app.use('/api/orders', orderRoutes)

// Health check route
app.get('/api/health', (req, res) => {
  res.json({ 
    status: 'OK', 
    message: 'Server is running', 
    db: mongoose.connection.readyState === 1 ? 'Connected' : 'Disconnected',
    dbState: mongoose.connection.readyState
  })
})

const PORT = process.env.PORT || 3005
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`)
}).on('error', (err) => {
  if (err.code === 'EADDRINUSE') {
    console.error(`Port ${PORT} is already in use. Please kill the process or use a different port.`)
  } else {
    console.error('Server error:', err)
  }
})
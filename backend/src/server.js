const express = require('express')
const cors = require('cors')

const app = express()
const PORT = process.env.PORT || 3000

app.use(cors())
app.use(express.json())

app.get('/api/health', (req, res) => {
  res.json({
    status: 'ok',
    service: 'backend',
    message: 'Backend API is running',
  })
})

app.get('/api/message', (req, res) => {
  res.json({
    message: 'Hello from Docker backend API',
  })
})

app.listen(PORT, () => {
  console.log(`Backend API is running on port ${PORT}`)
})
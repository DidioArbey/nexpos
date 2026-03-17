const express = require('express')
const cors = require('cors')

const app = express()

app.use(cors({
  origin: process.env.FRONTEND_URL || 'http://localhost:5173'
}))
app.use(express.json())

// Ruta de salud — confirma que el servidor responde
app.get('/health', (req, res) => {
  res.json({ ok: true, env: process.env.NODE_ENV })
})

module.exports = app
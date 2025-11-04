import express from 'express'
import cors from 'cors'
import bodyParser from 'body-parser'
import { z } from 'zod'

// === Definér schema ===
//zod bruges til at validere data strukturer
const MessageSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters long"),
  message: z.string().min(5, "Message must be at least 5 characters long")
})

const app = express()
app.use(cors({ origin: 'http://localhost:5173' }))
app.use(bodyParser.json())

// === Endpoint til at modtage beskeder ===
app.post('/api/message', (req, res) => {
  try {
    const validData = MessageSchema.parse(req.body)
    console.log('✅ Valid data:', validData)
    res.json({ status: 'success', data: validData })
  } catch (e) {
    console.error('⚠️ Validation error:', e.errors)
    res.status(400).json({ status: 'error', errors: e.errors })
  }
})

app.listen(4000, () => console.log('🚀 Server running on http://localhost:4000'))

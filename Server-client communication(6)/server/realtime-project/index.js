import { WebSocketServer } from 'ws'

// Opret en WebSocket-server på port 9090
const wss = new WebSocketServer({ port: 9090 })
const clients = new Set()

wss.on('connection', (ws) => {
  clients.add(ws)
  console.log('✅ New client connected')

  // Send velkomst
  ws.send(JSON.stringify({ type: 'info', message: 'Welcome to the WebSocket server!' }))

  // Når klienten sender noget
  ws.on('message', (data) => {
    const msg = JSON.parse(data.toString())
    console.log('📩 Received:', msg)

    // Send beskeden ud til alle
    for (const client of clients) {
      if (client.readyState === ws.OPEN) {
        client.send(JSON.stringify({ type: 'chat', message: msg.message }))
      }
    }
  })

  // Når klienten lukker
  ws.on('close', () => {
    clients.delete(ws)
    console.log('❌ Client disconnected')
  })
})

console.log('🚀 WebSocket server running on ws://localhost:9090')

<template>
  <div id="app">
    <h1>💬 Real-time Chat with WebSockets</h1>

    <div class="chat-box">
      <div v-for="(msg, index) in messages" :key="index" class="message">
        {{ msg }}
      </div>
    </div>

    <input v-model="input" placeholder="Type a message..." @keyup.enter="send" />
    <button @click="send">Send</button>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'

const messages = ref([])
const input = ref('')
let ws

onMounted(() => {
  // Opret WebSocket-forbindelsen
  ws = new WebSocket('ws://localhost:9090')

  ws.onopen = () => {
    console.log('✅ Connected to WebSocket server')
  }

  ws.onmessage = ({ data }) => {
    const msg = JSON.parse(data)
    if (msg.type === 'info' || msg.type === 'chat') {
      messages.value.push(msg.message)
    }
  }

  ws.onclose = () => {
    console.log('❌ Disconnected from server')
  }
})

function send() {
  if (input.value.trim() !== '') {
    ws.send(JSON.stringify({ message: input.value }))
    input.value = ''
  }
}
</script>

<style>
#app {
  font-family: Arial, sans-serif;
  max-width: 600px;
  margin: 50px auto;
  text-align: center;
}
.chat-box {
  border: 1px solid #ccc;
  height: 300px;
  overflow-y: auto;
  padding: 10px;
  margin-bottom: 10px;
}
.message {
  background: #eef;
  border-radius: 6px;
  margin: 5px;
  padding: 6px;
  text-align: left;
}
input {
  width: 70%;
  padding: 8px;
}
button {
  padding: 8px 12px;
  cursor: pointer;
}
</style>

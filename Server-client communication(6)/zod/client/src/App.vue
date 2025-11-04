<template>
  <div id="app">
    <h1>Zod Validation Demo 🧩</h1>

    <form @submit.prevent="sendMessage">
      <input v-model="name" placeholder="Your name" />
      <input v-model="message" placeholder="Your message" />
      <button type="submit">Send</button>
    </form>

    <div v-if="errors.length" class="errors">
      <h3>Validation Errors:</h3>
      <ul>
        <li v-for="(err, i) in errors" :key="i">{{ err }}</li>
      </ul>
    </div>

    <div v-if="response">
      <h3>Server Response:</h3>
      <pre>{{ response }}</pre>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import axios from 'axios'
import { z } from 'zod'

// === Zod schema (samme som server) ===
const MessageSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters long"),
  message: z.string().min(5, "Message must be at least 5 characters long")
})

const name = ref('')
const message = ref('')
const errors = ref([])
const response = ref(null)

async function sendMessage() {
  errors.value = []
  response.value = null

  try {
    // Først validerer vi på klientsiden
    const validData = MessageSchema.parse({ name: name.value, message: message.value })
    console.log('✅ Valid data on client:', validData)

    // Så sender vi det til serveren
    const res = await axios.post('http://localhost:4000/api/message', validData)
    response.value = res.data
  } catch (e) {
    if (e.errors) {
      errors.value = e.errors.map(err => err.message)
    } else {
      errors.value = ['Server error: ' + e.message]
    }
  }
}
</script>

<style>
#app {
  font-family: Arial, sans-serif;
  text-align: center;
  margin: 30px;
}
input {
  margin: 5px;
  padding: 8px;
}
button {
  padding: 8px 12px;
  cursor: pointer;
}
.errors {
  background: #fee;
  color: #900;
  padding: 10px;
  margin-top: 10px;
  border-radius: 8px;
}
</style>

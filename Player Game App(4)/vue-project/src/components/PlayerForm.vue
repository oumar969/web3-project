<template>
  <div>
    <input v-model="name" placeholder="Enter your name" />
    <button @click="submit">Start Game</button>
  </div>
</template>

<script setup>
import { ref } from 'vue'

const emit = defineEmits(['start'])
const name = ref('')

function submit() {
  if (name.value.trim() !== '') {
    emit('start', name.value)
  }
}
</script>

<style scoped>
input {
  padding: 6px;
  margin-right: 10px;
}
</style>

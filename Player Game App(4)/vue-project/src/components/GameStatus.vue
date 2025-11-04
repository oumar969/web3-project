<template>
  <div>
    <p>Level: {{ game.level }} | Difficulty: {{ game.difficulty }}</p>
    <button @click="end">End Game</button>
  </div>
</template>

<script setup>
import { inject } from 'vue'
import { useGameStore } from '../stores/game'

const store = useGameStore()
const game = inject('game')

function end() {
  store.endGame()
  game.level = 1
  game.difficulty = 'Easy'
}
</script>

<style scoped>
button {
  margin-top: 10px;
  padding: 6px 12px;
  cursor: pointer;
}
</style>

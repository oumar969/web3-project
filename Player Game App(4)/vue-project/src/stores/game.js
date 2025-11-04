import { defineStore } from 'pinia'
import { ref } from 'vue'

export const useGameStore = defineStore('game', () => {
  const player = ref('')
  const gameState = ref({ mode: 'no game', score: 0 })

  function startGame(name) {
    player.value = name
    gameState.value.mode = 'playing'
    gameState.value.score = 0
  }

  function endGame() {
    gameState.value.mode = 'ended'
  }

  return { player, gameState, startGame, endGame }
})

<template>
  <div>
    <p><strong>Player:</strong> {{ store.player }}</p>
    <p><strong>Status:</strong> {{ store.gameState.mode }}</p>
  </div>
</template>

<script setup>
import { useGameStore } from '../stores/game'
const store = useGameStore()
</script>

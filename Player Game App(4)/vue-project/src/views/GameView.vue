<template>
  <Page>
    <template #header><h1>Game Page</h1></template>
    <template #body>
      <GameInfo />
      <GameStatus />
    </template>
  </Page>
</template>

<script setup>
import Page from '../components/Page.vue'
import GameInfo from '../components/GameInfo.vue'
import GameStatus from '../components/GameStatus.vue'
import { provide, ref } from 'vue'

// Example of provide/inject
const game = ref({ level: 1, difficulty: "Easy" })
provide('game', game)
</script>

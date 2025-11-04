<template>
  <Page>
    <template #header><h1>Welcome to the Game</h1></template>
    <template #body>
      <PlayerForm @start="start" />
    </template>
  </Page>
</template>

<script setup>
import Page from '../components/Page.vue'
import PlayerForm from '../components/PlayerForm.vue'
import { useRouter } from 'vue-router'
import { useGameStore } from '../stores/game'

const router = useRouter()
const store = useGameStore()

function start(name) {
  store.startGame(name)
  router.push('/game')
}
</script>

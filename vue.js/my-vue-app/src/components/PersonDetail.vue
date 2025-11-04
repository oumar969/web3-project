<template>
  <div>
    <div v-if="person">
      <h2>Selected person</h2>
      <p><strong>Name:</strong> {{ person.name }}</p>
      <p><strong>Age:</strong> {{ person.age }}</p>
      <button @click="$emit('clear')">Clear</button>
    </div>
    <div v-else>
      <p>No one selected yet.</p>
    </div>
  </div>
</template>

<script setup>
defineProps({
  person: Object
})
</script>

<style scoped>
button {
  margin-top: 10px;
  padding: 6px 12px;
  cursor: pointer;
}
</style>

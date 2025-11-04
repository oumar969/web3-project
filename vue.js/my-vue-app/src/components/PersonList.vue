<template>
  <div>
    <h2>Applicants</h2>
    <ul>
      <li
        v-for="person in people"
        :key="person.id"
        @click="$emit('person-selected', person)"
        style="cursor: pointer;"
      >
        {{ person.name }} — {{ person.age }} years old
      </li>
    </ul>
  </div>
</template>

<script setup>
defineProps({
  people: Array
})
</script>

<style scoped>
li:hover {
  background: #eee;
}
</style>

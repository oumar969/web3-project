
<script setup>
import { ref, reactive } from "vue"
import PersonList from "./components/PersonList.vue"
import PersonDetail from "./components/PersonDetail.vue"

const people = reactive([
  { id: 1, name: "Ali", age: 22 },
  { id: 2, name: "Sara", age: 25 },
  { id: 3, name: "Omar", age: 27 }
])

const selected = ref(null)// ref() hjelper til at holde styr på den valgte person

function selectPerson(person) {
  selected.value = person
}
function clearSelection() {
  selected.value = null
}
</script>


<template>
  <div id="app">
    <h1>Vue Components Example</h1>

    <!-- Brug af vores components -->
    <PersonList :people="people" @person-selected="selectPerson" />
    <PersonDetail :person="selected" @clear="clearSelection" />
  </div>
</template>

<style>
#app {
  font-family: Arial, sans-serif;
  margin: 20px;
}
</style>

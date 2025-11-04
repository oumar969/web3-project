<template>
  <div class="page">
    <header><slot name="header"></slot></header>
    <main><slot name="body"></slot></main>
  </div>
</template>

<style scoped>
.page {
  font-family: Arial;
  margin: 20px;
}
header {
  background: #ddd;
  padding: 10px;
  border-radius: 6px;
}
main {
  margin-top: 15px;
}
</style>

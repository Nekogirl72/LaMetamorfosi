<script setup>
</script>

<template>
  <main class="contenedor-obra">
    <RouterView />
  </main>
</template>

<style>
.contenedor-obra {
  width: 100vw;
  height: 100vh;
  overflow: hidden;
}

.pantalla {
  width: 100%;
  height: 100%;
  background-size: cover;
  background-position: center;
  background-color: #e8e4dc;
  display: flex;
  flex-direction: column;
  justify-content: flex-end;
  align-items: center;
  padding: 2rem;
  position: relative;
}
</style>
<script setup>
import { useRouter } from 'vue-router';

const router = useRouter();

function empezarHistoria() {
  router.push('/historia/inicio_eco');
}
</script>

<template>
  <section class="pantalla intro" aria-label="Introducción de la obra">
    <div class="paper caja-intro">
      <p class="etiqueta-obra">Laia i Beatriz</p>
      <h1>ECO</h1>

      <button type="button" class="paper-btn btn-primary" @click="empezarHistoria">
        Començar experiència →
      </button>
    </div>
  </section>
</template>

<style scoped>
.intro {
  justify-content: center;
  background-color: #f4f1ea;
}

.intro .caja-intro {
  max-width: 580px;
  width: 100%;
  text-align: center;
  padding: 2rem 1.75rem;
  background-color: #ffffff;
  color: #1e1e1e;
}

.intro .etiqueta-obra {
  font-size: 0.85rem;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  margin-bottom: 0.5rem;
  opacity: 0.8;
}
</style>
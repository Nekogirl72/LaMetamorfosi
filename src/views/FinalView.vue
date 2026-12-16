
<script setup>
import { computed } from 'vue';

const props = defineProps({
  escena: {
    type: Object,
    required: true
  }
});

defineEmits(['reiniciar']);

const estiloFondo = computed(() => {
  if (!props.escena.imagen) return {};

  const base = import.meta.env.BASE_URL || '/';
  const rutaRelativa = props.escena.imagen.replace(/^\/+/, '');

  return {
    backgroundImage: `url("${encodeURI(`${base}${rutaRelativa}`)}")`
  };
});
</script>

<template>
  <section
    class="pantalla final"
    role="button"
    tabindex="0"
    :style="estiloFondo"
    :aria-label="escena.alt || 'Final de la història. Fes clic per tornar a començar'"
    @click="$emit('reiniciar')"
    @keydown.enter="$emit('reiniciar')"
    @keydown.space.prevent="$emit('reiniciar')"
  ></section>
</template>

<style scoped>
.final {
  min-height: 100vh;
  width: 100%;
  background-size: cover;
  background-position: center;
  background-repeat: no-repeat;
  cursor: pointer;
}
</style>

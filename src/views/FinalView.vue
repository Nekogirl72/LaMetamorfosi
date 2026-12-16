<script setup>
defineProps({
  escena: {
    type: Object,
    required: true
  }
});

defineEmits(['reiniciar']);
</script>

<template>
  <section
    class="pantalla final"
    role="button"
    tabindex="0"
    :style="{ backgroundImage: `url('${encodeURI(escena.imagen)}')` }"
    :aria-label="escena.alt || 'Final de la història. Fes clic per tornar a començar'"
    @click="$emit('reiniciar')"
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
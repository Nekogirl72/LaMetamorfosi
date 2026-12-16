<script setup>
import { ref, computed, watch, onMounted, onBeforeUnmount } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import gsap from 'gsap';
import escenas from '../data/historia.json';
import FinalView from './FinalView.vue';

const route = useRoute();
const router = useRouter();

const historial = ref([]);
const cajaRef = ref(null);
const animacionesPausadas = ref(false);
let animacionActiva = null;

const escenaActualId = computed(() => route.params.escenaId || 'inicio_eco');
const escenaActual = computed(() => escenas[escenaActualId.value] || escenas.inicio_eco);

const estiloFondo = computed(() => {
  if (!escenaActual.value.imagen) return {};
  const base = import.meta.env.BASE_URL || '/';
  const rutaRelativa = escenaActual.value.imagen.replace(/^\/+/, '');
  return { backgroundImage: `url("${encodeURI(`${base}${rutaRelativa}`)}")` };
});

const tieneCajaContenido = computed(() => {
  const escena = escenaActual.value;
  return Boolean(
    escena.texto ||
    escena.textoEsquerra ||
    escena.textoDreta ||
    escena.tipo === 'decision' ||
    escena.tipo === 'continuar'
  );
});

function reiniciarHistoria() {
  historial.value = [];
  router.push('/');
}

function avanzarA(destinoId) {
  if (!destinoId) return;

  historial.value.push(escenaActualId.value);
  router.push({ name: 'historia', params: { escenaId: destinoId } });
}

function volverAtras() {
  if (historial.value.length === 0) return;

  router.push({
    name: 'historia',
    params: { escenaId: historial.value.pop() }
  });
}

function manejarTeclado(evento) {
  const escena = escenaActual.value;
  const esBoton = document.activeElement?.tagName === 'BUTTON';

  if (evento.key === 'Escape' || evento.key === 'Backspace') {
    if (historial.value.length > 0) {
      evento.preventDefault();
      volverAtras();
    }
    return;
  }

  const esEnterOEspacio = evento.key === 'Enter' || evento.key === ' ';

  if (esEnterOEspacio && !esBoton) {
    if (escena.esFinal) {
      evento.preventDefault();
      reiniciarHistoria();
    } else if (escena.tipo === 'continuar' || escena.tipo === 'portada') {
      evento.preventDefault();
      avanzarA(escena.siguiente);
    }
    return;
  }

  if (escena.tipo === 'decision' && /^[1-9]$/.test(evento.key)) {
    const opcion = escena.opciones?.[Number(evento.key) - 1];
    if (opcion) {
      evento.preventDefault();
      avanzarA(opcion.destino);
    }
  }
}

function animarEscena() {
  if (!cajaRef.value) return;

  animacionActiva?.kill();

  if (animacionesPausadas.value) {
    gsap.set(cajaRef.value, { opacity: 1, y: 0 });
    return;
  }

  animacionActiva = gsap.fromTo(
    cajaRef.value,
    { opacity: 0, y: 24 },
    { opacity: 1, y: 0, duration: 0.75, ease: 'power2.out', clearProps: 'transform' }
  );
}

function alternarAnimaciones() {
  animacionesPausadas.value = !animacionesPausadas.value;
  animarEscena();
}

watch(escenaActualId, () => {
  requestAnimationFrame(animarEscena);
});

onMounted(() => {
  animarEscena();
  window.addEventListener('keydown', manejarTeclado);
});

onBeforeUnmount(() => {
  window.removeEventListener('keydown', manejarTeclado);
  animacionActiva?.kill();
});
</script>

<template>
  <FinalView
    v-if="escenaActual.esFinal"
    :escena="escenaActual"
    @reiniciar="reiniciarHistoria"
  />

  <section
    v-else
    class="pantalla experiencia"
    :class="{ 'es-portada': escenaActual.tipo === 'portada' }"
    :style="estiloFondo"
    role="img"
    :aria-label="escenaActual.alt || escenaActual.titol || 'Escena de la historia'"
  >
    <div class="barra-superior">
      <button
        v-if="historial.length > 0"
        class="paper-btn btn-small"
        @click="volverAtras"
      >
        ← Desfer decisió
      </button>

      <button
        class="paper-btn btn-small btn-pausar"
        :aria-pressed="animacionesPausadas"
        @click="alternarAnimaciones"
      >
        {{ animacionesPausadas ? '▶ Activar animación' : '⏸ Pausar animació' }}
      </button>
    </div>

    <!-- Portada centrada -->
    <div
      v-if="escenaActual.tipo === 'portada'"
      ref="cajaRef"
      class="paper caja-intro"
    >
      <p v-if="escenaActual.subtitol" class="etiqueta-obra">
        {{ escenaActual.subtitol }}
      </p>

      <h1>{{ escenaActual.titol }}</h1>

      <button
        type="button"
        class="paper-btn btn-primary"
        @click="avanzarA(escenaActual.siguiente)"
      >
        {{ escenaActual.textoBotó || 'Continuar' }}
      </button>
    </div>

    <!-- Escena normal o dividida -->
    <div
      v-else-if="tieneCajaContenido"
      ref="cajaRef"
      class="paper caja-texto"
    >
      <div
        v-if="escenaActual.textoEsquerra || escenaActual.textoDreta"
        class="textos-divididos"
      >
        <div class="columna-texto">
          <p>{{ escenaActual.textoEsquerra }}</p>
        </div>

        <div class="columna-texto">
          <p>{{ escenaActual.textoDreta }}</p>
        </div>
      </div>

      <p v-else-if="escenaActual.texto">
        {{ escenaActual.texto }}
      </p>

      <div v-if="escenaActual.tipo === 'continuar'" class="controles">
        <button
          class="paper-btn btn-continuar"
          @click="avanzarA(escenaActual.siguiente)"
        >
          Continuar →
        </button>
      </div>

      <div v-else-if="escenaActual.tipo === 'decision'" class="controles">
        <button
          v-for="(opcion, index) in escenaActual.opciones"
          :key="index"
          class="paper-btn btn-secondary btn-continuar"
          @click="avanzarA(opcion.destino)"
        >
          {{ opcion.texto }}
        </button>
      </div>
    </div>
  </section>
</template>

<style scoped>
.barra-superior {
  position: absolute;
  top: 1.25rem;
  left: 1.25rem;
  right: 1.25rem;
  display: flex;
  justify-content: space-between;
  gap: 0.75rem;
  pointer-events: none;
  z-index: 2;
}

.barra-superior button {
  pointer-events: auto;
}

.btn-pausar {
  margin-left: auto;
}

.experiencia {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  justify-content: flex-end;
  align-items: center;
  padding-bottom: 0;
}

.experiencia.es-portada {
  justify-content: center;
  padding-bottom: 1.25rem;
  background-color: #f4f1ea;
}

.experiencia .caja-intro {
  max-width: 460px;
  width: 100%;
  text-align: center;
  padding: 1.4rem 1.35rem;
  background-color: #ffffff;
  color: #1e1e1e;
}

.experiencia .etiqueta-obra {
  font-size: 0.85rem;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  margin-bottom: 0.5rem;
  opacity: 0.8;
}

.experiencia .caja-texto {
  max-width: 1000px;
  width: calc(100% - 2.5rem);
  padding: 0.65rem 1.15rem 0.35rem;
  margin-top: auto;
  margin-bottom: 20px;
  background-color: rgba(255, 255, 255, 0.9);
}

.experiencia .caja-texto p {
  white-space: pre-line;
  font-size: 0.88rem;
  line-height: 1.4;
  margin-bottom: 0.25rem;
}

.textos-divididos {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  text-align: justify;
  gap: 4rem;
}

.experiencia .textos-divididos p {
  font-size: 0.84rem;
  line-height: 1.36;
  margin-bottom: 0;
}

@media (max-width: 640px) {
  .experiencia .caja-texto {
    width: calc(100% - 1.5rem);
    padding: 0.6rem 0.9rem 0.3rem;
  }

  .textos-divididos {
    grid-template-columns: 1fr;
    gap: 0.75rem;
  }
}

.controles {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  justify-content: flex-end;
  margin-top: 0.3rem;
}

.btn-continuar {
  font-size: 0.78rem;
  padding: 0.28rem 0.65rem;
  line-height: 1.2;
  margin-bottom: 0;
}
</style>
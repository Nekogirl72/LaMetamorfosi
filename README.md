# Eco y Narciso

Experiencia web interactiva basada en el mito griego de Eco y Narciso. La historia combina ilustraciones en blanco y negro, texto narrativo y decisiones del usuario para recorrer diferentes escenas y finales.

El proyecto se ha desarrollado con Vue 3 y Vite. Las decisiones de cada escena permiten modificar el recorrido de la historia, volver atrás y explorar alternativas.

## Cómo utilizar la experiencia

1. Abrir la aplicación y pulsar **«Començar experiència»**.
2. Leer las escenas y pulsar **Continuar** para avanzar.
3. Cuando aparezca una decisión, elegir una de las opciones disponibles.
4. Usar **Desfer decisió** para volver a la escena anterior.
5. Pulsar la pantalla final para reiniciar la historia.

### Controles de teclado

- **Enter** o **Espacio**: continuar en las escenas con texto.
- **1**, **2**, etc.: elegir una opción en una decisión.
- **Escape** o **Retroceso**: volver a la escena anterior.
- Se puede pausar o activar la animación de entrada desde el botón superior derecho.

## Tecnologías utilizadas

- Vue 3
- Vite
- Vue Router
- GSAP
- PaperCSS
- Firebase Hosting

## Requisitos

- Node.js según la versión indicada en `package.json`: Node.js 22.18 o superior, o 24.12 o superior.
- npm

## Instalación y ejecución

Desde la carpeta del proyecto:

```sh
npm install
npm run dev
```

Vite mostrará en la terminal la dirección local de la aplicación, normalmente `http://localhost:5173`.

## Crear una versión de producción

```sh
npm run build
```

Los archivos preparados para publicar se generarán en la carpeta `dist`.

Para comprobar localmente la versión compilada:

```sh
npm run preview
```

## Estructura del proyecto

- `src/views/IntroView.vue`: pantalla inicial de la experiencia.
- `src/views/ExperienceView.vue`: visualización de escenas, decisiones, controles y navegación.
- `src/views/FinalView.vue`: pantalla final y reinicio.
- `src/data/historia.json`: texto, imágenes, opciones y relaciones entre escenas.
- `src/router/index.js`: rutas de la aplicación.
- `public/FOTOS/`: ilustraciones utilizadas por la historia.
- `firebase.json`: configuración de despliegue con Firebase Hosting.
- `vite.config.js`: configuración del entorno Vite.

## Modificar la historia

Las escenas se encuentran en `src/data/historia.json`. Cada escena puede indicar una imagen, un texto, el tipo de página y su siguiente destino.

- `tipo: "continuar"`: muestra un botón para avanzar.
- `tipo: "decision"`: presenta opciones; cada opción contiene su texto y el identificador de destino.
- `tipo: "portada"`: muestra una pantalla de título.
- `esFinal: true`: identifica la escena final.

Las rutas públicas de las imágenes deben comenzar por `/FOTOS/` y corresponder con los archivos incluidos en `public/FOTOS/`.

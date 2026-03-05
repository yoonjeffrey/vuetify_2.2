<script setup>
import { ref, onMounted } from 'vue'
import AppHeader from './components/AppHeader.vue'
import AppFooter from './components/AppFooter.vue'
import TarjetaConImagen from './components/TarjetaConImagen.vue'
import TablaDeDatos from './components/TablaDeDatos.vue'

// Estado reactivo
const imagen1 = ref({
  url: '',
  autor: '',
})
const imagen2 = ref({
  url: '',
  autor: '',
})
const loading = ref(false)
const error = ref('')

// Función para obtener imágenes de la API de Picsum
async function fetchImagenes() {
  loading.value = true
  error.value = ''

  try {
    // Obtener una página aleatoria para variedad
    const pagina = Math.floor(Math.random() * 10) + 1
    const response = await fetch(
      `https://picsum.photos/v2/list?page=${pagina}&limit=50`
    )

    if (!response.ok) {
      throw new Error(`Error de red: ${response.status} ${response.statusText}`)
    }

    const imagenes = await response.json()

    if (!imagenes || imagenes.length < 2) {
      throw new Error('No se obtuvieron suficientes imágenes de la API.')
    }

    // Seleccionar dos índices aleatorios DIFERENTES
    const indice1 = Math.floor(Math.random() * imagenes.length)
    let indice2 = Math.floor(Math.random() * imagenes.length)
    while (indice2 === indice1) {
      indice2 = Math.floor(Math.random() * imagenes.length)
    }

    const foto1 = imagenes[indice1]
    const foto2 = imagenes[indice2]

    // Construir URLs de imagen por ID con tamaño adecuado
    imagen1.value = {
      url: `https://picsum.photos/id/${foto1.id}/600/400`,
      autor: foto1.author,
    }
    imagen2.value = {
      url: `https://picsum.photos/id/${foto2.id}/600/400`,
      autor: foto2.author,
    }
  } catch (err) {
    error.value =
      err instanceof Error
        ? err.message
        : 'Ocurrió un error inesperado al cargar las imágenes.'
    console.error('Error al obtener imágenes:', err)
  } finally {
    loading.value = false
  }
}

// Cargar imágenes al montar el componente
onMounted(() => {
  fetchImagenes()
})
</script>

<template>
  <v-app>
    <!-- Encabezado -->
    <AppHeader />

    <!-- Contenido Principal -->
    <v-main>
      <v-container class="py-8">
        <!-- Título de sección -->
        <v-row justify="center" class="mb-6">
          <v-col cols="12" class="text-center">
            <h1 class="text-h4 font-weight-bold mb-2">
              Galería Fotográfica
            </h1>
            <p class="text-body-1 text-medium-emphasis">
              Imágenes aleatorias obtenidas en tiempo real desde la API de Picsum
            </p>
          </v-col>
        </v-row>

        <!-- Alerta de error -->
        <v-row v-if="error" justify="center" class="mb-4">
          <v-col cols="12" md="8">
            <v-alert
              type="error"
              variant="tonal"
              closable
              prominent
              @click:close="error = ''"
            >
              <template #title>Error al cargar imágenes</template>
              {{ error }}
            </v-alert>
          </v-col>
        </v-row>

        <!-- Tarjetas de imágenes -->
        <v-row justify="center" class="mb-6">
          <v-col cols="12" sm="6" md="5">
            <TarjetaConImagen
              :imagen-url="imagen1.url"
              titulo="Fotografía 1"
              descripcion="Imagen aleatoria obtenida desde la API de Picsum Photos. Presiona el botón para obtener una nueva imagen."
              :autor="imagen1.autor || 'Cargando...'"
            />
          </v-col>
          <v-col cols="12" sm="6" md="5">
            <TarjetaConImagen
              :imagen-url="imagen2.url"
              titulo="Fotografía 2"
              descripcion="Cada imagen es seleccionada aleatoriamente y muestra el nombre del fotógrafo original."
              :autor="imagen2.autor || 'Cargando...'"
            />
          </v-col>
        </v-row>

        <!-- Botón de actualización -->
        <v-row justify="center" class="mb-8">
          <v-col cols="auto">
            <v-btn
              color="primary"
              size="large"
              :loading="loading"
              :disabled="loading"
              prepend-icon="mdi-refresh"
              rounded="pill"
              elevation="4"
              @click="fetchImagenes"
            >
              Obtener Nuevas Imágenes
            </v-btn>
          </v-col>
        </v-row>

        <v-divider class="mb-8" />

        <!-- Tabla de datos -->
        <v-row justify="center">
          <v-col cols="12" md="10">
            <TablaDeDatos />
          </v-col>
        </v-row>
      </v-container>
    </v-main>

    <!-- Pie de página -->
    <AppFooter />
  </v-app>
</template>

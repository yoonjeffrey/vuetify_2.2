<script setup>
import { ref, onMounted } from 'vue'

// Estado reactivo
const perros = ref([])
const loading = ref(false)
const error = ref('')
const cantidad = ref(6)

// Función para extraer el nombre de la raza desde la URL de Dog CEO
function extraerRaza(url) {
  // URL format: https://images.dog.ceo/breeds/BREED-SUBBREED/image.jpg
  const partes = url.split('/')
  const indiceBreeds = partes.indexOf('breeds')
  if (indiceBreeds !== -1 && partes[indiceBreeds + 1]) {
    return partes[indiceBreeds + 1]
      .split('-')
      .map((p) => p.charAt(0).toUpperCase() + p.slice(1))
      .join(' ')
  }
  return 'Desconocida'
}

// Función para obtener imágenes de perros de la API Dog CEO
async function fetchPerros() {
  loading.value = true
  error.value = ''

  try {
    const response = await fetch(
      `https://dog.ceo/api/breeds/image/random/${cantidad.value}`
    )

    if (!response.ok) {
      throw new Error(`Error de red: ${response.status} ${response.statusText}`)
    }

    const data = await response.json()

    if (data.status !== 'success' || !data.message || data.message.length === 0) {
      throw new Error('No se obtuvieron imágenes de la API de Dog CEO.')
    }

    perros.value = data.message.map((url) => ({
      url,
      raza: extraerRaza(url),
    }))
  } catch (err) {
    error.value =
      err instanceof Error
        ? err.message
        : 'Ocurrió un error inesperado al cargar las imágenes.'
    console.error('Error al obtener imágenes de perros:', err)
  } finally {
    loading.value = false
  }
}

// Cargar imágenes al montar el componente
onMounted(() => {
  fetchPerros()
})
</script>

<template>
  <v-container class="py-8">
    <!-- Título de sección -->
    <v-row justify="center" class="mb-6">
      <v-col cols="12" class="text-center">
        <h1 class="text-h4 font-weight-bold mb-2">
          <v-icon icon="mdi-dog" size="large" class="mr-2" />
          Galería de Perros
        </h1>
        <p class="text-body-1 text-medium-emphasis">
          Imágenes aleatorias obtenidas en tiempo real desde la API de Dog CEO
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

    <!-- Selector de cantidad -->
    <v-row justify="center" class="mb-4">
      <v-col cols="12" sm="6" md="4">
        <v-select
          v-model="cantidad"
          :items="[3, 6, 9, 12]"
          label="Cantidad de imágenes"
          variant="outlined"
          density="comfortable"
          prepend-inner-icon="mdi-image-multiple"
          hide-details
        />
      </v-col>
    </v-row>

    <!-- Botón de carga -->
    <v-row justify="center" class="mb-6">
      <v-col cols="auto">
        <v-btn
          color="primary"
          size="large"
          :loading="loading"
          :disabled="loading"
          prepend-icon="mdi-refresh"
          rounded="pill"
          elevation="4"
          @click="fetchPerros"
        >
          Cargar Más Perros
        </v-btn>
      </v-col>
    </v-row>

    <!-- Grid de tarjetas de perros -->
    <v-row justify="center">
      <v-col
        v-for="(perro, index) in perros"
        :key="index"
        cols="12"
        sm="6"
        md="4"
      >
        <v-card class="mx-auto tarjeta-perro" elevation="8" rounded="lg">
          <v-img
            :src="perro.url"
            height="250"
            cover
            class="align-end"
            gradient="to bottom, rgba(0,0,0,0), rgba(0,0,0,0.5)"
          >
            <v-card-title class="text-white text-subtitle-1 font-weight-bold">
              <v-icon icon="mdi-paw" size="small" class="mr-1" />
              {{ perro.raza }}
            </v-card-title>
          </v-img>
        </v-card>
      </v-col>
    </v-row>

    <!-- Skeleton loaders cuando está cargando -->
    <v-row v-if="loading && perros.length === 0" justify="center">
      <v-col
        v-for="n in cantidad"
        :key="'skeleton-' + n"
        cols="12"
        sm="6"
        md="4"
      >
        <v-skeleton-loader type="card" />
      </v-col>
    </v-row>
  </v-container>
</template>

<style scoped>
.tarjeta-perro {
  transition: transform 0.3s ease, box-shadow 0.3s ease;
}
.tarjeta-perro:hover {
  transform: translateY(-6px);
  box-shadow: 0 12px 28px rgba(124, 77, 255, 0.25) !important;
}
</style>

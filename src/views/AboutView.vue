<script setup>
import { ref, onMounted, onUpdated, onUnmounted, onBeforeMount } from 'vue'
const titulo = ref('Componente de Ejemplo')
const contador = ref(0)
const mensaje = ref('Hola desde setup')

// Métodos
function incrementar() {
  contador.value++
}

// Todo esto se ejecuta en la fase de creación
console.log('📦 setup() - Inicializando componente')

// Definición de estado reactivo


// Configuración inicial
console.log('⚙️ Configurando propiedades')

onBeforeMount(() => {
  console.log('🔄 onBeforeMount - Antes de montar')
})

onMounted(() => {
  console.log('✅ onMounted - Componente montado')
})
onUpdated(() => {
  console.log('🔄 Componente actualizado, contador:', contador.value)
})

onUnmounted(() => {
  console.log('❌ Componente desmontado del DOM')
})
</script>

<template>
  <v-container class="py-8">
    <v-row justify="center" class="mb-6">
      <v-col cols="12" class="text-center">
        <h1 class="text-h4 font-weight-bold mb-2">Vue Lifecycle Hooks Demo</h1>
        <p class="text-body-1 text-medium-emphasis">
          Abre la consola del navegador (F12) para ver los mensajes de los hooks del ciclo de vida
        </p>
      </v-col>
    </v-row>

    <v-row justify="center">
      <v-col cols="12" sm="8" md="6">
        <v-card elevation="8" rounded="lg" class="pa-6">
          <v-card-title class="text-h5 font-weight-bold text-center">
            {{ titulo }}
          </v-card-title>

          <v-card-text class="text-center">
            <div class="text-body-1 mb-4">{{ mensaje }}</div>

            <v-chip color="primary" size="x-large" class="mb-4">
              <v-icon start icon="mdi-counter" />
              Contador: {{ contador }}
            </v-chip>
          </v-card-text>

          <v-card-actions class="justify-center">
            <v-btn
              color="primary"
              size="large"
              prepend-icon="mdi-plus"
              rounded="pill"
              elevation="4"
              @click="incrementar"
            >
              Incrementar
            </v-btn>
          </v-card-actions>
        </v-card>
      </v-col>
    </v-row>

    <v-row justify="center" class="mt-6">
      <v-col cols="12" sm="8" md="6">
        <v-alert type="info" variant="tonal" prominent>
          <template #title>Hooks registrados</template>
          <ul class="mt-2">
            <li><strong>setup()</strong> — Se ejecuta al crear el componente</li>
            <li><strong>onBeforeMount()</strong> — Antes de montar en el DOM</li>
            <li><strong>onMounted()</strong> — Componente montado en el DOM</li>
            <li><strong>onUpdated()</strong> — Cuando se actualiza el estado reactivo</li>
            <li><strong>onUnmounted()</strong> — Al salir de esta página</li>
          </ul>
        </v-alert>
      </v-col>
    </v-row>
  </v-container>
</template>

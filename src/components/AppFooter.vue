<script setup>
import { computed } from 'vue'

// Fecha dinámica
const fechaActual = computed(() => {
  return new Date().toLocaleDateString('es-MX', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  })
})

const anioActual = new Date().getFullYear()
</script>

<template>
  <v-footer class="bg-surface pa-6 mt-8">
    <v-container>
      <v-row justify="center" align="center">
        <v-col cols="12" sm="4" class="text-center text-sm-start">
          <div class="text-subtitle-1 font-weight-bold">
            <v-icon icon="mdi-account" class="mr-1" />
            Jeffrey j. Yoon
          </div>
          <div class="text-body-2 text-medium-emphasis">
            Matrícula: 1196854
          </div>
        </v-col>

        <v-col cols="12" sm="4" class="text-center">
          <div class="text-body-2 text-medium-emphasis">
            <v-icon icon="mdi-calendar" size="small" class="mr-1" />
            {{ fechaActual }}
          </div>
        </v-col>

        <v-col cols="12" sm="4" class="text-center text-sm-end">
          <div class="text-body-2 text-medium-emphasis">
            <v-icon icon="mdi-copyright" size="small" class="mr-1" />
            {{ anioActual }} — Desarrollo de Aplicaciones Web
          </div>
        </v-col>
      </v-row>
    </v-container>
  </v-footer>
</template>

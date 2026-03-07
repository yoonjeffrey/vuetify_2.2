<script setup>
import AppHeader from './components/AppHeader.vue'
import AppFooter from './components/AppFooter.vue'
</script>

<template>
  <v-app>
    <!-- Encabezado -->
    <AppHeader />

    <!-- Contenido Principal (Router) -->
    <v-main>
      <router-view />
    </v-main>

    <!-- Pie de página -->
    <AppFooter />
  </v-app>
</template>

<script setup>
// AppHeader - Componente de encabezado con logo y título usando Vuetify
</script>

<template>
  <v-app-bar color="primary" prominent elevation="4">
    <v-avatar class="ml-4" size="48" rounded="0">
      <v-img
        src="https://picsum.photos/seed/logo/100/100"
        alt="Logo"
      />
    </v-avatar>

    <v-app-bar-title class="ml-3 font-weight-bold text-h5">
      Mi Portafolio Fotográfico
    </v-app-bar-title>

    <v-spacer />

    <v-btn icon="mdi-github" variant="text" href="https://github.com/yoonjeffrey/vuetify_2.2" target="_blank" />
  </v-app-bar>
</template>

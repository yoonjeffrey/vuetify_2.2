<script setup>
// AppHeader - Componente de encabezado con logo, título y navegación usando Vuetify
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

    <!-- Navegación -->
    <v-btn to="/" variant="text" prepend-icon="mdi-home">Inicio</v-btn>
    <v-btn to="/about" variant="text" prepend-icon="mdi-information">About</v-btn>
    <v-btn to="/perros" variant="text" prepend-icon="mdi-dog">Perros</v-btn>

    <v-btn icon="mdi-github" variant="text" href="https://github.com/yoonjeffrey/vuetify_2.2" target="_blank" />
  </v-app-bar>
</template>

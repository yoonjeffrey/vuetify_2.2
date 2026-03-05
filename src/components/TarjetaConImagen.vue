<script setup>
// TarjetaConImagen - Componente reutilizable de tarjeta con imagen de Picsum

defineProps({
  imagenUrl: {
    type: String,
    required: true,
  },
  titulo: {
    type: String,
    required: true,
  },
  descripcion: {
    type: String,
    required: true,
  },
  autor: {
    type: String,
    required: true,
  },
})
</script>

<template>
  <v-card class="mx-auto tarjeta" elevation="8" rounded="lg" max-width="500">
    <v-img
      :src="imagenUrl"
      height="280"
      cover
      class="align-end"
      gradient="to bottom, rgba(0,0,0,0), rgba(0,0,0,0.6)"
    >
      <v-card-title class="text-white text-h6 font-weight-bold">
        {{ titulo }}
      </v-card-title>
    </v-img>

    <v-card-subtitle class="pt-3">
      <v-icon icon="mdi-camera" size="small" class="mr-1" />
      Foto por: {{ autor }}
    </v-card-subtitle>

    <v-card-text class="text-body-2">
      {{ descripcion }}
    </v-card-text>
  </v-card>
</template>

<style scoped>
.tarjeta {
  transition: transform 0.3s ease, box-shadow 0.3s ease;
}
.tarjeta:hover {
  transform: translateY(-6px);
  box-shadow: 0 12px 28px rgba(124, 77, 255, 0.25) !important;
}
</style>

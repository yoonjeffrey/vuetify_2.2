<script setup>
// TablaDeDatos - Tabla de habilidades técnicas del estudiante

const habilidades = [
  { habilidad: 'JavaScript / TypeScript', nivel: 'Avanzado', experiencia: '0.2 años' },
  { habilidad: 'Vue.js', nivel: 'Intermedio', experiencia: '3 dia' },
  { habilidad: 'HTML & CSS', nivel: 'pro', experiencia: '1/2 año' },
  { habilidad: 'Node.js', nivel: 'Intermedio', experiencia: '2 semanas' },
  { habilidad: 'Git & GitHub', nivel: 'Avanzado', experiencia: '2 años' },
  { habilidad: 'Python', nivel: 'Intermedio', experiencia: '2 años' },
]
</script>

<template>
  <v-card elevation="4" rounded="lg">
    <v-card-title class="text-h6 pa-4">
      <v-icon icon="mdi-code-tags" class="mr-2" />
      Habilidades Técnicas
    </v-card-title>

    <v-table>
      <thead>
        <tr>
          <th class="text-left text-subtitle-2 font-weight-bold">Habilidad</th>
          <th class="text-left text-subtitle-2 font-weight-bold">Nivel</th>
          <th class="text-left text-subtitle-2 font-weight-bold">Experiencia</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="(item, index) in habilidades" :key="index">
          <td>{{ item.habilidad }}</td>
          <td>
            <v-chip
              :color="item.nivel === 'Avanzado' ? 'primary' : 'secondary'"
              size="small"
              label
            >
              {{ item.nivel }}
            </v-chip>
          </td>
          <td>{{ item.experiencia }}</td>
        </tr>
      </tbody>
    </v-table>
  </v-card>
</template>

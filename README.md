# 📸 Mi Portafolio Fotográfico

Aplicación web de portafolio fotográfico desarrollada con **Vue 3** y **Vuetify 3**. Consume imágenes aleatorias desde la **API de Picsum** y permite actualizarlas dinámicamente.

## 📋 Descripción

Esta aplicación permite visualizar fotografías aleatorias obtenidas en tiempo real desde la API de Picsum Photos. Incluye un botón interactivo para obtener nuevas imágenes, mostrando los metadatos del autor de cada fotografía. Además, cuenta con una tabla de habilidades técnicas del estudiante.

## 🖼️ Captura de Pantalla

> TODO: Agregar captura de pantalla de la aplicación funcionando

## 🚀 Instalación y Ejecución

```bash
# Clonar el repositorio
git clone <URL_DEL_REPOSITORIO>
cd vue-project

# Instalar dependencias
npm install

# Ejecutar en modo desarrollo
npm run dev
```

La aplicación estará disponible en `http://localhost:5173`

## 🛠️ Tecnologías Utilizadas

- **Vue 3** — Framework de JavaScript con Composition API (`<script setup>`)
- **Vuetify 3** — Librería de componentes UI Material Design
- **Vite** — Build tool y dev server
- **Fetch API** — Para consumir la API REST de Picsum
- **Material Design Icons** — Iconografía (`@mdi/font`)

## 📁 Estructura del Proyecto

```
vue-project/
├── public/
│   └── favicon.ico
├── src/
│   ├── assets/
│   │   └── main.css
│   ├── components/
│   │   ├── AppHeader.vue        # Barra de encabezado con logo y título
│   │   ├── AppFooter.vue        # Pie de página con datos del estudiante
│   │   ├── TarjetaConImagen.vue # Tarjeta reutilizable con imagen de API
│   │   └── TablaDeDatos.vue     # Tabla de habilidades técnicas
│   ├── plugins/
│   │   └── vuetify.js           # Configuración de Vuetify
│   ├── App.vue                  # Componente principal con lógica de API
│   └── main.ts                  # Punto de entrada
├── index.html
├── package.json
├── vite.config.ts
└── README.md
```

## 🌐 Integración con la API

La aplicación utiliza la **API de Picsum Photos** (`https://picsum.photos/v2/list`) para obtener imágenes aleatorias con sus metadatos:

1. Se realiza una petición `fetch` con `async/await` al endpoint de lista
2. Se seleccionan **dos imágenes diferentes** aleatoriamente del array de resultados
3. Se construyen las URLs de imagen usando el ID: `https://picsum.photos/id/{id}/600/400`
4. Se extraen los nombres de los autores para mostrarlos en las tarjetas
5. Se manejan errores de red con `try/catch` y se muestran mensajes al usuario con `v-alert`

## 👤 Autor

- **Nombre:** Jeffrey Yoon
- **Matrícula:** 000000
- **Asignatura:** Desarrollo de Aplicaciones Web

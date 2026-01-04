<script setup lang="ts">
import { useRoute } from 'vue-router'
import { pokemonRoute } from '../router'

const route = useRoute()

const routeLinks =
  pokemonRoute.children?.map(({ name, path, props }) => {
    return {
      name: name?.toString() ?? '',
      path: path,
      title: (props as { title: string }).title
    }
  }) || []

// Filtrar el ID de la lista de navegación para que se vea más limpia
// Pero el usuario pidió que todas las rutas estén disponibles.
// Dejaré solo Listado y Búsqueda en los tabs, ya que 'by/:id' requiere un parámetro.
const tabLinks = routeLinks.filter((link) => link.name !== 'pokemon-id')
</script>

<template>
  <div class="pokemon-layout">
    <div class="tabs-container glass">
      <RouterLink
        v-for="link in tabLinks"
        :key="link.name"
        :to="{ name: link.name }"
        class="tab-link"
      >
        {{ link.title }}
      </RouterLink>
    </div>

    <div class="view-content">
      <RouterView />
    </div>
  </div>
</template>

<style scoped>
.pokemon-layout {
  width: 100%;
}

.tabs-container {
  display: flex;
  justify-content: center;
  gap: 1rem;
  padding: 0.5rem;
  border-radius: 15px;
  margin-bottom: 2rem;
  width: fit-content;
  margin-left: auto;
  margin-right: auto;
}

.tab-link {
  text-decoration: none;
  color: var(--text-muted);
  padding: 8px 24px;
  border-radius: 10px;
  font-weight: 600;
  transition: all 0.2s;
}

.tab-link:hover {
  color: var(--text-main);
  background: rgba(255, 255, 255, 0.05);
}

.tab-link.router-link-active {
  background: var(--primary);
  color: white;
}

.view-content {
  animation: fadeIn 0.4s ease-out;
}

@keyframes fadeIn {
  from {
    opacity: 0;
    transform: translateY(10px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}
</style>

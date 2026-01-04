<script setup lang="ts">
import { ref } from 'vue'
import { usePokemons } from '../composables/usePokemons'

const page = ref(1)
const { data: pokemons, isLoading, isError, error, isFetching } = usePokemons(page)

const nextPage = () => page.value++
const prevPage = () => {
  if (page.value > 1) page.value--
}
</script>

<template>
  <div class="pokemon-list-container">
    <div class="header-section">
      <h1 class="text-gradient">Listado de Pokémon</h1>
      <div class="pagination-controls glass">
        <button @click="prevPage" :disabled="page <= 1 || isFetching" class="btn-nav">
          Anterior
        </button>
        <span class="page-indicator">Página {{ page }}</span>
        <button @click="nextPage" :disabled="isFetching" class="btn-nav">Siguiente</button>
      </div>
    </div>

    <!-- Loading State -->
    <div v-if="isLoading" class="loading-grid">
      <div v-for="i in 8" :key="i" class="card-skeleton glass"></div>
    </div>

    <!-- Error State -->
    <div v-else-if="isError" class="error-msg glass">
      <p>❌ Error al cargar pokémons: {{ error?.message }}</p>
    </div>

    <!-- Data Grid -->
    <div v-else class="pokemon-grid">
      <div v-if="isFetching" class="fetching-overlay">Actualizando...</div>

      <RouterLink
        v-for="pokemon in pokemons"
        :key="pokemon.id"
        :to="{ name: 'pokemon-id', params: { id: pokemon.id } }"
        class="pokemon-card glass"
      >
        <img :src="pokemon.sprites.front_default" :alt="pokemon.name" class="pokemon-img" />
        <div class="pokemon-info">
          <span class="pokemon-number">#{{ pokemon.id }}</span>
          <h3 class="pokemon-name">{{ pokemon.name }}</h3>
          <div class="types">
            <span
              v-for="t in pokemon.types"
              :key="t.type.name"
              class="type-badge"
              :class="t.type.name"
            >
              {{ t.type.name }}
            </span>
          </div>
        </div>
      </RouterLink>
    </div>
  </div>
</template>

<style scoped>
.pokemon-list-container {
  padding-bottom: 2rem;
}

.header-section {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 2rem;
  flex-wrap: wrap;
  gap: 1rem;
}

.pagination-controls {
  display: flex;
  align-items: center;
  gap: 1.5rem;
  padding: 0.5rem 1rem;
  border-radius: 12px;
}

.btn-nav {
  background: var(--primary);
  color: white;
  border: none;
  padding: 8px 16px;
  border-radius: 8px;
  font-weight: 600;
}

.btn-nav:disabled {
  opacity: 0.4;
  cursor: not-allowed;
}

.page-indicator {
  font-weight: bold;
  color: var(--text-main);
}

.pokemon-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
  gap: 1.5rem;
  position: relative;
}

.fetching-overlay {
  position: absolute;
  top: -40px;
  right: 0;
  color: var(--primary);
  font-weight: bold;
  font-size: 0.9rem;
}

.pokemon-card {
  text-decoration: none;
  padding: 1.5rem;
  border-radius: 20px;
  display: flex;
  flex-direction: column;
  align-items: center;
  transition: all 0.3s ease;
  border: 1px solid var(--border-color);
}

.pokemon-card:hover {
  transform: translateY(-8px);
  border-color: var(--primary);
  box-shadow: 0 10px 20px rgba(66, 184, 131, 0.1);
}

.pokemon-img {
  width: 120px;
  height: 120px;
  filter: drop-shadow(0 5px 15px rgba(0, 0, 0, 0.2));
}

.pokemon-info {
  text-align: center;
  width: 100%;
}

.pokemon-number {
  font-size: 0.8rem;
  color: var(--text-muted);
  font-weight: bold;
}

.pokemon-name {
  text-transform: capitalize;
  margin: 0.2rem 0 0.8rem;
  color: var(--text-main);
}

.types {
  display: flex;
  justify-content: center;
  gap: 5px;
}

.type-badge {
  font-size: 0.7rem;
  padding: 2px 8px;
  border-radius: 10px;
  text-transform: uppercase;
  font-weight: bold;
  color: white;
  background: #777;
}

/* Colors for common types */
.fire {
  background: #ff4422;
}
.water {
  background: #3399ff;
}
.grass {
  background: #77cc55;
}
.electric {
  background: #ffcc33;
  color: #333;
}
.psychic {
  background: #ff5599;
}
.poison {
  background: #aa5599;
}

.loading-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
  gap: 1.5rem;
}

.card-skeleton {
  height: 250px;
  border-radius: 20px;
  animation: pulse 1.5s infinite;
}

@keyframes pulse {
  0% {
    opacity: 0.5;
  }
  50% {
    opacity: 0.8;
  }
  100% {
    opacity: 0.5;
  }
}
</style>

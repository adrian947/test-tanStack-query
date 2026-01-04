<script setup lang="ts">
import { useRoute, useRouter } from 'vue-router'
import { usePokemon } from '../composables/usePokemons'
import { computed } from 'vue'

const route = useRoute()
const router = useRouter()

const id = computed(() => route.params.id as string)
const { data: pokemon, isLoading, isError, error } = usePokemon(id)

const goBack = () => router.back()
</script>

<template>
  <div class="pokemon-detail-container">
    <button @click="goBack" class="btn-back">← Volver</button>

    <div v-if="isLoading" class="loading-state">
      <div class="spinner"></div>
      <p>Capturando datos del Pokémon...</p>
    </div>

    <div v-else-if="isError" class="error-state glass">
      <h2>Pokémon no encontrado</h2>
      <p>{{ error?.message }}</p>
    </div>

    <div v-else-if="pokemon" class="detail-card glass">
      <div class="main-info">
        <div class="image-container">
          <img
            :src="
              pokemon.sprites.other?.['official-artwork'].front_default ||
              pokemon.sprites.front_default
            "
            :alt="pokemon.name"
            class="main-img"
          />
        </div>
        <div class="text-info">
          <span class="id-tag">#{{ pokemon.id }}</span>
          <h1 class="pokemon-name text-gradient">{{ pokemon.name }}</h1>
          <div class="types-row">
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
      </div>

      <div class="stats-grid">
        <div v-for="stat in pokemon.stats" :key="stat.stat.name" class="stat-item">
          <div class="stat-label">
            <span>{{ stat.stat.name }}</span>
            <span>{{ stat.base_stat }}</span>
          </div>
          <div class="stat-bar-bg">
            <div
              class="stat-bar-fill"
              :style="{ width: stat.base_stat / 2 + '%', background: getStatColor(stat.stat.name) }"
            ></div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script lang="ts">
const getStatColor = (name: string) => {
  const colors: Record<string, string> = {
    hp: '#ff5959',
    attack: '#f5ac78',
    defense: '#fae078',
    'special-attack': '#9db7f5',
    'special-defense': '#a7db8d',
    speed: '#fa92b2'
  }
  return colors[name] || '#ccc'
}
</script>

<style scoped>
.pokemon-detail-container {
  max-width: 800px;
  margin: 2rem auto;
}

.btn-back {
  background: transparent;
  border: none;
  color: var(--primary);
  font-weight: bold;
  cursor: pointer;
  margin-bottom: 1rem;
  font-size: 1.1rem;
}

.detail-card {
  padding: 3rem;
  border-radius: 30px;
  display: flex;
  flex-direction: column;
  gap: 3rem;
}

.main-info {
  display: flex;
  align-items: center;
  gap: 3rem;
  flex-wrap: wrap;
}

.image-container {
  flex: 1;
  min-width: 250px;
  display: flex;
  justify-content: center;
}

.main-img {
  width: 300px;
  max-width: 100%;
  filter: drop-shadow(0 10px 30px rgba(0, 0, 0, 0.3));
}

.text-info {
  flex: 1;
}

.id-tag {
  font-size: 1.5rem;
  font-weight: 800;
  color: var(--text-muted);
}

.pokemon-name {
  font-size: 4rem;
  text-transform: capitalize;
  margin: 0.5rem 0 1.5rem;
  line-height: 1;
}

.types-row {
  display: flex;
  gap: 10px;
}

.type-badge {
  padding: 6px 20px;
  border-radius: 50px;
  font-weight: 800;
  text-transform: uppercase;
  color: white;
}

.stats-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 1.5rem;
}

.stat-item {
  font-weight: 600;
}

.stat-label {
  display: flex;
  justify-content: space-between;
  margin-bottom: 5px;
  text-transform: uppercase;
  font-size: 0.8rem;
}

.stat-bar-bg {
  height: 12px;
  background: rgba(255, 255, 255, 0.05);
  border-radius: 10px;
  overflow: hidden;
}

.stat-bar-fill {
  height: 100%;
  border-radius: 10px;
  transition: width 1s ease-out;
}

.loading-state {
  text-align: center;
  padding: 5rem;
}

.spinner {
  width: 50px;
  height: 50px;
  border: 5px solid var(--border-color);
  border-top-color: var(--primary);
  border-radius: 50%;
  margin: 0 auto 1.5rem;
  animation: spin 1s linear infinite;
}

@keyframes spin {
  from {
    transform: rotate(0deg);
  }
  to {
    transform: rotate(360deg);
  }
}

/* Common type colors */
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

@media (max-width: 600px) {
  .main-info {
    flex-direction: column;
    text-align: center;
  }
  .pokemon-name {
    font-size: 2.5rem;
  }
  .types-row {
    justify-content: center;
  }
}
</style>

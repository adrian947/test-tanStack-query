<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'

const searchTerm = ref('')
const router = useRouter()

const onSearch = () => {
  if (!searchTerm.value) return
  router.push({ name: 'pokemon-id', params: { id: searchTerm.value.toLowerCase().trim() } })
}
</script>

<template>
  <div class="search-container">
    <div class="search-box glass">
      <h1>Busca tu Pokémon</h1>
      <p>Ingresa el nombre o el número de la Pokédex</p>

      <form @submit.prevent="onSearch" class="search-form">
        <input
          v-model="searchTerm"
          type="text"
          placeholder="Ej: Pikachu o 25"
          class="search-input"
        />
        <button type="submit" class="btn-search">Buscar</button>
      </form>
    </div>

    <div class="search-hints">
      <div class="hint-card glass" @click="(searchTerm = 'charizard'), onSearch()">
        <span>🔥 Charizard</span>
      </div>
      <div class="hint-card glass" @click="(searchTerm = '94'), onSearch()">
        <span>👻 #94</span>
      </div>
      <div class="hint-card glass" @click="(searchTerm = 'lucario'), onSearch()">
        <span>👊 Lucario</span>
      </div>
    </div>
  </div>
</template>

<style scoped>
.search-container {
  max-width: 600px;
  margin: 4rem auto;
  text-align: center;
}

.search-box {
  padding: 3rem;
  border-radius: 30px;
  margin-bottom: 2rem;
}

h1 {
  font-size: 2.5rem;
  margin-bottom: 0.5rem;
}

p {
  color: var(--text-muted);
  margin-bottom: 2rem;
}

.search-form {
  display: flex;
  gap: 10px;
}

.search-input {
  flex: 1;
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid var(--border-color);
  padding: 1rem 1.5rem;
  border-radius: 15px;
  color: var(--text-main);
  font-size: 1.1rem;
  outline: none;
  transition: all 0.2s;
}

.search-input:focus {
  border-color: var(--primary);
  background: rgba(255, 255, 255, 0.1);
}

.btn-search {
  background: var(--primary);
  color: white;
  border: none;
  padding: 0 2rem;
  border-radius: 15px;
  font-weight: bold;
  cursor: pointer;
}

.search-hints {
  display: flex;
  justify-content: center;
  gap: 1rem;
  flex-wrap: wrap;
}

.hint-card {
  padding: 10px 20px;
  border-radius: 50px;
  cursor: pointer;
  font-size: 0.9rem;
  transition: all 0.2s;
}

.hint-card:hover {
  background: rgba(66, 184, 131, 0.1);
  color: var(--primary);
  border-color: var(--primary);
}
</style>

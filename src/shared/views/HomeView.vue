<script setup lang="ts"></script>

<template>
  <div class="home-container">
    <div class="hero">
      <h1 class="text-gradient">Bienvenido a PokémonApp</h1>
      <p class="subtitle">Explora el mundo Pokémon con el poder de Vue 3 y TanStack Query.</p>

      <div class="action-cards">
        <RouterLink to="/pokemons" class="card glass">
          <h3>Pokémons</h3>
          <p>Lista completa con caché optimizado.</p>
        </RouterLink>
        <RouterLink to="/tanstack-guide" class="card glass">
          <h3>Guía Técnica</h3>
          <p>Aprende a usar Queries y Mutaciones.</p>
        </RouterLink>
      </div>
    </div>
  </div>
</template>

<style scoped>
.home-container {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  min-height: 60vh;
  text-align: center;
}

.hero h1 {
  font-size: 3.5rem;
  font-weight: 800;
  margin-bottom: 0.5rem;
}

.subtitle {
  font-size: 1.2rem;
  margin-bottom: 3rem;
  max-width: 600px;
}

.action-cards {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 1.5rem;
  width: 100%;
}

.card {
  padding: 2rem;
  text-decoration: none;
  border-radius: 20px;
  transition: transform 0.3s ease;
}

.card:hover {
  transform: translateY(-10px);
  border-color: var(--primary);
}

.card h3 {
  color: var(--primary);
  margin-bottom: 0.5rem;
}

.card p {
  font-size: 0.9rem;
}
</style>

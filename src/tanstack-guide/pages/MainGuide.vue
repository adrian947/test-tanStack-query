<script setup lang="ts">
import CrudExample from '../components/CrudExample.vue'
</script>

<template>
  <div class="guide-wrapper">
    <header class="guide-header">
      <h1 class="text-gradient">Maestría en TanStack Query</h1>
      <p>Gestión del estado asíncrono con CRUD Real, Paginación y Prefetching.</p>
    </header>

    <!-- Único Ejemplo: CRUD Real World -->
    <main class="grid-card full-width">
      <CrudExample />
    </main>

    <section class="theory-section glass">
      <h2>Conceptos Fundamentales Aplicados</h2>
      <div class="theory-grid">
        <div class="theory-item">
          <h4>⏳ isLoading</h4>
          <p>
            Es el estado <strong>inicial</strong>. Solo es <code>true</code> cuando no hay datos en
            el caché y se están descargando por primera vez. Ideal para mostrar esqueletos o
            spinners de pantalla completa.
          </p>
        </div>
        <div class="theory-item">
          <h4>📡 isFetching</h4>
          <p>
            Es un estado <strong>global de red</strong>. Es <code>true</code> siempre que haya una
            petición en curso, incluyendo actualizaciones en segundo plano (refetch) o cuando los
            datos del caché se marcan como viejos.
          </p>
        </div>
        <div class="theory-item">
          <h4>🔄 Mutations</h4>
          <p>
            Gestionan <code>POST</code>, <code>PUT</code> y <code>DELETE</code>. Tienen sus propios
            estados <code>isPending</code> independientes para no bloquear la lista principal.
          </p>
        </div>
        <div class="theory-item">
          <h4>🗝️ Query Keys</h4>
          <p>
            Identifican la lista y la página en el caché. Si la llave cambia (por ej. cambiar de
            página), TanStack dispara un nuevo fetch automáticamente.
          </p>
        </div>
      </div>
    </section>
  </div>
</template>

<style scoped>
.guide-wrapper {
  max-width: 1000px;
  margin: 0 auto;
  padding-bottom: 5rem;
}

.guide-header {
  text-align: center;
  margin-bottom: 3rem;
}

.guide-header h1 {
  font-size: 3.5rem;
  font-weight: 800;
  margin-bottom: 1rem;
}

.guide-header p {
  font-size: 1.2rem;
  color: var(--text-muted);
}

.full-width {
  margin-bottom: 3rem;
}

.theory-section {
  padding: 3rem;
  border-radius: 24px;
}

.theory-section h2 {
  text-align: center;
  margin-bottom: 3rem;
}

.theory-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 2rem;
}

.theory-item h4 {
  color: var(--primary);
  margin-bottom: 0.5rem;
}

.theory-item p {
  font-size: 0.9rem;
}
</style>

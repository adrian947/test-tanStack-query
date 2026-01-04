<script setup lang="ts">
import type { RouterLink } from '@/router/list-routes'

interface Props {
  title?: string
  links: RouterLink[]
  isSecondary?: boolean
}

withDefaults(defineProps<Props>(), {
  title: 'CompoApp',
  isSecondary: false
})
</script>

<template>
  <nav class="navbar glass">
    <div class="navbar-container">
      <div class="brand">
        <img alt="Vue logo" class="logo" src="@/assets/logo.svg" width="32" height="32" />
        <span class="brand-name text-gradient">{{ title }}</span>
      </div>

      <div class="nav-links">
        <RouterLink v-for="link of links" :key="link.path" :to="link.path" class="nav-item">
          {{ link.title }}
        </RouterLink>
      </div>

      <div class="nav-actions">
        <!-- Placeholder for extra actions like user profile or theme toggle -->
        <div class="user-badge">
          <div class="avatar"></div>
        </div>
      </div>
    </div>
  </nav>
</template>

<style scoped>
.navbar {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  height: 70px;
  z-index: 1000;
  display: flex;
  align-items: center;
  border-bottom: 1px solid var(--border-color);
  box-shadow: 0 4px 30px rgba(0, 0, 0, 0.1);
}

.navbar-container {
  width: 100%;
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 2rem;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.brand {
  display: flex;
  align-items: center;
  gap: 12px;
}

.brand-name {
  font-size: 1.4rem;
  font-weight: 800;
  letter-spacing: -0.5px;
}

.nav-links {
  display: flex;
  gap: 10px;
  background: rgba(0, 0, 0, 0.1);
  padding: 6px;
  border-radius: 12px;
  border: 1px solid var(--border-color);
}

.nav-item {
  text-decoration: none;
  color: var(--text-muted);
  padding: 8px 16px;
  border-radius: 8px;
  font-weight: 500;
  font-size: 0.95rem;
}

.nav-item:hover {
  color: var(--text-main);
  background: rgba(255, 255, 255, 0.05);
}

.nav-item.router-link-active {
  color: var(--primary);
  background: rgba(66, 184, 131, 0.1);
  box-shadow: 0 2px 10px rgba(66, 184, 131, 0.1);
}

.nav-actions {
  display: flex;
  align-items: center;
}

.avatar {
  width: 35px;
  height: 35px;
  background: linear-gradient(135deg, var(--primary), var(--accent));
  border-radius: 50%;
  cursor: pointer;
  border: 2px solid var(--border-color);
}

@media (max-width: 768px) {
  .nav-links {
    display: none; /* Simplification for small screens */
  }
}
</style>

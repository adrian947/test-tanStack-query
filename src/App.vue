<script setup lang="ts">
import { RouterView } from 'vue-router'

import NavBar from '@/shared/components/NavBar.vue'
import { routerLinks } from '@/router/list-routes'
import { VueQueryDevtools } from '@tanstack/vue-query-devtools'
</script>

<template>
  <div id="app-content">
    <NavBar title="PokémonApp" :links="routerLinks" />

    <main class="main-content">
      <RouterView />
    </main>

    <VueQueryDevtools />
  </div>
</template>

<style scoped>
#app-content {
  display: flex;
  flex-direction: column;
  min-height: 100vh;
}
</style>

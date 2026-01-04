<script setup lang="ts">
import { ref, watch, computed } from 'vue'
import {
  useLocalTodos,
  useCreateLocalTodo,
  useUpdateLocalTodo,
  useDeleteLocalTodo
} from '../composables/useTanstackQueries'
import type { Todo } from '../api/api'

const page = ref(1)
const newTodoTitle = ref('')
const editingId = ref<string | null>(null)
const editingTitle = ref('')

const { isLoading, isError, data, error, isFetching, prefetchNextPage } = useLocalTodos(page)

// Calcular páginas totales
const totalPages = computed(() => {
  if (!data.value) return 1
  return Math.ceil(data.value.total / 3)
})

const createMutation = useCreateLocalTodo()
const updateMutation = useUpdateLocalTodo()
const deleteMutation = useDeleteLocalTodo()

const onAddTodo = () => {
  if (!newTodoTitle.value.trim()) return
  createMutation.mutate(
    { title: newTodoTitle.value, completed: false },
    {
      onSuccess: () => {
        newTodoTitle.value = ''
        page.value = 1
      }
    }
  )
}

const onStartEdit = (todo: Todo) => {
  editingId.value = todo.id!
  editingTitle.value = todo.title
}

const onCancelEdit = () => {
  editingId.value = null
  editingTitle.value = ''
}

const onSaveEdit = (todo: Todo) => {
  if (!editingTitle.value.trim()) return
  updateMutation.mutate(
    { ...todo, title: editingTitle.value },
    {
      onSuccess: () => {
        editingId.value = null
      }
    }
  )
}

const onToggleTodo = (todo: Todo) => {
  updateMutation.mutate({ ...todo, completed: !todo.completed })
}

const onDeleteTodo = (id: string) => {
  deleteMutation.mutate(id)
}

// Prefetching logic
const onMouseEnterNext = () => {
  if (page.value < totalPages.value) prefetchNextPage(page.value + 1)
}

watch(page, (newPage) => {
  if (newPage < totalPages.value) prefetchNextPage(newPage + 1)
})
</script>

<template>
  <div class="crud-container">
    <div class="card-header">
      <h3 class="flex items-center gap-2">
        <span class="icon">🚀</span>
        Gestión de Tareas Locales

        <!-- Indicador de Sincronización visible -->
        <div
          v-if="isFetching"
          class="fetching-badge"
          title="TanStack Query está sincronizando en segundo plano..."
        >
          <span class="fetching-dot"></span>
          <span class="fetching-text">Sincronizando...</span>
        </div>
      </h3>
      <p class="subtitle">CRUD completo con TanStack Query y JSON Server.</p>
    </div>

    <!-- Input para nuevo Todo -->
    <div class="input-group">
      <input
        v-model="newTodoTitle"
        type="text"
        placeholder="Añadir nueva tarea..."
        @keyup.enter="onAddTodo"
        :disabled="createMutation.isPending.value"
      />
      <button class="btn-primary" @click="onAddTodo" :disabled="createMutation.isPending.value">
        <span v-if="createMutation.isPending.value" class="mini-spinner"></span>
        {{ createMutation.isPending.value ? 'Guardando...' : 'Añadir' }}
      </button>
    </div>

    <div v-if="isLoading" class="loading-state">
      <div class="spinner"></div>
      <p>Cargando tareas...</p>
    </div>

    <div v-else-if="isError" class="error-state">
      <p>⚠️ Error: {{ (error as any)?.message }}</p>
    </div>

    <div v-else class="todo-list">
      <!-- <TransitionGroup name="list"> -->
      <div
        v-for="todo in data?.data"
        :key="todo.id"
        class="todo-item"
        :class="{
          completed: todo.completed,
          'is-mutating':
            (updateMutation.isPending.value && updateMutation.variables.value?.id === todo.id) ||
            (deleteMutation.isPending.value && deleteMutation.variables.value === todo.id)
        }"
      >
        <!-- Modo Edición -->
        <div v-if="editingId === todo.id" class="edit-mode">
          <input v-model="editingTitle" class="edit-input" @keyup.enter="onSaveEdit(todo)" />
          <div class="edit-actions">
            <button
              class="btn-save"
              @click="onSaveEdit(todo)"
              :disabled="updateMutation.isPending.value"
            >
              <span v-if="updateMutation.isPending.value" class="mini-spinner"></span>
              ✔
            </button>
            <button class="btn-cancel" @click="onCancelEdit">✖</button>
          </div>
        </div>

        <!-- Modo Normal -->
        <template v-else>
          <div class="todo-content">
            <div class="checkbox" :class="{ checked: todo.completed }" @click="onToggleTodo(todo)">
              <span v-if="todo.completed">✓</span>
            </div>
            <span class="todo-title" @dblclick="onStartEdit(todo)">{{ todo.title }}</span>
          </div>

          <div class="todo-actions">
            <button class="btn-icon" @click="onStartEdit(todo)" title="Editar">✏️</button>
            <button class="btn-delete" @click="onDeleteTodo(todo.id!)" title="Borrar">✕</button>
          </div>
        </template>

        <!-- Overlay de Bloqueo durante mutación -->
        <div
          v-if="
            (updateMutation.isPending.value && updateMutation.variables.value?.id === todo.id) ||
            (deleteMutation.isPending.value && deleteMutation.variables.value === todo.id)
          "
          class="mutation-overlay"
        >
          <div class="mini-spinner"></div>
        </div>
      </div>
      <!-- </TransitionGroup> -->

      <div v-if="data?.data.length === 0" class="empty-state">No hay tareas pendientes.</div>
    </div>

    <!-- Paginación -->
    <div class="pagination-controls">
      <button :disabled="page === 1" @click="page--" class="btn-nav">←</button>
      <span class="page-info">Página {{ page }} de {{ totalPages }}</span>
      <button
        @click="page++"
        @mouseenter="onMouseEnterNext"
        class="btn-nav"
        :disabled="page >= totalPages"
      >
        →
      </button>
    </div>
  </div>
</template>

<style scoped>
.crud-container {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
}

.subtitle {
  font-size: 0.9rem;
  color: var(--text-muted);
}

.fetching-badge {
  display: flex;
  align-items: center;
  gap: 8px;
  background: rgba(var(--primary-rgb), 0.1);
  padding: 4px 12px;
  border-radius: 20px;
  border: 1px solid rgba(var(--primary-rgb), 0.2);
  margin-left: 8px;
}

.fetching-text {
  font-size: 0.7rem;
  font-weight: 600;
  color: var(--primary);
  text-transform: uppercase;
  letter-spacing: 0.5px;
}

.fetching-dot {
  width: 8px;
  height: 8px;
  background: var(--primary);
  border-radius: 50%;
  animation: pulse 1.5s infinite;
}

@keyframes pulse {
  0%,
  100% {
    opacity: 0.4;
  }
  50% {
    opacity: 1;
  }
}

.input-group {
  display: flex;
  gap: 0.5rem;
}

input {
  flex: 1;
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid rgba(255, 255, 255, 0.1);
  padding: 0.8rem 1rem;
  border-radius: 12px;
  color: white;
  outline: none;
}

input:focus {
  border-color: var(--primary);
}

.btn-primary {
  background: var(--primary-gradient);
  border: none;
  padding: 0 1.5rem;
  border-radius: 12px;
  color: white;
  font-weight: 600;
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 8px;
}

.todo-list {
  display: flex;
  flex-direction: column;
  gap: 0.8rem;
  min-height: 220px;
}

.todo-item {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 1rem;
  background: rgba(255, 255, 255, 0.03);
  border: 1px solid rgba(255, 255, 255, 0.05);
  border-radius: 16px;
  transition: all 0.3s ease;
}

.is-mutating {
  opacity: 0.7;
  pointer-events: none;
}

.todo-content {
  display: flex;
  align-items: center;
  gap: 1rem;
  flex: 1;
}

.checkbox {
  width: 22px;
  height: 22px;
  border: 2px solid rgba(255, 255, 255, 0.2);
  border-radius: 6px;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
}

.checkbox.checked {
  background: var(--primary);
  border-color: var(--primary);
}

.todo-title {
  font-weight: 500;
  cursor: text;
}

.completed .todo-title {
  text-decoration: line-through;
  opacity: 0.5;
}

.todo-actions {
  display: flex;
  gap: 0.5rem;
  opacity: 0;
  transition: opacity 0.2s;
}

.todo-item:hover .todo-actions {
  opacity: 1;
}

.btn-icon {
  background: transparent;
  border: none;
  cursor: pointer;
  padding: 4px;
  border-radius: 6px;
}

.btn-icon:hover {
  background: rgba(255, 255, 255, 0.1);
}

.btn-delete {
  background: transparent;
  border: none;
  color: #ff4d4d;
  font-size: 1.1rem;
  cursor: pointer;
}

/* Edit Mode */
.edit-mode {
  display: flex;
  width: 100%;
  gap: 0.5rem;
}

.edit-input {
  flex: 1;
  padding: 0.4rem 0.8rem;
  font-size: 0.95rem;
}

.edit-actions {
  display: flex;
  gap: 0.3rem;
}

.btn-save,
.btn-cancel {
  border: none;
  border-radius: 8px;
  padding: 0 10px;
  cursor: pointer;
  font-weight: bold;
}

.btn-save {
  background: #10b981;
  color: white;
  display: flex;
  align-items: center;
  gap: 4px;
}
.btn-cancel {
  background: rgba(255, 255, 255, 0.1);
  color: white;
}

/* Overlays & Spinners */
.mutation-overlay {
  position: absolute;
  inset: 0;
  background: rgba(0, 0, 0, 0.2);
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 16px;
  z-index: 10;
}

.mini-spinner {
  width: 14px;
  height: 14px;
  border: 2px solid rgba(255, 255, 255, 0.3);
  border-top-color: white;
  border-radius: 50%;
  animation: spin 0.8s linear infinite;
}

.spinner {
  width: 30px;
  height: 30px;
  border: 3px solid rgba(255, 255, 255, 0.1);
  border-top-color: var(--primary);
  border-radius: 50%;
  animation: spin 1s linear infinite;
  margin-bottom: 1rem;
}

@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}

.pagination-controls {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 1.5rem;
}

.btn-nav {
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid rgba(255, 255, 255, 0.1);
  padding: 0.5rem 1.2rem;
  border-radius: 10px;
  color: white;
  cursor: pointer;
}

.btn-nav:disabled {
  opacity: 0.3;
}

.page-info {
  font-weight: 600;
  color: var(--primary);
}

.loading-state,
.empty-state {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 3rem 1rem;
  background: rgba(255, 255, 255, 0.02);
  border-radius: 16px;
  border: 1px dashed rgba(255, 255, 255, 0.1);
}

.list-enter-active,
.list-leave-active {
  transition: all 0.4s ease;
}
.list-enter-from,
.list-leave-to {
  opacity: 0;
  transform: translateY(10px);
}
</style>

import { type Ref, unref } from 'vue'
import { useMutation, useQuery, useQueryClient } from '@tanstack/vue-query'
import {
  getLocalTodos,
  createLocalTodo,
  updateLocalTodo,
  deleteLocalTodo,
  type Todo
} from '../api/api'

/**
 * --- Queries de Backend Local ---
 */

export const useLocalTodos = (page: Ref<number>, limit: number = 3) => {
  const queryClient = useQueryClient()

  const query = useQuery({
    queryKey: ['local-todos', { page: () => unref(page), limit }],
    queryFn: () => getLocalTodos(unref(page), limit),
    staleTime: 1000 * 20 // 20 segundos
  })

  // Prefetching de la siguiente página
  const prefetchNextPage = (nextPage: number) => {
    // queryClient.prefetchQuery({
    //   queryKey: ['local-todos', { page: nextPage, limit }],
    //   queryFn: () => getLocalTodos(nextPage, limit)
    // })
  }

  return {
    ...query,
    prefetchNextPage
  }
}

export const useCreateLocalTodo = () => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: createLocalTodo,
    onSuccess: (newTodo) => {
      queryClient.setQueriesData({ queryKey: ['local-todos'] }, (oldData: any) => {
        if (!oldData) return oldData

        return {
          ...oldData,
          data: [newTodo, ...oldData.data] // unshift
        }
      })
    }
  })
}

export const useUpdateLocalTodo = () => {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: updateLocalTodo,
    onSuccess: (updatedTodo) => {
      queryClient.setQueriesData({ queryKey: ['local-todos'] }, (oldData: any) => {
        if (!oldData) return oldData

        return {
          ...oldData,
          data: oldData.data.map((todo: Todo) => (todo.id === updatedTodo.id ? updatedTodo : todo))
        }
      })
    }
  })
}

export const useDeleteLocalTodo = () => {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: deleteLocalTodo,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['local-todos'] })
    }
  })
}

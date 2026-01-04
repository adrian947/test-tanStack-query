import axios from 'axios'

export const backendApi = axios.create({
  baseURL: 'http://localhost:3001'
})

// Delay artificial para que se noten los estados de loading
const sleep = (seconds: number = 1): Promise<boolean> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(true)
    }, seconds * 1000)
  })
}

/**
 * --- APIs de Backend Local (JSON Server v1.x) ---
 */

export interface Todo {
  id?: string
  title: string
  completed: boolean
}

export const getLocalTodos = async (
  page = 1,
  limit = 3
): Promise<{ data: Todo[]; total: number }> => {
  await sleep(1)
  // JSON Server v1.x usa _per_page y devuelve un objeto envuelto
  const { data } = await backendApi.get<any>(`/todos?_page=${page}&_per_page=${limit}&_sort=-id`)

  if (data && data.data) {
    return {
      data: data.data,
      total: data.items
    }
  }

  return {
    data: Array.isArray(data) ? data : [],
    total: Array.isArray(data) ? data.length : 0
  }
}

export const createLocalTodo = async (todo: Todo): Promise<Todo> => {
  await sleep(1.5) // Un poco más lento para ver el loading
  const { data } = await backendApi.post<Todo>('/todos', todo)
  return data
}

export const updateLocalTodo = async (todo: Todo): Promise<Todo> => {
  await sleep(1.5)
  const { data } = await backendApi.put<Todo>(`/todos/${todo.id}`, todo)
  return data
}

export const deleteLocalTodo = async (id: string): Promise<void> => {
  await sleep(1.5)
  await backendApi.delete(`/todos/${id}`)
}

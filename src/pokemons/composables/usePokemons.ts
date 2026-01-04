import { useQuery } from '@tanstack/vue-query'
import { getPokemons, getPokemonById } from '@/api/get-pokemons'
import { ref, watch, type Ref } from 'vue'

export const usePokemons = (page: Ref<number>) => {
  const query = useQuery({
    queryKey: ['pokemons', { page }],
    queryFn: () => getPokemons(page.value),
    staleTime: 1000 * 60 * 5 // 5 min
  })

  return query
}

export const usePokemon = (id: Ref<string | number> | string | number) => {
  const pokemonId = ref(id)

  const query = useQuery({
    queryKey: ['pokemon', pokemonId],
    queryFn: () => getPokemonById(pokemonId.value),
    enabled: () => !!pokemonId.value,
    staleTime: 1000 * 60 * 60 // 1 hour
  })

  return query
}

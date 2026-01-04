import type { PokemonsResponse, PokemonResponse } from '@/interfaces/pokemons.interface'
import pokemonApi from '@/pokemons/api/pokemonApi'

/**
 * Obtener lista de pokémons paginada
 */
export const getPokemons = async (
  page: number = 1,
  limit: number = 20
): Promise<PokemonResponse[]> => {
  const offset = (page - 1) * limit
  const { data } = await pokemonApi.get<PokemonsResponse>(
    `/pokemon?limit=${limit}&offset=${offset}`
  )

  const pokemons = await Promise.all(
    data.results.map(async (pokemon) => {
      const { data: details } = await pokemonApi.get<PokemonResponse>(`/pokemon/${pokemon.name}`)
      return details
    })
  )

  return pokemons
}

/**
 * Obtener un pokémon único por ID o Nombre
 */
export const getPokemonById = async (id: string | number): Promise<PokemonResponse> => {
  const { data } = await pokemonApi.get<PokemonResponse>(`/pokemon/${id}`)
  return data
}

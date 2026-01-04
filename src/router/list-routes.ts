export interface RouterLink {
  name: string
  path: string
  title: string
}

export const routerLinks: RouterLink[] = [
  { path: '/', name: 'home', title: 'Home' },
  { path: '/pokemons', name: 'pokemons', title: 'Pokémons' },
  { path: '/tanstack-guide', name: 'tanstack-guide', title: 'TanStack Guide 🚀' }
]

import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: 'pokemon',
    loadComponent: () =>
      import('./pages/pokemon/index/pokemons.page').then((m) => m.PokemonsPage),
  },
  {
    path: 'pokemon/:id',
    loadComponent: () =>
      import('./pages/pokemon/detail/pokemon-detail.page').then(
        (m) => m.PokemonDetailPage
      ),
  },
  {
    path: '',
    redirectTo: 'pokemon',
    pathMatch: 'full',
  },
];

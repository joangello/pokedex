import { CommonModule } from '@angular/common';
import { Component, OnInit, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { IonContent, IonSpinner, IonText } from '@ionic/angular/standalone';
import { finalize } from 'rxjs';
import { Pokemon } from '../../../models/pokemon/pokemon.model';
import { PokemonService } from '../../../services/pokemon/pokemon.service';

@Component({
  selector: 'app-pokemons',
  standalone: true,
  templateUrl: './pokemons.page.html',
  styleUrls: ['./pokemons.page.scss'],
  imports: [CommonModule, RouterLink, IonContent, IonSpinner, IonText],
})
export class PokemonsPage implements OnInit {
  private readonly pokemonService = inject(PokemonService);

  pokemons: Pokemon[] = [];
  isLoading = true;
  errorMessage = '';

  ngOnInit(): void {
    this.loadPokemons();
  }

  trackByPokemonId(_index: number, pokemon: Pokemon): number {
    return pokemon.id;
  }

  formatPokemonId(id: number): string {
    return `#${id.toString().padStart(3, '0')}`;
  }

  private loadPokemons(): void {
    this.isLoading = true;
    this.errorMessage = '';

    this.pokemonService
      .getAll()
      .pipe(finalize(() => (this.isLoading = false)))
      .subscribe({
        next: (pokemons) => {
          this.pokemons = pokemons;
        },
        error: () => {
          this.errorMessage =
            'No pudimos cargar la lista de Pokémon. Intenta nuevamente en un momento.';
        },
      });
  }
}

import { CommonModule } from '@angular/common';
import { Component, OnInit, inject } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import {
  IonBackButton,
  IonButtons,
  IonContent,
  IonHeader,
  IonSpinner,
  IonText,
  IonToolbar,
} from '@ionic/angular/standalone';
import { finalize } from 'rxjs';
import { Pokemon } from '../../../models/pokemon/pokemon.model';
import { PokemonService } from '../../../services/pokemon/pokemon.service';

@Component({
  selector: 'app-pokemon-detail',
  standalone: true,
  templateUrl: './pokemon-detail.page.html',
  styleUrls: ['./pokemon-detail.page.scss'],
  imports: [
    CommonModule,
    RouterLink,
    IonBackButton,
    IonButtons,
    IonContent,
    IonHeader,
    IonSpinner,
    IonText,
    IonToolbar,
  ],
})
export class PokemonDetailPage implements OnInit {
  private readonly route = inject(ActivatedRoute);
  private readonly pokemonService = inject(PokemonService);

  pokemon: Pokemon | null = null;
  isLoading = true;
  errorMessage = '';

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));

    if (!Number.isInteger(id) || id <= 0) {
      this.isLoading = false;
      this.errorMessage = 'El Pokémon solicitado no es válido.';
      return;
    }

    this.loadPokemon(id);
  }

  formatPokemonId(id: number): string {
    return `#${id.toString().padStart(3, '0')}`;
  }

  getMetricLabel(metric: 'height' | 'weight'): string {
    return metric === 'height' ? 'Height' : 'Weight';
  }

  getMetricValue(metric: 'height' | 'weight'): string {
    if (!this.pokemon) {
      return '--';
    }

    if (metric === 'height') {
      return `${(this.pokemon.height ?? 0) / 10} m`;
    }

    return `${(this.pokemon.weight ?? 0) / 10} kg`;
  }

  private loadPokemon(id: number): void {
    this.isLoading = true;
    this.errorMessage = '';

    this.pokemonService
      .getById(id)
      .pipe(finalize(() => (this.isLoading = false)))
      .subscribe({
        next: (pokemon) => {
          this.pokemon = pokemon;
        },
        error: () => {
          this.errorMessage =
            'No pudimos cargar el detalle del Pokémon. Intenta nuevamente en un momento.';
        },
      });
  }
}

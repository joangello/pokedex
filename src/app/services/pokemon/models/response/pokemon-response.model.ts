import { PokemonEntry } from '../pokemon/pokemon-entry.model';

/**
 * Represents the response returned by the PokéAPI list endpoint.
 */
export interface PokemonResponse {
  /**
   * Pokémon entries included in the response.
   */
  results: PokemonEntry[];
}
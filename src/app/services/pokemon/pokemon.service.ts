import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { map, Observable } from 'rxjs';
import { Pokemon } from '../../models/pokemon/pokemon.model';
import { PokemonEntry } from './models/pokemon/pokemon-entry.model';
import { PokemonResponse } from './models/response/pokemon-response.model';

/**
 * Service responsible for retrieving Pokémon data from PokéAPI.
 *
 * This service acts as the single access point for remote Pokémon
 * information used by the list and detail pages.
 *
 * It performs HTTP GET requests and transforms the API responses
 * into the models consumed by the application.
 */
@Injectable({ providedIn: 'root' })
export class PokemonService {
    //#region Private Properties

    private readonly baseUrl = 'https://pokeapi.co/api/v2';
    private readonly artworkUrl =
        'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork';

    //#endregion

    //#region Initializer

    constructor(private readonly http: HttpClient) { }

    //#endregion

    //#region Instance Methods

    /**
     * Retrieves the first 30 Pokémon from PokéAPI.
     *
     * Extracts each Pokémon identifier from its resource URL and
     * constructs the URL of its official artwork.
     *
     * @returns An observable containing the normalized Pokémon list.
     */
    getAll(): Observable<Pokemon[]> {
        const url = `${this.baseUrl}/pokemon?limit=30`;

        return this.http
            .get<PokemonResponse>(url)
            .pipe(
                map(response =>
                    response.results.map(item => {
                        const id = this.extractId(item.url);

                        const pokemon: Pokemon = {
                            id,
                            name: item.name,
                            image: this.buildArtworkUrl(id),
                        };

                        return pokemon;
                    })
                )
            );
    }

    /**
     * Retrieves the complete detail of a Pokémon by its identifier.
     *
     * The response is transformed into the application's `Pokemon`
     * model, including its official artwork and the names of its types.
     *
     * @param id - The unique identifier of the Pokémon to retrieve.
     * @returns An observable containing the normalized Pokémon detail.
     */
    getById(id: number): Observable<Pokemon> {
        const url = `${this.baseUrl}/pokemon/${id}`;

        return this.http
            .get<PokemonEntry>(url)
            .pipe(
                map(response => ({
                    id: response.id,
                    name: response.name,
                    image: this.buildArtworkUrl(response.id),
                    height: response.height,
                    weight: response.weight,
                    types: (response.types ?? []).map(item => item.type.name),
                }))
            );
    }

    //#endregion

    //#region Private Methods

    /**
     * Extracts the Pokémon identifier from a PokéAPI resource URL.
     *
     * @param url - The resource URL returned by PokéAPI.
     * @returns The numerical Pokémon identifier.
     * @throws An error when the URL does not contain a valid positive identifier.
     */
    private extractId(url: string): number {
        const segments = url.split('/').filter(Boolean);
        const lastSegment = segments[segments.length - 1];
        const id = Number(lastSegment);

        if (!Number.isInteger(id) || id <= 0) {
            throw new Error(`Invalid Pokémon URL: ${url}`);
        }

        return id;
    }

    /**
     * Builds the official artwork URL for a Pokémon.
     *
     * @param id - The unique Pokémon identifier.
     * @returns The complete official artwork URL.
     */
    private buildArtworkUrl(id: number): string {
        return `${this.artworkUrl}/${id}.png`;
    }

    //#endregion
}
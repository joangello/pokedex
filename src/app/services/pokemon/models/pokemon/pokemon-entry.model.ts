/**
 * Represents one type entry associated with a Pokémon.
 */
export interface PokemonTypeEntry {
    /**
     * Nested Pokémon type information.
     */
    type: PokemonType;
}

/**
 * Represents the relevant information of a Pokémon type
 * returned by PokéAPI.
 */
export interface PokemonType {
    /**
     * Name of the Pokémon type.
     */
    name: string;
}

/**
 * Represents the relevant fields returned by the PokéAPI
 * Pokémon detail endpoint.
 */
export interface PokemonEntry {
    /**
     * Unique Pokémon identifier.
     *
     * Available in the detail response.
     */
    id: number;

    /**
     * Pokémon name.
     *
     * Available in both list and detail responses.
     */
    name: string;

    /**
     * URL of the Pokémon detail resource.
     *
     * Available in the list response.
     */
    url: string;

    /**
     * Pokémon height in decimetres.
     *
     * Available in the detail response.
     */
    height?: number;

    /**
     * Pokémon weight in hectograms.
     *
     * Available in the detail response.
     */
    weight?: number;

    /**
     * Type entries associated with the Pokémon.
     *
     * Available in the detail response.
     */
    types?: PokemonTypeEntry[];
}
/**
 * Represents a Pokémon used throughout the application.
 *
 * The list endpoint provides only `id`, `name`, and `image`.
 * The detail endpoint additionally provides `height`, `weight`,
 * and `types`.
 */
export interface Pokemon {
    /**
     * Unique numerical identifier of the Pokémon.
     */
    id: number;

    /**
     * Height returned by the detail endpoint, expressed in decimetres.
     */
    height?: number;

    /**
     * URL of the official Pokémon artwork.
     */
    image: string;

    /**
     * Display name of the Pokémon.
     */
    name: string;

    /**
     * Elemental types returned by the detail endpoint.
     */
    types?: string[];

    /**
     * Weight returned by the detail endpoint, expressed in hectograms.
     */
    weight?: number;
}
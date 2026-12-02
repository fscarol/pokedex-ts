import { Cache } from "./pokecache.js";
export class PokeAPI {
    private static readonly baseURL = 'https://pokeapi.co/api/v2';
    private cache: Cache;

    constructor(cache:number) {
        this.cache = new Cache(cache);
    }

    async fetchLocations(pageURL?: string | null): Promise<ShallowLocations> {
        const locationsURL = pageURL ?? (PokeAPI.baseURL + '/location-area');
        const cachedResult = this.cache.get<ShallowLocations>(locationsURL);
        if (cachedResult === undefined) {
            const response = await fetch(locationsURL);
            if (!response.ok) {
                throw new Error(`${response.status}: Something went wrong with this location area URL.`);
            }
            const data = await response.json();
            this.cache.add(locationsURL, data);
            return data;
        } else {
            return cachedResult;
        }
    }

    async fetchLocation(locationName: string | null): Promise<Location> {
        const locationURL = PokeAPI.baseURL + '/location-area/' + locationName;
        const cachedResult = this.cache.get<Location>(locationURL);
        if (cachedResult === undefined) {
            const response = await fetch(locationURL);
            if (!response.ok) {
                throw new Error(`${response.status}: Something went wrong with this location name.`);
            }
            const data = await response.json();
            this.cache.add(locationURL, data);
            return data;
        } else {
            return cachedResult;
        }
    }

    async fetchPokemon(pokemonName: string): Promise<Pokemon> {
        const pokemonURL = PokeAPI.baseURL + '/pokemon/' + pokemonName;
        const cachedResult = this.cache.get<Pokemon>(pokemonURL);
        if (cachedResult === undefined) {
            const response = await fetch(pokemonURL);
            if (!response.ok) {
                throw new Error(`${response.status}: Something went wron catching this pokemon`);
            }
            const data = await response.json();

            const pokemonStats = data.stats.reduce((acc: Record<string, number>, item: {base_stat: number; stat: {name: string} }) => {
                acc[item.stat.name] = item.base_stat;
                return acc;
            }, {} as Record<string, number>);

            const pokemonTypes = data.types.map((item: {slot: number, type: { name: string, url: string }}) => item.type.name);

            const pokemon:Pokemon = {
                name: data.name,
                base_experience: data.base_experience,
                weight: data.weight,
                height: data.height,
                stats: pokemonStats,
                types: pokemonTypes
            }

            this.cache.add(pokemonURL, pokemon);
            return pokemon;
        } else {
            return cachedResult;
        }
    }

    closeCache() {
        this.cache.stopReapLoop();
    }
}

export type ShallowLocations = {
    count: number,
    next: string | null,
    previous: string | null,
    results: Array<Location>
}

export type Location = {
    name: string,
    url: string,
    pokemon_encounters: {
        pokemon: {
            name: string,
            url: string
        }
    }[]
}

export type Pokemon = {
    name: string,
    base_experience: number,
    height: number,
    weight: number,
    stats: Record<string, number>
    types: string[]
}

import type { State } from './state.js';

export async function commandCatch(state:State, ...args: string[]): Promise<void> {
    const response = await state.pokeAPI.fetchPokemon(args[0]);
    const pokemonName = response.name;

    console.log(`Throwing a Pokeball at ${pokemonName}...`);

    const roll = Math.floor(Math.random() * response.base_experience);

    if (roll < 40) {
        state.pokedex[pokemonName] = response;
        console.log(`${pokemonName} was caught!`)
        console.log('You may now inspect it with the inspect command.')
    } else {
        console.log(`${pokemonName} escaped!`)
    }
}

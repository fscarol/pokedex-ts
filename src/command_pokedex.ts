import type { State } from './state.js';

export async function commandPokedex(state:State): Promise<void> {
    console.log('Your Pokedex:');
    if (Object.keys(state.pokedex).length === 0) {
        console.log('Your Pokedex is currently empty. You can catch Pokemons by using catch command followed by the Pokemon name.');
    } else {
        for (const pokemonName in state.pokedex) {
            console.log(` - ${pokemonName}`);
        }
    }
}

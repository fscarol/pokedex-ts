import type { State } from './state.js';

export async function commandExplore(state:State, ...args: string[]): Promise<void> {
    if (args.length >= 1) {
        console.log(`Exploring ${args[0]}...`);
        const response = await state.pokeAPI.fetchLocation(args[0]);
        console.log('Found Pokemon:');
        for (const item of response.pokemon_encounters) {
            console.log(` - ${item.pokemon.name}`);
        }
    }
}
import type { State } from './state.js';

export async function commandInspect(state:State, ...args:string[]): Promise<void> {
    const pokemonName = args[0];
    if (state.pokedex[pokemonName]) {
        console.log(`Name: ${state.pokedex[pokemonName].name}`);
        console.log(`Height: ${state.pokedex[pokemonName].height}`);
        console.log(`Weight: ${state.pokedex[pokemonName].weight}`);
        console.log('Stats:');
        for (const [name, value] of Object.entries(state.pokedex[pokemonName].stats)) {
            console.log(`  -${name}: ${value}`);
        }
        console.log('Types:');
        for (const item of state.pokedex[pokemonName].types) {
            console.log(`  - ${item}`);
        }
    } else {
        console.log('you have not caught that pokemon')
    }
}

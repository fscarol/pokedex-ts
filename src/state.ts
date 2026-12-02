import { createInterface, type Interface } from 'node:readline';
import { getCommands } from './commands.js';
import { PokeAPI, Pokemon } from './pokeapi.js';

export type State = {
    interface: Interface,
    commands: Record<string, CLICommand>,
    pokeAPI: PokeAPI,
    nextLocationsURL: string | null,
    prevLocationsURL: string | null,
    pokedex: Record<string, Pokemon>
}

export type CLICommand = {
    name: string;
    description: string;
    callback: (state: State, ...args: string[]) => Promise<void>;
};

export function initState():State {
    const rl = createInterface({
        input: process.stdin,
        output: process.stdout,
        prompt: 'Pokedex > '
    });

    return {
        interface: rl,
        commands: getCommands(),
        pokeAPI: new PokeAPI(300000),
        nextLocationsURL: null,
        prevLocationsURL: null,
        pokedex: {}
    };
}

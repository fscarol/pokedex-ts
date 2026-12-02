import { CLICommand } from './state.js';
import { commandExit } from './command_exit.js';
import { commandHelp } from './command_help.js';
import { commandMap } from './command_map.js';
import { commandMapBack } from './command_map_back.js';
import { commandExplore } from './command_explore.js';
import { commandCatch } from './command_catch.js';
import { commandInspect } from './command_inspect.js';
import { commandPokedex } from './command_pokedex.js';

export function getCommands(): Record<string, CLICommand> {
    return {
        exit: {
            name: 'exit',
            description: 'Exit the Pokedex',
            callback: commandExit
        },
        help: {
            name: 'help',
            description: 'Displays a help message',
            callback: commandHelp
        },
        map: {
            name: 'map',
            description: 'Displays the names of 20 location areas in the Pokemon world',
            callback: commandMap
        },
        mapb: {
            name: 'mapb',
            description: 'Displays the names of the previous 20 location areas in the Pokemon world',
            callback: commandMapBack
        },
        explore: {
            name: 'explore',
            description: 'Explore a pokemon area',
            callback: commandExplore
        },
        catch: {
            name: 'catch',
            description: 'Catch a pokemon',
            callback: commandCatch
        },
        inspect: {
            name: 'inspect',
            description: 'Inspect a pokemon',
            callback: commandInspect
        },
        pokedex: {
            name: 'pokedex',
            description: 'Shows all the pokemons in your pokedex',
            callback: commandPokedex
        }
    }
}
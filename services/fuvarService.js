import readline from 'readline/promises'
import { readFuvarosokCSV, saveFuvar } from './csvService.js';
import { Fuvar } from '../models/Fuvar.js';

export async function ujFuvar() {
    const rl = readline.createInterface({
            input: process.stdin,
            output: process.stdout
    });

    const fuvarosId = parseInt(await rl.question("Fuvaros ID: "));
    const fogyasztas = parseInt(await rl.question("Fogyasztás: "));
    const ar = parseInt(await rl.question("Üzemanyagár: "));
    const tavolsag = parseInt(await rl.question("Távolság: "))

    rl.close();

    const fuvarosok = readFuvarosokCSV();
    const fuvaros = fuvarosok.find(f => f.id === fuvarosId);
    const fuvar = new Fuvar(fuvaros.nev, fogyasztas, ar, tavolsag);
    
    saveFuvar(fuvar);
}
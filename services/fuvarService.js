import readline from 'readline/promises'
import { readFuvarokCSV, readFuvarosokCSV, saveFuvar } from './csvService.js';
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

export function legrovidebbUt() {
    const fuvarok = readFuvarokCSV();
    let min = fuvarok[0].tavolsag;
    for (const fuvar of fuvarok) {
        if (fuvar.tavolsag < min) {
            min = fuvar.tavolsag;
        }
    }
    return min;
}

export function legnagyobbFogyasztas(){
    const fuvarok = readFuvarokCSV();
    let max = fuvarok[0].fogyasztas * 100 / fuvarok[0].tavolsag;
    for (const fuvar of fuvarok) {
        if (fuvar.fogyasztas * 100 / fuvar.tavolsag > max) {
            max = fuvar.fogyasztas * 100 / fuvar.tavolsag;
        }
    }
    return max;
}
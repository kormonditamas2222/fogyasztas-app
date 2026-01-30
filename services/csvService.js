import fs from 'node:fs';
import * as csv from 'csv/sync'
import { Fuvaros } from '../models/Fuvaros.js';
import { Fuvar } from '../models/Fuvar.js';

export function readFuvarosokCSV() {
    const fuvarosok = [];
    const tartalom = fs.readFileSync('data/fuvarosok.csv')

    const feldolgozott = csv.parse(tartalom, {
        delimiter: ';',
        columns: true
    });

    for (const adat of feldolgozott) {
        const fuvaros = new Fuvaros(parseInt(adat.id), adat.nev);
        fuvarosok.push(fuvaros);
    }

    return fuvarosok;
}

export function readFuvarokCSV() {
    const fuvarok = [];
    const tartalom = fs.readFileSync('data/fuvarok.csv')

    const feldolgozott = csv.parse(tartalom, {
        delimiter: ';',
        columns: true
    });

    for (const adat of feldolgozott) {
        const fuvaros = new Fuvar(adat.fuvaros, parseInt(adat.fogyasztas), parseInt(adat.ar), parseInt(adat.tavolsag));
        fuvarok.push(fuvaros);
    }

    return fuvarok;
}

export function saveFuvar(fuvar) {
    const ujSor = `${fuvar.fuvaros};${fuvar.fogyasztas};${fuvar.ar};${fuvar.tavolsag} \n`
    fs.appendFileSync('data/fuvarok.csv', ujSor);
}
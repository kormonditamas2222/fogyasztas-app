import { menu } from "./menu.js";
import { readFuvarosokCSV } from "./services/csvService.js";
import { ujFuvar } from "./services/fuvarService.js";

while (true) {
    const valasztas = await menu();
    switch (valasztas) {
        case 1: 
            await ujFuvar();
            break;
        case 2:
            const fuvarosok = readFuvarosokCSV();
            console.log(fuvarosok);
            break;
        default: break;
    }
    if (valasztas === 6) {
        break;
    }
}
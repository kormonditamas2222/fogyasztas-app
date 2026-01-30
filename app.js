import { menu } from "./menu.js";
import { readFuvarokCSV, readFuvarosokCSV } from "./services/csvService.js";
import { legnagyobbFogyasztas, legrovidebbUt, ujFuvar } from "./services/fuvarService.js";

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
        case 3:
            const fuvarok = readFuvarokCSV();
            console.log(fuvarok);
            break;
        case 4:
            console.log(legrovidebbUt());
            break;
        case 5: 
            console.log(legnagyobbFogyasztas());
            break;
        default: break;
    }
    if (valasztas === 6) {
        break;
    }
}
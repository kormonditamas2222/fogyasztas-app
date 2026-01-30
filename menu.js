import readline from 'readline/promises';

export async function menu() {
    const rl = readline.createInterface({
        input: process.stdin,
        output: process.stdout
    })
    console.log(`1. Új fuvar
2. Fuvarosok listája
3. Fuvarok listája
4. Legrövidebb út
5. Legnagyobb fogyasztás
6. Kilépés`);
    const valasztas = await rl.question("Válassz egy opciót: ");
    rl.close();
    return parseInt(valasztas);
}
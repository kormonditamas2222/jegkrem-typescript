import { FagylaltFajta, type Jegkrem } from "./Jegkrem.js";
import readline from 'node:readline/promises';
import fs from 'node:fs';

const file = fs.readFileSync('./jegkrem.json');
const data: Jegkrem[] = JSON.parse(file.toString());
console.log(data);

data.push({fajta: FagylaltFajta.Csokolade, ar: 300, mennyiseg: 0.5});

// tsc - typescript compiler
// tsx - typescript execute

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

const ar = parseInt(await rl.question("Mennyi az ára: "));
const mennyiseg = parseFloat(await rl.question("Mennyit kérsz: "))
const jegkrem2: Jegkrem = {
    fajta: FagylaltFajta.Vanilia, ar: ar, mennyiseg: mennyiseg
}
data.push(jegkrem2);

console.log(data);
fs.writeFileSync('./jegkrem.json', JSON.stringify(data));

rl.close();
import { NapiIdojaras } from "./NapiIdojaras.js";
import * as readline from "node:readline/promises";

export async function maiidojaras() {
  const date = new Date().getDay();

  const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
  });

  try {
    const minT = await rl.question("Mi a mai minimum homerseklet? ");
    const maxT = await rl.question("Mi a mai maximum homerseklet? ");
    const weatherText = await rl.question("Hogyan jellemezned az idojarast? ");

    return new NapiIdojaras(date, Number(maxT), Number(minT), weatherText);
  } finally {
    rl.close();
  }
}

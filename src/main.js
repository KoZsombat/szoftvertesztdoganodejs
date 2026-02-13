import { NapiIdojaras } from "./NapiIdojaras.js";
import { maiidojaras } from "./idojaraskezeles.js";
import { open } from "node:fs/promises";

(async () => {
  let list = [];

  async function beolvas() {
    const file = await open("./src/idojaras.csv");

    try {
      let isFirstLine = true;

      for await (const line of file.readLines()) {
        if (isFirstLine) {
          isFirstLine = false;
          continue;
        }

        const parts = line.split(";");
        const today = parts[0];
        const minT = parts[1];
        const maxT = parts[2];
        const weatherText = parts[3];

        list.push(new NapiIdojaras(today, maxT, minT, weatherText));
      }
    } finally {
      await file.close();
    }
  }

  await beolvas();

  const today = await maiidojaras();
  list.push(today);

  list.forEach((item) => {
    console.log(item.toString());
  });

  const days = [
    "vasárnap",
    "hétfő",
    "kedd",
    "szerda",
    "csütörtök",
    "péntek",
    "szombat",
  ];

  const hottestDay = list.reduce(maxTempOfTheDays);
  const dayIndex = Number(hottestDay.day);
  const dayName = days[Number(hottestDay.day)];
  console.log("Legmagasabb homerseklet napja: " + dayName);

  function maxTempOfTheDays(acc, curr) {
    const accMax = Number(acc.maxT);
    const currMax = Number(curr.maxT);
    return currMax > accMax ? curr : acc;
  }
})();

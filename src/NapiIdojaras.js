export class NapiIdojaras {
  constructor(day, maxT, minT, weatherText) {
    this.day = day;
    this.maxT = maxT;
    this.minT = minT;
    this.weatherText = weatherText;
  }

  toString() {
    return `${this.day}, ${this.maxT}, ${this.minT}, ${this.weatherText}`;
  }
}

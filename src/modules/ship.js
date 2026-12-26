export class Ship {
  constructor(length) {
    if (!Number.isInteger(length) || length < 1) {
      throw new Error("Ship length must be a positive integer.");
    }

    this.length = length;
    this.hits = 0;
    this.isSunk = false;
  }

  getHit() {
    if (this.isSunk) return;

    this.hits += 1;

    this.wasSunk()
  }

  wasSunk() {
    this.isSunk = this.hits >= this.length;
  }
}

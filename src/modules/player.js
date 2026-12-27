import { Board } from "./board.js";

export class Player {
  constructor(name) {
    this.name = name;
    this.board = new Board();
  }

  attack(row, col) {
    throw new Error("attack method needs to be processed");
  }
}

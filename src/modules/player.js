import { Board } from "./board.js";

export class Player {
  constructor(name) {
    if (new.target === Player)
      throw new Error("Player class is abstract and cant be instancied");

    this.name = name;
    this.board = new Board();
  }

  attack() {
    throw new Error("Attack method needs to be implemented");
  }
}

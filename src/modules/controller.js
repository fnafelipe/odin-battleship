import { Human } from "./human.js";
import { Computer } from "./computer.js";

export class Controller {
  constructor(name1, name2) {
    this.player1 = new Human(name1);
    this.player2 = name2 !== "CPU" ? new Human(name2) : new Computer(name2);
    this.currentPlayer = this.player1;
    this.winner = null;
  }

  get enemy() {
    return this.currentPlayer === this.player1 ? this.player2 : this.player1;
  }
}

import { Human } from "./human.js";
import { Computer } from "./computer.js";
import { Ship } from "./ship.js";

export class Controller {
  constructor(name1, name2) {
    this.player1 = new Human(name1);
    this.player2 = name2 !== "CPU" ? new Human(name2) : new Computer();
    this.currentPlayer = this.player1;
    this.winner = null;
  }

  get enemy() {
    return this.currentPlayer === this.player1 ? this.player2 : this.player1;
  }

  #checkIfGameIsOver() {
    if (this.winner !== null) throw new Error("Game had already finished");
  }

  playRound(row, col) {
    this.#checkIfGameIsOver();

    this.currentPlayer.attack(this.enemy, row, col);

    if (this.enemy.board.allShipsSunk()) this.winner = this.currentPlayer;
    else this.currentPlayer = this.enemy;
  }

  positionShip(length, direction, row, col) {
    const ship = new Ship(length);

    this.currentPlayer.board.placeShip(ship, direction, row, col);
  }
}

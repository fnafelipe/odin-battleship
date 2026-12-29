import { Player } from "./player.js";

export class Computer extends Player {
  constructor() {
    super("CPU");
  }

  #checkIfTargetIsOtherPlayer(enemy) {
    if (!(enemy instanceof Player) || enemy === this)
      throw new Error("Cant attack something thats not another player");
  }

  #generateRandomCoord() {
    return Math.floor(Math.random() * 10);
  }

  attack(enemy) {
    this.#checkIfTargetIsOtherPlayer(enemy);

    const row = this.#generateRandomCoord();

    const col = this.#generateRandomCoord();

    enemy.board.receiveAttack(row, col);
  }
}

import { Player } from "./player.js";

export class Human extends Player {
  constructor(name) {
    super(name);
  }

  #checkIfTargetIsOtherPlayer(enemy) {
    if (!(enemy instanceof Player) || enemy === this)
      throw new Error("Cant attack something thats not another player");
  }

  attack(enemy, row, col) {
    this.#checkIfTargetIsOtherPlayer(enemy);
    enemy.board.receiveAttack(row, col);
  }
}

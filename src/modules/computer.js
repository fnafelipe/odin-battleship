import { Player } from "./player.js";
import { Ship } from "./ship.js";

export class Computer extends Player {
  constructor() {
    super("CPU");
  }

  #checkIfTargetIsOtherPlayer(enemy) {
    if (!(enemy instanceof Player) || enemy === this)
      throw new Error("Cant attack something thats not another player");
  }

  #generateRandomCoord(availableSpots) {
    return Math.floor(Math.random() * availableSpots.length);
  }

  #checkIfHasSpots(availableSpots) {
    if (availableSpots.length === 0)
      throw new Error("Cant attack when theres no spots left");
  }

  #checkAvailableSpots(enemyBoard) {
    let spot;
    let availableSpots = [];

    for (let i = 0; i < 10; i++) {
      for (let j = 0; j < 10; j++) {
        spot = enemyBoard[i][j];
        if (spot === null || spot instanceof Ship) {
          availableSpots.push({ row: i, col: j });
        }
      }
    }

    return availableSpots;
  }

  #getAvailableSpot(enemyBoard) {
    const availableSpots = this.#checkAvailableSpots(enemyBoard);

    this.#checkIfHasSpots(availableSpots);

    const randomSpotIndex = this.#generateRandomCoord(availableSpots);

    return availableSpots[randomSpotIndex];
  }

  attack(enemy) {
    this.#checkIfTargetIsOtherPlayer(enemy);

    const spot = this.#getAvailableSpot(enemy.board.state);

    enemy.board.receiveAttack(spot.row, spot.col);
  }
}

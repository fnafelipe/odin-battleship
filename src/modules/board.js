import { Ship } from "./ship.js";
const LENGTHS = [5, 4, 3, 3, 2];
const DIRECTIONS = ["ver", "hor"];

export class Board {
  constructor() {
    this.state = [
      [null, null, null, null, null, null, null, null, null, null],
      [null, null, null, null, null, null, null, null, null, null],
      [null, null, null, null, null, null, null, null, null, null],
      [null, null, null, null, null, null, null, null, null, null],
      [null, null, null, null, null, null, null, null, null, null],
      [null, null, null, null, null, null, null, null, null, null],
      [null, null, null, null, null, null, null, null, null, null],
      [null, null, null, null, null, null, null, null, null, null],
      [null, null, null, null, null, null, null, null, null, null],
      [null, null, null, null, null, null, null, null, null, null],
    ];

    this.ships = [];
    this.shots = [];
  }

  get hitShots() {
    return this.shots.filter((shot) => shot.hit);
  }

  get missedShots() {
    return this.shots.filter((shot) => !shot.hit);
  }

  #checkSpot(spot) {
    if (!(0 <= spot && spot <= 9))
      throw new Error("Must be within the borders of the board");
  }

  #checkBoardLimits(row, col) {
    this.#checkSpot(row);
    this.#checkSpot(col);
  }

  #checkPlacement(ship, spot) {
    if (spot > 10 - ship.length)
      throw new Error("Ship must be placed within the borders of the board");
  }

  #checkIfHorizontalSpotIsAvaiable(row, col, length) {
    for (let i = 0; i < length; i++) {
      if (this.state[row][col + i] !== null)
        throw new Error("Ship cant be placed on a non empty spot");
    }
  }

  #placeShipOnHorizontal(ship, row, col) {
    this.#checkPlacement(ship, col);

    this.#checkIfHorizontalSpotIsAvaiable(row, col, ship.length);

    for (let i = 0; i < ship.length; i++) {
      this.state[row][col + i] = ship;
    }
  }

  #checkIfVerticalSpotIsAvaiable(row, col, length) {
    for (let i = 0; i < length; i++) {
      if (this.state[row + i][col] !== null)
        throw new Error("Ship cant be placed on a non empty spot");
    }
  }

  #placeShipOnVertical(ship, row, col) {
    this.#checkPlacement(ship, row);

    this.#checkIfVerticalSpotIsAvaiable(row, col, ship.length);

    for (let i = 0; i < ship.length; i++) {
      this.state[row + i][col] = ship;
    }
  }

  #addShip(ship) {
    this.ships.push(ship);
  }

  placeShip(ship, direction, row, col) {
    this.#checkBoardLimits(row, col);

    switch (direction) {
      case "ver":
        this.#placeShipOnVertical(ship, row, col);
        break;

      case "hor":
        this.#placeShipOnHorizontal(ship, row, col);
        break;

      default:
        throw new Error("Direction must be Horizontal(hor) or Vertical(ver)");
    }

    this.#addShip(ship);
  }

  #checkIfShotIsAvaiable(row, col) {
    this.shots.forEach((shot) => {
      if (shot.row === row && shot.col === col)
        throw new Error("Shot cant be done on the same spot twice");
    });
  }

  #shot(row, col) {
    const shot = {
      row,
      col,
      hit: false,
    };

    if (this.state[row][col] instanceof Ship) {
      shot.hit = true;
      this.state[row][col].getHit();
    }

    this.state[row][col] = shot;
    this.shots.push(shot);
  }

  receiveAttack(row, col) {
    this.#checkBoardLimits(row, col);
    this.#checkIfShotIsAvaiable(row, col);
    this.#shot(row, col);
  }

  #checkIfBoardIsNotEmpty() {
    return this.ships.length !== 0;
  }
  #checkIfEveryShipIsSunk() {
    return this.ships.every((ship) => ship.isSunk);
  }

  allShipsSunk() {
    return this.#checkIfBoardIsNotEmpty() && this.#checkIfEveryShipIsSunk();
  }

  #sortDirection() {
    const randomIndex = Math.floor(Math.random() * DIRECTIONS.length);

    return DIRECTIONS[randomIndex];
  }

  sortPosition() {
    return Math.floor(Math.random() * 10);
  }

  placeRandomShips() {
    LENGTHS.forEach((length) => {
      const ship = new Ship(length);

      let placed = false;
      let direction;
      let row;
      let col;

      while (!placed) {
        direction = this.#sortDirection();
        row = this.sortPosition();
        col = this.sortPosition();
        try {
          this.placeShip(ship, direction, row, col);

          placed = true;
        } catch {
          continue;
        }
      }
    });
  }
}

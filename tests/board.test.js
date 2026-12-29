import { Board } from "../src/modules/board.js";
import { Ship } from "../src/modules/ship.js";

let board;
let ship;
beforeEach(() => {
  board = new Board();
  ship = new Ship(3);
});

describe("criação da board", () => {
  test("criar board com informações corretas", () => {
    board.state.forEach((row) => {
      expect(row).toHaveLength(10);
      row.forEach((spot) => {
        expect(spot).toBe(null);
      });
    });
    expect(board.ships).toEqual([]);
    expect(board.shots).toEqual([]);
  });
});

describe("posicionamento de navios", () => {
  test("colocar navio corretamente na board", () => {
    board.placeShip(ship, "hor", 5, 5);

    expect(board.state[5][5]).toBe(ship);
    expect(board.ships[0]).toBe(ship);
  });

  test("colocar navio acima da board", () => {
    expect(() => board.placeShip(ship, "hor", -5, 5)).toThrow(
      "Must be within the borders of the board",
    );
  });

  test("colocar navio embaixo da board", () => {
    expect(() => board.placeShip(ship, "hor", 11, 5)).toThrow(
      "Must be within the borders of the board",
    );
  });

  test("colocar navio a esquerda da board", () => {
    expect(() => board.placeShip(ship, "hor", 5, -5)).toThrow(
      "Must be within the borders of the board",
    );
  });

  test("colocar navio a direita da board", () => {
    expect(() => board.placeShip(ship, "hor", 5, 11)).toThrow(
      "Must be within the borders of the board",
    );
  });

  test("colocar navio parcialmente na horizontal da board", () => {
    expect(() => board.placeShip(ship, "hor", 5, 8)).toThrow(
      "Ship must be placed within the borders of the board",
    );
  });

  test("colocar navio parcialmente na vertical da board", () => {
    expect(() => board.placeShip(ship, "ver", 8, 5)).toThrow(
      "Ship must be placed within the borders of the board",
    );
  });

  test("colocar navio em posição que ja tem um navio", () => {
    board.placeShip(ship, "hor", 7, 1);

    expect(() => board.placeShip(ship, "ver", 5, 3)).toThrow(
      "Ship cant be placed on a non empty spot",
    );
  });

  test("colocar navio aleatoriamente", () => {
    board.placeRandomShips();

    expect(board.ships).toHaveLength(5);
  });
});

describe("receber ataques", () => {
  test("ataque que acertou", () => {
    board.placeShip(ship, "ver", 3, 5);

    board.receiveAttack(5, 5);

    expect(board.state[5][5]).toEqual({ hit: true, row: 5, col: 5 });
    expect(board.shots[0]).toEqual({ hit: true, row: 5, col: 5 });
    expect(ship.hits).toBe(1);
  });

  test("ataque que nao acertou", () => {
    board.placeShip(ship, "ver", 3, 5);

    board.receiveAttack(6, 5);

    expect(board.state[6][5]).toEqual({ hit: false, row: 6, col: 5 });
    expect(board.shots[0]).toEqual({ hit: false, row: 6, col: 5 });
  });

  test("ataque fora do board", () => {
    expect(() => board.receiveAttack(11, 5)).toThrow(
      "Must be within the borders of the board",
    );
    expect(() => board.receiveAttack(5, 11)).toThrow(
      "Must be within the borders of the board",
    );
    expect(() => board.receiveAttack(-11, 5)).toThrow(
      "Must be within the borders of the board",
    );
    expect(() => board.receiveAttack(5, -11)).toThrow(
      "Must be within the borders of the board",
    );
  });

  test("ataque onde ja foi atacado", () => {
    board.receiveAttack(5, 5);

    expect(() => board.receiveAttack(5, 5)).toThrow(
      "Shot cant be done on the same spot twice",
    );
  });
});

describe("verificar se todos os navios afundaram", () => {
  test("1 navio e 1 afundado", () => {
    board.placeShip(ship, "hor", 5, 5);

    expect(board.allShipsSunk()).toBe(false);

    board.receiveAttack(5, 5);
    board.receiveAttack(5, 6);
    board.receiveAttack(5, 7);

    expect(board.allShipsSunk()).toBe(true);
  });

  test("2 navios e nenhum afundado", () => {
    const ship1 = new Ship(3);

    board.placeShip(ship, "hor", 5, 5);
    board.placeShip(ship1, "ver", 5, 2);

    expect(board.allShipsSunk()).toBe(false);
  });

  test("2 navios e 1 afundado", () => {
    const ship1 = new Ship(3);

    board.placeShip(ship, "hor", 5, 5);
    board.placeShip(ship1, "ver", 5, 2);

    expect(board.allShipsSunk()).toBe(false);

    board.receiveAttack(5, 5);
    board.receiveAttack(5, 6);
    board.receiveAttack(5, 7);

    expect(board.allShipsSunk()).toBe(false);
  });

  test("2 navios e 2 afundados", () => {
    const ship1 = new Ship(3);

    board.placeShip(ship, "hor", 5, 5);
    board.placeShip(ship1, "ver", 5, 2);

    expect(board.allShipsSunk()).toBe(false);

    board.receiveAttack(5, 5);
    board.receiveAttack(5, 6);
    board.receiveAttack(5, 7);

    expect(board.allShipsSunk()).toBe(false);

    board.receiveAttack(5, 2);
    board.receiveAttack(6, 2);
    board.receiveAttack(7, 2);

    expect(board.allShipsSunk()).toBe(true);
  });

  test("sem navios", () => {
    expect(board.allShipsSunk()).toBe(false);
  });
});

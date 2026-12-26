import { Ship } from "../src/modules/ship.js";

describe("criação do navio", () => {
  const ship = new Ship(3);

  test("cria um navio com tamanho informado, 0 acertos e nao afundado", () => {
    expect(ship.length).toBe(3);
    expect(ship.hits).toBe(0);
    expect(ship.isSunk).toBe(false);
  });

  test("cria navio com tamanho incorreto (nao inteiro ou nao positivo)", () => {
    expect(() => new Ship(-1)).toThrow(
      "Ship length must be a positive integer.",
    );
    expect(() => new Ship(10.55)).toThrow(
      "Ship length must be a positive integer.",
    );
    expect(() => new Ship("3")).toThrow(
      "Ship length must be a positive integer.",
    );
  });

  test("aumenta numero de acertos do navio quando ele for acertado", () => {
    expect(ship.hits).toBe(0);

    ship.getHit();

    expect(ship.hits).toBe(1);
  });

  test("muda o estado do navio pra afundado quando os acertos forem iguais a vida", () => {
    expect(ship.isSunk).toBe(false);

    ship.getHit();
    ship.getHit();

    ship.wasSunk();

    expect(ship.isSunk).toBe(true);
  });

  test("impede acerto em um navio que ja foi afundado", () => {
    expect(ship.hits).toBe(3);

    ship.getHit();

    expect(ship.hits).toBe(3);
  });
});

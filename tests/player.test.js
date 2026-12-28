import { Human } from "../src/modules/human.js";
import { Computer } from "../src/modules/computer.js";
import { Player } from "../src/modules/player.js";
import { Board } from "../src/modules/board.js";

describe("criação de um player", () => {
  test("criar jogador humano", () => {
    const human = new Human("Felipe");

    expect(human.name).toBe("Felipe");
    expect(human.board).toBeInstanceOf(Board);
  });

  test("criar jogador computador", () => {
    const computer = new Computer();

    expect(computer.name).toBe("CPU");
    expect(computer.board).toBeInstanceOf(Board);
  });

  test("criar jogador nao especificado", () => {
    expect(() => {
      const player = new Player("Felipe");
    }).toThrow("Player class is abstract and cant be instancied");
  });
});

describe("realização de ataques humanos", () => {
  test("humano atacando humano", () => {
    const human1 = new Human("Felipe");
    const human2 = new Human("Rogerio");

    human1.attack(human2, 5, 5);

    expect(human2.board.shots[0]).toEqual({ hit: false, row: 5, col: 5 });
  });

  test("humano atacando computador", () => {
    const human1 = new Human("Felipe");
    const computer1 = new Computer();

    human1.attack(computer1, 5, 5);

    expect(computer1.board.shots[0]).toEqual({ hit: false, row: 5, col: 5 });
  });

  test("humano atacando nao jogador", () => {
    const human1 = new Human("Felipe");

    expect(() => human1.attack("computer", 5, 5)).toThrow(
      "Cant attack something thats not another player",
    );
  });
});

describe("realização de ataques do computador", () => {});

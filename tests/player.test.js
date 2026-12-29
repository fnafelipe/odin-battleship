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

  test("humano se atacando", () => {
    const human1 = new Human("Felipe");

    expect(() => human1.attack(human1, 5, 5)).toThrow(
      "Cant attack something thats not another player",
    );
  });
});

describe("realização de ataques do computador", () => {
  test("computador atacando humano", () => {
    const computador1 = new Computer();
    const human2 = new Human("Rogerio");

    expect(human2.board.shots).toHaveLength(0);

    computador1.attack(human2);

    expect(human2.board.shots).toHaveLength(1);
  });

  test("computador atacando computador", () => {
    const computador1 = new Computer();
    const computer1 = new Computer();

    expect(computer1.board.shots).toHaveLength(0);

    computador1.attack(computer1, 5, 5);

    expect(computer1.board.shots).toHaveLength(1);
  });

  test("computador atacando nao jogador", () => {
    const computador1 = new Computer();

    expect(() => computador1.attack("computer")).toThrow(
      "Cant attack something thats not another player",
    );
  });

  test("computador se atacando", () => {
    const computador1 = new Computer();

    expect(() => computador1.attack(computador1)).toThrow(
      "Cant attack something thats not another player",
    );
  });

  test("computador ataca 100 vezes sem repetir casas e lança erro na 101ª", () => {
    const computer = new Computer();
    const human = new Human("Felipe");

    for (let i = 0; i < 100; i += 1) {
      computer.attack(human);
    }

    expect(human.board.shots).toHaveLength(100);
    expect(() => computer.attack(human)).toThrow(
      "Cant attack when theres no spots left",
    );
  });
});

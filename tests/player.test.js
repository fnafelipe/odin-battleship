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
  
})

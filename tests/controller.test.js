import { Controller } from "../src/modules/controller.js";
import { Human } from "../src/modules/human.js";
import { Computer } from "../src/modules/computer";
import { Player } from "../src/modules/player.js";

describe("inicialização do controller", () => {
  const controller2Humans = new Controller("Felipe", "Rogerio");
  const controller1Human = new Controller("Felipe", "CPU");

  test("controller inicializado com humano x computador", () => {
    expect(controller1Human.player1).toBeInstanceOf(Human);
    expect(controller1Human.player2).toBeInstanceOf(Computer);
    expect(controller1Human.currentPlayer).toEqual(controller1Human.player1);
    expect(controller1Human.currentPlayer).toBeInstanceOf(Human);
    expect(controller1Human.enemy).toEqual(controller1Human.player2);
    expect(controller1Human.enemy).toBeInstanceOf(Computer);
    expect(controller1Human.winner).toEqual(null);
  });

  test("controller inicializado com humano x humano", () => {
    expect(controller2Humans.player1).toBeInstanceOf(Human);
    expect(controller2Humans.player2).toBeInstanceOf(Human);
    expect(controller2Humans.currentPlayer).toEqual(controller2Humans.player1);
    expect(controller2Humans.currentPlayer).toBeInstanceOf(Human);
    expect(controller2Humans.enemy).toEqual(controller2Humans.player2);
    expect(controller2Humans.enemy).toBeInstanceOf(Human);
    expect(controller2Humans.winner).toEqual(null);
  });
});

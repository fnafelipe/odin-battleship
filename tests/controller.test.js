import { Controller } from "../src/modules/controller.js";
import { Human } from "../src/modules/human.js";
import { Computer } from "../src/modules/computer";
import { Player } from "../src/modules/player.js";
import { Ship } from "../src/modules/ship.js";

let controller2Humans;
let controller1Human;
beforeEach(() => {
  controller2Humans = new Controller("Felipe", "Rogerio");
  controller1Human = new Controller("Felipe", "CPU");
});

describe("inicialização do controller", () => {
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

describe("jogar rounds", () => {
  test("round com 2 humanos sem vencedor", () => {
    expect(controller2Humans.currentPlayer).toEqual(controller2Humans.player1);
    expect(controller2Humans.enemy).toEqual(controller2Humans.player2);

    controller2Humans.playRound(5, 5);

    expect(controller2Humans.currentPlayer).toEqual(controller2Humans.player2);
    expect(controller2Humans.enemy).toEqual(controller2Humans.player1);
  });

  test("round com 1 humano sem vencedor", () => {
    expect(controller1Human.currentPlayer).toEqual(controller1Human.player1);
    expect(controller1Human.enemy).toEqual(controller1Human.player2);

    controller1Human.playRound(5, 5);

    expect(controller1Human.currentPlayer).toEqual(controller1Human.player2);
    expect(controller1Human.enemy).toEqual(controller1Human.player1);
  });

  test("round com vencedor", () => {
    expect(controller2Humans.enemy.board.allShipsSunk()).toBe(false);

    const ship = new Ship(1);
    controller2Humans.player2.board.placeShip(ship, "hor", 5, 5);
    controller2Humans.playRound(5, 5);

    expect(controller2Humans.enemy.board.allShipsSunk()).toBe(true);
    expect(controller2Humans.winner).toBe(controller2Humans.player1);
  });

});

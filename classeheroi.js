"use strict";

class Heroi {
  constructor(nome, idade, tipo) {
    this.nome = nome;
    this.idade = idade;
    this.tipo = String(tipo).toLowerCase();
  }

  atacar() {
    let ataque;
    switch (this.tipo) {
      case "mago":
        ataque = "magia";
        break;
      case "guerreiro":
        ataque = "espada";
        break;
      case "monge":
        ataque = "artes marciais";
        break;
      case "ninja":
        ataque = "shuriken";
        break;
      default:
        ataque = "um ataque desconhecido";
    }
    console.log(`o ${this.tipo} atacou usando ${ataque}`);
  }
}

const h1 = new Heroi("Merlin", 120, "mago");
const h2 = new Heroi("Brienne", 32, "guerreiro");
const h3 = new Heroi("Tenzin", 40, "monge");
const h4 = new Heroi("Hanzo", 28, "ninja");

h1.atacar();
h2.atacar();
h3.atacar();
h4.atacar();

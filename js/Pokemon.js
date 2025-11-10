// Pokemon
// kinda like the pokedex
export class Pokemon {

  types = []
  moves = []

  constructor(name, maxHp, types, moves) {
    this.name = name
    this.hp = maxHp
    this.maxHp = maxHp
    this.moves = moves
    this.types = types
  }

  useMove(move, target) {
    target.hp = Math.max(0, target.hp - move.damagesDealt(this, target))
  }
}


import { types } from "./types.js"
import { moves } from "./moves.js"
import { Pokemon } from "./Pokemon.js"
import { Battle } from "./battle.js"


const charizard = new Pokemon('charizard', 200, [types.fire, types.flying], [
  moves["tackle"],
  moves["flamethrower"],
  moves["dragon breath"],
  moves["flare blitz"]
])

const gyrados = new Pokemon('gyrados', 200, [types.water, types.flying], [
  moves["hydro pump"],
  moves["dragon rage"],
  moves["bite"],
  moves["whirlpool"]
])


const attacker = charizard
const defender = gyrados 

const battle = new Battle(attacker, defender)





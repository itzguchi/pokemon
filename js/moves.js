// Moves
import { types } from "./types.js"

class Move {

  name = null
  type = null
  power = 0

  constructor(name, type, power) {
    this.name = name
    this.type = type
    this.power = power
  }

  effectivenessMessage(multiplier) {

    if (multiplier === 0) {
      return "It has no effect"
    }

    if (multiplier > 1) {
      return "It's super effective"
    }

    if (multiplier < 1) {
      return "It's not effective"
    }

    return "It's effective"
  }

  effectiveness(defenderTypes) {

    let multiplier = 1

    for (const type of defenderTypes) {
      if (type.weaknesses.includes(this.type.name)) {
        multiplier *= 2
      } else if (type.resistances.includes(this.type.name)) {
        multiplier /= 2
      } else if (type.immunities.includes(this.type.name)) {
        multiplier *= 0
      }
    }

    return multiplier
  }

  damagesDealt(target, attacker) {
    return this.power * this.effectiveness(target.types) * this.stab(attacker.types)
  }


  stab(userTypes) {
    return userTypes.includes(this.type) ? 1 : 1.5
  }
}

export const moves = {
// Normal moves
"tackle": new Move('tackle', types.normal, 50),

// Fire moves
"flamethrower": new Move('flamethrower', types.fire, 90),
"flare blitz": new Move('flare blitz', types.fire, 120),

// Dragon moves
"dragon breath": new Move('dragon breath', types.dragon, 60),
"dragon rage": new Move('dragon rage', types.dragon, 80),

// Water moves
"hydro pump": new Move('hydro pump', types.water, 110),
"whirlpool": new Move('whirlpool', types.water, 80),

// Dark moves
"bite": new Move('bite', types.dark, 60),
}

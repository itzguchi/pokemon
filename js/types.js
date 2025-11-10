// types
export const types = {
  grass: {
    type: "grass",
    weaknesses: ["fire", "bug", "ice", "poison", "flying"],
    resistances: ["grass", "water", "ground", "electric"],
    immunities: []
  },
  bug: {
    type: "bug",
    weaknesses: ["fire", "rock", "flying"],
    resistances: ["ground", "grass", "fighting"],
    immunities: []
  },
  fire: {
    type: "fire",
    weaknesses: ["water", "rock", "ground"],
    resistances: ["fire", "grass", "bug", "fairy"],
    immunities: []
  },
  water: {
    type: "water",
    weaknesses: ["grass", "electric"],
    resistances: ["water", "ice", "fire", "steel"],
    immunities: []
  },
  electric: {
    type: "electric",
    weaknesses: ["ground"],
    resistances: ["flying", "steel"],
    immunities: []
  },
  ground: {
    type: "ground",
    weaknesses: ["water", "grass", "ice"],
    resistances: ["rock", "poison"],
    immunities: ["electric"]
  },
  flying: {
    type: "flying", 
    weaknesses: ["electric", "ice", "rock"],
    resistances: ["grass", "bug", "fighting"],
    immunities: ["ground"]
  },
  ice: {
    type: "ice",
    weaknesses: ["fire", "fighting", "rock", "steel"],
    resistances: ["ice"],
    immunities: []
  },
  rock: {
    type: "rock",
    weaknesses: ["fighting", "water", "grass", "steel", "ground"],
    resistances: ["flying", "normal", "poison", "fire"],
    immunities: []
  },
  steel: {
    type: "steel",
    weaknesses: ["fire", "fighting", "ground"],
    resistances: ["fairy", "dragon", "grass", "bug", "psy", "ice", "flying", "normal", "rock", "steel"],
    immunities: ["poison"]
  },
  fighting: {
    type: "fighting",
    weaknesses: ["psy", "flying", "fairy"],
    resistances: ["dark", "rock", "bug"],
    immunities: []
  },
  psy: {
    type: "psy",
    weaknesses: ["dark", "ghost", "bug"],
    resistances: ["psy", "fighting"],
    immunities: []
  },
  ghost: {
    type: "ghost",
    weaknesses: ["ghost", "dark"],
    resistances: ["poison", "bug"],
    immunities: ["fighting", "normal"]
  },
  dark: {
    type: "dark",
    weaknesses: ["bug", "fighting", "fairy"],
    resistances: ["ghost", "dark"],
    immunities: ["psy"]
  },
  fairy: {
    type: "fairy",
    weaknesses: ["poison", "steel"],
    resistances: ["fighting", "bug", "dark"],
    immunities: ["dragon"]
  },
  poison: {
    type: "poison",
    weaknesses: ["psy", "ground"],
    resistances: ["fighting", "bug", "fairy", "grass", "poison"],
    immunities: []
  },
  dragon: {
    type: "dragon",
    weaknesses: ["dragon", "fairy", "ice"],
    resistances: ["grass", "electric", "water", "fire"],
    immunities: []
  },
  normal: {
    type: "normal",
    weaknesses: ["fighting"],
    resistances: [],
    immunities: ["ghost"]
  }
}
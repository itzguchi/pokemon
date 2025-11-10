// Battle
// who's the attacker, defender, UI stuff
export class Battle {

  sides = {}
  gameOver = false

  constructor(player, opponent) {
      this.sides.player = player
      this.sides.opponent = opponent

      for (const side in this.sides) {
          this.displayPokemon(this.sides[side], side)
          this.displayHealth(this.sides[side], side)
      }

      this.displayMoves()
  }

  displayPokemon(pokemon, side) {
      document.querySelector(`[data-${side}]`).textContent = pokemon.name
  }

  displayMoves() {
    if (this.gameOver) return
    
    const player = this.sides.player
    const buttons = document.querySelectorAll('[data-move]')

    buttons.forEach((button, index) => {
      button.textContent = "empty"

      const move = player.moves[index]

      if (move) {
        button.textContent = move.name

        button.addEventListener('click', () => {
          player.useMove(move, this.sides.opponent)
          this.displayHealth(this.sides.opponent, 'opponent')
          this.checkKO(this.sides.opponent)

          if (this.sides.opponent.hp > 0) {
            this.opponentMoves()
            this.checkKO(this.sides.opponent)
          }
        })
      }
    })
  }

  displayHealth(pokemon, side) {
      const hpMeter = document.querySelector(`[data-${side}-hp]`)
      if (hpMeter) {
          hpMeter.max = pokemon.maxHp
          hpMeter.value = pokemon.hp
          hpMeter.high = pokemon.maxHp / 2
          hpMeter.low = pokemon.maxHp / 4
          hpMeter.optimum = pokemon.maxHp / 2 + 1
      }
  }

  opponentMoves() {
    const player = this.sides.player
    const opponent = this.sides.opponent

    if (player.hp > 0) {
        const randomIndex = Math.floor(Math.random() * opponent.moves.length)
        const aiMove = opponent.moves[randomIndex]

        opponent.useMove(aiMove, player)
        this.displayHealth(this.sides.player, 'player')
        this.checkKO(player)
    } 
  }

  checkKO(pokemon) {
    if (pokemon.hp === 0)
      alert('Finished')
      this.gameOver = true
  }
}

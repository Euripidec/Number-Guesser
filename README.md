# Number Guesser 🎯

A browser-based guessing game where you compete against the computer to see who can guess closest to a randomly generated target number.

## How to Play

1. **Input a number** between 0 and 9 using the +/- buttons or by typing directly
2. **Click "Make a Guess"** — a target number is revealed and the computer makes its own random guess
3. Whoever's guess is **closest to the target** wins the round
4. **Click "Next Round"** to play again — scores carry over between rounds
5. In case of a tie, **the human wins**

## Project Structure

```
number-guesser/
├── index.html    # Game layout and markup
├── style.css     # Styling
├── script.js     # Core game logic (scoring, comparison, round tracking)
└── game.js       # DOM interactions and event listeners
```

## Game Logic

- `generateTarget()` — returns a random integer between 0 and 9
- `compareGuesses(human, computer, target)` — returns `true` if the human's guess is closer or equal to the target
- `updateScore(winner)` — increments the correct player's score
- `advanceRound()` — increments the round counter

## Running Locally

No dependencies or build steps required. Just clone the repo and open `index.html` in your browser.

```bash
git clone https://github.com/Euripidec/number-guesser.git
cd number-guesser
open index.html
```

## Built With

- HTML, CSS, JavaScript (Vanilla)
- [Nunito Sans](https://fonts.google.com/specimen/Nunito+Sans) via Google Fonts

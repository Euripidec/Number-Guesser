let humanScore = 0;
let computerScore = 0;
let currentRoundNumber = 1;

// Write your code below:

function generateTarget () {
    
    return Math.floor(Math.random() * 10)
}

function compareGuesses (human,comp,target) {

    if (Math.abs(human - target) < Math.abs(comp - target)) {
        return true;
    } else if (Math.abs(human - target)  === Math.abs(comp - target)) {
        return true;
    } else {
        return false
    }
}

function updateScore (winner) {
    
    if (winner === 'human') {
        humanScore ++
    } else {
        computerScore ++
    }
}

function advanceRound() {
    currentRoundNumber ++
}
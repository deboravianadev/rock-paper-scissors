let humanScore = 0;
let computerScore = 0;

function playRound(humanChoice, computerChoice) {

    if (humanChoice == computerChoice) {
        return "Tie!"
    }
    else if (humanChoice == "rock") {

        if (computerChoice == "paper") {
            computerScore++;
            return "You lose! Paper beats Rock!"
        } else if (computerChoice == "scissors") {
            humanScore++;
            return "You win! Rock beats Scissors!"
        }

    }
    else if (humanChoice == "paper") {

        if (computerChoice == "scissors") {
            computerScore++;
            return "You lose! Scissors beats Paper!"
        } else if (computerChoice == "rock") {
            humanScore++;
            return "You win! Paper beats Rock!"
        }

    }
    else {
        if (computerChoice == "rock") {
            computerScore++;
            return "You lose! Rock beats Scissors!"
        } else if (computerChoice == "paper") {
            humanScore++;
            return "You win! Scissors beats Paper!"
        }
    }
}

function playGame() {

    for (let i = 0; i <= 4; i++) {
        let humanSelection = getHumanChoice();
        let computerSelection = getComputerChoice();

        console.log("You: " + humanSelection);
        console.log("Computer: " + computerSelection)
        console.log(playRound(humanSelection, computerSelection));
    }

    if (humanScore > computerScore) {
        return `You win!!! Final score: ${humanScore} x ${computerScore}`;
    } else if (computerScore > humanScore) {
        return `You lose!!! Final score: ${humanScore} x ${computerScore}`;
    } else {
        return `Draw! Final score: ${humanScore} x ${computerScore}`;
    }

}

function getComputerChoice() {
    let option = "";
    let randomValue = parseFloat(Math.random() * 100);

    if (randomValue <= (100 / 3)) {
        option = "rock";
    }
    else if (randomValue > (100 / 3) && randomValue <= (100 / 3) * 2) {
        option = "paper"
    }
    else {
        option = "scissors"
    }

    return option;
}

function getHumanChoice() {
    let humanChoice = prompt("Choose Rock, Paper, or Scissors");

    return humanChoice.toLowerCase();
}

console.log("Result: " + playGame());
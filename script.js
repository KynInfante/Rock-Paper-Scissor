// console.log("Hello, World!")

function getComputerChoice() {
    let result = 0;
    for (let i = 1; i <= 2; i++) {
        let num = Math.round(Math.random());
        if (num == 1) {
            result = result + 1;
        }
    }
    if (result == 0) {
        return alert("computer picks rock");
    } else if (result == 1) {
        return alert("computer picks paper");
    } else if (result == 2) {
        return alert("computer picks scissor");
    }
}

function getHumanChoice() {
    let choice = prompt("Rock, Paper, or Scissor").toLowerCase();
    return choice;
}

const humanSelect = getHumanChoice();
const computerSelect = getComputerChoice();
let round = 0;
let humanScore = 0;
let computerScore = 0;

function playRound(humanChoice, computerChoice) {
    if (humanChoice == "rock" && computerChoice == "scissor") {
        humanScore++;
        console.log("you win a point");
    }else if (humanChoice == "paper" && computerChoice == "scissor") {
        humanScore++;
        console.log("you win a point");
    }else if (humanChoice == "scissor" && computerChoice == "paper") {
        humanScore++;
        console.log("you win a point");
    }else if (humanChoice == computerChoice) {
        console.log("draw");
    }else {
        computerScore++;
        console.log("computer gets a point");
    }

}

function playGame(){
    while (round <= 2) {
        if (humanScore == 3) {
            console.log("You Win!");
            round = 3;
        }else if(computerScore == 3) {
            console.log("Computer Win!");
            round = 3;
        }else {
            playRound(getHumanChoice(), 'scissor');
        }
    }
}

playGame();

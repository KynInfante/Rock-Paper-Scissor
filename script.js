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
        return "rock";
    } else if (result == 1) {
        return "paper";
    } else if (result == 2) {
        return "scissor";
    }
}

function getHumanChoice() {
    let choice = prompt("Rock, Paper, or Scissor").toLowerCase();
    return choice;
}

let humanScore = 0;
let computerScore = 0;

function playRound(humanChoice, computerChoice){
    if (getHumanChoice() == "rock" && getComputerChoice() == "paper") {
        humanScore++;
        console.log("you win!");
    }else if (getHumanChoice() == "paper" && getComputerChoice() == "scissor") {
        humanScore++;
        console.log("you win!");
    }else if (getHumanChoice() == "scissor" && getComputerChoice() == "paper") {
        humanScore++;
        console.log("you win!");
    }else 
}

console.log(getComputerChoice())
console.log(getHumanChoice())
console.log(playRound(getHumanChoice(), getComputerChoice()));
